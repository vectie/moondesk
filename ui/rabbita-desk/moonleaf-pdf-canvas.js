// Paint only the finite MoonLeaf page vocabulary. No PDF script, URI,
// embedded action, arbitrary font URL or document-supplied DOM is accepted.
function color(components) {
  let [r,g,b,k] = components
  if (components.length === 1) g = b = r
  else if (components.length === 4) {
    r = 1 - Math.min(1,r+k)
    g = 1 - Math.min(1,g+k)
    b = 1 - Math.min(1,b+k)
  } else if (components.length !== 3) throw Error('Unsupported color space')
  return 'rgb('+[r,g,b].map(c=>Math.round(255*Math.min(1,Math.max(0,c)))).join(',')+')'
}

function font(name) {
  const family = /mono|courier|typewriter|cmtt/i.test(name) ? 'monospace' :
    /helvetica|arial|sans|cmss/i.test(name) ? 'sans-serif' : 'serif'
  const italic = /italic|oblique|cmti|cmmi/i.test(name) ? 'italic ' : ''
  const bold = /bold|cmbx/i.test(name) ? 'bold ' : ''
  return italic+bold+'100px '+family
}

function glyphs(ctx, args, state, paths, outlines, textClip) {
  const [size,horizontal,rise,renderMode,placements] = args
  const mode=renderMode & 3
  if (!size || !horizontal) return
  ctx.save()
  ctx.font = state.font
  ctx.textBaseline = 'alphabetic'
  for (const [a,b,c,d,e,f,value,width,px,py,path] of placements) {
    if (path<0 && !value.trim()) continue
    ctx.save()
    ctx.transform(a,b,c,d,e,f)
    ctx.translate(px*size*horizontal,rise-py*size)
    if (path>=0 && typeof Path2D === 'function') {
      if (!outlines.has(path)) outlines.set(path,new Path2D(paths[path]))
      ctx.scale(size*horizontal/1000,size/1000)
      if (renderMode>=4) textClip.addPath(outlines.get(path),ctx.getTransform())
      if (mode===0 || mode===2) {
        ctx.globalAlpha = state.fill
        ctx.fill(outlines.get(path))
      }
      if (mode===1 || mode===2) {
        ctx.globalAlpha = state.stroke
        ctx.lineWidth *= 1000/Math.abs(size)
        ctx.stroke(outlines.get(path))
      }
      ctx.restore()
      continue
    }
    const measured = ctx.measureText(value).width
    const fit = measured>0 && width>0 ? Math.min(2,Math.max(.5,100*width/measured)) : 1
    ctx.scale(size*horizontal*fit/100,-size/100)
    if (mode===0 || mode===2) {
      ctx.globalAlpha = state.fill
      ctx.fillText(value,0,0)
    }
    if (mode===1 || mode===2) {
      ctx.globalAlpha = state.stroke
      ctx.lineWidth *= 100/Math.abs(size)
      ctx.strokeText(value,0,0)
    }
    ctx.restore()
  }
  ctx.restore()
}

function gradient(ctx,[coords,stops,extend,box],alpha) {
  const shade = coords.length===4 ? ctx.createLinearGradient(...coords) : ctx.createRadialGradient(...coords)
  if (!extend[0]) shade.addColorStop(0,'transparent')
  stops.forEach((stop,index) => shade.addColorStop(index/(stops.length-1),color(stop)))
  if (!extend[1]) shade.addColorStop(1,'transparent')
  ctx.save()
  try {
    ctx.globalAlpha=alpha
    ctx.fillStyle=shade
    if (box.length===4) {
      const [x,y,right,top]=box
      ctx.fillRect(x,y,right-x,top-y)
    } else {
      // Cover the current clip without disturbing the current PDF path.
      const inverse=ctx.getTransform().inverse()
      const {width,height}=ctx.canvas
      const corners=[[0,0],[0,height],[width,0],[width,height]].map(([x,y])=>inverse.transformPoint({x,y}))
      const xs=corners.map(p=>p.x), ys=corners.map(p=>p.y)
      const x=Math.min(...xs), y=Math.min(...ys)
      ctx.fillRect(x,y,Math.max(...xs)-x,Math.max(...ys)-y)
    }
  } finally {ctx.restore()}
}

async function picture({type,width,height,bytes,alpha,invert},ink) {
  if (width*height>8388608 || width<1 || height<1) throw Error('Image size limit')
  const canvas = document.createElement('canvas')
  canvas.width=width
  canvas.height=height
  const ctx = canvas.getContext('2d')
  const pixels = width*height
  const raw = atob(bytes)
  if (type==='stencil') {
    const stride=Math.ceil(width/8)
    if (raw.length!==stride*height) throw Error('Invalid stencil data')
    ctx.fillStyle=ink
    ctx.fillRect(0,0,width,height)
    const image=ctx.getImageData(0,0,width,height)
    for (let y=0; y<height; y++) {
      for (let x=0; x<width; x++) {
        const bit=raw.charCodeAt(y*stride+(x>>3)) & (128>>(x&7))
        if (Boolean(bit)!==invert) image.data[4*(y*width+x)+3]=0
      }
    }
    ctx.putImageData(image,0,0)
    return canvas
  }
  if (type==='jpeg') {
    const blob = new Blob([Uint8Array.from(raw,c=>c.charCodeAt(0))],{type:'image/jpeg'})
    const bitmap = await createImageBitmap(blob)
    try {
      if (width!==bitmap.width || height!==bitmap.height) throw Error('Image size mismatch')
      ctx.drawImage(bitmap,0,0)
    } finally { bitmap.close() }
    if (!alpha) return canvas
  } else if (type!=='rgb' || raw.length!==pixels*3) throw Error('Image encoding')
  const image = type==='rgb' ? ctx.createImageData(width,height) : ctx.getImageData(0,0,width,height)
  const mask = alpha && atob(alpha)
  if (mask && mask.length!==pixels*3) throw Error('Image mask size mismatch')
  for (let k=0; k<pixels; k++) {
    if (type==='rgb') {
      image.data[4*k]=raw.charCodeAt(3*k)
      image.data[4*k+1]=raw.charCodeAt(3*k+1)
      image.data[4*k+2]=raw.charCodeAt(3*k+2)
    }
    image.data[4*k+3]=mask ? mask.charCodeAt(3*k) : 255
  }
  ctx.putImageData(image,0,0)
  return canvas
}

