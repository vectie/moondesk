// Generated from ui/desk-web/moonleaf_pdf_canvas_js/module.mbt by scripts/build-web.mbtx
function _M0TPC35async8internal9coroutine9Scheduler(param0, param1, param2, param3) {
  this.coro_id = param0;
  this.curr_coro = param1;
  this.run_later = param2;
  this.all_coros = param3;
}
function _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.len = param1;
  this.head = param2;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP411moonbitlang5async8internal9coroutine5State4Done() {}
_M0DTP411moonbitlang5async8internal9coroutine5State4Done.prototype.$tag = 0;
var _M0DTP411moonbitlang5async8internal9coroutine5State4Done__ = new _M0DTP411moonbitlang5async8internal9coroutine5State4Done();
function _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State4Fail.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled() {}
_M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled.prototype.$tag = 2;
var _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__ = new _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Running() {}
_M0DTP411moonbitlang5async8internal9coroutine5State7Running.prototype.$tag = 3;
var _M0DTP411moonbitlang5async8internal9coroutine5State7Running__ = new _M0DTP411moonbitlang5async8internal9coroutine5State7Running();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State7Suspend.prototype.$tag = 4;
function _M0DTPC16result6ResultGOuRPB9CancelledE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid.prototype.$tag = 3;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled() {}
_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled.prototype.$tag = 2;
var _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__ = new _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled();
function _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__.prototype.$tag = 1;
function _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2.prototype.$tag = 2;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101.prototype.$tag = 3;
function _M0TP411moonbitlang5async8internal9coroutine9Coroutine(param0, param1, param2, param3, param4, param5, param6) {
  this.coro_id = param0;
  this.state = param1;
  this.shielded = param2;
  this.cancelled = param3;
  this.ready = param4;
  this.downstream = param5;
  this.loc = param6;
}
function _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2.prototype.$tag = 2;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
var _M0FP411moonbitlang5async8internal11event__loop12set__timeout = (duration, f) => setTimeout(f, duration);
var _M0MP311moonbitlang5async9js__async15AbortController5abort = (controller) => controller.abort();
var _M0MP311moonbitlang5async9js__async7JsValue4then = (p, resolve, reject) => p.then(resolve, reject);
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95.prototype.$tag = 2;
function _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2) {
  this.coro = param0;
  this.ret = param1;
  this.err = param2;
}
var _M0MP311moonbitlang5async9js__async11AbortSignal7aborted = (signal) => signal.aborted;
var _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort = (signal, f) => signal.addEventListener('abort', f, { once: true });
var _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener = (signal, f) => signal.removeEventListener('abort', f);
var _M0MP311moonbitlang5async9js__async7JsValue12abort__error = () => {
   const err = new Error()
   err.name = 'AbortError'
   return err
 };
