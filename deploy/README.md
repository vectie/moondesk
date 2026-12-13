# MoonDesk OCI images

Run from the MoonDesk checkout. Both modes operate on a trusted local
linux/amd64 OCI tar export. Give each invocation a fresh work directory and
output filename. The builder keeps the unpacked layout for inspection.
It uses MoonBit, tar, gzip, install, touch, uname and sha256sum.

## Replace the UI

```sh
moon run deploy/build-image.mbtx -- ui --base-oci base.tar --ui-dir ui/rabbita-desk/dist --tag desk:ui --work ui-layout --output ui.tar
```

This appends a layer under `opt/moondesk/ui` and preserves the base image
command and environment. Use `--target-root` for another path inside the image.
The UI tree must contain an index.html and use regular files and directories.
The builder skips macOS metadata.

## Build the hosted service

Use a matching x86-64 Linux build host. Supply trusted Linux executables
named moondesk, moonclaw and moongate in one directory. The builder uses
ldd to find their shared libraries. Use `--extra-binary FILE` to add one more.

```sh
moon run deploy/build-image.mbtx -- hosted --base-oci base.tar --binary-dir bin --ui-dir ui/rabbita-desk/dist --tag desk:hosted --work hosted-layout --output hosted.tar
```

The container command serves /workspace and the bundled UI on port 4188 as
UID and GID 1000. Packaging does not start the image or send it to a registry.

## Offline check

```sh
moon run deploy/verify-image.mbtx -- "$PWD/_build/oci-check"
```

Choose a fresh absolute directory. The check creates a base image, uses a
fixture ldd transcript, unpacks both archives and verifies digests, permissions,
file contents and configuration. Testing the real executables and loader
requires a Linux build host.