export async function paintPage(page,canvas,scale,signal) {
  const ctx = canvas.getContext('2d')
  const stack = []
  const outlines = new Map()
  let state = {font:font(''),fill:1,stroke:1}
  let clip = null
  let textClip = null
  let last = [0,0], start = [0,0]
  ctx.save()
  try {
    ctx.fillStyle = '#fff'
    ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.fillStyle = ctx.strokeStyle = '#000'
    ctx.scale(scale,scale)
    switch(page.rotate) {
      case 0: ctx.transform(1,0,0,-1,0,page.height); break
      case 90: ctx.transform(0,1,1,0,0,0); break
      case 180: ctx.transform(-1,0,0,1,page.width,0); break
      case 270: ctx.transform(0,-1,-1,0,page.height,page.width); break
      default: throw Error('Invalid page rotation')
    }
    ctx.translate(-page.x,-page.y)
    ctx.beginPath()
    let work = 0
    for (const [op,...p] of page.ops) {
      signal.throwIfAborted()
      work+=op==='text'? p[4].length : 1
      if (work>800) {
        work=0
        await new Promise(resolve=>setTimeout(resolve,0))
        signal.throwIfAborted()
      }
      switch(op) {
        case 'q': ctx.save(); stack.push({...state}); break
        case 'Q': ctx.restore(); state=stack.pop(); break
        case 'cm': ctx.transform(...p); break
        case 'm': ctx.moveTo(...p); start=last=p; break
        case 'l': ctx.lineTo(...p); last=p; break
        case 'c': ctx.bezierCurveTo(...p); last=p.slice(-2); break
        case 'v': ctx.bezierCurveTo(...last,...p); last=p.slice(-2); break
        case 'y': ctx.bezierCurveTo(...p,...p.slice(-2)); last=p.slice(-2); break
        case 'h': ctx.closePath(); last=start; break
        case 're': ctx.rect(...p); start=last=p.slice(0,2); break
        case 'W': case 'W*': clip=op==='W'?'nonzero':'evenodd'; break
        case 'S': case 's': case 'f': case 'f*': case 'B': case 'b': case 'B*': case 'b*': case 'n':
          if (op==='s' || op[0]==='b') ctx.closePath()
          if (/^[fBb]/.test(op)) {
            ctx.globalAlpha=state.fill
            ctx.fill(op.endsWith('*')?'evenodd':'nonzero')
          }
          if (/^[sSBb]/.test(op)) {
            ctx.globalAlpha=state.stroke
            ctx.stroke()
          }
          if (clip) {ctx.clip(clip); clip=null}
          ctx.beginPath()
          break
        case 'd': ctx.setLineDash(p[0]); ctx.lineDashOffset=p[1]; break
        case 'J': ctx.lineCap=['butt','round','square'][p[0]]; break
        case 'j': ctx.lineJoin=['miter','round','bevel'][p[0]]; break
        case 'M': ctx.miterLimit=p[0]; break
        case 'w': ctx.lineWidth=p[0] || 1/scale; break
        case 'stroke': ctx.strokeStyle=color(p[0]); break
        case 'fill': ctx.fillStyle=color(p[0]); break
        case 'alpha': state.stroke=p[0]; state.fill=p[1]; break
        case 'font': state.font=font(p[0]); break
        case 'text':
          if (p[3]>=4) textClip ??= new Path2D()
          glyphs(ctx,p,state,page.paths,outlines,textClip)
          break
        case 'clipText': {
          const transform=ctx.getTransform()
          ctx.resetTransform()
          ctx.clip(textClip)
          ctx.setTransform(transform)
          textClip=null
          break
        }
        case 'shading': gradient(ctx,p,state.fill); break
        case 'image': {
          const source=page.images[p[0]]
          const image=await picture(source,ctx.fillStyle)
          signal.throwIfAborted()
          ctx.save()
          ctx.globalAlpha=state.fill
          // Preserve pixel boundaries on enlarged scans and line art.
          // Keep antialiasing when shrinking the image into fewer pixels.
          const matrix=ctx.getTransform()
          const downsample=Math.hypot(matrix.a,matrix.b)<source.width ||
            Math.hypot(matrix.c,matrix.d)<source.height
          ctx.imageSmoothingEnabled=source.interpolate || downsample
          ctx.transform(1,0,0,-1,0,1)
          ctx.drawImage(image,0,0,1,1)
          ctx.restore()
          break
        }
        default: throw Error('Unsupported paint operation')
      }
    }
  } finally {
    while (stack.length) {ctx.restore(); stack.pop()}
    ctx.restore()
  }
}