var _M0MP311moonbitlang5async9js__async7JsValue12new__promise = (f) => new Promise(f);
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153.prototype.$tag = 2;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3.prototype.$tag = 3;
var _M0MP311moonbitlang5async9js__async7JsValue10to__string = (v) => v.toString();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string = (self) => self.toString();
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined = () => undefined;
function _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(param0) {
  this.val = param0;
}
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi = (self) => self.cause;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151.prototype.$tag = 0;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some.prototype.$tag = 1;
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS1888State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS1888State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS1888State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS1888State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2228State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2228State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS22219_2adefer__try_2f168(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS22219_2adefer__try_2f168.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2228State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2228State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2279_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
}
_M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2279_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
}
_M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
}
_M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
}
_M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
}
_M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__5.prototype.$tag = 5;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
function _M0FP15Error22_2ato__string__default(_e) {
  return _M0FP15Error10_2amethods[_e.$tag]._0;
}
function _M0FP15Error10to__string(_e) {
  const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
  return _f(_e);
}
var _M0FP15Error13_2amethods__0 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE };
var _M0FP15Error13_2amethods__1 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E };
var _M0FP15Error13_2amethods__2 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__3 = { _0: "vectie/moondesk-web/bridge.Invalid.Invalid", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3];
var _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430 = 1;
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
function _M0FPB13consume4__acc(acc, input) {
  const _p$2 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p$2 << 17 | (_p$2 >>> 15 | 0), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, start, end) {
  const len = self.length;
  const lo = start < 0 ? 0 : start > len ? len : start;
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _end = _Some;
    hi = _end < 0 ? 0 : _end > len ? len : _end;
  }
  const hi$2 = hi > lo ? hi : lo;
  return new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, lo, hi$2);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2 = len - 1 | 0;
    let _tmp$3 = len > 0;
    while (true) {
      const i = _tmp$2;
      const _more = _tmp$3;
      if (_more) {
        const _tmp$4 = dst_offset + i | 0;
        const _tmp$5 = src_offset + i | 0;
        if (_tmp$4 >>> 0 < dst.length) {
          dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i - 1 | 0;
        _tmp$3 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2;
  if (allocate_len >= 0) {
    let _tmp$3;
    if (len >= 0) {
      let _tmp$4;
      const _p$2 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
        _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$4 = false;
      }
      _tmp$3 = _tmp$4;
    } else {
      _tmp$3 = false;
    }
    _tmp$2 = _tmp$3;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$3 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$4 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$5 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$6 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPB6Hasher12combine__int(self, value) {
  _M0MPB6Hasher13combine__uint(self, value);
}
function _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(self, value) {
  _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp$2;
      const _p$2 = self.charCodeAt(start);
      if (_p$2 >= 56320 && _p$2 <= 57343) {
        const _p$3 = self.charCodeAt(start - 1 | 0);
        _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp$2;
        const _p$2 = self.charCodeAt(_e);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(_e - 1 | 0);
          _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, obj) {
  _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(obj, self);
}
function _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$3 = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  }
  return new _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView16lexical__compare(self, other) {
  const self_len = self.end - self.start | 0;
  const other_len = other.end - other.start | 0;
  const min_len = self_len < other_len ? self_len : other_len;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < min_len) {
      const x = self.str.charCodeAt(self.start + i | 0);
      const y = other.str.charCodeAt(other.start + i | 0);
      if (x !== y) {
        return x < y ? -1 : 1;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $compare_int(self_len, other_len);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String16lexical__compare(self, other) {
  return _M0MPC16string10StringView16lexical__compare(new _M0TPC16string10StringView(self, 0, self.length), new _M0TPC16string10StringView(other, 0, other.length));
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
}
function _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  if (self.$tag === 0) {
    return $panic();
  } else {
    const _Some = self;
    return _Some._0;
  }
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher12combine__int(hasher, self);
}
function _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len !== 0) {
    const _buf = self.buf;
    const _head = self.head;
    const _len = self.len;
    const cap = _buf.length;
    const head_len = cap - _head | 0;
    if (head_len >= _len) {
      const _tmp$2 = _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, _head + _len | 0);
      const _bind$3 = [];
      return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0) };
    } else {
      return { _0: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, cap), _1: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, 0, _len - head_len | 0) };
    }
  } else {
    const _bind$3 = [];
    const _tmp$2 = new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0);
    const _bind$4 = [];
    return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0) };
  }
}
function _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, allocate_len, dst_offset) {
  if (self.len !== 0) {
    const _bind$3 = _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
    const _front = _bind$3._0;
    const _back = _bind$3._1;
    const dst = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
    _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
    return dst;
  } else {
    return new Array(allocate_len);
  }
}
function _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const len = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = len;
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? (_capacity > len ? _capacity : len) : $panic("capacity must be non-negative");
  }
  const buf = new Array(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const x = arr.buf[arr.start + i | 0];
      if (i >>> 0 < buf.length) {
        buf[i] = x;
      } else {
        $oob();
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(buf, len, 0);
}
function _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _p$2 = self.buf;
  const old_cap = _p$2.length;
  const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
  const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, new_cap, 0);
  self.head = 0;
  self.buf = new_buf;
}
function _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  const _tmp$2 = self.len;
  const _p$2 = self.buf;
  if (_tmp$2 === _p$2.length) {
    _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
  }
  const _p$3 = self.buf;
  const cap = _p$3.length;
  const _p$4 = self.head + self.len | 0;
  const write_idx = _p$4 >= cap ? _p$4 - cap | 0 : _p$4;
  const _tmp$3 = self.buf;
  if (write_idx >>> 0 < _tmp$3.length) {
    _tmp$3[write_idx] = value;
  } else {
    $oob();
  }
  self.len = self.len + 1 | 0;
}
function _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len > 0) {
    const _tmp$2 = self.buf;
    const _tmp$3 = self.head;
    const value = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
    const _p$2 = self.head + 1 | 0;
    const _p$3 = self.buf;
    const _p$4 = _p$3.length;
    self.head = _p$2 >= _p$4 ? _p$2 - _p$4 | 0 : _p$2;
    self.len = self.len - 1 | 0;
    return value;
  } else {
    return undefined;
  }
}
function _M0FPC13set21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind$3 = capacity$2 - 1 | 0;
  const _bind$4 = _M0FPC13set21calc__grow__threshold(capacity$2);
  const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$6 = undefined;
  return new _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
}
function _M0FPC13set21capacity__for__length(length) {
  if (length <= _M0FPC13set21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPC13set21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Set capacity overflow");
  }
}
function _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  const _bind$3 = self.tail;
  if (_bind$3 === -1) {
    self.head = entry;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _tmp$3.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry, new_idx) {
  const _bind$3 = entry.next;
  if (_bind$3 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$3;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  let _tmp$2 = entry.psl + 1 | 0;
  let _tmp$3 = idx + 1 & self.capacity_mask;
  let _tmp$4 = entry;
  while (true) {
    const psl = _tmp$2;
    const idx$2 = _tmp$3;
    const entry$2 = _tmp$4;
    const _bind$3 = self.entries[idx$2];
    if (_bind$3 === undefined) {
      entry$2.psl = psl;
      _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$3;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
        _tmp$2 = _curr_entry.psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        _tmp$4 = _curr_entry;
        continue;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, outer) {
  const hash = outer.hash;
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$3;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
        return undefined;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPC13set21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$2 = old_head;
  while (true) {
    const x = _tmp$2;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, _e);
      _tmp$2 = next_in_chain;
      continue;
    }
  }
}
function _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, entry) {
  const _bind$3 = entry.prev;
  if (_bind$3 === -1) {
    self.head = entry.next;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _tmp$3.next = entry.next;
  }
  const _bind$4 = entry.next;
  if (_bind$4 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$4;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx) {
  let _tmp$2 = idx;
  while (true) {
    const cur = _tmp$2;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind$3 = self.entries[next];
      if (_bind$3 === undefined) {
        break _L;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, _x, cur);
          _tmp$2 = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key);
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _entry = _Some;
      let _tmp$4;
      if (_entry.hash === hash) {
        const _p$2 = _entry.key;
        _tmp$4 = _p$2.coro_id === key.coro_id;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, _entry);
        _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp$2 = i + 1 | 0;
      _tmp$3 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind$3 = curr_entry.val;
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _key = _x.key;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _key;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
}
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0FP411moonbitlang5async8internal9coroutine18current__coroutine() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_p$2 === undefined) {
    return $panic();
  } else {
    const _p$3 = _p$2;
    return _p$3;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  return !(_p$2.len === 0);
}
function _M0FP411moonbitlang5async8internal9coroutine10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  const n = _p$2.len;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < n) {
      const _bind$3 = _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later);
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        _coro.ready = false;
        const _bind$4 = _coro.state;
        if (_bind$4.$tag === 4) {
          const _Suspend = _bind$4;
          const _cont = _Suspend._0;
          _coro.state = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
          const last_coro = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = _coro;
          if (_coro.cancelled && !_coro.shielded) {
            _cont(1);
          } else {
            _cont(0);
          }
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = last_coro;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self) {
  if (!self.ready) {
    const _bind$3 = self.state;
    if (_bind$3.$tag === 4) {
      self.ready = true;
      _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, self);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(self) {
  self.cancelled = true;
  if (!self.shielded) {
    _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self);
    return;
  } else {
    return;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel(_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.cancelled && !_coro.shielded) {
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430;
    }
    const _bind$4 = _coro.state;
    if (_bind$4.$tag === 3) {
      _coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(_cont);
    } else {
      $panic();
    }
    return undefined;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param === 0) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(undefined);
  } else {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE3Err(_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__);
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel((_cont_param) => {
    let _err;
    _L: {
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
      let _bind$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _bind$5 = _ok._0;
      } else {
        const _err$2 = _bind$4;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$5 === -1) {
        return;
      } else {
        const _Some = _bind$5;
        const _payload = _Some;
        _cont(_payload);
        return;
      }
    }
    _err_cont(_err);
  });
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(-1);
  } else {
    const _Some = _bind$3;
    const _payload = _Some;
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const coro = _State_0._1;
        const _it = _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(coro.downstream);
        while (true) {
          const _bind$3 = _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(_it);
          if (_bind$3 === undefined) {
            break;
          } else {
            const _Some = _bind$3;
            const _coro = _Some;
            _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
            continue;
          }
        }
        return _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
      }
      case 1: {
        const _$42$try$47$98 = _state$2;
        const coro$2 = _$42$try$47$98._1;
        const _try_err = _$42$try$47$98._0;
        coro$2.state = new _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(_try_err);
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const coro$3 = _State_2._1;
        const _bind$3 = coro$3.state;
        if (_bind$3.$tag === 3) {
          coro$3.state = _M0DTP411moonbitlang5async8internal9coroutine5State4Done__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        }
      }
      default: {
        const _$42$cancellation_handler$47$101 = _state$2;
        const coro$4 = _$42$cancellation_handler$47$101._1;
        const _err = _$42$cancellation_handler$47$101._0;
        if (_err.$tag === 2) {
          coro$4.state = _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(undefined, coro$4);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(_err, coro$4);
          continue _L;
        }
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawn(f, loc) {
  _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id + 1 | 0;
  const _bind$3 = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
  const _bind$4 = [];
  const _bind$5 = _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0), undefined);
  const _bind$6 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id;
  const coro = new _M0TP411moonbitlang5async8internal9coroutine9Coroutine(_bind$6, _bind$3, false, false, true, _bind$5, loc);
  const run = (_discard_) => {
    let _err;
    _L: {
      _L$2: {
        const _bind$7 = f((_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        });
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$8 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L$2;
        }
        if (_bind$8 === -1) {
        } else {
          const _Some = _bind$8;
          const _payload = _Some;
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$cancellation_handler$47$167 = _state$2;
        const _err = _$42$cancellation_handler$47$167._0;
        if (_err.$tag === 2) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
        } else {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
        }
      }
      case 1: {
        const _$42$defer_try$47$162 = _state$2;
        const _defer = _$42$defer_try$47$162._1;
        const _err$2 = _$42$defer_try$47$162._0;
        _defer();
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._1;
        const _cont_param = _State_2._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE(f, _cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.shielded) {
      let _err;
      _L: {
        const _bind$4 = f(_cont, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_payload);
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
    } else {
      _coro.shielded = true;
      const _defer = () => {
        _coro.shielded = false;
      };
      let _err;
      _L: {
        const _bind$4 = f((_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  if (_state.$tag === 0) {
    const _$42$cancellation_handler$47$176 = _state;
    const _err = _$42$cancellation_handler$47$176._0;
    if (_err.$tag === 2) {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
    }
  } else {
    const _State_1 = _state;
    const _cont_param = _State_1._0;
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = f((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
}
function _M0FP411moonbitlang5async8internal11event__loop10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros;
  if (!(_p$2.size === 0)) {
    _M0FP411moonbitlang5async8internal9coroutine10reschedule();
    if (_M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task()) {
      _M0FP411moonbitlang5async8internal11event__loop12set__timeout(0, _M0FP411moonbitlang5async8internal11event__loop10reschedule);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$94 = _state$2;
        const _defer = _$42$defer_try$47$94._1;
        const _err = _$42$defer_try$47$94._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._2;
        const waiter = _State_1._1;
        const _bind$3 = waiter.err;
        let _defer_result;
        if (_bind$3 === undefined) {
          _defer_result = _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(waiter.ret);
        } else {
          const _Some = _bind$3;
          const _err$2 = _Some;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$2);
          continue _L;
        }
        _defer$2();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_defer_result));
      }
      default: {
        const _$42$defer_try$47$95 = _state$2;
        const _defer$3 = _$42$defer_try$47$95._2;
        const controller = _$42$defer_try$47$95._1;
        const _err$2 = _$42$defer_try$47$95._0;
        _M0MP311moonbitlang5async9js__async15AbortController5abort(controller);
        _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$3);
        continue _L;
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(promise, abort_controller, _cont, _err_cont) {
  const waiter = new _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP411moonbitlang5async8internal9coroutine18current__coroutine(), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, undefined);
  const resolve = (value) => {
    waiter.ret = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(value);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  const reject = (err) => {
    waiter.err = new _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(err);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  _M0MP311moonbitlang5async9js__async7JsValue4then(promise, resolve, reject);
  const _defer = () => {
    waiter.coro = undefined;
  };
  if (abort_controller.$tag === 1) {
    const _Some = abort_controller;
    const _controller = _Some._0;
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine7suspend((_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some$2 = _bind$4;
        const _payload = _Some$2;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$4;
        const _payload = _Some;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$148 = _state$2;
        const _defer = _$42$defer_try$47$148._1;
        const _err = _$42$defer_try$47$148._0;
        _defer();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._1;
        const _cont_param = _State_1._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
      case 2: {
        const _$42$try$47$153 = _state$2;
        const _defer$3 = _$42$try$47$153._2;
        const reject = _$42$try$47$153._1;
        const _try_err = _$42$try$47$153._0;
        if (_try_err.$tag === 2) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(_try_err, _defer$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject(_M0FP15Error10to__string(_try_err)), _defer$3);
          continue _L;
        }
      }
      default: {
        const _State_3 = _state$2;
        const _defer$4 = _State_3._3;
        const reject$2 = _State_3._2;
        const resolve = _State_3._1;
        const _cont_param$2 = _State_3._0;
        if (_cont_param$2.$tag === 0) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject$2(_M0MP311moonbitlang5async9js__async7JsValue12abort__error()), _defer$4);
          continue _L;
        } else {
          const _Some = _cont_param$2;
          const _ret = _Some._0;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(resolve(_ret), _defer$4);
          continue _L;
        }
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, abort_signal) {
  const promise = _M0MP311moonbitlang5async9js__async7JsValue12new__promise((resolve, reject) => {
    _M0FP411moonbitlang5async8internal9coroutine5spawn((_cont, _err_cont) => {
      const coro = _M0FP411moonbitlang5async8internal9coroutine18current__coroutine();
      const abort_handler = () => {
        _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort(_signal, abort_handler);
      }
      const _defer = () => {
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener(_signal, abort_handler);
          return;
        } else {
          return;
        }
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        if (_M0MP311moonbitlang5async9js__async11AbortSignal7aborted(_signal)) {
          _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
        }
      }
      let _err;
      _L: {
        const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === undefined) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
    }, "src/js_async/js_async.mbt:215:13-239:7@moonbitlang/async");
  });
  _M0FP411moonbitlang5async8internal11event__loop10reschedule();
  return promise;
}
function _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, logger) {
  const _JsError = self;
  const _value = _JsError._0;
  logger.method_table.method_4(logger.self, { self: _M0MP311moonbitlang5async9js__async7JsValue10to__string(_value), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
}
function _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string(self));
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi(_inner);
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(cause) ? new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(cause) : _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
}
function _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _inner);
  const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self);
  if (_bind$3.$tag === 1) {
    const _Some = _bind$3;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6global(name) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
}
function _M0FP36vectie14moondesk_2dweb6bridge7present(item) {
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) && !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item);
}
function _M0FP36vectie14moondesk_2dweb6bridge3get(target, key) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
}
function _M0FP36vectie14moondesk_2dweb6bridge3put(target, key, item) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key, item);
  return item;
}
function _M0FP36vectie14moondesk_2dweb6bridge4call(target, name, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, name, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge6invoke(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge4text(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge6number(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge5truth(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge5equal(a, b) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moondesk_2dweb6bridge6number(a) === _M0FP36vectie14moondesk_2dweb6bridge6number(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "is", [a, b]);
}
function _M0FP36vectie14moondesk_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(a)}${_M0FP36vectie14moondesk_2dweb6bridge4text(b)}`;
    return _p$2;
  } else {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge6number(a) + _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    return _p$2;
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item) : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge8or__elseHRPC15error5Error(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(item) ? new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item) : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item);
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : item;
}
function _M0FP36vectie14moondesk_2dweb6bridge6object(items) {
  const obj = _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  const _bind$3 = items.len;
  const _bind$4 = items.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _k = _foreach_element._0;
      const _v = _foreach_element._1;
      _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(obj, _k, _v);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return obj;
}
function _M0FP36vectie14moondesk_2dweb6bridge4list(items) {
  return items;
}
function _M0FP36vectie14moondesk_2dweb6bridge7entries(item) {
  const items = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [item]);
  const _p$2 = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  if (_p$2 <= 0) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  } else {
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$2);
    let _tmp$2 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      if (_p$4 < _p$2) {
        const _p$5 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$4);
        _p$3.buf[_p$4] = _p$5;
        _tmp$2 = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$3;
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6spread(items) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(items), "flat", []);
}
function _M0FP36vectie14moondesk_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(item, "call")) ? "function" : "object";
}
function _M0FP36vectie14moondesk_2dweb6bridge7attempt(action) {
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
        const _p$2 = action();
        return _p$2;
      }, undefined);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        result = _ok._0;
      } else {
        const _err = _bind$3;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _Error_ = _try_err;
    const _cause = _Error_._0;
    return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause);
  }
  return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(result);
}
function _M0FP36vectie14moondesk_2dweb6bridge12throw__error(error) {
  const signal = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("AbortSignal"), "abort", [error]);
  return _M0FP36vectie14moondesk_2dweb6bridge4call(signal, "throwIfAborted", []);
}
function _M0FP36vectie14moondesk_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moondesk_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS817(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "0"))) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "1")));
  } else {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "1"));
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge4wait(action, _cont, _err_cont) {
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7checked(action);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const promise = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "resolve", [_tmp$3]);
  const _p$2 = (data) => _M0FP36vectie14moondesk_2dweb6bridge4list([true, data]);
  const _p$3 = (cause) => _M0FP36vectie14moondesk_2dweb6bridge4list([false, cause]);
  const guarded = _M0FP36vectie14moondesk_2dweb6bridge4call(promise, "then", [_p$2, _p$3]);
  const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(guarded, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__, (_cont_param) => {
    let _err;
    _L: {
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS817(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        const _err$2 = _bind$5;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        _cont(_payload);
        return;
      } else {
        return;
      }
    }
    _err_cont(_err);
  }, _err_cont);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _tmp$4;
  if (_tmp$5.$tag === 1) {
    const _Some = _tmp$5;
    const _payload = _Some._0;
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS817(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS836(_state) {
  const _$42$try$47$151 = _state;
  const _try_err = _$42$try$47$151._0;
  let cause;
  _L: {
    switch (_try_err.$tag) {
      case 2: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        cause = _cause;
        break _L;
      }
      case 3: {
        const _Invalid = _try_err;
        const _cause$2 = _Invalid._0;
        cause = _cause$2;
        break _L;
      }
      default: {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$2 = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6reject(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$2]))));
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6reject(cause)));
}
function _M0FP36vectie14moondesk_2dweb6bridge7promise(action) {
  const _p$2 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE((_cont, _err_cont) => {
    let _err;
    _L: {
      const _bind$3 = action(_cont, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS836(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$3 = _tmp$2;
      if (_tmp$3.$tag === 1) {
        const _Some = _tmp$3;
        const _payload = _Some._0;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS836(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP36vectie14moondesk_2dweb6bridge7compare(a, b, op) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const order = _M0MPC16string6String16lexical__compare(_M0FP36vectie14moondesk_2dweb6bridge4text(a), _M0FP36vectie14moondesk_2dweb6bridge4text(b));
    switch (op) {
      case "<": {
        return order < 0;
      }
      case ">": {
        return order > 0;
      }
      case "<=": {
        return order <= 0;
      }
      default: {
        return order >= 0;
      }
    }
  } else {
    const x = _M0FP36vectie14moondesk_2dweb6bridge6number(a);
    const y = _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    switch (op) {
      case "<": {
        return x < y;
      }
      case ">": {
        return x > y;
      }
      case "<=": {
        return x <= y;
      }
      default: {
        return x >= y;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge4bits(a) {
  return Number(BigInt.asIntN(32, $i64_trunc_f64(_M0FP36vectie14moondesk_2dweb6bridge6number(a)))) | 0;
}
function _M0FP36vectie14moondesk_2dweb6bridge8bit__and(a, b) {
  const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge4bits(a) & _M0FP36vectie14moondesk_2dweb6bridge4bits(b);
  return _p$2;
}
function _M0FP36vectie14moondesk_2dweb6bridge5shift(a, b) {
  const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge4bits(a) >> (_M0FP36vectie14moondesk_2dweb6bridge4bits(b) & 31);
  return _p$2;
}
function _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(_state) {
  if (_state.$tag === 0) {
    const _State_0 = _state;
    const _cont_param = _State_0._0;
    return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(_cont_param));
  } else {
    const _$42$try$47$186 = _state;
    const _try_err = _$42$try$47$186._0;
    switch (_try_err.$tag) {
      case 2: {
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause));
      }
      case 3: {
        const _Invalid = _try_err;
        const _cause$2 = _Invalid._0;
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause$2));
      }
      default: {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$2 = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$2])));
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__async(action, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = action((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    if (_bind$4 === undefined) {
      return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
}
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN8_2adeferS906(_cont_param) {
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
}
function _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS907(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_raw = _State_0._9;
      const v_pixels = _State_0._8;
      const v_ctx = _State_0._7;
      const v_canvas = _State_0._6;
      const v_image = _State_0._5;
      const v_alpha = _State_0._4;
      const v_height = _State_0._3;
      const v_width = _State_0._2;
      const v_type = _State_0._1;
      let _tmp$3;
      const _p$2 = "rgb";
      const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_type, _p$2);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "createImageData", [v_width, v_height]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
      } else {
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "getImageData", [0, 0, v_width, v_height]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
      }
      v_image.val = _tmp$3;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(v_alpha, () => _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("atob"), [v_alpha]));
      let v_mask;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_mask = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_mask, () => {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_mask, "length");
        const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_pixels) * _M0FP36vectie14moondesk_2dweb6bridge6number(3);
        const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$4);
        return _p$5;
      }))) {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$4 = "Image mask size mismatch";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$4]);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$5);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
      }
      let v_k = 0;
      while (true) {
        const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_k, v_pixels, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
          const _p$5 = "rgb";
          const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_type, _p$5);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_image.val, "data");
            const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(4) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_k);
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4text(_p$7);
            const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(3) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_k);
            const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_raw, "charCodeAt", [_p$8]);
            let _tmp$6;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$6 = _ok._0;
            } else {
              return _bind$4;
            }
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, _tmp$5, _tmp$6);
            const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_image.val, "data");
            const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge6number(4) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_k);
            const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(_p$9, 1));
            const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(3) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_k);
            const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_raw, "charCodeAt", [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$10, 1)]);
            let _tmp$9;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$9 = _ok._0;
            } else {
              return _bind$5;
            }
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, _tmp$8, _tmp$9);
            const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_image.val, "data");
            const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge6number(4) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_k);
            const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(_p$11, 2));
            const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge6number(3) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_k);
            const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_raw, "charCodeAt", [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$12, 2)]);
            let _tmp$12;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$12 = _ok._0;
            } else {
              return _bind$6;
            }
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$10, _tmp$11, _tmp$12);
          }
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_image.val, "data");
          const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(4) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_k);
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(_p$7, 3));
          let _tmp$6;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_mask)) {
            const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(3) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_k);
            const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_mask, "charCodeAt", [_p$8]);
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$6 = _ok._0;
            } else {
              return _bind$4;
            }
          } else {
            _tmp$6 = 255;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, _tmp$5, _tmp$6);
          v_k = _M0FP36vectie14moondesk_2dweb6bridge3add(v_k, 1);
          v_k;
          continue;
        } else {
          break;
        }
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "putImageData", [v_image.val, 0, 0]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_canvas));
    } else {
      const _State_1 = _state$2;
      const v_raw = _State_1._9;
      const v_pixels = _State_1._8;
      const v_ctx = _State_1._7;
      const v_canvas = _State_1._6;
      const v_image = _State_1._5;
      const v_alpha = _State_1._4;
      const v_height = _State_1._3;
      const v_width = _State_1._2;
      const v_type = _State_1._1;
      const _cont_param = _State_1._0;
      let _err;
      _L: {
        _L$2: {
          const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
            const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_width, _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "width"));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
              const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_height, _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "height"));
              return _p$3;
            }))) {
              const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
              const _p$3 = "Image size mismatch";
              return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$3])));
            }
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "drawImage", [_cont_param, 0, 0]);
            return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
          });
          if (_bind$3.$tag === 1) {
            const _Ok = _bind$3;
            const _x = _Ok._0;
            if (_x.$tag === 1) {
              const _Some = _x;
              const _result = _Some._0;
              const _bind$4 = _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN8_2adeferS906(_cont_param);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
            }
          } else {
            const _Err = _bind$3;
            const _failure = _Err._0;
            const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
            }
            const _bind$6 = _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN8_2adeferS906(_cont_param);
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _ok._0;
            } else {
              return _bind$6;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$5));
          }
          const _bind$4 = _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN8_2adeferS906(_cont_param);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          break _L;
        }
        const _bind$3 = _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN8_2adeferS906(_cont_param);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_alpha);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_canvas));
      } else {
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS1888State__0(undefined, v_type, v_width, v_height, v_alpha, v_image, v_canvas, v_ctx, v_pixels, v_raw);
        continue;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS908(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$168 = _state$2;
        const _defer = _$42$defer_try$47$168._1;
        const _err = _$42$defer_try$47$168._0;
        const _bind$3 = _defer();
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            const _bind$4 = _defer$2();
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          let _bind$4;
          let _err$2;
          _L$2: {
            _L$3: {
              const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _bind$4 = _ok._0;
              } else {
                const _err$3 = _bind$5;
                _err$2 = _err$3._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS22219_2adefer__try_2f168(_err$2, _defer$2);
            continue _L;
          }
          const _bind$5 = _defer$2();
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2228State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS909(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._21;
        const _cont = _$42$for_1._20;
        const _bind$3 = _$42$for_1._19;
        const _bind$4 = _$42$for_1._18;
        const v_work = _$42$for_1._17;
        const v_start = _$42$for_1._16;
        const v_last = _$42$for_1._15;
        const v_text_clip = _$42$for_1._14;
        const v_clip = _$42$for_1._13;
        const v_state = _$42$for_1._12;
        const v_outlines = _$42$for_1._11;
        const v_stack = _$42$for_1._10;
        const v_ctx = _$42$for_1._9;
        const v_signal = _$42$for_1._8;
        const v_scale = _$42$for_1._7;
        const v_page = _$42$for_1._6;
        const v_picture = _$42$for_1._5;
        const v_gradient = _$42$for_1._4;
        const v_glyphs = _$42$for_1._3;
        const v_font = _$42$for_1._2;
        const v_color = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_6054 = _bind$3[_];
          const v_op = _M0FP36vectie14moondesk_2dweb6bridge3get(item_6054, "0");
          const v_p = _M0FP36vectie14moondesk_2dweb6bridge4call(item_6054, "slice", [1]);
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_signal, "throwIfAborted", []);
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$3 = v_work.val;
          let _tmp$4;
          const _p$2 = "text";
          const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$2);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
            _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(4)), "length");
          } else {
            _tmp$4 = 1;
          }
          v_work.val = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$3, _tmp$4);
          v_work.val;
          const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_work.val, 800, ">");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
            v_work.val = 0;
            v_work.val;
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
            const _p$5 = (v_resolve) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout"), [v_resolve, 0]);
            const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$5, [_p$5]);
            let _tmp$6;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$6 = _ok._0;
            } else {
              return _bind$6;
            }
            const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$8 = _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__5(_cont_param, v_color, v_font, v_glyphs, v_gradient, v_picture, v_page, v_scale, v_signal, v_ctx, v_stack, v_outlines, v_state, v_clip, v_text_clip, v_last, v_start, v_work, v_op, v_p, _, _bind$4, _bind$3, _cont, _err_cont));
                let _bind$9;
                if (_bind$8.$tag === 1) {
                  const _ok = _bind$8;
                  _bind$9 = _ok._0;
                } else {
                  const _err$2 = _bind$8;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$9 === undefined) {
                  return;
                } else {
                  const _Some = _bind$9;
                  const _payload = _Some;
                  _cont(_payload);
                  return;
                }
              }
              _err_cont(_err);
            }, _err_cont);
            let _tmp$7;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$7 = _ok._0;
            } else {
              return _bind$7;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__5(_payload, v_color, v_font, v_glyphs, v_gradient, v_picture, v_page, v_scale, v_signal, v_ctx, v_stack, v_outlines, v_state, v_clip, v_text_clip, v_last, v_start, v_work, v_op, v_p, _, _bind$4, _bind$3, _cont, _err_cont);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          } else {
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__4(undefined, v_color, v_font, v_glyphs, v_gradient, v_picture, v_page, v_scale, v_signal, v_ctx, v_stack, v_outlines, v_state, v_clip, v_text_clip, v_last, v_start, v_work, v_op, v_p, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._22;
        const _cont$2 = _State_2._21;
        const _bind$5 = _State_2._20;
        const _bind$6 = _State_2._19;
        const _$2 = _State_2._18;
        const v_work$2 = _State_2._17;
        const v_start$2 = _State_2._16;
        const v_last$2 = _State_2._15;
        const v_text_clip$2 = _State_2._14;
        const v_clip$2 = _State_2._13;
        const v_state$2 = _State_2._12;
        const v_outlines$2 = _State_2._11;
        const v_stack$2 = _State_2._10;
        const v_ctx$2 = _State_2._9;
        const v_signal$2 = _State_2._8;
        const v_scale$2 = _State_2._7;
        const v_page$2 = _State_2._6;
        const v_picture$2 = _State_2._5;
        const v_gradient$2 = _State_2._4;
        const v_glyphs$2 = _State_2._3;
        const v_font$2 = _State_2._2;
        const v_color$2 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2279_2afor__1(_$2 + 1 | 0, v_color$2, v_font$2, v_glyphs$2, v_gradient$2, v_picture$2, v_page$2, v_scale$2, v_signal$2, v_ctx$2, v_stack$2, v_outlines$2, v_state$2, v_clip$2, v_text_clip$2, v_last$2, v_start$2, v_work$2, _bind$6, _bind$5, _cont$2, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._23;
        const _cont$3 = _State_3._22;
        const _bind$7 = _State_3._21;
        const _bind$8 = _State_3._20;
        const _$3 = _State_3._19;
        const v_source = _State_3._18;
        const v_work$3 = _State_3._17;
        const v_start$3 = _State_3._16;
        const v_last$3 = _State_3._15;
        const v_text_clip$3 = _State_3._14;
        const v_clip$3 = _State_3._13;
        const v_state$3 = _State_3._12;
        const v_outlines$3 = _State_3._11;
        const v_stack$3 = _State_3._10;
        const v_ctx$3 = _State_3._9;
        const v_signal$3 = _State_3._8;
        const v_scale$3 = _State_3._7;
        const v_page$3 = _State_3._6;
        const v_picture$3 = _State_3._5;
        const v_gradient$3 = _State_3._4;
        const v_glyphs$3 = _State_3._3;
        const v_font$3 = _State_3._2;
        const v_color$3 = _State_3._1;
        const _cont_param = _State_3._0;
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_signal$3, "throwIfAborted", []);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$3, "save", []);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx$3, "globalAlpha", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state$3.val, "fill"));
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$3, "getTransform", []);
        let v_matrix;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          v_matrix = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "hypot", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_matrix, "a"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_matrix, "b")]);
        let _tmp$3;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$3 = _ok._0;
        } else {
          return _bind$12;
        }
        const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "width"), "<");
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_p$2, () => {
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "hypot", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_matrix, "c"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_matrix, "d")]);
          let _tmp$4;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$4 = _ok._0;
          } else {
            return _bind$14;
          }
          const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "height"), "<");
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$3);
        });
        let v_downsample;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_downsample = _ok._0;
        } else {
          return _bind$13;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx$3, "imageSmoothingEnabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "interpolate"), () => v_downsample));
        const _p$3 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$3, "transform", [1, 0, 0, _p$3, 0, 1]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$3, "drawImage", [_cont_param, 0, 0, 1, 1]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$3, "restore", []);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$3, v_font$3, v_glyphs$3, v_gradient$3, v_picture$3, v_page$3, v_scale$3, v_signal$3, v_ctx$3, v_stack$3, v_outlines$3, v_state$3, v_clip$3, v_text_clip$3, v_last$3, v_start$3, v_work$3, _$3, _bind$8, _bind$7, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._24;
        const _cont$4 = _State_4._23;
        const _bind$17 = _State_4._22;
        const _bind$18 = _State_4._21;
        const _$4 = _State_4._20;
        const v_p = _State_4._19;
        const v_op = _State_4._18;
        const v_work$4 = _State_4._17;
        const v_start$4 = _State_4._16;
        const v_last$4 = _State_4._15;
        const v_text_clip$4 = _State_4._14;
        const v_clip$4 = _State_4._13;
        const v_state$4 = _State_4._12;
        const v_outlines$4 = _State_4._11;
        const v_stack$4 = _State_4._10;
        const v_ctx$4 = _State_4._9;
        const v_signal$4 = _State_4._8;
        const v_scale$4 = _State_4._7;
        const v_page$4 = _State_4._6;
        const v_picture$4 = _State_4._5;
        const v_gradient$4 = _State_4._4;
        const v_glyphs$4 = _State_4._3;
        const v_font$4 = _State_4._2;
        const v_color$4 = _State_4._1;
        const _p$4 = "q";
        if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$4)) {
          const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "save", []);
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _ok._0;
          } else {
            return _bind$19;
          }
          const object_6356 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_6356, v_state$4.val]);
          const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_stack$4, "push", [object_6356]);
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _ok._0;
          } else {
            return _bind$20;
          }
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
          continue _L;
        } else {
          const _p$5 = "Q";
          if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$5)) {
            const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "restore", []);
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _ok._0;
            } else {
              return _bind$19;
            }
            const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_stack$4, "pop", []);
            let _tmp$4;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$4 = _ok._0;
            } else {
              return _bind$20;
            }
            v_state$4.val = _tmp$4;
            v_state$4.val;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
            continue _L;
          } else {
            const _p$6 = "cm";
            if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$6)) {
              const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "transform", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_p])]));
              if (_bind$19.$tag === 1) {
                const _ok = _bind$19;
                _ok._0;
              } else {
                return _bind$19;
              }
              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
              continue _L;
            } else {
              const _p$7 = "m";
              if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$7)) {
                const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "moveTo", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_p])]));
                if (_bind$19.$tag === 1) {
                  const _ok = _bind$19;
                  _ok._0;
                } else {
                  return _bind$19;
                }
                v_last$4.val = v_p;
                v_start$4.val = v_last$4.val;
                v_start$4.val;
                _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                continue _L;
              } else {
                const _p$8 = "l";
                if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$8)) {
                  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "lineTo", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_p])]));
                  if (_bind$19.$tag === 1) {
                    const _ok = _bind$19;
                    _ok._0;
                  } else {
                    return _bind$19;
                  }
                  v_last$4.val = v_p;
                  v_last$4.val;
                  _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                  continue _L;
                } else {
                  const _p$9 = "c";
                  if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$9)) {
                    const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "bezierCurveTo", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_p])]));
                    if (_bind$19.$tag === 1) {
                      const _ok = _bind$19;
                      _ok._0;
                    } else {
                      return _bind$19;
                    }
                    const _p$10 = -_M0FP36vectie14moondesk_2dweb6bridge6number(2);
                    const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_p, "slice", [_p$10]);
                    let _tmp$4;
                    if (_bind$20.$tag === 1) {
                      const _ok = _bind$20;
                      _tmp$4 = _ok._0;
                    } else {
                      return _bind$20;
                    }
                    v_last$4.val = _tmp$4;
                    v_last$4.val;
                    _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                    continue _L;
                  } else {
                    const _p$10 = "v";
                    if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$10)) {
                      const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "bezierCurveTo", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_last$4.val]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_p])]));
                      if (_bind$19.$tag === 1) {
                        const _ok = _bind$19;
                        _ok._0;
                      } else {
                        return _bind$19;
                      }
                      const _p$11 = -_M0FP36vectie14moondesk_2dweb6bridge6number(2);
                      const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_p, "slice", [_p$11]);
                      let _tmp$4;
                      if (_bind$20.$tag === 1) {
                        const _ok = _bind$20;
                        _tmp$4 = _ok._0;
                      } else {
                        return _bind$20;
                      }
                      v_last$4.val = _tmp$4;
                      v_last$4.val;
                      _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                      continue _L;
                    } else {
                      const _p$11 = "y";
                      if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$11)) {
                        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_p]);
                        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
                        const _p$12 = -_M0FP36vectie14moondesk_2dweb6bridge6number(2);
                        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_p, "slice", [_p$12]);
                        let _tmp$6;
                        if (_bind$19.$tag === 1) {
                          const _ok = _bind$19;
                          _tmp$6 = _ok._0;
                        } else {
                          return _bind$19;
                        }
                        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "bezierCurveTo", _M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "from", [_tmp$6])]));
                        if (_bind$20.$tag === 1) {
                          const _ok = _bind$20;
                          _ok._0;
                        } else {
                          return _bind$20;
                        }
                        const _p$13 = -_M0FP36vectie14moondesk_2dweb6bridge6number(2);
                        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_p, "slice", [_p$13]);
                        let _tmp$7;
                        if (_bind$21.$tag === 1) {
                          const _ok = _bind$21;
                          _tmp$7 = _ok._0;
                        } else {
                          return _bind$21;
                        }
                        v_last$4.val = _tmp$7;
                        v_last$4.val;
                        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                        continue _L;
                      } else {
                        const _p$12 = "h";
                        if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$12)) {
                          const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "closePath", []);
                          if (_bind$19.$tag === 1) {
                            const _ok = _bind$19;
                            _ok._0;
                          } else {
                            return _bind$19;
                          }
                          v_last$4.val = v_start$4.val;
                          v_last$4.val;
                          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                          continue _L;
                        } else {
                          const _p$13 = "re";
                          if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$13)) {
                            const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "rect", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_p])]));
                            if (_bind$19.$tag === 1) {
                              const _ok = _bind$19;
                              _ok._0;
                            } else {
                              return _bind$19;
                            }
                            const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_p, "slice", [0, 2]);
                            let _tmp$4;
                            if (_bind$20.$tag === 1) {
                              const _ok = _bind$20;
                              _tmp$4 = _ok._0;
                            } else {
                              return _bind$20;
                            }
                            v_last$4.val = _tmp$4;
                            v_start$4.val = v_last$4.val;
                            v_start$4.val;
                            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                            continue _L;
                          } else {
                            let _tmp$4;
                            const _p$14 = "W";
                            if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$14)) {
                              _tmp$4 = true;
                            } else {
                              const _p$15 = "W*";
                              _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$15);
                            }
                            if (_tmp$4) {
                              let _tmp$5;
                              const _p$15 = "W";
                              const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$15);
                              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
                                const _p$17 = "nonzero";
                                _tmp$5 = _p$17;
                              } else {
                                const _p$17 = "evenodd";
                                _tmp$5 = _p$17;
                              }
                              v_clip$4.val = _tmp$5;
                              v_clip$4.val;
                              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                              continue _L;
                            } else {
                              let _tmp$5;
                              const _p$15 = "S";
                              if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$15)) {
                                _tmp$5 = true;
                              } else {
                                let _tmp$6;
                                const _p$16 = "s";
                                if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$16)) {
                                  _tmp$6 = true;
                                } else {
                                  let _tmp$7;
                                  const _p$17 = "f";
                                  if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$17)) {
                                    _tmp$7 = true;
                                  } else {
                                    let _tmp$8;
                                    const _p$18 = "f*";
                                    if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$18)) {
                                      _tmp$8 = true;
                                    } else {
                                      let _tmp$9;
                                      const _p$19 = "B";
                                      if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$19)) {
                                        _tmp$9 = true;
                                      } else {
                                        let _tmp$10;
                                        const _p$20 = "b";
                                        if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$20)) {
                                          _tmp$10 = true;
                                        } else {
                                          let _tmp$11;
                                          const _p$21 = "B*";
                                          if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$21)) {
                                            _tmp$11 = true;
                                          } else {
                                            let _tmp$12;
                                            const _p$22 = "b*";
                                            if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$22)) {
                                              _tmp$12 = true;
                                            } else {
                                              const _p$23 = "n";
                                              _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$23);
                                            }
                                            _tmp$11 = _tmp$12;
                                          }
                                          _tmp$10 = _tmp$11;
                                        }
                                        _tmp$9 = _tmp$10;
                                      }
                                      _tmp$8 = _tmp$9;
                                    }
                                    _tmp$7 = _tmp$8;
                                  }
                                  _tmp$6 = _tmp$7;
                                }
                                _tmp$5 = _tmp$6;
                              }
                              if (_tmp$5) {
                                const _p$16 = "s";
                                const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$16);
                                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$17, () => {
                                  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_op, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
                                  const _p$18 = "b";
                                  const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$18);
                                  return _p$19;
                                }))) {
                                  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "closePath", []);
                                  if (_bind$19.$tag === 1) {
                                    const _ok = _bind$19;
                                    _ok._0;
                                  } else {
                                    return _bind$19;
                                  }
                                }
                                const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
                                const _p$18 = "^[fBb]";
                                const _p$19 = "";
                                const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$18, _p$19]), "test", [v_op]);
                                let _tmp$7;
                                if (_bind$19.$tag === 1) {
                                  const _ok = _bind$19;
                                  _tmp$7 = _ok._0;
                                } else {
                                  return _bind$19;
                                }
                                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$7)) {
                                  _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx$4, "globalAlpha", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state$4.val, "fill"));
                                  let _tmp$8;
                                  const _p$20 = "*";
                                  const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_op, "endsWith", [_p$20]);
                                  let _tmp$9;
                                  if (_bind$20.$tag === 1) {
                                    const _ok = _bind$20;
                                    _tmp$9 = _ok._0;
                                  } else {
                                    return _bind$20;
                                  }
                                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$9)) {
                                    const _p$21 = "evenodd";
                                    _tmp$8 = _p$21;
                                  } else {
                                    const _p$21 = "nonzero";
                                    _tmp$8 = _p$21;
                                  }
                                  const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "fill", [_tmp$8]);
                                  if (_bind$21.$tag === 1) {
                                    const _ok = _bind$21;
                                    _ok._0;
                                  } else {
                                    return _bind$21;
                                  }
                                }
                                const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
                                const _p$20 = "^[sSBb]";
                                const _p$21 = "";
                                const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$20, _p$21]), "test", [v_op]);
                                let _tmp$9;
                                if (_bind$20.$tag === 1) {
                                  const _ok = _bind$20;
                                  _tmp$9 = _ok._0;
                                } else {
                                  return _bind$20;
                                }
                                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$9)) {
                                  _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx$4, "globalAlpha", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state$4.val, "stroke"));
                                  const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "stroke", []);
                                  if (_bind$21.$tag === 1) {
                                    const _ok = _bind$21;
                                    _ok._0;
                                  } else {
                                    return _bind$21;
                                  }
                                }
                                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_clip$4.val)) {
                                  const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "clip", [v_clip$4.val]);
                                  if (_bind$21.$tag === 1) {
                                    const _ok = _bind$21;
                                    _ok._0;
                                  } else {
                                    return _bind$21;
                                  }
                                  v_clip$4.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
                                  v_clip$4.val;
                                }
                                const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "beginPath", []);
                                if (_bind$21.$tag === 1) {
                                  const _ok = _bind$21;
                                  _ok._0;
                                } else {
                                  return _bind$21;
                                }
                                _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                continue _L;
                              } else {
                                const _p$16 = "d";
                                if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$16)) {
                                  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "setLineDash", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
                                  if (_bind$19.$tag === 1) {
                                    const _ok = _bind$19;
                                    _ok._0;
                                  } else {
                                    return _bind$19;
                                  }
                                  _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx$4, "lineDashOffset", _M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(1)));
                                  _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                  continue _L;
                                } else {
                                  const _p$17 = "J";
                                  if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$17)) {
                                    const _p$18 = "butt";
                                    const _p$19 = "round";
                                    const _p$20 = "square";
                                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx$4, "lineCap", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19, _p$20]), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(0)))));
                                    _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                    continue _L;
                                  } else {
                                    const _p$18 = "j";
                                    if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$18)) {
                                      const _p$19 = "miter";
                                      const _p$20 = "round";
                                      const _p$21 = "bevel";
                                      _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx$4, "lineJoin", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$19, _p$20, _p$21]), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(0)))));
                                      _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                      continue _L;
                                    } else {
                                      const _p$19 = "M";
                                      if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$19)) {
                                        _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx$4, "miterLimit", _M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(0)));
                                        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                        continue _L;
                                      } else {
                                        const _p$20 = "w";
                                        if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$20)) {
                                          _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx$4, "lineWidth", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), () => {
                                            const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge6number(1) / _M0FP36vectie14moondesk_2dweb6bridge6number(v_scale$4);
                                            return _p$21;
                                          }));
                                          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                          continue _L;
                                        } else {
                                          const _p$21 = "stroke";
                                          if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$21)) {
                                            const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_color$4.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
                                            let _tmp$6;
                                            if (_bind$19.$tag === 1) {
                                              const _ok = _bind$19;
                                              _tmp$6 = _ok._0;
                                            } else {
                                              return _bind$19;
                                            }
                                            _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx$4, "strokeStyle", _tmp$6);
                                            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                            continue _L;
                                          } else {
                                            const _p$22 = "fill";
                                            if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$22)) {
                                              const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_color$4.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
                                              let _tmp$6;
                                              if (_bind$19.$tag === 1) {
                                                const _ok = _bind$19;
                                                _tmp$6 = _ok._0;
                                              } else {
                                                return _bind$19;
                                              }
                                              _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx$4, "fillStyle", _tmp$6);
                                              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                              continue _L;
                                            } else {
                                              const _p$23 = "alpha";
                                              if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$23)) {
                                                _M0FP36vectie14moondesk_2dweb6bridge3put(v_state$4.val, "stroke", _M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(0)));
                                                _M0FP36vectie14moondesk_2dweb6bridge3put(v_state$4.val, "fill", _M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(1)));
                                                _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                                continue _L;
                                              } else {
                                                const _p$24 = "font";
                                                if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$24)) {
                                                  const _tmp$6 = v_state$4.val;
                                                  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_font$4.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
                                                  let _tmp$7;
                                                  if (_bind$19.$tag === 1) {
                                                    const _ok = _bind$19;
                                                    _tmp$7 = _ok._0;
                                                  } else {
                                                    return _bind$19;
                                                  }
                                                  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "font", _tmp$7);
                                                  _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                                  continue _L;
                                                } else {
                                                  const _p$25 = "text";
                                                  if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$25)) {
                                                    const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(3)), 4, ">=");
                                                    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
                                                      const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge8or__elseHRPC15error5Error(v_text_clip$4.val, () => _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Path2D"), []));
                                                      let _tmp$6;
                                                      if (_bind$19.$tag === 1) {
                                                        const _ok = _bind$19;
                                                        _tmp$6 = _ok._0;
                                                      } else {
                                                        return _bind$19;
                                                      }
                                                      v_text_clip$4.val = _tmp$6;
                                                      v_text_clip$4.val;
                                                    }
                                                    const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_glyphs$4.val, [v_ctx$4, v_p, v_state$4.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_page$4, "paths"), v_outlines$4, v_text_clip$4.val]);
                                                    if (_bind$19.$tag === 1) {
                                                      const _ok = _bind$19;
                                                      _ok._0;
                                                    } else {
                                                      return _bind$19;
                                                    }
                                                    _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                                    continue _L;
                                                  } else {
                                                    const _p$26 = "clipText";
                                                    if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$26)) {
                                                      const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "getTransform", []);
                                                      let v_transform;
                                                      if (_bind$19.$tag === 1) {
                                                        const _ok = _bind$19;
                                                        v_transform = _ok._0;
                                                      } else {
                                                        return _bind$19;
                                                      }
                                                      const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "resetTransform", []);
                                                      if (_bind$20.$tag === 1) {
                                                        const _ok = _bind$20;
                                                        _ok._0;
                                                      } else {
                                                        return _bind$20;
                                                      }
                                                      const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "clip", [v_text_clip$4.val]);
                                                      if (_bind$21.$tag === 1) {
                                                        const _ok = _bind$21;
                                                        _ok._0;
                                                      } else {
                                                        return _bind$21;
                                                      }
                                                      const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx$4, "setTransform", [v_transform]);
                                                      if (_bind$22.$tag === 1) {
                                                        const _ok = _bind$22;
                                                        _ok._0;
                                                      } else {
                                                        return _bind$22;
                                                      }
                                                      v_text_clip$4.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
                                                      v_text_clip$4.val;
                                                      _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                                      continue _L;
                                                    } else {
                                                      const _p$27 = "shading";
                                                      if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$27)) {
                                                        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_gradient$4.val, [v_ctx$4, v_p, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state$4.val, "fill")]);
                                                        if (_bind$19.$tag === 1) {
                                                          const _ok = _bind$19;
                                                          _ok._0;
                                                        } else {
                                                          return _bind$19;
                                                        }
                                                        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__2(undefined, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                                        continue _L;
                                                      } else {
                                                        const _p$28 = "image";
                                                        if (_M0FP36vectie14moondesk_2dweb6bridge5equal(v_op, _p$28)) {
                                                          const v_source$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_page$4, "images"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_p, _M0FP36vectie14moondesk_2dweb6bridge4text(0))));
                                                          const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_picture$4.val, [v_source$2, _M0FP36vectie14moondesk_2dweb6bridge3get(v_ctx$4, "fillStyle")]);
                                                          let _tmp$6;
                                                          if (_bind$19.$tag === 1) {
                                                            const _ok = _bind$19;
                                                            _tmp$6 = _ok._0;
                                                          } else {
                                                            return _bind$19;
                                                          }
                                                          const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param$2) => {
                                                            let _err;
                                                            _L$2: {
                                                              const _bind$21 = _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__3(_cont_param$2, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, v_source$2, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4));
                                                              let _bind$22;
                                                              if (_bind$21.$tag === 1) {
                                                                const _ok = _bind$21;
                                                                _bind$22 = _ok._0;
                                                              } else {
                                                                const _err$2 = _bind$21;
                                                                _err = _err$2._0;
                                                                break _L$2;
                                                              }
                                                              if (_bind$22 === undefined) {
                                                                return;
                                                              } else {
                                                                const _Some = _bind$22;
                                                                const _payload = _Some;
                                                                _cont$4(_payload);
                                                                return;
                                                              }
                                                            }
                                                            _err_cont$4(_err);
                                                          }, _err_cont$4);
                                                          let _tmp$7;
                                                          if (_bind$20.$tag === 1) {
                                                            const _ok = _bind$20;
                                                            _tmp$7 = _ok._0;
                                                          } else {
                                                            return _bind$20;
                                                          }
                                                          const _tmp$8 = _tmp$7;
                                                          if (_tmp$8.$tag === 1) {
                                                            const _Some = _tmp$8;
                                                            const _payload = _Some._0;
                                                            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__3(_payload, v_color$4, v_font$4, v_glyphs$4, v_gradient$4, v_picture$4, v_page$4, v_scale$4, v_signal$4, v_ctx$4, v_stack$4, v_outlines$4, v_state$4, v_clip$4, v_text_clip$4, v_last$4, v_start$4, v_work$4, v_source$2, _$4, _bind$18, _bind$17, _cont$4, _err_cont$4);
                                                            continue _L;
                                                          } else {
                                                            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
                                                          }
                                                        } else {
                                                          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
                                                          const _p$29 = "Unsupported paint operation";
                                                          const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$29]);
                                                          let _tmp$7;
                                                          if (_bind$19.$tag === 1) {
                                                            const _ok = _bind$19;
                                                            _tmp$7 = _ok._0;
                                                          } else {
                                                            return _bind$19;
                                                          }
                                                          const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$7);
                                                          let _tmp$8;
                                                          if (_bind$20.$tag === 1) {
                                                            const _ok = _bind$20;
                                                            _tmp$8 = _ok._0;
                                                          } else {
                                                            return _bind$20;
                                                          }
                                                          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._24;
        const _cont$5 = _State_5._23;
        const _bind$19 = _State_5._22;
        const _bind$20 = _State_5._21;
        const _$5 = _State_5._20;
        const v_p$2 = _State_5._19;
        const v_op$2 = _State_5._18;
        const v_work$5 = _State_5._17;
        const v_start$5 = _State_5._16;
        const v_last$5 = _State_5._15;
        const v_text_clip$5 = _State_5._14;
        const v_clip$5 = _State_5._13;
        const v_state$5 = _State_5._12;
        const v_outlines$5 = _State_5._11;
        const v_stack$5 = _State_5._10;
        const v_ctx$5 = _State_5._9;
        const v_signal$5 = _State_5._8;
        const v_scale$5 = _State_5._7;
        const v_page$5 = _State_5._6;
        const v_picture$5 = _State_5._5;
        const v_gradient$5 = _State_5._4;
        const v_glyphs$5 = _State_5._3;
        const v_font$5 = _State_5._2;
        const v_color$5 = _State_5._1;
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_signal$5, "throwIfAborted", []);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2278State__4(undefined, v_color$5, v_font$5, v_glyphs$5, v_gradient$5, v_picture$5, v_page$5, v_scale$5, v_signal$5, v_ctx$5, v_stack$5, v_outlines$5, v_state$5, v_clip$5, v_text_clip$5, v_last$5, v_start$5, v_work$5, v_op$2, v_p$2, _$5, _bind$20, _bind$19, _cont$5, _err_cont$5);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initialize(_bindings) {
  const v_color = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_font = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_glyphs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_gradient = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_picture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_paint_page = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_components) => {
    let v_r = _M0FP36vectie14moondesk_2dweb6bridge3get(v_components, "0");
    let v_g = _M0FP36vectie14moondesk_2dweb6bridge3get(v_components, "1");
    let v_b = _M0FP36vectie14moondesk_2dweb6bridge3get(v_components, "2");
    const v_k = _M0FP36vectie14moondesk_2dweb6bridge3get(v_components, "3");
    const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_components, "length"), 1);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
      v_b = v_r;
      v_g = v_b;
      v_g;
    } else {
      const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_components, "length"), 4);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
        const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge6number(1) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [1, _M0FP36vectie14moondesk_2dweb6bridge3add(v_r, v_k)]));
        v_r = _p$5;
        v_r;
        const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge6number(1) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [1, _M0FP36vectie14moondesk_2dweb6bridge3add(v_g, v_k)]));
        v_g = _p$6;
        v_g;
        const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(1) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [1, _M0FP36vectie14moondesk_2dweb6bridge3add(v_b, v_k)]));
        v_b = _p$7;
        v_b;
      } else {
        const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_components, "length"), 3);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$6 = "Unsupported color space";
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$6]));
        }
      }
    }
    const _p$4 = "rgb(";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_r, v_g, v_b]);
    const _p$5 = (v_c) => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge6number(255) * _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [1, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [0, v_c])]));
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "round", [_p$6]);
    };
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "map", [_p$5]);
    const _p$6 = ",";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$4, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "join", [_p$6]));
    const _p$7 = ")";
    return _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$4, _p$7);
  };
  v_color.val = _p$2;
  const _p$3 = (v_name) => {
    let v_family;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$4 = "mono|courier|typewriter|cmtt";
    const _p$5 = "i";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$4, _p$5]), "test", [v_name]))) {
      const _p$6 = "monospace";
      v_family = _p$6;
    } else {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$6 = "helvetica|arial|sans|cmss";
      const _p$7 = "i";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$6, _p$7]), "test", [v_name]))) {
        const _p$8 = "sans-serif";
        v_family = _p$8;
      } else {
        const _p$8 = "serif";
        v_family = _p$8;
      }
    }
    let v_italic;
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$6 = "italic|oblique|cmti|cmmi";
    const _p$7 = "i";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$6, _p$7]), "test", [v_name]))) {
      const _p$8 = "italic ";
      v_italic = _p$8;
    } else {
      const _p$8 = "";
      v_italic = _p$8;
    }
    let v_bold;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$8 = "bold|cmbx";
    const _p$9 = "i";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8, _p$9]), "test", [v_name]))) {
      const _p$10 = "bold ";
      v_bold = _p$10;
    } else {
      const _p$10 = "";
      v_bold = _p$10;
    }
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3add(v_italic, v_bold);
    const _p$10 = "100px ";
    return _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$5, _p$10), v_family);
  };
  v_font.val = _p$3;
  const _p$4 = (v_ctx, v_args, v_state, v_paths, v_outlines, v_text_clip) => {
    const v_size = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "0");
    const v_horizontal = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "1");
    const v_rise = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "2");
    const v_render_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "3");
    const v_placements = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "4");
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge8bit__and(v_render_mode, 3);
    const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_size);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$5, () => {
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_horizontal);
      return _p$6;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "save", []);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "font", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "font"));
    const _p$6 = "alphabetic";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "textBaseline", _p$6);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_placements);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_1130 = _bind$5[_];
        _L: {
          const v_a = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1130, "0");
          const v_b = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1130, "1");
          const v_c = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1130, "2");
          const v_d = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1130, "3");
          const v_e = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1130, "4");
          const v_f = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1130, "5");
          const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1130, "6");
          const v_width = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1130, "7");
          const v_px = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1130, "8");
          const v_py = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1130, "9");
          const v_path = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1130, "10");
          const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_path, 0, "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$7, () => {
            const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "trim", []));
            return _p$8;
          }))) {
            break _L;
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "save", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "transform", [v_a, v_b, v_c, v_d, v_e, v_f]);
          const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_px) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_size);
          const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$8) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_horizontal);
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_rise);
          const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_py) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_size);
          const _p$11 = _tmp$3 - _M0FP36vectie14moondesk_2dweb6bridge6number(_p$10);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "translate", [_p$9, _p$11]);
          const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_path, 0, ">=");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$12, () => {
            const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge6global("Path2D"));
            const _p$14 = "function";
            const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$13, _p$14);
            return _p$15;
          }))) {
            const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_outlines, "has", [v_path]));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_outlines, "set", [v_path, _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Path2D"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_paths, _M0FP36vectie14moondesk_2dweb6bridge4text(v_path))])]);
            }
            const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_size) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_horizontal);
            const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$14) / _M0FP36vectie14moondesk_2dweb6bridge6number(1000);
            const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_size) / _M0FP36vectie14moondesk_2dweb6bridge6number(1000);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "scale", [_p$15, _p$16]);
            const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_render_mode, 4, ">=");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_text_clip, "addPath", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_outlines, "get", [v_path]), _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "getTransform", [])]);
            }
            const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_mode, 0);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$18, () => {
              const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_mode, 2);
              return _p$19;
            }))) {
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "globalAlpha", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "fill"));
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "fill", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_outlines, "get", [v_path])]);
            }
            const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_mode, 1);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$19, () => {
              const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_mode, 2);
              return _p$20;
            }))) {
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "globalAlpha", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stroke"));
              const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_ctx, "lineWidth"));
              const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge6number(1000) / _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "abs", [v_size]));
              const _p$21 = _tmp$4 * _M0FP36vectie14moondesk_2dweb6bridge6number(_p$20);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "lineWidth", _p$21);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "stroke", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_outlines, "get", [v_path])]);
            }
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "restore", []);
            break _L;
          }
          const v_measured = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "measureText", [v_value]), "width");
          let v_fit;
          const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_measured, 0, ">");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$13, () => {
            const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_width, 0, ">");
            return _p$14;
          }))) {
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
            const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(100) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_width);
            const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$14) / _M0FP36vectie14moondesk_2dweb6bridge6number(v_measured);
            v_fit = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "min", [2, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "max", [0.5, _p$15])]);
          } else {
            v_fit = 1;
          }
          const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_size) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_horizontal);
          const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$14) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_fit);
          const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$15) / _M0FP36vectie14moondesk_2dweb6bridge6number(100);
          const _p$17 = -_M0FP36vectie14moondesk_2dweb6bridge6number(v_size);
          const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$17) / _M0FP36vectie14moondesk_2dweb6bridge6number(100);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "scale", [_p$16, _p$18]);
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_mode, 0);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$19, () => {
            const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_mode, 2);
            return _p$20;
          }))) {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "globalAlpha", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "fill"));
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "fillText", [v_value, 0, 0]);
          }
          const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_mode, 1);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$20, () => {
            const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_mode, 2);
            return _p$21;
          }))) {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "globalAlpha", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stroke"));
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_ctx, "lineWidth"));
            const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge6number(100) / _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "abs", [v_size]));
            const _p$22 = _tmp$4 * _M0FP36vectie14moondesk_2dweb6bridge6number(_p$21);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "lineWidth", _p$22);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "strokeText", [v_value, 0, 0]);
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "restore", []);
          break _L;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "restore", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_glyphs.val = _p$4;
  const _p$5 = (v_ctx, arg_1, v_alpha) => {
    const v_coords = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_1, "0");
    const v_stops = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_1, "1");
    const v_extend = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_1, "2");
    const v_box = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_1, "3");
    let v_shade;
    const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_coords, "length"), 4);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
      v_shade = _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "createLinearGradient", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_coords])]));
    } else {
      v_shade = _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "createRadialGradient", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_coords])]));
    }
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_extend, _M0FP36vectie14moondesk_2dweb6bridge4text(0)));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
      const _p$8 = "transparent";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_shade, "addColorStop", [0, _p$8]);
    }
    const _p$8 = (v_stop, v_index) => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_index);
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stops, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      const _p$10 = _tmp$2 / _M0FP36vectie14moondesk_2dweb6bridge6number(_p$9);
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_shade, "addColorStop", [_p$10, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_color.val, [v_stop])]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_stops, "forEach", [_p$8]);
    const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_extend, _M0FP36vectie14moondesk_2dweb6bridge4text(1)));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
      const _p$10 = "transparent";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_shade, "addColorStop", [1, _p$10]);
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "save", []);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "globalAlpha", v_alpha);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "fillStyle", v_shade);
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_box, "length"), 4);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        const v_x = _M0FP36vectie14moondesk_2dweb6bridge3get(v_box, "0");
        const v_y = _M0FP36vectie14moondesk_2dweb6bridge3get(v_box, "1");
        const v_right = _M0FP36vectie14moondesk_2dweb6bridge3get(v_box, "2");
        const v_top = _M0FP36vectie14moondesk_2dweb6bridge3get(v_box, "3");
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_right) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_x);
        const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_top) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_y);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "fillRect", [v_x, v_y, _p$11, _p$12]);
      } else {
        const v_inverse = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        v_inverse.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "getTransform", []), "inverse", []);
        const group_3067 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_ctx, "canvas");
        const v_width = _M0FP36vectie14moondesk_2dweb6bridge3get(group_3067, "width");
        const v_height = _M0FP36vectie14moondesk_2dweb6bridge3get(group_3067, "height");
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([0, 0]), _M0FP36vectie14moondesk_2dweb6bridge4list([0, v_height]), _M0FP36vectie14moondesk_2dweb6bridge4list([v_width, 0]), _M0FP36vectie14moondesk_2dweb6bridge4list([v_width, v_height])]);
        const _p$11 = (arg_0) => {
          const v_x$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
          const v_y$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
          return _M0FP36vectie14moondesk_2dweb6bridge4call(v_inverse.val, "transformPoint", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: v_x$2 }, { _0: "y", _1: v_y$2 }], 2))]);
        };
        const v_corners = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "map", [_p$11]);
        const _p$12 = (v_p) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_p, "x");
        const v_xs = _M0FP36vectie14moondesk_2dweb6bridge4call(v_corners, "map", [_p$12]);
        const _p$13 = (v_p) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_p, "y");
        const v_ys = _M0FP36vectie14moondesk_2dweb6bridge4call(v_corners, "map", [_p$13]);
        v_x.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_xs])]));
        v_y.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_ys])]));
        const _tmp$3 = v_x.val;
        const _tmp$4 = v_y.val;
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_xs])]))) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_x.val);
        const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_ys])]))) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_y.val);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "fillRect", [_tmp$3, _tmp$4, _p$14, _p$15]);
      }
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_ctx, "restore", []);
    if (outcome.$tag === 1) {
    } else {
      const _Err = outcome;
      const _cause = _Err._0;
      _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_gradient.val = _p$5;
  const _p$6 = (arg_0, v_ink) => {
    const v_type = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "type");
    const v_width = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "width");
    const v_height = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "height");
    const v_bytes = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "bytes");
    const v_alpha = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "alpha");
    const v_invert = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "invert");
    return _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_image = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_width) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_height);
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_p$7, 8388608, ">");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_width, 1, "<");
        return _p$9;
      }), () => {
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_height, 1, "<");
        return _p$9;
      }))) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$9 = "Image size limit";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$9]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$3);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$9 = "canvas";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "createElement", [_p$9]);
      let v_canvas;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_canvas = _ok._0;
      } else {
        return _bind$3;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_canvas, "width", v_width);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_canvas, "height", v_height);
      const _p$10 = "2d";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_canvas, "getContext", [_p$10]);
      let v_ctx;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_ctx = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_width) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_height);
      const v_pixels = _p$11;
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("atob"), [v_bytes]);
      let v_raw;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_raw = _ok._0;
      } else {
        return _bind$5;
      }
      const _p$12 = "stencil";
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_type, _p$12);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_width) / _M0FP36vectie14moondesk_2dweb6bridge6number(8);
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "ceil", [_p$14]);
        let v_stride;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          v_stride = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_raw, "length");
        const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_stride) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_height);
        const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$15);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$17 = "Invalid stencil data";
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$17]);
          let _tmp$6;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$6 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$6);
          let _tmp$7;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$7 = _ok._0;
          } else {
            return _bind$8;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "fillStyle", v_ink);
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "fillRect", [0, 0, v_width, v_height]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "getImageData", [0, 0, v_width, v_height]);
        let v_image$2;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          v_image$2 = _ok._0;
        } else {
          return _bind$8;
        }
        let v_y = 0;
        while (true) {
          const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_y, v_height, "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
            let v_x = 0;
            while (true) {
              const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_x, v_width, "<");
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
                const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_y) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_stride);
                const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_raw, "charCodeAt", [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$19, _M0FP36vectie14moondesk_2dweb6bridge5shift(v_x, 3))]);
                let _tmp$5;
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _tmp$5 = _ok._0;
                } else {
                  return _bind$9;
                }
                const v_bit = _M0FP36vectie14moondesk_2dweb6bridge8bit__and(_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge5shift(128, _M0FP36vectie14moondesk_2dweb6bridge8bit__and(v_x, 7)));
                const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [v_bit]);
                let _tmp$6;
                if (_bind$10.$tag === 1) {
                  const _ok = _bind$10;
                  _tmp$6 = _ok._0;
                } else {
                  return _bind$10;
                }
                const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, v_invert);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
                  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_image$2, "data");
                  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(4);
                  const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_y) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_width);
                  const _p$22 = _tmp$8 * _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(_p$21, v_x));
                  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(_p$22, 3)), 0);
                }
                v_x = _M0FP36vectie14moondesk_2dweb6bridge3add(v_x, 1);
                v_x;
                continue;
              } else {
                break;
              }
            }
            v_y = _M0FP36vectie14moondesk_2dweb6bridge3add(v_y, 1);
            v_y;
            continue;
          } else {
            break;
          }
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "putImageData", [v_image$2, 0, 0]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_canvas));
      }
      const _p$14 = "jpeg";
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_type, _p$14);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Blob");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Uint8Array");
        const _p$16 = (v_c) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_c, "charCodeAt", [0]);
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "from", [v_raw, _p$16]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$5]);
        const _p$17 = "image/jpeg";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$17 }], 1))]);
        let v_blob;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          v_blob = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("createImageBitmap"), [v_blob]);
        let _tmp$7;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$7 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
          let _err;
          _L: {
            const _bind$10 = _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS1888State__1(_cont_param, v_type, v_width, v_height, v_alpha, v_image, v_canvas, v_ctx, v_pixels, v_raw));
            let _tmp$8;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$9 = _tmp$8;
            if (_tmp$9.$tag === 1) {
              const _Some = _tmp$9;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS1888State__1(_payload, v_type, v_width, v_height, v_alpha, v_image, v_canvas, v_ctx, v_pixels, v_raw));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        const _p$16 = "rgb";
        const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_type, _p$16);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$17, () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_raw, "length");
          const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_pixels) * _M0FP36vectie14moondesk_2dweb6bridge6number(3);
          const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$18);
          return _p$19;
        }))) {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$18 = "Image encoding";
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$18]);
          let _tmp$4;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$4 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
          let _tmp$5;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$5 = _ok._0;
          } else {
            return _bind$7;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        } else {
          return _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS1888State__0(undefined, v_type, v_width, v_height, v_alpha, v_image, v_canvas, v_ctx, v_pixels, v_raw));
        }
      }
    });
  };
  v_picture.val = _p$6;
  const _p$7 = (v_page, v_canvas, v_scale, v_signal) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$8 = "2d";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_canvas, "getContext", [_p$8]);
    let v_ctx;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_ctx = _ok._0;
    } else {
      return _bind$3;
    }
    const v_stack = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    let v_outlines;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_outlines = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$2 = v_font.val;
    const _p$9 = "";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$9]);
    let _tmp$3;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$3 = _ok._0;
    } else {
      return _bind$5;
    }
    const v_state = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "font", _1: _tmp$3 }, { _0: "fill", _1: 1 }, { _0: "stroke", _1: 1 }], 3)));
    const v_clip = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge11null__value);
    const v_text_clip = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge11null__value);
    const v_last = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge4list([0, 0]));
    const v_start = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge4list([0, 0]));
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "save", []);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _defer = () => {
      while (true) {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stack, "length"))) {
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "restore", []);
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_stack, "pop", []);
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          continue;
        } else {
          break;
        }
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "restore", []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    };
    let _err;
    _L: {
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _p$10 = "#fff";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "fillStyle", _p$10);
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "fillRect", [0, 0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_canvas, "width"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_canvas, "height")]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _p$11 = "#000";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "fillStyle", _M0FP36vectie14moondesk_2dweb6bridge3put(v_ctx, "strokeStyle", _p$11));
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "scale", [v_scale, v_scale]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const checked_5659 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_page, "rotate");
        if (_M0FP36vectie14moondesk_2dweb6bridge5equal(checked_5659, 0)) {
          const _p$12 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "transform", [1, 0, 0, _p$12, 0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_page, "height")]);
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
        } else {
          if (_M0FP36vectie14moondesk_2dweb6bridge5equal(checked_5659, 90)) {
            const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "transform", [0, 1, 1, 0, 0, 0]);
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _ok._0;
            } else {
              return _bind$10;
            }
          } else {
            if (_M0FP36vectie14moondesk_2dweb6bridge5equal(checked_5659, 180)) {
              const _p$12 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
              const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "transform", [_p$12, 0, 0, 1, _M0FP36vectie14moondesk_2dweb6bridge3get(v_page, "width"), 0]);
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _ok._0;
              } else {
                return _bind$10;
              }
            } else {
              if (_M0FP36vectie14moondesk_2dweb6bridge5equal(checked_5659, 270)) {
                const _p$12 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
                const _p$13 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
                const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "transform", [0, _p$12, _p$13, 0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_page, "height"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_page, "width")]);
                if (_bind$10.$tag === 1) {
                  const _ok = _bind$10;
                  _ok._0;
                } else {
                  return _bind$10;
                }
              } else {
                const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
                const _p$12 = "Invalid page rotation";
                const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$12]);
                let _tmp$5;
                if (_bind$10.$tag === 1) {
                  const _ok = _bind$10;
                  _tmp$5 = _ok._0;
                } else {
                  return _bind$10;
                }
                const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$5);
                let _tmp$6;
                if (_bind$11.$tag === 1) {
                  const _ok = _bind$11;
                  _tmp$6 = _ok._0;
                } else {
                  return _bind$11;
                }
                return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
              }
            }
          }
        }
        const _p$12 = -_M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_page, "x"));
        const _p$13 = -_M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_page, "y"));
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "translate", [_p$12, _p$13]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ctx, "beginPath", []);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const v_work = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_page, "ops"));
        const _bind$13 = _bind$12.len;
        const _bind$14 = _bind$12.buf;
        return _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2279_2afor__1(0, v_color, v_font, v_glyphs, v_gradient, v_picture, v_page, v_scale, v_signal, v_ctx, v_stack, v_outlines, v_state, v_clip, v_text_clip, v_last, v_start, v_work, _bind$13, _bind$14, _cont$2, _err_cont$2));
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$8 = _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2228State__2(_cont_param, _defer));
          let _tmp$4;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$4 = _ok._0;
          } else {
            const _err$3 = _bind$8;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$8 = _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS22219_2adefer__try_2f168(_cont_param, _defer));
          let _tmp$4;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$4 = _ok._0;
          } else {
            const _err$3 = _bind$8;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$8;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _bind$8 = _ok._0;
      } else {
        const _err$2 = _bind$7;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$8 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$8;
        const _payload = _Some;
        return _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS2228State__2(_payload, _defer));
      }
    }
    return _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js67_24vectie_2fmoondesk_2dweb_2fmoonleaf__pdf__canvas__js_2einitializeL5StateS22219_2adefer__try_2f168(_err, _defer));
  });
  v_paint_page.val = _p$7;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "paintPage", _1: v_paint_page.val }], 1));
}

const deskModule = _M0FP36vectie14moondesk_2dweb25moonleaf__pdf__canvas__js10initialize({});
export const paintPage = deskModule["paintPage"];
