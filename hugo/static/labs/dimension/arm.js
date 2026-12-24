/* Compiled from the Rust crates of https://github.com/antoinebou12/Dimension (MIT, commit 5281d09) and converted from WebAssembly with binaryen wasm2js. See SOURCE.txt. */

  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 1048576, "FnNsaWNlIGluZGV4IHN0YXJ0cyBhdCDADSBidXQgZW5kcyBhdCDAACBpbmRleCBvdXQgb2YgYm91bmRzOiB0aGUgbGVuIGlzIMASIGJ1dCB0aGUgaW5kZXggaXMgwAAScmFuZ2Ugc3RhcnQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAQcmFuZ2UgZW5kIGluZGV4IMAiIG91dCBvZiByYW5nZSBmb3Igc2xpY2Ugb2YgbGVuZ3RoIMAAJG1pbiA+IG1heCwgb3IgZWl0aGVyIHdhcyBOYU4uIG1pbiA9IMAILCBtYXggPSDAABBhc3NlcnRpb24gYGxlZnQgwBcgcmlnaHRgIGZhaWxlZAogIGxlZnQ6IMAJCiByaWdodDogwAAQYXNzZXJ0aW9uIGBsZWZ0IMAQIHJpZ2h0YCBmYWlsZWQ6IMAJCiAgbGVmdDogwAkKIHJpZ2h0OiDAAEM6XFVzZXJzXGFudG9pXEFwcERhdGFcTG9jYWxcVGVtcFxjbGF1ZGVcc1wwNzYxNTU0NDAyNDZcc2NyYXRjaHBhZFx2MlxsYWJzXGRpbWVuc2lvblxzcmNcbWF0aGxpYlxzcmNcbWF0cml4LnJzAC9jYXJnby9yZWdpc3RyeS8yNWNkZDU3ZmFlOWYwNDYyL2hhc2hicm93bi0wLjE3LjEvc3JjL3Jhdy5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9zdHJhdGVneS9ncmlzdS5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZGl5X2Zsb2F0LnJzAEM6XFVzZXJzXGFudG9pXEFwcERhdGFcTG9jYWxcVGVtcFxjbGF1ZGVcc1wwNzYxNTU0NDAyNDZcc2NyYXRjaHBhZFx2MlxsYWJzXGRpbWVuc2lvblxzcmNcbWF0aGxpYlxzcmNcb3BlcmF0b3JzLnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvc3RkL3NyYy9zeXMvc3luYy9yd2xvY2svbm9fdGhyZWFkcy5ycwBDOlxVc2Vyc1xhbnRvaVxBcHBEYXRhXExvY2FsXFRlbXBcY2xhdWRlXHNcMDc2MTU1NDQwMjQ2XHNjcmF0Y2hwYWRcdjJcbGFic1xkaW1lbnNpb25cc3JjXG1hdGhsaWJcc3JjXHZlY3Rvci5ycwBDOlxVc2Vyc1xhbnRvaVxBcHBEYXRhXExvY2FsXFRlbXBcY2xhdWRlXHNcMDc2MTU1NDQwMjQ2XHNjcmF0Y2hwYWRcdjJcbGFic1xkaW1lbnNpb25cc3JjXG1hdGhsaWJcc3JjXG1hdGhccXVhdGVybmlvbi5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9zdHJhdGVneS9kcmFnb24ucnMAQzpcVXNlcnNcYW50b2lcQXBwRGF0YVxMb2NhbFxUZW1wXGNsYXVkZVxzXDA3NjE1NTQ0MDI0NlxzY3JhdGNocGFkXHYyXGxhYnNcZGltZW5zaW9uXHNyY1xraW5lbWF0aWNzXHNyY1xpa1xjaGFpbi5ycwBDOlxVc2Vyc1xhbnRvaVxBcHBEYXRhXExvY2FsXFRlbXBcY2xhdWRlXHNcMDc2MTU1NDQwMjQ2XHNjcmF0Y2hwYWRcdjJcbGFic1xkaW1lbnNpb25cc3JjXGtpbmVtYXRpY3Ncc3JjXGlrXGphY29iaWFuLnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9iaWdudW0ucnMAc3JjXGFybS5ycwBDOlxVc2Vyc1xhbnRvaVxBcHBEYXRhXExvY2FsXFRlbXBcY2xhdWRlXHNcMDc2MTU1NDQwMjQ2XHNjcmF0Y2hwYWRcdjJcbGFic1xkaW1lbnNpb25cc3JjXG1hdGhsaWJcc3JjXGNwdVxzZXF1ZW50aWFsLnJzAEM6XFVzZXJzXGFudG9pXEFwcERhdGFcTG9jYWxcVGVtcFxjbGF1ZGVcc1wwNzYxNTU0NDAyNDZcc2NyYXRjaHBhZFx2MlxsYWJzXGRpbWVuc2lvblxzcmNca2luZW1hdGljc1xzcmNcaWtcZmFicmlrLnJzAEM6XFVzZXJzXGFudG9pXEFwcERhdGFcTG9jYWxcVGVtcFxjbGF1ZGVcc1wwNzYxNTU0NDAyNDZcc2NyYXRjaHBhZFx2MlxsYWJzXGRpbWVuc2lvblxzcmNcbWF0aGxpYlxzcmNcbWF0aFxjZy5ycwBDOlxVc2Vyc1xhbnRvaVxBcHBEYXRhXExvY2FsXFRlbXBcY2xhdWRlXHNcMDc2MTU1NDQwMjQ2XHNjcmF0Y2hwYWRcdjJcbGFic1xkaW1lbnNpb25cc3JjXG1hdGhsaWJcc3JjXGdyYXBoXHRyZWVcc3RydWN0dXJlLnJzAEM6XFVzZXJzXGFudG9pXEFwcERhdGFcTG9jYWxcVGVtcFxjbGF1ZGVcc1wwNzYxNTU0NDAyNDZcc2NyYXRjaHBhZFx2MlxsYWJzXGRpbWVuc2lvblxzcmNca2luZW1hdGljc1xzcmNcYXJtYXR1cmUucnMAL3J1c3RjLzIwZGRkMDE3MTZhODdjMGZjZjA2YWU0NzUyZDg1YTRhYmMxNWJjZGYvbGlicmFyeS9hbGxvYy9zcmMvcmF3X3ZlYy9tb2QucnMAL3J1c3RjLzIwZGRkMDE3MTZhODdjMGZjZjA2YWU0NzUyZDg1YTRhYmMxNWJjZGYvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvbW9kLnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvYWxsb2Mvc3JjL3ZlYy9zcGVjX2Zyb21faXRlcl9uZXN0ZWQucnMAQzpcVXNlcnNcYW50b2lcQXBwRGF0YVxMb2NhbFxUZW1wXGNsYXVkZVxzXDA3NjE1NTQ0MDI0NlxzY3JhdGNocGFkXHYyXGxhYnNcZGltZW5zaW9uXHNyY1xraW5lbWF0aWNzXHNyY1xpa1xjY2QucnMAQzpcVXNlcnNcYW50b2lcQXBwRGF0YVxMb2NhbFxUZW1wXGNsYXVkZVxzXDA3NjE1NTQ0MDI0NlxzY3JhdGNocGFkXHYyXGxhYnNcZGltZW5zaW9uXHNyY1xtYXRobGliXHNyY1xtYXRoXG1hdGgzZC5ycwAvY2FyZ28vcmVnaXN0cnkvMjVjZGQ1N2ZhZTlmMDQ2Mi9kbG1hbGxvYy0wLjIuMTQvc3JjL2RsbWFsbG9jLnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvY29yZS9zcmMvbnVtL2YzMi5ycwAAMAYQAAoAAAAsAAAAJwAAADEJEABeAAAAOQAAABIAAAAwBhAACgAAACYAAAAoAAAAMAYQAAoAAAApAAAALQAAAGNhcGFjaXR5IG92ZXJmbG93AAAAiAgQAFAAAAAdAAAABQAAADAxMjM0NTY3ODlhYmNkZWYAAAAABAAAAAQAAAAGAAAAAAAAAAQAAAAEAAAABwAAAC0rTmFOaW5mMDAuMGUwYXNzZXJ0aW9uIGZhaWxlZDogYnVmLmxlbigpID49IG1heGxlbgDZCBAAVwAAAIsCAAANAAAAgQIQAFUAAAAuAAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IG90aGVyID4gMGFzc2VydGlvbiBmYWlsZWQ6IG5vYm9ycm93AAAA3QUQAFIAAACGAQAAAQAAAGFzc2VydGlvbiBmYWlsZWQ6IGRpZ2l0cyA8IDQwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGNhbGxlZCBgT3B0aW9uOjp1bndyYXAoKWAgb24gYSBgTm9uZWAgdmFsdWU9PTAwMDEwMjAzMDQwNTA2MDcwODA5MTAxMTEyMTMxNDE1MTYxNzE4MTkyMDIxMjIyMzI0MjUyNjI3MjgyOTMwMzEzMjMzMzQzNTM2MzczODM5NDA0MTQyNDM0NDQ1NDY0NzQ4NDk1MDUxNTI1MzU0NTU1NjU3NTg1OTYwNjE2MjYzNjQ2NTY2Njc2ODY5NzA3MTcyNzM3NDc1NzY3Nzc4Nzk4MDgxODI4Mzg0ODU4Njg3ODg4OTkwOTE5MjkzOTQ5NTk2OTc5ODk5LmF0dGVtcHQgdG8gZGl2aWRlIGJ5IHplcm9hc3NlcnRpb24gZmFpbGVkOiAhYnVmLmlzX2VtcHR5KCkAAADZCBAAVwAAALcAAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogYnVmWzBdID4gYicwJwDZCBAAVwAAALgAAAAFAAAA2QgQAFcAAAAJAQAABQAAANkIEABXAAAACgEAAAUAAABlZS0A30UaPQPPGubB+8z+AAAAAMrGmscX/nCr3PvU/gAAAABP3Ly+/LF3//b73P4AAAAADNZrQe+RVr4R/OT+AAAAADz8f5CtH9CNLPzs/gAAAACDmlUxKFxR00b89P4AAAAAtcmmrY+scZ1h/Pz+AAAAAMuL7iN3Ipzqe/wE/wAAAABtU3hAkUnMrpb8DP8AAAAAV862XXkSPIKx/BT/AAAAADdW+002lBDCy/wc/wAAAABPmEg4b+qWkOb8JP8AAAAAxzqCJcuFdNcA/Sz/AAAAAPSXv5fNz4agG/00/wAAAADlrCoXmAo07zX9PP8AAAAAjrI1KvtnOLJQ/UT/AAAAADs/xtLf1MiEa/1M/wAAAAC6zdMaJ0TdxYX9VP8AAAAAlsklu86fa5Og/Vz/AAAAAISlYn0kbKzbuv1k/wAAAAD22l8NWGaro9X9bP8AAAAAJvHD3pP44vPv/XT/AAAAALiA/6qorbW1Cv58/wAAAACLSnxsBV9ihyX+hP8AAAAAUzDBNGD/vMk//oz/AAAAAFUmupGMhU6WWv6U/wAAAAC9filwJHf533T+nP8AAAAAj7jluJ+936aP/qT/AAAAAJR9dIjPX6n4qf6s/wAAAADPm6iPk3BEucT+tP8AAAAAaxUPv/jwCIrf/rz/AAAAALYxMWVVJbDN+f7E/wAAAACsf3vQxuI/mRT/zP8AAAAABjsrKsQQXOQu/9T/AAAAANOSc2mZJCSqSf/c/wAAAAAOygCD8rWH/WP/5P8AAAAA6xoRkmQI5bx+/+z/AAAAAMyIUG8JzLyMmf/0/wAAAAAsZRniWBe30bP//P8=");
  base64DecodeToExistingUint8Array(bufferView, 1052830, "QJzO/wQ=");
  base64DecodeToExistingUint8Array(bufferView, 1052844, "EKXU6Oj/DAAAAAAAAABirMXreK0DABQAAAAAAIQJlPh4OT+BHgAcAAAAAACzFQfJe86XwDgAJAAAAAAAcFzqe84yfo9TACwAAAAAAGiA6aukONLVbQA0AAAAAABFIpoXJidPn4gAPAAAAAAAJ/vE1DGiY+2iAEQAAAAAAKityIw4Zd6wvQBMAAAAAADbZasajgjHg9gAVAAAAAAAmh1xQvkdXcTyAFwAAAAAAFjnG6YsaU2SDQFkAAAAAADqjXAaZO4B2icBbAAAAAAASnfvmpmjbaJCAXQAAAAAAIVrfbR7eAnyXAF8AAAAAAB3GN15oeRUtHcBhAAAAAAAwsWbW5KGW4aSAYwAAAAAAD1dlsjFUzXIrAGUAAAAAACzoJf6XLQqlccBnAAAAAAA41+gmb2fRt7hAaQAAAAAACWMOds0wpul/AGsAAAAAABcn5ijcprG9hYCtAAAAAAAzr7pVFO/3LcxArwAAAAAAOJBIvIX8/yITALEAAAAAACleFzTm84gzGYCzAAAAAAA31Mhe/NaFpiBAtQAAAAAADowH5fctaDimwLcAAAAAACWs+NcU9HZqLYC5AAAAAAAPESnpNl8m/vQAuwAAAAAABBEpKdMTHa76wL0AAAAAAAanEC2746riwYD/AAAAAAALIRXphDvH9AgAwQBAAAAACkxkenlpBCbOwMMAQAAAACdDJyh+5sQ51UDFAEAAAAAKfQ7YtkgKKxwAxwBAAAAAIXPp3peS0SAiwMkAQAAAAAt3awDQOQhv6UDLAEAAAAAj/9EXi+cZ47AAzQBAAAAAEG4jJydFzPU2gM8AQAAAACpG+O0ktsZnvUDRAEAAAAA2Xffum6/lusPBEwBAAAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCA+IDAeAhAAYgAAAN4BAAAFAAAAHgIQAGIAAAB/AAAAFQAAAB4CEABiAAAANQIAABEAAAAeAhAAYgAAAG4CAAAJAAAAHgIQAGIAAACrAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWludXMgPiAwAAAAHgIQAGIAAACsAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQucGx1cyA+IDAeAhAAYgAAAK0AAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50ICsgZC5wbHVzIDwgKDEgPDwgNjEpAAAAHgIQAGIAAACxAAAABQAAAB4CEABiAAAADAEAABEAAAAeAhAAYgAAAEIBAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50LmNoZWNrZWRfc3ViKGQubWludXMpLmlzX3NvbWUoKQAeAhAAYgAAAK8AAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50LmNoZWNrZWRfYWRkKGQucGx1cykuaXNfc29tZSgpAAAeAhAAYgAAAK4AAAAFAAAAjgQQAGMAAACUAQAAJAAAAI4EEABjAAAAmQEAAC8AAACOBBAAYwAAAKYBAAASAAAAjgQQAGMAAACIAQAADQAAAI4EEABjAAAAbgEAACIAAACOBBAAYwAAAJgAAAAFAAAAjgQQAGMAAACZAAAABQAAAI4EEABjAAAAmgAAAAUAAACOBBAAYwAAAOQAAAAJAAAAjgQQAGMAAAAdAQAADQAAAI4EEABjAAAAJAEAABIAAACOBBAAYwAAAJwAAAAFAAAAjgQQAGMAAACbAAAABQAAAAEAAAAKAAAAZAAAAOgDAAAQJwAAoIYBAEBCDwCAlpgAAOH1BQDKmjvBb/KGIwAAAIHvrIVbQW0t7gQAAAEfar9k7Thu7Zen2vT5P+kDTxgAAT6VLgmZ3wP9OBUPL+R0I+z1z9MI3ATE2rDNvBl/M6YDJh/pTgIAAAF8Lphbh9O+cp/Z2IcvFRLGUN5rcG5Kzw/YldVucbImsGbGrSQ2FR1a00I8DlT/Y8BzVcwX7/ll8ii8VffH3IDc7W70zu/cX/dTBQAeAhAAYgAAAPECAAAmAAAAHgIQAGIAAADlAgAAJgAAAB4CEABiAAAAzgIAACYAAAAweDAxMjM0NTY3ODlBQkNERUZIYXNoIHRhYmxlIGNhcGFjaXR5IG92ZXJmbG93AADhARAAPAAAACQAAAAoAAAAAAAAAP//////////+BYQ");
  base64DecodeToExistingUint8Array(bufferView, 1054480, "sgYQAHQAAACYAQAAGwAAALIGEAB0AAAAfgEAACEAAACyBhAAdAAAAH4BAAAxAAAAZgUQAHYAAACOAAAAMQAAABQIEABzAAAABQEAABwAAADyBBAAcwAAAJYAAAAoAAAAtwoQAEsAAACBBgAACQAAAJAJEABxAAAAYgAAACQAAACQCRAAcQAAAJEAAAAmAAAAkAkQAHEAAACnAAAAMAAAAJAJEABxAAAAyQAAACYAAACQCRAAcQAAAPcAAAAmAAAAsgYQAHQAAAByAgAAQgAAALIGEAB0AAAAdgIAACsAAACyBhAAdAAAAJsCAAA+AAAAsgYQAHQAAAD/AQAAJwAAALIGEAB0AAAAAQIAACQAAACyBhAAdAAAAMsBAAAeAAAAsgYQAHQAAADEAQAAGgAAALIGEAB0AAAAsgEAADQAAACyBhAAdAAAALIBAABNAAAAAACAPwAAAD8AAIA+AAAAPpcHEAB8AAAAXgAAABgAAACXBxAAfAAAAP0AAAAhAAAAlwcQAHwAAABRAAAADgAAABQIEABzAAAAswAAACwAAAAUCBAAcwAAALcAAAAtAAAAFAgQAHMAAADFAAAALgAAABQIEABzAAAAlgAAABMAAAAUCBAAcwAAAM0AAAAmAAAAFAgQAHMAAADQAAAAOgAAABQIEABzAAAA2QAAACYAAAAUCBAAcwAAAN4AAAAiAAAApwMQAG4AAABpAAAACQAAAPIEEABzAAAAFgAAAB0AAADyBBAAcwAAABoAAAAZAAAA8gQQAHMAAAAcAAAAHgAAAPIEEABzAAAAHQAAACsAAADyBBAAcwAAACAAAAAcAAAA8gQQAHMAAAAhAAAAHAAAAPIEEABzAAAAIgAAABwAAAAAAIA/");
  base64DecodeToExistingUint8Array(bufferView, 1055154, "gD8=");
  base64DecodeToExistingUint8Array(bufferView, 1055170, "gD/yBBAAcwAAAJ8AAAAqAAAAYXNzZXJ0aW9uIGZhaWxlZDogc2VsZi5jb2xzKCkgPT0gb3RoZXIucm93cygpAAAA1wIQAHEAAABuAAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IHNlbGYucm93cygpID09IG90aGVyLnJvd3MoKQAAANcCEABxAAAAJwEAAAkAAADXAhAAcQAAAEABAAAJAAAAcgEQAG4AAABgAAAACQAAAHIBEABuAAAAbgAAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBheGlzLnJvd3MoKSA+PSAzAAAWBBAAdwAAAGEAAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogdC5yb3dzKCkgPj0gM2Fzc2VydGlvbiBmYWlsZWQ6IGkgPCBzZWxmLmJhc2Uucm93cygpAAAApwMQAG4AAABSAAAACQAAAKcDEABuAAAAUwAAAAkAAACnAxAAbgAAAFwAAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogdi5yb3dzKCkgPT0gMwA7BhAAdgAAAF0AAAAFAAAAOwYQAHYAAABWAAAABQAAACcHEABvAAAAKgAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBheGlzX2FuZ2xlLnJvd3MoKSA+PSAzJwcQAG8AAAA7AAAABQAAAAIKEABzAAAAAgEAAAUAAAAIAAAADAAAAAQAAAAJAAAACgAAAAsAAAAAAAAACAAAAAQAAAAMAAAADQAAAA4AAAAPAAAAEAAAABAAAAAEAAAAEQAAABIAAAATAAAAFAAAAFz26V/cAva58cFwbPJhwSSk2D2qiUWnWu5qjyYky4i1YXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPj0gc2l6ZSArIG1pbl9vdmVyaGVhZAAAdgoQAEAAAADpBAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplIDw9IHNpemUgKyBtYXhfb3ZlcmhlYWQAAHYKEABAAAAA7wQAAA0AAAB2ChAAQAAAAE0FAAAeAAAAcndsb2NrIG92ZXJmbG93ZWQgcmVhZCBsb2Nrc0kDEABdAAAAGAAAACwAAAAAAAAACAAAAAQAAAAVAAAACAAAAAwAAAAEAAAAFgAAAAABAQMAAQEAAAEBAwABAQAAAQEDAAEBAAMAAAAEAAAABAAAAAYAAACD+aIARE5uAPwpFQDRVycA3TT1AGLbwAA8mZUAQZBDAGNR/gC73qsAt2HFADpuJADSTUIASQbgAAnqLgAcktEA6x3+ACmxHADoPqcA9TWCAES7LgCc6YQAtCZwAEF+XwDWkTkAU4M5AJz0OQCLX4QAKPm9APgfOwDe/5cAD5gFABEv7wAKWosAbR9tAM9+NgAJyycARk+3AJ5mPwAt6l8Auid1AOXrxwA9e/EA9zkHAJJSigD7a+oAH7FfAAhdjQAwA1YAe/xGAPCrawAgvM8ANvSaAOOpHQBeYZEACBvmAIWZZQCgFF8AjUBoAIDY/wAnc00ABgYxAMpWFQDJqHMAe+JgAGuMwAAAAAAAAAAAQPsh+T8AAAAALUR0PgAAAICYRvg8AAAAYFHMeDsAAACAgxvwOQAAAEAgJXo4AAAAgCKC4zYAAAAAHfNpNThj7T7aD0k/Xph7P9oPyT9pN6wxaCEiM7QPFDNoIaIz2w9JP9sPSb/kyxZA5MsWwAAAAAAAAACA2w9JQNsPScA=");
  base64DecodeToExistingUint8Array(bufferView, 1056456, "BAAAAAQAAAAAAIA/");
  base64DecodeToExistingUint8Array(bufferView, 1056922, "AQD/Dw==");
}

  var scratchBuffer = new ArrayBuffer(16);
  var i32ScratchView = new Int32Array(scratchBuffer);
  var f32ScratchView = new Float32Array(scratchBuffer);
  var f64ScratchView = new Float64Array(scratchBuffer);
  
  function wasm2js_scratch_store_i32(index, value) {
    i32ScratchView[index] = value;
  }
      
  function wasm2js_scratch_load_f64() {
    return f64ScratchView[0];
  }
      function wasm2js_trap() { throw new Error('abort'); }

  function wasm2js_scratch_store_f32(value) {
    f32ScratchView[2] = value;
  }
      
  function wasm2js_scratch_load_i32(index) {
    return i32ScratchView[index];
  }
      
  function wasm2js_scratch_load_f32() {
    return f32ScratchView[2];
  }
      
function asmFunc(imports) {
 var buffer = new ArrayBuffer(1114112);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var global$0 = 1048576;
 var i64toi32_i32$HIGH_BITS = 0;
 function $0() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $1_1 = HEAP32[264234];
  block : {
   if (!$1_1) {
    break block
   }
   $5_1 = HEAP32[264115];
   $2_1 = $1_1 & 3;
   if ($1_1 >>> 0 >= 4) {
    $0_1 = $5_1 + 44 | 0;
    $1_1 = $1_1 & -4;
    while (1) {
     $3_1 = HEAP32[$0_1 >> 2] + (HEAP32[$0_1 - 12 >> 2] + (HEAP32[$0_1 - 24 >> 2] + (HEAP32[$0_1 - 36 >> 2] + $3_1 | 0) | 0) | 0) | 0;
     $0_1 = $0_1 + 48 | 0;
     $4_1 = $4_1 + 4 | 0;
     if (($1_1 | 0) != ($4_1 | 0)) {
      continue
     }
     break;
    };
    if (!$2_1) {
     break block
    }
   }
   $0_1 = (Math_imul($4_1, 12) + $5_1 | 0) + 8 | 0;
   while (1) {
    $3_1 = HEAP32[$0_1 >> 2] + $3_1 | 0;
    $0_1 = $0_1 + 12 | 0;
    $2_1 = $2_1 - 1 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
  }
  return $3_1 | 0;
 }
 
 function $1() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0;
  $7_1 = global$0 - 16 | 0;
  global$0 = $7_1;
  $0_1 = Math_imul(HEAP32[264234], 12);
  $3_1 = HEAP32[264115];
  $12_1 = $0_1 + $3_1 | 0;
  block : {
   while (1) {
    if (!(($1_1 | 0) != ($9_1 | 0) ? $1_1 : 0)) {
     if ($0_1) {
      $1_1 = HEAP32[$3_1 + 4 >> 2];
      $9_1 = $1_1 + Math_imul(HEAP32[$3_1 + 8 >> 2], 12) | 0;
      $0_1 = $0_1 - 12 | 0;
      $3_1 = $3_1 + 12 | 0;
      continue;
     } else {
      $4_1 = 4;
      break block;
     }
    }
    break;
   };
   $8_1 = $1_1 + 12 | 0;
   $6_1 = $9_1 - $8_1 | 0;
   $0_1 = $6_1 >>> 2 | 0;
   $5_1 = ($0_1 >>> 0 <= 1 ? 1 : $0_1) + 3 | 0;
   $0_1 = $5_1 << 2;
   block3 : {
    block1 : {
     if ($6_1 >>> 0 > 4294967280) {
      break block1
     }
     if ($0_1 >>> 0 >= 2147483645) {
      break block1
     }
     $10_1 = HEAPF32[$1_1 >> 2];
     block2 : {
      if (!$0_1) {
       $5_1 = 0;
       $4_1 = 4;
       break block2;
      }
      $4_1 = $82($0_1);
      if (!$4_1) {
       break block3
      }
     }
     $6_1 = $1_1 + 4 | 0;
     HEAPF32[$4_1 >> 2] = $10_1;
     $1_1 = 1;
     while (1) {
      block4 : {
       if (($6_1 | 0) != ($8_1 | 0)) {
        $0_1 = $6_1;
        break block4;
       }
       $0_1 = $8_1;
       while (1) {
        if (($0_1 | 0) == ($9_1 | 0)) {
         if (($3_1 | 0) == ($12_1 | 0)) {
          break block
         }
         $0_1 = HEAP32[$3_1 + 4 >> 2];
         $9_1 = $0_1 + Math_imul(HEAP32[$3_1 + 8 >> 2], 12) | 0;
         $3_1 = $3_1 + 12 | 0;
         continue;
        }
        break;
       };
       $8_1 = $0_1 + 12 | 0;
      }
      $6_1 = $0_1 + 4 | 0;
      $10_1 = HEAPF32[$0_1 >> 2];
      block5 : {
       if (($1_1 | 0) != ($5_1 | 0)) {
        break block5
       }
       $2_1 = (($8_1 - $6_1 >>> 2 | 0) + $1_1 + ($9_1 - $8_1 >>> 2) | 0) + 1 | 0;
       if ($2_1 >>> 0 < $1_1 >>> 0) {
        $2(0);
        wasm2js_trap();
       }
       $0_1 = 0;
       $11_1 = $7_1 + 12 | 0;
       $5_1 = $1_1 << 1;
       $2_1 = $2_1 >>> 0 < $5_1 >>> 0 ? $5_1 : $2_1;
       block6 : {
        if ($2_1 >>> 0 > 1073741823) {
         break block6
        }
        $5_1 = $2_1 >>> 0 <= 4 ? 4 : $2_1;
        $2_1 = $5_1 << 2;
        if ($2_1 >>> 0 > 2147483644) {
         break block6
        }
        $4_1 = $3($4_1, $1_1 << 2, $2_1);
        if ($4_1) {
         break block5
        }
        HEAP32[$7_1 + 12 >> 2] = 4;
        $11_1 = $7_1 + 8 | 0;
        $0_1 = $2_1;
       }
       HEAP32[$11_1 >> 2] = $0_1;
       $2(HEAP32[$7_1 + 12 >> 2]);
       wasm2js_trap();
      }
      HEAPF32[($1_1 << 2) + $4_1 >> 2] = $10_1;
      $1_1 = $1_1 + 1 | 0;
      continue;
     };
    }
    $2(0);
    wasm2js_trap();
   }
   $2(4);
   wasm2js_trap();
  }
  $0_1 = HEAP32[264232];
  if ($0_1) {
   $4(HEAP32[264114], $0_1 << 2)
  }
  HEAP32[264114] = $4_1;
  HEAP32[264232] = $5_1;
  global$0 = $7_1 + 16 | 0;
  return $4_1 | 0;
 }
 
 function $2($0_1) {
  if ($0_1) {
   $85();
   wasm2js_trap();
  }
  $36();
  wasm2js_trap();
 }
 
 function $3($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $7_1 = $0_1 - 4 | 0;
  $6_1 = HEAP32[$7_1 >> 2];
  $3_1 = $6_1 & -8;
  block10 : {
   block1 : {
    block5 : {
     block7 : {
      block9 : {
       $4_1 = $6_1 & 3;
       if ($3_1 >>> 0 >= ($4_1 ? 4 : 8) + $1_1 >>> 0) {
        block : {
         if (!$4_1) {
          break block
         }
         if ($3_1 >>> 0 <= $1_1 + 39 >>> 0) {
          break block
         }
         $21(1055864, 46, 1055912);
         wasm2js_trap();
        }
        $8_1 = HEAP32[264230];
        $1_1 = (-48 - $8_1 & -9) - 3 | 0;
        if (($1_1 >>> 0 >= 4294967232 ? -64 : $1_1) >>> 0 <= $2_1 >>> 0) {
         break block1
        }
        $1_1 = $2_1 >>> 0 < 11 ? 16 : $2_1 + 11 & -8;
        $5_1 = $0_1 - 8 | 0;
        block3 : {
         block2 : {
          block4 : {
           block6 : {
            if ($4_1) {
             $4_1 = $3_1 + $5_1 | 0;
             if ($1_1 >>> 0 <= $3_1 >>> 0) {
              break block2
             }
             if (($4_1 | 0) == HEAP32[264224]) {
              break block3
             }
             if (($4_1 | 0) == HEAP32[264223]) {
              break block4
             }
             $6_1 = HEAP32[$4_1 + 4 >> 2];
             if ($6_1 & 2) {
              break block5
             }
             $6_1 = $6_1 & -8;
             $3_1 = $6_1 + $3_1 | 0;
             if ($3_1 >>> 0 < $1_1 >>> 0) {
              break block5
             }
             $103($4_1, $6_1);
             $4_1 = $3_1 - $1_1 | 0;
             if ($4_1 >>> 0 < 16) {
              break block6
             }
             HEAP32[$7_1 >> 2] = $1_1 | HEAP32[$7_1 >> 2] & 1 | 2;
             $1_1 = $1_1 + $5_1 | 0;
             HEAP32[$1_1 + 4 >> 2] = $4_1 | 3;
             $3_1 = $3_1 + $5_1 | 0;
             HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] | 1;
             $104($1_1, $4_1);
             break block7;
            }
            if ($1_1 >>> 0 < 256) {
             break block5
            }
            if ($1_1 >>> 0 >= $3_1 >>> 0) {
             break block5
            }
            if (!$5_1) {
             break block5
            }
            if ($3_1 - $1_1 >>> 0 > $8_1 << 1 >>> 0) {
             break block5
            }
            return $0_1;
           }
           HEAP32[$7_1 >> 2] = $3_1 | HEAP32[$7_1 >> 2] & 1 | 2;
           $1_1 = $3_1 + $5_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
           break block7;
          }
          $3_1 = $3_1 + HEAP32[264221] | 0;
          if ($3_1 >>> 0 < $1_1 >>> 0) {
           break block5
          }
          $4_1 = $3_1 - $1_1 | 0;
          block8 : {
           if ($4_1 >>> 0 <= 15) {
            HEAP32[$7_1 >> 2] = $3_1 | $6_1 & 1 | 2;
            $1_1 = $3_1 + $5_1 | 0;
            HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
            $4_1 = 0;
            $1_1 = 0;
            break block8;
           }
           HEAP32[$7_1 >> 2] = $1_1 | $6_1 & 1 | 2;
           $1_1 = $1_1 + $5_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $4_1 | 1;
           $3_1 = $3_1 + $5_1 | 0;
           HEAP32[$3_1 >> 2] = $4_1;
           HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] & -2;
          }
          HEAP32[264223] = $1_1;
          HEAP32[264221] = $4_1;
          break block7;
         }
         $3_1 = $3_1 - $1_1 | 0;
         if ($3_1 >>> 0 <= 15) {
          break block7
         }
         HEAP32[$7_1 >> 2] = $1_1 | $6_1 & 1 | 2;
         $1_1 = $1_1 + $5_1 | 0;
         HEAP32[$1_1 + 4 >> 2] = $3_1 | 3;
         HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] | 1;
         $104($1_1, $3_1);
         break block7;
        }
        $3_1 = $3_1 + HEAP32[264222] | 0;
        if ($3_1 >>> 0 > $1_1 >>> 0) {
         break block9
        }
        break block5;
       }
       $21(1055800, 46, 1055848);
       wasm2js_trap();
      }
      HEAP32[$7_1 >> 2] = $1_1 | $6_1 & 1 | 2;
      $4_1 = $1_1 + $5_1 | 0;
      $1_1 = $3_1 - $1_1 | 0;
      HEAP32[$4_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[264222] = $1_1;
      HEAP32[264224] = $4_1;
     }
     if (!$5_1) {
      break block5
     }
     return $0_1;
    }
    $1_1 = $82($2_1);
    if ($1_1) {
     break block10
    }
   }
   return 0;
  }
  $5_1 = HEAP32[$7_1 >> 2];
  $5_1 = ($5_1 & 3 ? -4 : -8) + ($5_1 & -8) | 0;
  $2_1 = $2_1 >>> 0 > $5_1 >>> 0 ? $5_1 : $2_1;
  if ($2_1) {
   $112($1_1, $0_1, $2_1)
  }
  $89($0_1);
  return $1_1;
 }
 
 function $4($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block : {
   $2_1 = HEAP32[$0_1 - 4 >> 2];
   $3_1 = $2_1 & -8;
   $2_1 = $2_1 & 3;
   if ($3_1 >>> 0 >= ($2_1 ? 4 : 8) + $1_1 >>> 0) {
    if ($1_1 + 39 >>> 0 < $3_1 >>> 0 ? $2_1 : 0) {
     break block
    }
    $89($0_1);
    return;
   }
   $21(1055800, 46, 1055848);
   wasm2js_trap();
  }
  $21(1055864, 46, 1055912);
  wasm2js_trap();
 }
 
 function $5($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  $4_1 = Math_fround($4_1);
  $5_1 = $5_1 | 0;
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = 0, $16_1 = Math_fround(0), $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = Math_fround(0), $22_1 = 0, $23_1 = 0, $24_1 = Math_fround(0), $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = Math_fround(0), $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0, $46_1 = 0, $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = 0, $51_1 = 0, $52_1 = 0, $53_1 = Math_fround(0), $54_1 = 0, $55_1 = 0, $56_1 = 0, $57_1 = 0, $58_1 = 0;
  $6_1 = global$0 - 416 | 0;
  global$0 = $6_1;
  block : {
   block28 : {
    block27 : {
     block26 : {
      block25 : {
       block24 : {
        block13 : {
         block6 : {
          block7 : {
           $7_1 = HEAP32[264234];
           if ($7_1 >>> 0 > $0_1 >>> 0) {
            block1 : {
             block2 : {
              $40_1 = HEAP32[264115] + Math_imul($0_1, 12) | 0;
              if (HEAP32[$40_1 + 8 >> 2]) {
               $37_1 = HEAPF32[264116];
               $0_1 = HEAP32[$40_1 + 4 >> 2];
               $9_1 = HEAPF32[$0_1 + 8 >> 2];
               $16_1 = HEAPF32[$0_1 + 4 >> 2];
               $21_1 = HEAPF32[$0_1 >> 2];
               $12_1 = $82(12);
               if (!$12_1) {
                break block
               }
               HEAPF32[$12_1 + 4 >> 2] = $16_1;
               HEAPF32[$12_1 >> 2] = $21_1;
               HEAPF32[$12_1 + 8 >> 2] = $9_1;
               $0_1 = $82(64);
               if (!$0_1) {
                break block
               }
               HEAP32[$0_1 + 36 >> 2] = 0;
               HEAP32[$0_1 + 40 >> 2] = 0;
               HEAP32[$0_1 + 20 >> 2] = 0;
               HEAP32[$0_1 + 24 >> 2] = 0;
               HEAP32[$0_1 + 52 >> 2] = 0;
               HEAP32[$0_1 + 56 >> 2] = 0;
               HEAP32[$0_1 + 44 >> 2] = 0;
               HEAP32[$0_1 + 48 >> 2] = 0;
               HEAP32[$0_1 + 28 >> 2] = 0;
               HEAP32[$0_1 + 32 >> 2] = 0;
               HEAP32[$0_1 + 12 >> 2] = 0;
               HEAP32[$0_1 + 16 >> 2] = 0;
               HEAP32[$0_1 + 4 >> 2] = 0;
               HEAP32[$0_1 + 8 >> 2] = 0;
               HEAP32[$0_1 >> 2] = 1065353216;
               HEAP32[$0_1 + 60 >> 2] = 1065353216;
               HEAP32[$0_1 + 40 >> 2] = 1065353216;
               HEAP32[$0_1 + 20 >> 2] = 1065353216;
               HEAP32[$6_1 + 8 >> 2] = 0;
               HEAP32[$6_1 >> 2] = 0;
               HEAP32[$6_1 + 4 >> 2] = 4;
               $6($6_1, 1);
               $8_1 = $82(12);
               if (!$8_1) {
                break block
               }
               HEAP32[$8_1 + 8 >> 2] = 0;
               HEAP32[$8_1 >> 2] = 0;
               HEAP32[$8_1 + 4 >> 2] = 0;
               $7_1 = $82(64);
               if (!$7_1) {
                break block
               }
               HEAP32[$7_1 + 36 >> 2] = 0;
               HEAP32[$7_1 + 40 >> 2] = 0;
               HEAP32[$7_1 + 20 >> 2] = 0;
               HEAP32[$7_1 + 24 >> 2] = 0;
               HEAP32[$7_1 + 52 >> 2] = 0;
               HEAP32[$7_1 + 56 >> 2] = 0;
               HEAP32[$7_1 + 44 >> 2] = 0;
               HEAP32[$7_1 + 48 >> 2] = 0;
               HEAP32[$7_1 + 28 >> 2] = 0;
               HEAP32[$7_1 + 32 >> 2] = 0;
               HEAP32[$7_1 + 12 >> 2] = 0;
               HEAP32[$7_1 + 16 >> 2] = 0;
               HEAP32[$7_1 + 4 >> 2] = 0;
               HEAP32[$7_1 + 8 >> 2] = 0;
               HEAP32[$7_1 >> 2] = 1065353216;
               HEAP32[$7_1 + 60 >> 2] = 1065353216;
               HEAP32[$7_1 + 40 >> 2] = 1065353216;
               HEAP32[$7_1 + 20 >> 2] = 1065353216;
               if (!HEAP32[$6_1 + 8 >> 2]) {
                break block1
               }
               $10_1 = HEAP32[$6_1 + 4 >> 2];
               $19_1 = HEAP32[$10_1 + 100 >> 2];
               if ($19_1) {
                $4(HEAP32[$10_1 + 104 >> 2], $19_1 << 2)
               }
               $7($10_1 + 8 | 0);
               HEAP32[$10_1 + 108 >> 2] = 0;
               HEAP32[$10_1 + 100 >> 2] = 0;
               HEAP32[$10_1 + 104 >> 2] = 4;
               HEAP8[$10_1 + 96 | 0] = 0;
               HEAP32[$10_1 + 84 >> 2] = -1;
               HEAP8[$10_1 + 80 | 0] = 0;
               HEAP32[$10_1 + 76 >> 2] = 4;
               HEAP32[$10_1 + 68 >> 2] = 16;
               HEAP32[$10_1 + 72 >> 2] = 4;
               HEAP32[$10_1 + 64 >> 2] = $7_1;
               HEAP32[$10_1 + 60 >> 2] = 16;
               HEAP32[$10_1 + 40 >> 2] = 0;
               HEAP32[$10_1 + 32 >> 2] = 0;
               HEAP32[$10_1 + 36 >> 2] = 0;
               HEAP32[$10_1 + 24 >> 2] = 3;
               HEAP32[$10_1 + 28 >> 2] = 1;
               HEAP32[$10_1 + 20 >> 2] = 3;
               HEAP32[$10_1 + 16 >> 2] = $8_1;
               HEAP32[$10_1 + 8 >> 2] = 2;
               HEAP32[$10_1 + 12 >> 2] = 3;
               HEAP32[$10_1 >> 2] = 0;
               $7_1 = HEAP32[$6_1 + 4 >> 2];
               HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 >> 2];
               HEAP32[$6_1 + 36 >> 2] = $7_1;
               HEAP32[$6_1 + 40 >> 2] = HEAP32[$6_1 + 8 >> 2];
               HEAP32[$6_1 + 44 >> 2] = 0;
               if (!HEAP32[$6_1 + 40 >> 2]) {
                break block2
               }
               $7_1 = HEAP32[$6_1 + 36 >> 2];
               $10_1 = HEAP32[$7_1 + 100 >> 2];
               if ($10_1) {
                $4(HEAP32[$7_1 + 104 >> 2], $10_1 << 2)
               }
               $7($7_1 + 8 | 0);
               HEAP32[$7_1 + 40 >> 2] = 0;
               HEAP32[$7_1 + 44 >> 2] = 0;
               HEAP32[$7_1 + 32 >> 2] = 1065353216;
               HEAP32[$7_1 + 36 >> 2] = 0;
               HEAP32[$7_1 + 108 >> 2] = 0;
               HEAP32[$7_1 + 100 >> 2] = 0;
               HEAP32[$7_1 + 104 >> 2] = 4;
               HEAP8[$7_1 + 96 | 0] = 0;
               HEAP32[$7_1 + 84 >> 2] = -1;
               HEAP8[$7_1 + 80 | 0] = 0;
               HEAP32[$7_1 + 76 >> 2] = 4;
               HEAP32[$7_1 + 68 >> 2] = 16;
               HEAP32[$7_1 + 72 >> 2] = 4;
               HEAP32[$7_1 + 64 >> 2] = $0_1;
               HEAP32[$7_1 + 60 >> 2] = 16;
               HEAP32[$7_1 + 28 >> 2] = 1;
               HEAP32[$7_1 + 20 >> 2] = 3;
               HEAP32[$7_1 + 24 >> 2] = 3;
               HEAP32[$7_1 + 16 >> 2] = $12_1;
               HEAP32[$7_1 + 8 >> 2] = 5;
               HEAP32[$7_1 + 12 >> 2] = 3;
               HEAP32[$7_1 >> 2] = 0;
               $19_1 = $6_1 + 16 | 0;
               $8($19_1, $6_1 + 32 | 0);
               $0_1 = HEAP32[$6_1 + 44 >> 2];
               HEAP32[$6_1 + 8 >> 2] = HEAP32[$6_1 + 40 >> 2];
               HEAP32[$6_1 + 12 >> 2] = $0_1;
               $0_1 = HEAP32[$6_1 + 36 >> 2];
               HEAP32[$6_1 >> 2] = HEAP32[$6_1 + 32 >> 2];
               HEAP32[$6_1 + 4 >> 2] = $0_1;
               block3 : {
                block4 : {
                 block5 : {
                  $35_1 = HEAP32[$40_1 + 8 >> 2];
                  $27_1 = $35_1 - 1 | 0;
                  if ($27_1) {
                   $10_1 = 0;
                   $0_1 = 1;
                   while (1) {
                    $7_1 = HEAP32[$40_1 + 8 >> 2];
                    if ($7_1 >>> 0 <= $0_1 >>> 0) {
                     break block3
                    }
                    $7_1 = HEAP32[$40_1 + 4 >> 2] + $10_1 | 0;
                    $9_1 = HEAPF32[$7_1 >> 2];
                    $24_1 = HEAPF32[$7_1 + 8 >> 2];
                    $53_1 = HEAPF32[$7_1 + 20 >> 2];
                    $14_1 = HEAPF32[$7_1 + 4 >> 2];
                    $21_1 = HEAPF32[$7_1 + 16 >> 2];
                    $16_1 = HEAPF32[$7_1 + 12 >> 2];
                    $8_1 = $82(12);
                    if (!$8_1) {
                     break block
                    }
                    $16_1 = Math_fround($16_1 - $9_1);
                    $21_1 = Math_fround($21_1 - $14_1);
                    $24_1 = Math_fround($53_1 - $24_1);
                    $9_1 = Math_fround($37_1 / Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($16_1 * $16_1) + Math_fround($21_1 * $21_1)) + Math_fround($24_1 * $24_1)))));
                    HEAPF32[$8_1 + 8 >> 2] = $24_1 * $9_1;
                    HEAPF32[$8_1 + 4 >> 2] = $21_1 * $9_1;
                    HEAPF32[$8_1 >> 2] = $16_1 * $9_1;
                    $7_1 = $82(64);
                    if (!$7_1) {
                     break block
                    }
                    HEAP32[$7_1 + 36 >> 2] = 0;
                    HEAP32[$7_1 + 40 >> 2] = 0;
                    HEAP32[$7_1 + 20 >> 2] = 0;
                    HEAP32[$7_1 + 24 >> 2] = 0;
                    HEAP32[$7_1 + 52 >> 2] = 0;
                    HEAP32[$7_1 + 56 >> 2] = 0;
                    HEAP32[$7_1 + 44 >> 2] = 0;
                    HEAP32[$7_1 + 48 >> 2] = 0;
                    HEAP32[$7_1 + 28 >> 2] = 0;
                    HEAP32[$7_1 + 32 >> 2] = 0;
                    HEAP32[$7_1 + 12 >> 2] = 0;
                    HEAP32[$7_1 + 16 >> 2] = 0;
                    HEAP32[$7_1 + 4 >> 2] = 0;
                    HEAP32[$7_1 + 8 >> 2] = 0;
                    HEAP32[$7_1 >> 2] = 1065353216;
                    HEAP32[$7_1 + 60 >> 2] = 1065353216;
                    HEAP32[$7_1 + 40 >> 2] = 1065353216;
                    HEAP32[$7_1 + 20 >> 2] = 1065353216;
                    $11_1 = HEAP32[$6_1 + 8 >> 2];
                    $15_1 = $0_1 - 1 | 0;
                    if ($11_1 >>> 0 <= $15_1 >>> 0) {
                     $6($6_1, $0_1);
                     $11_1 = HEAP32[$6_1 + 8 >> 2];
                    }
                    if ($11_1 >>> 0 <= $15_1 >>> 0) {
                     break block4
                    }
                    $18_1 = HEAP32[$6_1 + 4 >> 2] + $13_1 | 0;
                    $22_1 = $18_1 + 108 | 0;
                    $20_1 = HEAP32[$22_1 >> 2];
                    $12_1 = $18_1 + 100 | 0;
                    if (($20_1 | 0) == HEAP32[$12_1 >> 2]) {
                     $9($12_1)
                    }
                    $12_1 = $0_1 + 1 | 0;
                    HEAP32[HEAP32[$18_1 + 104 >> 2] + ($20_1 << 2) >> 2] = $0_1;
                    HEAP32[$22_1 >> 2] = $20_1 + 1;
                    if ($0_1 >>> 0 >= $11_1 >>> 0) {
                     $6($6_1, $12_1);
                     $11_1 = HEAP32[$6_1 + 8 >> 2];
                    }
                    if ($0_1 >>> 0 >= $11_1 >>> 0) {
                     break block5
                    }
                    $0_1 = HEAP32[$6_1 + 4 >> 2] + $13_1 | 0;
                    HEAP32[$0_1 + 116 >> 2] = $15_1;
                    HEAP32[$0_1 + 112 >> 2] = 1;
                    $15_1 = $0_1 + 120 | 0;
                    $7($15_1);
                    $11_1 = $0_1 + 152 | 0;
                    HEAP32[$11_1 >> 2] = 0;
                    HEAP32[$11_1 + 4 >> 2] = 0;
                    $11_1 = $0_1 + 144 | 0;
                    HEAP32[$11_1 >> 2] = 1065353216;
                    HEAP32[$11_1 + 4 >> 2] = 0;
                    HEAP8[$0_1 + 208 | 0] = 0;
                    HEAP32[$0_1 + 196 >> 2] = -1;
                    HEAP8[$0_1 + 192 | 0] = 0;
                    HEAP32[$0_1 + 188 >> 2] = 4;
                    $11_1 = $0_1 + 180 | 0;
                    HEAP32[$11_1 >> 2] = 16;
                    HEAP32[$11_1 + 4 >> 2] = 4;
                    HEAP32[$0_1 + 176 >> 2] = $7_1;
                    HEAP32[$0_1 + 172 >> 2] = 16;
                    HEAP32[$0_1 + 140 >> 2] = 1;
                    $7_1 = $0_1 + 132 | 0;
                    HEAP32[$7_1 >> 2] = 3;
                    HEAP32[$7_1 + 4 >> 2] = 3;
                    HEAP32[$0_1 + 128 >> 2] = $8_1;
                    HEAP32[$15_1 >> 2] = 5;
                    HEAP32[$15_1 + 4 >> 2] = 3;
                    $8($6_1 + 32 | 0, $6_1);
                    $0_1 = HEAP32[$6_1 + 16 >> 2];
                    if ($0_1) {
                     $4(HEAP32[$6_1 + 20 >> 2], $0_1 << 2)
                    }
                    HEAP32[$19_1 + 8 >> 2] = HEAP32[$6_1 + 40 >> 2];
                    $0_1 = HEAP32[$6_1 + 36 >> 2];
                    HEAP32[$19_1 >> 2] = HEAP32[$6_1 + 32 >> 2];
                    HEAP32[$19_1 + 4 >> 2] = $0_1;
                    $10_1 = $10_1 + 12 | 0;
                    $13_1 = $13_1 + 112 | 0;
                    $0_1 = $12_1;
                    if (($35_1 | 0) != ($0_1 | 0)) {
                     continue
                    }
                    break;
                   };
                  }
                  $10($6_1);
                  $34_1 = $82(12);
                  if ($34_1) {
                   HEAPF32[$34_1 + 4 >> 2] = $3_1;
                   HEAPF32[$34_1 >> 2] = $2_1;
                   HEAPF32[$34_1 + 8 >> 2] = $4_1;
                   block8 : {
                    switch ($1_1 | 0) {
                    case 0:
                     break block6;
                    case 1:
                     break block7;
                    default:
                     break block8;
                    };
                   }
                   HEAP32[$6_1 + 64 >> 2] = 1;
                   HEAP32[$6_1 + 56 >> 2] = 3;
                   HEAP32[$6_1 + 60 >> 2] = 3;
                   HEAP32[$6_1 + 52 >> 2] = $34_1;
                   HEAP32[$6_1 + 48 >> 2] = 3;
                   HEAP32[$6_1 + 80 >> 2] = 981668463;
                   HEAP32[$6_1 + 76 >> 2] = $5_1;
                   HEAP32[$6_1 + 72 >> 2] = $27_1;
                   HEAP32[$6_1 + 40 >> 2] = 1202590843;
                   HEAP32[$6_1 + 44 >> 2] = 1065646817;
                   HEAP32[$6_1 + 32 >> 2] = 1;
                   HEAP32[$6_1 + 36 >> 2] = 1039516303;
                   HEAP32[$6_1 + 68 >> 2] = $6_1;
                   HEAP32[$6_1 + 304 >> 2] = 1202590843;
                   HEAP32[$6_1 + 308 >> 2] = 1065646817;
                   block9 : {
                    if (!$5_1) {
                     $2_1 = Math_fround(3402823466385288598117041.0e14);
                     break block9;
                    }
                    $0_1 = 0;
                    $2_1 = Math_fround(3402823466385288598117041.0e14);
                    $7_1 = 0;
                    while (1) {
                     block10 : {
                      block11 : {
                       block12 : {
                        $3_1 = $11($6_1 + 32 | 0, $6_1 + 304 | 0);
                        if (!($3_1 < Math_fround(1.0000000474974513e-03))) {
                         if (!($2_1 > $3_1)) {
                          if ($0_1 >>> 0 > 1) {
                           break block9
                          }
                          $0_1 = $0_1 + 1 | 0;
                          $7_1 = 0;
                          break block10;
                         }
                         if (!($2_1 < Math_fround(3402823466385288598117041.0e14))) {
                          $0_1 = 0;
                          break block11;
                         }
                         $0_1 = 0;
                         if (!(Math_fround(Math_fround($2_1 - $3_1) / Math_fround($2_1 + Math_fround(9.999999717180685e-10))) < Math_fround(9.999999747378752e-05))) {
                          $7_1 = 0;
                          break block11;
                         }
                         if (!$7_1) {
                          break block12
                         }
                        }
                        $2_1 = $3_1;
                        break block9;
                       }
                       $7_1 = 1;
                      }
                      $2_1 = $3_1;
                     }
                     $5_1 = $5_1 - 1 | 0;
                     if ($5_1) {
                      continue
                     }
                     break;
                    };
                   }
                   break block13;
                  }
                  break block;
                 }
                 $12($0_1, $11_1, 1054832);
                 wasm2js_trap();
                }
                $12($15_1, $11_1, 1054832);
                wasm2js_trap();
               }
               $12($0_1, $7_1, 1051396);
               wasm2js_trap();
              }
              $12(0, 0, 1051444);
              wasm2js_trap();
             }
             $12(0, 0, 1054928);
             wasm2js_trap();
            }
            $12(0, 0, 1054864);
            wasm2js_trap();
           }
           $12($0_1, $7_1, 1051428);
           wasm2js_trap();
          }
          HEAP32[$6_1 + 64 >> 2] = 981668463;
          HEAP32[$6_1 + 68 >> 2] = 1039516303;
          HEAP32[$6_1 + 60 >> 2] = $5_1;
          HEAP32[$6_1 + 48 >> 2] = 1;
          HEAP32[$6_1 + 40 >> 2] = 3;
          HEAP32[$6_1 + 44 >> 2] = 3;
          HEAP32[$6_1 + 36 >> 2] = $34_1;
          HEAP32[$6_1 + 32 >> 2] = 3;
          HEAP32[$6_1 + 52 >> 2] = $6_1;
          HEAP32[$6_1 + 56 >> 2] = $27_1;
          $11_1 = HEAP32[$6_1 + 4 >> 2];
          $19_1 = HEAP32[$6_1 + 8 >> 2];
          $35_1 = 0;
          HEAP32[$6_1 + 312 >> 2] = 0;
          HEAP32[$6_1 + 304 >> 2] = 0;
          HEAP32[$6_1 + 308 >> 2] = 4;
          block17 : {
           block14 : {
            if ($19_1 >>> 0 <= $27_1 >>> 0) {
             $15_1 = 4;
             break block14;
            }
            $13_1 = 0;
            $12_1 = 1;
            $10_1 = 4;
            $15_1 = 0;
            $7_1 = $27_1;
            while (1) {
             block15 : {
              $8_1 = $13_1;
              $1_1 = $12_1;
              if (($1_1 - 1 | 0) == ($15_1 | 0)) {
               $9($6_1 + 304 | 0);
               $15_1 = HEAP32[$6_1 + 304 >> 2];
               $10_1 = HEAP32[$6_1 + 308 >> 2];
              }
              HEAP32[$8_1 + $10_1 >> 2] = $7_1;
              HEAP32[$6_1 + 312 >> 2] = $1_1;
              $0_1 = $1_1 - 1 | 0;
              $7_1 = $11_1 + Math_imul($7_1, 112) | 0;
              if (HEAP32[$7_1 >> 2] != 1) {
               break block15
              }
              $12_1 = $1_1 + 1 | 0;
              $13_1 = $8_1 + 4 | 0;
              $7_1 = HEAP32[$7_1 + 4 >> 2];
              if ($19_1 >>> 0 > $7_1 >>> 0) {
               continue
              }
             }
             break;
            };
            $15_1 = HEAP32[$6_1 + 308 >> 2];
            $7_1 = $1_1 >>> 1 | 0;
            block16 : {
             if (!$7_1) {
              break block16
             }
             $10_1 = ($1_1 << 2) + $15_1 | 0;
             $11_1 = 0;
             if (($7_1 | 0) != 1) {
              $8_1 = $8_1 + $15_1 | 0;
              $12_1 = $7_1 & 2147483646;
              $7_1 = $15_1;
              while (1) {
               $13_1 = HEAP32[$8_1 >> 2];
               HEAP32[$8_1 >> 2] = HEAP32[$7_1 >> 2];
               HEAP32[$7_1 >> 2] = $13_1;
               $13_1 = $10_1 + (($11_1 ^ 1073741822) << 2) | 0;
               $19_1 = HEAP32[$13_1 >> 2];
               $18_1 = $13_1;
               $13_1 = $7_1 + 4 | 0;
               HEAP32[$18_1 >> 2] = HEAP32[$13_1 >> 2];
               HEAP32[$13_1 >> 2] = $19_1;
               $8_1 = $8_1 - 8 | 0;
               $7_1 = $7_1 + 8 | 0;
               $11_1 = $11_1 + 2 | 0;
               if (($12_1 | 0) != ($11_1 | 0)) {
                continue
               }
               break;
              };
              if (!($1_1 & 2)) {
               break block16
              }
             }
             $7_1 = ($11_1 << 2) + $15_1 | 0;
             $12_1 = HEAP32[$7_1 >> 2];
             $8_1 = $7_1;
             $7_1 = $10_1 + (($11_1 ^ -1) << 2) | 0;
             HEAP32[$8_1 >> 2] = HEAP32[$7_1 >> 2];
             HEAP32[$7_1 >> 2] = $12_1;
            }
            $35_1 = HEAP32[$6_1 + 304 >> 2];
            if ($1_1 >>> 0 < 2) {
             break block14
            }
            $7_1 = $0_1;
            $19_1 = 0;
            while (1) {
             if (($5_1 | 0) == ($19_1 | 0)) {
              $2_1 = $13($6_1 + 32 | 0);
              break block17;
             }
             $19_1 = $19_1 + 1 | 0;
             $1_1 = $7_1;
             while (1) {
              $1_1 = $1_1 - 1 | 0;
              $20_1 = HEAP32[($1_1 << 2) + $15_1 >> 2];
              $10($6_1);
              block19 : {
               block18 : {
                block21 : {
                 block20 : {
                  $0_1 = HEAP32[$6_1 + 8 >> 2];
                  if ($0_1 >>> 0 > $20_1 >>> 0) {
                   $41_1 = Math_imul($20_1, 112);
                   $0_1 = $41_1 + HEAP32[$6_1 + 4 >> 2] | 0;
                   $13_1 = HEAP32[$0_1 + 8 >> 2];
                   $8_1 = $13_1 >>> 0 <= 1 ? 1 : $13_1 - 2 | 0;
                   switch ($8_1 - 1 | 0) {
                   case 0:
                    break block18;
                   case 2:
                    break block20;
                   case 4:
                    break block21;
                   default:
                    break block19;
                   };
                  }
                  $12($20_1, $0_1, 1054592);
                  wasm2js_trap();
                 }
                 $8_1 = 2;
                 break block18;
                }
                $8_1 = 0;
               }
               $33_1 = HEAP32[$0_1 + 68 >> 2];
               $28_1 = $33_1 << 2;
               block22 : {
                if (!$33_1) {
                 $18_1 = 4;
                 break block22;
                }
                $10_1 = HEAP32[$0_1 - -64 >> 2];
                $18_1 = $82($28_1);
                if (!$18_1) {
                 break block
                }
                if ($28_1) {
                 $112($18_1, $10_1, $28_1)
                }
                $13_1 = HEAP32[$0_1 + 8 >> 2];
               }
               $10_1 = HEAPU8[$0_1 + 80 | 0];
               $12_1 = HEAP32[$0_1 + 76 >> 2];
               $11_1 = HEAP32[$0_1 + 72 >> 2];
               if ($13_1 >>> 0 <= 1) {
                $37_1 = HEAPF32[$0_1 + 52 >> 2];
                $4_1 = HEAPF32[$0_1 + 48 >> 2];
                $3_1 = HEAPF32[$0_1 + 44 >> 2];
               }
               HEAP8[$6_1 + 112 | 0] = $10_1;
               HEAP32[$6_1 + 108 >> 2] = $12_1;
               HEAP32[$6_1 + 104 >> 2] = $11_1;
               HEAP32[$6_1 + 100 >> 2] = $33_1;
               HEAP32[$6_1 + 96 >> 2] = $18_1;
               HEAP32[$6_1 + 92 >> 2] = $33_1;
               block55 : {
                block51 : {
                 block54 : {
                  block53 : {
                   block29 : {
                    block40 : {
                     block42 : {
                      block43 : {
                       block41 : {
                        block36 : {
                         $0_1 = HEAP32[$6_1 + 8 >> 2];
                         if ($20_1 >>> 0 < $0_1 >>> 0) {
                          $14($6_1 + 116 | 0, ($41_1 + HEAP32[$6_1 + 4 >> 2] | 0) + 60 | 0);
                          $0_1 = HEAP32[$6_1 + 8 >> 2];
                          if ($27_1 >>> 0 >= $0_1 >>> 0) {
                           break block24
                          }
                          $14($6_1 + 136 | 0, (HEAP32[$6_1 + 4 >> 2] + Math_imul($27_1, 112) | 0) + 60 | 0);
                          $0_1 = HEAP32[$6_1 + 148 >> 2];
                          if (!$0_1) {
                           break block25
                          }
                          $10_1 = HEAP32[$6_1 + 144 >> 2];
                          if (!$10_1) {
                           break block26
                          }
                          $12_1 = HEAP32[$6_1 + 128 >> 2];
                          if (!$12_1) {
                           break block25
                          }
                          $11_1 = HEAP32[$6_1 + 124 >> 2];
                          if (!$11_1) {
                           break block26
                          }
                          if (($0_1 | 0) == 1) {
                           break block25
                          }
                          if (($10_1 | 0) == 1) {
                           break block27
                          }
                          if (($12_1 | 0) == 1) {
                           break block25
                          }
                          if (($11_1 | 0) == 1) {
                           break block27
                          }
                          if ($0_1 >>> 0 <= 2) {
                           break block25
                          }
                          if ($10_1 >>> 0 <= 2) {
                           break block28
                          }
                          if ($12_1 >>> 0 <= 2) {
                           break block25
                          }
                          if ($11_1 >>> 0 <= 2) {
                           break block28
                          }
                          $25_1 = HEAP32[$6_1 + 140 >> 2];
                          $2_1 = HEAPF32[$25_1 >> 2];
                          $26_1 = HEAP32[$6_1 + 120 >> 2];
                          $9_1 = HEAPF32[$26_1 >> 2];
                          $14_1 = HEAPF32[$25_1 + 4 >> 2];
                          $16_1 = HEAPF32[$26_1 + 4 >> 2];
                          $21_1 = HEAPF32[$25_1 + 8 >> 2];
                          $24_1 = HEAPF32[$26_1 + 8 >> 2];
                          $11_1 = $82(12);
                          if (!$11_1) {
                           break block
                          }
                          HEAPF32[$11_1 + 4 >> 2] = $14_1 - $16_1;
                          HEAPF32[$11_1 >> 2] = $2_1 - $9_1;
                          $0_1 = $11_1 + 8 | 0;
                          HEAPF32[$0_1 >> 2] = $21_1 - $24_1;
                          HEAP32[$6_1 + 172 >> 2] = 1;
                          HEAP32[$6_1 + 164 >> 2] = 3;
                          HEAP32[$6_1 + 168 >> 2] = 3;
                          HEAP32[$6_1 + 160 >> 2] = $11_1;
                          HEAP32[$6_1 + 156 >> 2] = 3;
                          $2_1 = HEAPF32[$26_1 + 4 >> 2];
                          $9_1 = HEAPF32[$34_1 + 4 >> 2];
                          $14_1 = HEAPF32[$26_1 >> 2];
                          $16_1 = HEAPF32[$34_1 >> 2];
                          $21_1 = HEAPF32[$34_1 + 8 >> 2];
                          $24_1 = HEAPF32[$26_1 + 8 >> 2];
                          $22_1 = $82(12);
                          if (!$22_1) {
                           break block
                          }
                          $2_1 = Math_fround($9_1 - $2_1);
                          HEAPF32[$22_1 + 4 >> 2] = $2_1;
                          $9_1 = Math_fround($16_1 - $14_1);
                          HEAPF32[$22_1 >> 2] = $9_1;
                          $10_1 = $22_1 + 8 | 0;
                          $16_1 = Math_fround($21_1 - $24_1);
                          HEAPF32[$10_1 >> 2] = $16_1;
                          HEAP32[$6_1 + 192 >> 2] = 1;
                          HEAP32[$6_1 + 184 >> 2] = 3;
                          HEAP32[$6_1 + 188 >> 2] = 3;
                          HEAP32[$6_1 + 180 >> 2] = $22_1;
                          HEAP32[$6_1 + 176 >> 2] = 3;
                          $14_1 = HEAPF32[$11_1 >> 2];
                          $24_1 = Math_fround($14_1 * $14_1);
                          $14_1 = HEAPF32[$11_1 + 4 >> 2];
                          $24_1 = Math_fround($24_1 + Math_fround($14_1 * $14_1));
                          $14_1 = HEAPF32[$11_1 + 8 >> 2];
                          $14_1 = Math_fround(Math_sqrt(Math_fround($24_1 + Math_fround($14_1 * $14_1))));
                          if ($14_1 < Math_fround(1.000000013351432e-10)) {
                           break block29
                          }
                          $16_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($9_1 * $9_1) + Math_fround($2_1 * $2_1)) + Math_fround($16_1 * $16_1))));
                          if ($16_1 < Math_fround(1.000000013351432e-10)) {
                           break block29
                          }
                          block30 : {
                           switch ($8_1 - 1 | 0) {
                           case 1:
                            $2_1 = HEAPF32[$0_1 >> 2];
                            $9_1 = HEAPF32[$11_1 + 4 >> 2];
                            $21_1 = HEAPF32[$11_1 >> 2];
                            $23_1 = $82(12);
                            if (!$23_1) {
                             break block
                            }
                            HEAPF32[$23_1 + 8 >> 2] = $2_1 / $14_1;
                            HEAPF32[$23_1 + 4 >> 2] = $9_1 / $14_1;
                            HEAPF32[$23_1 >> 2] = $21_1 / $14_1;
                            HEAP32[$6_1 + 280 >> 2] = 1;
                            HEAP32[$6_1 + 272 >> 2] = 3;
                            HEAP32[$6_1 + 276 >> 2] = 3;
                            HEAP32[$6_1 + 268 >> 2] = $23_1;
                            HEAP32[$6_1 + 264 >> 2] = 3;
                            $2_1 = HEAPF32[$10_1 >> 2];
                            $9_1 = HEAPF32[$22_1 + 4 >> 2];
                            $14_1 = HEAPF32[$22_1 >> 2];
                            $17_1 = $82(12);
                            if (!$17_1) {
                             break block
                            }
                            HEAPF32[$17_1 + 8 >> 2] = $2_1 / $16_1;
                            HEAPF32[$17_1 + 4 >> 2] = $9_1 / $16_1;
                            HEAPF32[$17_1 >> 2] = $14_1 / $16_1;
                            HEAP32[$6_1 + 300 >> 2] = 1;
                            HEAP32[$6_1 + 292 >> 2] = 3;
                            HEAP32[$6_1 + 296 >> 2] = 3;
                            HEAP32[$6_1 + 288 >> 2] = $17_1;
                            HEAP32[$6_1 + 284 >> 2] = 3;
                            $15($6_1 + 196 | 0, $6_1 + 264 | 0, $6_1 + 284 | 0);
                            $2_1 = HEAPF32[$6_1 + 200 >> 2];
                            $9_1 = HEAPF32[$6_1 + 204 >> 2];
                            $14_1 = HEAPF32[$6_1 + 208 >> 2];
                            $16_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround($9_1 * $9_1)) + Math_fround($14_1 * $14_1))));
                            block33 : {
                             if (!($16_1 < Math_fround(1.000000013351432e-10))) {
                              $21_1 = $109($16_1, HEAPF32[$6_1 + 196 >> 2]);
                              $0_1 = $82(12);
                              if (!$0_1) {
                               break block
                              }
                              $24_1 = $14_1;
                              $14_1 = Math_fround(Math_fround(1.0) / $16_1);
                              HEAPF32[$0_1 + 8 >> 2] = $24_1 * $14_1;
                              HEAPF32[$0_1 + 4 >> 2] = $9_1 * $14_1;
                              HEAPF32[$0_1 >> 2] = $2_1 * $14_1;
                              $2_1 = Math_fround($21_1 + $21_1);
                              break block33;
                             }
                             $0_1 = $82(12);
                             if (!$0_1) {
                              break block
                             }
                             HEAP32[$0_1 >> 2] = 0;
                             HEAP32[$0_1 + 4 >> 2] = 1065353216;
                             HEAP32[$0_1 + 8 >> 2] = 0;
                             $2_1 = Math_fround(0.0);
                            }
                            HEAP32[$6_1 + 320 >> 2] = 1;
                            HEAP32[$6_1 + 312 >> 2] = 3;
                            HEAP32[$6_1 + 316 >> 2] = 3;
                            HEAP32[$6_1 + 308 >> 2] = $0_1;
                            HEAP32[$6_1 + 304 >> 2] = 3;
                            block34 : {
                             if (!(Math_fround(Math_abs($2_1)) <= Math_fround(.11999999731779099))) {
                              $2_1 = $2_1 < Math_fround(-.11999999731779099) ? Math_fround(-.11999999731779099) : $2_1;
                              $16($6_1 + 216 | 0, $6_1 + 304 | 0, $2_1 > Math_fround(.11999999731779099) ? Math_fround(.11999999731779099) : $2_1);
                              break block34;
                             }
                             $10_1 = HEAP32[$6_1 + 208 >> 2];
                             HEAP32[$6_1 + 224 >> 2] = HEAP32[$6_1 + 204 >> 2];
                             HEAP32[$6_1 + 228 >> 2] = $10_1;
                             $10_1 = HEAP32[$6_1 + 200 >> 2];
                             HEAP32[$6_1 + 216 >> 2] = HEAP32[$6_1 + 196 >> 2];
                             HEAP32[$6_1 + 220 >> 2] = $10_1;
                            }
                            $4($0_1, 12);
                            $17($6_1 + 304 | 0, $6_1 + 92 | 0);
                            $2_1 = HEAPF32[$6_1 + 220 >> 2];
                            $9_1 = HEAPF32[$6_1 + 224 >> 2];
                            $14_1 = HEAPF32[$6_1 + 228 >> 2];
                            $16_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround($9_1 * $9_1)) + Math_fround($14_1 * $14_1))));
                            block35 : {
                             if (!($16_1 < Math_fround(1.000000013351432e-10))) {
                              $21_1 = $109($16_1, HEAPF32[$6_1 + 216 >> 2]);
                              $10_1 = $82(12);
                              if (!$10_1) {
                               break block
                              }
                              $24_1 = $14_1;
                              $14_1 = Math_fround(Math_fround(1.0) / $16_1);
                              HEAPF32[$10_1 + 8 >> 2] = $24_1 * $14_1;
                              HEAPF32[$10_1 + 4 >> 2] = $9_1 * $14_1;
                              HEAPF32[$10_1 >> 2] = $2_1 * $14_1;
                              $2_1 = Math_fround($21_1 + $21_1);
                              break block35;
                             }
                             $10_1 = $82(12);
                             if (!$10_1) {
                              break block
                             }
                             HEAP32[$10_1 >> 2] = 0;
                             HEAP32[$10_1 + 4 >> 2] = 1065353216;
                             HEAP32[$10_1 + 8 >> 2] = 0;
                             $2_1 = Math_fround(0.0);
                            }
                            HEAP32[$6_1 + 348 >> 2] = 1;
                            HEAP32[$6_1 + 340 >> 2] = 3;
                            HEAP32[$6_1 + 344 >> 2] = 3;
                            HEAP32[$6_1 + 336 >> 2] = $10_1;
                            HEAP32[$6_1 + 332 >> 2] = 3;
                            if (Math_fround(Math_abs($2_1)) < Math_fround(1.000000013351432e-10)) {
                             break block36
                            }
                            $18($6_1 + 352 | 0, $6_1 + 304 | 0, $6_1 + 332 | 0);
                            $12_1 = HEAP32[$6_1 + 356 >> 2];
                            block37 : {
                             $0_1 = HEAP32[$6_1 + 360 >> 2];
                             if (!$0_1) {
                              break block37
                             }
                             $13_1 = $0_1 & 3;
                             block39 : {
                              block38 : {
                               if ($0_1 >>> 0 < 4) {
                                $8_1 = 0;
                                $9_1 = Math_fround(-0.0);
                                break block38;
                               }
                               $32_1 = $0_1 & -4;
                               $8_1 = 0;
                               $9_1 = Math_fround(-0.0);
                               $0_1 = $12_1;
                               while (1) {
                                $14_1 = $9_1;
                                $9_1 = HEAPF32[$0_1 >> 2];
                                $14_1 = Math_fround($14_1 + Math_fround($9_1 * $9_1));
                                $9_1 = HEAPF32[$0_1 + 4 >> 2];
                                $14_1 = Math_fround($14_1 + Math_fround($9_1 * $9_1));
                                $9_1 = HEAPF32[$0_1 + 8 >> 2];
                                $14_1 = Math_fround($14_1 + Math_fround($9_1 * $9_1));
                                $9_1 = HEAPF32[$0_1 + 12 >> 2];
                                $9_1 = Math_fround($14_1 + Math_fround($9_1 * $9_1));
                                $0_1 = $0_1 + 16 | 0;
                                $8_1 = $8_1 + 4 | 0;
                                if (($32_1 | 0) != ($8_1 | 0)) {
                                 continue
                                }
                                break;
                               };
                               if (!$13_1) {
                                break block39
                               }
                              }
                              $0_1 = $12_1 + ($8_1 << 2) | 0;
                              while (1) {
                               $14_1 = $9_1;
                               $9_1 = HEAPF32[$0_1 >> 2];
                               $9_1 = Math_fround($14_1 + Math_fround($9_1 * $9_1));
                               $0_1 = $0_1 + 4 | 0;
                               $13_1 = $13_1 - 1 | 0;
                               if ($13_1) {
                                continue
                               }
                               break;
                              };
                             }
                             if (Math_fround(Math_sqrt($9_1)) < Math_fround(1.000000013351432e-10)) {
                              break block37
                             }
                             $0_1 = $6_1 + 372 | 0;
                             $19($0_1, $6_1 + 352 | 0);
                             $16($6_1 + 240 | 0, $0_1, $2_1);
                             $0_1 = HEAP32[$6_1 + 372 >> 2];
                             if ($0_1) {
                              $4(HEAP32[$6_1 + 376 >> 2], $0_1 << 2)
                             }
                             $0_1 = HEAP32[$6_1 + 352 >> 2];
                             if (!$0_1) {
                              break block40
                             }
                             $4($12_1, $0_1 << 2);
                             break block40;
                            }
                            HEAP32[$6_1 + 248 >> 2] = 0;
                            HEAP32[$6_1 + 252 >> 2] = 0;
                            HEAP32[$6_1 + 240 >> 2] = 1065353216;
                            HEAP32[$6_1 + 244 >> 2] = 0;
                            $0_1 = HEAP32[$6_1 + 352 >> 2];
                            if (!$0_1) {
                             break block40
                            }
                            $4($12_1, $0_1 << 2);
                            break block40;
                           default:
                            $14_1 = $109(HEAPF32[$11_1 + 4 >> 2], HEAPF32[$11_1 >> 2]);
                            $9_1 = Math_fround($109($2_1, $9_1) - $14_1);
                            if ($9_1 > Math_fround(3.1415927410125732)) {
                             while (1) {
                              $9_1 = Math_fround($9_1 + Math_fround(-6.2831854820251465));
                              if ($9_1 > Math_fround(3.1415927410125732)) {
                               continue
                              }
                              break;
                             }
                            }
                            if ($9_1 < Math_fround(-3.1415927410125732)) {
                             break block41
                            }
                            break block42;
                           case 0:
                            break block30;
                           };
                          }
                          if ($13_1 >>> 0 < 2) {
                           break block43
                          }
                          $20(1054624);
                          wasm2js_trap();
                         }
                         $12($20_1, $0_1, 1054912);
                         wasm2js_trap();
                        }
                        HEAP32[$6_1 + 248 >> 2] = 0;
                        HEAP32[$6_1 + 252 >> 2] = 0;
                        HEAP32[$6_1 + 240 >> 2] = 1065353216;
                        HEAP32[$6_1 + 244 >> 2] = 0;
                        break block40;
                       }
                       while (1) {
                        $9_1 = Math_fround($9_1 + Math_fround(6.2831854820251465));
                        if ($9_1 < Math_fround(-3.1415927410125732)) {
                         continue
                        }
                        break;
                       };
                       break block42;
                      }
                      $0_1 = $6_1 + 304 | 0;
                      $17($0_1, $6_1 + 92 | 0);
                      $10_1 = $6_1 + 196 | 0;
                      $18($10_1, $0_1, $6_1 + 156 | 0);
                      $12_1 = $6_1 + 216 | 0;
                      $18($12_1, $0_1, $6_1 + 176 | 0);
                      block46 : {
                       block50 : {
                        block49 : {
                         $23_1 = $82(12);
                         if ($23_1) {
                          HEAPF32[$23_1 + 4 >> 2] = $4_1;
                          HEAPF32[$23_1 >> 2] = $3_1;
                          HEAPF32[$23_1 + 8 >> 2] = $37_1;
                          HEAP32[$6_1 + 256 >> 2] = 1;
                          HEAP32[$6_1 + 248 >> 2] = 3;
                          HEAP32[$6_1 + 252 >> 2] = 3;
                          HEAP32[$6_1 + 244 >> 2] = $23_1;
                          HEAP32[$6_1 + 240 >> 2] = 3;
                          $0_1 = $6_1 + 240 | 0;
                          $22($6_1 + 264 | 0, $10_1, $0_1);
                          $22($6_1 + 284 | 0, $12_1, $0_1);
                          $10_1 = HEAP32[$6_1 + 268 >> 2];
                          $17_1 = HEAP32[$6_1 + 272 >> 2];
                          if ($17_1) {
                           $13_1 = $17_1 & 3;
                           block45 : {
                            block44 : {
                             if ($17_1 >>> 0 < 4) {
                              $8_1 = 0;
                              $9_1 = Math_fround(-0.0);
                              break block44;
                             }
                             $12_1 = $17_1 & -4;
                             $8_1 = 0;
                             $9_1 = Math_fround(-0.0);
                             $0_1 = $10_1;
                             while (1) {
                              $2_1 = HEAPF32[$0_1 >> 2];
                              $9_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                              $2_1 = HEAPF32[$0_1 + 4 >> 2];
                              $9_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                              $2_1 = HEAPF32[$0_1 + 8 >> 2];
                              $9_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                              $2_1 = HEAPF32[$0_1 + 12 >> 2];
                              $9_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                              $0_1 = $0_1 + 16 | 0;
                              $8_1 = $8_1 + 4 | 0;
                              if (($12_1 | 0) != ($8_1 | 0)) {
                               continue
                              }
                              break;
                             };
                             if (!$13_1) {
                              break block45
                             }
                            }
                            $0_1 = $10_1 + ($8_1 << 2) | 0;
                            while (1) {
                             $2_1 = HEAPF32[$0_1 >> 2];
                             $9_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                             $0_1 = $0_1 + 4 | 0;
                             $13_1 = $13_1 - 1 | 0;
                             if ($13_1) {
                              continue
                             }
                             break;
                            };
                           }
                           $2_1 = Math_fround(Math_sqrt($9_1));
                          } else {
                           $2_1 = Math_fround(-0.0)
                          }
                          $12_1 = HEAP32[$6_1 + 288 >> 2];
                          $32_1 = HEAP32[$6_1 + 292 >> 2];
                          if (!$32_1) {
                           break block46
                          }
                          $13_1 = $32_1 & 3;
                          block48 : {
                           block47 : {
                            if ($32_1 >>> 0 < 4) {
                             $8_1 = 0;
                             $9_1 = Math_fround(-0.0);
                             break block47;
                            }
                            $29_1 = $32_1 & -4;
                            $8_1 = 0;
                            $9_1 = Math_fround(-0.0);
                            $0_1 = $12_1;
                            while (1) {
                             $14_1 = $9_1;
                             $9_1 = HEAPF32[$0_1 >> 2];
                             $14_1 = Math_fround($14_1 + Math_fround($9_1 * $9_1));
                             $9_1 = HEAPF32[$0_1 + 4 >> 2];
                             $14_1 = Math_fround($14_1 + Math_fround($9_1 * $9_1));
                             $9_1 = HEAPF32[$0_1 + 8 >> 2];
                             $14_1 = Math_fround($14_1 + Math_fround($9_1 * $9_1));
                             $9_1 = HEAPF32[$0_1 + 12 >> 2];
                             $9_1 = Math_fround($14_1 + Math_fround($9_1 * $9_1));
                             $0_1 = $0_1 + 16 | 0;
                             $8_1 = $8_1 + 4 | 0;
                             if (($29_1 | 0) != ($8_1 | 0)) {
                              continue
                             }
                             break;
                            };
                            if (!$13_1) {
                             break block48
                            }
                           }
                           $0_1 = $12_1 + ($8_1 << 2) | 0;
                           while (1) {
                            $14_1 = $9_1;
                            $9_1 = HEAPF32[$0_1 >> 2];
                            $9_1 = Math_fround($14_1 + Math_fround($9_1 * $9_1));
                            $0_1 = $0_1 + 4 | 0;
                            $13_1 = $13_1 - 1 | 0;
                            if ($13_1) {
                             continue
                            }
                            break;
                           };
                          }
                          if ($2_1 < Math_fround(1.000000013351432e-10)) {
                           break block46
                          }
                          $9_1 = Math_fround(Math_sqrt($9_1));
                          if ($9_1 < Math_fround(1.000000013351432e-10)) {
                           break block46
                          }
                          $0_1 = HEAP32[$6_1 + 276 >> 2];
                          if (!$0_1) {
                           break block25
                          }
                          if (!$17_1) {
                           break block26
                          }
                          if (($0_1 | 0) == 1) {
                           break block25
                          }
                          if (($17_1 | 0) == 1) {
                           break block27
                          }
                          if ($0_1 >>> 0 <= 2) {
                           break block25
                          }
                          if ($17_1 >>> 0 <= 2) {
                           break block28
                          }
                          $0_1 = HEAP32[$6_1 + 296 >> 2];
                          $14_1 = HEAPF32[$10_1 >> 2];
                          $16_1 = HEAPF32[$10_1 + 4 >> 2];
                          $21_1 = HEAPF32[$10_1 + 8 >> 2];
                          $8_1 = $82(12);
                          if (!$8_1) {
                           break block
                          }
                          HEAPF32[$8_1 + 4 >> 2] = $16_1 / $2_1;
                          HEAPF32[$8_1 >> 2] = $14_1 / $2_1;
                          HEAPF32[$8_1 + 8 >> 2] = $21_1 / $2_1;
                          HEAP32[$6_1 + 348 >> 2] = 1;
                          HEAP32[$6_1 + 340 >> 2] = 3;
                          HEAP32[$6_1 + 344 >> 2] = 3;
                          HEAP32[$6_1 + 336 >> 2] = $8_1;
                          HEAP32[$6_1 + 332 >> 2] = 3;
                          if (!$0_1) {
                           break block25
                          }
                          if (($0_1 | 0) == 1) {
                           break block25
                          }
                          if (($32_1 | 0) == 1) {
                           break block27
                          }
                          if ($0_1 >>> 0 <= 2) {
                           break block25
                          }
                          if ($32_1 >>> 0 <= 2) {
                           break block28
                          }
                          $2_1 = HEAPF32[$12_1 >> 2];
                          $14_1 = HEAPF32[$12_1 + 4 >> 2];
                          $16_1 = HEAPF32[$12_1 + 8 >> 2];
                          $13_1 = $82(12);
                          if (!$13_1) {
                           break block
                          }
                          HEAPF32[$13_1 + 4 >> 2] = $14_1 / $9_1;
                          HEAPF32[$13_1 >> 2] = $2_1 / $9_1;
                          $32_1 = $13_1 + 8 | 0;
                          HEAPF32[$32_1 >> 2] = $16_1 / $9_1;
                          HEAP32[$6_1 + 368 >> 2] = 1;
                          HEAP32[$6_1 + 360 >> 2] = 3;
                          HEAP32[$6_1 + 364 >> 2] = 3;
                          HEAP32[$6_1 + 356 >> 2] = $13_1;
                          HEAP32[$6_1 + 352 >> 2] = 3;
                          $23($6_1 + 372 | 0, $6_1 + 332 | 0, $6_1 + 352 | 0);
                          $0_1 = HEAP32[$6_1 + 384 >> 2];
                          if (!$0_1) {
                           break block25
                          }
                          $17_1 = HEAP32[$6_1 + 380 >> 2];
                          if (!$17_1) {
                           break block26
                          }
                          if (($0_1 | 0) == 1) {
                           break block25
                          }
                          if (($17_1 | 0) == 1) {
                           break block27
                          }
                          if ($0_1 >>> 0 <= 2) {
                           break block25
                          }
                          if ($17_1 >>> 0 <= 2) {
                           break block28
                          }
                          $17_1 = HEAP32[$6_1 + 376 >> 2];
                          $2_1 = $109(Math_fround(Math_fround(Math_fround($3_1 * HEAPF32[$17_1 >> 2]) + Math_fround($4_1 * HEAPF32[$17_1 + 4 >> 2])) + Math_fround($37_1 * HEAPF32[$17_1 + 8 >> 2])), Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 >> 2] * HEAPF32[$13_1 >> 2]) + Math_fround(HEAPF32[$8_1 + 4 >> 2] * HEAPF32[$13_1 + 4 >> 2])) + Math_fround(HEAPF32[$8_1 + 8 >> 2] * HEAPF32[$32_1 >> 2])));
                          $0_1 = HEAP32[$6_1 + 8 >> 2];
                          if ($0_1 >>> 0 <= $20_1 >>> 0) {
                           break block49
                          }
                          $0_1 = $41_1 + HEAP32[$6_1 + 4 >> 2] | 0;
                          $20_1 = HEAP32[$0_1 + 8 >> 2];
                          if ($20_1 >>> 0 >= 2) {
                           $0_1 = HEAP32[$6_1 + 372 >> 2];
                           if ($0_1) {
                            $4($17_1, $0_1 << 2)
                           }
                           $4($13_1, 12);
                           $4($8_1, 12);
                           break block46;
                          }
                          $2_1 = $2_1 < Math_fround(-.11999999731779099) ? Math_fround(-.11999999731779099) : $2_1;
                          $2_1 = Math_fround(($2_1 > Math_fround(.11999999731779099) ? Math_fround(.11999999731779099) : $2_1) + HEAPF32[$0_1 + 56 >> 2]);
                          if ($20_1 & HEAP32[$0_1 + 16 >> 2]) {
                           $9_1 = HEAPF32[$0_1 + 12 >> 2];
                           $14_1 = HEAPF32[$0_1 + 20 >> 2];
                           if (!($9_1 <= $14_1)) {
                            break block50
                           }
                           $2_1 = $2_1 < $9_1 ? $9_1 : $2_1;
                           $2_1 = $2_1 > $14_1 ? $14_1 : $2_1;
                          }
                          HEAPF32[$0_1 + 56 >> 2] = $2_1;
                          $10($6_1);
                          $0_1 = HEAP32[$6_1 + 372 >> 2];
                          if ($0_1) {
                           $4($17_1, $0_1 << 2)
                          }
                          $4($13_1, 12);
                          $4($8_1, 12);
                          $0_1 = HEAP32[$6_1 + 284 >> 2];
                          if ($0_1) {
                           $4($12_1, $0_1 << 2)
                          }
                          $0_1 = HEAP32[$6_1 + 264 >> 2];
                          if ($0_1) {
                           $4($10_1, $0_1 << 2)
                          }
                          $4($23_1, 12);
                          $0_1 = HEAP32[$6_1 + 216 >> 2];
                          if ($0_1) {
                           $4(HEAP32[$6_1 + 220 >> 2], $0_1 << 2)
                          }
                          $0_1 = HEAP32[$6_1 + 196 >> 2];
                          if ($0_1) {
                           $4(HEAP32[$6_1 + 200 >> 2], $0_1 << 2)
                          }
                          $0_1 = HEAP32[$6_1 + 304 >> 2];
                          if (!$0_1) {
                           break block51
                          }
                          $4(HEAP32[$6_1 + 308 >> 2], $0_1 << 2);
                          break block51;
                         }
                         break block;
                        }
                        $12($20_1, $0_1, 1054640);
                        wasm2js_trap();
                       }
                       HEAPF32[$6_1 + 392 >> 2] = $9_1;
                       HEAPF32[$6_1 + 396 >> 2] = $14_1;
                       HEAP32[$6_1 + 408 >> 2] = $6_1 + 396;
                       HEAP32[$6_1 + 412 >> 2] = 1;
                       HEAP32[$6_1 + 400 >> 2] = $6_1 + 392;
                       HEAP32[$6_1 + 404 >> 2] = 1;
                       $25(1048783, $6_1 + 400 | 0, 1054576);
                       wasm2js_trap();
                      }
                      $0_1 = HEAP32[$6_1 + 284 >> 2];
                      if ($0_1) {
                       $4($12_1, $0_1 << 2)
                      }
                      $0_1 = HEAP32[$6_1 + 264 >> 2];
                      if ($0_1) {
                       $4($10_1, $0_1 << 2)
                      }
                      $4($23_1, 12);
                      $0_1 = HEAP32[$6_1 + 216 >> 2];
                      if ($0_1) {
                       $4(HEAP32[$6_1 + 220 >> 2], $0_1 << 2)
                      }
                      $0_1 = HEAP32[$6_1 + 196 >> 2];
                      if ($0_1) {
                       $4(HEAP32[$6_1 + 200 >> 2], $0_1 << 2)
                      }
                      $0_1 = HEAP32[$6_1 + 304 >> 2];
                      if (!$0_1) {
                       break block29
                      }
                      $4(HEAP32[$6_1 + 308 >> 2], $0_1 << 2);
                      break block29;
                     }
                     block52 : {
                      $0_1 = HEAP32[$6_1 + 8 >> 2];
                      if ($0_1 >>> 0 > $20_1 >>> 0) {
                       $0_1 = $41_1 + HEAP32[$6_1 + 4 >> 2] | 0;
                       if (HEAP32[$0_1 + 8 >> 2] != 7) {
                        break block29
                       }
                       $2_1 = $9_1 < Math_fround(-.11999999731779099) ? Math_fround(-.11999999731779099) : $9_1;
                       $2_1 = Math_fround(($2_1 > Math_fround(.11999999731779099) ? Math_fround(.11999999731779099) : $2_1) + HEAPF32[$0_1 + 48 >> 2]);
                       if (HEAP32[$0_1 + 20 >> 2] & HEAP32[$0_1 + 12 >> 2]) {
                        $9_1 = HEAPF32[$0_1 + 16 >> 2];
                        $14_1 = HEAPF32[$0_1 + 24 >> 2];
                        if (!($9_1 <= $14_1)) {
                         break block52
                        }
                        $2_1 = $2_1 < $9_1 ? $9_1 : $2_1;
                        $2_1 = $2_1 > $14_1 ? $14_1 : $2_1;
                       }
                       HEAPF32[$0_1 + 48 >> 2] = $2_1;
                       $10($6_1);
                       break block51;
                      }
                      $12($20_1, $0_1, 1054608);
                      wasm2js_trap();
                     }
                     HEAPF32[$6_1 + 352 >> 2] = $9_1;
                     HEAPF32[$6_1 + 372 >> 2] = $14_1;
                     HEAP32[$6_1 + 312 >> 2] = $6_1 + 372;
                     HEAP32[$6_1 + 316 >> 2] = 1;
                     HEAP32[$6_1 + 304 >> 2] = $6_1 + 352;
                     HEAP32[$6_1 + 308 >> 2] = 1;
                     $25(1048783, $6_1 + 304 | 0, 1054576);
                     wasm2js_trap();
                    }
                    $4($10_1, 12);
                    $0_1 = HEAP32[$6_1 + 8 >> 2];
                    if ($0_1 >>> 0 <= $20_1 >>> 0) {
                     break block53
                    }
                    $0_1 = $41_1 + HEAP32[$6_1 + 4 >> 2] | 0;
                    if (HEAP32[$0_1 + 8 >> 2] == 5) {
                     break block54
                    }
                    $0_1 = HEAP32[$6_1 + 304 >> 2];
                    if ($0_1) {
                     $4(HEAP32[$6_1 + 308 >> 2], $0_1 << 2)
                    }
                    $4($17_1, 12);
                    $4($23_1, 12);
                   }
                   $4($22_1, 12);
                   $4($11_1, 12);
                   $0_1 = HEAP32[$6_1 + 136 >> 2];
                   if ($0_1) {
                    $4($25_1, $0_1 << 2)
                   }
                   $0_1 = HEAP32[$6_1 + 116 >> 2];
                   if ($0_1) {
                    $4($26_1, $0_1 << 2)
                   }
                   if ($33_1) {
                    break block55
                   }
                   break block19;
                  }
                  $12($20_1, $0_1, 1054656);
                  wasm2js_trap();
                 }
                 $2_1 = HEAPF32[$0_1 + 32 >> 2];
                 $9_1 = HEAPF32[$6_1 + 252 >> 2];
                 $14_1 = HEAPF32[$0_1 + 44 >> 2];
                 $16_1 = HEAPF32[$6_1 + 240 >> 2];
                 $21_1 = HEAPF32[$0_1 + 40 >> 2];
                 $24_1 = HEAPF32[$6_1 + 244 >> 2];
                 $37_1 = HEAPF32[$0_1 + 36 >> 2];
                 $4_1 = HEAPF32[$6_1 + 248 >> 2];
                 HEAPF32[$0_1 + 44 >> 2] = Math_fround($2_1 * $9_1) + Math_fround(Math_fround(Math_fround($14_1 * $16_1) + Math_fround($21_1 * $24_1)) - Math_fround($37_1 * $4_1));
                 HEAPF32[$0_1 + 40 >> 2] = Math_fround($37_1 * $9_1) + Math_fround(Math_fround($2_1 * $4_1) + Math_fround(Math_fround($21_1 * $16_1) - Math_fround($14_1 * $24_1)));
                 HEAPF32[$0_1 + 36 >> 2] = Math_fround(Math_fround(Math_fround($37_1 * $16_1) + Math_fround($2_1 * $24_1)) + Math_fround($14_1 * $4_1)) - Math_fround($21_1 * $9_1);
                 HEAPF32[$0_1 + 32 >> 2] = Math_fround(Math_fround(Math_fround($2_1 * $16_1) - Math_fround($37_1 * $24_1)) - Math_fround($21_1 * $4_1)) - Math_fround($14_1 * $9_1);
                 $10($6_1);
                 $0_1 = HEAP32[$6_1 + 304 >> 2];
                 if ($0_1) {
                  $4(HEAP32[$6_1 + 308 >> 2], $0_1 << 2)
                 }
                 $4($17_1, 12);
                 $4($23_1, 12);
                }
                $4($22_1, 12);
                $4($11_1, 12);
                $0_1 = HEAP32[$6_1 + 136 >> 2];
                if ($0_1) {
                 $4($25_1, $0_1 << 2)
                }
                $0_1 = HEAP32[$6_1 + 116 >> 2];
                if ($0_1) {
                 $4($26_1, $0_1 << 2)
                }
                if (!$33_1) {
                 break block19
                }
               }
               $4($18_1, $28_1);
              }
              if ($1_1) {
               continue
              }
              break;
             };
             $2_1 = $13($6_1 + 32 | 0);
             if (!($2_1 <= Math_fround(1.0000000474974513e-03))) {
              continue
             }
             break;
            };
            break block17;
           }
           $2_1 = $13($6_1 + 32 | 0);
          }
          if ($35_1) {
           $4($15_1, $35_1 << 2)
          }
          break block13;
         }
         HEAP8[$6_1 + 84 | 0] = 1;
         HEAP32[$6_1 + 76 >> 2] = 981668463;
         HEAP32[$6_1 + 80 >> 2] = 953267991;
         HEAP32[$6_1 + 72 >> 2] = $5_1;
         HEAP32[$6_1 + 48 >> 2] = 1;
         HEAP32[$6_1 + 52 >> 2] = -1;
         HEAP32[$6_1 + 40 >> 2] = 3;
         HEAP32[$6_1 + 44 >> 2] = 3;
         HEAP32[$6_1 + 36 >> 2] = $34_1;
         HEAP32[$6_1 + 32 >> 2] = 3;
         HEAP32[$6_1 + 64 >> 2] = $6_1;
         HEAP32[$6_1 + 68 >> 2] = $27_1;
         $15_1 = HEAP32[$6_1 + 4 >> 2];
         $19_1 = HEAP32[$6_1 + 8 >> 2];
         HEAP32[$6_1 + 312 >> 2] = 0;
         HEAP32[$6_1 + 304 >> 2] = 0;
         HEAP32[$6_1 + 308 >> 2] = 4;
         block96 : {
          block97 : {
           block67 : {
            block56 : {
             if ($19_1 >>> 0 <= $27_1 >>> 0) {
              $19_1 = 4;
              break block56;
             }
             $8_1 = 0;
             $11_1 = 0;
             $12_1 = 1;
             $10_1 = 4;
             $1_1 = 0;
             $0_1 = $27_1;
             block57 : {
              while (1) {
               $20_1 = $11_1;
               $33_1 = $8_1;
               $13_1 = $12_1;
               if (($12_1 - 1 | 0) == ($1_1 | 0)) {
                $9($6_1 + 304 | 0);
                $10_1 = HEAP32[$6_1 + 308 >> 2];
                $1_1 = HEAP32[$6_1 + 304 >> 2];
               }
               HEAP32[$10_1 + $33_1 >> 2] = $0_1;
               HEAP32[$6_1 + 312 >> 2] = $13_1;
               $7_1 = $13_1 - 1 | 0;
               $0_1 = $15_1 + Math_imul($0_1, 112) | 0;
               if (HEAP32[$0_1 >> 2] != 1) {
                break block57
               }
               $8_1 = $33_1 + 4 | 0;
               $11_1 = $20_1 + 20 | 0;
               $12_1 = $13_1 + 1 | 0;
               $0_1 = HEAP32[$0_1 + 4 >> 2];
               if ($19_1 >>> 0 > $0_1 >>> 0) {
                continue
               }
               break;
              };
             }
             $12_1 = $7_1;
             $19_1 = HEAP32[$6_1 + 308 >> 2];
             $0_1 = $13_1 >>> 1 | 0;
             block58 : {
              if (!$0_1) {
               break block58
              }
              $1_1 = ($13_1 << 2) + $19_1 | 0;
              $8_1 = 0;
              if (($0_1 | 0) != 1) {
               $7_1 = $19_1 + $33_1 | 0;
               $10_1 = $0_1 & 2147483646;
               $0_1 = $19_1;
               while (1) {
                $15_1 = HEAP32[$7_1 >> 2];
                HEAP32[$7_1 >> 2] = HEAP32[$0_1 >> 2];
                HEAP32[$0_1 >> 2] = $15_1;
                $15_1 = $1_1 + (($8_1 ^ 1073741822) << 2) | 0;
                $11_1 = HEAP32[$15_1 >> 2];
                $18_1 = $15_1;
                $15_1 = $0_1 + 4 | 0;
                HEAP32[$18_1 >> 2] = HEAP32[$15_1 >> 2];
                HEAP32[$15_1 >> 2] = $11_1;
                $7_1 = $7_1 - 8 | 0;
                $0_1 = $0_1 + 8 | 0;
                $8_1 = $8_1 + 2 | 0;
                if (($10_1 | 0) != ($8_1 | 0)) {
                 continue
                }
                break;
               };
               if (!($13_1 & 2)) {
                break block58
               }
              }
              $0_1 = ($8_1 << 2) + $19_1 | 0;
              $7_1 = HEAP32[$0_1 >> 2];
              $10_1 = $0_1;
              $0_1 = $1_1 + (($8_1 ^ -1) << 2) | 0;
              HEAP32[$10_1 >> 2] = HEAP32[$0_1 >> 2];
              HEAP32[$0_1 >> 2] = $7_1;
             }
             $50_1 = HEAP32[$6_1 + 304 >> 2];
             if ($13_1 >>> 0 < 2) {
              break block56
             }
             $22_1 = $12_1;
             $10($6_1);
             block92 : {
              block76 : {
               $0_1 = HEAP32[$6_1 + 8 >> 2];
               if ($27_1 >>> 0 < $0_1 >>> 0) {
                $0_1 = $6_1 + 92 | 0;
                $14($0_1, (HEAP32[$6_1 + 4 >> 2] + Math_imul($27_1, 112) | 0) + 60 | 0);
                $26($6_1 + 304 | 0, $0_1, $6_1 + 32 | 0);
                $1_1 = HEAP32[$6_1 + 308 >> 2];
                $0_1 = HEAP32[$6_1 + 312 >> 2];
                if ($0_1) {
                 $7_1 = $0_1 & 3;
                 block60 : {
                  block59 : {
                   if ($0_1 >>> 0 < 4) {
                    $8_1 = 0;
                    $9_1 = Math_fround(-0.0);
                    break block59;
                   }
                   $10_1 = $0_1 & -4;
                   $8_1 = 0;
                   $9_1 = Math_fround(-0.0);
                   $0_1 = $1_1;
                   while (1) {
                    $2_1 = HEAPF32[$0_1 >> 2];
                    $3_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                    $2_1 = HEAPF32[$0_1 + 4 >> 2];
                    $3_1 = Math_fround($3_1 + Math_fround($2_1 * $2_1));
                    $2_1 = HEAPF32[$0_1 + 8 >> 2];
                    $3_1 = Math_fround($3_1 + Math_fround($2_1 * $2_1));
                    $2_1 = HEAPF32[$0_1 + 12 >> 2];
                    $9_1 = Math_fround($3_1 + Math_fround($2_1 * $2_1));
                    $0_1 = $0_1 + 16 | 0;
                    $8_1 = $8_1 + 4 | 0;
                    if (($10_1 | 0) != ($8_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   if (!$7_1) {
                    break block60
                   }
                  }
                  $0_1 = $1_1 + ($8_1 << 2) | 0;
                  while (1) {
                   $2_1 = HEAPF32[$0_1 >> 2];
                   $9_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                   $0_1 = $0_1 + 4 | 0;
                   $7_1 = $7_1 - 1 | 0;
                   if ($7_1) {
                    continue
                   }
                   break;
                  };
                 }
                 $3_1 = Math_fround(Math_sqrt($9_1));
                } else {
                 $3_1 = Math_fround(-0.0)
                }
                $0_1 = HEAP32[$6_1 + 304 >> 2];
                if ($0_1) {
                 $4($1_1, $0_1 << 2)
                }
                $0_1 = HEAP32[$6_1 + 92 >> 2];
                if ($0_1) {
                 $4(HEAP32[$6_1 + 96 >> 2], $0_1 << 2)
                }
                $38_1 = Math_imul($13_1, 20);
                if ($13_1 >>> 0 < 107374183) {
                 block61 : {
                  if (!$38_1) {
                   $10_1 = 4;
                   break block61;
                  }
                  $32_1 = $13_1;
                  $10_1 = $82($38_1);
                  if (!$10_1) {
                   break block
                  }
                 }
                 $26_1 = $13_1 - 1 | 0;
                 $35_1 = $13_1 - 2 | 0;
                 $39_1 = 0 - $13_1 | 0;
                 $7_1 = $19_1;
                 $0_1 = $10_1;
                 $8_1 = $13_1;
                 block62 : {
                  while (1) {
                   $1_1 = HEAP32[$7_1 >> 2];
                   $12_1 = HEAP32[$6_1 + 8 >> 2];
                   if ($1_1 >>> 0 >= $12_1 >>> 0) {
                    break block62
                   }
                   $14($6_1 + 304 | 0, (HEAP32[$6_1 + 4 >> 2] + Math_imul($1_1, 112) | 0) + 60 | 0);
                   HEAP32[$0_1 + 16 >> 2] = HEAP32[$6_1 + 320 >> 2];
                   $1_1 = HEAP32[$6_1 + 316 >> 2];
                   HEAP32[$0_1 + 8 >> 2] = HEAP32[$6_1 + 312 >> 2];
                   HEAP32[$0_1 + 12 >> 2] = $1_1;
                   $1_1 = HEAP32[$6_1 + 308 >> 2];
                   HEAP32[$0_1 >> 2] = HEAP32[$6_1 + 304 >> 2];
                   HEAP32[$0_1 + 4 >> 2] = $1_1;
                   $7_1 = $7_1 + 4 | 0;
                   $0_1 = $0_1 + 20 | 0;
                   $8_1 = $8_1 - 1 | 0;
                   if ($8_1) {
                    continue
                   }
                   break;
                  };
                  $46_1 = $22_1 << 2;
                  $15_1 = $82($46_1);
                  if ($15_1) {
                   $12_1 = 0;
                   $0_1 = 1;
                   block63 : {
                    block64 : {
                     while (1) {
                      $1_1 = $0_1;
                      if (($12_1 | 0) == ($13_1 | 0)) {
                       break block63
                      }
                      $11_1 = $12_1 + 1 | 0;
                      if (($12_1 | 0) == ($22_1 | 0)) {
                       break block64
                      }
                      $26($6_1 + 304 | 0, Math_imul($12_1, 20) + $10_1 | 0, Math_imul($11_1, 20) + $10_1 | 0);
                      $18_1 = HEAP32[$6_1 + 308 >> 2];
                      $0_1 = HEAP32[$6_1 + 312 >> 2];
                      if ($0_1) {
                       $7_1 = $0_1 & 3;
                       block66 : {
                        block65 : {
                         if ($0_1 >>> 0 < 4) {
                          $8_1 = 0;
                          $9_1 = Math_fround(-0.0);
                          break block65;
                         }
                         $23_1 = $0_1 & -4;
                         $8_1 = 0;
                         $9_1 = Math_fround(-0.0);
                         $0_1 = $18_1;
                         while (1) {
                          $2_1 = HEAPF32[$0_1 >> 2];
                          $4_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                          $2_1 = HEAPF32[$0_1 + 4 >> 2];
                          $4_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                          $2_1 = HEAPF32[$0_1 + 8 >> 2];
                          $4_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                          $2_1 = HEAPF32[$0_1 + 12 >> 2];
                          $9_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                          $0_1 = $0_1 + 16 | 0;
                          $8_1 = $8_1 + 4 | 0;
                          if (($23_1 | 0) != ($8_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if (!$7_1) {
                          break block66
                         }
                        }
                        $0_1 = $18_1 + ($8_1 << 2) | 0;
                        while (1) {
                         $2_1 = HEAPF32[$0_1 >> 2];
                         $9_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                         $0_1 = $0_1 + 4 | 0;
                         $7_1 = $7_1 - 1 | 0;
                         if ($7_1) {
                          continue
                         }
                         break;
                        };
                       }
                       $2_1 = Math_fround(Math_sqrt($9_1));
                      } else {
                       $2_1 = Math_fround(-0.0)
                      }
                      $0_1 = HEAP32[$6_1 + 304 >> 2];
                      if ($0_1) {
                       $4($18_1, $0_1 << 2)
                      }
                      HEAPF32[$15_1 + ($12_1 << 2) >> 2] = $2_1;
                      $0_1 = $1_1 + 1 | 0;
                      $12_1 = $11_1;
                      if (($11_1 | 0) != ($22_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     $9_1 = Math_fround(-0.0);
                     $0_1 = $15_1;
                     while (1) {
                      $9_1 = Math_fround($9_1 + HEAPF32[$0_1 >> 2]);
                      $0_1 = $0_1 + 4 | 0;
                      $1_1 = $1_1 - 1 | 0;
                      if ($1_1) {
                       continue
                      }
                      break;
                     };
                     if ($9_1 < Math_fround(1.000000013351432e-10)) {
                      $4($15_1, $46_1);
                      $0_1 = $10_1;
                      while (1) {
                       $1_1 = HEAP32[$0_1 >> 2];
                       if ($1_1) {
                        $4(HEAP32[$0_1 + 4 >> 2], $1_1 << 2)
                       }
                       $0_1 = $0_1 + 20 | 0;
                       $13_1 = $13_1 - 1 | 0;
                       if ($13_1) {
                        continue
                       }
                       break;
                      };
                      $4($10_1, Math_imul($32_1, 20));
                      $2_1 = $3_1;
                      break block67;
                     }
                     $25_1 = HEAP32[$10_1 + 8 >> 2];
                     $29_1 = $25_1 << 2;
                     $36_1 = 4;
                     block69 : {
                      block68 : {
                       if (!$25_1) {
                        break block68
                       }
                       $0_1 = HEAP32[$10_1 + 4 >> 2];
                       $36_1 = $82($29_1);
                       if (!$36_1) {
                        break block69
                       }
                       if (!$29_1) {
                        break block68
                       }
                       $112($36_1, $0_1, $29_1);
                      }
                      HEAP32[$6_1 + 360 >> 2] = $25_1;
                      HEAP32[$6_1 + 356 >> 2] = $36_1;
                      HEAP32[$6_1 + 352 >> 2] = $25_1;
                      $48_1 = HEAP32[$10_1 + 16 >> 2];
                      HEAP32[$6_1 + 368 >> 2] = $48_1;
                      $49_1 = HEAP32[$10_1 + 12 >> 2];
                      HEAP32[$6_1 + 364 >> 2] = $49_1;
                      $26($6_1 + 304 | 0, $6_1 + 352 | 0, $6_1 + 32 | 0);
                      $1_1 = HEAP32[$6_1 + 308 >> 2];
                      $0_1 = HEAP32[$6_1 + 312 >> 2];
                      if ($0_1) {
                       $7_1 = $0_1 & 3;
                       block71 : {
                        block70 : {
                         if ($0_1 >>> 0 < 4) {
                          $8_1 = 0;
                          $2_1 = Math_fround(-0.0);
                          break block70;
                         }
                         $12_1 = $0_1 & -4;
                         $8_1 = 0;
                         $2_1 = Math_fround(-0.0);
                         $0_1 = $1_1;
                         while (1) {
                          $4_1 = $2_1;
                          $2_1 = HEAPF32[$0_1 >> 2];
                          $4_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                          $2_1 = HEAPF32[$0_1 + 4 >> 2];
                          $4_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                          $2_1 = HEAPF32[$0_1 + 8 >> 2];
                          $4_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                          $2_1 = HEAPF32[$0_1 + 12 >> 2];
                          $2_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                          $0_1 = $0_1 + 16 | 0;
                          $8_1 = $8_1 + 4 | 0;
                          if (($12_1 | 0) != ($8_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if (!$7_1) {
                          break block71
                         }
                        }
                        $0_1 = $1_1 + ($8_1 << 2) | 0;
                        while (1) {
                         $4_1 = $2_1;
                         $2_1 = HEAPF32[$0_1 >> 2];
                         $2_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                         $0_1 = $0_1 + 4 | 0;
                         $7_1 = $7_1 - 1 | 0;
                         if ($7_1) {
                          continue
                         }
                         break;
                        };
                       }
                       $2_1 = Math_fround(Math_sqrt($2_1));
                      } else {
                       $2_1 = Math_fround(-0.0)
                      }
                      $0_1 = HEAP32[$6_1 + 304 >> 2];
                      if ($0_1) {
                       $4($1_1, $0_1 << 2)
                      }
                      block74 : {
                       block73 : {
                        block72 : {
                         if (!($2_1 < Math_fround(1.000000013351432e-10))) {
                          if (!($2_1 > $9_1)) {
                           break block72
                          }
                          $0_1 = $6_1 + 304 | 0;
                          $26($0_1, $6_1 + 32 | 0, $6_1 + 352 | 0);
                          $19($6_1 + 92 | 0, $0_1);
                          $0_1 = HEAP32[$6_1 + 304 >> 2];
                          if ($0_1) {
                           $4(HEAP32[$6_1 + 308 >> 2], $0_1 << 2)
                          }
                          $0_1 = $6_1 + 304 | 0;
                          $27($0_1, $9_1, $6_1 + 92 | 0);
                          $28($6_1 + 372 | 0, $6_1 + 352 | 0, $0_1);
                          $0_1 = HEAP32[$6_1 + 304 >> 2];
                          if ($0_1) {
                           $4(HEAP32[$6_1 + 308 >> 2], $0_1 << 2)
                          }
                          $0_1 = HEAP32[$6_1 + 92 >> 2];
                          if (!$0_1) {
                           break block73
                          }
                          $4(HEAP32[$6_1 + 96 >> 2], $0_1 << 2);
                          break block73;
                         }
                         if ($25_1) {
                          $4($36_1, $29_1)
                         }
                         $0_1 = $10_1;
                         while (1) {
                          $1_1 = HEAP32[$0_1 >> 2];
                          if ($1_1) {
                           $4(HEAP32[$0_1 + 4 >> 2], $1_1 << 2)
                          }
                          $0_1 = $0_1 + 20 | 0;
                          $13_1 = $13_1 - 1 | 0;
                          if ($13_1) {
                           continue
                          }
                          break;
                         };
                         $4($10_1, Math_imul($32_1, 20));
                         $4($15_1, $46_1);
                         $2_1 = $3_1;
                         break block67;
                        }
                        $0_1 = $82(12);
                        if (!$0_1) {
                         break block74
                        }
                        HEAP32[$0_1 + 8 >> 2] = HEAP32[$34_1 + 8 >> 2];
                        $1_1 = HEAP32[$34_1 + 4 >> 2];
                        HEAP32[$0_1 >> 2] = HEAP32[$34_1 >> 2];
                        HEAP32[$0_1 + 4 >> 2] = $1_1;
                        HEAP32[$6_1 + 388 >> 2] = 1;
                        HEAP32[$6_1 + 380 >> 2] = 3;
                        HEAP32[$6_1 + 384 >> 2] = 3;
                        HEAP32[$6_1 + 376 >> 2] = $0_1;
                        HEAP32[$6_1 + 372 >> 2] = 3;
                       }
                       $51_1 = Math_imul($22_1, 20);
                       $18_1 = $82($51_1);
                       if ($18_1) {
                        $41_1 = $18_1;
                        $0_1 = 0;
                        block75 : {
                         while (1) {
                          $23_1 = $17_1;
                          $17_1 = $17_1 + 1 | 0;
                          if (($23_1 | 0) == ($26_1 | 0)) {
                           break block75
                          }
                          $1_1 = $6_1 + 304 | 0;
                          $7_1 = $0_1 + $10_1 | 0;
                          $26($1_1, $7_1 + 20 | 0, $7_1);
                          $19($6_1 + 92 | 0, $1_1);
                          $1_1 = HEAP32[$6_1 + 304 >> 2];
                          if ($1_1) {
                           $4(HEAP32[$6_1 + 308 >> 2], $1_1 << 2)
                          }
                          $1_1 = $0_1 + $18_1 | 0;
                          HEAP32[$1_1 + 16 >> 2] = HEAP32[$6_1 + 108 >> 2];
                          $7_1 = HEAP32[$6_1 + 104 >> 2];
                          HEAP32[$1_1 + 8 >> 2] = HEAP32[$6_1 + 100 >> 2];
                          HEAP32[$1_1 + 12 >> 2] = $7_1;
                          $7_1 = HEAP32[$6_1 + 96 >> 2];
                          HEAP32[$1_1 >> 2] = HEAP32[$6_1 + 92 >> 2];
                          HEAP32[$1_1 + 4 >> 2] = $7_1;
                          $0_1 = $0_1 + 20 | 0;
                          if (($17_1 | 0) != ($26_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         $2_1 = Math_fround(0.0);
                         if (!$5_1) {
                          break block76
                         }
                         $54_1 = $18_1 - 20 | 0;
                         $42_1 = HEAP32[$6_1 + 380 >> 2];
                         $43_1 = $42_1 << 2;
                         $28_1 = ($15_1 + $33_1 | 0) - 4 | 0;
                         $55_1 = HEAP32[$6_1 + 388 >> 2];
                         $56_1 = HEAP32[$6_1 + 384 >> 2];
                         $57_1 = HEAP32[$6_1 + 376 >> 2];
                         $30_1 = Math_imul($22_1, 20) + $10_1 | 0;
                         $47_1 = $30_1 + 4 | 0;
                         $58_1 = $10_1 + 8 | 0;
                         block91 : {
                          block88 : {
                           while (1) {
                            $0_1 = 4;
                            block77 : {
                             if (!$42_1) {
                              break block77
                             }
                             $0_1 = $82($43_1);
                             if (!$0_1) {
                              break block
                             }
                             if (!$43_1) {
                              break block77
                             }
                             $112($0_1, $57_1, $43_1);
                            }
                            $1_1 = HEAP32[$30_1 >> 2];
                            if ($1_1) {
                             $4(HEAP32[$47_1 >> 2], $1_1 << 2)
                            }
                            $44_1 = $44_1 + 1 | 0;
                            HEAP32[$30_1 + 16 >> 2] = $55_1;
                            HEAP32[$30_1 + 12 >> 2] = $56_1;
                            HEAP32[$30_1 + 8 >> 2] = $42_1;
                            HEAP32[$30_1 >> 2] = $42_1;
                            HEAP32[$47_1 >> 2] = $0_1;
                            $8_1 = $28_1;
                            $11_1 = $35_1;
                            $7_1 = $20_1;
                            while (1) {
                             $1_1 = $7_1 + $10_1 | 0;
                             $0_1 = $1_1 - 20 | 0;
                             $29($6_1 + 304 | 0, $1_1, $0_1, HEAPF32[$8_1 >> 2], $11_1 >>> 0 <= $23_1 >>> 0 ? $7_1 + $54_1 | 0 : 0);
                             $12_1 = HEAP32[$0_1 >> 2];
                             if ($12_1) {
                              $4(HEAP32[$1_1 - 16 >> 2], $12_1 << 2)
                             }
                             HEAP32[$0_1 + 16 >> 2] = HEAP32[$6_1 + 320 >> 2];
                             $1_1 = HEAP32[$6_1 + 316 >> 2];
                             HEAP32[$0_1 + 8 >> 2] = HEAP32[$6_1 + 312 >> 2];
                             HEAP32[$0_1 + 12 >> 2] = $1_1;
                             $1_1 = HEAP32[$6_1 + 308 >> 2];
                             HEAP32[$0_1 >> 2] = HEAP32[$6_1 + 304 >> 2];
                             HEAP32[$0_1 + 4 >> 2] = $1_1;
                             $8_1 = $8_1 - 4 | 0;
                             $7_1 = $7_1 - 20 | 0;
                             $11_1 = $11_1 - 1 | 0;
                             if (($11_1 | 0) != -1) {
                              continue
                             }
                             break;
                            };
                            block78 : {
                             if (!$25_1) {
                              $0_1 = 4;
                              break block78;
                             }
                             $0_1 = $82($29_1);
                             if (!$0_1) {
                              break block
                             }
                             if (!$29_1) {
                              break block78
                             }
                             $112($0_1, $36_1, $29_1);
                            }
                            $1_1 = HEAP32[$10_1 >> 2];
                            if ($1_1) {
                             $4(HEAP32[$10_1 + 4 >> 2], $1_1 << 2)
                            }
                            HEAP32[$10_1 + 16 >> 2] = $48_1;
                            HEAP32[$10_1 + 12 >> 2] = $49_1;
                            HEAP32[$10_1 >> 2] = $25_1;
                            HEAP32[$58_1 >> 2] = $25_1;
                            HEAP32[$10_1 + 4 >> 2] = $0_1;
                            $0_1 = 0;
                            $11_1 = $15_1;
                            $8_1 = 0;
                            block80 : {
                             block79 : {
                              while (1) {
                               if (($0_1 | 0) == ($13_1 | 0)) {
                                $12($0_1, $13_1, 1054784);
                                wasm2js_trap();
                               }
                               if (($0_1 | 0) == ($26_1 | 0)) {
                                break block79
                               }
                               $7_1 = $8_1 + $10_1 | 0;
                               $1_1 = $7_1 + 20 | 0;
                               $29($6_1 + 304 | 0, $7_1, $1_1, HEAPF32[$11_1 >> 2], $0_1 >>> 0 <= $23_1 >>> 0 ? $8_1 + $18_1 | 0 : 0);
                               $12_1 = HEAP32[$1_1 >> 2];
                               if ($12_1) {
                                $4(HEAP32[$7_1 + 24 >> 2], $12_1 << 2)
                               }
                               HEAP32[$1_1 + 16 >> 2] = HEAP32[$6_1 + 320 >> 2];
                               $7_1 = HEAP32[$6_1 + 316 >> 2];
                               HEAP32[$1_1 + 8 >> 2] = HEAP32[$6_1 + 312 >> 2];
                               HEAP32[$1_1 + 12 >> 2] = $7_1;
                               $7_1 = HEAP32[$6_1 + 308 >> 2];
                               HEAP32[$1_1 >> 2] = HEAP32[$6_1 + 304 >> 2];
                               HEAP32[$1_1 + 4 >> 2] = $7_1;
                               $11_1 = $11_1 + 4 | 0;
                               $8_1 = $8_1 + 20 | 0;
                               $0_1 = $0_1 + 1 | 0;
                               if (($26_1 | 0) != ($0_1 | 0)) {
                                continue
                               }
                               break;
                              };
                              $12_1 = 0;
                              break block80;
                             }
                             $12($0_1, $22_1, 1054800);
                             wasm2js_trap();
                            }
                            block87 : {
                             block84 : {
                              while (1) {
                               $31_1 = Math_imul($12_1, 20);
                               $0_1 = $31_1 + $10_1 | 0;
                               $26($6_1 + 304 | 0, $0_1 + 20 | 0, $0_1);
                               $1_1 = HEAP32[$6_1 + 308 >> 2];
                               block86 : {
                                block83 : {
                                 $11_1 = HEAP32[$6_1 + 312 >> 2];
                                 if ($11_1) {
                                  $7_1 = $11_1 & 3;
                                  block82 : {
                                   block81 : {
                                    if ($11_1 >>> 0 < 4) {
                                     $8_1 = 0;
                                     $9_1 = Math_fround(-0.0);
                                     break block81;
                                    }
                                    $45_1 = $11_1 & -4;
                                    $8_1 = 0;
                                    $9_1 = Math_fround(-0.0);
                                    $0_1 = $1_1;
                                    while (1) {
                                     $4_1 = HEAPF32[$0_1 >> 2];
                                     $9_1 = Math_fround($9_1 + Math_fround($4_1 * $4_1));
                                     $4_1 = HEAPF32[$0_1 + 4 >> 2];
                                     $9_1 = Math_fround($9_1 + Math_fround($4_1 * $4_1));
                                     $4_1 = HEAPF32[$0_1 + 8 >> 2];
                                     $9_1 = Math_fround($9_1 + Math_fround($4_1 * $4_1));
                                     $4_1 = HEAPF32[$0_1 + 12 >> 2];
                                     $9_1 = Math_fround($9_1 + Math_fround($4_1 * $4_1));
                                     $0_1 = $0_1 + 16 | 0;
                                     $8_1 = $8_1 + 4 | 0;
                                     if (($45_1 | 0) != ($8_1 | 0)) {
                                      continue
                                     }
                                     break;
                                    };
                                    if (!$7_1) {
                                     break block82
                                    }
                                   }
                                   $0_1 = $1_1 + ($8_1 << 2) | 0;
                                   while (1) {
                                    $4_1 = HEAPF32[$0_1 >> 2];
                                    $9_1 = Math_fround($9_1 + Math_fround($4_1 * $4_1));
                                    $0_1 = $0_1 + 4 | 0;
                                    $7_1 = $7_1 - 1 | 0;
                                    if ($7_1) {
                                     continue
                                    }
                                    break;
                                   };
                                  }
                                  $4_1 = Math_fround(Math_sqrt($9_1));
                                  if ($4_1 > Math_fround(1.000000013351432e-10)) {
                                   break block83
                                  }
                                 }
                                 if ($12_1 >>> 0 > $23_1 >>> 0) {
                                  break block84
                                 }
                                 $7_1 = 4;
                                 $0_1 = $18_1 + $31_1 | 0;
                                 $8_1 = HEAP32[$0_1 + 8 >> 2];
                                 block85 : {
                                  if (!$8_1) {
                                   break block85
                                  }
                                  $45_1 = HEAP32[$0_1 + 4 >> 2];
                                  $11_1 = $8_1 << 2;
                                  $7_1 = $82($11_1);
                                  if (!$7_1) {
                                   break block
                                  }
                                  if (!$11_1) {
                                   break block85
                                  }
                                  $112($7_1, $45_1, $11_1);
                                 }
                                 $11_1 = HEAP32[$0_1 + 16 >> 2];
                                 $0_1 = HEAP32[$0_1 + 12 >> 2];
                                 break block86;
                                }
                                $0_1 = HEAP32[$6_1 + 316 >> 2];
                                $7_1 = $82(12);
                                if (!$7_1) {
                                 break block
                                }
                                HEAP32[$7_1 >> 2] = 0;
                                HEAP32[$7_1 + 4 >> 2] = 0;
                                $8_1 = $7_1 + 8 | 0;
                                HEAP32[$8_1 >> 2] = 0;
                                if (!$0_1) {
                                 break block25
                                }
                                HEAPF32[$7_1 >> 2] = HEAPF32[$1_1 >> 2] / $4_1;
                                if (($0_1 | 0) == 1) {
                                 break block25
                                }
                                if (($11_1 | 0) == 1) {
                                 break block27
                                }
                                HEAPF32[$7_1 + 4 >> 2] = HEAPF32[$1_1 + 4 >> 2] / $4_1;
                                if ($0_1 >>> 0 <= 2) {
                                 break block25
                                }
                                if ($11_1 >>> 0 <= 2) {
                                 break block28
                                }
                                HEAPF32[$8_1 >> 2] = HEAPF32[$1_1 + 8 >> 2] / $4_1;
                                $11_1 = 1;
                                $8_1 = 3;
                                $0_1 = 3;
                               }
                               if (($12_1 | 0) != ($22_1 | 0)) {
                                $31_1 = $18_1 + $31_1 | 0;
                                $45_1 = HEAP32[$31_1 >> 2];
                                if ($45_1) {
                                 $4(HEAP32[$31_1 + 4 >> 2], $45_1 << 2)
                                }
                                HEAP32[$31_1 + 16 >> 2] = $11_1;
                                HEAP32[$31_1 + 12 >> 2] = $0_1;
                                HEAP32[$31_1 + 8 >> 2] = $8_1;
                                HEAP32[$31_1 >> 2] = $8_1;
                                HEAP32[$31_1 + 4 >> 2] = $7_1;
                                $0_1 = HEAP32[$6_1 + 304 >> 2];
                                if ($0_1) {
                                 $4($1_1, $0_1 << 2)
                                }
                                $12_1 = $12_1 + 1 | 0;
                                if (($22_1 | 0) == ($12_1 | 0)) {
                                 break block87
                                }
                                continue;
                               }
                               break;
                              };
                              $12($22_1, $22_1, 1054768);
                              wasm2js_trap();
                             }
                             $12($12_1, $22_1, 1054752);
                             wasm2js_trap();
                            }
                            $0_1 = $6_1 + 372 | 0;
                            $26($6_1 + 92 | 0, $30_1, $0_1);
                            $26($6_1 + 304 | 0, $30_1, $0_1);
                            $0_1 = HEAP32[$6_1 + 104 >> 2];
                            HEAP32[$6_1 + 284 >> 2] = $0_1;
                            $1_1 = HEAP32[$6_1 + 316 >> 2];
                            HEAP32[$6_1 + 332 >> 2] = $1_1;
                            if (($0_1 | 0) == ($1_1 | 0)) {
                             $1_1 = HEAP32[$6_1 + 96 >> 2];
                             $12_1 = HEAP32[$6_1 + 308 >> 2];
                             $0_1 = HEAP32[$6_1 + 100 >> 2];
                             $7_1 = HEAP32[$6_1 + 312 >> 2];
                             HEAP32[$6_1 + 332 >> 2] = $7_1;
                             HEAP32[$6_1 + 284 >> 2] = $0_1;
                             if (($0_1 | 0) != ($7_1 | 0)) {
                              break block88
                             }
                             block89 : {
                              if (!$0_1) {
                               $9_1 = Math_fround(-0.0);
                               break block89;
                              }
                              $8_1 = $0_1 & 3;
                              block90 : {
                               if ($0_1 >>> 0 < 4) {
                                $11_1 = 0;
                                $9_1 = Math_fround(-0.0);
                                break block90;
                               }
                               $31_1 = $0_1 & -4;
                               $11_1 = 0;
                               $9_1 = Math_fround(-0.0);
                               $0_1 = $1_1;
                               $7_1 = $12_1;
                               while (1) {
                                $9_1 = Math_fround(Math_fround(Math_fround(Math_fround($9_1 + Math_fround(HEAPF32[$0_1 >> 2] * HEAPF32[$7_1 >> 2])) + Math_fround(HEAPF32[$0_1 + 4 >> 2] * HEAPF32[$7_1 + 4 >> 2])) + Math_fround(HEAPF32[$0_1 + 8 >> 2] * HEAPF32[$7_1 + 8 >> 2])) + Math_fround(HEAPF32[$0_1 + 12 >> 2] * HEAPF32[$7_1 + 12 >> 2]));
                                $0_1 = $0_1 + 16 | 0;
                                $7_1 = $7_1 + 16 | 0;
                                $11_1 = $11_1 + 4 | 0;
                                if (($31_1 | 0) != ($11_1 | 0)) {
                                 continue
                                }
                                break;
                               };
                               if (!$8_1) {
                                break block89
                               }
                              }
                              $7_1 = $11_1 << 2;
                              $0_1 = $7_1 + $1_1 | 0;
                              $7_1 = $7_1 + $12_1 | 0;
                              while (1) {
                               $9_1 = Math_fround($9_1 + Math_fround(HEAPF32[$0_1 >> 2] * HEAPF32[$7_1 >> 2]));
                               $0_1 = $0_1 + 4 | 0;
                               $7_1 = $7_1 + 4 | 0;
                               $8_1 = $8_1 - 1 | 0;
                               if ($8_1) {
                                continue
                               }
                               break;
                              };
                             }
                             $0_1 = HEAP32[$6_1 + 304 >> 2];
                             if ($0_1) {
                              $4($12_1, $0_1 << 2)
                             }
                             $0_1 = HEAP32[$6_1 + 92 >> 2];
                             if ($0_1) {
                              $4($1_1, $0_1 << 2)
                             }
                             if ($9_1 <= Math_fround(1.0000001111620804e-06)) {
                              break block91
                             }
                             if ($52_1) {
                              $11_1 = 0;
                              if (!($14_1 > Math_fround(1.0000000490448792e-20))) {
                               break block92
                              }
                              if (Math_fround(Math_fround($14_1 - $9_1) / Math_fround($14_1 + Math_fround(1.0000000490448792e-20))) < Math_fround(9.999999747378752e-05)) {
                               break block92
                              }
                              $52_1 = 1;
                              $14_1 = $9_1;
                              if ($5_1 >>> 0 <= $44_1 >>> 0) {
                               break block92
                              }
                              continue;
                             }
                             $52_1 = 1;
                             $14_1 = $9_1;
                             if ($5_1 >>> 0 <= $44_1 >>> 0) {
                              break block76
                             }
                             continue;
                            }
                            break;
                           };
                           $30($6_1 + 284 | 0, $6_1 + 332 | 0, 1055008);
                           wasm2js_trap();
                          }
                          $30($6_1 + 284 | 0, $6_1 + 332 | 0, 1055584);
                          wasm2js_trap();
                         }
                         $2_1 = Math_fround(Math_sqrt($9_1));
                         $11_1 = 1;
                         break block92;
                        }
                        $12($17_1, $13_1, 1054480);
                        wasm2js_trap();
                       }
                       break block;
                      }
                      break block;
                     }
                     break block;
                    }
                    $12($11_1, $13_1, 1054512);
                    wasm2js_trap();
                   }
                   $12($13_1, $13_1, 1054496);
                   wasm2js_trap();
                  }
                  break block;
                 }
                 $12($1_1, $12_1, 1054912);
                 wasm2js_trap();
                }
                $2(0);
                wasm2js_trap();
               }
               break block24;
              }
              $11_1 = 0;
             }
             $0_1 = $10_1 + 20 | 0;
             $31($6_1 + 284 | 0, $6_1);
             $7_1 = $19_1;
             $8_1 = $26_1;
             while (1) {
              $1_1 = HEAP32[$7_1 >> 2];
              $7_1 = $7_1 + 4 | 0;
              $32($6_1, $1_1, HEAP32[$7_1 >> 2], $0_1);
              $0_1 = $0_1 + 20 | 0;
              $8_1 = $8_1 - 1 | 0;
              if ($8_1) {
               continue
              }
              break;
             };
             block93 : {
              if ($11_1) {
               break block93
              }
              $0_1 = HEAP32[$6_1 + 8 >> 2];
              if ($27_1 >>> 0 >= $0_1 >>> 0) {
               break block24
              }
              $0_1 = $6_1 + 92 | 0;
              $14($0_1, (HEAP32[$6_1 + 4 >> 2] + Math_imul($27_1, 112) | 0) + 60 | 0);
              $26($6_1 + 304 | 0, $0_1, $6_1 + 32 | 0);
              $1_1 = HEAP32[$6_1 + 308 >> 2];
              $0_1 = HEAP32[$6_1 + 312 >> 2];
              if ($0_1) {
               $7_1 = $0_1 & 3;
               block95 : {
                block94 : {
                 if ($0_1 >>> 0 < 4) {
                  $8_1 = 0;
                  $9_1 = Math_fround(-0.0);
                  break block94;
                 }
                 $5_1 = $0_1 & -4;
                 $8_1 = 0;
                 $9_1 = Math_fround(-0.0);
                 $0_1 = $1_1;
                 while (1) {
                  $2_1 = HEAPF32[$0_1 >> 2];
                  $4_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                  $2_1 = HEAPF32[$0_1 + 4 >> 2];
                  $4_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                  $2_1 = HEAPF32[$0_1 + 8 >> 2];
                  $4_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                  $2_1 = HEAPF32[$0_1 + 12 >> 2];
                  $9_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                  $0_1 = $0_1 + 16 | 0;
                  $8_1 = $8_1 + 4 | 0;
                  if (($5_1 | 0) != ($8_1 | 0)) {
                   continue
                  }
                  break;
                 };
                 if (!$7_1) {
                  break block95
                 }
                }
                $0_1 = $1_1 + ($8_1 << 2) | 0;
                while (1) {
                 $2_1 = HEAPF32[$0_1 >> 2];
                 $9_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                 $0_1 = $0_1 + 4 | 0;
                 $7_1 = $7_1 - 1 | 0;
                 if ($7_1) {
                  continue
                 }
                 break;
                };
               }
               $2_1 = Math_fround(Math_sqrt($9_1));
              } else {
               $2_1 = Math_fround(-0.0)
              }
              $0_1 = HEAP32[$6_1 + 304 >> 2];
              if ($0_1) {
               $4($1_1, $0_1 << 2)
              }
              $0_1 = HEAP32[$6_1 + 92 >> 2];
              if (!$0_1) {
               break block93
              }
              $4(HEAP32[$6_1 + 96 >> 2], $0_1 << 2);
             }
             if (!($2_1 > $3_1)) {
              $0_1 = HEAP32[$6_1 + 284 >> 2];
              if ($0_1) {
               $4(HEAP32[$6_1 + 288 >> 2], $0_1 << 2)
              }
              $0_1 = $18_1;
              while (1) {
               $1_1 = HEAP32[$0_1 >> 2];
               if ($1_1) {
                $4(HEAP32[$0_1 + 4 >> 2], $1_1 << 2)
               }
               $0_1 = $0_1 + 20 | 0;
               $17_1 = $17_1 - 1 | 0;
               if ($17_1) {
                continue
               }
               break;
              };
              $4($18_1, $51_1);
              $0_1 = HEAP32[$6_1 + 372 >> 2];
              if ($0_1) {
               $4(HEAP32[$6_1 + 376 >> 2], $0_1 << 2)
              }
              if ($25_1) {
               $4($36_1, $29_1)
              }
              $0_1 = $10_1;
              while (1) {
               $1_1 = HEAP32[$0_1 >> 2];
               if ($1_1) {
                $4(HEAP32[$0_1 + 4 >> 2], $1_1 << 2)
               }
               $0_1 = $0_1 + 20 | 0;
               $13_1 = $13_1 - 1 | 0;
               if ($13_1) {
                continue
               }
               break;
              };
              $4($10_1, Math_imul($32_1, 20));
              $4($15_1, $46_1);
              if (!$50_1) {
               break block96
              }
              break block97;
             }
             $31_1 = HEAP32[$6_1 + 288 >> 2];
             $44_1 = HEAP32[$6_1 + 292 >> 2];
             $33($6_1, $31_1, $44_1);
             $5_1 = $82($38_1);
             if ($5_1) {
              $11_1 = $20_1 + 20 | 0;
              $8_1 = 0;
              $0_1 = $10_1;
              while (1) {
               if (($8_1 | 0) != ($11_1 | 0)) {
                $7_1 = HEAP32[$0_1 + 8 >> 2];
                block98 : {
                 if (!$7_1) {
                  $1_1 = 4;
                  break block98;
                 }
                 $28_1 = HEAP32[$0_1 + 4 >> 2];
                 $12_1 = $7_1 << 2;
                 $1_1 = $82($12_1);
                 if (!$1_1) {
                  break block
                 }
                 if (!$12_1) {
                  break block98
                 }
                 $112($1_1, $28_1, $12_1);
                }
                $28_1 = HEAP32[$0_1 + 16 >> 2];
                $30_1 = HEAP32[$0_1 + 12 >> 2];
                $12_1 = $5_1 + $8_1 | 0;
                HEAP32[$12_1 >> 2] = $7_1;
                $38_1 = $12_1 + 12 | 0;
                HEAP32[$38_1 >> 2] = $30_1;
                HEAP32[$38_1 + 4 >> 2] = $28_1;
                HEAP32[$12_1 + 8 >> 2] = $7_1;
                HEAP32[$12_1 + 4 >> 2] = $1_1;
                $8_1 = $8_1 + 20 | 0;
                $0_1 = $0_1 + 20 | 0;
                $39_1 = $39_1 + 1 | 0;
                if ($39_1) {
                 continue
                }
               }
               break;
              };
              HEAP32[$6_1 + 340 >> 2] = $13_1;
              HEAP32[$6_1 + 332 >> 2] = $13_1;
              $28_1 = HEAP32[$6_1 + 380 >> 2];
              $30_1 = $28_1 << 2;
              HEAP32[$6_1 + 336 >> 2] = $5_1;
              $38_1 = HEAP32[$6_1 + 388 >> 2];
              $42_1 = HEAP32[$6_1 + 384 >> 2];
              $43_1 = HEAP32[$6_1 + 376 >> 2];
              block99 : {
               if (!$28_1) {
                $0_1 = 4;
                break block99;
               }
               $0_1 = $82($30_1);
               if (!$0_1) {
                break block
               }
               if (!$30_1) {
                break block99
               }
               $112($0_1, $43_1, $30_1);
              }
              $1_1 = $5_1 + Math_imul($22_1, 20) | 0;
              $7_1 = HEAP32[$1_1 >> 2];
              if ($7_1) {
               $4(HEAP32[$1_1 + 4 >> 2], $7_1 << 2)
              }
              HEAP32[$1_1 + 16 >> 2] = $38_1;
              HEAP32[$1_1 + 12 >> 2] = $42_1;
              HEAP32[$1_1 + 8 >> 2] = $28_1;
              HEAP32[$1_1 >> 2] = $28_1;
              HEAP32[$1_1 + 4 >> 2] = $0_1;
              $39_1 = $18_1 - 20 | 0;
              $33_1 = $15_1 + $33_1 | 0;
              $11_1 = $33_1 - 4 | 0;
              $12_1 = $35_1;
              $8_1 = $20_1;
              while (1) {
               $7_1 = $5_1 + $8_1 | 0;
               $0_1 = $7_1 - 20 | 0;
               $29($6_1 + 304 | 0, $7_1, $0_1, HEAPF32[$11_1 >> 2], $12_1 >>> 0 <= $23_1 >>> 0 ? $8_1 + $39_1 | 0 : 0);
               $47_1 = HEAP32[$0_1 >> 2];
               if ($47_1) {
                $4(HEAP32[$7_1 - 16 >> 2], $47_1 << 2)
               }
               HEAP32[$0_1 + 16 >> 2] = HEAP32[$6_1 + 320 >> 2];
               $7_1 = HEAP32[$6_1 + 316 >> 2];
               HEAP32[$0_1 + 8 >> 2] = HEAP32[$6_1 + 312 >> 2];
               HEAP32[$0_1 + 12 >> 2] = $7_1;
               $7_1 = HEAP32[$6_1 + 308 >> 2];
               HEAP32[$0_1 >> 2] = HEAP32[$6_1 + 304 >> 2];
               HEAP32[$0_1 + 4 >> 2] = $7_1;
               $11_1 = $11_1 - 4 | 0;
               $8_1 = $8_1 - 20 | 0;
               $12_1 = $12_1 - 1 | 0;
               if (($12_1 | 0) != -1) {
                continue
               }
               break;
              };
              block100 : {
               if (!$25_1) {
                $0_1 = 4;
                break block100;
               }
               $0_1 = $82($29_1);
               if (!$0_1) {
                break block
               }
               if (!$29_1) {
                break block100
               }
               $112($0_1, $36_1, $29_1);
              }
              $7_1 = HEAP32[$5_1 >> 2];
              if ($7_1) {
               $4(HEAP32[$5_1 + 4 >> 2], $7_1 << 2)
              }
              HEAP32[$5_1 + 16 >> 2] = $48_1;
              HEAP32[$5_1 + 12 >> 2] = $49_1;
              HEAP32[$5_1 + 8 >> 2] = $25_1;
              HEAP32[$5_1 >> 2] = $25_1;
              HEAP32[$5_1 + 4 >> 2] = $0_1;
              $12_1 = $15_1;
              $0_1 = 0;
              $11_1 = 0;
              block102 : {
               block101 : {
                while (1) {
                 if (($0_1 | 0) == ($13_1 | 0)) {
                  break block101
                 }
                 if (($0_1 | 0) == ($26_1 | 0)) {
                  break block102
                 }
                 $8_1 = $5_1 + $11_1 | 0;
                 $7_1 = $8_1 + 20 | 0;
                 $29($6_1 + 304 | 0, $8_1, $7_1, HEAPF32[$12_1 >> 2], $0_1 >>> 0 <= $23_1 >>> 0 ? $11_1 + $18_1 | 0 : 0);
                 $39_1 = HEAP32[$7_1 >> 2];
                 if ($39_1) {
                  $4(HEAP32[$8_1 + 24 >> 2], $39_1 << 2)
                 }
                 HEAP32[$7_1 + 16 >> 2] = HEAP32[$6_1 + 320 >> 2];
                 $8_1 = HEAP32[$6_1 + 316 >> 2];
                 HEAP32[$7_1 + 8 >> 2] = HEAP32[$6_1 + 312 >> 2];
                 HEAP32[$7_1 + 12 >> 2] = $8_1;
                 $8_1 = HEAP32[$6_1 + 308 >> 2];
                 HEAP32[$7_1 >> 2] = HEAP32[$6_1 + 304 >> 2];
                 HEAP32[$7_1 + 4 >> 2] = $8_1;
                 $12_1 = $12_1 + 4 | 0;
                 $11_1 = $11_1 + 20 | 0;
                 $0_1 = $0_1 + 1 | 0;
                 if (($26_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break;
                };
                block104 : {
                 if (!$28_1) {
                  $0_1 = 4;
                  break block104;
                 }
                 $0_1 = $82($30_1);
                 if (!$0_1) {
                  break block
                 }
                 if (!$30_1) {
                  break block104
                 }
                 $112($0_1, $43_1, $30_1);
                }
                $7_1 = HEAP32[$1_1 >> 2];
                if ($7_1) {
                 $4(HEAP32[$1_1 + 4 >> 2], $7_1 << 2)
                }
                HEAP32[$1_1 + 16 >> 2] = $38_1;
                HEAP32[$1_1 + 12 >> 2] = $42_1;
                HEAP32[$1_1 + 8 >> 2] = $28_1;
                HEAP32[$1_1 >> 2] = $28_1;
                HEAP32[$1_1 + 4 >> 2] = $0_1;
                $7_1 = $18_1 - 20 | 0;
                $8_1 = $33_1 - 4 | 0;
                while (1) {
                 $1_1 = $5_1 + $20_1 | 0;
                 $0_1 = $1_1 - 20 | 0;
                 $29($6_1 + 304 | 0, $1_1, $0_1, HEAPF32[$8_1 >> 2], $23_1 >>> 0 >= $35_1 >>> 0 ? $7_1 + $20_1 | 0 : 0);
                 $12_1 = HEAP32[$0_1 >> 2];
                 if ($12_1) {
                  $4(HEAP32[$1_1 - 16 >> 2], $12_1 << 2)
                 }
                 HEAP32[$0_1 + 16 >> 2] = HEAP32[$6_1 + 320 >> 2];
                 $1_1 = HEAP32[$6_1 + 316 >> 2];
                 HEAP32[$0_1 + 8 >> 2] = HEAP32[$6_1 + 312 >> 2];
                 HEAP32[$0_1 + 12 >> 2] = $1_1;
                 $1_1 = HEAP32[$6_1 + 308 >> 2];
                 HEAP32[$0_1 >> 2] = HEAP32[$6_1 + 304 >> 2];
                 HEAP32[$0_1 + 4 >> 2] = $1_1;
                 $8_1 = $8_1 - 4 | 0;
                 $20_1 = $20_1 - 20 | 0;
                 $35_1 = $35_1 - 1 | 0;
                 if (($35_1 | 0) != -1) {
                  continue
                 }
                 break;
                };
                block105 : {
                 if (!$25_1) {
                  $0_1 = 4;
                  break block105;
                 }
                 $0_1 = $82($29_1);
                 if (!$0_1) {
                  break block
                 }
                 if (!$29_1) {
                  break block105
                 }
                 $112($0_1, $36_1, $29_1);
                }
                $1_1 = HEAP32[$5_1 >> 2];
                if ($1_1) {
                 $4(HEAP32[$5_1 + 4 >> 2], $1_1 << 2)
                }
                HEAP32[$5_1 + 16 >> 2] = $48_1;
                HEAP32[$5_1 + 12 >> 2] = $49_1;
                HEAP32[$5_1 + 8 >> 2] = $25_1;
                HEAP32[$5_1 >> 2] = $25_1;
                HEAP32[$5_1 + 4 >> 2] = $0_1;
                $12_1 = $15_1;
                $0_1 = 0;
                $11_1 = 0;
                while (1) {
                 if (($0_1 | 0) == ($13_1 | 0)) {
                  break block101
                 }
                 if (($0_1 | 0) == ($26_1 | 0)) {
                  break block102
                 }
                 $7_1 = $5_1 + $11_1 | 0;
                 $1_1 = $7_1 + 20 | 0;
                 $29($6_1 + 304 | 0, $7_1, $1_1, HEAPF32[$12_1 >> 2], $0_1 >>> 0 <= $23_1 >>> 0 ? $11_1 + $18_1 | 0 : 0);
                 $8_1 = HEAP32[$1_1 >> 2];
                 if ($8_1) {
                  $4(HEAP32[$7_1 + 24 >> 2], $8_1 << 2)
                 }
                 HEAP32[$1_1 + 16 >> 2] = HEAP32[$6_1 + 320 >> 2];
                 $7_1 = HEAP32[$6_1 + 316 >> 2];
                 HEAP32[$1_1 + 8 >> 2] = HEAP32[$6_1 + 312 >> 2];
                 HEAP32[$1_1 + 12 >> 2] = $7_1;
                 $7_1 = HEAP32[$6_1 + 308 >> 2];
                 HEAP32[$1_1 >> 2] = HEAP32[$6_1 + 304 >> 2];
                 HEAP32[$1_1 + 4 >> 2] = $7_1;
                 $12_1 = $12_1 + 4 | 0;
                 $11_1 = $11_1 + 20 | 0;
                 $0_1 = $0_1 + 1 | 0;
                 if (($26_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break;
                };
                $0_1 = $5_1 + 20 | 0;
                $7_1 = $19_1;
                while (1) {
                 $1_1 = HEAP32[$7_1 >> 2];
                 $7_1 = $7_1 + 4 | 0;
                 $32($6_1, $1_1, HEAP32[$7_1 >> 2], $0_1);
                 $0_1 = $0_1 + 20 | 0;
                 $26_1 = $26_1 - 1 | 0;
                 if ($26_1) {
                  continue
                 }
                 break;
                };
                $0_1 = HEAP32[$6_1 + 8 >> 2];
                if ($27_1 >>> 0 < $0_1 >>> 0) {
                 $0_1 = $6_1 + 92 | 0;
                 $14($0_1, (HEAP32[$6_1 + 4 >> 2] + Math_imul($27_1, 112) | 0) + 60 | 0);
                 $26($6_1 + 304 | 0, $0_1, $6_1 + 32 | 0);
                 $1_1 = HEAP32[$6_1 + 308 >> 2];
                 $0_1 = HEAP32[$6_1 + 312 >> 2];
                 if ($0_1) {
                  $7_1 = $0_1 & 3;
                  block107 : {
                   block106 : {
                    if ($0_1 >>> 0 < 4) {
                     $8_1 = 0;
                     $9_1 = Math_fround(-0.0);
                     break block106;
                    }
                    $5_1 = $0_1 & -4;
                    $8_1 = 0;
                    $9_1 = Math_fround(-0.0);
                    $0_1 = $1_1;
                    while (1) {
                     $2_1 = HEAPF32[$0_1 >> 2];
                     $4_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                     $2_1 = HEAPF32[$0_1 + 4 >> 2];
                     $4_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                     $2_1 = HEAPF32[$0_1 + 8 >> 2];
                     $4_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                     $2_1 = HEAPF32[$0_1 + 12 >> 2];
                     $9_1 = Math_fround($4_1 + Math_fround($2_1 * $2_1));
                     $0_1 = $0_1 + 16 | 0;
                     $8_1 = $8_1 + 4 | 0;
                     if (($5_1 | 0) != ($8_1 | 0)) {
                      continue
                     }
                     break;
                    };
                    if (!$7_1) {
                     break block107
                    }
                   }
                   $0_1 = $1_1 + ($8_1 << 2) | 0;
                   while (1) {
                    $2_1 = HEAPF32[$0_1 >> 2];
                    $9_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                    $0_1 = $0_1 + 4 | 0;
                    $7_1 = $7_1 - 1 | 0;
                    if ($7_1) {
                     continue
                    }
                    break;
                   };
                  }
                  $2_1 = Math_fround(Math_sqrt($9_1));
                 } else {
                  $2_1 = Math_fround(-0.0)
                 }
                 $0_1 = HEAP32[$6_1 + 304 >> 2];
                 if ($0_1) {
                  $4($1_1, $0_1 << 2)
                 }
                 $0_1 = HEAP32[$6_1 + 92 >> 2];
                 if ($0_1) {
                  $4(HEAP32[$6_1 + 96 >> 2], $0_1 << 2)
                 }
                 if (!($2_1 < $3_1)) {
                  $33($6_1, $31_1, $44_1);
                  $10($6_1);
                  $2_1 = $3_1;
                 }
                 $34($6_1 + 332 | 0);
                 $0_1 = HEAP32[$6_1 + 284 >> 2];
                 if ($0_1) {
                  $4($31_1, $0_1 << 2)
                 }
                 while (1) {
                  $0_1 = HEAP32[$18_1 >> 2];
                  if ($0_1) {
                   $4(HEAP32[$18_1 + 4 >> 2], $0_1 << 2)
                  }
                  $18_1 = $18_1 + 20 | 0;
                  $17_1 = $17_1 - 1 | 0;
                  if ($17_1) {
                   continue
                  }
                  break;
                 };
                 $4($41_1, $51_1);
                 $0_1 = HEAP32[$6_1 + 372 >> 2];
                 if ($0_1) {
                  $4(HEAP32[$6_1 + 376 >> 2], $0_1 << 2)
                 }
                 if ($25_1) {
                  $4($36_1, $29_1)
                 }
                 $0_1 = $10_1;
                 while (1) {
                  $1_1 = HEAP32[$0_1 >> 2];
                  if ($1_1) {
                   $4(HEAP32[$0_1 + 4 >> 2], $1_1 << 2)
                  }
                  $0_1 = $0_1 + 20 | 0;
                  $13_1 = $13_1 - 1 | 0;
                  if ($13_1) {
                   continue
                  }
                  break;
                 };
                 $4($10_1, Math_imul($32_1, 20));
                 $4($15_1, $46_1);
                 break block67;
                }
                break block24;
               }
               $12($0_1, $13_1, 1054720);
               wasm2js_trap();
              }
              $12($0_1, $22_1, 1054736);
              wasm2js_trap();
             }
             break block;
            }
            $10($6_1);
            $0_1 = HEAP32[$6_1 + 8 >> 2];
            if ($27_1 >>> 0 >= $0_1 >>> 0) {
             break block24
            }
            $0_1 = $6_1 + 92 | 0;
            $14($0_1, (HEAP32[$6_1 + 4 >> 2] + Math_imul($27_1, 112) | 0) + 60 | 0);
            $26($6_1 + 304 | 0, $0_1, $6_1 + 32 | 0);
            $1_1 = HEAP32[$6_1 + 308 >> 2];
            $0_1 = HEAP32[$6_1 + 312 >> 2];
            if ($0_1) {
             $7_1 = $0_1 & 3;
             block109 : {
              block108 : {
               if ($0_1 >>> 0 < 4) {
                $8_1 = 0;
                $9_1 = Math_fround(-0.0);
                break block108;
               }
               $5_1 = $0_1 & -4;
               $8_1 = 0;
               $9_1 = Math_fround(-0.0);
               $0_1 = $1_1;
               while (1) {
                $2_1 = HEAPF32[$0_1 >> 2];
                $3_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
                $2_1 = HEAPF32[$0_1 + 4 >> 2];
                $3_1 = Math_fround($3_1 + Math_fround($2_1 * $2_1));
                $2_1 = HEAPF32[$0_1 + 8 >> 2];
                $3_1 = Math_fround($3_1 + Math_fround($2_1 * $2_1));
                $2_1 = HEAPF32[$0_1 + 12 >> 2];
                $9_1 = Math_fround($3_1 + Math_fround($2_1 * $2_1));
                $0_1 = $0_1 + 16 | 0;
                $8_1 = $8_1 + 4 | 0;
                if (($5_1 | 0) != ($8_1 | 0)) {
                 continue
                }
                break;
               };
               if (!$7_1) {
                break block109
               }
              }
              $0_1 = $1_1 + ($8_1 << 2) | 0;
              while (1) {
               $2_1 = HEAPF32[$0_1 >> 2];
               $9_1 = Math_fround($9_1 + Math_fround($2_1 * $2_1));
               $0_1 = $0_1 + 4 | 0;
               $7_1 = $7_1 - 1 | 0;
               if ($7_1) {
                continue
               }
               break;
              };
             }
             $2_1 = Math_fround(Math_sqrt($9_1));
            } else {
             $2_1 = Math_fround(-0.0)
            }
            $0_1 = HEAP32[$6_1 + 304 >> 2];
            if ($0_1) {
             $4($1_1, $0_1 << 2)
            }
            $0_1 = HEAP32[$6_1 + 92 >> 2];
            if (!$0_1) {
             break block67
            }
            $4(HEAP32[$6_1 + 96 >> 2], $0_1 << 2);
           }
           if ($50_1) {
            break block97
           }
           break block96;
          }
          $4($19_1, $50_1 << 2);
         }
        }
        $4($34_1, 12);
        block111 : {
         block110 : {
          $1_1 = HEAP32[$40_1 + 8 >> 2];
          if ($1_1) {
           $0_1 = HEAP32[$40_1 + 4 >> 2];
           $7_1 = $0_1 + Math_imul($1_1, 12) | 0;
           $8_1 = 0;
           $11_1 = 60;
           while (1) {
            $1_1 = HEAP32[$6_1 + 8 >> 2];
            if ($1_1 >>> 0 <= $8_1 >>> 0) {
             break block110
            }
            $14($6_1 + 32 | 0, HEAP32[$6_1 + 4 >> 2] + $11_1 | 0);
            $1_1 = HEAP32[$6_1 + 44 >> 2];
            if (!$1_1) {
             break block111
            }
            $5_1 = HEAP32[$6_1 + 40 >> 2];
            if (!$5_1) {
             break block26
            }
            if (($1_1 | 0) == 1) {
             break block111
            }
            if (($5_1 | 0) == 1) {
             break block27
            }
            if ($1_1 >>> 0 <= 2) {
             break block111
            }
            if ($5_1 >>> 0 <= 2) {
             break block28
            }
            $1_1 = HEAP32[$6_1 + 36 >> 2];
            $3_1 = HEAPF32[$1_1 >> 2];
            $4_1 = HEAPF32[$1_1 + 4 >> 2];
            HEAPF32[$0_1 + 8 >> 2] = HEAPF32[$1_1 + 8 >> 2];
            HEAPF32[$0_1 + 4 >> 2] = $4_1;
            HEAPF32[$0_1 >> 2] = $3_1;
            $5_1 = HEAP32[$6_1 + 32 >> 2];
            if ($5_1) {
             $4($1_1, $5_1 << 2)
            }
            $8_1 = $8_1 + 1 | 0;
            $11_1 = $11_1 + 112 | 0;
            $0_1 = $0_1 + 12 | 0;
            if (($7_1 | 0) != ($0_1 | 0)) {
             continue
            }
            break;
           };
          }
          $1_1 = HEAP32[$6_1 + 4 >> 2];
          $7_1 = HEAP32[$6_1 + 8 >> 2];
          if ($7_1) {
           $0_1 = $1_1;
           while (1) {
            $5_1 = HEAP32[$0_1 + 100 >> 2];
            if ($5_1) {
             $4(HEAP32[$0_1 + 104 >> 2], $5_1 << 2)
            }
            block119 : {
             block120 : {
              block117 : {
               block116 : {
                block115 : {
                 block114 : {
                  block113 : {
                   block112 : {
                    block118 : {
                     $5_1 = HEAP32[$0_1 + 8 >> 2];
                     switch (($5_1 >>> 0 <= 1 ? 1 : $5_1 - 2 | 0) | 0) {
                     case 0:
                      break block112;
                     case 1:
                      break block113;
                     case 2:
                      break block114;
                     case 3:
                      break block115;
                     case 4:
                      break block116;
                     case 5:
                      break block117;
                     default:
                      break block118;
                     };
                    }
                    $8_1 = HEAP32[$0_1 + 12 >> 2];
                    if (!$8_1) {
                     break block119
                    }
                    $5_1 = 8;
                    break block120;
                   }
                   $8_1 = HEAP32[$0_1 + 12 >> 2];
                   if (!$8_1) {
                    break block119
                   }
                   $5_1 = 8;
                   break block120;
                  }
                  $8_1 = HEAP32[$0_1 + 24 >> 2];
                  if (!$8_1) {
                   break block119
                  }
                  $5_1 = 20;
                  break block120;
                 }
                 $8_1 = HEAP32[$0_1 + 12 >> 2];
                 if (!$8_1) {
                  break block119
                 }
                 $5_1 = 8;
                 break block120;
                }
                $8_1 = HEAP32[$0_1 + 12 >> 2];
                if (!$8_1) {
                 break block119
                }
                $5_1 = 8;
                break block120;
               }
               $8_1 = HEAP32[$0_1 + 12 >> 2];
               if (!$8_1) {
                break block119
               }
               $5_1 = 8;
               break block120;
              }
              $8_1 = HEAP32[$0_1 + 28 >> 2];
              if (!$8_1) {
               break block119
              }
              $5_1 = 24;
             }
             $4(HEAP32[($5_1 + $0_1 | 0) + 8 >> 2], $8_1 << 2);
            }
            $5_1 = HEAP32[$0_1 + 60 >> 2];
            if ($5_1) {
             $4(HEAP32[$0_1 - -64 >> 2], $5_1 << 2)
            }
            $5_1 = HEAP32[$0_1 + 84 >> 2];
            if (($5_1 | 0) > 0) {
             $4(HEAP32[$0_1 + 88 >> 2], $5_1)
            }
            $0_1 = $0_1 + 112 | 0;
            $7_1 = $7_1 - 1 | 0;
            if ($7_1) {
             continue
            }
            break;
           };
          }
          $0_1 = HEAP32[$6_1 >> 2];
          if ($0_1) {
           $4($1_1, Math_imul($0_1, 112))
          }
          $0_1 = HEAP32[$6_1 + 16 >> 2];
          if ($0_1) {
           $4(HEAP32[$6_1 + 20 >> 2], $0_1 << 2)
          }
          global$0 = $6_1 + 416 | 0;
          return Math_fround($2_1);
         }
         $12($8_1, $1_1, 1054912);
         wasm2js_trap();
        }
        break block25;
       }
       $12($27_1, $0_1, 1054912);
       wasm2js_trap();
      }
      $21(1055447, 38, 1055488);
      wasm2js_trap();
     }
     $12(0, 0, 1055504);
     wasm2js_trap();
    }
    $12(1, 1, 1055504);
    wasm2js_trap();
   }
   $12(2, 2, 1055504);
   wasm2js_trap();
  }
  $2(4);
  wasm2js_trap();
 }
 
 function $6($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  block2 : {
   block1 : {
    $2_1 = HEAP32[$0_1 + 8 >> 2];
    block : {
     if ($2_1 >>> 0 >= $1_1 >>> 0) {
      HEAP32[$0_1 + 8 >> 2] = $1_1;
      if (($1_1 | 0) == ($2_1 | 0)) {
       break block
      }
      $2_1 = $2_1 - $1_1 | 0;
      $1_1 = (HEAP32[$0_1 + 4 >> 2] + Math_imul($1_1, 112) | 0) + 104 | 0;
      while (1) {
       $0_1 = HEAP32[$1_1 - 4 >> 2];
       if ($0_1) {
        $4(HEAP32[$1_1 >> 2], $0_1 << 2)
       }
       $7($1_1 - 96 | 0);
       $1_1 = $1_1 + 112 | 0;
       $2_1 = $2_1 - 1 | 0;
       if ($2_1) {
        continue
       }
       break;
      };
      break block;
     }
     $4_1 = $2_1;
     $3_1 = $1_1 - $2_1 | 0;
     if ($3_1 >>> 0 > HEAP32[$0_1 >> 2] - $2_1 >>> 0) {
      $66($0_1, $2_1, $3_1, 112);
      $4_1 = HEAP32[$0_1 + 8 >> 2];
     }
     $6_1 = $2_1 - $1_1 | 0;
     $1_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 112) | 0;
     while (1) {
      $5_1 = $82(12);
      if (!$5_1) {
       break block1
      }
      HEAP32[$5_1 + 8 >> 2] = 0;
      HEAP32[$5_1 >> 2] = 0;
      HEAP32[$5_1 + 4 >> 2] = 0;
      $2_1 = $82(64);
      if (!$2_1) {
       break block2
      }
      HEAP32[$2_1 + 36 >> 2] = 0;
      HEAP32[$2_1 + 40 >> 2] = 0;
      HEAP32[$2_1 + 20 >> 2] = 0;
      HEAP32[$2_1 + 24 >> 2] = 0;
      HEAP32[$2_1 + 52 >> 2] = 0;
      HEAP32[$2_1 + 56 >> 2] = 0;
      HEAP32[$2_1 + 44 >> 2] = 0;
      HEAP32[$2_1 + 48 >> 2] = 0;
      HEAP32[$2_1 + 28 >> 2] = 0;
      HEAP32[$2_1 + 32 >> 2] = 0;
      HEAP32[$2_1 + 12 >> 2] = 0;
      HEAP32[$2_1 + 16 >> 2] = 0;
      HEAP32[$2_1 + 4 >> 2] = 0;
      HEAP32[$2_1 + 8 >> 2] = 0;
      HEAP32[$2_1 >> 2] = 1065353216;
      HEAP32[$2_1 + 60 >> 2] = 1065353216;
      HEAP32[$2_1 + 40 >> 2] = 1065353216;
      HEAP32[$2_1 + 20 >> 2] = 1065353216;
      HEAP32[$1_1 + 108 >> 2] = 0;
      $3_1 = $1_1 + 100 | 0;
      HEAP32[$3_1 >> 2] = 0;
      HEAP32[$3_1 + 4 >> 2] = 4;
      HEAP8[$1_1 + 96 | 0] = 0;
      HEAP32[$1_1 + 84 >> 2] = -1;
      HEAP8[$1_1 + 80 | 0] = 0;
      HEAP32[$1_1 + 76 >> 2] = 4;
      $3_1 = $1_1 + 68 | 0;
      HEAP32[$3_1 >> 2] = 16;
      HEAP32[$3_1 + 4 >> 2] = 4;
      HEAP32[$1_1 - -64 >> 2] = $2_1;
      HEAP32[$1_1 + 60 >> 2] = 16;
      HEAP32[$1_1 + 40 >> 2] = 0;
      $2_1 = $1_1 + 32 | 0;
      HEAP32[$2_1 >> 2] = 0;
      HEAP32[$2_1 + 4 >> 2] = 0;
      $2_1 = $1_1 + 24 | 0;
      HEAP32[$2_1 >> 2] = 3;
      HEAP32[$2_1 + 4 >> 2] = 1;
      HEAP32[$1_1 + 20 >> 2] = 3;
      HEAP32[$1_1 + 16 >> 2] = $5_1;
      $2_1 = $1_1 + 8 | 0;
      HEAP32[$2_1 >> 2] = 2;
      HEAP32[$2_1 + 4 >> 2] = 3;
      HEAP32[$1_1 >> 2] = 0;
      $1_1 = $1_1 + 112 | 0;
      $4_1 = $4_1 + 1 | 0;
      $6_1 = $6_1 + 1 | 0;
      if ($6_1) {
       continue
      }
      break;
     };
     HEAP32[$0_1 + 8 >> 2] = $4_1;
    }
    return;
   }
   $2(4);
   wasm2js_trap();
  }
  $2(4);
  wasm2js_trap();
 }
 
 function $7($0_1) {
  var $1_1 = 0, $2_1 = 0;
  block7 : {
   block8 : {
    block5 : {
     block4 : {
      block3 : {
       block2 : {
        block1 : {
         block : {
          block6 : {
           $1_1 = HEAP32[$0_1 >> 2];
           switch (($1_1 >>> 0 <= 1 ? 1 : $1_1 - 2 | 0) | 0) {
           case 0:
            break block;
           case 1:
            break block1;
           case 2:
            break block2;
           case 3:
            break block3;
           case 4:
            break block4;
           case 5:
            break block5;
           default:
            break block6;
           };
          }
          $1_1 = HEAP32[$0_1 + 4 >> 2];
          if (!$1_1) {
           break block7
          }
          $2_1 = 8;
          break block8;
         }
         $1_1 = HEAP32[$0_1 + 4 >> 2];
         if (!$1_1) {
          break block7
         }
         $2_1 = 8;
         break block8;
        }
        $1_1 = HEAP32[$0_1 + 16 >> 2];
        if (!$1_1) {
         break block7
        }
        $2_1 = 20;
        break block8;
       }
       $1_1 = HEAP32[$0_1 + 4 >> 2];
       if (!$1_1) {
        break block7
       }
       $2_1 = 8;
       break block8;
      }
      $1_1 = HEAP32[$0_1 + 4 >> 2];
      if (!$1_1) {
       break block7
      }
      $2_1 = 8;
      break block8;
     }
     $1_1 = HEAP32[$0_1 + 4 >> 2];
     if (!$1_1) {
      break block7
     }
     $2_1 = 8;
     break block8;
    }
    $1_1 = HEAP32[$0_1 + 20 >> 2];
    if (!$1_1) {
     break block7
    }
    $2_1 = 24;
   }
   $4(HEAP32[$2_1 + $0_1 >> 2], $1_1 << 2);
  }
  $1_1 = HEAP32[$0_1 + 52 >> 2];
  if ($1_1) {
   $4(HEAP32[$0_1 + 56 >> 2], $1_1 << 2)
  }
  $1_1 = HEAP32[$0_1 + 76 >> 2];
  if (($1_1 | 0) > 0) {
   $4(HEAP32[$0_1 + 80 >> 2], $1_1)
  }
 }
 
 function $8($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  $5_1 = HEAP32[$1_1 + 8 >> 2];
  $7_1 = HEAP32[$1_1 + 12 >> 2];
  block1 : {
   if ($5_1 >>> 0 > $7_1 >>> 0) {
    $8_1 = $82($5_1 << 2);
    if ($8_1) {
     HEAP32[$2_1 + 16 >> 2] = 0;
     HEAP32[$2_1 + 12 >> 2] = $8_1;
     HEAP32[$2_1 + 8 >> 2] = $5_1;
     $6_1 = $82(4);
     if ($6_1) {
      HEAP32[$6_1 >> 2] = $7_1;
      HEAP32[$2_1 + 24 >> 2] = $6_1;
      HEAP32[$2_1 + 20 >> 2] = 1;
      $11_1 = HEAP32[$1_1 + 4 >> 2];
      $7_1 = $5_1;
      $1_1 = 1;
      while (1) {
       $1_1 = $1_1 - 1 | 0;
       HEAP32[$2_1 + 28 >> 2] = $1_1;
       $3_1 = HEAP32[($1_1 << 2) + $6_1 >> 2];
       if (($7_1 | 0) == ($9_1 | 0)) {
        $9($2_1 + 8 | 0);
        $8_1 = HEAP32[$2_1 + 12 >> 2];
        $7_1 = HEAP32[$2_1 + 8 >> 2];
       }
       HEAP32[($9_1 << 2) + $8_1 >> 2] = $3_1;
       $9_1 = $9_1 + 1 | 0;
       HEAP32[$2_1 + 16 >> 2] = $9_1;
       block : {
        if ($3_1 >>> 0 < $5_1 >>> 0) {
         $1_1 = HEAP32[$2_1 + 28 >> 2];
         $3_1 = Math_imul($3_1, 112) + $11_1 | 0;
         $4_1 = HEAP32[$3_1 + 108 >> 2];
         if (!$4_1) {
          break block
         }
         $12_1 = HEAP32[$3_1 + 104 >> 2] - 4 | 0;
         $3_1 = $1_1 << 2;
         $4_1 = $4_1 << 2;
         $10_1 = HEAP32[$2_1 + 20 >> 2];
         while (1) {
          $13_1 = HEAP32[$4_1 + $12_1 >> 2];
          if (($1_1 | 0) == ($10_1 | 0)) {
           $9($2_1 + 20 | 0);
           $10_1 = HEAP32[$2_1 + 20 >> 2];
           $6_1 = HEAP32[$2_1 + 24 >> 2];
          }
          HEAP32[$3_1 + $6_1 >> 2] = $13_1;
          $1_1 = $1_1 + 1 | 0;
          HEAP32[$2_1 + 28 >> 2] = $1_1;
          $3_1 = $3_1 + 4 | 0;
          $4_1 = $4_1 - 4 | 0;
          if ($4_1) {
           continue
          }
          break;
         };
         break block;
        }
        $12($3_1, $5_1, 1054848);
        wasm2js_trap();
       }
       if ($1_1) {
        continue
       }
       break;
      };
      HEAP32[$0_1 + 8 >> 2] = HEAP32[$2_1 + 16 >> 2];
      $1_1 = HEAP32[$2_1 + 12 >> 2];
      HEAP32[$0_1 >> 2] = HEAP32[$2_1 + 8 >> 2];
      HEAP32[$0_1 + 4 >> 2] = $1_1;
      $0_1 = HEAP32[$2_1 + 20 >> 2];
      if (!$0_1) {
       break block1
      }
      $4(HEAP32[$2_1 + 24 >> 2], $0_1 << 2);
      break block1;
     }
     $85();
     wasm2js_trap();
    }
    $2(4);
    wasm2js_trap();
   }
   HEAP32[$0_1 + 8 >> 2] = 0;
   HEAP32[$0_1 >> 2] = 0;
   HEAP32[$0_1 + 4 >> 2] = 4;
  }
  global$0 = $2_1 + 32 | 0;
 }
 
 function $9($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $5_1 = $2_1 + 12 | 0;
  block2 : {
   $4_1 = HEAP32[$0_1 >> 2];
   block : {
    if ($4_1 >>> 0 > 536870911) {
     break block
    }
    $1_1 = $4_1 << 1;
    $6_1 = $1_1 >>> 0 <= 4 ? 4 : $1_1;
    $1_1 = $6_1 << 2;
    if ($1_1 >>> 0 > 2147483644) {
     break block
    }
    block1 : {
     if ($4_1) {
      $3_1 = $3(HEAP32[$0_1 + 4 >> 2], $4_1 << 2, $1_1);
      break block1;
     }
     $3_1 = $82($1_1);
    }
    if ($3_1) {
     break block2
    }
    HEAP32[$2_1 + 12 >> 2] = 4;
    $5_1 = $2_1 + 8 | 0;
    $3_1 = $1_1;
   }
   HEAP32[$5_1 >> 2] = $3_1;
   $2(HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $6_1;
  HEAP32[$0_1 + 4 >> 2] = $3_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $10($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = 0, $12_1 = Math_fround(0), $13_1 = 0, $14_1 = Math_fround(0), $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = 0, $24_1 = 0, $25_1 = 0;
  $2_1 = global$0 - 144 | 0;
  global$0 = $2_1;
  $8($2_1 + 12 | 0, $0_1);
  $17_1 = HEAP32[$2_1 + 16 >> 2];
  block11 : {
   block12 : {
    block10 : {
     $1_1 = HEAP32[$2_1 + 20 >> 2];
     if ($1_1) {
      $16_1 = $1_1 << 2;
      $18_1 = HEAP32[$0_1 + 4 >> 2];
      $15_1 = HEAP32[$0_1 + 8 >> 2];
      $0_1 = $17_1;
      while (1) {
       block22 : {
        $1_1 = HEAP32[$0_1 >> 2];
        if ($1_1 >>> 0 < $15_1 >>> 0) {
         block19 : {
          block18 : {
           block15 : {
            block14 : {
             block13 : {
              block7 : {
               block5 : {
                block4 : {
                 block3 : {
                  block2 : {
                   block1 : {
                    block : {
                     block6 : {
                      $3_1 = Math_imul($1_1, 112) + $18_1 | 0;
                      $1_1 = HEAP32[$3_1 + 8 >> 2];
                      switch (($1_1 >>> 0 <= 1 ? 1 : $1_1 - 2 | 0) - 1 | 0) {
                      case 0:
                       break block;
                      case 1:
                       break block1;
                      case 2:
                       break block2;
                      case 3:
                       break block3;
                      case 4:
                       break block4;
                      case 5:
                       break block5;
                      default:
                       break block6;
                      };
                     }
                     $1_1 = $2_1 + 72 | 0;
                     $67($1_1, HEAPF32[$3_1 + 32 >> 2], HEAPF32[$3_1 + 36 >> 2], HEAPF32[$3_1 + 40 >> 2]);
                     $4_1 = $2_1 + 96 | 0;
                     $68($4_1, $3_1 + 12 | 0);
                     $69($2_1 + 24 | 0, $4_1, $1_1);
                     $1_1 = HEAP32[$2_1 + 96 >> 2];
                     if ($1_1) {
                      $4(HEAP32[$2_1 + 100 >> 2], $1_1 << 2)
                     }
                     $1_1 = HEAP32[$2_1 + 72 >> 2];
                     if (!$1_1) {
                      break block7
                     }
                     $4(HEAP32[$2_1 + 76 >> 2], $1_1 << 2);
                     break block7;
                    }
                    $68($2_1 + 72 | 0, $3_1 + 24 | 0);
                    if (HEAP32[$3_1 + 16 >> 2] ? HEAP32[$3_1 + 8 >> 2] == 1 : 0) {
                     $5_1 = HEAPF32[$3_1 + 12 >> 2];
                     $6_1 = HEAPF32[$3_1 + 20 >> 2];
                     if (!($5_1 <= $6_1)) {
                      break block10
                     }
                     $10_1 = HEAPF32[$3_1 + 56 >> 2];
                     $5_1 = $5_1 > $10_1 ? $5_1 : $10_1;
                     $5_1 = $5_1 > $6_1 ? $6_1 : $5_1;
                    } else {
                     $5_1 = HEAPF32[$3_1 + 56 >> 2]
                    }
                    $1_1 = $82(12);
                    if (!$1_1) {
                     break block11
                    }
                    HEAPF32[$1_1 >> 2] = $5_1 * HEAPF32[$3_1 + 44 >> 2];
                    HEAPF32[$1_1 + 4 >> 2] = $5_1 * HEAPF32[$3_1 + 48 >> 2];
                    HEAPF32[$1_1 + 8 >> 2] = $5_1 * HEAPF32[$3_1 + 52 >> 2];
                    HEAP32[$2_1 + 136 >> 2] = 1;
                    HEAP32[$2_1 + 128 >> 2] = 3;
                    HEAP32[$2_1 + 132 >> 2] = 3;
                    HEAP32[$2_1 + 124 >> 2] = $1_1;
                    HEAP32[$2_1 + 120 >> 2] = 3;
                    $4_1 = $2_1 + 96 | 0;
                    $70($4_1, $2_1 + 120 | 0);
                    $4($1_1, 12);
                    $69($2_1 + 24 | 0, $2_1 + 72 | 0, $4_1);
                    $1_1 = HEAP32[$2_1 + 96 >> 2];
                    if ($1_1) {
                     $4(HEAP32[$2_1 + 100 >> 2], $1_1 << 2)
                    }
                    $1_1 = HEAP32[$2_1 + 72 >> 2];
                    if (!$1_1) {
                     break block7
                    }
                    $4(HEAP32[$2_1 + 76 >> 2], $1_1 << 2);
                    break block7;
                   }
                   $7_1 = $2_1 + 72 | 0;
                   $67($7_1, HEAPF32[$3_1 + 44 >> 2], HEAPF32[$3_1 + 48 >> 2], HEAPF32[$3_1 + 52 >> 2]);
                   $1_1 = $82(12);
                   if (!$1_1) {
                    break block11
                   }
                   HEAP32[$1_1 >> 2] = 0;
                   HEAP32[$1_1 + 4 >> 2] = 0;
                   $13_1 = $1_1 + 8 | 0;
                   HEAP32[$13_1 >> 2] = 0;
                   HEAP32[$2_1 + 136 >> 2] = 1;
                   HEAP32[$2_1 + 128 >> 2] = 3;
                   HEAP32[$2_1 + 132 >> 2] = 3;
                   HEAP32[$2_1 + 124 >> 2] = $1_1;
                   HEAP32[$2_1 + 120 >> 2] = 3;
                   $4_1 = HEAP32[$3_1 + 24 >> 2];
                   if (!$4_1) {
                    break block12
                   }
                   $11_1 = HEAP32[$3_1 + 20 >> 2];
                   if (!$11_1) {
                    break block13
                   }
                   $8_1 = HEAP32[$3_1 + 16 >> 2];
                   $5_1 = HEAPF32[$3_1 + 56 >> 2];
                   HEAPF32[$1_1 >> 2] = HEAPF32[$8_1 >> 2] + Math_fround(HEAPF32[$3_1 + 32 >> 2] * $5_1);
                   if (($4_1 | 0) == 1) {
                    break block12
                   }
                   if (($11_1 | 0) == 1) {
                    break block14
                   }
                   HEAPF32[$1_1 + 4 >> 2] = HEAPF32[$8_1 + 4 >> 2] + Math_fround($5_1 * HEAPF32[$3_1 + 36 >> 2]);
                   if ($4_1 >>> 0 <= 2) {
                    break block12
                   }
                   if ($11_1 >>> 0 <= 2) {
                    break block15
                   }
                   HEAPF32[$13_1 >> 2] = HEAPF32[$8_1 + 8 >> 2] + Math_fround($5_1 * HEAPF32[$3_1 + 40 >> 2]);
                   $4_1 = $2_1 + 96 | 0;
                   $68($4_1, $2_1 + 120 | 0);
                   $69($2_1 + 24 | 0, $4_1, $7_1);
                   $4_1 = HEAP32[$2_1 + 96 >> 2];
                   if ($4_1) {
                    $4(HEAP32[$2_1 + 100 >> 2], $4_1 << 2)
                   }
                   $4($1_1, 12);
                   $1_1 = HEAP32[$2_1 + 72 >> 2];
                   if (!$1_1) {
                    break block7
                   }
                   $4(HEAP32[$2_1 + 76 >> 2], $1_1 << 2);
                   break block7;
                  }
                  $11_1 = $2_1 + 72 | 0;
                  $68($11_1, $3_1 + 12 | 0);
                  $5_1 = HEAPF32[$3_1 + 44 >> 2];
                  $6_1 = HEAPF32[$3_1 + 40 >> 2];
                  $10_1 = HEAPF32[$3_1 + 36 >> 2];
                  $9_1 = HEAPF32[$3_1 + 32 >> 2];
                  $4_1 = $82(36);
                  if (!$4_1) {
                   break block11
                  }
                  $19_1 = Math_fround($9_1 * $6_1);
                  $20_1 = Math_fround($10_1 * $5_1);
                  $12_1 = Math_fround($19_1 + $20_1);
                  HEAPF32[$4_1 + 24 >> 2] = $12_1 + $12_1;
                  $12_1 = Math_fround($10_1 * $6_1);
                  $21_1 = Math_fround($9_1 * $5_1);
                  $14_1 = Math_fround($12_1 - $21_1);
                  HEAPF32[$4_1 + 12 >> 2] = $14_1 + $14_1;
                  $14_1 = Math_fround($6_1 * $5_1);
                  $9_1 = Math_fround($9_1 * $10_1);
                  $22_1 = Math_fround($14_1 - $9_1);
                  HEAPF32[$4_1 + 28 >> 2] = $22_1 + $22_1;
                  $12_1 = Math_fround($12_1 + $21_1);
                  HEAPF32[$4_1 + 4 >> 2] = $12_1 + $12_1;
                  $9_1 = Math_fround($9_1 + $14_1);
                  HEAPF32[$4_1 + 20 >> 2] = $9_1 + $9_1;
                  $9_1 = Math_fround($20_1 - $19_1);
                  HEAPF32[$4_1 + 8 >> 2] = $9_1 + $9_1;
                  $6_1 = Math_fround($6_1 * $6_1);
                  $5_1 = Math_fround($5_1 * $5_1);
                  $9_1 = Math_fround($6_1 + $5_1);
                  HEAPF32[$4_1 >> 2] = Math_fround(1.0) - Math_fround($9_1 + $9_1);
                  $10_1 = Math_fround($10_1 * $10_1);
                  $5_1 = Math_fround($10_1 + $5_1);
                  HEAPF32[$4_1 + 16 >> 2] = Math_fround(1.0) - Math_fround($5_1 + $5_1);
                  $8_1 = $4_1 + 32 | 0;
                  $5_1 = Math_fround($10_1 + $6_1);
                  HEAPF32[$8_1 >> 2] = Math_fround(1.0) - Math_fround($5_1 + $5_1);
                  $1_1 = $82(64);
                  if (!$1_1) {
                   break block11
                  }
                  HEAP32[$1_1 + 8 >> 2] = 0;
                  HEAP32[$1_1 + 12 >> 2] = 0;
                  HEAP32[$1_1 + 24 >> 2] = 0;
                  HEAP32[$1_1 + 28 >> 2] = 0;
                  HEAP32[$1_1 + 40 >> 2] = 0;
                  HEAP32[$1_1 + 44 >> 2] = 0;
                  HEAP32[$1_1 + 56 >> 2] = 0;
                  HEAP32[$1_1 + 60 >> 2] = 1065353216;
                  HEAP32[$1_1 + 48 >> 2] = 0;
                  HEAP32[$1_1 + 52 >> 2] = 0;
                  $7_1 = HEAP32[$4_1 + 4 >> 2];
                  HEAP32[$1_1 >> 2] = HEAP32[$4_1 >> 2];
                  HEAP32[$1_1 + 4 >> 2] = $7_1;
                  $7_1 = HEAP32[$4_1 + 16 >> 2];
                  HEAP32[$1_1 + 16 >> 2] = HEAP32[$4_1 + 12 >> 2];
                  HEAP32[$1_1 + 20 >> 2] = $7_1;
                  $7_1 = HEAP32[$4_1 + 28 >> 2];
                  HEAP32[$1_1 + 32 >> 2] = HEAP32[$4_1 + 24 >> 2];
                  HEAP32[$1_1 + 36 >> 2] = $7_1;
                  HEAPF32[$1_1 + 8 >> 2] = HEAPF32[$4_1 + 8 >> 2];
                  HEAPF32[$1_1 + 24 >> 2] = HEAPF32[$4_1 + 20 >> 2];
                  HEAPF32[$1_1 + 40 >> 2] = HEAPF32[$8_1 >> 2];
                  HEAP32[$2_1 + 96 >> 2] = 16;
                  HEAP32[$2_1 + 100 >> 2] = $1_1;
                  HEAP32[$2_1 + 112 >> 2] = 4;
                  HEAP8[$2_1 + 116 | 0] = 0;
                  HEAP32[$2_1 + 104 >> 2] = 16;
                  HEAP32[$2_1 + 108 >> 2] = 4;
                  $4($4_1, 36);
                  $69($2_1 + 24 | 0, $11_1, $2_1 + 96 | 0);
                  $4($1_1, 64);
                  $1_1 = HEAP32[$2_1 + 72 >> 2];
                  if (!$1_1) {
                   break block7
                  }
                  $4(HEAP32[$2_1 + 76 >> 2], $1_1 << 2);
                  break block7;
                 }
                 $68($2_1 + 24 | 0, $3_1 + 12 | 0);
                 break block7;
                }
                $68($2_1 + 72 | 0, $3_1 + 28 | 0);
                if (HEAP32[$3_1 + 20 >> 2] ? HEAP32[$3_1 + 12 >> 2] == 1 : 0) {
                 $5_1 = HEAPF32[$3_1 + 16 >> 2];
                 $6_1 = HEAPF32[$3_1 + 24 >> 2];
                 if (!($5_1 <= $6_1)) {
                  break block10
                 }
                 $10_1 = HEAPF32[$3_1 + 48 >> 2];
                 $5_1 = $5_1 > $10_1 ? $5_1 : $10_1;
                 $5_1 = $5_1 > $6_1 ? $6_1 : $5_1;
                } else {
                 $5_1 = HEAPF32[$3_1 + 48 >> 2]
                }
                $1_1 = $82(12);
                if (!$1_1) {
                 break block11
                }
                HEAP32[$1_1 >> 2] = 0;
                HEAP32[$1_1 + 4 >> 2] = 0;
                HEAPF32[$1_1 + 8 >> 2] = $5_1;
                HEAP32[$2_1 + 136 >> 2] = 1;
                HEAP32[$2_1 + 128 >> 2] = 3;
                HEAP32[$2_1 + 132 >> 2] = 3;
                HEAP32[$2_1 + 124 >> 2] = $1_1;
                HEAP32[$2_1 + 120 >> 2] = 3;
                $4_1 = $2_1 + 96 | 0;
                $70($4_1, $2_1 + 120 | 0);
                $4($1_1, 12);
                $69($2_1 + 24 | 0, $2_1 + 72 | 0, $4_1);
                $1_1 = HEAP32[$2_1 + 96 >> 2];
                if ($1_1) {
                 $4(HEAP32[$2_1 + 100 >> 2], $1_1 << 2)
                }
                $1_1 = HEAP32[$2_1 + 72 >> 2];
                if (!$1_1) {
                 break block7
                }
                $4(HEAP32[$2_1 + 76 >> 2], $1_1 << 2);
                break block7;
               }
               $1_1 = $82(12);
               if (!$1_1) {
                break block11
               }
               HEAP32[$1_1 >> 2] = 0;
               HEAP32[$1_1 + 4 >> 2] = 0;
               $4_1 = $1_1 + 8 | 0;
               HEAP32[$4_1 >> 2] = 0;
               HEAP32[$2_1 + 112 >> 2] = 1;
               HEAP32[$2_1 + 104 >> 2] = 3;
               HEAP32[$2_1 + 108 >> 2] = 3;
               HEAP32[$2_1 + 100 >> 2] = $1_1;
               HEAP32[$2_1 + 96 >> 2] = 3;
               $11_1 = HEAP32[$3_1 + 24 >> 2];
               if (!$11_1) {
                break block12
               }
               $8_1 = HEAP32[$3_1 + 20 >> 2];
               if (!$8_1) {
                break block18
               }
               $7_1 = HEAP32[$3_1 + 16 >> 2];
               $5_1 = HEAPF32[$3_1 + 40 >> 2];
               HEAPF32[$1_1 >> 2] = HEAPF32[$7_1 >> 2] + Math_fround(HEAPF32[$3_1 + 32 >> 2] * $5_1);
               if (($11_1 | 0) == 1) {
                break block12
               }
               if (($8_1 | 0) == 1) {
                break block19
               }
               $6_1 = HEAPF32[$7_1 + 4 >> 2];
               HEAP32[$4_1 >> 2] = 0;
               HEAPF32[$1_1 + 4 >> 2] = $6_1 + Math_fround($5_1 * HEAPF32[$3_1 + 36 >> 2]);
               $68($2_1 + 24 | 0, $2_1 + 96 | 0);
               $4($1_1, 12);
              }
              $23_1 = HEAP32[$3_1 >> 2];
              block21 : {
               if ($23_1) {
                $1_1 = HEAP32[$3_1 + 4 >> 2];
                if ($1_1 >>> 0 < $15_1 >>> 0) {
                 $1_1 = Math_imul($1_1, 112) + $18_1 | 0;
                 $4_1 = HEAP32[$1_1 + 68 >> 2];
                 $11_1 = $4_1 << 2;
                 block20 : {
                  if (!$4_1) {
                   $8_1 = 4;
                   break block20;
                  }
                  $7_1 = HEAP32[$1_1 - -64 >> 2];
                  $8_1 = $82($11_1);
                  if (!$8_1) {
                   break block11
                  }
                  if (!$11_1) {
                   break block20
                  }
                  $112($8_1, $7_1, $11_1);
                 }
                 $24_1 = HEAP32[$1_1 + 76 >> 2];
                 $25_1 = HEAP32[$1_1 + 72 >> 2];
                 $13_1 = HEAP32[$2_1 + 28 >> 2];
                 $7_1 = HEAP32[$2_1 + 24 >> 2];
                 HEAP8[$2_1 + 116 | 0] = HEAPU8[$1_1 + 80 | 0];
                 HEAP32[$2_1 + 108 >> 2] = $25_1;
                 HEAP32[$2_1 + 112 >> 2] = $24_1;
                 HEAP32[$2_1 + 104 >> 2] = $4_1;
                 HEAP32[$2_1 + 100 >> 2] = $8_1;
                 HEAP32[$2_1 + 96 >> 2] = $4_1;
                 $69($2_1 + 48 | 0, $2_1 + 96 | 0, $2_1 + 24 | 0);
                 if (!$4_1) {
                  break block21
                 }
                 $4($8_1, $11_1);
                 break block21;
                }
                $12($1_1, $15_1, 1054896);
                wasm2js_trap();
               }
               $1_1 = HEAP32[$2_1 + 28 >> 2];
               HEAP32[$2_1 + 48 >> 2] = HEAP32[$2_1 + 24 >> 2];
               HEAP32[$2_1 + 52 >> 2] = $1_1;
               $1_1 = HEAP32[$2_1 + 36 >> 2];
               HEAP32[$2_1 + 56 >> 2] = HEAP32[$2_1 + 32 >> 2];
               HEAP32[$2_1 + 60 >> 2] = $1_1;
               $1_1 = HEAP32[$2_1 + 44 >> 2];
               HEAP32[$2_1 + 64 >> 2] = HEAP32[$2_1 + 40 >> 2];
               HEAP32[$2_1 + 68 >> 2] = $1_1;
               $13_1 = HEAP32[$2_1 + 28 >> 2];
               $7_1 = HEAP32[$2_1 + 24 >> 2];
              }
              $1_1 = HEAP32[$3_1 + 60 >> 2];
              if ($1_1) {
               $4(HEAP32[$3_1 - -64 >> 2], $1_1 << 2)
              }
              $1_1 = $3_1 + 60 | 0;
              $3_1 = HEAP32[$2_1 + 68 >> 2];
              HEAP32[$1_1 + 16 >> 2] = HEAP32[$2_1 + 64 >> 2];
              HEAP32[$1_1 + 20 >> 2] = $3_1;
              $3_1 = HEAP32[$2_1 + 60 >> 2];
              HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 56 >> 2];
              HEAP32[$1_1 + 12 >> 2] = $3_1;
              $3_1 = HEAP32[$2_1 + 52 >> 2];
              HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 48 >> 2];
              HEAP32[$1_1 + 4 >> 2] = $3_1;
              if (!$23_1) {
               break block22
              }
              if (!$7_1) {
               break block22
              }
              $4($13_1, $7_1 << 2);
              break block22;
             }
             $12(0, 0, 1055504);
             wasm2js_trap();
            }
            $12(1, 1, 1055504);
            wasm2js_trap();
           }
           $12(2, 2, 1055504);
           wasm2js_trap();
          }
          $12(0, 0, 1055504);
          wasm2js_trap();
         }
         $12(1, 1, 1055504);
         wasm2js_trap();
        }
        $12($1_1, $15_1, 1054880);
        wasm2js_trap();
       }
       $0_1 = $0_1 + 4 | 0;
       $16_1 = $16_1 - 4 | 0;
       if ($16_1) {
        continue
       }
       break;
      };
     }
     $0_1 = HEAP32[$2_1 + 12 >> 2];
     if ($0_1) {
      $4($17_1, $0_1 << 2)
     }
     global$0 = $2_1 + 144 | 0;
     return;
    }
    HEAPF32[$2_1 + 140 >> 2] = $5_1;
    HEAPF32[$2_1 + 120 >> 2] = $6_1;
    HEAP32[$2_1 + 104 >> 2] = $2_1 + 120;
    HEAP32[$2_1 + 108 >> 2] = 1;
    HEAP32[$2_1 + 96 >> 2] = $2_1 + 140;
    HEAP32[$2_1 + 100 >> 2] = 1;
    $25(1048783, $2_1 + 96 | 0, 1054576);
    wasm2js_trap();
   }
   $21(1055447, 38, 1055488);
   wasm2js_trap();
  }
  $2(4);
  wasm2js_trap();
 }
 
 function $11($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0.0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = Math_fround(0), $25_1 = 0.0, $26_1 = 0, $27_1 = 0, $28_1 = 0.0, $29_1 = Math_fround(0), $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = Math_fround(0), $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0.0, $43_1 = 0, $44_1 = 0, $45_1 = Math_fround(0), $46_1 = 0, $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = 0, $51_1 = 0.0, $52_1 = 0.0, $53_1 = 0, $54_1 = 0, $55_1 = 0, $56_1 = 0, $57_1 = Math_fround(0), $58_1 = 0, $59_1 = 0.0, $60_1 = 0, $61_1 = 0, $62_1 = 0, $63_1 = 0, $64_1 = 0, $65_1 = 0, $66_1 = 0, $67_1 = 0, $68_1 = 0, $69_1 = 0, $70_1 = 0;
  $7_1 = global$0 - 192 | 0;
  global$0 = $7_1;
  $38_1 = HEAP32[$0_1 + 36 >> 2];
  $10($38_1);
  block97 : {
   block21 : {
    block19 : {
     block34 : {
      block115 : {
       block101 : {
        block95 : {
         block88 : {
          block87 : {
           block77 : {
            block59 : {
             block39 : {
              block22 : {
               block6 : {
                block5 : {
                 block4 : {
                  block3 : {
                   block199 : {
                    block1 : {
                     block2 : {
                      $56_1 = HEAP32[$0_1 + 40 >> 2];
                      $2_1 = HEAP32[$38_1 + 8 >> 2];
                      if ($56_1 >>> 0 < $2_1 >>> 0) {
                       $2_1 = $7_1 + 8 | 0;
                       $14($2_1, (HEAP32[$38_1 + 4 >> 2] + Math_imul($56_1, 112) | 0) + 60 | 0);
                       $78($7_1 + 28 | 0, $0_1, $2_1);
                       $9_1 = HEAP32[$7_1 + 40 >> 2];
                       if ($9_1) {
                        $2_1 = HEAP32[$7_1 + 36 >> 2];
                        if ($2_1) {
                         if (($9_1 | 0) != 1) {
                          if (($2_1 | 0) != 1) {
                           if ($9_1 >>> 0 > 2) {
                            if ($2_1 >>> 0 > 2) {
                             block : {
                              $46_1 = HEAP32[$7_1 + 32 >> 2];
                              $45_1 = HEAPF32[$46_1 >> 2];
                              $24_1 = Math_fround($45_1 * $45_1);
                              $45_1 = HEAPF32[$46_1 + 4 >> 2];
                              $24_1 = Math_fround($24_1 + Math_fround($45_1 * $45_1));
                              $45_1 = HEAPF32[$46_1 + 8 >> 2];
                              $45_1 = Math_fround(Math_sqrt(Math_fround($24_1 + Math_fround($45_1 * $45_1))));
                              if (!($45_1 < Math_fround(9.999999974752427e-07))) {
                               $4_1 = HEAP32[$38_1 + 4 >> 2];
                               $5_1 = HEAP32[$38_1 + 8 >> 2];
                               HEAP32[$7_1 + 128 >> 2] = 0;
                               HEAP32[$7_1 + 120 >> 2] = 0;
                               HEAP32[$7_1 + 124 >> 2] = 4;
                               if ($5_1 >>> 0 > $56_1 >>> 0) {
                                break block
                               }
                              }
                              $24_1 = $45_1;
                              break block1;
                             }
                             $3_1 = 1;
                             $13_1 = 4;
                             $2_1 = $56_1;
                             while (1) {
                              $9_1 = $19_1;
                              $53_1 = $3_1;
                              if (($3_1 - 1 | 0) == ($8_1 | 0)) {
                               $9($7_1 + 120 | 0);
                               $13_1 = HEAP32[$7_1 + 124 >> 2];
                               $8_1 = HEAP32[$7_1 + 120 >> 2];
                              }
                              HEAP32[$9_1 + $13_1 >> 2] = $2_1;
                              HEAP32[$7_1 + 128 >> 2] = $53_1;
                              $2_1 = $4_1 + Math_imul($2_1, 112) | 0;
                              if (HEAP32[$2_1 >> 2] != 1) {
                               break block2
                              }
                              $19_1 = $9_1 + 4 | 0;
                              $3_1 = $53_1 + 1 | 0;
                              $2_1 = HEAP32[$2_1 + 4 >> 2];
                              if ($5_1 >>> 0 > $2_1 >>> 0) {
                               continue
                              }
                              break;
                             };
                             break block2;
                            }
                            break block3;
                           }
                           break block4;
                          }
                          break block5;
                         }
                         break block4;
                        }
                        break block6;
                       }
                       break block4;
                      }
                      $12($56_1, $2_1, 1054912);
                      wasm2js_trap();
                     }
                     $50_1 = HEAP32[$7_1 + 124 >> 2];
                     $2_1 = $53_1 >>> 1 | 0;
                     block7 : {
                      if (!$2_1) {
                       break block7
                      }
                      $8_1 = ($53_1 << 2) + $50_1 | 0;
                      $4_1 = 0;
                      if (($2_1 | 0) != 1) {
                       $5_1 = $9_1 + $50_1 | 0;
                       $6_1 = $2_1 & 2147483646;
                       $2_1 = $50_1;
                       while (1) {
                        $9_1 = HEAP32[$5_1 >> 2];
                        HEAP32[$5_1 >> 2] = HEAP32[$2_1 >> 2];
                        HEAP32[$2_1 >> 2] = $9_1;
                        $9_1 = $8_1 + (($4_1 ^ 1073741822) << 2) | 0;
                        $3_1 = HEAP32[$9_1 >> 2];
                        $13_1 = $9_1;
                        $9_1 = $2_1 + 4 | 0;
                        HEAP32[$13_1 >> 2] = HEAP32[$9_1 >> 2];
                        HEAP32[$9_1 >> 2] = $3_1;
                        $5_1 = $5_1 - 8 | 0;
                        $2_1 = $2_1 + 8 | 0;
                        $4_1 = $4_1 + 2 | 0;
                        if (($6_1 | 0) != ($4_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       if (!($53_1 & 2)) {
                        break block7
                       }
                      }
                      $2_1 = ($4_1 << 2) + $50_1 | 0;
                      $9_1 = HEAP32[$2_1 >> 2];
                      $3_1 = $2_1;
                      $2_1 = $8_1 + (($4_1 ^ -1) << 2) | 0;
                      HEAP32[$3_1 >> 2] = HEAP32[$2_1 >> 2];
                      HEAP32[$2_1 >> 2] = $9_1;
                     }
                     $63_1 = HEAP32[$7_1 + 120 >> 2];
                     block200 : {
                      if (!$53_1) {
                       break block200
                      }
                      $10_1 = HEAP32[$38_1 + 4 >> 2];
                      $22_1 = HEAP32[$38_1 + 8 >> 2];
                      $5_1 = 0;
                      $2_1 = $50_1;
                      $4_1 = $53_1;
                      block49 : {
                       block9 : {
                        while (1) {
                         $9_1 = HEAP32[$2_1 >> 2];
                         if ($9_1 >>> 0 >= $22_1 >>> 0) {
                          break block9
                         }
                         $9_1 = HEAP32[($10_1 + Math_imul($9_1, 112) | 0) + 8 >> 2];
                         $5_1 = HEAPU8[($9_1 >>> 0 <= 1 ? 1 : $9_1 - 2 | 0) + 1056020 | 0] + $5_1 | 0;
                         $2_1 = $2_1 + 4 | 0;
                         $4_1 = $4_1 - 1 | 0;
                         if ($4_1) {
                          continue
                         }
                         break;
                        };
                        if (!$5_1) {
                         break block200
                        }
                        $64_1 = ($53_1 << 2) + $50_1 | 0;
                        $9_1 = 0;
                        $2_1 = $50_1;
                        $5_1 = $53_1;
                        block10 : {
                         while (1) {
                          $47_1 = $9_1;
                          $9_1 = HEAP32[$2_1 >> 2];
                          if ($9_1 >>> 0 >= $22_1 >>> 0) {
                           break block10
                          }
                          $9_1 = HEAP32[($10_1 + Math_imul($9_1, 112) | 0) + 8 >> 2];
                          $60_1 = HEAPU8[($9_1 >>> 0 <= 1 ? 1 : $9_1 - 2 | 0) + 1056028 | 0];
                          $9_1 = $60_1 + $47_1 | 0;
                          $2_1 = $2_1 + 4 | 0;
                          $5_1 = $5_1 - 1 | 0;
                          if ($5_1) {
                           continue
                          }
                          break;
                         };
                         $3_1 = Math_imul($9_1, 24);
                         block11 : {
                          $12_1 = Math_imul($9_1, 3);
                          if ($12_1 >>> 0 > 536870911) {
                           break block11
                          }
                          if ($3_1 >>> 0 >= 2147483641) {
                           break block11
                          }
                          block13 : {
                           block12 : {
                            if (!$3_1) {
                             $35_1 = 8;
                             $2_1 = 0;
                             break block12;
                            }
                            $35_1 = $82($3_1);
                            if (!$35_1) {
                             break block13
                            }
                            $2_1 = $12_1;
                           }
                           $61_1 = $2_1;
                           $5_1 = $35_1;
                           block14 : {
                            switch ($12_1 | 0) {
                            default:
                             $2_1 = $3_1 - 8 | 0;
                             if ($2_1) {
                              $113($35_1, 0, $2_1)
                             }
                             $5_1 = $2_1 + $35_1 | 0;
                            case 1:
                             HEAP32[$5_1 >> 2] = 0;
                             HEAP32[$5_1 + 4 >> 2] = 0;
                             break;
                            case 0:
                             break block14;
                            };
                           }
                           HEAP8[$7_1 + 92 | 0] = 0;
                           HEAP32[$7_1 + 88 >> 2] = $9_1;
                           HEAP32[$7_1 + 84 >> 2] = 3;
                           HEAP32[$7_1 + 80 >> 2] = $12_1;
                           HEAP32[$7_1 + 76 >> 2] = $35_1;
                           HEAP32[$7_1 + 72 >> 2] = $61_1;
                           block18 : {
                            block20 : {
                             block17 : {
                              if (!$9_1) {
                               break block17
                              }
                              if ($3_1) {
                               $113($35_1, 0, $3_1)
                              }
                              if ($9_1 >>> 0 >= 89478486) {
                               break block18
                              }
                              if (!$3_1) {
                               break block17
                              }
                              $2_1 = $82($3_1);
                              if (!$2_1) {
                               break block19
                              }
                              HEAP32[$7_1 + 104 >> 2] = 0;
                              HEAP32[$7_1 + 100 >> 2] = $2_1;
                              HEAP32[$7_1 + 96 >> 2] = $9_1;
                              $17_1 = $82($9_1);
                              if ($17_1) {
                               break block20
                              }
                              $2(1);
                              wasm2js_trap();
                             }
                             HEAP32[$7_1 + 104 >> 2] = 0;
                             HEAP32[$7_1 + 96 >> 2] = 0;
                             HEAP32[$7_1 + 100 >> 2] = 8;
                             $17_1 = 1;
                            }
                            HEAP32[$7_1 + 116 >> 2] = 0;
                            HEAP32[$7_1 + 112 >> 2] = $17_1;
                            HEAP32[$7_1 + 108 >> 2] = $9_1;
                            $6_1 = 0;
                            $14_1 = $50_1;
                            while (1) {
                             block27 : {
                              block26 : {
                               block29 : {
                                block28 : {
                                 block25 : {
                                  block24 : {
                                   $2_1 = HEAP32[$14_1 >> 2];
                                   if ($2_1 >>> 0 < $22_1 >>> 0) {
                                    $23_1 = $82(12);
                                    if (!$23_1) {
                                     break block21
                                    }
                                    HEAP32[$23_1 >> 2] = 0;
                                    HEAP32[$23_1 + 4 >> 2] = 0;
                                    $13_1 = $10_1 + Math_imul($2_1, 112) | 0;
                                    $4_1 = Math_imul(HEAP32[$13_1 + 72 >> 2], 3);
                                    $3_1 = HEAPU8[$13_1 + 80 | 0];
                                    $8_1 = $3_1 ? 3 : $4_1;
                                    $2_1 = HEAP32[$13_1 + 68 >> 2];
                                    if ($8_1 >>> 0 >= $2_1 >>> 0) {
                                     break block22
                                    }
                                    $5_1 = HEAP32[$13_1 + 64 >> 2];
                                    HEAPF32[$23_1 >> 2] = HEAPF32[$5_1 + ($8_1 << 2) >> 2];
                                    block23 : {
                                     if ($3_1) {
                                      $3_1 = HEAP32[$13_1 + 76 >> 2];
                                      $8_1 = $3_1 + 3 | 0;
                                      if ($2_1 >>> 0 <= $8_1 >>> 0) {
                                       break block22
                                      }
                                      HEAPF32[$23_1 + 4 >> 2] = HEAPF32[$5_1 + ($8_1 << 2) >> 2];
                                      $8_1 = ($3_1 << 1) + 3 | 0;
                                      break block23;
                                     }
                                     $8_1 = $4_1 + 1 | 0;
                                     if ($2_1 >>> 0 <= $8_1 >>> 0) {
                                      break block22
                                     }
                                     HEAPF32[$23_1 + 4 >> 2] = HEAPF32[$5_1 + ($8_1 << 2) >> 2];
                                     $8_1 = $4_1 + 2 | 0;
                                    }
                                    if ($2_1 >>> 0 <= $8_1 >>> 0) {
                                     break block22
                                    }
                                    $2_1 = $23_1 + 8 | 0;
                                    HEAPF32[$2_1 >> 2] = HEAPF32[$5_1 + ($8_1 << 2) >> 2];
                                    $21_1 = $82(12);
                                    if (!$21_1) {
                                     break block21
                                    }
                                    $5_1 = HEAP32[$7_1 + 20 >> 2];
                                    if (!$5_1) {
                                     break block4
                                    }
                                    $4_1 = HEAP32[$7_1 + 16 >> 2];
                                    if (!$4_1) {
                                     break block6
                                    }
                                    $3_1 = HEAP32[$7_1 + 12 >> 2];
                                    HEAPF32[$21_1 >> 2] = HEAPF32[$3_1 >> 2] - HEAPF32[$23_1 >> 2];
                                    if (($5_1 | 0) == 1) {
                                     break block4
                                    }
                                    if (($4_1 | 0) == 1) {
                                     break block5
                                    }
                                    HEAPF32[$21_1 + 4 >> 2] = HEAPF32[$3_1 + 4 >> 2] - HEAPF32[$23_1 + 4 >> 2];
                                    if ($5_1 >>> 0 <= 2) {
                                     break block4
                                    }
                                    if ($4_1 >>> 0 <= 2) {
                                     break block3
                                    }
                                    $26_1 = $13_1 + 60 | 0;
                                    HEAP32[$7_1 + 156 >> 2] = $21_1;
                                    HEAPF32[$21_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] - HEAPF32[$2_1 >> 2];
                                    HEAP32[$7_1 + 160 >> 2] = 3;
                                    HEAP32[$7_1 + 164 >> 2] = 3;
                                    HEAP32[$7_1 + 152 >> 2] = 3;
                                    HEAP32[$7_1 + 168 >> 2] = 1;
                                    $2_1 = HEAP32[$13_1 + 8 >> 2];
                                    switch (($2_1 >>> 0 <= 1 ? 1 : $2_1 - 2 | 0) - 1 | 0) {
                                    case 0:
                                     break block24;
                                    case 1:
                                     break block25;
                                    case 2:
                                     break block26;
                                    case 4:
                                     break block28;
                                    case 5:
                                     break block29;
                                    default:
                                     break block27;
                                    };
                                   }
                                   $12($2_1, $22_1, 1055172);
                                   wasm2js_trap();
                                  }
                                  $57_1 = HEAPF32[$13_1 + 52 >> 2];
                                  $29_1 = HEAPF32[$13_1 + 48 >> 2];
                                  $24_1 = HEAPF32[$13_1 + 44 >> 2];
                                  $5_1 = $82(12);
                                  if (!$5_1) {
                                   break block21
                                  }
                                  HEAPF32[$5_1 + 4 >> 2] = $29_1;
                                  HEAPF32[$5_1 >> 2] = $24_1;
                                  HEAPF32[$5_1 + 8 >> 2] = $57_1;
                                  HEAP32[$7_1 + 188 >> 2] = 1;
                                  HEAP32[$7_1 + 180 >> 2] = 3;
                                  HEAP32[$7_1 + 184 >> 2] = 3;
                                  HEAP32[$7_1 + 176 >> 2] = $5_1;
                                  HEAP32[$7_1 + 172 >> 2] = 3;
                                  $3_1 = $7_1 + 48 | 0;
                                  $18($3_1, $26_1, $7_1 + 172 | 0);
                                  $2_1 = $7_1 + 120 | 0;
                                  $23($2_1, $3_1, $7_1 + 152 | 0);
                                  $76($7_1 + 72 | 0, $15_1, $2_1);
                                  $3_1 = HEAP32[$7_1 + 60 >> 2];
                                  if (!$3_1) {
                                   break block4
                                  }
                                  $2_1 = HEAP32[$7_1 + 56 >> 2];
                                  if (!$2_1) {
                                   break block6
                                  }
                                  if (($3_1 | 0) == 1) {
                                   break block4
                                  }
                                  if (($2_1 | 0) == 1) {
                                   break block5
                                  }
                                  if ($3_1 >>> 0 <= 2) {
                                   break block4
                                  }
                                  if ($2_1 >>> 0 <= 2) {
                                   break block3
                                  }
                                  $4_1 = HEAP32[$7_1 + 52 >> 2];
                                  $51_1 = +HEAPF32[$4_1 >> 2];
                                  $28_1 = +HEAPF32[$4_1 + 4 >> 2];
                                  $18_1 = +HEAPF32[$4_1 + 8 >> 2];
                                  $3_1 = HEAP32[$7_1 + 104 >> 2];
                                  if (($3_1 | 0) == HEAP32[$7_1 + 96 >> 2]) {
                                   $77($7_1 + 96 | 0)
                                  }
                                  $2_1 = HEAP32[$7_1 + 100 >> 2] + Math_imul($3_1, 24) | 0;
                                  HEAPF64[$2_1 + 16 >> 3] = $18_1;
                                  HEAPF64[$2_1 + 8 >> 3] = $28_1;
                                  HEAPF64[$2_1 >> 3] = $51_1;
                                  HEAP32[$7_1 + 104 >> 2] = $3_1 + 1;
                                  if (HEAP32[$7_1 + 108 >> 2] == ($6_1 | 0)) {
                                   $71($7_1 + 108 | 0)
                                  }
                                  $17_1 = HEAP32[$7_1 + 112 >> 2];
                                  HEAP8[$17_1 + $6_1 | 0] = 0;
                                  $6_1 = $6_1 + 1 | 0;
                                  HEAP32[$7_1 + 116 >> 2] = $6_1;
                                  $2_1 = HEAP32[$7_1 + 120 >> 2];
                                  if ($2_1) {
                                   $4(HEAP32[$7_1 + 124 >> 2], $2_1 << 2)
                                  }
                                  $2_1 = HEAP32[$7_1 + 48 >> 2];
                                  if ($2_1) {
                                   $4($4_1, $2_1 << 2)
                                  }
                                  $15_1 = $15_1 + 1 | 0;
                                  $4($5_1, 12);
                                  break block27;
                                 }
                                 $57_1 = HEAPF32[$13_1 + 40 >> 2];
                                 $29_1 = HEAPF32[$13_1 + 36 >> 2];
                                 $24_1 = HEAPF32[$13_1 + 32 >> 2];
                                 $4_1 = $82(12);
                                 if (!$4_1) {
                                  break block21
                                 }
                                 HEAPF32[$4_1 + 4 >> 2] = $29_1;
                                 HEAPF32[$4_1 >> 2] = $24_1;
                                 HEAPF32[$4_1 + 8 >> 2] = $57_1;
                                 HEAP32[$7_1 + 64 >> 2] = 1;
                                 HEAP32[$7_1 + 56 >> 2] = 3;
                                 HEAP32[$7_1 + 60 >> 2] = 3;
                                 HEAP32[$7_1 + 52 >> 2] = $4_1;
                                 HEAP32[$7_1 + 48 >> 2] = 3;
                                 $2_1 = $7_1 + 120 | 0;
                                 $18($2_1, $26_1, $7_1 + 48 | 0);
                                 $76($7_1 + 72 | 0, $15_1, $2_1);
                                 $2_1 = HEAP32[$7_1 + 104 >> 2];
                                 if (($2_1 | 0) == HEAP32[$7_1 + 96 >> 2]) {
                                  $77($7_1 + 96 | 0)
                                 }
                                 $3_1 = HEAP32[$7_1 + 100 >> 2] + Math_imul($2_1, 24) | 0;
                                 HEAP32[$3_1 >> 2] = 0;
                                 HEAP32[$3_1 + 4 >> 2] = 0;
                                 HEAP32[$3_1 + 8 >> 2] = 0;
                                 HEAP32[$3_1 + 12 >> 2] = 0;
                                 HEAP32[$3_1 + 16 >> 2] = 0;
                                 HEAP32[$3_1 + 20 >> 2] = 0;
                                 HEAP32[$7_1 + 104 >> 2] = $2_1 + 1;
                                 if (HEAP32[$7_1 + 108 >> 2] == ($6_1 | 0)) {
                                  $71($7_1 + 108 | 0)
                                 }
                                 $17_1 = HEAP32[$7_1 + 112 >> 2];
                                 HEAP8[$17_1 + $6_1 | 0] = 1;
                                 $6_1 = $6_1 + 1 | 0;
                                 HEAP32[$7_1 + 116 >> 2] = $6_1;
                                 $2_1 = HEAP32[$7_1 + 120 >> 2];
                                 if ($2_1) {
                                  $4(HEAP32[$7_1 + 124 >> 2], $2_1 << 2)
                                 }
                                 $15_1 = $15_1 + 1 | 0;
                                 $4($4_1, 12);
                                 break block27;
                                }
                                $5_1 = $82(12);
                                if (!$5_1) {
                                 break block21
                                }
                                HEAP32[$5_1 >> 2] = 0;
                                HEAP32[$5_1 + 4 >> 2] = 0;
                                HEAP32[$5_1 + 8 >> 2] = 1065353216;
                                HEAP32[$7_1 + 188 >> 2] = 1;
                                HEAP32[$7_1 + 180 >> 2] = 3;
                                HEAP32[$7_1 + 184 >> 2] = 3;
                                HEAP32[$7_1 + 176 >> 2] = $5_1;
                                HEAP32[$7_1 + 172 >> 2] = 3;
                                $3_1 = $7_1 + 48 | 0;
                                $18($3_1, $26_1, $7_1 + 172 | 0);
                                $2_1 = $7_1 + 120 | 0;
                                $23($2_1, $3_1, $7_1 + 152 | 0);
                                $76($7_1 + 72 | 0, $15_1, $2_1);
                                $3_1 = HEAP32[$7_1 + 60 >> 2];
                                if (!$3_1) {
                                 break block4
                                }
                                $2_1 = HEAP32[$7_1 + 56 >> 2];
                                if (!$2_1) {
                                 break block6
                                }
                                if (($3_1 | 0) == 1) {
                                 break block4
                                }
                                if (($2_1 | 0) == 1) {
                                 break block5
                                }
                                if ($3_1 >>> 0 <= 2) {
                                 break block4
                                }
                                if ($2_1 >>> 0 <= 2) {
                                 break block3
                                }
                                $4_1 = HEAP32[$7_1 + 52 >> 2];
                                $51_1 = +HEAPF32[$4_1 >> 2];
                                $28_1 = +HEAPF32[$4_1 + 4 >> 2];
                                $18_1 = +HEAPF32[$4_1 + 8 >> 2];
                                $3_1 = HEAP32[$7_1 + 104 >> 2];
                                if (($3_1 | 0) == HEAP32[$7_1 + 96 >> 2]) {
                                 $77($7_1 + 96 | 0)
                                }
                                $2_1 = HEAP32[$7_1 + 100 >> 2] + Math_imul($3_1, 24) | 0;
                                HEAPF64[$2_1 + 16 >> 3] = $18_1;
                                HEAPF64[$2_1 + 8 >> 3] = $28_1;
                                HEAPF64[$2_1 >> 3] = $51_1;
                                HEAP32[$7_1 + 104 >> 2] = $3_1 + 1;
                                if (HEAP32[$7_1 + 108 >> 2] == ($6_1 | 0)) {
                                 $71($7_1 + 108 | 0)
                                }
                                $17_1 = HEAP32[$7_1 + 112 >> 2];
                                HEAP8[$17_1 + $6_1 | 0] = 0;
                                $6_1 = $6_1 + 1 | 0;
                                HEAP32[$7_1 + 116 >> 2] = $6_1;
                                $2_1 = HEAP32[$7_1 + 120 >> 2];
                                if ($2_1) {
                                 $4(HEAP32[$7_1 + 124 >> 2], $2_1 << 2)
                                }
                                $2_1 = HEAP32[$7_1 + 48 >> 2];
                                if ($2_1) {
                                 $4($4_1, $2_1 << 2)
                                }
                                $15_1 = $15_1 + 1 | 0;
                                $4($5_1, 12);
                                break block27;
                               }
                               $29_1 = HEAPF32[$13_1 + 36 >> 2];
                               $24_1 = HEAPF32[$13_1 + 32 >> 2];
                               $4_1 = $82(12);
                               if (!$4_1) {
                                break block21
                               }
                               HEAPF32[$4_1 + 4 >> 2] = $29_1;
                               HEAPF32[$4_1 >> 2] = $24_1;
                               HEAP32[$4_1 + 8 >> 2] = 0;
                               HEAP32[$7_1 + 64 >> 2] = 1;
                               HEAP32[$7_1 + 56 >> 2] = 3;
                               HEAP32[$7_1 + 60 >> 2] = 3;
                               HEAP32[$7_1 + 52 >> 2] = $4_1;
                               HEAP32[$7_1 + 48 >> 2] = 3;
                               $2_1 = $7_1 + 120 | 0;
                               $18($2_1, $26_1, $7_1 + 48 | 0);
                               $76($7_1 + 72 | 0, $15_1, $2_1);
                               $2_1 = HEAP32[$7_1 + 104 >> 2];
                               if (($2_1 | 0) == HEAP32[$7_1 + 96 >> 2]) {
                                $77($7_1 + 96 | 0)
                               }
                               $3_1 = HEAP32[$7_1 + 100 >> 2] + Math_imul($2_1, 24) | 0;
                               HEAP32[$3_1 >> 2] = 0;
                               HEAP32[$3_1 + 4 >> 2] = 0;
                               HEAP32[$3_1 + 8 >> 2] = 0;
                               HEAP32[$3_1 + 12 >> 2] = 0;
                               HEAP32[$3_1 + 16 >> 2] = 0;
                               HEAP32[$3_1 + 20 >> 2] = 0;
                               HEAP32[$7_1 + 104 >> 2] = $2_1 + 1;
                               if (HEAP32[$7_1 + 108 >> 2] == ($6_1 | 0)) {
                                $71($7_1 + 108 | 0);
                                $17_1 = HEAP32[$7_1 + 112 >> 2];
                               }
                               HEAP8[$6_1 + $17_1 | 0] = 1;
                               $6_1 = $6_1 + 1 | 0;
                               HEAP32[$7_1 + 116 >> 2] = $6_1;
                               $2_1 = HEAP32[$7_1 + 120 >> 2];
                               if ($2_1) {
                                $4(HEAP32[$7_1 + 124 >> 2], $2_1 << 2)
                               }
                               $15_1 = $15_1 + 1 | 0;
                               $4($4_1, 12);
                               break block27;
                              }
                              $4_1 = Math_imul($15_1, 3);
                              $3_1 = Math_imul($15_1, 24) + $35_1 | 0;
                              $11_1 = 0;
                              $16_1 = -72;
                              $5_1 = 1055136;
                              block33 : {
                               block30 : {
                                while (1) {
                                 $57_1 = HEAPF32[$5_1 + 8 >> 2];
                                 $29_1 = HEAPF32[$5_1 + 4 >> 2];
                                 $24_1 = HEAPF32[$5_1 >> 2];
                                 $19_1 = $82(12);
                                 if (!$19_1) {
                                  break block21
                                 }
                                 HEAPF32[$19_1 + 4 >> 2] = $29_1;
                                 HEAPF32[$19_1 >> 2] = $24_1;
                                 HEAPF32[$19_1 + 8 >> 2] = $57_1;
                                 HEAP32[$7_1 + 188 >> 2] = 1;
                                 HEAP32[$7_1 + 180 >> 2] = 3;
                                 HEAP32[$7_1 + 184 >> 2] = 3;
                                 HEAP32[$7_1 + 176 >> 2] = $19_1;
                                 HEAP32[$7_1 + 172 >> 2] = 3;
                                 $2_1 = $7_1 + 48 | 0;
                                 $18($2_1, $26_1, $7_1 + 172 | 0);
                                 $23($7_1 + 120 | 0, $2_1, $7_1 + 152 | 0);
                                 $13_1 = HEAP32[$7_1 + 132 >> 2];
                                 if (!$13_1) {
                                  break block4
                                 }
                                 $8_1 = HEAP32[$7_1 + 128 >> 2];
                                 if (!$8_1) {
                                  $20_1 = 0;
                                  break block30;
                                 }
                                 block32 : {
                                  block31 : {
                                   if ($4_1 >>> 0 >= $12_1 >>> 0) {
                                    break block31
                                   }
                                   $2_1 = $3_1 + $16_1 | 0;
                                   $27_1 = HEAP32[$7_1 + 124 >> 2];
                                   HEAPF64[$2_1 + 72 >> 3] = HEAPF32[$27_1 >> 2];
                                   if (($13_1 | 0) == 1) {
                                    break block4
                                   }
                                   $20_1 = 1;
                                   if (($8_1 | 0) == 1) {
                                    break block30
                                   }
                                   if ($12_1 >>> 0 > $4_1 + 1 >>> 0) {
                                    HEAPF64[$2_1 + 80 >> 3] = HEAPF32[$27_1 + 4 >> 2];
                                    if (($13_1 | 0) == 2) {
                                     break block4
                                    }
                                    $20_1 = 2;
                                    if (($8_1 | 0) == 2) {
                                     break block30
                                    }
                                    if ($12_1 >>> 0 > $4_1 + 2 >>> 0) {
                                     HEAPF64[$2_1 + 88 >> 3] = HEAPF32[$27_1 + 8 >> 2];
                                     $8_1 = HEAP32[$7_1 + 60 >> 2];
                                     if ($8_1) {
                                      break block32
                                     }
                                     break block4;
                                    }
                                    $4_1 = $4_1 + 2 | 0;
                                    break block31;
                                   }
                                   $4_1 = $4_1 + 1 | 0;
                                  }
                                  $12($4_1, $12_1, 1055348);
                                  wasm2js_trap();
                                 }
                                 $2_1 = HEAP32[$7_1 + 56 >> 2];
                                 if (!$2_1) {
                                  break block6
                                 }
                                 if (($8_1 | 0) == 1) {
                                  break block4
                                 }
                                 if (($2_1 | 0) == 1) {
                                  break block5
                                 }
                                 if ($8_1 >>> 0 <= 2) {
                                  break block4
                                 }
                                 if ($2_1 >>> 0 <= 2) {
                                  break block3
                                 }
                                 $13_1 = HEAP32[$7_1 + 52 >> 2];
                                 $51_1 = +HEAPF32[$13_1 >> 2];
                                 $28_1 = +HEAPF32[$13_1 + 4 >> 2];
                                 $18_1 = +HEAPF32[$13_1 + 8 >> 2];
                                 $8_1 = HEAP32[$7_1 + 104 >> 2];
                                 if (($8_1 | 0) == HEAP32[$7_1 + 96 >> 2]) {
                                  $77($7_1 + 96 | 0)
                                 }
                                 $2_1 = HEAP32[$7_1 + 100 >> 2] + Math_imul($8_1, 24) | 0;
                                 HEAPF64[$2_1 + 16 >> 3] = $18_1;
                                 HEAPF64[$2_1 + 8 >> 3] = $28_1;
                                 HEAPF64[$2_1 >> 3] = $51_1;
                                 HEAP32[$7_1 + 104 >> 2] = $8_1 + 1;
                                 $2_1 = $6_1 + $11_1 | 0;
                                 if (($2_1 | 0) == HEAP32[$7_1 + 108 >> 2]) {
                                  $71($7_1 + 108 | 0)
                                 }
                                 $17_1 = HEAP32[$7_1 + 112 >> 2];
                                 HEAP8[$2_1 + $17_1 | 0] = 0;
                                 HEAP32[$7_1 + 116 >> 2] = $2_1 + 1;
                                 $2_1 = HEAP32[$7_1 + 120 >> 2];
                                 if ($2_1) {
                                  $4($27_1, $2_1 << 2)
                                 }
                                 $2_1 = HEAP32[$7_1 + 48 >> 2];
                                 if ($2_1) {
                                  $4($13_1, $2_1 << 2)
                                 }
                                 $4($19_1, 12);
                                 $5_1 = $5_1 + 12 | 0;
                                 $4_1 = $4_1 + 3 | 0;
                                 $11_1 = $11_1 + 1 | 0;
                                 $16_1 = $16_1 + 24 | 0;
                                 if ($16_1) {
                                  continue
                                 }
                                 break;
                                };
                                break block33;
                               }
                               $12($20_1, $20_1, 1055504);
                               wasm2js_trap();
                              }
                              $15_1 = $11_1 + $15_1 | 0;
                              $6_1 = $6_1 + $11_1 | 0;
                             }
                             $4($21_1, 12);
                             $4($23_1, 12);
                             $14_1 = $14_1 + 4 | 0;
                             if (($64_1 | 0) != ($14_1 | 0)) {
                              continue
                             }
                             break;
                            };
                            $3_1 = HEAP32[$7_1 + 112 >> 2];
                            $4_1 = HEAP32[$7_1 + 108 >> 2];
                            $2_1 = HEAP32[$7_1 + 96 >> 2];
                            if ($2_1) {
                             $4(HEAP32[$7_1 + 100 >> 2], Math_imul($2_1, 24))
                            }
                            if ($4_1) {
                             $4($3_1, $4_1)
                            }
                            block40 : {
                             $54_1 = $82(24);
                             if ($54_1) {
                              HEAPF64[$54_1 >> 3] = HEAPF32[$46_1 >> 2];
                              HEAPF64[$54_1 + 8 >> 3] = HEAPF32[$46_1 + 4 >> 2];
                              HEAPF64[$54_1 + 16 >> 3] = HEAPF32[$46_1 + 8 >> 2];
                              $14_1 = Math_imul($9_1, 24);
                              if ($14_1 >>> 0 >= 2147483641) {
                               break block34
                              }
                              $51_1 = HEAPF64[$1_1 >> 3];
                              block35 : {
                               if (!$14_1) {
                                $8_1 = 8;
                                $13_1 = 0;
                                break block35;
                               }
                               $8_1 = $82($14_1);
                               if (!$8_1) {
                                break block19
                               }
                               $13_1 = $12_1;
                              }
                              $2_1 = $8_1;
                              block36 : {
                               switch ($12_1 | 0) {
                               default:
                                $2_1 = $14_1 - 8 | 0;
                                if ($2_1) {
                                 $113($8_1, 0, $2_1)
                                }
                                $2_1 = $2_1 + $8_1 | 0;
                               case 1:
                                HEAP32[$2_1 >> 2] = 0;
                                HEAP32[$2_1 + 4 >> 2] = 0;
                                break;
                               case 0:
                                break block36;
                               };
                              }
                              if ($9_1) {
                               $2_1 = 0;
                               $3_1 = $9_1;
                               $5_1 = $8_1;
                               $4_1 = $35_1;
                               while (1) {
                                if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                 break block39
                                }
                                HEAPF64[$5_1 >> 3] = HEAPF64[$4_1 >> 3];
                                $5_1 = $5_1 + 24 | 0;
                                $4_1 = $4_1 + 24 | 0;
                                $2_1 = $2_1 + 3 | 0;
                                $3_1 = $3_1 - 1 | 0;
                                if ($3_1) {
                                 continue
                                }
                                break;
                               };
                               $5_1 = $8_1 + 8 | 0;
                               $4_1 = $35_1 + 8 | 0;
                               $2_1 = 1;
                               $3_1 = $9_1;
                               while (1) {
                                if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                 break block39
                                }
                                HEAPF64[$5_1 >> 3] = HEAPF64[$4_1 >> 3];
                                $5_1 = $5_1 + 24 | 0;
                                $4_1 = $4_1 + 24 | 0;
                                $2_1 = $2_1 + 3 | 0;
                                $3_1 = $3_1 - 1 | 0;
                                if ($3_1) {
                                 continue
                                }
                                break;
                               };
                               $5_1 = $8_1 + 16 | 0;
                               $4_1 = $35_1 + 16 | 0;
                               $2_1 = 2;
                               $3_1 = $9_1;
                               while (1) {
                                if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                 break block39
                                }
                                HEAPF64[$5_1 >> 3] = HEAPF64[$4_1 >> 3];
                                $5_1 = $5_1 + 24 | 0;
                                $4_1 = $4_1 + 24 | 0;
                                $2_1 = $2_1 + 3 | 0;
                                $3_1 = $3_1 - 1 | 0;
                                if ($3_1) {
                                 continue
                                }
                                break;
                               };
                              }
                              $11_1 = $82(72);
                              if (!$11_1) {
                               break block40
                              }
                              HEAP32[$11_1 + 56 >> 2] = 0;
                              HEAP32[$11_1 + 60 >> 2] = 0;
                              HEAP32[$11_1 + 48 >> 2] = 0;
                              HEAP32[$11_1 + 52 >> 2] = 0;
                              HEAP32[$11_1 + 40 >> 2] = 0;
                              HEAP32[$11_1 + 44 >> 2] = 0;
                              HEAP32[$11_1 + 32 >> 2] = 0;
                              HEAP32[$11_1 + 36 >> 2] = 0;
                              HEAP32[$11_1 + 24 >> 2] = 0;
                              HEAP32[$11_1 + 28 >> 2] = 0;
                              HEAP32[$11_1 + 16 >> 2] = 0;
                              HEAP32[$11_1 + 20 >> 2] = 0;
                              HEAP32[$11_1 + 8 >> 2] = 0;
                              HEAP32[$11_1 + 12 >> 2] = 0;
                              HEAP32[$11_1 >> 2] = 0;
                              HEAP32[$11_1 + 4 >> 2] = 0;
                              $2_1 = $11_1 - -64 | 0;
                              HEAP32[$2_1 >> 2] = 0;
                              HEAP32[$2_1 + 4 >> 2] = 0;
                              $2_1 = 0;
                              $113($11_1, 0, 72);
                              block48 : {
                               if ($9_1) {
                                $3_1 = $9_1;
                                $5_1 = $8_1;
                                $4_1 = $35_1;
                                while (1) {
                                 if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                  break block39
                                 }
                                 $2_1 = $2_1 + 3 | 0;
                                 $25_1 = $25_1 + HEAPF64[$4_1 >> 3] * HEAPF64[$5_1 >> 3];
                                 $5_1 = $5_1 + 24 | 0;
                                 $4_1 = $4_1 + 24 | 0;
                                 $3_1 = $3_1 - 1 | 0;
                                 if ($3_1) {
                                  continue
                                 }
                                 break;
                                };
                                HEAPF64[$11_1 >> 3] = $25_1;
                                $5_1 = $8_1 + 8 | 0;
                                $25_1 = 0.0;
                                $2_1 = 0;
                                $3_1 = $9_1;
                                $4_1 = $35_1;
                                block44 : {
                                 block41 : {
                                  while (1) {
                                   if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                    break block39
                                   }
                                   if ($12_1 >>> 0 <= $2_1 + 1 >>> 0) {
                                    break block41
                                   }
                                   $2_1 = $2_1 + 3 | 0;
                                   $25_1 = $25_1 + HEAPF64[$4_1 >> 3] * HEAPF64[$5_1 >> 3];
                                   $4_1 = $4_1 + 24 | 0;
                                   $5_1 = $5_1 + 24 | 0;
                                   $3_1 = $3_1 - 1 | 0;
                                   if ($3_1) {
                                    continue
                                   }
                                   break;
                                  };
                                  HEAPF64[$11_1 + 24 >> 3] = $25_1;
                                  $5_1 = $8_1 + 16 | 0;
                                  $25_1 = 0.0;
                                  $2_1 = 0;
                                  $3_1 = $9_1;
                                  $4_1 = $35_1;
                                  block42 : {
                                   while (1) {
                                    if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                     break block39
                                    }
                                    if ($12_1 >>> 0 <= $2_1 + 2 >>> 0) {
                                     break block42
                                    }
                                    $2_1 = $2_1 + 3 | 0;
                                    $25_1 = $25_1 + HEAPF64[$4_1 >> 3] * HEAPF64[$5_1 >> 3];
                                    $4_1 = $4_1 + 24 | 0;
                                    $5_1 = $5_1 + 24 | 0;
                                    $3_1 = $3_1 - 1 | 0;
                                    if ($3_1) {
                                     continue
                                    }
                                    break;
                                   };
                                   HEAPF64[$11_1 + 48 >> 3] = $25_1;
                                   $5_1 = $35_1 + 8 | 0;
                                   $25_1 = 0.0;
                                   $2_1 = 0;
                                   $3_1 = $9_1;
                                   $4_1 = $8_1;
                                   block43 : {
                                    while (1) {
                                     if ($12_1 >>> 0 <= $2_1 + 1 >>> 0) {
                                      break block43
                                     }
                                     if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                      break block44
                                     }
                                     $2_1 = $2_1 + 3 | 0;
                                     $25_1 = $25_1 + HEAPF64[$5_1 >> 3] * HEAPF64[$4_1 >> 3];
                                     $5_1 = $5_1 + 24 | 0;
                                     $4_1 = $4_1 + 24 | 0;
                                     $3_1 = $3_1 - 1 | 0;
                                     if ($3_1) {
                                      continue
                                     }
                                     break;
                                    };
                                    HEAPF64[$11_1 + 8 >> 3] = $25_1;
                                    $5_1 = $35_1 + 8 | 0;
                                    $4_1 = $8_1 + 8 | 0;
                                    $25_1 = 0.0;
                                    $2_1 = 1;
                                    $3_1 = $9_1;
                                    while (1) {
                                     if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                      break block39
                                     }
                                     $2_1 = $2_1 + 3 | 0;
                                     $25_1 = $25_1 + HEAPF64[$5_1 >> 3] * HEAPF64[$4_1 >> 3];
                                     $5_1 = $5_1 + 24 | 0;
                                     $4_1 = $4_1 + 24 | 0;
                                     $3_1 = $3_1 - 1 | 0;
                                     if ($3_1) {
                                      continue
                                     }
                                     break;
                                    };
                                    HEAPF64[$11_1 + 32 >> 3] = $25_1;
                                    $5_1 = $35_1 + 8 | 0;
                                    $4_1 = $8_1 + 16 | 0;
                                    $25_1 = 0.0;
                                    $2_1 = 2;
                                    $3_1 = $9_1;
                                    block45 : {
                                     while (1) {
                                      if ($12_1 >>> 0 <= $2_1 - 1 >>> 0) {
                                       break block45
                                      }
                                      if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                       break block44
                                      }
                                      $2_1 = $2_1 + 3 | 0;
                                      $25_1 = $25_1 + HEAPF64[$5_1 >> 3] * HEAPF64[$4_1 >> 3];
                                      $5_1 = $5_1 + 24 | 0;
                                      $4_1 = $4_1 + 24 | 0;
                                      $3_1 = $3_1 - 1 | 0;
                                      if ($3_1) {
                                       continue
                                      }
                                      break;
                                     };
                                     HEAPF64[$11_1 + 56 >> 3] = $25_1;
                                     $5_1 = $35_1 + 16 | 0;
                                     $25_1 = 0.0;
                                     $2_1 = 0;
                                     $3_1 = $9_1;
                                     $4_1 = $8_1;
                                     block46 : {
                                      while (1) {
                                       if ($12_1 >>> 0 <= $2_1 + 2 >>> 0) {
                                        break block46
                                       }
                                       if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                        break block44
                                       }
                                       $2_1 = $2_1 + 3 | 0;
                                       $25_1 = $25_1 + HEAPF64[$5_1 >> 3] * HEAPF64[$4_1 >> 3];
                                       $5_1 = $5_1 + 24 | 0;
                                       $4_1 = $4_1 + 24 | 0;
                                       $3_1 = $3_1 - 1 | 0;
                                       if ($3_1) {
                                        continue
                                       }
                                       break;
                                      };
                                      HEAPF64[$11_1 + 16 >> 3] = $25_1;
                                      $5_1 = $35_1 + 16 | 0;
                                      $4_1 = $8_1 + 8 | 0;
                                      $25_1 = 0.0;
                                      $3_1 = $9_1;
                                      $2_1 = 1;
                                      block47 : {
                                       while (1) {
                                        if ($12_1 >>> 0 <= $2_1 + 1 >>> 0) {
                                         break block47
                                        }
                                        if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                         break block44
                                        }
                                        $2_1 = $2_1 + 3 | 0;
                                        $25_1 = $25_1 + HEAPF64[$5_1 >> 3] * HEAPF64[$4_1 >> 3];
                                        $5_1 = $5_1 + 24 | 0;
                                        $4_1 = $4_1 + 24 | 0;
                                        $3_1 = $3_1 - 1 | 0;
                                        if ($3_1) {
                                         continue
                                        }
                                        break;
                                       };
                                       HEAPF64[$11_1 + 40 >> 3] = $25_1;
                                       $5_1 = $35_1 + 16 | 0;
                                       $4_1 = $8_1 + 16 | 0;
                                       $25_1 = 0.0;
                                       $2_1 = 2;
                                       $3_1 = $9_1;
                                       while (1) {
                                        if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                         break block39
                                        }
                                        $2_1 = $2_1 + 3 | 0;
                                        $25_1 = $25_1 + HEAPF64[$5_1 >> 3] * HEAPF64[$4_1 >> 3];
                                        $5_1 = $5_1 + 24 | 0;
                                        $4_1 = $4_1 + 24 | 0;
                                        $3_1 = $3_1 - 1 | 0;
                                        if ($3_1) {
                                         continue
                                        }
                                        break;
                                       };
                                       break block48;
                                      }
                                      $2_1 = $2_1 + 1 | 0;
                                      break block39;
                                     }
                                     $2_1 = $2_1 + 2 | 0;
                                     break block39;
                                    }
                                    $2_1 = $2_1 - 1 | 0;
                                    break block39;
                                   }
                                   $2_1 = $2_1 + 1 | 0;
                                   break block39;
                                  }
                                  $2_1 = $2_1 + 2 | 0;
                                  break block44;
                                 }
                                 $2_1 = $2_1 + 1 | 0;
                                }
                                break block39;
                               }
                               HEAP32[$11_1 + 48 >> 2] = 0;
                               HEAP32[$11_1 + 52 >> 2] = 0;
                               HEAP32[$11_1 + 24 >> 2] = 0;
                               HEAP32[$11_1 + 28 >> 2] = 0;
                               HEAP32[$11_1 >> 2] = 0;
                               HEAP32[$11_1 + 4 >> 2] = 0;
                               HEAP32[$11_1 + 56 >> 2] = 0;
                               HEAP32[$11_1 + 60 >> 2] = 0;
                               HEAP32[$11_1 + 32 >> 2] = 0;
                               HEAP32[$11_1 + 36 >> 2] = 0;
                               HEAP32[$11_1 + 8 >> 2] = 0;
                               HEAP32[$11_1 + 12 >> 2] = 0;
                               HEAP32[$11_1 + 40 >> 2] = 0;
                               HEAP32[$11_1 + 44 >> 2] = 0;
                               HEAP32[$11_1 + 16 >> 2] = 0;
                               HEAP32[$11_1 + 20 >> 2] = 0;
                              }
                              HEAPF64[$11_1 + 64 >> 3] = $25_1;
                              if (!($51_1 > 0.0)) {
                               break block49
                              }
                              HEAPF64[$11_1 >> 3] = $51_1 + HEAPF64[$11_1 >> 3];
                              HEAPF64[$11_1 + 32 >> 3] = $51_1 + HEAPF64[$11_1 + 32 >> 3];
                              HEAPF64[$11_1 + 64 >> 3] = $51_1 + HEAPF64[$11_1 + 64 >> 3];
                              break block49;
                             }
                             break block19;
                            }
                            break block19;
                           }
                           break block34;
                          }
                          break block19;
                         }
                         break block34;
                        }
                        $12($9_1, $22_1, 1054560);
                        wasm2js_trap();
                       }
                       $12($9_1, $22_1, 1054528);
                       wasm2js_trap();
                      }
                      block69 : {
                       block72 : {
                        block68 : {
                         block70 : {
                          $10_1 = $82(72);
                          if ($10_1) {
                           $2_1 = $10_1 - -64 | 0;
                           HEAP32[$2_1 >> 2] = 0;
                           HEAP32[$2_1 + 4 >> 2] = 0;
                           $113($10_1, 0, 72);
                           block62 : {
                            block64 : {
                             block63 : {
                              block60 : {
                               block58 : {
                                block52 : {
                                 block61 : {
                                  block53 : {
                                   block51 : {
                                    $18_1 = HEAPF64[$11_1 >> 3];
                                    block50 : {
                                     if ($18_1 <= 0.0) {
                                      break block50
                                     }
                                     $18_1 = Math_sqrt($18_1);
                                     HEAPF64[$10_1 >> 3] = $18_1;
                                     $18_1 = HEAPF64[$11_1 + 8 >> 3] / $18_1;
                                     HEAPF64[$10_1 + 8 >> 3] = $18_1;
                                     $18_1 = HEAPF64[$11_1 + 32 >> 3] - $18_1 * $18_1;
                                     if ($18_1 <= 0.0) {
                                      break block50
                                     }
                                     HEAPF64[$10_1 + 32 >> 3] = Math_sqrt($18_1);
                                     $18_1 = HEAPF64[$10_1 >> 3];
                                     if ($18_1 == 0.0) {
                                      break block50
                                     }
                                     $28_1 = HEAPF64[$11_1 + 16 >> 3] / $18_1;
                                     HEAPF64[$10_1 + 16 >> 3] = $28_1;
                                     $18_1 = HEAPF64[$10_1 + 32 >> 3];
                                     if ($18_1 == 0.0) {
                                      break block50
                                     }
                                     $28_1 = (HEAPF64[$11_1 + 40 >> 3] - $28_1 * HEAPF64[$10_1 + 8 >> 3]) / $18_1;
                                     HEAPF64[$10_1 + 40 >> 3] = $28_1;
                                     $18_1 = HEAPF64[$10_1 + 16 >> 3];
                                     $18_1 = HEAPF64[$11_1 + 64 >> 3] - $18_1 * $18_1 - $28_1 * $28_1;
                                     if (!($18_1 <= 0.0)) {
                                      break block51
                                     }
                                    }
                                    $4($10_1, 72);
                                    $4($11_1, 72);
                                    if (!$13_1) {
                                     break block52
                                    }
                                    $19_1 = -1;
                                    $6_1 = 1;
                                    break block53;
                                   }
                                   HEAPF64[$10_1 + 64 >> 3] = Math_sqrt($18_1);
                                   $2_1 = $82(24);
                                   if (!$2_1) {
                                    break block19
                                   }
                                   $28_1 = HEAPF64[$54_1 >> 3] / HEAPF64[$10_1 >> 3];
                                   HEAPF64[$2_1 >> 3] = $28_1;
                                   $18_1 = (HEAPF64[$54_1 + 8 >> 3] - HEAPF64[$10_1 + 8 >> 3] * $28_1) / HEAPF64[$10_1 + 32 >> 3];
                                   HEAPF64[$2_1 + 8 >> 3] = $18_1;
                                   HEAPF64[$2_1 + 16 >> 3] = (HEAPF64[$54_1 + 16 >> 3] - HEAPF64[$10_1 + 16 >> 3] * $28_1 - HEAPF64[$10_1 + 40 >> 3] * $18_1) / HEAPF64[$10_1 + 64 >> 3];
                                   $27_1 = $82(24);
                                   if (!$27_1) {
                                    break block19
                                   }
                                   $28_1 = HEAPF64[$2_1 + 16 >> 3] / HEAPF64[$10_1 + 64 >> 3];
                                   HEAPF64[$27_1 + 16 >> 3] = $28_1;
                                   $18_1 = (HEAPF64[$2_1 + 8 >> 3] - HEAPF64[$10_1 + 40 >> 3] * $28_1) / HEAPF64[$10_1 + 32 >> 3];
                                   HEAPF64[$27_1 + 8 >> 3] = $18_1;
                                   HEAPF64[$27_1 >> 3] = (HEAPF64[$2_1 >> 3] - HEAPF64[$10_1 + 16 >> 3] * $28_1 - HEAPF64[$10_1 + 8 >> 3] * $18_1) / HEAPF64[$10_1 >> 3];
                                   $4($2_1, 24);
                                   $3_1 = $9_1 << 3;
                                   if ($3_1 >>> 0 >= 2147483641) {
                                    break block34
                                   }
                                   block54 : {
                                    if (!$3_1) {
                                     $6_1 = 8;
                                     $19_1 = 0;
                                     break block54;
                                    }
                                    $6_1 = $82($3_1);
                                    if (!$6_1) {
                                     break block19
                                    }
                                    $19_1 = $9_1;
                                   }
                                   $4_1 = $6_1;
                                   block55 : {
                                    switch ($9_1 | 0) {
                                    default:
                                     $2_1 = $3_1 - 8 | 0;
                                     if ($2_1) {
                                      $113($6_1, 0, $2_1)
                                     }
                                     $4_1 = $2_1 + $6_1 | 0;
                                    case 1:
                                     HEAP32[$4_1 >> 2] = 0;
                                     HEAP32[$4_1 + 4 >> 2] = 0;
                                     if ($3_1) {
                                      $113($6_1, 0, $3_1)
                                     }
                                     $15_1 = $9_1;
                                     $5_1 = 1;
                                     $4_1 = $35_1;
                                     $16_1 = $6_1;
                                     while (1) {
                                      if ($12_1 >>> 0 <= $5_1 - 1 >>> 0) {
                                       break block58
                                      }
                                      if ($5_1 >>> 0 >= $12_1 >>> 0) {
                                       break block59
                                      }
                                      if ($12_1 >>> 0 <= $5_1 + 1 >>> 0) {
                                       break block60
                                      }
                                      HEAPF64[$16_1 >> 3] = HEAPF64[$4_1 >> 3] * HEAPF64[$27_1 >> 3] + 0.0 + HEAPF64[$4_1 + 8 >> 3] * HEAPF64[$27_1 + 8 >> 3] + HEAPF64[$4_1 + 16 >> 3] * HEAPF64[$27_1 + 16 >> 3];
                                      $5_1 = $5_1 + 3 | 0;
                                      $4_1 = $4_1 + 24 | 0;
                                      $16_1 = $16_1 + 8 | 0;
                                      $15_1 = $15_1 - 1 | 0;
                                      if ($15_1) {
                                       continue
                                      }
                                      break;
                                     };
                                     break;
                                    case 0:
                                     break block55;
                                    };
                                   }
                                   $4($27_1, 24);
                                   $4($10_1, 72);
                                   $4($11_1, 72);
                                   if (!$13_1) {
                                    break block61
                                   }
                                  }
                                  $4($8_1, $13_1 << 3);
                                 }
                                 if (($19_1 | 0) != -1) {
                                  break block62
                                 }
                                }
                                if ($14_1) {
                                 break block63
                                }
                                $20_1 = 8;
                                $2_1 = 0;
                                break block64;
                               }
                               $5_1 = $5_1 - 1 | 0;
                               break block59;
                              }
                              $5_1 = $5_1 + 1 | 0;
                              break block59;
                             }
                             $20_1 = $82($14_1);
                             if (!$20_1) {
                              break block19
                             }
                             $2_1 = $12_1;
                            }
                            $55_1 = $2_1;
                            $2_1 = $20_1;
                            block65 : {
                             switch ($12_1 | 0) {
                             default:
                              $2_1 = $14_1 - 8 | 0;
                              if ($2_1) {
                               $113($20_1, 0, $2_1)
                              }
                              $2_1 = $2_1 + $20_1 | 0;
                             case 1:
                              HEAP32[$2_1 >> 2] = 0;
                              HEAP32[$2_1 + 4 >> 2] = 0;
                              break;
                             case 0:
                              break block65;
                             };
                            }
                            if (!$9_1) {
                             break block68
                            }
                            $2_1 = 0;
                            $3_1 = $9_1;
                            $5_1 = $20_1;
                            $4_1 = $35_1;
                            while (1) {
                             if ($2_1 >>> 0 >= $12_1 >>> 0) {
                              break block69
                             }
                             HEAPF64[$5_1 >> 3] = HEAPF64[$4_1 >> 3];
                             $5_1 = $5_1 + 24 | 0;
                             $4_1 = $4_1 + 24 | 0;
                             $2_1 = $2_1 + 3 | 0;
                             $3_1 = $3_1 - 1 | 0;
                             if ($3_1) {
                              continue
                             }
                             break;
                            };
                            $5_1 = $20_1 + 8 | 0;
                            $4_1 = $35_1 + 8 | 0;
                            $2_1 = 1;
                            $3_1 = $9_1;
                            break block70;
                           }
                           $2_1 = $9_1 << 2;
                           if ($2_1 >>> 0 >= 2147483645) {
                            break block34
                           }
                           block71 : {
                            if (!$2_1) {
                             $27_1 = 4;
                             break block71;
                            }
                            $43_1 = $9_1;
                            $27_1 = $82($2_1);
                            if (!$27_1) {
                             break block21
                            }
                           }
                           if ($9_1) {
                            $2_1 = $27_1;
                            $5_1 = $6_1;
                            $4_1 = $9_1;
                            while (1) {
                             HEAPF32[$2_1 >> 2] = HEAPF64[$5_1 >> 3];
                             $2_1 = $2_1 + 4 | 0;
                             $5_1 = $5_1 + 8 | 0;
                             $4_1 = $4_1 - 1 | 0;
                             if ($4_1) {
                              continue
                             }
                             break;
                            };
                           }
                           break block72;
                          }
                          break block19;
                         }
                         while (1) {
                          if ($2_1 >>> 0 >= $12_1 >>> 0) {
                           break block69
                          }
                          HEAPF64[$5_1 >> 3] = HEAPF64[$4_1 >> 3];
                          $5_1 = $5_1 + 24 | 0;
                          $4_1 = $4_1 + 24 | 0;
                          $2_1 = $2_1 + 3 | 0;
                          $3_1 = $3_1 - 1 | 0;
                          if ($3_1) {
                           continue
                          }
                          break;
                         };
                         $5_1 = $20_1 + 16 | 0;
                         $4_1 = $35_1 + 16 | 0;
                         $2_1 = 2;
                         $3_1 = $9_1;
                         while (1) {
                          if ($2_1 >>> 0 >= $12_1 >>> 0) {
                           break block69
                          }
                          HEAPF64[$5_1 >> 3] = HEAPF64[$4_1 >> 3];
                          $5_1 = $5_1 + 24 | 0;
                          $4_1 = $4_1 + 24 | 0;
                          $2_1 = $2_1 + 3 | 0;
                          $3_1 = $3_1 - 1 | 0;
                          if ($3_1) {
                           continue
                          }
                          break;
                         };
                        }
                        $30_1 = Math_imul($9_1, $9_1);
                        if ($30_1 >>> 0 > 536870911) {
                         break block34
                        }
                        $3_1 = $30_1 << 3;
                        if ($3_1 >>> 0 >= 2147483641) {
                         break block34
                        }
                        block73 : {
                         if (!$3_1) {
                          $22_1 = 8;
                          $2_1 = 0;
                          break block73;
                         }
                         $22_1 = $82($3_1);
                         if (!$22_1) {
                          break block19
                         }
                         $2_1 = $30_1;
                        }
                        $58_1 = $2_1;
                        $5_1 = $22_1;
                        block74 : {
                         block75 : {
                          switch ($30_1 | 0) {
                          default:
                           $2_1 = $3_1 - 8 | 0;
                           if ($2_1) {
                            $113($22_1, 0, $2_1)
                           }
                           $5_1 = $2_1 + $22_1 | 0;
                           break;
                          case 0:
                           break block74;
                          case 1:
                           break block75;
                          };
                         }
                         HEAP32[$5_1 >> 2] = 0;
                         HEAP32[$5_1 + 4 >> 2] = 0;
                         if (!$3_1) {
                          break block74
                         }
                         $113($22_1, 0, $3_1);
                        }
                        block129 : {
                         block84 : {
                          block79 : {
                           if ($9_1) {
                            $6_1 = $9_1 + 1 | 0;
                            $3_1 = $6_1 << 3;
                            $2_1 = 0;
                            $5_1 = $22_1;
                            $4_1 = $9_1;
                            while (1) {
                             if ($2_1 >>> 0 >= $30_1 >>> 0) {
                              break block77
                             }
                             HEAP32[$5_1 >> 2] = 0;
                             HEAP32[$5_1 + 4 >> 2] = 1072693248;
                             $5_1 = $3_1 + $5_1 | 0;
                             $2_1 = $2_1 + $6_1 | 0;
                             $4_1 = $4_1 - 1 | 0;
                             if ($4_1) {
                              continue
                             }
                             break;
                            };
                           }
                           $41_1 = $9_1 << 3;
                           if ($41_1 >>> 0 >= 2147483641) {
                            break block34
                           }
                           block78 : {
                            if (!$41_1) {
                             $31_1 = 8;
                             $2_1 = 0;
                             break block78;
                            }
                            $31_1 = $82($41_1);
                            if (!$31_1) {
                             break block19
                            }
                            $2_1 = $9_1;
                           }
                           $48_1 = $2_1;
                           $2_1 = $31_1;
                           block80 : {
                            switch ($9_1 | 0) {
                            default:
                             $2_1 = $41_1 - 8 | 0;
                             if ($2_1) {
                              $113($31_1, 0, $2_1)
                             }
                             $2_1 = $2_1 + $31_1 | 0;
                             break;
                            case 0:
                             break block79;
                            case 1:
                             break block80;
                            };
                           }
                           HEAP32[$2_1 >> 2] = 0;
                           HEAP32[$2_1 + 4 >> 2] = 0;
                           $4_1 = 0;
                           $8_1 = !$41_1;
                           if (!$8_1) {
                            $113($31_1, 0, $41_1)
                           }
                           $5_1 = $9_1 & 7;
                           block82 : {
                            if ($9_1 - 1 >>> 0 >= 7) {
                             $6_1 = $9_1 & 268435448;
                             $2_1 = $31_1;
                             while (1) {
                              HEAP32[$2_1 >> 2] = 0;
                              HEAP32[$2_1 + 4 >> 2] = 1072693248;
                              $3_1 = $2_1 + 56 | 0;
                              HEAP32[$3_1 >> 2] = 0;
                              HEAP32[$3_1 + 4 >> 2] = 1072693248;
                              $3_1 = $2_1 + 48 | 0;
                              HEAP32[$3_1 >> 2] = 0;
                              HEAP32[$3_1 + 4 >> 2] = 1072693248;
                              $3_1 = $2_1 + 40 | 0;
                              HEAP32[$3_1 >> 2] = 0;
                              HEAP32[$3_1 + 4 >> 2] = 1072693248;
                              $3_1 = $2_1 + 32 | 0;
                              HEAP32[$3_1 >> 2] = 0;
                              HEAP32[$3_1 + 4 >> 2] = 1072693248;
                              $3_1 = $2_1 + 24 | 0;
                              HEAP32[$3_1 >> 2] = 0;
                              HEAP32[$3_1 + 4 >> 2] = 1072693248;
                              $3_1 = $2_1 + 16 | 0;
                              HEAP32[$3_1 >> 2] = 0;
                              HEAP32[$3_1 + 4 >> 2] = 1072693248;
                              $3_1 = $2_1 + 8 | 0;
                              HEAP32[$3_1 >> 2] = 0;
                              HEAP32[$3_1 + 4 >> 2] = 1072693248;
                              $2_1 = $2_1 - -64 | 0;
                              $4_1 = $4_1 + 8 | 0;
                              if (($6_1 | 0) != ($4_1 | 0)) {
                               continue
                              }
                              break;
                             };
                             if (!$5_1) {
                              break block82
                             }
                            }
                            $2_1 = ($4_1 << 3) + $31_1 | 0;
                            while (1) {
                             HEAP32[$2_1 >> 2] = 0;
                             HEAP32[$2_1 + 4 >> 2] = 1072693248;
                             $2_1 = $2_1 + 8 | 0;
                             $5_1 = $5_1 - 1 | 0;
                             if ($5_1) {
                              continue
                             }
                             break;
                            };
                           }
                           block83 : {
                            if (!$41_1) {
                             $40_1 = 8;
                             $2_1 = 0;
                             break block83;
                            }
                            $40_1 = $82($41_1);
                            if (!$40_1) {
                             break block19
                            }
                            $2_1 = $9_1;
                           }
                           $37_1 = $2_1;
                           $2_1 = $40_1;
                           block85 : {
                            switch ($9_1 | 0) {
                            default:
                             $2_1 = $41_1 - 8 | 0;
                             if ($2_1) {
                              $113($40_1, 0, $2_1)
                             }
                             $2_1 = $2_1 + $40_1 | 0;
                             break;
                            case 0:
                             break block84;
                            case 1:
                             break block85;
                            };
                           }
                           HEAP32[$2_1 >> 2] = 0;
                           HEAP32[$2_1 + 4 >> 2] = 0;
                           $4_1 = 0;
                           if (!$8_1) {
                            $113($40_1, 0, $41_1)
                           }
                           $32_1 = $20_1 + 32 | 0;
                           $27_1 = $40_1 + 8 | 0;
                           $6_1 = $20_1 + 24 | 0;
                           $23_1 = 4;
                           $36_1 = $9_1 - 1 | 0;
                           $15_1 = $36_1;
                           $10_1 = 3;
                           $11_1 = $20_1;
                           $13_1 = 0;
                           while (1) {
                            $19_1 = $4_1 << 3;
                            HEAPF64[$19_1 + $40_1 >> 3] = $52_1 * $42_1;
                            $3_1 = $4_1 + 1 | 0;
                            block92 : {
                             block91 : {
                              if ($4_1 >>> 0 <= 2) {
                               $42_1 = 0.0;
                               $2_1 = -3;
                               $5_1 = $11_1;
                               while (1) {
                                $8_1 = ($2_1 + $13_1 | 0) + 3 | 0;
                                if ($12_1 >>> 0 <= $8_1 >>> 0) {
                                 break block87
                                }
                                $42_1 = $42_1 + Math_abs(HEAPF64[$5_1 >> 3]);
                                $5_1 = $5_1 + 8 | 0;
                                $2_1 = $2_1 + 1 | 0;
                                if ($4_1 + $2_1 | 0) {
                                 continue
                                }
                                break;
                               };
                               $59_1 = 0.0;
                               block90 : {
                                if ($42_1 != 0.0) {
                                 $52_1 = 0.0;
                                 $5_1 = 0;
                                 $2_1 = $11_1;
                                 while (1) {
                                  $8_1 = $5_1 + $13_1 | 0;
                                  if ($12_1 >>> 0 <= $8_1 >>> 0) {
                                   break block87
                                  }
                                  $18_1 = HEAPF64[$2_1 >> 3] / $42_1;
                                  HEAPF64[$2_1 >> 3] = $18_1;
                                  $2_1 = $2_1 + 8 | 0;
                                  $52_1 = $52_1 + $18_1 * $18_1;
                                  $5_1 = $5_1 + 1 | 0;
                                  if (($5_1 + $4_1 | 0) != 3) {
                                   continue
                                  }
                                  break;
                                 };
                                 $2_1 = $4_1 << 2;
                                 if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                  break block39
                                 }
                                 $18_1 = Math_abs(Math_sqrt($52_1));
                                 $2_1 = ($2_1 << 3) + $20_1 | 0;
                                 $28_1 = HEAPF64[$2_1 >> 3];
                                 $18_1 = $28_1 > 0.0 ? $18_1 : -$18_1;
                                 HEAPF64[$2_1 >> 3] = $28_1 + $18_1;
                                 $59_1 = -$18_1;
                                 if ($3_1 >>> 0 < $9_1 >>> 0) {
                                  $28_1 = $28_1 * $59_1 - $52_1;
                                  $21_1 = $6_1;
                                  $8_1 = $10_1;
                                  $17_1 = $3_1;
                                  while (1) {
                                   $17_1 = $17_1 + 1 | 0;
                                   $25_1 = 0.0;
                                   $5_1 = 0;
                                   $2_1 = 0;
                                   while (1) {
                                    $16_1 = $2_1 + $13_1 | 0;
                                    if ($12_1 >>> 0 <= $16_1 >>> 0) {
                                     break block88
                                    }
                                    $16_1 = $2_1 + $8_1 | 0;
                                    if ($12_1 >>> 0 <= $16_1 >>> 0) {
                                     break block88
                                    }
                                    $25_1 = $25_1 + HEAPF64[$5_1 + $11_1 >> 3] * HEAPF64[$5_1 + $21_1 >> 3];
                                    $5_1 = $5_1 + 8 | 0;
                                    $2_1 = $2_1 + 1 | 0;
                                    if (($4_1 + $2_1 | 0) != 3) {
                                     continue
                                    }
                                    break;
                                   };
                                   $18_1 = $25_1 / $28_1;
                                   $5_1 = 0;
                                   $2_1 = 0;
                                   block89 : {
                                    while (1) {
                                     $16_1 = $2_1 + $8_1 | 0;
                                     if ($12_1 >>> 0 > $16_1 >>> 0) {
                                      $16_1 = $2_1 + $13_1 | 0;
                                      if ($12_1 >>> 0 <= $16_1 >>> 0) {
                                       break block88
                                      }
                                      $14_1 = $5_1 + $21_1 | 0;
                                      HEAPF64[$14_1 >> 3] = HEAPF64[$14_1 >> 3] + $18_1 * HEAPF64[$5_1 + $11_1 >> 3];
                                      $5_1 = $5_1 + 8 | 0;
                                      $2_1 = $2_1 + 1 | 0;
                                      if (($4_1 + $2_1 | 0) != 3) {
                                       continue
                                      }
                                      break block89;
                                     }
                                     break;
                                    };
                                    break block88;
                                   }
                                   $21_1 = $21_1 + 24 | 0;
                                   $8_1 = $8_1 + 3 | 0;
                                   if (($9_1 | 0) != ($17_1 | 0)) {
                                    continue
                                   }
                                   break;
                                  };
                                 }
                                 $5_1 = 0;
                                 $2_1 = $11_1;
                                 while (1) {
                                  $8_1 = $5_1 + $13_1 | 0;
                                  if ($12_1 >>> 0 <= $8_1 >>> 0) {
                                   break block90
                                  }
                                  HEAPF64[$2_1 >> 3] = $42_1 * HEAPF64[$2_1 >> 3];
                                  $2_1 = $2_1 + 8 | 0;
                                  $5_1 = $5_1 + 1 | 0;
                                  if (($5_1 + $4_1 | 0) != 3) {
                                   continue
                                  }
                                  break;
                                 };
                                }
                                block94 : {
                                 if ($4_1 >>> 0 < $9_1 >>> 0) {
                                  HEAPF64[$19_1 + $31_1 >> 3] = $42_1 * $59_1;
                                  $52_1 = 0.0;
                                  if (($4_1 | 0) == ($36_1 | 0)) {
                                   break block91
                                  }
                                  $42_1 = 0.0;
                                  if ($3_1 >>> 0 >= $9_1 >>> 0) {
                                   break block92
                                  }
                                  $5_1 = $6_1;
                                  $2_1 = $10_1;
                                  $8_1 = $15_1;
                                  block93 : {
                                   while (1) {
                                    if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                     break block93
                                    }
                                    $2_1 = $2_1 + 3 | 0;
                                    $42_1 = $42_1 + Math_abs(HEAPF64[$5_1 >> 3]);
                                    $5_1 = $5_1 + 24 | 0;
                                    $8_1 = $8_1 - 1 | 0;
                                    if ($8_1) {
                                     continue
                                    }
                                    break;
                                   };
                                   if ($42_1 == 0.0) {
                                    break block92
                                   }
                                   $59_1 = 0.0;
                                   $8_1 = 0;
                                   $2_1 = $6_1;
                                   $5_1 = $10_1;
                                   while (1) {
                                    if ($5_1 >>> 0 >= $12_1 >>> 0) {
                                     break block59
                                    }
                                    $18_1 = HEAPF64[$2_1 >> 3] / $42_1;
                                    HEAPF64[$2_1 >> 3] = $18_1;
                                    $2_1 = $2_1 + 24 | 0;
                                    $5_1 = $5_1 + 3 | 0;
                                    $59_1 = $59_1 + $18_1 * $18_1;
                                    $8_1 = $8_1 + 1 | 0;
                                    if (($15_1 | 0) != ($8_1 | 0)) {
                                     continue
                                    }
                                    break;
                                   };
                                   $2_1 = Math_imul($3_1, 3) + $4_1 | 0;
                                   if ($12_1 >>> 0 > $2_1 >>> 0) {
                                    break block94
                                   }
                                   break block39;
                                  }
                                  break block39;
                                 }
                                 break block95;
                                }
                                $18_1 = Math_abs(Math_sqrt($59_1));
                                $2_1 = ($2_1 << 3) + $20_1 | 0;
                                $28_1 = HEAPF64[$2_1 >> 3];
                                $18_1 = $28_1 > 0.0 ? $18_1 : -$18_1;
                                HEAPF64[$2_1 >> 3] = $28_1 + $18_1;
                                $52_1 = -$18_1;
                                $18_1 = $28_1 * $52_1 - $59_1;
                                $21_1 = 0;
                                $5_1 = $6_1;
                                $2_1 = $10_1;
                                $8_1 = $27_1;
                                block96 : {
                                 while (1) {
                                  if ($2_1 >>> 0 < $12_1 >>> 0) {
                                   HEAPF64[$8_1 >> 3] = HEAPF64[$5_1 >> 3] / $18_1;
                                   $5_1 = $5_1 + 24 | 0;
                                   $2_1 = $2_1 + 3 | 0;
                                   $8_1 = $8_1 + 8 | 0;
                                   $21_1 = $21_1 + 1 | 0;
                                   if (($21_1 | 0) != ($15_1 | 0)) {
                                    continue
                                   }
                                   break block96;
                                  }
                                  break;
                                 };
                                 break block39;
                                }
                                $17_1 = $32_1;
                                $16_1 = $23_1;
                                $19_1 = $3_1;
                                if (($4_1 | 0) != 2) {
                                 while (1) {
                                  $19_1 = $19_1 + 1 | 0;
                                  $25_1 = 0.0;
                                  $8_1 = 0;
                                  $5_1 = 0;
                                  $2_1 = 0;
                                  while (1) {
                                   $4_1 = $2_1 + $16_1 | 0;
                                   if ($12_1 >>> 0 <= $4_1 >>> 0) {
                                    break block97
                                   }
                                   $4_1 = $2_1 + $10_1 | 0;
                                   if ($12_1 >>> 0 <= $4_1 >>> 0) {
                                    break block97
                                   }
                                   $25_1 = $25_1 + HEAPF64[$5_1 + $17_1 >> 3] * HEAPF64[$5_1 + $6_1 >> 3];
                                   $5_1 = $5_1 + 24 | 0;
                                   $2_1 = $2_1 + 3 | 0;
                                   $8_1 = $8_1 + 1 | 0;
                                   if (($15_1 | 0) != ($8_1 | 0)) {
                                    continue
                                   }
                                   break;
                                  };
                                  $21_1 = 0;
                                  $2_1 = $17_1;
                                  $5_1 = $16_1;
                                  $8_1 = $27_1;
                                  block98 : {
                                   while (1) {
                                    if ($5_1 >>> 0 < $12_1 >>> 0) {
                                     HEAPF64[$2_1 >> 3] = HEAPF64[$2_1 >> 3] + $25_1 * HEAPF64[$8_1 >> 3];
                                     $2_1 = $2_1 + 24 | 0;
                                     $5_1 = $5_1 + 3 | 0;
                                     $8_1 = $8_1 + 8 | 0;
                                     $21_1 = $21_1 + 1 | 0;
                                     if (($21_1 | 0) != ($15_1 | 0)) {
                                      continue
                                     }
                                     break block98;
                                    }
                                    break;
                                   };
                                   break block59;
                                  }
                                  $17_1 = $17_1 + 8 | 0;
                                  $16_1 = $16_1 + 1 | 0;
                                  if (($19_1 | 0) != 3) {
                                   continue
                                  }
                                  break;
                                 }
                                }
                                $8_1 = 0;
                                $2_1 = $6_1;
                                $5_1 = $10_1;
                                while (1) {
                                 if ($5_1 >>> 0 < $12_1 >>> 0) {
                                  HEAPF64[$2_1 >> 3] = $42_1 * HEAPF64[$2_1 >> 3];
                                  $2_1 = $2_1 + 24 | 0;
                                  $5_1 = $5_1 + 3 | 0;
                                  $8_1 = $8_1 + 1 | 0;
                                  if (($15_1 | 0) != ($8_1 | 0)) {
                                   continue
                                  }
                                  break block92;
                                 }
                                 break;
                                };
                                break block59;
                               }
                               break block87;
                              }
                              if ($4_1 >>> 0 >= $9_1 >>> 0) {
                               break block95
                              }
                              $2_1 = $19_1 + $31_1 | 0;
                              HEAP32[$2_1 >> 2] = 0;
                              HEAP32[$2_1 + 4 >> 2] = 0;
                             }
                             $52_1 = 0.0;
                             $42_1 = 0.0;
                            }
                            $32_1 = $32_1 + 32 | 0;
                            $23_1 = $23_1 + 4 | 0;
                            $27_1 = $27_1 + 8 | 0;
                            $15_1 = $15_1 - 1 | 0;
                            $6_1 = $6_1 + 32 | 0;
                            $10_1 = $10_1 + 4 | 0;
                            $11_1 = $11_1 + 32 | 0;
                            $13_1 = $13_1 + 4 | 0;
                            $4_1 = $3_1;
                            if (($9_1 | 0) != ($3_1 | 0)) {
                             continue
                            }
                            break;
                           };
                           $44_1 = -8 - $41_1 | 0;
                           $33_1 = $9_1 ^ -1;
                           $23_1 = $9_1 + 1 | 0;
                           $19_1 = ($9_1 << 2) - 1 | 0;
                           $32_1 = $60_1 + ($30_1 + $47_1 | 0) | 0;
                           $43_1 = $32_1 - 1 | 0;
                           $6_1 = (($9_1 << 5) + $20_1 | 0) - 8 | 0;
                           $3_1 = ($32_1 << 3) + $22_1 | 0;
                           $27_1 = $3_1 - 8 | 0;
                           $16_1 = $60_1 + ($47_1 + Math_imul($9_1, $36_1) | 0) | 0;
                           $15_1 = ($16_1 << 3) + $22_1 | 0;
                           $8_1 = 0;
                           $14_1 = $9_1;
                           block108 : {
                            while (1) {
                             block107 : {
                              $17_1 = $14_1 - 1 | 0;
                              block99 : {
                               if ($17_1 >>> 0 >= $36_1 >>> 0) {
                                break block99
                               }
                               block100 : {
                                if ($52_1 == 0.0) {
                                 break block100
                                }
                                $11_1 = $17_1 + Math_imul($14_1, 3) | 0;
                                $10_1 = ($11_1 << 3) + $20_1 | 0;
                                $21_1 = $8_1;
                                $4_1 = $6_1;
                                $2_1 = $19_1;
                                $13_1 = $15_1;
                                $5_1 = $16_1;
                                block102 : {
                                 while (1) {
                                  if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                   break block39
                                  }
                                  if ($11_1 >>> 0 >= $12_1 >>> 0) {
                                   break block101
                                  }
                                  if ($5_1 >>> 0 >= $30_1 >>> 0) {
                                   break block102
                                  }
                                  HEAPF64[$13_1 >> 3] = HEAPF64[$4_1 >> 3] / HEAPF64[$10_1 >> 3] / $52_1;
                                  $4_1 = $4_1 + 24 | 0;
                                  $2_1 = $2_1 + 3 | 0;
                                  $13_1 = $13_1 + 8 | 0;
                                  $5_1 = $5_1 + 1 | 0;
                                  $21_1 = $21_1 - 1 | 0;
                                  if ($21_1) {
                                   continue
                                  }
                                  break;
                                 };
                                 $11_1 = $3_1;
                                 $21_1 = $32_1;
                                 $10_1 = $14_1;
                                 if ($10_1 >>> 0 >= $9_1 >>> 0) {
                                  break block100
                                 }
                                 while (1) {
                                  $10_1 = $10_1 + 1 | 0;
                                  $25_1 = 0.0;
                                  $5_1 = 0;
                                  $4_1 = $6_1;
                                  $2_1 = $19_1;
                                  $13_1 = $11_1;
                                  block106 : {
                                   block105 : {
                                    block104 : {
                                     block103 : {
                                      while (1) {
                                       if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                        break block39
                                       }
                                       $26_1 = $5_1 + $21_1 | 0;
                                       if ($26_1 >>> 0 >= $30_1 >>> 0) {
                                        break block103
                                       }
                                       $2_1 = $2_1 + 3 | 0;
                                       $25_1 = $25_1 + HEAPF64[$4_1 >> 3] * HEAPF64[$13_1 >> 3];
                                       $4_1 = $4_1 + 24 | 0;
                                       $13_1 = $13_1 + 8 | 0;
                                       $5_1 = $5_1 + 1 | 0;
                                       if (($8_1 | 0) != ($5_1 | 0)) {
                                        continue
                                       }
                                       break;
                                      };
                                      $5_1 = 0;
                                      $2_1 = 0;
                                      while (1) {
                                       $4_1 = $2_1 + $21_1 | 0;
                                       if ($4_1 >>> 0 >= $30_1 >>> 0) {
                                        break block104
                                       }
                                       $4_1 = $2_1 + $16_1 | 0;
                                       if ($4_1 >>> 0 >= $30_1 >>> 0) {
                                        break block105
                                       }
                                       $4_1 = $5_1 + $11_1 | 0;
                                       HEAPF64[$4_1 >> 3] = HEAPF64[$4_1 >> 3] + $25_1 * HEAPF64[$5_1 + $15_1 >> 3];
                                       $5_1 = $5_1 + 8 | 0;
                                       $2_1 = $2_1 + 1 | 0;
                                       if (($8_1 | 0) != ($2_1 | 0)) {
                                        continue
                                       }
                                       break;
                                      };
                                      break block106;
                                     }
                                     $12($26_1, $30_1, 1055332);
                                     wasm2js_trap();
                                    }
                                    $12($4_1, $30_1, 1055332);
                                    wasm2js_trap();
                                   }
                                   $12($4_1, $30_1, 1055332);
                                   wasm2js_trap();
                                  }
                                  $11_1 = $11_1 + $41_1 | 0;
                                  $21_1 = $9_1 + $21_1 | 0;
                                  if (($9_1 | 0) != ($10_1 | 0)) {
                                   continue
                                  }
                                  break;
                                 };
                                 break block100;
                                }
                                $12($5_1, $30_1, 1055348);
                                wasm2js_trap();
                               }
                               if ($9_1 >>> 0 <= $14_1 >>> 0) {
                                break block99
                               }
                               $5_1 = 0;
                               $4_1 = $27_1;
                               $2_1 = $43_1;
                               $13_1 = $15_1;
                               while (1) {
                                if ($2_1 >>> 0 >= $30_1 >>> 0) {
                                 break block77
                                }
                                HEAP32[$4_1 >> 2] = 0;
                                HEAP32[$4_1 + 4 >> 2] = 0;
                                $14_1 = $5_1 + $16_1 | 0;
                                if ($14_1 >>> 0 >= $30_1 >>> 0) {
                                 break block107
                                }
                                HEAP32[$13_1 >> 2] = 0;
                                HEAP32[$13_1 + 4 >> 2] = 0;
                                $4_1 = $4_1 + $41_1 | 0;
                                $2_1 = $2_1 + $9_1 | 0;
                                $13_1 = $13_1 + 8 | 0;
                                $5_1 = $5_1 + 1 | 0;
                                if (($8_1 | 0) != ($5_1 | 0)) {
                                 continue
                                }
                                break;
                               };
                              }
                              $2_1 = Math_imul($17_1, $23_1);
                              if ($30_1 >>> 0 <= $2_1 >>> 0) {
                               break block77
                              }
                              $2_1 = ($2_1 << 3) + $22_1 | 0;
                              HEAP32[$2_1 >> 2] = 0;
                              HEAP32[$2_1 + 4 >> 2] = 1072693248;
                              $27_1 = $27_1 + $44_1 | 0;
                              $43_1 = $33_1 + $43_1 | 0;
                              $3_1 = $3_1 + $44_1 | 0;
                              $32_1 = $32_1 + $33_1 | 0;
                              $8_1 = $8_1 + 1 | 0;
                              $6_1 = $6_1 - 32 | 0;
                              $19_1 = $19_1 - 4 | 0;
                              $15_1 = $15_1 + $44_1 | 0;
                              $16_1 = $16_1 + $33_1 | 0;
                              $52_1 = HEAPF64[($17_1 << 3) + $40_1 >> 3];
                              $14_1 = $17_1;
                              if ($14_1) {
                               continue
                              }
                              break block108;
                             }
                             break;
                            };
                            $12($14_1, $30_1, 1055348);
                            wasm2js_trap();
                           }
                           $26_1 = $9_1 >>> 0 >= 3 ? 3 : $9_1;
                           block109 : {
                            if (!$9_1) {
                             break block109
                            }
                            $23_1 = $26_1 << 2;
                            $21_1 = $23_1 - 3 | 0;
                            $27_1 = $23_1 - 1 | 0;
                            $32_1 = ($26_1 << 5) + $20_1 | 0;
                            $6_1 = $32_1 - 24 | 0;
                            $14_1 = $32_1 - 8 | 0;
                            $68_1 = $26_1 - 1 >>> 0 < $9_1 >>> 0;
                            $13_1 = $26_1;
                            block118 : {
                             block116 : {
                              while (1) {
                               block114 : {
                                block111 : {
                                 block113 : {
                                  if ($68_1) {
                                   $33_1 = $13_1 - 1 | 0;
                                   $18_1 = HEAPF64[($33_1 << 3) + $31_1 >> 3];
                                   $5_1 = $14_1;
                                   $2_1 = $27_1;
                                   block112 : {
                                    $4_1 = $13_1;
                                    block110 : {
                                     if ($9_1 >>> 0 <= $4_1 >>> 0) {
                                      if ($18_1 == 0.0) {
                                       break block110
                                      }
                                      $42_1 = 1.0 / $18_1;
                                      break block111;
                                     }
                                     while (1) {
                                      if ($2_1 >>> 0 >= $12_1 >>> 0) {
                                       break block112
                                      }
                                      HEAP32[$5_1 >> 2] = 0;
                                      HEAP32[$5_1 + 4 >> 2] = 0;
                                      $5_1 = $5_1 + 24 | 0;
                                      $2_1 = $2_1 + 3 | 0;
                                      $4_1 = $4_1 + 1 | 0;
                                      if ($9_1 >>> 0 > $4_1 >>> 0) {
                                       continue
                                      }
                                      break;
                                     };
                                     if ($18_1 != 0.0) {
                                      break block113
                                     }
                                    }
                                    if ($33_1 >>> 0 > 2) {
                                     break block114
                                    }
                                    $2_1 = $33_1 << 2;
                                    if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                     break block115
                                    }
                                    $2_1 = ($2_1 << 3) + $20_1 | 0;
                                    HEAP32[$2_1 >> 2] = 0;
                                    HEAP32[$2_1 + 4 >> 2] = 0;
                                    if (($13_1 | 0) == 3) {
                                     break block114
                                    }
                                    $3_1 = Math_imul($33_1, 3);
                                    $2_1 = $3_1 + $13_1 | 0;
                                    if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                     break block115
                                    }
                                    $2_1 = ($2_1 << 3) + $20_1 | 0;
                                    HEAP32[$2_1 >> 2] = 0;
                                    HEAP32[$2_1 + 4 >> 2] = 0;
                                    $2_1 = $13_1 + 1 | 0;
                                    if (($2_1 | 0) == 3) {
                                     break block114
                                    }
                                    $2_1 = $2_1 + $3_1 | 0;
                                    if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                     break block115
                                    }
                                    $2_1 = ($2_1 << 3) + $20_1 | 0;
                                    HEAP32[$2_1 >> 2] = 0;
                                    HEAP32[$2_1 + 4 >> 2] = 0;
                                    break block114;
                                   }
                                   break block115;
                                  }
                                  break block4;
                                 }
                                 $2_1 = Math_imul($33_1, 3);
                                 $4_1 = $33_1 << 2;
                                 if ($12_1 >>> 0 <= $4_1 >>> 0) {
                                  break block116
                                 }
                                 $42_1 = 1.0 / $18_1;
                                 $69_1 = ($33_1 << 5) + $20_1 | 0;
                                 $43_1 = $2_1 + $13_1 | 0;
                                 $70_1 = ($43_1 << 3) + $20_1 | 0;
                                 $67_1 = $13_1 | 4;
                                 $16_1 = $2_1 + $67_1 | 0;
                                 $62_1 = ($16_1 << 3) + $20_1 | 0;
                                 $49_1 = $13_1 + 3 | 0;
                                 $19_1 = $2_1 + $49_1 | 0;
                                 $39_1 = ($19_1 << 3) + $20_1 | 0;
                                 $65_1 = $13_1 + 2 | 0;
                                 $10_1 = $65_1 + $2_1 | 0;
                                 $36_1 = ($10_1 << 3) + $20_1 | 0;
                                 $66_1 = $13_1 + 1 | 0;
                                 $3_1 = $66_1 + $2_1 | 0;
                                 $44_1 = ($3_1 << 3) + $20_1 | 0;
                                 $15_1 = $32_1;
                                 $8_1 = $23_1;
                                 $17_1 = $13_1;
                                 while (1) {
                                  $25_1 = 0.0;
                                  if ($13_1 >>> 0 < 3) {
                                   $2_1 = 0;
                                   $5_1 = $6_1;
                                   $4_1 = $15_1;
                                   while (1) {
                                    $11_1 = $2_1 + $21_1 | 0;
                                    if ($12_1 >>> 0 <= $11_1 >>> 0) {
                                     break block101
                                    }
                                    $11_1 = $2_1 + $8_1 | 0;
                                    if ($12_1 >>> 0 <= $11_1 >>> 0) {
                                     break block101
                                    }
                                    $25_1 = $25_1 + HEAPF64[$5_1 >> 3] * HEAPF64[$4_1 >> 3];
                                    $5_1 = $5_1 + 8 | 0;
                                    $4_1 = $4_1 + 8 | 0;
                                    $2_1 = $2_1 + 1 | 0;
                                    if (($13_1 + $2_1 | 0) != 3) {
                                     continue
                                    }
                                    break;
                                   };
                                  }
                                  block117 : {
                                   if ($33_1 >>> 0 >= 3) {
                                    break block117
                                   }
                                   $4_1 = Math_imul($17_1, 3);
                                   $2_1 = $4_1 + $33_1 | 0;
                                   if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                    break block39
                                   }
                                   $2_1 = ($2_1 << 3) + $20_1 | 0;
                                   $18_1 = HEAPF64[$69_1 >> 3];
                                   $28_1 = $42_1 * ($25_1 / $18_1);
                                   HEAPF64[$2_1 >> 3] = HEAPF64[$2_1 >> 3] + $28_1 * $18_1;
                                   if (($13_1 | 0) == 3) {
                                    break block117
                                   }
                                   $2_1 = $4_1 + $13_1 | 0;
                                   if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                    break block39
                                   }
                                   if ($12_1 >>> 0 <= $43_1 >>> 0) {
                                    $3_1 = $43_1;
                                    break block118;
                                   }
                                   $2_1 = ($2_1 << 3) + $20_1 | 0;
                                   HEAPF64[$2_1 >> 3] = HEAPF64[$2_1 >> 3] + $28_1 * HEAPF64[$70_1 >> 3];
                                   if (($66_1 | 0) == 3) {
                                    break block117
                                   }
                                   $2_1 = $4_1 + $66_1 | 0;
                                   if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                    break block39
                                   }
                                   if ($3_1 >>> 0 >= $12_1 >>> 0) {
                                    break block118
                                   }
                                   $2_1 = ($2_1 << 3) + $20_1 | 0;
                                   HEAPF64[$2_1 >> 3] = HEAPF64[$2_1 >> 3] + $28_1 * HEAPF64[$44_1 >> 3];
                                   if (($65_1 | 0) == 3) {
                                    break block117
                                   }
                                   $2_1 = $4_1 + $65_1 | 0;
                                   if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                    break block39
                                   }
                                   if ($10_1 >>> 0 >= $12_1 >>> 0) {
                                    $3_1 = $10_1;
                                    break block118;
                                   }
                                   $2_1 = ($2_1 << 3) + $20_1 | 0;
                                   HEAPF64[$2_1 >> 3] = HEAPF64[$2_1 >> 3] + $28_1 * HEAPF64[$36_1 >> 3];
                                   $2_1 = $4_1 + $49_1 | 0;
                                   if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                    break block39
                                   }
                                   if ($12_1 >>> 0 <= $19_1 >>> 0) {
                                    $3_1 = $19_1;
                                    break block118;
                                   }
                                   $2_1 = ($2_1 << 3) + $20_1 | 0;
                                   HEAPF64[$2_1 >> 3] = HEAPF64[$2_1 >> 3] + $28_1 * HEAPF64[$39_1 >> 3];
                                   $2_1 = $4_1 + $67_1 | 0;
                                   if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                    break block39
                                   }
                                   if ($12_1 >>> 0 <= $16_1 >>> 0) {
                                    $3_1 = $16_1;
                                    break block118;
                                   }
                                   $2_1 = ($2_1 << 3) + $20_1 | 0;
                                   HEAPF64[$2_1 >> 3] = HEAPF64[$2_1 >> 3] + $28_1 * HEAPF64[$62_1 >> 3];
                                  }
                                  $15_1 = $15_1 + 24 | 0;
                                  $8_1 = $8_1 + 3 | 0;
                                  $17_1 = $17_1 + 1 | 0;
                                  if ($17_1 >>> 0 < $9_1 >>> 0) {
                                   continue
                                  }
                                  break;
                                 };
                                }
                                if ($33_1 >>> 0 > 2) {
                                 break block114
                                }
                                $2_1 = $33_1 << 2;
                                if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                 break block39
                                }
                                $2_1 = ($2_1 << 3) + $20_1 | 0;
                                HEAPF64[$2_1 >> 3] = $42_1 * HEAPF64[$2_1 >> 3];
                                if (($13_1 | 0) == 3) {
                                 break block114
                                }
                                $3_1 = Math_imul($33_1, 3);
                                $2_1 = $3_1 + $13_1 | 0;
                                if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                 break block39
                                }
                                $2_1 = ($2_1 << 3) + $20_1 | 0;
                                HEAPF64[$2_1 >> 3] = $42_1 * HEAPF64[$2_1 >> 3];
                                $2_1 = $13_1 + 1 | 0;
                                if (($2_1 | 0) == 3) {
                                 break block114
                                }
                                $2_1 = $2_1 + $3_1 | 0;
                                if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                 break block39
                                }
                                $2_1 = ($2_1 << 3) + $20_1 | 0;
                                HEAPF64[$2_1 >> 3] = $42_1 * HEAPF64[$2_1 >> 3];
                               }
                               $2_1 = $33_1 << 2;
                               if ($12_1 >>> 0 > $2_1 >>> 0) {
                                $2_1 = ($2_1 << 3) + $20_1 | 0;
                                HEAPF64[$2_1 >> 3] = HEAPF64[$2_1 >> 3] + 1.0;
                                $6_1 = $6_1 - 32 | 0;
                                $21_1 = $21_1 - 4 | 0;
                                $32_1 = $32_1 - 32 | 0;
                                $23_1 = $23_1 - 4 | 0;
                                $14_1 = $14_1 - 32 | 0;
                                $27_1 = $27_1 - 4 | 0;
                                $13_1 = $33_1;
                                if (!$13_1) {
                                 break block109
                                }
                                continue;
                               }
                               break;
                              };
                              break block39;
                             }
                             block119 : {
                              if ($13_1 >>> 0 > 2) {
                               break block119
                              }
                              $11_1 = $2_1 + $13_1 | 0;
                              if ($12_1 >>> 0 <= $11_1 >>> 0) {
                               break block101
                              }
                              $11_1 = $13_1 << 2;
                              if ($12_1 >>> 0 <= $11_1 >>> 0) {
                               break block101
                              }
                              if (($13_1 | 0) == 2) {
                               break block119
                              }
                              $0_1 = $13_1 + 1 | 0;
                              $11_1 = $0_1 + $2_1 | 0;
                              if ($12_1 >>> 0 <= $11_1 >>> 0) {
                               break block101
                              }
                              $11_1 = $0_1 + Math_imul($13_1, 3) | 0;
                              if ($12_1 >>> 0 <= $11_1 >>> 0) {
                               break block101
                              }
                              $11_1 = -1;
                              if (!$13_1) {
                               break block101
                              }
                             }
                             break block97;
                            }
                            $12($3_1, $12_1, 1055332);
                            wasm2js_trap();
                           }
                           $43_1 = !$9_1;
                           $17_1 = 1;
                           while (1) {
                            $17_1 = Math_imul($17_1, 3) + 1 | 0;
                            if ($17_1 >>> 0 <= $9_1 >>> 0) {
                             continue
                            }
                            break;
                           };
                           $21_1 = ($47_1 << 3) + ($60_1 << 3) | 0;
                           $36_1 = $9_1 << 3;
                           $11_1 = 0 - $36_1 | 0;
                           while (1) {
                            block120 : {
                             $14_1 = $17_1;
                             $17_1 = ($14_1 >>> 0) / 3 | 0;
                             if ($17_1 >>> 0 >= $9_1 >>> 0) {
                              break block120
                             }
                             $44_1 = Math_imul($11_1, $17_1);
                             $15_1 = Math_imul($17_1, $36_1) + $22_1 | 0;
                             $32_1 = 0;
                             $3_1 = $22_1;
                             $33_1 = Math_imul($9_1, $17_1);
                             $23_1 = $33_1;
                             $4_1 = $17_1;
                             block127 : {
                              while (1) {
                               $28_1 = HEAPF64[($4_1 << 3) + $31_1 >> 3];
                               block123 : {
                                block124 : {
                                 block121 : {
                                  $49_1 = $82(24);
                                  if ($49_1) {
                                   $5_1 = Math_imul($4_1, 3);
                                   $2_1 = $5_1;
                                   if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                    break block39
                                   }
                                   HEAPF64[$49_1 >> 3] = HEAPF64[($2_1 << 3) + $20_1 >> 3];
                                   $2_1 = $2_1 + 1 | 0;
                                   if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                    break block39
                                   }
                                   HEAPF64[$49_1 + 8 >> 3] = HEAPF64[($2_1 << 3) + $20_1 >> 3];
                                   $2_1 = $5_1 + 2 | 0;
                                   if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                    break block39
                                   }
                                   HEAPF64[$49_1 + 16 >> 3] = HEAPF64[($2_1 << 3) + $20_1 >> 3];
                                   $39_1 = $82($41_1);
                                   if (!$39_1) {
                                    break block19
                                   }
                                   $8_1 = $4_1 + 1 | 0;
                                   $2_1 = 0;
                                   $13_1 = $9_1;
                                   $5_1 = $23_1;
                                   while (1) {
                                    if ($5_1 >>> 0 >= $30_1 >>> 0) {
                                     break block121
                                    }
                                    HEAPF64[$2_1 + $39_1 >> 3] = HEAPF64[$2_1 + $15_1 >> 3];
                                    $2_1 = $2_1 + 8 | 0;
                                    $5_1 = $5_1 + 1 | 0;
                                    $13_1 = $13_1 - 1 | 0;
                                    if ($13_1) {
                                     continue
                                    }
                                    break;
                                   };
                                   $6_1 = $3_1;
                                   $19_1 = $15_1;
                                   $27_1 = $32_1;
                                   block125 : {
                                    while (1) {
                                     block122 : {
                                      if ($4_1 >>> 0 >= $17_1 >>> 0) {
                                       $16_1 = $4_1 - $17_1 | 0;
                                       if ($16_1 >>> 0 >= $9_1 >>> 0) {
                                        break block4
                                       }
                                       $18_1 = HEAPF64[($16_1 << 3) + $31_1 >> 3];
                                       if ($18_1 < $28_1) {
                                        break block122
                                       }
                                      }
                                      $16_1 = $4_1;
                                      break block123;
                                     }
                                     if ($4_1 >>> 0 >= $9_1 >>> 0) {
                                      break block95
                                     }
                                     HEAPF64[($4_1 << 3) + $31_1 >> 3] = $18_1;
                                     $2_1 = Math_imul($16_1, 3);
                                     if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                      break block39
                                     }
                                     $5_1 = Math_imul($4_1, 3);
                                     if ($12_1 >>> 0 <= $5_1 >>> 0) {
                                      break block124
                                     }
                                     HEAPF64[($5_1 << 3) + $20_1 >> 3] = HEAPF64[($2_1 << 3) + $20_1 >> 3];
                                     $13_1 = $2_1 + 1 | 0;
                                     if ($13_1 >>> 0 >= $12_1 >>> 0) {
                                      $2_1 = $13_1;
                                      break block39;
                                     }
                                     $4_1 = $5_1 + 1 | 0;
                                     if ($4_1 >>> 0 >= $12_1 >>> 0) {
                                      $5_1 = $4_1;
                                      break block124;
                                     }
                                     HEAPF64[($4_1 << 3) + $20_1 >> 3] = HEAPF64[($13_1 << 3) + $20_1 >> 3];
                                     $2_1 = $2_1 + 2 | 0;
                                     if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                      break block39
                                     }
                                     $5_1 = $5_1 + 2 | 0;
                                     if ($12_1 >>> 0 <= $5_1 >>> 0) {
                                      break block124
                                     }
                                     HEAPF64[($5_1 << 3) + $20_1 >> 3] = HEAPF64[($2_1 << 3) + $20_1 >> 3];
                                     $13_1 = $9_1;
                                     $5_1 = $6_1;
                                     $4_1 = $19_1;
                                     $2_1 = $27_1;
                                     block126 : {
                                      while (1) {
                                       if ($2_1 >>> 0 >= $30_1 >>> 0) {
                                        break block125
                                       }
                                       $10_1 = $2_1 + $33_1 | 0;
                                       if ($10_1 >>> 0 >= $30_1 >>> 0) {
                                        break block126
                                       }
                                       HEAPF64[$4_1 >> 3] = HEAPF64[$5_1 >> 3];
                                       $5_1 = $5_1 + 8 | 0;
                                       $4_1 = $4_1 + 8 | 0;
                                       $2_1 = $2_1 + 1 | 0;
                                       $13_1 = $13_1 - 1 | 0;
                                       if ($13_1) {
                                        continue
                                       }
                                       break;
                                      };
                                      $6_1 = $6_1 + $44_1 | 0;
                                      $19_1 = $19_1 + $44_1 | 0;
                                      $27_1 = $27_1 - $33_1 | 0;
                                      $4_1 = $16_1;
                                      if ($17_1 >>> 0 <= $4_1 >>> 0) {
                                       continue
                                      }
                                      break block123;
                                     }
                                     break;
                                    };
                                    $12($10_1, $30_1, 1055348);
                                    wasm2js_trap();
                                   }
                                   $12($2_1, $30_1, 1055332);
                                   wasm2js_trap();
                                  }
                                  break block19;
                                 }
                                 $12($5_1, $30_1, 1055332);
                                 wasm2js_trap();
                                }
                                $12($5_1, $12_1, 1055348);
                                wasm2js_trap();
                               }
                               if ($9_1 >>> 0 <= $16_1 >>> 0) {
                                break block95
                               }
                               HEAPF64[($16_1 << 3) + $31_1 >> 3] = $28_1;
                               $2_1 = Math_imul($16_1, 3);
                               if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                break block127
                               }
                               HEAPF64[($2_1 << 3) + $20_1 >> 3] = HEAPF64[$49_1 >> 3];
                               $4_1 = $2_1 + 1 | 0;
                               $5_1 = $12_1 - $2_1 | 0;
                               $5_1 = $5_1 >>> 0 <= $12_1 >>> 0 ? $5_1 : 0;
                               if (($5_1 | 0) == 1) {
                                $2_1 = $4_1;
                                break block127;
                               }
                               HEAPF64[($4_1 << 3) + $20_1 >> 3] = HEAPF64[$49_1 + 8 >> 3];
                               $2_1 = $2_1 + 2 | 0;
                               if (($5_1 | 0) == 2) {
                                break block127
                               }
                               HEAPF64[($2_1 << 3) + $20_1 >> 3] = HEAPF64[$49_1 + 16 >> 3];
                               $5_1 = Math_imul($9_1, $16_1);
                               $4_1 = Math_imul($16_1, $36_1) + $22_1 | 0;
                               $2_1 = 0;
                               block128 : {
                                while (1) {
                                 if ($5_1 >>> 0 >= $30_1 >>> 0) {
                                  break block128
                                 }
                                 HEAPF64[$2_1 + $4_1 >> 3] = HEAPF64[$2_1 + $39_1 >> 3];
                                 $5_1 = $5_1 + 1 | 0;
                                 $2_1 = $2_1 + 8 | 0;
                                 if (($21_1 | 0) != ($2_1 | 0)) {
                                  continue
                                 }
                                 break;
                                };
                                $4($39_1, $41_1);
                                $4($49_1, 24);
                                $3_1 = $3_1 + $41_1 | 0;
                                $32_1 = $9_1 + $32_1 | 0;
                                $15_1 = $15_1 + $41_1 | 0;
                                $23_1 = $9_1 + $23_1 | 0;
                                $4_1 = $8_1;
                                if (($9_1 | 0) == ($4_1 | 0)) {
                                 break block120
                                }
                                continue;
                               }
                               break;
                              };
                              $12($5_1, $30_1, 1055348);
                              wasm2js_trap();
                             }
                             break block115;
                            }
                            if ($14_1 >>> 0 >= 6) {
                             continue
                            }
                            break;
                           };
                           break block129;
                          }
                          $40_1 = 8;
                         }
                         $26_1 = $9_1 >>> 0 >= 3 ? 3 : $9_1;
                         $43_1 = !$9_1;
                        }
                        if ($37_1) {
                         $4($40_1, $37_1 << 3)
                        }
                        $3_1 = Math_imul($26_1, 24);
                        $27_1 = Math_imul($26_1, 3);
                        block153 : {
                         block154 : {
                          block130 : {
                           if (!$9_1) {
                            $11_1 = 8;
                            $16_1 = 0;
                            break block130;
                           }
                           $11_1 = $82($3_1);
                           if (!$11_1) {
                            break block19
                           }
                           $16_1 = $27_1;
                          }
                          $5_1 = $11_1;
                          block131 : {
                           switch ($27_1 | 0) {
                           default:
                            $2_1 = $3_1 - 8 | 0;
                            if ($2_1) {
                             $113($11_1, 0, $2_1)
                            }
                            $5_1 = $2_1 + $11_1 | 0;
                           case 1:
                            HEAP32[$5_1 >> 2] = 0;
                            HEAP32[$5_1 + 4 >> 2] = 0;
                            break;
                           case 0:
                            break block131;
                           };
                          }
                          $32_1 = Math_imul($9_1, $26_1);
                          if ($32_1 >>> 0 > 536870911) {
                           break block34
                          }
                          $3_1 = $32_1 << 3;
                          if ($3_1 >>> 0 >= 2147483641) {
                           break block34
                          }
                          block134 : {
                           if (!$3_1) {
                            $14_1 = 8;
                            $8_1 = 0;
                            break block134;
                           }
                           $14_1 = $82($3_1);
                           if (!$14_1) {
                            break block19
                           }
                           $8_1 = $32_1;
                          }
                          $5_1 = $14_1;
                          block135 : {
                           switch ($32_1 | 0) {
                           default:
                            $2_1 = $3_1 - 8 | 0;
                            if ($2_1) {
                             $113($14_1, 0, $2_1)
                            }
                            $5_1 = $2_1 + $14_1 | 0;
                           case 1:
                            HEAP32[$5_1 >> 2] = 0;
                            HEAP32[$5_1 + 4 >> 2] = 0;
                            break;
                           case 0:
                            break block135;
                           };
                          }
                          $37_1 = $26_1 << 3;
                          block152 : {
                           block151 : {
                            block138 : {
                             if (!$9_1) {
                              $6_1 = 8;
                              $19_1 = 0;
                              break block138;
                             }
                             $6_1 = $82($37_1);
                             if (!$6_1) {
                              break block19
                             }
                             $19_1 = $26_1;
                            }
                            $2_1 = $6_1;
                            block147 : {
                             block149 : {
                              block148 : {
                               block146 : {
                                block145 : {
                                 block139 : {
                                  switch ($26_1 | 0) {
                                  default:
                                   $2_1 = $37_1 - 8 | 0;
                                   if ($2_1) {
                                    $113($6_1, 0, $2_1)
                                   }
                                   $2_1 = $2_1 + $6_1 | 0;
                                  case 1:
                                   HEAP32[$2_1 >> 2] = 0;
                                   HEAP32[$2_1 + 4 >> 2] = 0;
                                   $15_1 = 0;
                                   if ($37_1) {
                                    $113($6_1, 0, $37_1)
                                   }
                                   $17_1 = $14_1;
                                   $10_1 = $22_1;
                                   $21_1 = 0;
                                   while (1) {
                                    block144 : {
                                     block143 : {
                                      block142 : {
                                       if (($9_1 | 0) != ($21_1 | 0)) {
                                        $2_1 = $21_1 << 3;
                                        HEAPF64[$2_1 + $6_1 >> 3] = HEAPF64[$2_1 + $31_1 >> 3];
                                        $2_1 = Math_imul($21_1, 3);
                                        if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                         break block39
                                        }
                                        if ($2_1 >>> 0 >= $27_1 >>> 0) {
                                         break block142
                                        }
                                        $3_1 = $2_1 << 3;
                                        HEAPF64[$3_1 + $11_1 >> 3] = HEAPF64[$3_1 + $20_1 >> 3];
                                        $3_1 = $2_1 + 1 | 0;
                                        if ($3_1 >>> 0 >= $12_1 >>> 0) {
                                         $2_1 = $3_1;
                                         break block39;
                                        }
                                        if ($3_1 >>> 0 >= $27_1 >>> 0) {
                                         $2_1 = $3_1;
                                         break block142;
                                        }
                                        $3_1 = $3_1 << 3;
                                        HEAPF64[$3_1 + $11_1 >> 3] = HEAPF64[$3_1 + $20_1 >> 3];
                                        $2_1 = $2_1 + 2 | 0;
                                        if ($12_1 >>> 0 <= $2_1 >>> 0) {
                                         break block39
                                        }
                                        if ($2_1 >>> 0 >= $27_1 >>> 0) {
                                         break block142
                                        }
                                        $2_1 = $2_1 << 3;
                                        HEAPF64[$2_1 + $11_1 >> 3] = HEAPF64[$2_1 + $20_1 >> 3];
                                        $13_1 = $9_1;
                                        $5_1 = $17_1;
                                        $4_1 = $10_1;
                                        $2_1 = $15_1;
                                        if ($9_1) {
                                         break block143
                                        }
                                        break block144;
                                       }
                                       break block4;
                                      }
                                      $12($2_1, $27_1, 1055348);
                                      wasm2js_trap();
                                     }
                                     while (1) {
                                      if ($2_1 >>> 0 >= $30_1 >>> 0) {
                                       break block145
                                      }
                                      if ($2_1 >>> 0 >= $32_1 >>> 0) {
                                       break block146
                                      }
                                      HEAPF64[$5_1 >> 3] = HEAPF64[$4_1 >> 3];
                                      $5_1 = $5_1 + 8 | 0;
                                      $4_1 = $4_1 + 8 | 0;
                                      $2_1 = $2_1 + 1 | 0;
                                      $13_1 = $13_1 - 1 | 0;
                                      if ($13_1) {
                                       continue
                                      }
                                      break;
                                     };
                                    }
                                    $17_1 = $17_1 + $41_1 | 0;
                                    $10_1 = $10_1 + $41_1 | 0;
                                    $15_1 = $9_1 + $15_1 | 0;
                                    $21_1 = $21_1 + 1 | 0;
                                    if (($26_1 | 0) != ($21_1 | 0)) {
                                     continue
                                    }
                                    break;
                                   };
                                   break;
                                  case 0:
                                   break block139;
                                  };
                                 }
                                 if ($55_1) {
                                  $4($20_1, $55_1 << 3)
                                 }
                                 if ($58_1) {
                                  $4($22_1, $58_1 << 3)
                                 }
                                 if ($48_1) {
                                  $4($31_1, $48_1 << 3)
                                 }
                                 $13_1 = 8;
                                 $23_1 = 0;
                                 $31_1 = 0;
                                 $17_1 = 8;
                                 if ($9_1) {
                                  $17_1 = $79($37_1);
                                  if (!$17_1) {
                                   break block19
                                  }
                                  $31_1 = $26_1;
                                 }
                                 $3_1 = 8;
                                 if ($43_1) {
                                  break block147
                                 }
                                 HEAPF64[$17_1 >> 3] = HEAPF64[$17_1 >> 3] + HEAPF64[$11_1 >> 3] * +HEAPF32[$46_1 >> 2];
                                 if (($9_1 | 0) == 1) {
                                  break block148
                                 }
                                 HEAPF64[$17_1 + 8 >> 3] = HEAPF64[$17_1 + 8 >> 3] + HEAPF64[$11_1 + 24 >> 3] * +HEAPF32[$46_1 >> 2];
                                 $2_1 = ($9_1 | 0) == 2;
                                 if (!$2_1) {
                                  HEAPF64[$17_1 + 16 >> 3] = HEAPF64[$17_1 + 16 >> 3] + HEAPF64[$11_1 + 48 >> 3] * +HEAPF32[$46_1 >> 2]
                                 }
                                 HEAPF64[$17_1 >> 3] = HEAPF64[$17_1 >> 3] + HEAPF64[$11_1 + 8 >> 3] * +HEAPF32[$46_1 + 4 >> 2];
                                 HEAPF64[$17_1 + 8 >> 3] = HEAPF64[$17_1 + 8 >> 3] + HEAPF64[$11_1 + 32 >> 3] * +HEAPF32[$46_1 + 4 >> 2];
                                 if ($2_1) {
                                  break block148
                                 }
                                 $18_1 = HEAPF64[$17_1 + 16 >> 3] + HEAPF64[$11_1 + 56 >> 3] * +HEAPF32[$46_1 + 4 >> 2];
                                 HEAPF64[$17_1 + 16 >> 3] = $18_1;
                                 HEAPF64[$17_1 >> 3] = HEAPF64[$17_1 >> 3] + HEAPF64[$11_1 + 16 >> 3] * +HEAPF32[$46_1 + 8 >> 2];
                                 HEAPF64[$17_1 + 8 >> 3] = HEAPF64[$17_1 + 8 >> 3] + HEAPF64[$11_1 + 40 >> 3] * +HEAPF32[$46_1 + 8 >> 2];
                                 HEAPF64[$17_1 + 16 >> 3] = $18_1 + HEAPF64[$11_1 + 64 >> 3] * +HEAPF32[$46_1 + 8 >> 2];
                                 if ($9_1) {
                                  break block148
                                 }
                                 $23_1 = 0;
                                 break block149;
                                }
                                $12($2_1, $30_1, 1055332);
                                wasm2js_trap();
                               }
                               $12($2_1, $32_1, 1055348);
                               wasm2js_trap();
                              }
                              $3_1 = $79($37_1);
                              if (!$3_1) {
                               break block19
                              }
                              $23_1 = $26_1;
                             }
                             $2_1 = $26_1 << 3;
                             $28_1 = HEAPF64[$6_1 >> 3];
                             $18_1 = $51_1 + $28_1 * $28_1;
                             $25_1 = 0.0;
                             block150 : {
                              if (!($18_1 > 1.0e-20)) {
                               break block150
                              }
                              $25_1 = $28_1 * HEAPF64[$17_1 >> 3] / $18_1;
                             }
                             $13_1 = $2_1 + $3_1 | 0;
                             HEAPF64[$3_1 >> 3] = $25_1;
                             if (($9_1 | 0) == 1) {
                              break block151
                             }
                             $28_1 = HEAPF64[$6_1 + 8 >> 3];
                             $18_1 = $51_1 + $28_1 * $28_1;
                             if ($18_1 > 1.0e-20) {
                              $25_1 = $28_1 * HEAPF64[$17_1 + 8 >> 3] / $18_1
                             } else {
                              $25_1 = 0.0
                             }
                             HEAPF64[$3_1 + 8 >> 3] = $25_1;
                             if (($9_1 | 0) == 2) {
                              break block151
                             }
                             $28_1 = HEAPF64[$6_1 + 16 >> 3];
                             $18_1 = $51_1 + $28_1 * $28_1;
                             if ($18_1 > 1.0e-20) {
                              $25_1 = $28_1 * HEAPF64[$17_1 + 16 >> 3] / $18_1
                             } else {
                              $25_1 = 0.0
                             }
                             HEAPF64[$3_1 + 16 >> 3] = $25_1;
                            }
                            $2_1 = $9_1 << 2;
                            if ($9_1) {
                             break block152
                            }
                            $27_1 = 4;
                            $43_1 = 0;
                            break block153;
                           }
                           $2_1 = $9_1 << 2;
                          }
                          $27_1 = $79($2_1);
                          if ($27_1) {
                           $37_1 = ($47_1 << 2) + ($60_1 << 2) | 0;
                           $12_1 = ($47_1 << 1) + ($60_1 << 1) | 0;
                           $20_1 = $3_1 + 16 | 0;
                           $43_1 = ($9_1 | 0) == 2 | ($20_1 | 0) == ($13_1 | 0);
                           $22_1 = $3_1 + 8 | 0;
                           $21_1 = ($9_1 | 0) == 1 | ($22_1 | 0) == ($13_1 | 0);
                           $26_1 = $9_1 << 4;
                           $5_1 = 0;
                           $10_1 = 0 - $9_1 | 0;
                           $2_1 = 0;
                           $4_1 = $14_1;
                           while (1) {
                            if (($2_1 | 0) == ($37_1 | 0)) {
                             break block154
                            }
                            block155 : {
                             if (($3_1 | 0) == ($13_1 | 0)) {
                              break block155
                             }
                             block156 : {
                              if ($5_1 >>> 0 >= $32_1 >>> 0) {
                               $15_1 = $5_1;
                               break block156;
                              }
                              $48_1 = $2_1 + $27_1 | 0;
                              HEAPF32[$48_1 >> 2] = HEAPF32[$48_1 >> 2] + Math_fround(HEAPF64[$4_1 >> 3] * HEAPF64[$3_1 >> 3]);
                              if ($21_1) {
                               break block155
                              }
                              $15_1 = $5_1 + $9_1 | 0;
                              if ($32_1 >>> 0 <= $15_1 >>> 0) {
                               break block156
                              }
                              HEAPF32[$48_1 >> 2] = HEAPF32[$48_1 >> 2] + Math_fround(HEAPF64[$4_1 + $41_1 >> 3] * HEAPF64[$22_1 >> 3]);
                              if ($43_1) {
                               break block155
                              }
                              if ($32_1 >>> 0 > $5_1 + $12_1 >>> 0) {
                               HEAPF32[$48_1 >> 2] = HEAPF32[$48_1 >> 2] + Math_fround(HEAPF64[$4_1 + $26_1 >> 3] * HEAPF64[$20_1 >> 3]);
                               break block155;
                              }
                              $15_1 = (($47_1 << 1) + ($60_1 << 1) | 0) + $5_1 | 0;
                             }
                             $12($15_1, $32_1, 1055332);
                             wasm2js_trap();
                            }
                            $2_1 = $2_1 + 4 | 0;
                            $4_1 = $4_1 + 8 | 0;
                            $5_1 = $5_1 + 1 | 0;
                            if ($10_1 + $5_1 | 0) {
                             continue
                            }
                            break;
                           };
                           break block154;
                          }
                          break block21;
                         }
                         $43_1 = $9_1;
                        }
                        if ($23_1) {
                         $4($3_1, $23_1 << 3)
                        }
                        if ($31_1) {
                         $4($17_1, $31_1 << 3)
                        }
                        if ($16_1) {
                         $4($11_1, $16_1 << 3)
                        }
                        if ($8_1) {
                         $4($14_1, $8_1 << 3)
                        }
                       }
                       if ($19_1) {
                        $4($6_1, $19_1 << 3)
                       }
                       block176 : {
                        block197 : {
                         block193 : {
                          block192 : {
                           block157 : {
                            if (!$9_1) {
                             $29_1 = $45_1;
                             break block157;
                            }
                            block158 : {
                             if (HEAP32[$0_1 >> 2] != 1) {
                              break block158
                             }
                             $5_1 = $9_1 & 3;
                             $57_1 = HEAPF32[$0_1 + 4 >> 2];
                             block160 : {
                              block159 : {
                               if ($9_1 - 1 >>> 0 < 3) {
                                $24_1 = Math_fround(0.0);
                                $4_1 = 0;
                                break block159;
                               }
                               $3_1 = $9_1 & 536870908;
                               $24_1 = Math_fround(0.0);
                               $4_1 = 0;
                               $2_1 = $27_1;
                               while (1) {
                                $34_1 = Math_fround(Math_abs(HEAPF32[$2_1 >> 2]));
                                $29_1 = $24_1 != $24_1 ? $34_1 : $24_1;
                                $24_1 = $34_1 != $34_1 ? $29_1 : $34_1;
                                $34_1 = Math_fround(Math_abs(HEAPF32[$2_1 + 4 >> 2]));
                                $24_1 = $24_1 < $29_1 ? $29_1 : $24_1;
                                $29_1 = $24_1 != $24_1 ? $34_1 : $24_1;
                                $24_1 = $34_1 != $34_1 ? $29_1 : $34_1;
                                $34_1 = Math_fround(Math_abs(HEAPF32[$2_1 + 8 >> 2]));
                                $24_1 = $24_1 < $29_1 ? $29_1 : $24_1;
                                $29_1 = $24_1 != $24_1 ? $34_1 : $24_1;
                                $24_1 = $34_1 != $34_1 ? $29_1 : $34_1;
                                $34_1 = Math_fround(Math_abs(HEAPF32[$2_1 + 12 >> 2]));
                                $24_1 = $24_1 < $29_1 ? $29_1 : $24_1;
                                $29_1 = $24_1 != $24_1 ? $34_1 : $24_1;
                                $24_1 = $34_1 != $34_1 ? $29_1 : $34_1;
                                $24_1 = $24_1 < $29_1 ? $29_1 : $24_1;
                                $2_1 = $2_1 + 16 | 0;
                                $4_1 = $4_1 + 4 | 0;
                                if (($3_1 | 0) != ($4_1 | 0)) {
                                 continue
                                }
                                break;
                               };
                               if (!$5_1) {
                                break block160
                               }
                              }
                              $2_1 = ($4_1 << 2) + $27_1 | 0;
                              while (1) {
                               $34_1 = Math_fround(Math_abs(HEAPF32[$2_1 >> 2]));
                               $29_1 = $24_1 != $24_1 ? $34_1 : $24_1;
                               $24_1 = $34_1 != $34_1 ? $29_1 : $34_1;
                               $24_1 = $24_1 < $29_1 ? $29_1 : $24_1;
                               $2_1 = $2_1 + 4 | 0;
                               $5_1 = $5_1 - 1 | 0;
                               if ($5_1) {
                                continue
                               }
                               break;
                              };
                             }
                             if (!($24_1 > $57_1)) {
                              break block158
                             }
                             if (!($24_1 > Math_fround(9.999999717180685e-10))) {
                              break block158
                             }
                             $24_1 = Math_fround($57_1 / $24_1);
                             $2_1 = $27_1;
                             $4_1 = $9_1 << 2;
                             $3_1 = $4_1 - 4 | 0;
                             $5_1 = ($3_1 >>> 2 | 0) + 1 & 7;
                             if ($5_1) {
                              while (1) {
                               HEAPF32[$2_1 >> 2] = $24_1 * HEAPF32[$2_1 >> 2];
                               $2_1 = $2_1 + 4 | 0;
                               $5_1 = $5_1 - 1 | 0;
                               if ($5_1) {
                                continue
                               }
                               break;
                              }
                             }
                             if ($3_1 >>> 0 < 28) {
                              break block158
                             }
                             $4_1 = $4_1 + $27_1 | 0;
                             while (1) {
                              HEAPF32[$2_1 >> 2] = $24_1 * HEAPF32[$2_1 >> 2];
                              $3_1 = $2_1 + 4 | 0;
                              HEAPF32[$3_1 >> 2] = $24_1 * HEAPF32[$3_1 >> 2];
                              $3_1 = $2_1 + 8 | 0;
                              HEAPF32[$3_1 >> 2] = $24_1 * HEAPF32[$3_1 >> 2];
                              $3_1 = $2_1 + 12 | 0;
                              HEAPF32[$3_1 >> 2] = $24_1 * HEAPF32[$3_1 >> 2];
                              $3_1 = $2_1 + 16 | 0;
                              HEAPF32[$3_1 >> 2] = $24_1 * HEAPF32[$3_1 >> 2];
                              $3_1 = $2_1 + 20 | 0;
                              HEAPF32[$3_1 >> 2] = $24_1 * HEAPF32[$3_1 >> 2];
                              $3_1 = $2_1 + 24 | 0;
                              HEAPF32[$3_1 >> 2] = $24_1 * HEAPF32[$3_1 >> 2];
                              $3_1 = $2_1 + 28 | 0;
                              HEAPF32[$3_1 >> 2] = $24_1 * HEAPF32[$3_1 >> 2];
                              $2_1 = $2_1 + 32 | 0;
                              if (($4_1 | 0) != ($2_1 | 0)) {
                               continue
                              }
                              break;
                             };
                            }
                            $8_1 = HEAP32[$38_1 + 24 >> 2];
                            $2_1 = HEAP32[$38_1 + 20 >> 2];
                            $15_1 = 0;
                            block161 : {
                             if (HEAPU8[1056968]) {
                              $4_1 = HEAP32[264240];
                              $14_1 = HEAP32[264241];
                              $5_1 = HEAP32[264239];
                              $3_1 = HEAP32[264238];
                              break block161;
                             }
                             $80($7_1 + 120 | 0);
                             HEAP8[1056968] = 1;
                             $3_1 = HEAP32[$7_1 + 132 >> 2];
                             $14_1 = $3_1;
                             $4_1 = HEAP32[$7_1 + 128 >> 2];
                             HEAP32[264240] = $4_1;
                             HEAP32[264241] = $3_1;
                             $5_1 = HEAP32[$7_1 + 124 >> 2];
                             $3_1 = HEAP32[$7_1 + 120 >> 2];
                            }
                            $22_1 = $5_1;
                            $10_1 = $3_1;
                            $3_1 = $3_1 + 1 | 0;
                            $6_1 = $3_1 ? $5_1 : $5_1 + 1 | 0;
                            HEAP32[264238] = $3_1;
                            HEAP32[264239] = $6_1;
                            block164 : {
                             block165 : {
                              block162 : {
                               block163 : {
                                if ($8_1) {
                                 if ($8_1 >>> 0 >= 15) {
                                  if ($8_1 >>> 0 > 536870911) {
                                   break block162
                                  }
                                  $3_1 = (($8_1 << 3 >>> 0) / 7 | 0) - 1 | 0;
                                  if ($3_1 >>> 0 > 268435455) {
                                   break block162
                                  }
                                  $19_1 = 1 << 32 - Math_clz32($3_1);
                                  break block163;
                                 }
                                 $19_1 = $8_1 >>> 0 < 4 ? 4 : ($8_1 & 8) + 8 | 0;
                                 break block163;
                                }
                                HEAP32[$7_1 + 144 >> 2] = $4_1;
                                HEAP32[$7_1 + 148 >> 2] = $14_1;
                                HEAP32[$7_1 + 136 >> 2] = $10_1;
                                HEAP32[$7_1 + 140 >> 2] = $22_1;
                                $2_1 = HEAP32[263619];
                                HEAP32[$7_1 + 128 >> 2] = HEAP32[263618];
                                HEAP32[$7_1 + 132 >> 2] = $2_1;
                                $2_1 = HEAP32[263617];
                                HEAP32[$7_1 + 120 >> 2] = HEAP32[263616];
                                HEAP32[$7_1 + 124 >> 2] = $2_1;
                                $11_1 = 1;
                                $17_1 = 1054456;
                                break block164;
                               }
                               $13_1 = $19_1 << 3;
                               $6_1 = $19_1 + 8 | 0;
                               $3_1 = $13_1 + $6_1 | 0;
                               if ($3_1 >>> 0 < $6_1 >>> 0) {
                                break block162
                               }
                               if ($3_1 >>> 0 > 2147483640) {
                                break block162
                               }
                               $3_1 = $82($3_1);
                               if ($3_1) {
                                break block165
                               }
                               $85();
                               wasm2js_trap();
                              }
                              $64();
                              wasm2js_trap();
                             }
                             $5_1 = $3_1 + $13_1 | 0;
                             if ($6_1) {
                              $113($5_1, 255, $6_1)
                             }
                             HEAP32[$7_1 + 144 >> 2] = $4_1;
                             HEAP32[$7_1 + 148 >> 2] = $14_1;
                             HEAP32[$7_1 + 136 >> 2] = $10_1;
                             HEAP32[$7_1 + 140 >> 2] = $22_1;
                             HEAP32[$7_1 + 132 >> 2] = 0;
                             HEAP32[$7_1 + 120 >> 2] = $5_1;
                             $3_1 = $19_1 - 1 | 0;
                             HEAP32[$7_1 + 124 >> 2] = $3_1;
                             HEAP32[$7_1 + 128 >> 2] = $19_1 >>> 0 < 9 ? $3_1 : Math_imul($19_1 >>> 3 | 0, 7);
                             $12_1 = ($8_1 << 2) + $2_1 | 0;
                             $20_1 = HEAP32[$38_1 + 4 >> 2];
                             $37_1 = HEAP32[$38_1 + 8 >> 2];
                             $31_1 = $7_1 + 136 | 0;
                             $3_1 = 0;
                             label65 : while (1) {
                              $16_1 = HEAP32[$7_1 + 148 >> 2];
                              $4_1 = $16_1 ^ 1885693026;
                              $17_1 = $4_1;
                              $26_1 = HEAP32[$2_1 >> 2];
                              $8_1 = HEAP32[$7_1 + 144 >> 2];
                              $15_1 = $26_1 ^ $8_1 ^ 2037671283;
                              $10_1 = __wasm_rotl_i64($15_1, $4_1, 16);
                              $6_1 = HEAP32[$7_1 + 140 >> 2];
                              $19_1 = $6_1;
                              $14_1 = $15_1;
                              $4_1 = HEAP32[$7_1 + 136 >> 2];
                              $15_1 = $4_1 ^ 1852142177;
                              $11_1 = $14_1 + $15_1 | 0;
                              $6_1 = ($6_1 ^ 1819895653) + $17_1 | 0;
                              $14_1 = $11_1 >>> 0 < $15_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $15_1 = $14_1 ^ i64toi32_i32$HIGH_BITS;
                              $32_1 = $15_1;
                              $17_1 = $16_1 ^ 1685025377;
                              $6_1 = $17_1 + ($19_1 ^ 1936682341) | 0;
                              $23_1 = $10_1 ^ $11_1;
                              $22_1 = $8_1 ^ 1852075885;
                              $4_1 = $4_1 ^ 1886610805;
                              $8_1 = $22_1 + $4_1 | 0;
                              $4_1 = $4_1 >>> 0 > $8_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $10_1 = __wasm_rotl_i64($8_1, $4_1, 32);
                              $19_1 = $23_1 + $10_1 | 0;
                              $6_1 = i64toi32_i32$HIGH_BITS + $15_1 | 0;
                              $21_1 = $19_1 ^ $26_1;
                              $10_1 = $10_1 >>> 0 > $19_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $16_1 = $10_1 ^ 67108864;
                              $17_1 = __wasm_rotl_i64($22_1, $17_1, 13);
                              $15_1 = $4_1 ^ i64toi32_i32$HIGH_BITS;
                              $6_1 = $14_1 + $15_1 | 0;
                              $4_1 = $8_1 ^ $17_1;
                              $14_1 = $11_1 + $4_1 | 0;
                              $6_1 = $14_1 >>> 0 < $11_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $15_1 = __wasm_rotl_i64($4_1, $15_1, 17) ^ $14_1;
                              $17_1 = $15_1 + $21_1 | 0;
                              $8_1 = $6_1;
                              $4_1 = $6_1 ^ i64toi32_i32$HIGH_BITS;
                              $6_1 = $4_1 + $16_1 | 0;
                              $6_1 = $15_1 >>> 0 > $17_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $15_1 = __wasm_rotl_i64($15_1, $4_1, 13) ^ $17_1;
                              $11_1 = $6_1;
                              $4_1 = $6_1 ^ i64toi32_i32$HIGH_BITS;
                              $16_1 = __wasm_rotl_i64($23_1, $32_1, 21);
                              $23_1 = $10_1 ^ i64toi32_i32$HIGH_BITS;
                              $22_1 = $16_1 ^ $19_1;
                              $8_1 = __wasm_rotl_i64($14_1, $8_1, 32) ^ 255;
                              $14_1 = $22_1 + $8_1 | 0;
                              $6_1 = i64toi32_i32$HIGH_BITS + $23_1 | 0;
                              $8_1 = $8_1 >>> 0 > $14_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $6_1 = $8_1 + $4_1 | 0;
                              $19_1 = $15_1 + $14_1 | 0;
                              $6_1 = $19_1 >>> 0 < $14_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $15_1 = __wasm_rotl_i64($15_1, $4_1, 17) ^ $19_1;
                              $10_1 = $6_1;
                              $4_1 = $6_1 ^ i64toi32_i32$HIGH_BITS;
                              $21_1 = __wasm_rotl_i64($15_1, $4_1, 13);
                              $16_1 = i64toi32_i32$HIGH_BITS;
                              $32_1 = __wasm_rotl_i64($22_1, $23_1, 16) ^ $14_1;
                              $23_1 = i64toi32_i32$HIGH_BITS ^ $8_1;
                              $8_1 = __wasm_rotl_i64($17_1, $11_1, 32);
                              $14_1 = $8_1 + $32_1 | 0;
                              $6_1 = i64toi32_i32$HIGH_BITS + $23_1 | 0;
                              $8_1 = $8_1 >>> 0 > $14_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $6_1 = $8_1 + $4_1 | 0;
                              $17_1 = $15_1 + $14_1 | 0;
                              $6_1 = $17_1 >>> 0 < $14_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $15_1 = $17_1 ^ $21_1;
                              $11_1 = $6_1;
                              $4_1 = $6_1 ^ $16_1;
                              $22_1 = __wasm_rotl_i64($15_1, $4_1, 17);
                              $21_1 = i64toi32_i32$HIGH_BITS;
                              $6_1 = __wasm_rotl_i64($32_1, $23_1, 21);
                              $23_1 = $8_1 ^ i64toi32_i32$HIGH_BITS;
                              $16_1 = $6_1 ^ $14_1;
                              $8_1 = __wasm_rotl_i64($19_1, $10_1, 32);
                              $19_1 = $16_1 + $8_1 | 0;
                              $6_1 = i64toi32_i32$HIGH_BITS + $23_1 | 0;
                              $8_1 = $8_1 >>> 0 > $19_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $6_1 = $8_1 + $4_1 | 0;
                              $10_1 = $15_1 + $19_1 | 0;
                              $6_1 = $10_1 >>> 0 < $19_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $15_1 = $10_1 ^ $22_1;
                              $14_1 = $6_1;
                              $4_1 = $6_1 ^ $21_1;
                              $22_1 = __wasm_rotl_i64($15_1, $4_1, 13);
                              $21_1 = i64toi32_i32$HIGH_BITS;
                              $6_1 = __wasm_rotl_i64($16_1, $23_1, 16);
                              $23_1 = $8_1 ^ i64toi32_i32$HIGH_BITS;
                              $16_1 = $6_1 ^ $19_1;
                              $19_1 = __wasm_rotl_i64($17_1, $11_1, 32);
                              $8_1 = $16_1 + $19_1 | 0;
                              $6_1 = i64toi32_i32$HIGH_BITS + $23_1 | 0;
                              $17_1 = $4_1;
                              $4_1 = $8_1 >>> 0 < $19_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $6_1 = $17_1 + $4_1 | 0;
                              $15_1 = $8_1 + $15_1 | 0;
                              $6_1 = ($15_1 >>> 0 < $8_1 >>> 0 ? $6_1 + 1 | 0 : $6_1) ^ $21_1;
                              $17_1 = $6_1;
                              $21_1 = $15_1 ^ $22_1;
                              $11_1 = __wasm_rotl_i64($21_1, $6_1, 17);
                              $19_1 = i64toi32_i32$HIGH_BITS;
                              $15_1 = __wasm_rotl_i64($16_1, $23_1, 21);
                              $6_1 = $4_1 ^ i64toi32_i32$HIGH_BITS;
                              $4_1 = $8_1 ^ $15_1;
                              $15_1 = __wasm_rotl_i64($4_1, $6_1, 16);
                              $8_1 = i64toi32_i32$HIGH_BITS;
                              $16_1 = $4_1;
                              $4_1 = __wasm_rotl_i64($10_1, $14_1, 32);
                              $10_1 = $16_1 + $4_1 | 0;
                              $6_1 = i64toi32_i32$HIGH_BITS + $6_1 | 0;
                              $6_1 = $4_1 >>> 0 > $10_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $14_1 = __wasm_rotl_i64($10_1 ^ $15_1, $6_1 ^ $8_1, 21) ^ $11_1;
                              $15_1 = i64toi32_i32$HIGH_BITS ^ $19_1;
                              $6_1 = $6_1 + $17_1 | 0;
                              $4_1 = $10_1 + $21_1 | 0;
                              $8_1 = $4_1 >>> 0 < $21_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $14_1 = $4_1 ^ ($8_1 ^ $14_1);
                              $4_1 = $8_1 ^ $15_1;
                              if (!HEAP32[$7_1 + 128 >> 2]) {
                               $65($7_1 + 120 | 0, $31_1);
                               $5_1 = HEAP32[$7_1 + 120 >> 2];
                              }
                              $2_1 = $2_1 + 4 | 0;
                              $23_1 = HEAP32[$7_1 + 124 >> 2];
                              $19_1 = $23_1 & $14_1;
                              $17_1 = ($4_1 & 33554431) << 7 | $14_1 >>> 25;
                              $15_1 = __wasm_i64_mul($17_1 & 127, 0, 16843009, 16843009);
                              $11_1 = i64toi32_i32$HIGH_BITS;
                              $21_1 = 0;
                              $16_1 = 0;
                              while (1) {
                               block168 : {
                                block169 : {
                                 block167 : {
                                  $6_1 = $5_1 + $19_1 | 0;
                                  $4_1 = HEAPU8[$6_1 | 0] | HEAPU8[$6_1 + 1 | 0] << 8 | (HEAPU8[$6_1 + 2 | 0] << 16 | HEAPU8[$6_1 + 3 | 0] << 24);
                                  $22_1 = $15_1 ^ $4_1;
                                  $10_1 = $22_1 ^ -1;
                                  $14_1 = $22_1 - 16843009 | 0;
                                  $6_1 = HEAPU8[$6_1 + 4 | 0] | HEAPU8[$6_1 + 5 | 0] << 8 | (HEAPU8[$6_1 + 6 | 0] << 16 | HEAPU8[$6_1 + 7 | 0] << 24);
                                  $8_1 = $11_1 ^ $6_1;
                                  $8_1 = ($8_1 ^ -1) & $8_1 - (($22_1 >>> 0 < 16843009) + 16843009 | 0) & -2139062144;
                                  $22_1 = $8_1;
                                  $10_1 = $10_1 & $14_1 & -2139062144;
                                  block166 : {
                                   if ($8_1 | $10_1) {
                                    while (1) {
                                     $8_1 = $23_1 & (__wasm_ctz_i64($10_1, $22_1) >>> 3 | 0) + $19_1;
                                     if (($26_1 | 0) == HEAP32[($5_1 - ($8_1 << 3) | 0) - 8 >> 2]) {
                                      $4_1 = 0 - $8_1 | 0;
                                      break block166;
                                     }
                                     $8_1 = $22_1 & $22_1 - !$10_1;
                                     $22_1 = $8_1;
                                     $10_1 = $10_1 & $10_1 - 1;
                                     if ($8_1 | $10_1) {
                                      continue
                                     }
                                     break;
                                    }
                                   }
                                   $14_1 = $4_1 & -2139062144;
                                   $8_1 = $6_1 & -2139062144;
                                   if (($21_1 | 0) != 1) {
                                    if (!($8_1 | $14_1)) {
                                     break block167
                                    }
                                    $13_1 = $23_1 & (__wasm_ctz_i64($14_1, $8_1) >>> 3 | 0) + $19_1;
                                   }
                                   if (!($4_1 << 1 & $14_1 | ($6_1 << 1 | $4_1 >>> 31) & $8_1)) {
                                    $21_1 = 1;
                                    break block168;
                                   }
                                   $19_1 = HEAP8[$5_1 + $13_1 | 0];
                                   if (($19_1 | 0) >= 0) {
                                    $13_1 = __wasm_ctz_i64(HEAP32[$5_1 >> 2] & -2139062144, HEAP32[$5_1 + 4 >> 2] & -2139062144) >>> 3 | 0;
                                    $19_1 = HEAPU8[$13_1 + $5_1 | 0];
                                   }
                                   $4_1 = $17_1 & 127;
                                   HEAP8[$5_1 + $13_1 | 0] = $4_1;
                                   HEAP8[(($23_1 & $13_1 - 8) + $5_1 | 0) + 8 | 0] = $4_1;
                                   HEAP32[($5_1 - ($13_1 << 3) | 0) - 8 >> 2] = $26_1;
                                   HEAP32[$7_1 + 132 >> 2] = HEAP32[$7_1 + 132 >> 2] + 1;
                                   HEAP32[$7_1 + 128 >> 2] = HEAP32[$7_1 + 128 >> 2] - ($19_1 & 1);
                                   $4_1 = 0 - $13_1 | 0;
                                  }
                                  HEAP32[(($4_1 << 3) + $5_1 | 0) - 4 >> 2] = $3_1;
                                  if ($26_1 >>> 0 >= $37_1 >>> 0) {
                                   break block169
                                  }
                                  $4_1 = $3_1;
                                  $3_1 = HEAP32[($20_1 + Math_imul($26_1, 112) | 0) + 8 >> 2];
                                  $3_1 = $4_1 + HEAPU8[($3_1 >>> 0 <= 1 ? 1 : $3_1 - 2 | 0) + 1056036 | 0] | 0;
                                  if (($2_1 | 0) != ($12_1 | 0)) {
                                   continue label65
                                  }
                                  $11_1 = !HEAP32[$7_1 + 132 >> 2];
                                  $17_1 = HEAP32[$7_1 + 120 >> 2];
                                  $15_1 = HEAP32[$7_1 + 124 >> 2];
                                  $4_1 = HEAP32[$7_1 + 144 >> 2];
                                  $14_1 = HEAP32[$7_1 + 148 >> 2];
                                  $10_1 = HEAP32[$7_1 + 136 >> 2];
                                  $22_1 = HEAP32[$7_1 + 140 >> 2];
                                  break block164;
                                 }
                                 $21_1 = 0;
                                 break block168;
                                }
                                $12($26_1, $37_1, 1054544);
                                wasm2js_trap();
                               }
                               $16_1 = $16_1 + 8 | 0;
                               $19_1 = $23_1 & $16_1 + $19_1;
                               continue;
                              };
                             };
                            }
                            $19_1 = 0;
                            HEAP32[$7_1 + 56 >> 2] = 0;
                            HEAP32[$7_1 + 48 >> 2] = 0;
                            HEAP32[$7_1 + 52 >> 2] = 4;
                            $3_1 = $14_1 ^ 1685025377;
                            $6_1 = $3_1 + ($22_1 ^ 1936682341) | 0;
                            $5_1 = $4_1 ^ 1852075885;
                            $2_1 = $10_1 ^ 1886610805;
                            $8_1 = $5_1 + $2_1 | 0;
                            $6_1 = $2_1 >>> 0 > $8_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                            $31_1 = __wasm_rotl_i64($8_1, $6_1, 32);
                            $40_1 = i64toi32_i32$HIGH_BITS;
                            $3_1 = __wasm_rotl_i64($5_1, $3_1, 13);
                            $2_1 = $6_1 ^ i64toi32_i32$HIGH_BITS;
                            $33_1 = $2_1;
                            $62_1 = $3_1 ^ $8_1;
                            $32_1 = __wasm_rotl_i64($62_1, $2_1, 17);
                            $47_1 = i64toi32_i32$HIGH_BITS;
                            $55_1 = $4_1 ^ 2037671283;
                            $49_1 = $14_1 ^ 1885693026;
                            $39_1 = $10_1 ^ 1852142177;
                            $58_1 = $22_1 ^ 1819895653;
                            $48_1 = HEAP32[$38_1 + 4 >> 2];
                            $36_1 = HEAP32[$38_1 + 8 >> 2];
                            $13_1 = 4;
                            $8_1 = $50_1;
                            while (1) {
                             block171 : {
                              block170 : {
                               $23_1 = HEAP32[$8_1 >> 2];
                               if ($23_1 >>> 0 < $36_1 >>> 0) {
                                $8_1 = $8_1 + 4 | 0;
                                $4_1 = 1;
                                $5_1 = 0;
                                $2_1 = HEAP32[($48_1 + Math_imul($23_1, 112) | 0) + 8 >> 2];
                                $2_1 = 1 << ($2_1 >>> 0 <= 1 ? 1 : $2_1 - 2 | 0);
                                if ($2_1 & 102) {
                                 break block170
                                }
                                if ($2_1 & 17) {
                                 break block171
                                }
                                $4_1 = 3;
                                $5_1 = 1;
                                break block171;
                               }
                               $12($23_1, $36_1, 1054544);
                               wasm2js_trap();
                              }
                              $5_1 = 1;
                             }
                             block172 : {
                              if ($11_1) {
                               break block172
                              }
                              $3_1 = $23_1 ^ $55_1;
                              $14_1 = __wasm_rotl_i64($3_1, $49_1, 16);
                              $6_1 = $49_1 + $58_1 | 0;
                              $3_1 = $3_1 + $39_1 | 0;
                              $2_1 = $3_1 >>> 0 < $39_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $12_1 = $2_1 ^ i64toi32_i32$HIGH_BITS;
                              $6_1 = $40_1 + $12_1 | 0;
                              $20_1 = $3_1 ^ $14_1;
                              $16_1 = $31_1 + $20_1 | 0;
                              $6_1 = $16_1 >>> 0 < $31_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $14_1 = $16_1 ^ $23_1;
                              $26_1 = $6_1;
                              $21_1 = $6_1 ^ 67108864;
                              $6_1 = $2_1 + $33_1 | 0;
                              $10_1 = $3_1 + $62_1 | 0;
                              $6_1 = $10_1 >>> 0 < $62_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $2_1 = $14_1;
                              $14_1 = $10_1 ^ $32_1;
                              $22_1 = $2_1 + $14_1 | 0;
                              $3_1 = $6_1;
                              $2_1 = $47_1 ^ $3_1;
                              $6_1 = $2_1 + $21_1 | 0;
                              $6_1 = $14_1 >>> 0 > $22_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $14_1 = __wasm_rotl_i64($14_1, $2_1, 13) ^ $22_1;
                              $21_1 = $6_1;
                              $2_1 = $6_1 ^ i64toi32_i32$HIGH_BITS;
                              $6_1 = __wasm_rotl_i64($20_1, $12_1, 21);
                              $30_1 = $26_1 ^ i64toi32_i32$HIGH_BITS;
                              $37_1 = $6_1 ^ $16_1;
                              $3_1 = __wasm_rotl_i64($10_1, $3_1, 32) ^ 255;
                              $10_1 = $37_1 + $3_1 | 0;
                              $6_1 = i64toi32_i32$HIGH_BITS + $30_1 | 0;
                              $3_1 = $3_1 >>> 0 > $10_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $6_1 = $3_1 + $2_1 | 0;
                              $16_1 = $10_1 + $14_1 | 0;
                              $6_1 = $16_1 >>> 0 < $10_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $14_1 = __wasm_rotl_i64($14_1, $2_1, 17) ^ $16_1;
                              $26_1 = $6_1;
                              $2_1 = $6_1 ^ i64toi32_i32$HIGH_BITS;
                              $12_1 = __wasm_rotl_i64($14_1, $2_1, 13);
                              $20_1 = i64toi32_i32$HIGH_BITS;
                              $44_1 = __wasm_rotl_i64($37_1, $30_1, 16) ^ $10_1;
                              $30_1 = i64toi32_i32$HIGH_BITS ^ $3_1;
                              $3_1 = __wasm_rotl_i64($22_1, $21_1, 32);
                              $10_1 = $3_1 + $44_1 | 0;
                              $6_1 = i64toi32_i32$HIGH_BITS + $30_1 | 0;
                              $3_1 = $3_1 >>> 0 > $10_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $6_1 = $3_1 + $2_1 | 0;
                              $22_1 = $10_1 + $14_1 | 0;
                              $6_1 = $22_1 >>> 0 < $10_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $14_1 = $12_1 ^ $22_1;
                              $21_1 = $6_1;
                              $2_1 = $6_1 ^ $20_1;
                              $37_1 = __wasm_rotl_i64($14_1, $2_1, 17);
                              $12_1 = i64toi32_i32$HIGH_BITS;
                              $6_1 = __wasm_rotl_i64($44_1, $30_1, 21);
                              $30_1 = $3_1 ^ i64toi32_i32$HIGH_BITS;
                              $20_1 = $6_1 ^ $10_1;
                              $3_1 = __wasm_rotl_i64($16_1, $26_1, 32);
                              $16_1 = $20_1 + $3_1 | 0;
                              $6_1 = i64toi32_i32$HIGH_BITS + $30_1 | 0;
                              $3_1 = $3_1 >>> 0 > $16_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $6_1 = $3_1 + $2_1 | 0;
                              $26_1 = $14_1 + $16_1 | 0;
                              $6_1 = $26_1 >>> 0 < $16_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $14_1 = $26_1 ^ $37_1;
                              $10_1 = $6_1;
                              $2_1 = $6_1 ^ $12_1;
                              $37_1 = __wasm_rotl_i64($14_1, $2_1, 13);
                              $12_1 = i64toi32_i32$HIGH_BITS;
                              $6_1 = __wasm_rotl_i64($20_1, $30_1, 16);
                              $30_1 = $3_1 ^ i64toi32_i32$HIGH_BITS;
                              $20_1 = $6_1 ^ $16_1;
                              $16_1 = __wasm_rotl_i64($22_1, $21_1, 32);
                              $3_1 = $20_1 + $16_1 | 0;
                              $6_1 = i64toi32_i32$HIGH_BITS + $30_1 | 0;
                              $22_1 = $2_1;
                              $2_1 = $3_1 >>> 0 < $16_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $6_1 = $22_1 + $2_1 | 0;
                              $14_1 = $3_1 + $14_1 | 0;
                              $6_1 = ($14_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1) ^ $12_1;
                              $22_1 = $6_1;
                              $12_1 = $14_1 ^ $37_1;
                              $21_1 = __wasm_rotl_i64($12_1, $6_1, 17);
                              $16_1 = i64toi32_i32$HIGH_BITS;
                              $14_1 = __wasm_rotl_i64($20_1, $30_1, 21);
                              $6_1 = $2_1 ^ i64toi32_i32$HIGH_BITS;
                              $2_1 = $3_1 ^ $14_1;
                              $14_1 = __wasm_rotl_i64($2_1, $6_1, 16);
                              $3_1 = i64toi32_i32$HIGH_BITS;
                              $20_1 = $2_1;
                              $2_1 = __wasm_rotl_i64($26_1, $10_1, 32);
                              $26_1 = $20_1 + $2_1 | 0;
                              $6_1 = i64toi32_i32$HIGH_BITS + $6_1 | 0;
                              $6_1 = $2_1 >>> 0 > $26_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $10_1 = __wasm_rotl_i64($14_1 ^ $26_1, $6_1 ^ $3_1, 21) ^ $21_1;
                              $14_1 = i64toi32_i32$HIGH_BITS ^ $16_1;
                              $6_1 = $6_1 + $22_1 | 0;
                              $2_1 = $12_1 + $26_1 | 0;
                              $3_1 = $2_1 >>> 0 < $12_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                              $10_1 = $2_1 ^ ($3_1 ^ $10_1);
                              $2_1 = $3_1 ^ $14_1;
                              $3_1 = $10_1 & $15_1;
                              $26_1 = __wasm_i64_mul((($2_1 & 33554431) << 7 | $10_1 >>> 25) & 127, 0, 16843009, 16843009);
                              $12_1 = i64toi32_i32$HIGH_BITS;
                              $14_1 = 0;
                              while (1) {
                               block173 : {
                                $6_1 = $3_1 + $17_1 | 0;
                                $2_1 = HEAPU8[$6_1 | 0] | HEAPU8[$6_1 + 1 | 0] << 8 | (HEAPU8[$6_1 + 2 | 0] << 16 | HEAPU8[$6_1 + 3 | 0] << 24);
                                $16_1 = $26_1 ^ $2_1;
                                $20_1 = $16_1 ^ -1;
                                $21_1 = $16_1 - 16843009 | 0;
                                $6_1 = HEAPU8[$6_1 + 4 | 0] | HEAPU8[$6_1 + 5 | 0] << 8 | (HEAPU8[$6_1 + 6 | 0] << 16 | HEAPU8[$6_1 + 7 | 0] << 24);
                                $10_1 = $12_1 ^ $6_1;
                                $16_1 = ($10_1 ^ -1) & $10_1 - (($16_1 >>> 0 < 16843009) + 16843009 | 0) & -2139062144;
                                $22_1 = $16_1;
                                $10_1 = $20_1 & $21_1 & -2139062144;
                                if ($16_1 | $10_1) {
                                 while (1) {
                                  $16_1 = $17_1 - (((__wasm_ctz_i64($10_1, $22_1) >>> 3 | 0) + $3_1 & $15_1) << 3) | 0;
                                  if (($23_1 | 0) == HEAP32[$16_1 - 8 >> 2]) {
                                   break block173
                                  }
                                  $16_1 = $22_1 & $22_1 - !$10_1;
                                  $22_1 = $16_1;
                                  $10_1 = $10_1 & $10_1 - 1;
                                  if ($16_1 | $10_1) {
                                   continue
                                  }
                                  break;
                                 }
                                }
                                if ($2_1 << 1 & $2_1 & -2139062144 | ($6_1 << 1 | $2_1 >>> 31) & $6_1 & -2139062144) {
                                 break block172
                                }
                                $14_1 = $14_1 + 8 | 0;
                                $3_1 = $14_1 + $3_1 & $15_1;
                                continue;
                               }
                               break;
                              };
                              if (!$5_1) {
                               break block172
                              }
                              $2_1 = HEAP32[$16_1 - 4 >> 2];
                              $5_1 = $19_1 << 2;
                              $3_1 = HEAP32[$7_1 + 48 >> 2];
                              while (1) {
                               if (($3_1 | 0) == ($19_1 | 0)) {
                                $9($7_1 + 48 | 0);
                                $13_1 = HEAP32[$7_1 + 52 >> 2];
                                $3_1 = HEAP32[$7_1 + 48 >> 2];
                               }
                               HEAP32[$5_1 + $13_1 >> 2] = $2_1;
                               $19_1 = $19_1 + 1 | 0;
                               HEAP32[$7_1 + 56 >> 2] = $19_1;
                               $2_1 = $2_1 + 1 | 0;
                               $5_1 = $5_1 + 4 | 0;
                               $4_1 = $4_1 - 1 | 0;
                               if ($4_1) {
                                continue
                               }
                               break;
                              };
                             }
                             if (($8_1 | 0) != ($64_1 | 0)) {
                              continue
                             }
                             break;
                            };
                            $33_1 = HEAP32[$7_1 + 52 >> 2];
                            $47_1 = HEAP32[$7_1 + 48 >> 2];
                            $2_1 = HEAP32[$7_1 + 124 >> 2];
                            block174 : {
                             if (!$2_1) {
                              break block174
                             }
                             $3_1 = $2_1 << 3;
                             $2_1 = ($3_1 + $2_1 | 0) + 17 | 0;
                             if (!$2_1) {
                              break block174
                             }
                             $4((HEAP32[$7_1 + 120 >> 2] - $3_1 | 0) - 8 | 0, $2_1);
                            }
                            $31($7_1 + 108 | 0, $38_1);
                            $36_1 = HEAP32[$7_1 + 116 >> 2];
                            $39_1 = $36_1 << 2;
                            $30_1 = HEAP32[$7_1 + 112 >> 2];
                            $40_1 = 4;
                            $31_1 = 4;
                            block175 : {
                             if (!$36_1) {
                              break block175
                             }
                             $40_1 = $82($39_1);
                             if (!$40_1) {
                              break block21
                             }
                             $2_1 = !$39_1;
                             if (!$2_1) {
                              $112($40_1, $30_1, $39_1)
                             }
                             $31_1 = $82($39_1);
                             if (!$31_1) {
                              break block21
                             }
                             if ($2_1) {
                              break block175
                             }
                             $112($31_1, $30_1, $39_1);
                            }
                            HEAP32[$7_1 + 52 >> 2] = 4;
                            $2_1 = HEAP32[263705];
                            HEAP32[$7_1 + 56 >> 2] = HEAP32[263704];
                            HEAP32[$7_1 + 60 >> 2] = $2_1;
                            $2_1 = HEAP32[263707];
                            HEAP32[$7_1 + 64 >> 2] = HEAP32[263706];
                            HEAP32[$7_1 + 68 >> 2] = $2_1;
                            $37_1 = $7_1 + 56 | 0;
                            $24_1 = $45_1;
                            $2_1 = 0;
                            block198 : {
                             while (1) {
                              $17_1 = $2_1 + 1 | 0;
                              HEAP32[$7_1 + 48 >> 2] = $17_1;
                              $29_1 = HEAPF32[$37_1 + ($2_1 << 2) >> 2];
                              $12_1 = !$39_1;
                              if (!$12_1) {
                               $112($31_1, $30_1, $39_1)
                              }
                              $55_1 = HEAP32[$38_1 + 8 >> 2];
                              $48_1 = HEAP32[$38_1 + 4 >> 2];
                              $13_1 = 0;
                              $10_1 = 0;
                              $5_1 = $50_1;
                              block189 : {
                               while (1) {
                                $2_1 = $13_1;
                                block196 : {
                                 block190 : {
                                  block183 : {
                                   block188 : {
                                    block187 : {
                                     block178 : {
                                      block177 : {
                                       while (1) {
                                        $3_1 = HEAP32[$5_1 >> 2];
                                        if ($3_1 >>> 0 < $55_1 >>> 0) {
                                         $13_1 = $2_1 + 1 | 0;
                                         $5_1 = $5_1 + 4 | 0;
                                         $3_1 = HEAP32[($48_1 + Math_imul($3_1, 112) | 0) + 8 >> 2];
                                         $3_1 = 1 << ($3_1 >>> 0 <= 1 ? 1 : $3_1 - 2 | 0);
                                         if (!($3_1 & 17)) {
                                          block186 : {
                                           if (!($3_1 & 102)) {
                                            if ($10_1 >>> 0 >= $19_1 >>> 0) {
                                             break block176
                                            }
                                            $32_1 = $10_1 << 2;
                                            $6_1 = HEAP32[$32_1 + $33_1 >> 2];
                                            if ($2_1) {
                                             $2_1 = $2_1 - 1 | 0;
                                             if ($2_1 >>> 0 >= $53_1 >>> 0) {
                                              break block177
                                             }
                                             $2_1 = HEAP32[($2_1 << 2) + $50_1 >> 2];
                                             if ($2_1 >>> 0 >= $55_1 >>> 0) {
                                              break block178
                                             }
                                             $15_1 = $48_1 + Math_imul($2_1, 112) | 0;
                                             $8_1 = HEAP32[$15_1 + 76 >> 2];
                                             $44_1 = HEAP32[$15_1 + 72 >> 2];
                                             $23_1 = Math_imul($8_1, $44_1);
                                             if ($23_1 >>> 0 > 1073741823) {
                                              break block34
                                             }
                                             $3_1 = $23_1 << 2;
                                             if ($3_1 >>> 0 >= 2147483645) {
                                              break block34
                                             }
                                             $4_1 = HEAPU8[$15_1 + 80 | 0];
                                             block179 : {
                                              if (!$3_1) {
                                               $26_1 = 4;
                                               $22_1 = 0;
                                               break block179;
                                              }
                                              $26_1 = $82($3_1);
                                              if (!$26_1) {
                                               break block21
                                              }
                                              $22_1 = $23_1;
                                             }
                                             $2_1 = $4_1 ^ 1;
                                             $11_1 = $26_1;
                                             block180 : {
                                              switch ($23_1 | 0) {
                                              default:
                                               $3_1 = $3_1 - 4 | 0;
                                               if ($3_1) {
                                                $113($26_1, 0, $3_1)
                                               }
                                               $11_1 = $3_1 + $26_1 | 0;
                                              case 1:
                                               HEAP32[$11_1 >> 2] = 0;
                                               break;
                                              case 0:
                                               break block180;
                                              };
                                             }
                                             HEAP8[$7_1 + 140 | 0] = $2_1;
                                             HEAP32[$7_1 + 136 >> 2] = $44_1;
                                             HEAP32[$7_1 + 132 >> 2] = $8_1;
                                             HEAP32[$7_1 + 128 >> 2] = $23_1;
                                             HEAP32[$7_1 + 124 >> 2] = $26_1;
                                             HEAP32[$7_1 + 120 >> 2] = $22_1;
                                             if (!$44_1) {
                                              break block183
                                             }
                                             if (!$8_1) {
                                              break block183
                                             }
                                             $16_1 = HEAP32[$15_1 + 64 >> 2];
                                             $58_1 = HEAP32[$15_1 + 68 >> 2];
                                             block185 : {
                                              block184 : {
                                               if (!($4_1 & 1)) {
                                                $14_1 = $44_1 << 2;
                                                $2_1 = 0;
                                                $21_1 = $26_1;
                                                while (1) {
                                                 $15_1 = $2_1 + 1 | 0;
                                                 $3_1 = $8_1;
                                                 $4_1 = 0;
                                                 while (1) {
                                                  if ($2_1 >>> 0 >= $58_1 >>> 0) {
                                                   break block184
                                                  }
                                                  if ($2_1 >>> 0 >= $23_1 >>> 0) {
                                                   break block185
                                                  }
                                                  HEAPF32[$4_1 + $21_1 >> 2] = HEAPF32[$4_1 + $16_1 >> 2];
                                                  $4_1 = $4_1 + $14_1 | 0;
                                                  $2_1 = $2_1 + $44_1 | 0;
                                                  $3_1 = $3_1 - 1 | 0;
                                                  if ($3_1) {
                                                   continue
                                                  }
                                                  break;
                                                 };
                                                 $21_1 = $21_1 + 4 | 0;
                                                 $16_1 = $16_1 + 4 | 0;
                                                 $2_1 = $15_1;
                                                 if (($44_1 | 0) != ($2_1 | 0)) {
                                                  continue
                                                 }
                                                 break;
                                                };
                                                break block183;
                                               }
                                               $11_1 = $8_1 << 2;
                                               $14_1 = 0;
                                               $15_1 = $26_1;
                                               $20_1 = 0;
                                               while (1) {
                                                $20_1 = $20_1 + 1 | 0;
                                                $21_1 = $8_1;
                                                $4_1 = $15_1;
                                                $3_1 = $16_1;
                                                $2_1 = $14_1;
                                                while (1) {
                                                 if ($2_1 >>> 0 >= $58_1 >>> 0) {
                                                  break block184
                                                 }
                                                 if ($2_1 >>> 0 >= $23_1 >>> 0) {
                                                  break block185
                                                 }
                                                 HEAPF32[$4_1 >> 2] = HEAPF32[$3_1 >> 2];
                                                 $4_1 = $4_1 + 4 | 0;
                                                 $3_1 = $3_1 + 4 | 0;
                                                 $2_1 = $2_1 + 1 | 0;
                                                 $21_1 = $21_1 - 1 | 0;
                                                 if ($21_1) {
                                                  continue
                                                 }
                                                 break;
                                                };
                                                $15_1 = $11_1 + $15_1 | 0;
                                                $16_1 = $11_1 + $16_1 | 0;
                                                $14_1 = $8_1 + $14_1 | 0;
                                                if (($20_1 | 0) != ($44_1 | 0)) {
                                                 continue
                                                }
                                                break;
                                               };
                                               break block183;
                                              }
                                              $12($2_1, $58_1, 1055332);
                                              wasm2js_trap();
                                             }
                                             $12($2_1, $23_1, 1055348);
                                             wasm2js_trap();
                                            }
                                            $4_1 = 0;
                                            $2_1 = 3;
                                            break block186;
                                           }
                                           if ($10_1 >>> 0 >= $19_1 >>> 0) {
                                            break block187
                                           }
                                           $6_1 = HEAP32[$33_1 + ($10_1 << 2) >> 2];
                                           $4_1 = 1;
                                           $2_1 = 1;
                                          }
                                          if ($6_1 >>> 0 >= $36_1 >>> 0) {
                                           break block188
                                          }
                                          if ($9_1 >>> 0 <= $10_1 >>> 0) {
                                           break block188
                                          }
                                          $3_1 = ($6_1 << 2) + $31_1 | 0;
                                          HEAPF32[$3_1 >> 2] = HEAPF32[$3_1 >> 2] + Math_fround($29_1 * HEAPF32[($10_1 << 2) + $27_1 >> 2]);
                                          break block188;
                                         }
                                         $2_1 = $13_1;
                                         if (($5_1 | 0) != ($64_1 | 0)) {
                                          continue
                                         }
                                         break block189;
                                        }
                                        break;
                                       };
                                       $12($3_1, $55_1, 1055024);
                                       wasm2js_trap();
                                      }
                                      $12($2_1, $53_1, 1055056);
                                      wasm2js_trap();
                                     }
                                     $12($2_1, $55_1, 1055072);
                                     wasm2js_trap();
                                    }
                                    $12($10_1, $19_1, 1055040);
                                    wasm2js_trap();
                                   }
                                   if ($4_1) {
                                    break block190
                                   }
                                   $3_1 = $6_1 + 1 | 0;
                                   block191 : {
                                    if ($3_1 >>> 0 >= $36_1 >>> 0) {
                                     break block191
                                    }
                                    $4_1 = $10_1 + 1 | 0;
                                    if ($4_1 >>> 0 >= $9_1 >>> 0) {
                                     break block191
                                    }
                                    $3_1 = ($3_1 << 2) + $31_1 | 0;
                                    HEAPF32[$3_1 >> 2] = HEAPF32[$3_1 >> 2] + Math_fround($29_1 * HEAPF32[($4_1 << 2) + $27_1 >> 2]);
                                   }
                                   $3_1 = $6_1 + 2 | 0;
                                   if ($3_1 >>> 0 >= $36_1 >>> 0) {
                                    break block190
                                   }
                                   $4_1 = $10_1 + 2 | 0;
                                   if ($4_1 >>> 0 >= $9_1 >>> 0) {
                                    break block190
                                   }
                                   $3_1 = ($3_1 << 2) + $31_1 | 0;
                                   HEAPF32[$3_1 >> 2] = HEAPF32[$3_1 >> 2] + Math_fround($29_1 * HEAPF32[($4_1 << 2) + $27_1 >> 2]);
                                   break block190;
                                  }
                                  $15_1 = $82(12);
                                  if (!$15_1) {
                                   break block21
                                  }
                                  HEAP32[$15_1 >> 2] = 0;
                                  HEAP32[$15_1 + 4 >> 2] = 0;
                                  $2_1 = $15_1 + 8 | 0;
                                  HEAP32[$2_1 >> 2] = 0;
                                  HEAP32[$7_1 + 168 >> 2] = 1;
                                  HEAP32[$7_1 + 160 >> 2] = 3;
                                  HEAP32[$7_1 + 164 >> 2] = 3;
                                  HEAP32[$7_1 + 156 >> 2] = $15_1;
                                  HEAP32[$7_1 + 152 >> 2] = 3;
                                  if ($9_1 >>> 0 <= $10_1 >>> 0) {
                                   break block192
                                  }
                                  HEAPF32[$15_1 >> 2] = HEAPF32[$27_1 + $32_1 >> 2];
                                  $3_1 = $10_1 + 1 | 0;
                                  if ($3_1 >>> 0 >= $9_1 >>> 0) {
                                   break block193
                                  }
                                  HEAPF32[$15_1 + 4 >> 2] = HEAPF32[($3_1 << 2) + $27_1 >> 2];
                                  block195 : {
                                   block194 : {
                                    $3_1 = $10_1 + 2 | 0;
                                    if ($3_1 >>> 0 < $9_1 >>> 0) {
                                     HEAPF32[$2_1 >> 2] = HEAPF32[($3_1 << 2) + $27_1 >> 2];
                                     $18($7_1 + 172 | 0, $7_1 + 120 | 0, $7_1 + 152 | 0);
                                     $4_1 = HEAP32[$7_1 + 176 >> 2];
                                     $8_1 = HEAP32[$7_1 + 180 >> 2];
                                     $3_1 = HEAP32[$7_1 + 184 >> 2];
                                     if ($6_1 >>> 0 < $36_1 >>> 0) {
                                      break block194
                                     }
                                     break block195;
                                    }
                                    $12($3_1, $9_1, 1055120);
                                    wasm2js_trap();
                                   }
                                   if (!$3_1) {
                                    break block4
                                   }
                                   if (!$8_1) {
                                    $8_1 = 0;
                                    $0_1 = 0;
                                    break block196;
                                   }
                                   $2_1 = ($6_1 << 2) + $31_1 | 0;
                                   HEAPF32[$2_1 >> 2] = HEAPF32[$2_1 >> 2] + Math_fround($29_1 * HEAPF32[$4_1 >> 2]);
                                  }
                                  $2_1 = $6_1 + 1 | 0;
                                  if ($2_1 >>> 0 < $36_1 >>> 0) {
                                   if ($3_1 >>> 0 < 2) {
                                    break block4
                                   }
                                   if ($8_1 >>> 0 < 2) {
                                    $0_1 = 1;
                                    break block196;
                                   }
                                   $2_1 = ($2_1 << 2) + $31_1 | 0;
                                   HEAPF32[$2_1 >> 2] = HEAPF32[$2_1 >> 2] + Math_fround($29_1 * HEAPF32[$4_1 + 4 >> 2]);
                                  }
                                  $2_1 = $6_1 + 2 | 0;
                                  if ($2_1 >>> 0 < $36_1 >>> 0) {
                                   if ($3_1 >>> 0 < 3) {
                                    break block4
                                   }
                                   if ($8_1 >>> 0 < 3) {
                                    $0_1 = 2;
                                    break block196;
                                   }
                                   $2_1 = ($2_1 << 2) + $31_1 | 0;
                                   HEAPF32[$2_1 >> 2] = HEAPF32[$2_1 >> 2] + Math_fround($29_1 * HEAPF32[$4_1 + 8 >> 2]);
                                  }
                                  $2_1 = HEAP32[$7_1 + 172 >> 2];
                                  if ($2_1) {
                                   $4($4_1, $2_1 << 2)
                                  }
                                  $4($15_1, 12);
                                  if ($22_1) {
                                   $4($26_1, $22_1 << 2)
                                  }
                                  $2_1 = 3;
                                 }
                                 $10_1 = $2_1 + $10_1 | 0;
                                 if (($5_1 | 0) == ($64_1 | 0)) {
                                  break block189
                                 }
                                 continue;
                                }
                                break;
                               };
                               $12($0_1, $8_1, 1055504);
                               wasm2js_trap();
                              }
                              $33($38_1, $31_1, $36_1);
                              $10($38_1);
                              $2_1 = HEAP32[$38_1 + 8 >> 2];
                              if ($2_1 >>> 0 <= $56_1 >>> 0) {
                               break block197
                              }
                              $2_1 = $7_1 + 172 | 0;
                              $14($2_1, (HEAP32[$38_1 + 4 >> 2] + Math_imul($56_1, 112) | 0) + 60 | 0);
                              $78($7_1 + 120 | 0, $0_1, $2_1);
                              $3_1 = HEAP32[$7_1 + 132 >> 2];
                              if (!$3_1) {
                               break block4
                              }
                              $2_1 = HEAP32[$7_1 + 128 >> 2];
                              if (!$2_1) {
                               break block6
                              }
                              if (($3_1 | 0) == 1) {
                               break block4
                              }
                              if (($2_1 | 0) == 1) {
                               break block5
                              }
                              if ($3_1 >>> 0 <= 2) {
                               break block4
                              }
                              if ($2_1 >>> 0 <= 2) {
                               break block3
                              }
                              $3_1 = HEAP32[$7_1 + 124 >> 2];
                              $29_1 = HEAPF32[$3_1 >> 2];
                              $34_1 = Math_fround($29_1 * $29_1);
                              $29_1 = HEAPF32[$3_1 + 4 >> 2];
                              $34_1 = Math_fround($34_1 + Math_fround($29_1 * $29_1));
                              $29_1 = HEAPF32[$3_1 + 8 >> 2];
                              $29_1 = Math_fround(Math_sqrt(Math_fround($34_1 + Math_fround($29_1 * $29_1))));
                              if ($45_1 > $29_1) {
                               break block198
                              }
                              if ($24_1 > $29_1) {
                               if (!$12_1) {
                                $112($40_1, $31_1, $39_1)
                               }
                               $24_1 = $29_1;
                              }
                              $2_1 = HEAP32[$7_1 + 120 >> 2];
                              if ($2_1) {
                               $4($3_1, $2_1 << 2)
                              }
                              $2_1 = HEAP32[$7_1 + 172 >> 2];
                              if ($2_1) {
                               $4(HEAP32[$7_1 + 176 >> 2], $2_1 << 2)
                              }
                              $2_1 = $17_1;
                              if (($2_1 | 0) != 4) {
                               continue
                              }
                              break;
                             };
                             $18_1 = HEAPF64[$1_1 >> 3];
                             $18_1 = $18_1 + $18_1;
                             $18_1 = $18_1 != $18_1 ? 1.0 : $18_1;
                             HEAPF64[$1_1 >> 3] = $18_1 < 1.0 ? $18_1 : 1.0;
                             $33($38_1, $40_1, $36_1);
                             $10($38_1);
                             if ($36_1) {
                              $4($31_1, $39_1);
                              $4($40_1, $39_1);
                             }
                             $0_1 = HEAP32[$7_1 + 108 >> 2];
                             if ($0_1) {
                              $4($30_1, $0_1 << 2)
                             }
                             if ($47_1) {
                              $4($33_1, $47_1 << 2)
                             }
                             if ($43_1) {
                              $4($27_1, $43_1 << 2)
                             }
                             $4($54_1, 24);
                             if ($61_1) {
                              $4($35_1, $61_1 << 3)
                             }
                             if ($63_1) {
                              $4($50_1, $63_1 << 2)
                             }
                             $0_1 = HEAP32[$7_1 + 28 >> 2];
                             if (!$0_1) {
                              break block199
                             }
                             $4(HEAP32[$7_1 + 32 >> 2], $0_1 << 2);
                             break block199;
                            }
                            HEAPF64[$1_1 >> 3] = HEAPF64[$0_1 + 8 >> 3];
                            $0_1 = HEAP32[$7_1 + 120 >> 2];
                            if ($0_1) {
                             $4($3_1, $0_1 << 2)
                            }
                            $0_1 = HEAP32[$7_1 + 172 >> 2];
                            if ($0_1) {
                             $4(HEAP32[$7_1 + 176 >> 2], $0_1 << 2)
                            }
                            if ($36_1) {
                             $4($31_1, $39_1);
                             $4($40_1, $39_1);
                            }
                            $0_1 = HEAP32[$7_1 + 108 >> 2];
                            if ($0_1) {
                             $4($30_1, $0_1 << 2)
                            }
                            if (!$47_1) {
                             break block157
                            }
                            $4($33_1, $47_1 << 2);
                           }
                           if ($43_1) {
                            $4($27_1, $43_1 << 2)
                           }
                           $4($54_1, 24);
                           $45_1 = $29_1;
                           if (!$61_1) {
                            break block200
                           }
                           $4($35_1, $61_1 << 3);
                           break block200;
                          }
                          $12($10_1, $9_1, 1055088);
                          wasm2js_trap();
                         }
                         $12($3_1, $9_1, 1055104);
                         wasm2js_trap();
                        }
                        $12($56_1, $2_1, 1054912);
                        wasm2js_trap();
                       }
                       $12($10_1, $19_1, 1055040);
                       wasm2js_trap();
                      }
                      break block39;
                     }
                     $24_1 = $45_1;
                     if (!$63_1) {
                      break block1
                     }
                     $4($50_1, $63_1 << 2);
                    }
                    $0_1 = HEAP32[$7_1 + 28 >> 2];
                    if (!$0_1) {
                     break block199
                    }
                    $4(HEAP32[$7_1 + 32 >> 2], $0_1 << 2);
                   }
                   $0_1 = HEAP32[$7_1 + 8 >> 2];
                   if ($0_1) {
                    $4(HEAP32[$7_1 + 12 >> 2], $0_1 << 2)
                   }
                   global$0 = $7_1 + 192 | 0;
                   return $24_1;
                  }
                  $12(2, 2, 1055504);
                  wasm2js_trap();
                 }
                 $21(1055447, 38, 1055488);
                 wasm2js_trap();
                }
                $12(1, 1, 1055504);
                wasm2js_trap();
               }
               $12(0, 0, 1055504);
               wasm2js_trap();
              }
              $12($8_1, $2_1, 1055332);
              wasm2js_trap();
             }
             $12($2_1, $12_1, 1055332);
             wasm2js_trap();
            }
            $12($5_1, $12_1, 1055332);
            wasm2js_trap();
           }
           $12($2_1, $30_1, 1055348);
           wasm2js_trap();
          }
          $12($8_1, $12_1, 1055332);
          wasm2js_trap();
         }
         $12($16_1, $12_1, 1055332);
         wasm2js_trap();
        }
        $21(1055447, 38, 1055520);
        wasm2js_trap();
       }
       $12($11_1, $12_1, 1055332);
       wasm2js_trap();
      }
      $12($2_1, $12_1, 1055348);
      wasm2js_trap();
     }
     $2(0);
     wasm2js_trap();
    }
    $2(8);
    wasm2js_trap();
   }
   $2(4);
   wasm2js_trap();
  }
  $12($4_1, $12_1, 1055332);
  wasm2js_trap();
 }
 
 function $12($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 2;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 2;
  $25(1048616, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $13($0_1) {
  var $1_1 = 0, $2_1 = Math_fround(0), $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0);
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  $1_1 = HEAP32[$0_1 + 20 >> 2];
  $10($1_1);
  block : {
   block6 : {
    block5 : {
     block4 : {
      block3 : {
       block2 : {
        block1 : {
         $4_1 = HEAP32[$0_1 + 24 >> 2];
         $5_1 = HEAP32[$1_1 + 8 >> 2];
         if ($4_1 >>> 0 < $5_1 >>> 0) {
          $14($3_1 + 12 | 0, (HEAP32[$1_1 + 4 >> 2] + Math_imul($4_1, 112) | 0) + 60 | 0);
          $1_1 = HEAP32[$3_1 + 24 >> 2];
          if (!$1_1) {
           break block
          }
          $4_1 = HEAP32[$3_1 + 20 >> 2];
          if (!$4_1) {
           break block1
          }
          $5_1 = HEAP32[$0_1 + 12 >> 2];
          if (!$5_1) {
           break block
          }
          $7_1 = HEAP32[$0_1 + 8 >> 2];
          if (!$7_1) {
           break block2
          }
          if (($1_1 | 0) == 1) {
           break block
          }
          if (($4_1 | 0) == 1) {
           break block3
          }
          if (($5_1 | 0) == 1) {
           break block
          }
          if (($7_1 | 0) == 1) {
           break block4
          }
          if ($1_1 >>> 0 <= 2) {
           break block
          }
          if ($4_1 >>> 0 <= 2) {
           break block5
          }
          if ($5_1 >>> 0 <= 2) {
           break block
          }
          if ($7_1 >>> 0 <= 2) {
           break block6
          }
          $1_1 = HEAP32[$3_1 + 16 >> 2];
          $2_1 = HEAPF32[$1_1 >> 2];
          $0_1 = HEAP32[$0_1 + 4 >> 2];
          $6_1 = HEAPF32[$0_1 >> 2];
          $8_1 = HEAPF32[$1_1 + 4 >> 2];
          $9_1 = HEAPF32[$0_1 + 4 >> 2];
          $10_1 = HEAPF32[$1_1 + 8 >> 2];
          $11_1 = HEAPF32[$0_1 + 8 >> 2];
          $0_1 = HEAP32[$3_1 + 12 >> 2];
          if ($0_1) {
           $4($1_1, $0_1 << 2)
          }
          global$0 = $3_1 + 32 | 0;
          $2_1 = Math_fround($2_1 - $6_1);
          $6_1 = Math_fround($2_1 * $2_1);
          $2_1 = Math_fround($8_1 - $9_1);
          $6_1 = Math_fround($6_1 + Math_fround($2_1 * $2_1));
          $2_1 = Math_fround($10_1 - $11_1);
          return Math_fround(Math_sqrt(Math_fround($6_1 + Math_fround($2_1 * $2_1))));
         }
         $12($4_1, $5_1, 1054912);
         wasm2js_trap();
        }
        $12(0, 0, 1055504);
        wasm2js_trap();
       }
       $12(0, 0, 1055504);
       wasm2js_trap();
      }
      $12(1, 1, 1055504);
      wasm2js_trap();
     }
     $12(1, 1, 1055504);
     wasm2js_trap();
    }
    $12(2, 2, 1055504);
    wasm2js_trap();
   }
   $12(2, 2, 1055504);
   wasm2js_trap();
  }
  $21(1055447, 38, 1055488);
  wasm2js_trap();
 }
 
 function $14($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0);
  block : {
   block2 : {
    $3_1 = HEAP32[$1_1 + 8 >> 2];
    $4_1 = Math_imul(HEAP32[$1_1 + 12 >> 2], 3);
    $2_1 = HEAPU8[$1_1 + 20 | 0];
    $5_1 = $2_1 ? 3 : $4_1;
    if ($3_1 >>> 0 > $5_1 >>> 0) {
     $6_1 = HEAP32[$1_1 + 4 >> 2];
     $7_1 = HEAPF32[$6_1 + ($5_1 << 2) >> 2];
     block1 : {
      if ($2_1) {
       $2_1 = HEAP32[$1_1 + 16 >> 2];
       $1_1 = $2_1 + 3 | 0;
       if ($3_1 >>> 0 <= $1_1 >>> 0) {
        break block
       }
       $2_1 = ($2_1 << 1) + 3 | 0;
       break block1;
      }
      $1_1 = $4_1 + 1 | 0;
      if ($3_1 >>> 0 <= $1_1 >>> 0) {
       break block
      }
      $2_1 = $4_1 + 2 | 0;
     }
     if ($2_1 >>> 0 < $3_1 >>> 0) {
      $8_1 = HEAPF32[($1_1 << 2) + $6_1 >> 2];
      $9_1 = HEAPF32[($2_1 << 2) + $6_1 >> 2];
      $1_1 = $82(12);
      if (!$1_1) {
       break block2
      }
      HEAPF32[$1_1 + 4 >> 2] = $8_1;
      HEAPF32[$1_1 >> 2] = $7_1;
      HEAP32[$0_1 + 16 >> 2] = 1;
      HEAP32[$0_1 + 8 >> 2] = 3;
      HEAP32[$0_1 + 12 >> 2] = 3;
      HEAP32[$0_1 + 4 >> 2] = $1_1;
      HEAP32[$0_1 >> 2] = 3;
      HEAPF32[$1_1 + 8 >> 2] = $9_1;
      return;
     }
     $12($2_1, $3_1, 1055332);
     wasm2js_trap();
    }
    $12($5_1, $3_1, 1055332);
    wasm2js_trap();
   }
   $2(4);
   wasm2js_trap();
  }
  $12($1_1, $3_1, 1055332);
  wasm2js_trap();
 }
 
 function $15($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $6_1 = global$0 - 48 | 0;
  global$0 = $6_1;
  $3_1 = HEAP32[$1_1 + 12 >> 2];
  HEAP32[$6_1 + 8 >> 2] = $3_1;
  $4_1 = HEAP32[$2_1 + 12 >> 2];
  HEAP32[$6_1 + 28 >> 2] = $4_1;
  block7 : {
   block6 : {
    block : {
     if (($3_1 | 0) == ($4_1 | 0)) {
      $10_1 = HEAP32[$2_1 + 4 >> 2];
      $12_1 = HEAP32[$1_1 + 4 >> 2];
      $3_1 = HEAP32[$1_1 + 8 >> 2];
      $4_1 = HEAP32[$2_1 + 8 >> 2];
      HEAP32[$6_1 + 28 >> 2] = $4_1;
      HEAP32[$6_1 + 8 >> 2] = $3_1;
      if (($3_1 | 0) != ($4_1 | 0)) {
       break block
      }
      block1 : {
       if (!$3_1) {
        $7_1 = Math_fround(-0.0);
        break block1;
       }
       $8_1 = $3_1 & 3;
       block2 : {
        if ($3_1 >>> 0 < 4) {
         $7_1 = Math_fround(-0.0);
         break block2;
        }
        $13_1 = $3_1 & -4;
        $7_1 = Math_fround(-0.0);
        $3_1 = $12_1;
        $4_1 = $10_1;
        while (1) {
         $7_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 + Math_fround(HEAPF32[$3_1 >> 2] * HEAPF32[$4_1 >> 2])) + Math_fround(HEAPF32[$3_1 + 4 >> 2] * HEAPF32[$4_1 + 4 >> 2])) + Math_fround(HEAPF32[$3_1 + 8 >> 2] * HEAPF32[$4_1 + 8 >> 2])) + Math_fround(HEAPF32[$3_1 + 12 >> 2] * HEAPF32[$4_1 + 12 >> 2]));
         $3_1 = $3_1 + 16 | 0;
         $4_1 = $4_1 + 16 | 0;
         $11_1 = $11_1 + 4 | 0;
         if (($13_1 | 0) != ($11_1 | 0)) {
          continue
         }
         break;
        };
        if (!$8_1) {
         break block1
        }
       }
       $4_1 = $11_1 << 2;
       $3_1 = $4_1 + $12_1 | 0;
       $4_1 = $4_1 + $10_1 | 0;
       while (1) {
        $7_1 = Math_fround($7_1 + Math_fround(HEAPF32[$3_1 >> 2] * HEAPF32[$4_1 >> 2]));
        $3_1 = $3_1 + 4 | 0;
        $4_1 = $4_1 + 4 | 0;
        $8_1 = $8_1 - 1 | 0;
        if ($8_1) {
         continue
        }
        break;
       };
      }
      $23($6_1 + 8 | 0, $1_1, $2_1);
      $2_1 = HEAP32[$6_1 + 12 >> 2];
      block3 : {
       $3_1 = HEAP32[$6_1 + 16 >> 2];
       if (!$3_1) {
        break block3
       }
       $4_1 = $3_1 & 3;
       block5 : {
        block4 : {
         if ($3_1 >>> 0 < 4) {
          $8_1 = 0;
          $5_1 = Math_fround(-0.0);
          break block4;
         }
         $10_1 = $3_1 & -4;
         $8_1 = 0;
         $5_1 = Math_fround(-0.0);
         $3_1 = $2_1;
         while (1) {
          $9_1 = $5_1;
          $5_1 = HEAPF32[$3_1 >> 2];
          $9_1 = Math_fround($9_1 + Math_fround($5_1 * $5_1));
          $5_1 = HEAPF32[$3_1 + 4 >> 2];
          $9_1 = Math_fround($9_1 + Math_fround($5_1 * $5_1));
          $5_1 = HEAPF32[$3_1 + 8 >> 2];
          $9_1 = Math_fround($9_1 + Math_fround($5_1 * $5_1));
          $5_1 = HEAPF32[$3_1 + 12 >> 2];
          $5_1 = Math_fround($9_1 + Math_fround($5_1 * $5_1));
          $3_1 = $3_1 + 16 | 0;
          $8_1 = $8_1 + 4 | 0;
          if (($10_1 | 0) != ($8_1 | 0)) {
           continue
          }
          break;
         };
         if (!$4_1) {
          break block5
         }
        }
        $3_1 = $2_1 + ($8_1 << 2) | 0;
        while (1) {
         $9_1 = $5_1;
         $5_1 = HEAPF32[$3_1 >> 2];
         $5_1 = Math_fround($9_1 + Math_fround($5_1 * $5_1));
         $3_1 = $3_1 + 4 | 0;
         $4_1 = $4_1 - 1 | 0;
         if ($4_1) {
          continue
         }
         break;
        };
       }
       if (Math_fround(Math_sqrt($5_1)) < Math_fround(1.000000013351432e-10)) {
        break block3
       }
       if ($7_1 <= Math_fround(-.9900000095367432)) {
        break block6
       }
       $7_1 = $110($7_1 > Math_fround(1.0) ? Math_fround(1.0) : $7_1);
       $1_1 = $6_1 + 28 | 0;
       $19($1_1, $6_1 + 8 | 0);
       $16($0_1, $1_1, $7_1);
       $0_1 = HEAP32[$6_1 + 28 >> 2];
       if (!$0_1) {
        break block7
       }
       $4(HEAP32[$6_1 + 32 >> 2], $0_1 << 2);
       break block7;
      }
      if (!($7_1 >= Math_fround(0.0))) {
       break block6
      }
      HEAP32[$0_1 + 8 >> 2] = 0;
      HEAP32[$0_1 + 12 >> 2] = 0;
      HEAP32[$0_1 >> 2] = 1065353216;
      HEAP32[$0_1 + 4 >> 2] = 0;
      break block7;
     }
     $30($6_1 + 8 | 0, $6_1 + 28 | 0, 1055008);
     wasm2js_trap();
    }
    $30($6_1 + 8 | 0, $6_1 + 28 | 0, 1055584);
    wasm2js_trap();
   }
   $75($0_1, $1_1);
  }
  $0_1 = HEAP32[$6_1 + 8 >> 2];
  if ($0_1) {
   $4($2_1, $0_1 << 2)
  }
  global$0 = $6_1 + 48 | 0;
 }
 
 function $16($0_1, $1_1, $2_1) {
  var $3_1 = Math_fround(0), $4_1 = 0, $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_f32$0 = Math_fround(0);
  block2 : {
   block1 : {
    block : {
     if (HEAPU32[$1_1 + 12 >> 2] > 2) {
      $4_1 = HEAP32[$1_1 + 8 >> 2];
      if (!$4_1) {
       break block
      }
      if (($4_1 | 0) == 1) {
       break block1
      }
      if ($4_1 >>> 0 <= 2) {
       break block2
      }
      $2_1 = Math_fround($2_1 * Math_fround(.5));
      $1_1 = HEAP32[$1_1 + 4 >> 2];
      $5_1 = HEAPF32[$1_1 >> 2];
      $6_1 = HEAPF32[$1_1 + 4 >> 2];
      $3_1 = HEAPF32[$1_1 + 8 >> 2];
      $8_1 = Math_fround(Math_fround(Math_fround($5_1 * $5_1) + Math_fround($6_1 * $6_1)) + Math_fround($3_1 * $3_1));
      if (!($8_1 < Math_fround(9.9999998245167e-15))) {
       $7_1 = $3_1;
       $3_1 = Math_fround($106($2_1) / Math_fround(Math_sqrt($8_1)));
       $9_1 = Math_fround($7_1 * $3_1);
       $10_1 = Math_fround($6_1 * $3_1);
       $7_1 = Math_fround($5_1 * $3_1);
      }
      HEAPF32[$0_1 + 12 >> 2] = $9_1;
      HEAPF32[$0_1 + 8 >> 2] = $10_1;
      HEAPF32[$0_1 + 4 >> 2] = $7_1;
      (wasm2js_i32$0 = $0_1, wasm2js_f32$0 = $107($2_1)), HEAPF32[wasm2js_i32$0 >> 2] = wasm2js_f32$0;
      return;
     }
     $21(1055364, 34, 1055400);
     wasm2js_trap();
    }
    $12(0, 0, 1055504);
    wasm2js_trap();
   }
   $12(1, 1, 1055504);
   wasm2js_trap();
  }
  $12(2, 2, 1055504);
  wasm2js_trap();
 }
 
 function $17($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = 0;
  block2 : {
   block1 : {
    block3 : {
     block4 : {
      $2_1 = $82(64);
      if ($2_1) {
       HEAP32[$2_1 + 40 >> 2] = 0;
       HEAP32[$2_1 + 44 >> 2] = 0;
       HEAP32[$2_1 + 32 >> 2] = 0;
       HEAP32[$2_1 + 36 >> 2] = 0;
       HEAP32[$2_1 + 24 >> 2] = 0;
       HEAP32[$2_1 + 28 >> 2] = 0;
       HEAP32[$2_1 + 16 >> 2] = 0;
       HEAP32[$2_1 + 20 >> 2] = 0;
       HEAP32[$2_1 + 8 >> 2] = 0;
       HEAP32[$2_1 + 12 >> 2] = 0;
       HEAP32[$2_1 >> 2] = 0;
       HEAP32[$2_1 + 4 >> 2] = 0;
       $5_1 = HEAP32[$1_1 + 4 >> 2];
       $3_1 = HEAP32[$1_1 + 8 >> 2];
       block : {
        if (!HEAPU8[$1_1 + 20 | 0]) {
         if ($3_1) {
          break block
         }
         break block1;
        }
        if (!$3_1) {
         break block1
        }
        $4_1 = HEAP32[$1_1 + 16 >> 2];
        $8_1 = HEAPF32[$5_1 >> 2];
        HEAPF32[$2_1 >> 2] = $8_1;
        if ($3_1 >>> 0 <= $4_1 >>> 0) {
         $1_1 = $4_1;
         break block2;
        }
        $9_1 = HEAPF32[($4_1 << 2) + $5_1 >> 2];
        HEAPF32[$2_1 + 16 >> 2] = $9_1;
        $1_1 = 1;
        $6_1 = $4_1 << 1;
        if ($6_1 >>> 0 >= $3_1 >>> 0) {
         $1_1 = $6_1;
         break block2;
        }
        $10_1 = HEAPF32[($6_1 << 2) + $5_1 >> 2];
        HEAPF32[$2_1 + 32 >> 2] = $10_1;
        if (($3_1 | 0) == 1) {
         break block2
        }
        $11_1 = HEAPF32[$5_1 + 4 >> 2];
        HEAPF32[$2_1 + 4 >> 2] = $11_1;
        $7_1 = $4_1 + 1 | 0;
        $1_1 = $3_1 - $4_1 | 0;
        $20_1 = $1_1 >>> 0 <= $3_1 >>> 0 ? $1_1 : 0;
        if (($20_1 | 0) == 1) {
         $1_1 = $7_1;
         break block2;
        }
        $1_1 = 2;
        $12_1 = HEAPF32[($7_1 << 2) + $5_1 >> 2];
        HEAPF32[$2_1 + 20 >> 2] = $12_1;
        $7_1 = $6_1 | 1;
        if ($7_1 >>> 0 >= $3_1 >>> 0) {
         $1_1 = $7_1;
         break block2;
        }
        $13_1 = HEAPF32[($7_1 << 2) + $5_1 >> 2];
        HEAPF32[$2_1 + 36 >> 2] = $13_1;
        if (($3_1 | 0) == 2) {
         break block2
        }
        $14_1 = HEAPF32[$5_1 + 8 >> 2];
        HEAPF32[$2_1 + 8 >> 2] = $14_1;
        $1_1 = $4_1 + 2 | 0;
        if (($20_1 | 0) == 2) {
         break block2
        }
        $15_1 = HEAPF32[($1_1 << 2) + $5_1 >> 2];
        HEAPF32[$2_1 + 24 >> 2] = $15_1;
        $1_1 = $6_1 + 2 | 0;
        if ($3_1 >>> 0 <= $1_1 >>> 0) {
         break block2
        }
        $16_1 = HEAPF32[($1_1 << 2) + $5_1 >> 2];
        HEAPF32[$2_1 + 40 >> 2] = $16_1;
        if ($3_1 >>> 0 <= 3) {
         $12(3, 3, 1055332);
         wasm2js_trap();
        }
        $4_1 = $4_1 + 3 | 0;
        if ($4_1 >>> 0 >= $3_1 >>> 0) {
         $12($4_1, $3_1, 1055332);
         wasm2js_trap();
        }
        $1_1 = $6_1 + 3 | 0;
        $6_1 = $5_1 + 12 | 0;
        break block3;
       }
       $4_1 = HEAP32[$1_1 + 12 >> 2];
       $8_1 = HEAPF32[$5_1 >> 2];
       HEAPF32[$2_1 >> 2] = $8_1;
       $1_1 = 1;
       if (($3_1 | 0) == 1) {
        break block2
       }
       $9_1 = HEAPF32[$5_1 + 4 >> 2];
       HEAPF32[$2_1 + 16 >> 2] = $9_1;
       if ($3_1 >>> 0 < 3) {
        $1_1 = 2;
        break block2;
       }
       $10_1 = HEAPF32[$5_1 + 8 >> 2];
       HEAPF32[$2_1 + 32 >> 2] = $10_1;
       if ($3_1 >>> 0 <= $4_1 >>> 0) {
        $1_1 = $4_1;
        break block2;
       }
       $11_1 = HEAPF32[($4_1 << 2) + $5_1 >> 2];
       HEAPF32[$2_1 + 4 >> 2] = $11_1;
       $1_1 = $4_1 + 1 | 0;
       if ($3_1 >>> 0 <= $1_1 >>> 0) {
        break block2
       }
       $12_1 = HEAPF32[($1_1 << 2) + $5_1 >> 2];
       HEAPF32[$2_1 + 20 >> 2] = $12_1;
       $1_1 = $4_1 + 2 | 0;
       if ($3_1 >>> 0 <= $1_1 >>> 0) {
        break block2
       }
       $13_1 = HEAPF32[($1_1 << 2) + $5_1 >> 2];
       HEAPF32[$2_1 + 36 >> 2] = $13_1;
       $1_1 = $4_1 << 1;
       if ($3_1 >>> 0 <= $1_1 >>> 0) {
        break block2
       }
       $14_1 = HEAPF32[($1_1 << 2) + $5_1 >> 2];
       HEAPF32[$2_1 + 8 >> 2] = $14_1;
       $6_1 = $1_1 | 1;
       if ($6_1 >>> 0 < $3_1 >>> 0) {
        break block4
       }
       $1_1 = $6_1;
       break block2;
      }
      $2(4);
      wasm2js_trap();
     }
     $15_1 = HEAPF32[($6_1 << 2) + $5_1 >> 2];
     HEAPF32[$2_1 + 24 >> 2] = $15_1;
     $1_1 = $1_1 + 2 | 0;
     if ($3_1 >>> 0 <= $1_1 >>> 0) {
      break block2
     }
     $16_1 = HEAPF32[($1_1 << 2) + $5_1 >> 2];
     HEAPF32[$2_1 + 40 >> 2] = $16_1;
     $6_1 = Math_imul($4_1, 3);
     if ($6_1 >>> 0 >= $3_1 >>> 0) {
      $12($6_1, $3_1, 1055332);
      wasm2js_trap();
     }
     $4_1 = $6_1 + 1 | 0;
     if ($4_1 >>> 0 >= $3_1 >>> 0) {
      $12($4_1, $3_1, 1055332);
      wasm2js_trap();
     }
     $1_1 = $6_1 + 2 | 0;
     $6_1 = ($6_1 << 2) + $5_1 | 0;
    }
    if ($1_1 >>> 0 < $3_1 >>> 0) {
     HEAP8[$0_1 + 20 | 0] = 0;
     HEAP32[$0_1 + 16 >> 2] = 4;
     HEAP32[$0_1 + 8 >> 2] = 16;
     HEAP32[$0_1 + 12 >> 2] = 4;
     HEAP32[$0_1 + 4 >> 2] = $2_1;
     HEAP32[$0_1 >> 2] = 16;
     $17_1 = HEAPF32[($1_1 << 2) + $5_1 >> 2];
     $18_1 = HEAPF32[($4_1 << 2) + $5_1 >> 2];
     $19_1 = HEAPF32[$6_1 >> 2];
     HEAP32[$2_1 + 60 >> 2] = 1065353216;
     HEAPF32[$2_1 + 56 >> 2] = -Math_fround(Math_fround(Math_fround($19_1 * $14_1) + Math_fround($18_1 * $15_1)) + Math_fround($17_1 * $16_1));
     HEAPF32[$2_1 + 52 >> 2] = -Math_fround(Math_fround(Math_fround($19_1 * $11_1) + Math_fround($18_1 * $12_1)) + Math_fround($17_1 * $13_1));
     HEAPF32[$2_1 + 48 >> 2] = -Math_fround(Math_fround(Math_fround($19_1 * $8_1) + Math_fround($18_1 * $9_1)) + Math_fround($17_1 * $10_1));
     return;
    }
    $12($1_1, $3_1, 1055332);
    wasm2js_trap();
   }
   $1_1 = 0;
  }
  $12($1_1, $3_1, 1055332);
  wasm2js_trap();
 }
 
 function $18($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $12_1 = global$0 - 16 | 0;
  global$0 = $12_1;
  block2 : {
   block8 : {
    if (HEAP32[$2_1 + 12 >> 2] == 3) {
     $8_1 = $82(12);
     if ($8_1) {
      HEAP32[$8_1 >> 2] = 0;
      HEAP32[$8_1 + 4 >> 2] = 0;
      $9_1 = HEAP32[$1_1 + 12 >> 2];
      $4_1 = $9_1 << 1;
      $3_1 = HEAP32[$1_1 + 8 >> 2];
      $13_1 = HEAPU8[$1_1 + 20 | 0];
      block3 : {
       block6 : {
        $6_1 = HEAP32[$2_1 + 8 >> 2];
        block4 : {
         block : {
          if (($6_1 | 0) == 3) {
           $5_1 = HEAP32[$1_1 + 4 >> 2];
           $6_1 = HEAP32[$2_1 + 4 >> 2];
           block5 : {
            block1 : {
             if (!($13_1 & 1)) {
              if (!$3_1) {
               break block
              }
              if ($3_1 >>> 0 > $9_1 >>> 0) {
               break block1
              }
              $2_1 = $9_1;
              break block2;
             }
             if (!$3_1) {
              break block
             }
             $2_1 = 1;
             if (($3_1 | 0) == 1) {
              break block2
             }
             if ($3_1 >>> 0 < 3) {
              $4_1 = 2;
              break block3;
             }
             $1_1 = HEAP32[$1_1 + 16 >> 2];
             $7_1 = HEAPF32[$6_1 >> 2];
             $10_1 = HEAPF32[$6_1 + 4 >> 2];
             $11_1 = HEAPF32[$6_1 + 8 >> 2];
             HEAPF32[$8_1 >> 2] = Math_fround(Math_fround(HEAPF32[$5_1 >> 2] * $7_1) + Math_fround(HEAPF32[$5_1 + 4 >> 2] * $10_1)) + Math_fround(HEAPF32[$5_1 + 8 >> 2] * $11_1);
             if ($1_1 >>> 0 >= $3_1 >>> 0) {
              break block4
             }
             $2_1 = $1_1 + 1 | 0;
             if ($3_1 >>> 0 <= $2_1 >>> 0) {
              break block2
             }
             $4_1 = $1_1 + 2 | 0;
             if ($4_1 >>> 0 >= $3_1 >>> 0) {
              break block3
             }
             HEAPF32[$8_1 + 4 >> 2] = Math_fround(Math_fround(HEAPF32[($1_1 << 2) + $5_1 >> 2] * $7_1) + Math_fround(HEAPF32[($2_1 << 2) + $5_1 >> 2] * $10_1)) + Math_fround(HEAPF32[($4_1 << 2) + $5_1 >> 2] * $11_1);
             $1_1 = $1_1 << 1;
             if ($3_1 >>> 0 <= $1_1 >>> 0) {
              break block4
             }
             $2_1 = $1_1 | 1;
             if ($3_1 >>> 0 <= $2_1 >>> 0) {
              break block2
             }
             $4_1 = $1_1 + 2 | 0;
             if ($4_1 >>> 0 >= $3_1 >>> 0) {
              break block3
             }
             $7_1 = Math_fround(Math_fround(Math_fround(HEAPF32[($1_1 << 2) + $5_1 >> 2] * $7_1) + Math_fround(HEAPF32[($2_1 << 2) + $5_1 >> 2] * $10_1)) + Math_fround(HEAPF32[($4_1 << 2) + $5_1 >> 2] * $11_1));
             break block5;
            }
            if ($3_1 >>> 0 <= $4_1 >>> 0) {
             break block3
            }
            $7_1 = HEAPF32[$6_1 >> 2];
            $10_1 = HEAPF32[$6_1 + 4 >> 2];
            $11_1 = HEAPF32[$6_1 + 8 >> 2];
            HEAPF32[$8_1 >> 2] = Math_fround(Math_fround(HEAPF32[$5_1 >> 2] * $7_1) + Math_fround(HEAPF32[($9_1 << 2) + $5_1 >> 2] * $10_1)) + Math_fround(HEAPF32[($4_1 << 2) + $5_1 >> 2] * $11_1);
            $1_1 = 1;
            if (($3_1 | 0) == 1) {
             break block4
            }
            $2_1 = $9_1 + 1 | 0;
            $1_1 = $3_1 - $9_1 | 0;
            $13_1 = $1_1 >>> 0 <= $3_1 >>> 0 ? $1_1 : 0;
            if (($13_1 | 0) == 1) {
             break block2
            }
            $6_1 = $4_1 | 1;
            $1_1 = $3_1 - $4_1 | 0;
            $14_1 = $1_1 >>> 0 <= $3_1 >>> 0 ? $1_1 : 0;
            if (($14_1 | 0) == 1) {
             $4_1 = $6_1;
             break block3;
            }
            $1_1 = 2;
            HEAPF32[$8_1 + 4 >> 2] = Math_fround(Math_fround(HEAPF32[$5_1 + 4 >> 2] * $7_1) + Math_fround(HEAPF32[($2_1 << 2) + $5_1 >> 2] * $10_1)) + Math_fround(HEAPF32[($6_1 << 2) + $5_1 >> 2] * $11_1);
            if (($3_1 | 0) == 2) {
             break block4
            }
            $2_1 = $9_1 + 2 | 0;
            if (($13_1 | 0) == 2) {
             break block2
            }
            $4_1 = $4_1 + 2 | 0;
            if (($14_1 | 0) == 2) {
             break block3
            }
            $7_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$5_1 + 8 >> 2] * $7_1) + Math_fround(HEAPF32[($2_1 << 2) + $5_1 >> 2] * $10_1)) + Math_fround(HEAPF32[($4_1 << 2) + $5_1 >> 2] * $11_1));
           }
           HEAP32[$0_1 + 16 >> 2] = 1;
           HEAP32[$0_1 + 8 >> 2] = 3;
           HEAP32[$0_1 + 12 >> 2] = 3;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[$0_1 >> 2] = 3;
           HEAPF32[$8_1 + 8 >> 2] = $7_1;
           global$0 = $12_1 + 16 | 0;
           return;
          }
          if ($3_1) {
           break block6
          }
         }
         $1_1 = 0;
        }
        $12($1_1, $3_1, 1055332);
        wasm2js_trap();
       }
       $2_1 = 1;
       block7 : {
        if (!($13_1 & 1)) {
         $2_1 = $9_1;
         if ($3_1 >>> 0 > $2_1 >>> 0) {
          break block7
         }
         break block2;
        }
        $4_1 = 2;
        if (($3_1 | 0) == 1) {
         break block2
        }
       }
       if ($3_1 >>> 0 > $4_1 >>> 0) {
        break block8
       }
      }
      $12($4_1, $3_1, 1055332);
      wasm2js_trap();
     }
     $2(4);
     wasm2js_trap();
    }
    $21(1055536, 31, 1055672);
    wasm2js_trap();
   }
   HEAP32[$12_1 + 12 >> 2] = $6_1;
   HEAP32[$12_1 + 8 >> 2] = 3;
   $30($12_1 + 8 | 0, $12_1 + 12 | 0, 1055584);
   wasm2js_trap();
  }
  $12($2_1, $3_1, 1055332);
  wasm2js_trap();
 }
 
 function $19($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0), $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = 0;
  block14 : {
   block11 : {
    block6 : {
     block : {
      $7_1 = HEAP32[$1_1 + 8 >> 2];
      if (!$7_1) {
       $2_1 = $1_1 + 12 | 0;
       break block;
      }
      $9_1 = HEAP32[$1_1 + 4 >> 2];
      $3_1 = $7_1 & 3;
      block2 : {
       block1 : {
        if ($7_1 >>> 0 < 4) {
         $4_1 = Math_fround(-0.0);
         break block1;
        }
        $6_1 = $7_1 & -4;
        $4_1 = Math_fround(-0.0);
        $2_1 = $9_1;
        while (1) {
         $8_1 = $4_1;
         $4_1 = HEAPF32[$2_1 >> 2];
         $8_1 = Math_fround($8_1 + Math_fround($4_1 * $4_1));
         $4_1 = HEAPF32[$2_1 + 4 >> 2];
         $8_1 = Math_fround($8_1 + Math_fround($4_1 * $4_1));
         $4_1 = HEAPF32[$2_1 + 8 >> 2];
         $8_1 = Math_fround($8_1 + Math_fround($4_1 * $4_1));
         $4_1 = HEAPF32[$2_1 + 12 >> 2];
         $4_1 = Math_fround($8_1 + Math_fround($4_1 * $4_1));
         $2_1 = $2_1 + 16 | 0;
         $5_1 = $5_1 + 4 | 0;
         if (($6_1 | 0) != ($5_1 | 0)) {
          continue
         }
         break;
        };
        if (!$3_1) {
         break block2
        }
       }
       $2_1 = ($5_1 << 2) + $9_1 | 0;
       while (1) {
        $8_1 = $4_1;
        $4_1 = HEAPF32[$2_1 >> 2];
        $4_1 = Math_fround($8_1 + Math_fround($4_1 * $4_1));
        $2_1 = $2_1 + 4 | 0;
        $3_1 = $3_1 - 1 | 0;
        if ($3_1) {
         continue
        }
        break;
       };
      }
      $2_1 = $1_1 + 12 | 0;
      $4_1 = Math_fround(Math_sqrt($4_1));
      if ($4_1 < Math_fround(9.999999682655225e-21)) {
       break block
      }
      $5_1 = HEAP32[$2_1 >> 2];
      $2_1 = $5_1 << 2;
      block9 : {
       block5 : {
        block3 : {
         if ($5_1 >>> 0 > 1073741823) {
          break block3
         }
         if ($2_1 >>> 0 >= 2147483645) {
          break block3
         }
         block4 : {
          if (!$2_1) {
           $6_1 = 4;
           $1_1 = 0;
           break block4;
          }
          $6_1 = $82($2_1);
          if (!$6_1) {
           break block5
          }
          $1_1 = $5_1;
         }
         $3_1 = $6_1;
         block7 : {
          switch ($5_1 | 0) {
          default:
           $3_1 = $2_1 - 4 | 0;
           if ($3_1) {
            $113($6_1, 0, $3_1)
           }
           $3_1 = $3_1 + $6_1 | 0;
           break;
          case 0:
           break block6;
          case 1:
           break block7;
          };
         }
         $2_1 = 0;
         HEAP32[$3_1 >> 2] = 0;
         $3_1 = 0;
         while (1) {
          if (($3_1 | 0) == ($7_1 | 0)) {
           break block9
          }
          HEAPF32[$2_1 + $6_1 >> 2] = HEAPF32[$2_1 + $9_1 >> 2] / $4_1;
          $2_1 = $2_1 + 4 | 0;
          $3_1 = $3_1 + 1 | 0;
          if (($5_1 | 0) != ($3_1 | 0)) {
           continue
          }
          break;
         };
         break block6;
        }
        $2(0);
        wasm2js_trap();
       }
       $2(4);
       wasm2js_trap();
      }
      $12($7_1, $7_1, 1055504);
      wasm2js_trap();
     }
     $5_1 = HEAP32[$2_1 >> 2];
     $2_1 = $5_1 << 2;
     if (!($2_1 >>> 0 < 2147483645 & $5_1 >>> 0 <= 1073741823)) {
      $2(0);
      wasm2js_trap();
     }
     block10 : {
      if (!$2_1) {
       $6_1 = 4;
       $1_1 = 0;
       break block10;
      }
      $6_1 = $82($2_1);
      if (!$6_1) {
       break block11
      }
      $1_1 = $5_1;
     }
     $3_1 = $6_1;
     block12 : {
      switch ($5_1 | 0) {
      default:
       $3_1 = $2_1 - 4 | 0;
       if ($3_1) {
        $113($6_1, 0, $3_1)
       }
       $3_1 = $3_1 + $6_1 | 0;
       break;
      case 1:
       break block12;
      case 0:
       break block6;
      };
     }
     HEAP32[$3_1 >> 2] = 0;
     $3_1 = $6_1;
     $2_1 = 0;
     while (1) {
      if (($2_1 | 0) == ($7_1 | 0)) {
       break block14
      }
      HEAP32[$3_1 >> 2] = 0;
      $3_1 = $3_1 + 4 | 0;
      $2_1 = $2_1 + 1 | 0;
      if (($5_1 | 0) != ($2_1 | 0)) {
       continue
      }
      break;
     };
    }
    HEAP32[$0_1 + 16 >> 2] = 1;
    HEAP32[$0_1 + 12 >> 2] = $5_1;
    HEAP32[$0_1 + 8 >> 2] = $5_1;
    HEAP32[$0_1 + 4 >> 2] = $6_1;
    HEAP32[$0_1 >> 2] = $1_1;
    return;
   }
   $2(4);
   wasm2js_trap();
  }
  $12($7_1, $7_1, 1055504);
  wasm2js_trap();
 }
 
 function $20($0_1) {
  $21(1051793, 43, $0_1);
  wasm2js_trap();
 }
 
 function $21($0_1, $1_1, $2_1) {
  $25($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $22($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = Math_fround(0), $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0);
  $9_1 = global$0 - 16 | 0;
  global$0 = $9_1;
  block7 : {
   block13 : {
    block10 : {
     block9 : {
      block8 : {
       block4 : {
        block3 : {
         block11 : {
          block : {
           $7_1 = HEAP32[$2_1 + 8 >> 2];
           if (!$7_1) {
            break block
           }
           $10_1 = HEAP32[$2_1 + 4 >> 2];
           $5_1 = $7_1 & 3;
           block2 : {
            block1 : {
             if ($7_1 >>> 0 < 4) {
              $4_1 = Math_fround(-0.0);
              break block1;
             }
             $11_1 = $7_1 & -4;
             $4_1 = Math_fround(-0.0);
             $3_1 = $10_1;
             while (1) {
              $6_1 = $4_1;
              $4_1 = HEAPF32[$3_1 >> 2];
              $6_1 = Math_fround($6_1 + Math_fround($4_1 * $4_1));
              $4_1 = HEAPF32[$3_1 + 4 >> 2];
              $6_1 = Math_fround($6_1 + Math_fround($4_1 * $4_1));
              $4_1 = HEAPF32[$3_1 + 8 >> 2];
              $6_1 = Math_fround($6_1 + Math_fround($4_1 * $4_1));
              $4_1 = HEAPF32[$3_1 + 12 >> 2];
              $4_1 = Math_fround($6_1 + Math_fround($4_1 * $4_1));
              $3_1 = $3_1 + 16 | 0;
              $8_1 = $8_1 + 4 | 0;
              if (($11_1 | 0) != ($8_1 | 0)) {
               continue
              }
              break;
             };
             if (!$5_1) {
              break block2
             }
            }
            $3_1 = $10_1 + ($8_1 << 2) | 0;
            while (1) {
             $6_1 = $4_1;
             $4_1 = HEAPF32[$3_1 >> 2];
             $4_1 = Math_fround($6_1 + Math_fround($4_1 * $4_1));
             $3_1 = $3_1 + 4 | 0;
             $5_1 = $5_1 - 1 | 0;
             if ($5_1) {
              continue
             }
             break;
            };
           }
           if ($4_1 < Math_fround(1.000000013351432e-10)) {
            break block
           }
           $11_1 = HEAP32[$1_1 + 12 >> 2];
           HEAP32[$9_1 + 8 >> 2] = $11_1;
           $2_1 = HEAP32[$2_1 + 12 >> 2];
           HEAP32[$9_1 + 12 >> 2] = $2_1;
           if (($2_1 | 0) != ($11_1 | 0)) {
            break block3
           }
           $2_1 = HEAP32[$1_1 + 4 >> 2];
           $1_1 = HEAP32[$1_1 + 8 >> 2];
           HEAP32[$9_1 + 8 >> 2] = $1_1;
           HEAP32[$9_1 + 12 >> 2] = $7_1;
           if (($1_1 | 0) != ($7_1 | 0)) {
            break block4
           }
           $8_1 = $7_1 & 3;
           block6 : {
            block5 : {
             if ($7_1 >>> 0 < 4) {
              $1_1 = 0;
              $6_1 = Math_fround(-0.0);
              break block5;
             }
             $12_1 = $7_1 & -4;
             $1_1 = 0;
             $6_1 = Math_fround(-0.0);
             $3_1 = $2_1;
             $5_1 = $10_1;
             while (1) {
              $6_1 = Math_fround(Math_fround(Math_fround(Math_fround($6_1 + Math_fround(HEAPF32[$3_1 >> 2] * HEAPF32[$5_1 >> 2])) + Math_fround(HEAPF32[$3_1 + 4 >> 2] * HEAPF32[$5_1 + 4 >> 2])) + Math_fround(HEAPF32[$3_1 + 8 >> 2] * HEAPF32[$5_1 + 8 >> 2])) + Math_fround(HEAPF32[$3_1 + 12 >> 2] * HEAPF32[$5_1 + 12 >> 2]));
              $3_1 = $3_1 + 16 | 0;
              $5_1 = $5_1 + 16 | 0;
              $1_1 = $1_1 + 4 | 0;
              if (($12_1 | 0) != ($1_1 | 0)) {
               continue
              }
              break;
             };
             if (!$8_1) {
              break block6
             }
            }
            $1_1 = $1_1 << 2;
            $3_1 = $1_1 + $2_1 | 0;
            $5_1 = $1_1 + $10_1 | 0;
            while (1) {
             $6_1 = Math_fround($6_1 + Math_fround(HEAPF32[$3_1 >> 2] * HEAPF32[$5_1 >> 2]));
             $3_1 = $3_1 + 4 | 0;
             $5_1 = $5_1 + 4 | 0;
             $8_1 = $8_1 - 1 | 0;
             if ($8_1) {
              continue
             }
             break;
            };
           }
           if (!$11_1) {
            break block7
           }
           if (($11_1 | 0) == 1) {
            break block7
           }
           if (($7_1 | 0) == 1) {
            break block8
           }
           if ($11_1 >>> 0 <= 2) {
            break block7
           }
           if ($7_1 >>> 0 <= 2) {
            break block9
           }
           $13_1 = HEAPF32[$10_1 >> 2];
           $14_1 = HEAPF32[$2_1 >> 2];
           $15_1 = HEAPF32[$10_1 + 4 >> 2];
           $16_1 = HEAPF32[$2_1 + 4 >> 2];
           $17_1 = HEAPF32[$10_1 + 8 >> 2];
           $18_1 = HEAPF32[$2_1 + 8 >> 2];
           $5_1 = $82(12);
           if (!$5_1) {
            break block10
           }
           $4_1 = Math_fround($6_1 / $4_1);
           HEAPF32[$5_1 + 4 >> 2] = $16_1 - Math_fround($4_1 * $15_1);
           HEAPF32[$5_1 >> 2] = $14_1 - Math_fround($4_1 * $13_1);
           HEAPF32[$5_1 + 8 >> 2] = $18_1 - Math_fround($4_1 * $17_1);
           $8_1 = 1;
           $3_1 = 3;
           $1_1 = 3;
           break block11;
          }
          $3_1 = HEAP32[$1_1 + 8 >> 2];
          block12 : {
           if (!$3_1) {
            $5_1 = 4;
            break block12;
           }
           $10_1 = HEAP32[$1_1 + 4 >> 2];
           $2_1 = $3_1 << 2;
           $5_1 = $82($2_1);
           if (!$5_1) {
            break block13
           }
           if (!$2_1) {
            break block12
           }
           $112($5_1, $10_1, $2_1);
          }
          $8_1 = HEAP32[$1_1 + 16 >> 2];
          $1_1 = HEAP32[$1_1 + 12 >> 2];
         }
         HEAP32[$0_1 + 16 >> 2] = $8_1;
         HEAP32[$0_1 + 12 >> 2] = $1_1;
         HEAP32[$0_1 + 8 >> 2] = $3_1;
         HEAP32[$0_1 + 4 >> 2] = $5_1;
         HEAP32[$0_1 >> 2] = $3_1;
         global$0 = $9_1 + 16 | 0;
         return;
        }
        $30($9_1 + 8 | 0, $9_1 + 12 | 0, 1055008);
        wasm2js_trap();
       }
       $30($9_1 + 8 | 0, $9_1 + 12 | 0, 1055584);
       wasm2js_trap();
      }
      $12(1, 1, 1055504);
      wasm2js_trap();
     }
     $12(2, 2, 1055504);
     wasm2js_trap();
    }
    $2(4);
    wasm2js_trap();
   }
   $2(4);
   wasm2js_trap();
  }
  $21(1055447, 38, 1055488);
  wasm2js_trap();
 }
 
 function $23($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = Math_fround(0), $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0);
  block : {
   block3 : {
    block2 : {
     block1 : {
      $3_1 = $82(12);
      if ($3_1) {
       $7_1 = HEAP32[$1_1 + 12 >> 2];
       if ($7_1 >>> 0 <= 1) {
        break block
       }
       $6_1 = HEAP32[$1_1 + 8 >> 2];
       if ($6_1 >>> 0 <= 1) {
        break block1
       }
       if (HEAPU32[$2_1 + 12 >> 2] <= 2) {
        break block
       }
       $8_1 = HEAP32[$2_1 + 8 >> 2];
       if ($8_1 >>> 0 <= 2) {
        break block2
       }
       if (($7_1 | 0) == 2) {
        break block
       }
       if (($6_1 | 0) == 2) {
        break block3
       }
       $1_1 = HEAP32[$1_1 + 4 >> 2];
       $4_1 = HEAPF32[$1_1 + 4 >> 2];
       $2_1 = HEAP32[$2_1 + 4 >> 2];
       $9_1 = HEAPF32[$2_1 + 8 >> 2];
       $10_1 = HEAPF32[$1_1 + 8 >> 2];
       $5_1 = HEAPF32[$2_1 + 4 >> 2];
       HEAPF32[$3_1 >> 2] = Math_fround($4_1 * $9_1) - Math_fround($10_1 * $5_1);
       HEAP32[$0_1 + 16 >> 2] = 1;
       HEAP32[$0_1 + 8 >> 2] = 3;
       HEAP32[$0_1 + 12 >> 2] = 3;
       HEAP32[$0_1 + 4 >> 2] = $3_1;
       HEAP32[$0_1 >> 2] = 3;
       $11_1 = $5_1;
       $5_1 = HEAPF32[$1_1 >> 2];
       $12_1 = $4_1;
       $4_1 = HEAPF32[$2_1 >> 2];
       HEAPF32[$3_1 + 8 >> 2] = Math_fround($11_1 * $5_1) - Math_fround($12_1 * $4_1);
       HEAPF32[$3_1 + 4 >> 2] = Math_fround($10_1 * $4_1) - Math_fround($5_1 * $9_1);
       return;
      }
      $2(4);
      wasm2js_trap();
     }
     $12(1, $6_1, 1055504);
     wasm2js_trap();
    }
    $12(2, $8_1, 1055504);
    wasm2js_trap();
   }
   $12(2, 2, 1055504);
   wasm2js_trap();
  }
  $21(1055447, 38, 1055488);
  wasm2js_trap();
 }
 
 function $24($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = Math_fround(0), $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0);
  $4_1 = HEAP32[$1_1 + 8 >> 2];
  $3_1 = $4_1 & 2097152;
  $2_1 = HEAPF32[$0_1 >> 2];
  if (!($4_1 & 268435456)) {
   block : {
    $5_1 = Math_fround(Math_abs($2_1));
    if ($5_1 >= Math_fround(10000000272564224.0)) {
     break block
    }
    if ($2_1 != Math_fround(0.0) & $5_1 < Math_fround(9.999999747378752e-05)) {
     break block
    }
    return $61($1_1, $2_1, ($3_1 | 0) != 0) | 0;
   }
   return $62($1_1, $2_1, ($3_1 | 0) != 0) | 0;
  }
  return $63($1_1, $2_1, ($3_1 | 0) != 0, HEAPU16[$1_1 + 14 >> 1]) | 0;
 }
 
 function $25($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 16 >> 2] = $1_1;
  HEAP32[$3_1 + 12 >> 2] = $0_1;
  HEAP16[$3_1 + 28 >> 1] = 1;
  HEAP32[$3_1 + 24 >> 2] = $2_1;
  HEAP32[$3_1 + 20 >> 2] = $3_1 + 12;
  $42($3_1 + 20 | 0);
  wasm2js_trap();
 }
 
 function $26($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  block7 : {
   block6 : {
    block2 : {
     block : {
      $4_1 = HEAP32[$1_1 + 12 >> 2];
      if (($4_1 | 0) == HEAP32[$2_1 + 12 >> 2]) {
       if ($4_1 >>> 0 > 1073741823) {
        break block
       }
       $5_1 = $4_1 << 2;
       if ($5_1 >>> 0 >= 2147483645) {
        break block
       }
       block1 : {
        if (!$5_1) {
         $6_1 = 4;
         $3_1 = 0;
         break block1;
        }
        $6_1 = $82($5_1);
        if (!$6_1) {
         break block2
        }
        $3_1 = $4_1;
       }
       $9_1 = $3_1;
       $3_1 = $6_1;
       block3 : {
        switch ($4_1 | 0) {
        default:
         $3_1 = $5_1 - 4 | 0;
         if ($3_1) {
          $113($6_1, 0, $3_1)
         }
         $3_1 = $3_1 + $6_1 | 0;
        case 1:
         HEAP32[$3_1 >> 2] = 0;
         $3_1 = HEAP32[$2_1 + 4 >> 2];
         $8_1 = HEAP32[$2_1 + 8 >> 2];
         $2_1 = HEAP32[$1_1 + 4 >> 2];
         $5_1 = HEAP32[$1_1 + 8 >> 2];
         $1_1 = $6_1;
         while (1) {
          if (($5_1 | 0) == ($7_1 | 0)) {
           break block6
          }
          if (($7_1 | 0) == ($8_1 | 0)) {
           break block7
          }
          HEAPF32[$1_1 >> 2] = HEAPF32[$2_1 >> 2] - HEAPF32[$3_1 >> 2];
          $1_1 = $1_1 + 4 | 0;
          $3_1 = $3_1 + 4 | 0;
          $2_1 = $2_1 + 4 | 0;
          $7_1 = $7_1 + 1 | 0;
          if (($4_1 | 0) != ($7_1 | 0)) {
           continue
          }
          break;
         };
         break;
        case 0:
         break block3;
        };
       }
       HEAP32[$0_1 + 16 >> 2] = 1;
       HEAP32[$0_1 + 12 >> 2] = $4_1;
       HEAP32[$0_1 + 8 >> 2] = $4_1;
       HEAP32[$0_1 + 4 >> 2] = $6_1;
       HEAP32[$0_1 >> 2] = $9_1;
       return;
      }
      $21(1055252, 45, 1055316);
      wasm2js_trap();
     }
     $2(0);
     wasm2js_trap();
    }
    $2(4);
    wasm2js_trap();
   }
   $12($5_1, $5_1, 1055504);
   wasm2js_trap();
  }
  $12($8_1, $8_1, 1055504);
  wasm2js_trap();
 }
 
 function $27($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  $3_1 = HEAP32[$2_1 + 12 >> 2];
  $7_1 = $3_1 << 2;
  block6 : {
   block2 : {
    block : {
     if ($3_1 >>> 0 > 1073741823) {
      break block
     }
     if ($7_1 >>> 0 >= 2147483645) {
      break block
     }
     block1 : {
      if (!$7_1) {
       $5_1 = 4;
       $8_1 = 0;
       break block1;
      }
      $5_1 = $82($7_1);
      if (!$5_1) {
       break block2
      }
      $8_1 = $3_1;
     }
     $4_1 = $5_1;
     block3 : {
      switch ($3_1 | 0) {
      default:
       $4_1 = $7_1 - 4 | 0;
       if ($4_1) {
        $113($5_1, 0, $4_1)
       }
       $4_1 = $4_1 + $5_1 | 0;
      case 1:
       HEAP32[$4_1 >> 2] = 0;
       break;
      case 0:
       break block3;
      };
     }
     HEAP32[$0_1 + 16 >> 2] = 1;
     HEAP32[$0_1 + 12 >> 2] = $3_1;
     HEAP32[$0_1 + 8 >> 2] = $3_1;
     HEAP32[$0_1 + 4 >> 2] = $5_1;
     HEAP32[$0_1 >> 2] = $8_1;
     $8_1 = HEAP32[$2_1 + 4 >> 2];
     $0_1 = HEAP32[$2_1 + 8 >> 2];
     HEAP32[$6_1 + 12 >> 2] = $3_1;
     HEAP32[$6_1 + 8 >> 2] = $0_1;
     if (($0_1 | 0) != ($3_1 | 0)) {
      break block6
     }
     block7 : {
      if (!$3_1) {
       break block7
      }
      $4_1 = $3_1 & 3;
      $2_1 = 0;
      if ($3_1 >>> 0 >= 4) {
       $7_1 = $3_1 & 536870908;
       $3_1 = $5_1;
       $0_1 = $8_1;
       while (1) {
        HEAPF32[$3_1 + 4 >> 2] = $1_1 * HEAPF32[$0_1 + 4 >> 2];
        HEAPF32[$3_1 >> 2] = $1_1 * HEAPF32[$0_1 >> 2];
        HEAPF32[$3_1 + 8 >> 2] = $1_1 * HEAPF32[$0_1 + 8 >> 2];
        HEAPF32[$3_1 + 12 >> 2] = $1_1 * HEAPF32[$0_1 + 12 >> 2];
        $3_1 = $3_1 + 16 | 0;
        $0_1 = $0_1 + 16 | 0;
        $2_1 = $2_1 + 4 | 0;
        if (($7_1 | 0) != ($2_1 | 0)) {
         continue
        }
        break;
       };
       if (!$4_1) {
        break block7
       }
      }
      $0_1 = $2_1 << 2;
      $3_1 = $0_1 + $5_1 | 0;
      $0_1 = $0_1 + $8_1 | 0;
      while (1) {
       HEAPF32[$3_1 >> 2] = $1_1 * HEAPF32[$0_1 >> 2];
       $3_1 = $3_1 + 4 | 0;
       $0_1 = $0_1 + 4 | 0;
       $4_1 = $4_1 - 1 | 0;
       if ($4_1) {
        continue
       }
       break;
      };
     }
     global$0 = $6_1 + 16 | 0;
     return;
    }
    $2(0);
    wasm2js_trap();
   }
   $2(4);
   wasm2js_trap();
  }
  $30($6_1 + 8 | 0, $6_1 + 12 | 0, 1055568);
  wasm2js_trap();
 }
 
 function $28($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  block7 : {
   block6 : {
    block2 : {
     block : {
      $4_1 = HEAP32[$1_1 + 12 >> 2];
      if (($4_1 | 0) == HEAP32[$2_1 + 12 >> 2]) {
       if ($4_1 >>> 0 > 1073741823) {
        break block
       }
       $5_1 = $4_1 << 2;
       if ($5_1 >>> 0 >= 2147483645) {
        break block
       }
       block1 : {
        if (!$5_1) {
         $6_1 = 4;
         $3_1 = 0;
         break block1;
        }
        $6_1 = $82($5_1);
        if (!$6_1) {
         break block2
        }
        $3_1 = $4_1;
       }
       $9_1 = $3_1;
       $3_1 = $6_1;
       block3 : {
        switch ($4_1 | 0) {
        default:
         $3_1 = $5_1 - 4 | 0;
         if ($3_1) {
          $113($6_1, 0, $3_1)
         }
         $3_1 = $3_1 + $6_1 | 0;
        case 1:
         HEAP32[$3_1 >> 2] = 0;
         $3_1 = HEAP32[$2_1 + 4 >> 2];
         $8_1 = HEAP32[$2_1 + 8 >> 2];
         $2_1 = HEAP32[$1_1 + 4 >> 2];
         $5_1 = HEAP32[$1_1 + 8 >> 2];
         $1_1 = $6_1;
         while (1) {
          if (($5_1 | 0) == ($7_1 | 0)) {
           break block6
          }
          if (($7_1 | 0) == ($8_1 | 0)) {
           break block7
          }
          HEAPF32[$1_1 >> 2] = HEAPF32[$2_1 >> 2] + HEAPF32[$3_1 >> 2];
          $1_1 = $1_1 + 4 | 0;
          $3_1 = $3_1 + 4 | 0;
          $2_1 = $2_1 + 4 | 0;
          $7_1 = $7_1 + 1 | 0;
          if (($4_1 | 0) != ($7_1 | 0)) {
           continue
          }
          break;
         };
         break;
        case 0:
         break block3;
        };
       }
       HEAP32[$0_1 + 16 >> 2] = 1;
       HEAP32[$0_1 + 12 >> 2] = $4_1;
       HEAP32[$0_1 + 8 >> 2] = $4_1;
       HEAP32[$0_1 + 4 >> 2] = $6_1;
       HEAP32[$0_1 >> 2] = $9_1;
       return;
      }
      $21(1055252, 45, 1055300);
      wasm2js_trap();
     }
     $2(0);
     wasm2js_trap();
    }
    $2(4);
    wasm2js_trap();
   }
   $12($5_1, $5_1, 1055504);
   wasm2js_trap();
  }
  $12($8_1, $8_1, 1055504);
  wasm2js_trap();
 }
 
 function $29($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0;
  $8_1 = global$0 - 48 | 0;
  global$0 = $8_1;
  $26($8_1 + 8 | 0, $2_1, $1_1);
  $11_1 = HEAP32[$8_1 + 12 >> 2];
  block10 : {
   block6 : {
    block8 : {
     block3 : {
      block7 : {
       block5 : {
        block4 : {
         block2 : {
          $2_1 = HEAP32[$8_1 + 16 >> 2];
          if ($2_1) {
           $7_1 = $2_1 & 3;
           block1 : {
            block : {
             if ($2_1 >>> 0 < 4) {
              $5_1 = Math_fround(-0.0);
              break block;
             }
             $10_1 = $2_1 & -4;
             $5_1 = Math_fround(-0.0);
             $2_1 = $11_1;
             while (1) {
              $6_1 = $5_1;
              $5_1 = HEAPF32[$2_1 >> 2];
              $6_1 = Math_fround($6_1 + Math_fround($5_1 * $5_1));
              $5_1 = HEAPF32[$2_1 + 4 >> 2];
              $6_1 = Math_fround($6_1 + Math_fround($5_1 * $5_1));
              $5_1 = HEAPF32[$2_1 + 8 >> 2];
              $6_1 = Math_fround($6_1 + Math_fround($5_1 * $5_1));
              $5_1 = HEAPF32[$2_1 + 12 >> 2];
              $5_1 = Math_fround($6_1 + Math_fround($5_1 * $5_1));
              $2_1 = $2_1 + 16 | 0;
              $9_1 = $9_1 + 4 | 0;
              if (($10_1 | 0) != ($9_1 | 0)) {
               continue
              }
              break;
             };
             if (!$7_1) {
              break block1
             }
            }
            $2_1 = ($9_1 << 2) + $11_1 | 0;
            while (1) {
             $6_1 = $5_1;
             $5_1 = HEAPF32[$2_1 >> 2];
             $5_1 = Math_fround($6_1 + Math_fround($5_1 * $5_1));
             $2_1 = $2_1 + 4 | 0;
             $7_1 = $7_1 - 1 | 0;
             if ($7_1) {
              continue
             }
             break;
            };
           }
           $5_1 = Math_fround(Math_sqrt($5_1));
           if ($5_1 > Math_fround(1.000000013351432e-10)) {
            break block2
           }
          }
          if (!$4_1) {
           break block3
          }
          $2_1 = HEAP32[$4_1 + 8 >> 2];
          if (!$2_1) {
           break block3
          }
          $10_1 = HEAP32[$4_1 + 4 >> 2];
          $7_1 = $2_1 & 3;
          if ($2_1 >>> 0 >= 4) {
           break block4
          }
          $9_1 = 0;
          $5_1 = Math_fround(-0.0);
          break block5;
         }
         $2_1 = $8_1 + 28 | 0;
         $27($2_1, Math_fround($3_1 / $5_1), $8_1 + 8 | 0);
         $28($0_1, $1_1, $2_1);
         $0_1 = HEAP32[$8_1 + 28 >> 2];
         if (!$0_1) {
          break block6
         }
         $4(HEAP32[$8_1 + 32 >> 2], $0_1 << 2);
         break block6;
        }
        $12_1 = $2_1 & -4;
        $9_1 = 0;
        $5_1 = Math_fround(-0.0);
        $2_1 = $10_1;
        while (1) {
         $6_1 = $5_1;
         $5_1 = HEAPF32[$2_1 >> 2];
         $6_1 = Math_fround($6_1 + Math_fround($5_1 * $5_1));
         $5_1 = HEAPF32[$2_1 + 4 >> 2];
         $6_1 = Math_fround($6_1 + Math_fround($5_1 * $5_1));
         $5_1 = HEAPF32[$2_1 + 8 >> 2];
         $6_1 = Math_fround($6_1 + Math_fround($5_1 * $5_1));
         $5_1 = HEAPF32[$2_1 + 12 >> 2];
         $5_1 = Math_fround($6_1 + Math_fround($5_1 * $5_1));
         $2_1 = $2_1 + 16 | 0;
         $9_1 = $9_1 + 4 | 0;
         if (($12_1 | 0) != ($9_1 | 0)) {
          continue
         }
         break;
        };
        if (!$7_1) {
         break block7
        }
       }
       $2_1 = $10_1 + ($9_1 << 2) | 0;
       while (1) {
        $6_1 = $5_1;
        $5_1 = HEAPF32[$2_1 >> 2];
        $5_1 = Math_fround($6_1 + Math_fround($5_1 * $5_1));
        $2_1 = $2_1 + 4 | 0;
        $7_1 = $7_1 - 1 | 0;
        if ($7_1) {
         continue
        }
        break;
       };
      }
      $5_1 = Math_fround(Math_sqrt($5_1));
      if ($5_1 > Math_fround(1.000000013351432e-10)) {
       break block8
      }
     }
     $2_1 = HEAP32[$1_1 + 8 >> 2];
     block9 : {
      if (!$2_1) {
       $7_1 = 4;
       break block9;
      }
      $10_1 = HEAP32[$1_1 + 4 >> 2];
      $4_1 = $2_1 << 2;
      $7_1 = $82($4_1);
      if (!$7_1) {
       break block10
      }
      if (!$4_1) {
       break block9
      }
      $112($7_1, $10_1, $4_1);
     }
     HEAP32[$0_1 + 8 >> 2] = $2_1;
     HEAP32[$0_1 + 4 >> 2] = $7_1;
     HEAP32[$0_1 >> 2] = $2_1;
     $2_1 = HEAP32[$1_1 + 16 >> 2];
     HEAP32[$0_1 + 12 >> 2] = HEAP32[$1_1 + 12 >> 2];
     HEAP32[$0_1 + 16 >> 2] = $2_1;
     break block6;
    }
    $2_1 = $8_1 + 28 | 0;
    $27($2_1, Math_fround($3_1 / $5_1), $4_1);
    $28($0_1, $1_1, $2_1);
    $0_1 = HEAP32[$8_1 + 28 >> 2];
    if (!$0_1) {
     break block6
    }
    $4(HEAP32[$8_1 + 32 >> 2], $0_1 << 2);
   }
   $0_1 = HEAP32[$8_1 + 8 >> 2];
   if ($0_1) {
    $4($11_1, $0_1 << 2)
   }
   global$0 = $8_1 + 48 | 0;
   return;
  }
  $2(4);
  wasm2js_trap();
 }
 
 function $30($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  $37($3_1 + 8 | 0, 1051512, $3_1 + 12 | 0, 1051512, $2_1);
  wasm2js_trap();
 }
 
 function $31($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = 0, $19_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = 0;
  HEAP32[$3_1 + 4 >> 2] = 0;
  HEAP32[$3_1 + 8 >> 2] = 4;
  block8 : {
   $2_1 = HEAP32[$1_1 + 24 >> 2];
   if ($2_1) {
    $13_1 = $2_1 << 2;
    $14_1 = HEAP32[$1_1 + 20 >> 2];
    $19_1 = HEAP32[$1_1 + 4 >> 2];
    $18_1 = HEAP32[$1_1 + 8 >> 2];
    $10_1 = 4;
    $2_1 = 0;
    while (1) {
     $1_1 = $2_1;
     block1 : {
      block : {
       $4_1 = HEAP32[$14_1 >> 2];
       if ($4_1 >>> 0 < $18_1 >>> 0) {
        $14_1 = $14_1 + 4 | 0;
        $2_1 = 1;
        $11_1 = 0;
        $6_1 = Math_imul($4_1, 112) + $19_1 | 0;
        $4_1 = HEAP32[$6_1 + 8 >> 2];
        $15_1 = $4_1 - 2 | 0;
        $5_1 = 1 << ($4_1 >>> 0 <= 1 ? 1 : $15_1);
        if (!($5_1 & 102)) {
         if ($5_1 & 17) {
          break block
         }
         $11_1 = 1;
         $2_1 = 3;
        }
        $4_1 = $1_1;
        if (HEAP32[$3_1 + 4 >> 2] - $1_1 >>> 0 < $2_1 >>> 0) {
         $66($3_1 + 4 | 0, $1_1, $2_1, 4);
         $10_1 = HEAP32[$3_1 + 8 >> 2];
         $4_1 = HEAP32[$3_1 + 12 >> 2];
        }
        $5_1 = ($4_1 << 2) + $10_1 | 0;
        if ($11_1) {
         $11_1 = ($2_1 << 2) - 4 | 0;
         if ($11_1) {
          $113($5_1, 0, $11_1)
         }
         $2_1 = $2_1 + $4_1 | 0;
         $4_1 = $2_1 - 1 | 0;
         $5_1 = (($2_1 << 2) + $10_1 | 0) - 4 | 0;
        }
        HEAP32[$5_1 >> 2] = 0;
        $2_1 = $4_1 + 1 | 0;
        HEAP32[$3_1 + 12 >> 2] = $2_1;
        if ($1_1 >>> 0 <= $2_1 >>> 0) {
         $4_1 = HEAP32[$6_1 + 8 >> 2];
         $15_1 = $4_1 - 2 | 0;
         $10_1 = HEAP32[$3_1 + 8 >> 2];
         break block1;
        }
        $49($1_1, $2_1, $2_1, 1054960);
        wasm2js_trap();
       }
       $12($4_1, $18_1, 1054944);
       wasm2js_trap();
      }
      HEAP32[$3_1 + 12 >> 2] = $1_1;
      $2_1 = $1_1;
     }
     $5_1 = ($1_1 << 2) + $10_1 | 0;
     block5 : {
      block7 : {
       switch (($4_1 >>> 0 <= 1 ? 1 : $15_1) - 1 | 0) {
       case 2:
        if ($2_1 - $1_1 >>> 0 < 3) {
         break block5
        }
        $1_1 = $82(12);
        if (!$1_1) {
         break block8
        }
        $7_1 = Math_fround(2.0);
        $16_1 = HEAPF32[$6_1 + 36 >> 2];
        $8_1 = HEAPF32[$6_1 + 40 >> 2];
        $9_1 = HEAPF32[$6_1 + 44 >> 2];
        $17_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($16_1 * $16_1) + Math_fround($8_1 * $8_1)) + Math_fround($9_1 * $9_1))));
        block9 : {
         if ($17_1 < Math_fround(9.999999974752427e-07)) {
          break block9
         }
         $12_1 = $109($17_1, HEAPF32[$6_1 + 32 >> 2]);
         $12_1 = Math_fround($12_1 + $12_1);
         if (Math_fround(Math_abs($12_1)) < Math_fround(9.999999974752427e-07)) {
          break block9
         }
         $7_1 = Math_fround($12_1 / $17_1);
        }
        $9_1 = Math_fround($9_1 * $7_1);
        HEAPF32[$1_1 + 8 >> 2] = $9_1;
        $8_1 = Math_fround($8_1 * $7_1);
        HEAPF32[$1_1 + 4 >> 2] = $8_1;
        $7_1 = Math_fround($16_1 * $7_1);
        HEAPF32[$1_1 >> 2] = $7_1;
        HEAPF32[$5_1 + 8 >> 2] = $9_1;
        HEAPF32[$5_1 + 4 >> 2] = $8_1;
        HEAPF32[$5_1 >> 2] = $7_1;
        $4($1_1, 12);
        break block5;
       case 0:
        if (($1_1 | 0) == ($2_1 | 0)) {
         break block5
        }
        HEAPF32[$5_1 >> 2] = HEAPF32[$6_1 + 56 >> 2];
        break block5;
       case 1:
        if (($1_1 | 0) == ($2_1 | 0)) {
         break block5
        }
        HEAPF32[$5_1 >> 2] = HEAPF32[$6_1 + 56 >> 2];
        break block5;
       case 4:
        if (($1_1 | 0) == ($2_1 | 0)) {
         break block5
        }
        HEAPF32[$5_1 >> 2] = HEAPF32[$6_1 + 48 >> 2];
        break block5;
       case 5:
        break block7;
       default:
        break block5;
       };
      }
      if (($1_1 | 0) == ($2_1 | 0)) {
       break block5
      }
      HEAPF32[$5_1 >> 2] = HEAPF32[$6_1 + 40 >> 2];
     }
     $13_1 = $13_1 - 4 | 0;
     if ($13_1) {
      continue
     }
     break;
    };
   }
   HEAP32[$0_1 + 8 >> 2] = HEAP32[$3_1 + 12 >> 2];
   $1_1 = HEAP32[$3_1 + 8 >> 2];
   HEAP32[$0_1 >> 2] = HEAP32[$3_1 + 4 >> 2];
   HEAP32[$0_1 + 4 >> 2] = $1_1;
   global$0 = $3_1 + 16 | 0;
   return;
  }
  $2(4);
  wasm2js_trap();
 }
 
 function $32($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = Math_fround(0), $20_1 = Math_fround(0);
  $4_1 = global$0 - 256 | 0;
  global$0 = $4_1;
  block5 : {
   block1 : {
    block23 : {
     block46 : {
      block36 : {
       block19 : {
        block27 : {
         block33 : {
          block20 : {
           block26 : {
            block25 : {
             block24 : {
              block13 : {
               $10_1 = HEAP32[$0_1 + 8 >> 2];
               if ($10_1 >>> 0 > $2_1 >>> 0) {
                block6 : {
                 block3 : {
                  block2 : {
                   block : {
                    $12_1 = HEAP32[$0_1 + 4 >> 2];
                    $2_1 = $12_1 + Math_imul($2_1, 112) | 0;
                    $8_1 = HEAP32[$2_1 + 8 >> 2];
                    switch (($8_1 >>> 0 <= 1 ? 1 : $8_1 - 2 | 0) - 1 | 0) {
                    case 0:
                     break block;
                    case 2:
                     break block2;
                    case 4:
                     break block3;
                    default:
                     break block1;
                    };
                   }
                   $11_1 = HEAP32[$2_1 + 32 >> 2];
                   $7_1 = $11_1 << 2;
                   $9_1 = HEAP32[$2_1 + 28 >> 2];
                   block4 : {
                    if (!$11_1) {
                     $8_1 = 4;
                     break block4;
                    }
                    $8_1 = $82($7_1);
                    if (!$8_1) {
                     break block5
                    }
                    if (($11_1 | 0) != 1) {
                     $2_1 = $7_1 - 4 | 0;
                     if ($2_1) {
                      $113($8_1, 0, $2_1)
                     }
                     $2_1 = $2_1 + $8_1 | 0;
                    } else {
                     $2_1 = $8_1
                    }
                    HEAP32[$2_1 >> 2] = 0;
                   }
                   if (!$7_1) {
                    break block6
                   }
                   $112($8_1, $9_1, $7_1);
                   break block6;
                  }
                  $11_1 = HEAP32[$2_1 + 20 >> 2];
                  $7_1 = $11_1 << 2;
                  $9_1 = HEAP32[$2_1 + 16 >> 2];
                  block7 : {
                   if (!$11_1) {
                    $8_1 = 4;
                    break block7;
                   }
                   $8_1 = $82($7_1);
                   if (!$8_1) {
                    break block5
                   }
                   if (($11_1 | 0) != 1) {
                    $2_1 = $7_1 - 4 | 0;
                    if ($2_1) {
                     $113($8_1, 0, $2_1)
                    }
                    $2_1 = $2_1 + $8_1 | 0;
                   } else {
                    $2_1 = $8_1
                   }
                   HEAP32[$2_1 >> 2] = 0;
                  }
                  if (!$7_1) {
                   break block6
                  }
                  $112($8_1, $9_1, $7_1);
                  break block6;
                 }
                 $11_1 = HEAP32[$2_1 + 36 >> 2];
                 $7_1 = $11_1 << 2;
                 $9_1 = HEAP32[$2_1 + 32 >> 2];
                 block8 : {
                  if (!$11_1) {
                   $8_1 = 4;
                   break block8;
                  }
                  $8_1 = $82($7_1);
                  if (!$8_1) {
                   break block5
                  }
                  if (($11_1 | 0) != 1) {
                   $2_1 = $7_1 - 4 | 0;
                   if ($2_1) {
                    $113($8_1, 0, $2_1)
                   }
                   $2_1 = $2_1 + $8_1 | 0;
                  } else {
                   $2_1 = $8_1
                  }
                  HEAP32[$2_1 >> 2] = 0;
                 }
                 if (!$7_1) {
                  break block6
                 }
                 $112($8_1, $9_1, $7_1);
                }
                if (($11_1 | 0) == -1) {
                 break block1
                }
                block11 : {
                 block10 : {
                  block9 : {
                   if ($1_1 >>> 0 < $10_1 >>> 0) {
                    $9_1 = $12_1 + Math_imul($1_1, 112) | 0;
                    $2_1 = HEAP32[$9_1 + 8 >> 2];
                    $12_1 = $2_1 >>> 0 <= 1 ? 1 : $2_1 - 2 | 0;
                    $18_1 = ($12_1 | 0) != 1;
                    if (!$18_1) {
                     break block9
                    }
                    if (($12_1 | 0) == 3) {
                     break block10
                    }
                    $18_1 = 0;
                    $13_1 = -1;
                    break block11;
                   }
                   $12($1_1, $10_1, 1054688);
                   wasm2js_trap();
                  }
                  $15_1 = HEAPF32[$9_1 + 44 >> 2];
                  $19_1 = HEAPF32[$9_1 + 48 >> 2];
                  $20_1 = HEAPF32[$9_1 + 52 >> 2];
                 }
                 $13_1 = HEAP32[$9_1 + 68 >> 2];
                 block12 : {
                  if (!$13_1) {
                   $16_1 = 4;
                   break block12;
                  }
                  $2_1 = HEAP32[$9_1 - -64 >> 2];
                  $1_1 = $13_1 << 2;
                  $16_1 = $82($1_1);
                  if (!$16_1) {
                   break block13
                  }
                  if (!$1_1) {
                   break block12
                  }
                  $112($16_1, $2_1, $1_1);
                 }
                 $7_1 = HEAPU8[$9_1 + 80 | 0];
                 $1_1 = HEAP32[$9_1 + 76 >> 2];
                 $2_1 = HEAP32[$9_1 + 72 >> 2];
                }
                HEAP32[$4_1 + 20 >> 2] = 1;
                HEAP32[$4_1 + 16 >> 2] = $11_1;
                HEAP32[$4_1 + 12 >> 2] = $11_1;
                HEAP32[$4_1 + 8 >> 2] = $8_1;
                HEAP32[$4_1 + 4 >> 2] = $11_1;
                HEAP8[$4_1 + 44 | 0] = $7_1;
                HEAP32[$4_1 + 40 >> 2] = $1_1;
                HEAP32[$4_1 + 36 >> 2] = $2_1;
                HEAP32[$4_1 + 32 >> 2] = $13_1;
                HEAP32[$4_1 + 28 >> 2] = $16_1;
                HEAP32[$4_1 + 24 >> 2] = $13_1;
                $1_1 = $4_1 + 48 | 0;
                $14($1_1, $9_1 + 60 | 0);
                $26($4_1 + 68 | 0, $3_1, $1_1);
                $3_1 = HEAP32[$4_1 + 72 >> 2];
                block17 : {
                 block22 : {
                  block21 : {
                   block18 : {
                    block14 : {
                     $10_1 = HEAP32[$4_1 + 76 >> 2];
                     if (!$10_1) {
                      break block14
                     }
                     $1_1 = $10_1 & 3;
                     block16 : {
                      block15 : {
                       if ($10_1 >>> 0 < 4) {
                        $7_1 = 0;
                        $5_1 = Math_fround(-0.0);
                        break block15;
                       }
                       $17_1 = $10_1 & -4;
                       $7_1 = 0;
                       $5_1 = Math_fround(-0.0);
                       $2_1 = $3_1;
                       while (1) {
                        $6_1 = HEAPF32[$2_1 >> 2];
                        $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                        $6_1 = HEAPF32[$2_1 + 4 >> 2];
                        $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                        $6_1 = HEAPF32[$2_1 + 8 >> 2];
                        $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                        $6_1 = HEAPF32[$2_1 + 12 >> 2];
                        $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                        $2_1 = $2_1 + 16 | 0;
                        $7_1 = $7_1 + 4 | 0;
                        if (($17_1 | 0) != ($7_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       if (!$1_1) {
                        break block16
                       }
                      }
                      $2_1 = $3_1 + ($7_1 << 2) | 0;
                      while (1) {
                       $6_1 = HEAPF32[$2_1 >> 2];
                       $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                       $2_1 = $2_1 + 4 | 0;
                       $1_1 = $1_1 - 1 | 0;
                       if ($1_1) {
                        continue
                       }
                       break;
                      };
                     }
                     if ($5_1 < Math_fround(9.999999682655225e-21)) {
                      break block14
                     }
                     $17_1 = $9_1 + 8 | 0;
                     if ($18_1) {
                      break block17
                     }
                     if (($12_1 | 0) == 5) {
                      break block18
                     }
                     if (($12_1 | 0) != 1) {
                      break block19
                     }
                     if (($13_1 | 0) == -1) {
                      break block20
                     }
                     $1_1 = $4_1 + 88 | 0;
                     $17($1_1, $4_1 + 24 | 0);
                     $2_1 = $4_1 + 116 | 0;
                     $18($2_1, $1_1, $4_1 + 68 | 0);
                     $1_1 = $4_1 + 136 | 0;
                     $72($1_1, $15_1, $19_1, $20_1);
                     $22($4_1 + 156 | 0, $4_1 + 4 | 0, $1_1);
                     $22($4_1 + 176 | 0, $2_1, $1_1);
                     $10_1 = HEAP32[$4_1 + 160 >> 2];
                     $2_1 = HEAP32[$4_1 + 164 >> 2];
                     if ($2_1) {
                      break block21
                     }
                     $6_1 = Math_fround(-0.0);
                     break block22;
                    }
                    $0_1 = HEAP32[$4_1 + 68 >> 2];
                    if ($0_1) {
                     $4($3_1, $0_1 << 2)
                    }
                    $0_1 = HEAP32[$4_1 + 48 >> 2];
                    if ($0_1) {
                     $4(HEAP32[$4_1 + 52 >> 2], $0_1 << 2)
                    }
                    if (($13_1 | 0) > 0) {
                     $4($16_1, $13_1 << 2)
                    }
                    if ($11_1) {
                     break block23
                    }
                    break block1;
                   }
                   if (HEAPU32[$4_1 + 80 >> 2] <= 1) {
                    break block24
                   }
                   if (($10_1 | 0) == 1) {
                    break block25
                   }
                   $6_1 = $109(HEAPF32[$3_1 + 4 >> 2], HEAPF32[$3_1 >> 2]);
                   if ($11_1 >>> 0 <= 1) {
                    break block26
                   }
                   $5_1 = Math_fround($6_1 - $109(HEAPF32[$8_1 + 4 >> 2], HEAPF32[$8_1 >> 2]));
                   break block27;
                  }
                  $1_1 = $2_1 & 3;
                  block29 : {
                   block28 : {
                    if ($2_1 >>> 0 < 4) {
                     $7_1 = 0;
                     $5_1 = Math_fround(-0.0);
                     break block28;
                    }
                    $12_1 = $2_1 & -4;
                    $7_1 = 0;
                    $5_1 = Math_fround(-0.0);
                    $2_1 = $10_1;
                    while (1) {
                     $6_1 = HEAPF32[$2_1 >> 2];
                     $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                     $6_1 = HEAPF32[$2_1 + 4 >> 2];
                     $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                     $6_1 = HEAPF32[$2_1 + 8 >> 2];
                     $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                     $6_1 = HEAPF32[$2_1 + 12 >> 2];
                     $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                     $2_1 = $2_1 + 16 | 0;
                     $7_1 = $7_1 + 4 | 0;
                     if (($12_1 | 0) != ($7_1 | 0)) {
                      continue
                     }
                     break;
                    };
                    if (!$1_1) {
                     break block29
                    }
                   }
                   $2_1 = $10_1 + ($7_1 << 2) | 0;
                   while (1) {
                    $6_1 = HEAPF32[$2_1 >> 2];
                    $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                    $2_1 = $2_1 + 4 | 0;
                    $1_1 = $1_1 - 1 | 0;
                    if ($1_1) {
                     continue
                    }
                    break;
                   };
                  }
                  $6_1 = Math_fround(Math_sqrt($5_1));
                 }
                 $12_1 = HEAP32[$4_1 + 180 >> 2];
                 block30 : {
                  $2_1 = HEAP32[$4_1 + 184 >> 2];
                  if (!$2_1) {
                   break block30
                  }
                  $1_1 = $2_1 & 3;
                  block32 : {
                   block31 : {
                    if ($2_1 >>> 0 < 4) {
                     $7_1 = 0;
                     $5_1 = Math_fround(-0.0);
                     break block31;
                    }
                    $18_1 = $2_1 & -4;
                    $7_1 = 0;
                    $5_1 = Math_fround(-0.0);
                    $2_1 = $12_1;
                    while (1) {
                     $14_1 = $5_1;
                     $5_1 = HEAPF32[$2_1 >> 2];
                     $14_1 = Math_fround($14_1 + Math_fround($5_1 * $5_1));
                     $5_1 = HEAPF32[$2_1 + 4 >> 2];
                     $14_1 = Math_fround($14_1 + Math_fround($5_1 * $5_1));
                     $5_1 = HEAPF32[$2_1 + 8 >> 2];
                     $14_1 = Math_fround($14_1 + Math_fround($5_1 * $5_1));
                     $5_1 = HEAPF32[$2_1 + 12 >> 2];
                     $5_1 = Math_fround($14_1 + Math_fround($5_1 * $5_1));
                     $2_1 = $2_1 + 16 | 0;
                     $7_1 = $7_1 + 4 | 0;
                     if (($18_1 | 0) != ($7_1 | 0)) {
                      continue
                     }
                     break;
                    };
                    if (!$1_1) {
                     break block32
                    }
                   }
                   $2_1 = $12_1 + ($7_1 << 2) | 0;
                   while (1) {
                    $14_1 = $5_1;
                    $5_1 = HEAPF32[$2_1 >> 2];
                    $5_1 = Math_fround($14_1 + Math_fround($5_1 * $5_1));
                    $2_1 = $2_1 + 4 | 0;
                    $1_1 = $1_1 - 1 | 0;
                    if ($1_1) {
                     continue
                    }
                    break;
                   };
                  }
                  if (!($6_1 > Math_fround(1.000000013351432e-10))) {
                   break block30
                  }
                  $5_1 = Math_fround(Math_sqrt($5_1));
                  if (!($5_1 > Math_fround(1.000000013351432e-10))) {
                   break block30
                  }
                  $2_1 = $4_1 + 196 | 0;
                  $1_1 = $4_1 + 156 | 0;
                  $72($2_1, Math_fround($73($1_1, 0) / $6_1), Math_fround($73($1_1, 1) / $6_1), Math_fround($73($1_1, 2) / $6_1));
                  $7_1 = $4_1 + 216 | 0;
                  $1_1 = $4_1 + 176 | 0;
                  $72($7_1, Math_fround($73($1_1, 0) / $5_1), Math_fround($73($1_1, 1) / $5_1), Math_fround($73($1_1, 2) / $5_1));
                  $1_1 = $4_1 + 236 | 0;
                  $23($1_1, $2_1, $7_1);
                  $6_1 = $74($2_1, $7_1);
                  $5_1 = $109(Math_fround(Math_fround(Math_fround($15_1 * $73($1_1, 0)) + Math_fround($19_1 * $73($1_1, 1))) + Math_fround($20_1 * $73($1_1, 2))), $6_1);
                  $1_1 = HEAP32[$4_1 + 236 >> 2];
                  if ($1_1) {
                   $4(HEAP32[$4_1 + 240 >> 2], $1_1 << 2)
                  }
                  $1_1 = HEAP32[$4_1 + 216 >> 2];
                  if ($1_1) {
                   $4(HEAP32[$4_1 + 220 >> 2], $1_1 << 2)
                  }
                  $1_1 = HEAP32[$4_1 + 196 >> 2];
                  if ($1_1) {
                   $4(HEAP32[$4_1 + 200 >> 2], $1_1 << 2)
                  }
                  $1_1 = HEAP32[$4_1 + 176 >> 2];
                  if ($1_1) {
                   $4($12_1, $1_1 << 2)
                  }
                  $1_1 = HEAP32[$4_1 + 156 >> 2];
                  if ($1_1) {
                   $4($10_1, $1_1 << 2)
                  }
                  $1_1 = HEAP32[$4_1 + 136 >> 2];
                  if ($1_1) {
                   $4(HEAP32[$4_1 + 140 >> 2], $1_1 << 2)
                  }
                  $1_1 = HEAP32[$4_1 + 116 >> 2];
                  if ($1_1) {
                   $4(HEAP32[$4_1 + 120 >> 2], $1_1 << 2)
                  }
                  $1_1 = HEAP32[$4_1 + 88 >> 2];
                  if (!$1_1) {
                   break block27
                  }
                  $4(HEAP32[$4_1 + 92 >> 2], $1_1 << 2);
                  break block27;
                 }
                 $1_1 = HEAP32[$4_1 + 176 >> 2];
                 if ($1_1) {
                  $4($12_1, $1_1 << 2)
                 }
                 $1_1 = HEAP32[$4_1 + 156 >> 2];
                 if ($1_1) {
                  $4($10_1, $1_1 << 2)
                 }
                 $1_1 = HEAP32[$4_1 + 136 >> 2];
                 if ($1_1) {
                  $4(HEAP32[$4_1 + 140 >> 2], $1_1 << 2)
                 }
                 $1_1 = HEAP32[$4_1 + 116 >> 2];
                 if ($1_1) {
                  $4(HEAP32[$4_1 + 120 >> 2], $1_1 << 2)
                 }
                 $1_1 = HEAP32[$4_1 + 88 >> 2];
                 if (!$1_1) {
                  break block19
                 }
                 $4(HEAP32[$4_1 + 92 >> 2], $1_1 << 2);
                 break block19;
                }
                if (($13_1 | 0) == -1) {
                 break block19
                }
                $1_1 = $4_1 + 88 | 0;
                $17($1_1, $4_1 + 24 | 0);
                $18($4_1 + 196 | 0, $1_1, $4_1 + 68 | 0);
                $10_1 = HEAP32[$4_1 + 200 >> 2];
                $2_1 = HEAP32[$4_1 + 204 >> 2];
                if (!$2_1) {
                 break block33
                }
                $1_1 = $2_1 & 3;
                block35 : {
                 block34 : {
                  if ($2_1 >>> 0 < 4) {
                   $7_1 = 0;
                   $5_1 = Math_fround(-0.0);
                   break block34;
                  }
                  $12_1 = $2_1 & -4;
                  $7_1 = 0;
                  $5_1 = Math_fround(-0.0);
                  $2_1 = $10_1;
                  while (1) {
                   $6_1 = HEAPF32[$2_1 >> 2];
                   $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                   $6_1 = HEAPF32[$2_1 + 4 >> 2];
                   $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                   $6_1 = HEAPF32[$2_1 + 8 >> 2];
                   $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                   $6_1 = HEAPF32[$2_1 + 12 >> 2];
                   $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                   $2_1 = $2_1 + 16 | 0;
                   $7_1 = $7_1 + 4 | 0;
                   if (($12_1 | 0) != ($7_1 | 0)) {
                    continue
                   }
                   break;
                  };
                  if (!$1_1) {
                   break block35
                  }
                 }
                 $2_1 = $10_1 + ($7_1 << 2) | 0;
                 while (1) {
                  $6_1 = HEAPF32[$2_1 >> 2];
                  $5_1 = Math_fround($5_1 + Math_fround($6_1 * $6_1));
                  $2_1 = $2_1 + 4 | 0;
                  $1_1 = $1_1 - 1 | 0;
                  if ($1_1) {
                   continue
                  }
                  break;
                 };
                }
                if (!(Math_fround(Math_sqrt($5_1)) > Math_fround(1.000000013351432e-10))) {
                 break block33
                }
                $1_1 = $4_1 + 216 | 0;
                $19($1_1, $4_1 + 196 | 0);
                $2_1 = $4_1 + 236 | 0;
                $19($2_1, $4_1 + 4 | 0);
                $15($4_1 + 176 | 0, $2_1, $1_1);
                if (HEAP32[$17_1 >> 2] == 5) {
                 $1_1 = HEAP32[$4_1 + 188 >> 2];
                 HEAP32[$9_1 + 40 >> 2] = HEAP32[$4_1 + 184 >> 2];
                 HEAP32[$9_1 + 44 >> 2] = $1_1;
                 $1_1 = HEAP32[$4_1 + 180 >> 2];
                 HEAP32[$9_1 + 32 >> 2] = HEAP32[$4_1 + 176 >> 2];
                 HEAP32[$9_1 + 36 >> 2] = $1_1;
                }
                $1_1 = HEAP32[$4_1 + 236 >> 2];
                if ($1_1) {
                 $4(HEAP32[$4_1 + 240 >> 2], $1_1 << 2)
                }
                $1_1 = HEAP32[$4_1 + 216 >> 2];
                if (!$1_1) {
                 break block33
                }
                $4(HEAP32[$4_1 + 220 >> 2], $1_1 << 2);
                break block33;
               }
               $12($2_1, $10_1, 1054672);
               wasm2js_trap();
              }
              $2(4);
              wasm2js_trap();
             }
             $21(1055447, 38, 1055488);
             wasm2js_trap();
            }
            $12(1, 1, 1055504);
            wasm2js_trap();
           }
           $21(1055447, 38, 1055488);
           wasm2js_trap();
          }
          $20(1054704);
          wasm2js_trap();
         }
         $1_1 = HEAP32[$4_1 + 196 >> 2];
         if ($1_1) {
          $4($10_1, $1_1 << 2)
         }
         $1_1 = HEAP32[$4_1 + 88 >> 2];
         if ($1_1) {
          $4(HEAP32[$4_1 + 92 >> 2], $1_1 << 2)
         }
         if ($13_1) {
          $4($16_1, $13_1 << 2)
         }
         $10($0_1);
         $0_1 = HEAP32[$4_1 + 68 >> 2];
         if ($0_1) {
          $4($3_1, $0_1 << 2)
         }
         $0_1 = HEAP32[$4_1 + 48 >> 2];
         if (!$0_1) {
          break block36
         }
         $4(HEAP32[$4_1 + 52 >> 2], $0_1 << 2);
         if ($11_1) {
          break block23
         }
         break block1;
        }
        block44 : {
         block43 : {
          block42 : {
           block45 : {
            block40 : {
             block38 : {
              block41 : {
               block39 : {
                block37 : {
                 $1_1 = HEAP32[$17_1 >> 2];
                 $10_1 = ($1_1 >>> 0 <= 1 ? 1 : $1_1 - 2 | 0) - 1 | 0;
                 switch ($10_1 | 0) {
                 case 0:
                  break block37;
                 case 4:
                  break block39;
                 default:
                  break block38;
                 };
                }
                if (!($1_1 & HEAP32[$9_1 + 16 >> 2])) {
                 break block40
                }
                $7_1 = 12;
                $1_1 = 4;
                break block41;
               }
               if (!(HEAP32[$9_1 + 20 >> 2] & HEAP32[$9_1 + 12 >> 2])) {
                break block42
               }
               $7_1 = 16;
               $1_1 = 8;
              }
              $6_1 = HEAPF32[$1_1 + $17_1 >> 2];
              $15_1 = HEAPF32[$7_1 + $17_1 >> 2];
              if (!($6_1 <= $15_1)) {
               break block43
              }
              $6_1 = $5_1 < $6_1 ? $6_1 : $5_1;
              $5_1 = $6_1 > $15_1 ? $15_1 : $6_1;
             }
             $2_1 = 48;
             switch ($10_1 | 0) {
             case 0:
              break block44;
             case 4:
              break block45;
             default:
              break block19;
             };
            }
            $2_1 = 48;
            break block44;
           }
           $2_1 = 40;
           break block44;
          }
          $2_1 = 40;
          break block44;
         }
         HEAPF32[$4_1 + 216 >> 2] = $6_1;
         HEAPF32[$4_1 + 236 >> 2] = $15_1;
         HEAP32[$4_1 + 96 >> 2] = $4_1 + 236;
         HEAP32[$4_1 + 100 >> 2] = 1;
         HEAP32[$4_1 + 88 >> 2] = $4_1 + 216;
         HEAP32[$4_1 + 92 >> 2] = 1;
         $25(1048783, $4_1 + 88 | 0, 1054576);
         wasm2js_trap();
        }
        HEAPF32[$2_1 + $17_1 >> 2] = $5_1;
       }
       $10($0_1);
       $0_1 = HEAP32[$4_1 + 68 >> 2];
       if ($0_1) {
        $4($3_1, $0_1 << 2)
       }
       $0_1 = HEAP32[$4_1 + 48 >> 2];
       if ($0_1) {
        $4(HEAP32[$4_1 + 52 >> 2], $0_1 << 2)
       }
       if (($13_1 | 0) > 0) {
        break block46
       }
      }
      if ($11_1) {
       break block23
      }
      break block1;
     }
     $4($16_1, $13_1 << 2);
     if (!$11_1) {
      break block1
     }
    }
    $4($8_1, $11_1 << 2);
   }
   global$0 = $4_1 + 256 | 0;
   return;
  }
  $2(4);
  wasm2js_trap();
 }
 
 function $33($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = Math_fround(0), $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = Math_fround(0), $19_1 = 0, $20_1 = Math_fround(0);
  $5_1 = global$0 - 48 | 0;
  global$0 = $5_1;
  block8 : {
   $7_1 = HEAP32[$0_1 + 24 >> 2];
   if ($7_1) {
    $11_1 = $7_1 << 2;
    $12_1 = HEAP32[$0_1 + 20 >> 2];
    $19_1 = HEAP32[$0_1 + 4 >> 2];
    $14_1 = HEAP32[$0_1 + 8 >> 2];
    $7_1 = 0;
    while (1) {
     $6_1 = $7_1;
     block1 : {
      block : {
       $3_1 = HEAP32[$12_1 >> 2];
       if ($3_1 >>> 0 < $14_1 >>> 0) {
        $12_1 = $12_1 + 4 | 0;
        $10_1 = 1;
        $7_1 = 0;
        $15_1 = 0;
        $3_1 = Math_imul($3_1, 112) + $19_1 | 0;
        $13_1 = HEAP32[$3_1 + 8 >> 2];
        $16_1 = $13_1 >>> 0 <= 1 ? 1 : $13_1 - 2 | 0;
        $17_1 = 1 << $16_1;
        if ($17_1 & 102) {
         break block
        }
        if ($17_1 & 17) {
         break block1
        }
        $7_1 = 3;
        $15_1 = 1;
        $10_1 = 0;
        break block1;
       }
       $12($3_1, $14_1, 1054976);
       wasm2js_trap();
      }
      $7_1 = 1;
      $10_1 = 0;
     }
     block2 : {
      $7_1 = $6_1 + $7_1 | 0;
      if ($7_1 >>> 0 > $2_1 >>> 0) {
       break block2
      }
      block10 : {
       block9 : {
        if ($6_1 >>> 0 <= $7_1 >>> 0) {
         $6_1 = ($6_1 << 2) + $1_1 | 0;
         block7 : {
          switch ($16_1 - 1 | 0) {
          case 0:
           if ($10_1) {
            break block2
           }
           $9_1 = HEAPF32[$6_1 >> 2];
           HEAPF32[$3_1 + 56 >> 2] = $9_1;
           if (($13_1 | 0) != 1) {
            break block2
           }
           if (!HEAP32[$3_1 + 16 >> 2]) {
            break block2
           }
           $4_1 = HEAPF32[$3_1 + 12 >> 2];
           $8_1 = HEAPF32[$3_1 + 20 >> 2];
           if (!($4_1 <= $8_1)) {
            break block8
           }
           $4_1 = $4_1 > $9_1 ? $4_1 : $9_1;
           HEAPF32[$3_1 + 56 >> 2] = $4_1 > $8_1 ? $8_1 : $4_1;
           break block2;
          case 2:
           if (!$15_1) {
            break block2
           }
           $8_1 = HEAPF32[$6_1 >> 2];
           $9_1 = HEAPF32[$6_1 + 4 >> 2];
           $4_1 = HEAPF32[$6_1 + 8 >> 2];
           $18_1 = Math_fround(Math_fround(Math_fround($8_1 * $8_1) + Math_fround($9_1 * $9_1)) + Math_fround($4_1 * $4_1));
           if (!($18_1 < Math_fround(9.9999998245167e-15))) {
            $6_1 = $82(12);
            if (!$6_1) {
             break block9
            }
            $20_1 = $4_1;
            $4_1 = Math_fround(Math_sqrt($18_1));
            HEAPF32[$6_1 + 8 >> 2] = $20_1 / $4_1;
            HEAPF32[$6_1 + 4 >> 2] = $9_1 / $4_1;
            HEAPF32[$6_1 >> 2] = $8_1 / $4_1;
            HEAP32[$5_1 + 24 >> 2] = 1;
            HEAP32[$5_1 + 16 >> 2] = 3;
            HEAP32[$5_1 + 20 >> 2] = 3;
            HEAP32[$5_1 + 12 >> 2] = $6_1;
            HEAP32[$5_1 + 8 >> 2] = 3;
            $16($5_1 + 32 | 0, $5_1 + 8 | 0, $4_1);
            $10_1 = HEAP32[$5_1 + 44 >> 2];
            HEAP32[$3_1 + 40 >> 2] = HEAP32[$5_1 + 40 >> 2];
            HEAP32[$3_1 + 44 >> 2] = $10_1;
            $10_1 = HEAP32[$5_1 + 36 >> 2];
            HEAP32[$3_1 + 32 >> 2] = HEAP32[$5_1 + 32 >> 2];
            HEAP32[$3_1 + 36 >> 2] = $10_1;
            $4($6_1, 12);
            break block2;
           }
           HEAP32[$3_1 + 40 >> 2] = 0;
           HEAP32[$3_1 + 44 >> 2] = 0;
           HEAP32[$3_1 + 32 >> 2] = 1065353216;
           HEAP32[$3_1 + 36 >> 2] = 0;
           break block2;
          case 4:
           if ($10_1) {
            break block2
           }
           $9_1 = HEAPF32[$6_1 >> 2];
           HEAPF32[$3_1 + 48 >> 2] = $9_1;
           if (HEAP32[$3_1 + 12 >> 2] != 1) {
            break block2
           }
           if (!HEAP32[$3_1 + 20 >> 2]) {
            break block2
           }
           $4_1 = HEAPF32[$3_1 + 16 >> 2];
           $8_1 = HEAPF32[$3_1 + 24 >> 2];
           if (!($4_1 <= $8_1)) {
            break block10
           }
           $4_1 = $4_1 > $9_1 ? $4_1 : $9_1;
           HEAPF32[$3_1 + 48 >> 2] = $4_1 > $8_1 ? $8_1 : $4_1;
           break block2;
          case 1:
           if ($10_1) {
            break block2
           }
           HEAPF32[$3_1 + 56 >> 2] = HEAPF32[$6_1 >> 2];
           break block2;
          case 5:
           break block7;
          default:
           break block2;
          };
         }
         if ($10_1) {
          break block2
         }
         HEAPF32[$3_1 + 40 >> 2] = HEAPF32[$6_1 >> 2];
         break block2;
        }
        $49($6_1, $7_1, $2_1, 1054992);
        wasm2js_trap();
       }
       $2(4);
       wasm2js_trap();
      }
      break block8;
     }
     $11_1 = $11_1 - 4 | 0;
     if ($11_1) {
      continue
     }
     break;
    };
   }
   $10($0_1);
   global$0 = $5_1 + 48 | 0;
   return;
  }
  HEAPF32[$5_1 + 4 >> 2] = $4_1;
  HEAPF32[$5_1 + 32 >> 2] = $8_1;
  HEAP32[$5_1 + 16 >> 2] = $5_1 + 32;
  HEAP32[$5_1 + 20 >> 2] = 1;
  HEAP32[$5_1 + 8 >> 2] = $5_1 + 4;
  HEAP32[$5_1 + 12 >> 2] = 1;
  $25(1048783, $5_1 + 8 | 0, 1054576);
  wasm2js_trap();
 }
 
 function $34($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $3_1 = HEAP32[$0_1 + 4 >> 2];
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if ($1_1) {
   $2_1 = $3_1;
   while (1) {
    $4_1 = HEAP32[$2_1 >> 2];
    if ($4_1) {
     $4(HEAP32[$2_1 + 4 >> 2], $4_1 << 2)
    }
    $2_1 = $2_1 + 20 | 0;
    $1_1 = $1_1 - 1 | 0;
    if ($1_1) {
     continue
    }
    break;
   };
  }
  $0_1 = HEAP32[$0_1 >> 2];
  if ($0_1) {
   $4($3_1, Math_imul($0_1, 20))
  }
 }
 
 function $35($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = 0, $19_1 = Math_fround(0), $20_1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_f32$0 = Math_fround(0);
  $4_1 = Math_imul($0_1, 12);
  block2 : {
   block1 : {
    if ($0_1 >>> 0 < 178956971) {
     block : {
      if (!$4_1) {
       $9_1 = 4;
       $14_1 = 0;
       break block;
      }
      $9_1 = $82($4_1);
      if (!$9_1) {
       break block1
      }
      $14_1 = $0_1;
     }
     $12_1 = Math_fround($1_1 >>> 0);
     $13_1 = Math_fround($2_1 / $12_1);
     if (!$0_1) {
      break block2
     }
     $2_1 = $106(Math_fround(NaN));
     $8_1 = $1_1 + 1 | 0;
     if ($8_1) {
      $15_1 = Math_imul($8_1, 12);
      block3 : {
       if ($1_1 >>> 0 > 178956969) {
        break block3
       }
       $3_1 = ($0_1 | 0) == 1 ? Math_fround(0.0) : $3_1;
       $10_1 = Math_fround(($1_1 ? Math_fround(.32621368765830994) : Math_fround($2_1 * Math_fround(.3499999940395355))) + $3_1);
       $16_1 = Math_fround($13_1 * $12_1);
       $17_1 = Math_fround($0_1 >>> 0);
       if ($1_1) {
        $18_1 = 4;
        while (1) {
         $11_1 = $82($15_1);
         $2_1 = Math_fround(Math_fround(Math_fround($7_1 >>> 0) / $17_1) * Math_fround(6.2831854820251465));
         $19_1 = $107($2_1);
         $20_1 = $106($2_1);
         if (!$11_1) {
          break block3
         }
         $4_1 = $7_1 + 1 | 0;
         $6_1 = 0;
         $5_1 = $11_1;
         while (1) {
          $2_1 = Math_fround($6_1 >>> 0);
          HEAPF32[$5_1 + 4 >> 2] = $13_1 * $2_1;
          $2_1 = Math_fround($3_1 + Math_fround($106(Math_fround(Math_fround($2_1 / $12_1) * Math_fround(1.2000000476837158))) * Math_fround(.3499999940395355)));
          HEAPF32[$5_1 + 8 >> 2] = $19_1 * $2_1;
          HEAPF32[$5_1 >> 2] = $20_1 * $2_1;
          $5_1 = $5_1 + 12 | 0;
          $6_1 = $6_1 + 1 | 0;
          if (($6_1 | 0) != ($1_1 | 0)) {
           continue
          }
          break;
         };
         $5_1 = $11_1 + Math_imul($1_1, 12) | 0;
         HEAPF32[$5_1 + 8 >> 2] = $10_1 * $19_1;
         HEAPF32[$5_1 + 4 >> 2] = $16_1;
         HEAPF32[$5_1 >> 2] = $10_1 * $20_1;
         $7_1 = Math_imul($7_1, 12) + $9_1 | 0;
         HEAP32[$7_1 + 8 >> 2] = $8_1;
         HEAP32[$7_1 + 4 >> 2] = $11_1;
         HEAP32[$7_1 >> 2] = $8_1;
         $7_1 = $4_1;
         if (($4_1 | 0) != ($0_1 | 0)) {
          continue
         }
         break;
        };
        break block2;
       }
       $18_1 = 4;
       $1_1 = $9_1;
       while (1) {
        $4_1 = $82($15_1);
        if (!$4_1) {
         break block3
        }
        HEAPF32[$4_1 + 4 >> 2] = $16_1;
        $2_1 = Math_fround(Math_fround(Math_fround($6_1 >>> 0) / $17_1) * Math_fround(6.2831854820251465));
        (wasm2js_i32$0 = $4_1, wasm2js_f32$0 = Math_fround($10_1 * $107($2_1))), HEAPF32[wasm2js_i32$0 + 8 >> 2] = wasm2js_f32$0;
        (wasm2js_i32$0 = $4_1, wasm2js_f32$0 = Math_fround($10_1 * $106($2_1))), HEAPF32[wasm2js_i32$0 >> 2] = wasm2js_f32$0;
        HEAP32[$1_1 + 8 >> 2] = $8_1;
        HEAP32[$1_1 + 4 >> 2] = $4_1;
        HEAP32[$1_1 >> 2] = $8_1;
        $1_1 = $1_1 + 12 | 0;
        $6_1 = $6_1 + 1 | 0;
        if (($6_1 | 0) != ($0_1 | 0)) {
         continue
        }
        break;
       };
       break block2;
      }
      $2($18_1);
      wasm2js_trap();
     }
     $25(1051460, 35, 1051412);
     wasm2js_trap();
    }
    $2(0);
    wasm2js_trap();
   }
   $2(4);
   wasm2js_trap();
  }
  $1_1 = HEAP32[264234];
  if ($1_1) {
   $5_1 = HEAP32[264115];
   while (1) {
    $4_1 = HEAP32[$5_1 >> 2];
    if ($4_1) {
     $4(HEAP32[$5_1 + 4 >> 2], Math_imul($4_1, 12))
    }
    $5_1 = $5_1 + 12 | 0;
    $1_1 = $1_1 - 1 | 0;
    if ($1_1) {
     continue
    }
    break;
   };
  }
  $1_1 = HEAP32[264233];
  if ($1_1) {
   $4(HEAP32[264115], Math_imul($1_1, 12))
  }
  HEAP32[264115] = $9_1;
  HEAP32[264233] = $14_1;
  HEAP32[264234] = $0_1;
  HEAPF32[264116] = $13_1;
 }
 
 function $36() {
  $25(1051460, 35, 1051480);
  wasm2js_trap();
 }
 
 function $37($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 + -64 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 + 4 >> 2] = $1_1;
  HEAP32[$5_1 >> 2] = $0_1;
  HEAP32[$5_1 + 12 >> 2] = $3_1;
  HEAP32[$5_1 + 8 >> 2] = $2_1;
  HEAP32[$5_1 + 20 >> 2] = 2;
  HEAP32[$5_1 + 16 >> 2] = 1051836;
  HEAP32[$5_1 + 48 >> 2] = $5_1 + 8;
  HEAP32[$5_1 + 52 >> 2] = 3;
  HEAP32[$5_1 + 40 >> 2] = $5_1;
  HEAP32[$5_1 + 44 >> 2] = 3;
  HEAP32[$5_1 + 32 >> 2] = $5_1 + 16;
  HEAP32[$5_1 + 36 >> 2] = 5;
  $25(1048832, $5_1 + 32 | 0, $4_1);
  wasm2js_trap();
 }
 
 function $38($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $39($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $41(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $40($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $7_1 = HEAP32[$0_1 + 4 >> 2];
  $9_1 = HEAP32[$0_1 >> 2];
  block7 : {
   $12_1 = HEAP32[$1_1 + 8 >> 2];
   if ($12_1 & 402653184) {
    block1 : {
     if (!($12_1 & 268435456)) {
      if ($7_1 >>> 0 >= 16) {
       $3_1 = $9_1 + 3 & -4;
       $5_1 = $9_1 - $3_1 | 0;
       $11_1 = $7_1 + $5_1 | 0;
       $10_1 = $11_1 & 3;
       $0_1 = 0;
       if (($3_1 | 0) != ($9_1 | 0)) {
        if ($5_1 >>> 0 <= 4294967292) {
         while (1) {
          $2_1 = $0_1;
          $0_1 = $6_1 + $9_1 | 0;
          $0_1 = ((($2_1 + (HEAP8[$0_1 | 0] > -65) | 0) + (HEAP8[$0_1 + 1 | 0] > -65) | 0) + (HEAP8[$0_1 + 2 | 0] > -65) | 0) + (HEAP8[$0_1 + 3 | 0] > -65) | 0;
          $6_1 = $6_1 + 4 | 0;
          if ($6_1) {
           continue
          }
          break;
         }
        }
        $2_1 = $9_1;
        while (1) {
         $0_1 = (HEAP8[$2_1 | 0] > -65) + $0_1 | 0;
         $2_1 = $2_1 + 1 | 0;
         $5_1 = $5_1 + 1 | 0;
         if ($5_1) {
          continue
         }
         break;
        };
       }
       block : {
        if (!$10_1) {
         break block
        }
        $2_1 = ($11_1 & 2147483644) + $3_1 | 0;
        $4_1 = HEAP8[$2_1 | 0] > -65;
        if (($10_1 | 0) == 1) {
         break block
        }
        $4_1 = (HEAP8[$2_1 + 1 | 0] > -65) + $4_1 | 0;
        if (($10_1 | 0) == 2) {
         break block
        }
        $4_1 = (HEAP8[$2_1 + 2 | 0] > -65) + $4_1 | 0;
       }
       $5_1 = $11_1 >>> 2 | 0;
       $6_1 = $0_1 + $4_1 | 0;
       while (1) {
        $4_1 = $3_1;
        if (!$5_1) {
         break block1
        }
        $10_1 = $5_1 >>> 0 >= 192 ? 192 : $5_1;
        $11_1 = $10_1 & 3;
        $3_1 = $10_1 << 2;
        $0_1 = $3_1 & 1008;
        block2 : {
         if (!$0_1) {
          $2_1 = 0;
          break block2;
         }
         $13_1 = $0_1 + $4_1 | 0;
         $2_1 = 0;
         $0_1 = $4_1;
         while (1) {
          $8_1 = $2_1;
          $2_1 = HEAP32[$0_1 >> 2];
          $8_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
          $2_1 = HEAP32[$0_1 + 4 >> 2];
          $8_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
          $2_1 = HEAP32[$0_1 + 8 >> 2];
          $8_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
          $2_1 = HEAP32[$0_1 + 12 >> 2];
          $2_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
          $0_1 = $0_1 + 16 | 0;
          if (($13_1 | 0) != ($0_1 | 0)) {
           continue
          }
          break;
         };
        }
        $5_1 = $5_1 - $10_1 | 0;
        $3_1 = $4_1 + $3_1 | 0;
        $6_1 = (Math_imul(($2_1 >>> 8 & 16711935) + ($2_1 & 16711935) | 0, 65537) >>> 16 | 0) + $6_1 | 0;
        if (!$11_1) {
         continue
        }
        break;
       };
       $2_1 = $4_1 + (($10_1 & 252) << 2) | 0;
       $0_1 = HEAP32[$2_1 >> 2];
       $0_1 = (($0_1 ^ -1) >>> 7 | $0_1 >>> 6) & 16843009;
       $4_1 = $0_1;
       block3 : {
        if (($11_1 | 0) == 1) {
         break block3
        }
        $0_1 = HEAP32[$2_1 + 4 >> 2];
        $0_1 = $4_1 + ((($0_1 ^ -1) >>> 7 | $0_1 >>> 6) & 16843009) | 0;
        $4_1 = $0_1;
        if (($11_1 | 0) == 2) {
         break block3
        }
        $0_1 = HEAP32[$2_1 + 8 >> 2];
        $4_1 = $4_1 + ((($0_1 ^ -1) >>> 7 | $0_1 >>> 6) & 16843009) | 0;
       }
       $0_1 = $4_1;
       $6_1 = (Math_imul(($0_1 >>> 8 & 459007) + ($0_1 & 16711935) | 0, 65537) >>> 16 | 0) + $6_1 | 0;
       break block1;
      }
      if (!$7_1) {
       break block1
      }
      $2_1 = $7_1 & 3;
      if ($7_1 >>> 0 >= 4) {
       $4_1 = $7_1 & 12;
       while (1) {
        $0_1 = $3_1 + $9_1 | 0;
        $6_1 = ((((HEAP8[$0_1 | 0] > -65) + $6_1 | 0) + (HEAP8[$0_1 + 1 | 0] > -65) | 0) + (HEAP8[$0_1 + 2 | 0] > -65) | 0) + (HEAP8[$0_1 + 3 | 0] > -65) | 0;
        $3_1 = $3_1 + 4 | 0;
        if (($4_1 | 0) != ($3_1 | 0)) {
         continue
        }
        break;
       };
       if (!$2_1) {
        break block1
       }
      }
      $0_1 = $3_1 + $9_1 | 0;
      while (1) {
       $6_1 = (HEAP8[$0_1 | 0] > -65) + $6_1 | 0;
       $0_1 = $0_1 + 1 | 0;
       $2_1 = $2_1 - 1 | 0;
       if ($2_1) {
        continue
       }
       break;
      };
      break block1;
     }
     $0_1 = HEAPU16[$1_1 + 14 >> 1];
     block5 : {
      block4 : {
       if (!$0_1) {
        $7_1 = 0;
        break block4;
       }
       $6_1 = $7_1 + $9_1 | 0;
       $7_1 = 0;
       $2_1 = $9_1;
       $3_1 = $0_1;
       while (1) {
        $4_1 = $2_1;
        if (($2_1 | 0) == ($6_1 | 0)) {
         break block5
        }
        $5_1 = HEAP8[$2_1 | 0];
        $8_1 = $2_1 + 1 | 0;
        block6 : {
         if (($5_1 | 0) >= 0) {
          break block6
         }
         $8_1 = $2_1 + 2 | 0;
         if ($5_1 >>> 0 < 4294967264) {
          break block6
         }
         $8_1 = $2_1 + ($5_1 >>> 0 > 4294967279 ? 4 : 3) | 0;
        }
        $2_1 = $8_1;
        $7_1 = ($2_1 - $4_1 | 0) + $7_1 | 0;
        $3_1 = $3_1 - 1 | 0;
        if ($3_1) {
         continue
        }
        break;
       };
      }
      $3_1 = 0;
     }
     $6_1 = $0_1 - $3_1 | 0;
    }
    $0_1 = HEAPU16[$1_1 + 12 >> 1];
    if ($0_1 >>> 0 > $6_1 >>> 0) {
     break block7
    }
   }
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], $9_1, $7_1) | 0;
  }
  $2_1 = $0_1 - $6_1 | 0;
  $0_1 = 0;
  $5_1 = 0;
  block10 : {
   block9 : {
    switch (($12_1 >>> 29 & 3) - 1 | 0) {
    case 0:
     $5_1 = $2_1;
     break block10;
    case 1:
     break block9;
    default:
     break block10;
    };
   }
   $5_1 = ($2_1 & 65534) >>> 1 | 0;
  }
  $4_1 = $12_1 & 2097151;
  $3_1 = HEAP32[$1_1 + 4 >> 2];
  $1_1 = HEAP32[$1_1 >> 2];
  block11 : {
   while (1) {
    if (($0_1 & 65535) >>> 0 < ($5_1 & 65535) >>> 0) {
     $0_1 = $0_1 + 1 | 0;
     if (!(FUNCTION_TABLE[HEAP32[$3_1 + 16 >> 2]]($1_1, $4_1) | 0)) {
      continue
     }
     break block11;
    }
    break;
   };
   if (FUNCTION_TABLE[HEAP32[$3_1 + 12 >> 2]]($1_1, $9_1, $7_1) | 0) {
    break block11
   }
   $2_1 = $2_1 - $5_1 & 65535;
   $0_1 = 0;
   while (1) {
    if ($2_1 >>> 0 <= ($0_1 & 65535) >>> 0) {
     return 0
    }
    $0_1 = $0_1 + 1 | 0;
    if (!(FUNCTION_TABLE[HEAP32[$3_1 + 16 >> 2]]($1_1, $4_1) | 0)) {
     continue
    }
    break;
   };
  }
  return 1;
 }
 
 function $41($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block1 : {
   block : {
    if (!($3_1 & 1)) {
     $5_1 = HEAPU8[$2_1 | 0];
     if ($5_1) {
      break block
     }
     $4_1 = 0;
     break block1;
    }
    $4_1 = FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $2_1, $3_1 >>> 1 | 0) | 0;
    break block1;
   }
   $10_1 = HEAP32[$1_1 + 12 >> 2];
   while (1) {
    $4_1 = $2_1 + 1 | 0;
    block5 : {
     block3 : {
      block4 : {
       block2 : {
        if ($5_1 << 24 >> 24 < 0) {
         if (($5_1 | 0) == 128) {
          break block2
         }
         if (($5_1 | 0) != 192) {
          break block3
         }
         HEAP32[$6_1 + 4 >> 2] = $1_1;
         HEAP32[$6_1 >> 2] = $0_1;
         HEAP32[$6_1 + 8 >> 2] = 1610612768;
         HEAP32[$6_1 + 12 >> 2] = 0;
         $2_1 = ($8_1 << 3) + $3_1 | 0;
         if (!(FUNCTION_TABLE[HEAP32[$2_1 + 4 >> 2]](HEAP32[$2_1 >> 2], $6_1) | 0)) {
          break block4
         }
         $4_1 = 1;
         break block1;
        }
        if (!(FUNCTION_TABLE[$10_1 | 0]($0_1, $4_1, $5_1) | 0)) {
         $2_1 = $4_1 + $5_1 | 0;
         break block5;
        }
        $4_1 = 1;
        break block1;
       }
       $4_1 = $2_1 + 3 | 0;
       $2_1 = HEAPU8[$2_1 + 1 | 0] | HEAPU8[$2_1 + 2 | 0] << 8;
       if (!(FUNCTION_TABLE[$10_1 | 0]($0_1, $4_1, $2_1) | 0)) {
        $2_1 = $2_1 + $4_1 | 0;
        break block5;
       }
       $4_1 = 1;
       break block1;
      }
      $8_1 = $8_1 + 1 | 0;
      $2_1 = $4_1;
      break block5;
     }
     $11_1 = 1610612768;
     if ($5_1 & 1) {
      $11_1 = HEAPU8[$2_1 + 1 | 0] | HEAPU8[$2_1 + 2 | 0] << 8 | (HEAPU8[$2_1 + 3 | 0] << 16 | HEAPU8[$2_1 + 4 | 0] << 24);
      $4_1 = $2_1 + 5 | 0;
     }
     $7_1 = 0;
     block6 : {
      if (!($5_1 & 2)) {
       $9_1 = 0;
       $2_1 = $4_1;
       break block6;
      }
      $9_1 = HEAPU8[$4_1 | 0] | HEAPU8[$4_1 + 1 | 0] << 8;
      $2_1 = $4_1 + 2 | 0;
     }
     if ($5_1 & 4) {
      $7_1 = HEAPU8[$2_1 | 0] | HEAPU8[$2_1 + 1 | 0] << 8;
      $2_1 = $2_1 + 2 | 0;
     }
     if ($5_1 & 8) {
      $8_1 = HEAPU8[$2_1 | 0] | HEAPU8[$2_1 + 1 | 0] << 8;
      $2_1 = $2_1 + 2 | 0;
     }
     $9_1 = $5_1 & 16 ? HEAPU16[(($9_1 << 3) + $3_1 | 0) + 4 >> 1] : $9_1;
     if ($5_1 & 32) {
      $7_1 = HEAPU16[(($7_1 << 3) + $3_1 | 0) + 4 >> 1]
     }
     HEAP16[$6_1 + 14 >> 1] = $7_1;
     HEAP16[$6_1 + 12 >> 1] = $9_1;
     HEAP32[$6_1 + 8 >> 2] = $11_1;
     HEAP32[$6_1 + 4 >> 2] = $1_1;
     HEAP32[$6_1 >> 2] = $0_1;
     $7_1 = ($8_1 << 3) + $3_1 | 0;
     $4_1 = 1;
     if (FUNCTION_TABLE[HEAP32[$7_1 + 4 >> 2]](HEAP32[$7_1 >> 2], $6_1) | 0) {
      break block1
     }
     $8_1 = $8_1 + 1 | 0;
    }
    $5_1 = HEAPU8[$2_1 | 0];
    if ($5_1) {
     continue
    }
    break;
   };
   $4_1 = 0;
  }
  global$0 = $6_1 + 16 | 0;
  return $4_1;
 }
 
 function $42($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $3_1 = HEAP32[$0_1 >> 2];
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  HEAP32[$1_1 + 4 >> 2] = $3_1;
  HEAP32[$1_1 + 8 >> 2] = $2_1;
  $86($1_1 + 4 | 0);
  wasm2js_trap();
 }
 
 function $43($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $0_1 = HEAP32[$0_1 >> 2];
  block1 : {
   block : {
    $2_1 = HEAP32[$1_1 + 8 >> 2];
    if (!($2_1 & 33554432)) {
     if ($2_1 & 67108864) {
      break block
     }
     $0_1 = $44($0_1, $1_1);
     break block1;
    }
    $2_1 = HEAP32[$0_1 >> 2];
    $0_1 = 9;
    while (1) {
     HEAP8[($0_1 + $3_1 | 0) + 6 | 0] = HEAPU8[($2_1 & 15) + 1051496 | 0];
     $0_1 = $0_1 - 1 | 0;
     $2_1 = $2_1 >>> 4 | 0;
     if ($2_1) {
      continue
     }
     break;
    };
    $0_1 = $45($1_1, 1054388, 2, ($0_1 + $3_1 | 0) + 7 | 0, 9 - $0_1 | 0);
    break block1;
   }
   $2_1 = HEAP32[$0_1 >> 2];
   $0_1 = 9;
   while (1) {
    HEAP8[($0_1 + $3_1 | 0) + 6 | 0] = HEAPU8[($2_1 & 15) + 1054390 | 0];
    $0_1 = $0_1 - 1 | 0;
    $2_1 = $2_1 >>> 4 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
   $0_1 = $45($1_1, 1054388, 2, ($0_1 + $3_1 | 0) + 7 | 0, 9 - $0_1 | 0);
  }
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $44($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $3_1 = 10;
  $8_1 = HEAP32[$0_1 >> 2];
  $0_1 = $8_1;
  if ($0_1 >>> 0 >= 1e3) {
   while (1) {
    $2_1 = ($5_1 + 6 | 0) + $3_1 | 0;
    $4_1 = $2_1 - 4 | 0;
    $6_1 = $0_1;
    $0_1 = ($0_1 >>> 0) / 1e4 | 0;
    $9_1 = $6_1 - Math_imul($0_1, 1e4) | 0;
    $10_1 = (($9_1 & 65535) >>> 0) / 100 | 0;
    $7_1 = $10_1 << 1;
    $7_1 = HEAPU8[$7_1 + 1051838 | 0] | HEAPU8[$7_1 + 1051839 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1051838 | 0] | HEAPU8[$4_1 + 1051839 | 0] << 8;
    HEAP8[$2_1 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $4_1 >>> 8;
    $3_1 = $3_1 - 4 | 0;
    if ($6_1 >>> 0 > 9999999) {
     continue
    }
    break;
   }
  }
  if ($0_1 >>> 0 > 9) {
   $3_1 = $3_1 - 2 | 0;
   $6_1 = $3_1 + ($5_1 + 6 | 0) | 0;
   $2_1 = $0_1;
   $0_1 = (($0_1 & 65535) >>> 0) / 100 | 0;
   $2_1 = ($2_1 - Math_imul($0_1, 100) & 65535) << 1;
   $2_1 = HEAPU8[$2_1 + 1051838 | 0] | HEAPU8[$2_1 + 1051839 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1051839 | 0];
  }
  $0_1 = $45($1_1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $45($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $8_1 = HEAP32[$0_1 + 8 >> 2];
  $5_1 = $8_1 & 2097152;
  $6_1 = ($5_1 >>> 21 | 0) + $4_1 | 0;
  block : {
   if (!($8_1 & 8388608)) {
    $1_1 = 0;
    break block;
   }
   $7_1 = 0;
   block1 : {
    if (!$2_1) {
     break block1
    }
    $7_1 = HEAP8[$1_1 | 0] > -65;
    if (($2_1 | 0) == 1) {
     break block1
    }
    $7_1 = $7_1 + (HEAP8[$1_1 + 1 | 0] > -65) | 0;
   }
   $6_1 = $7_1 + $6_1 | 0;
  }
  $11_1 = $5_1 ? 43 : -1;
  $9_1 = HEAPU16[$0_1 + 12 >> 1];
  block6 : {
   if ($9_1 >>> 0 > $6_1 >>> 0) {
    block7 : {
     block5 : {
      if (!($8_1 & 16777216)) {
       $7_1 = $9_1 - $6_1 | 0;
       $5_1 = 0;
       $6_1 = 0;
       block4 : {
        block3 : {
         switch (($8_1 >>> 29 & 3) - 1 | 0) {
         case 0:
         case 2:
          $6_1 = $7_1;
          break block4;
         case 1:
          break block3;
         default:
          break block4;
         };
        }
        $6_1 = ($7_1 & 65534) >>> 1 | 0;
       }
       $10_1 = $8_1 & 2097151;
       $9_1 = HEAP32[$0_1 + 4 >> 2];
       $0_1 = HEAP32[$0_1 >> 2];
       while (1) {
        if (($5_1 & 65535) >>> 0 >= ($6_1 & 65535) >>> 0) {
         break block5
        }
        $8_1 = 1;
        $5_1 = $5_1 + 1 | 0;
        if (!(FUNCTION_TABLE[HEAP32[$9_1 + 16 >> 2]]($0_1, $10_1) | 0)) {
         continue
        }
        break;
       };
       break block6;
      }
      $13_1 = HEAP32[$0_1 + 12 >> 2];
      $7_1 = HEAP32[$0_1 + 8 >> 2];
      HEAP32[$0_1 + 8 >> 2] = $7_1 & -1612709888 | 536870960;
      $8_1 = 1;
      $10_1 = HEAP32[$0_1 >> 2];
      $12_1 = HEAP32[$0_1 + 4 >> 2];
      if ($46($10_1, $12_1, $11_1, $1_1, $2_1)) {
       break block6
      }
      $5_1 = 0;
      $1_1 = $9_1 - $6_1 & 65535;
      while (1) {
       if ($1_1 >>> 0 <= ($5_1 & 65535) >>> 0) {
        break block7
       }
       $5_1 = $5_1 + 1 | 0;
       if (!(FUNCTION_TABLE[HEAP32[$12_1 + 16 >> 2]]($10_1, 48) | 0)) {
        continue
       }
       break;
      };
      break block6;
     }
     $8_1 = 1;
     if ($46($0_1, $9_1, $11_1, $1_1, $2_1)) {
      break block6
     }
     if (FUNCTION_TABLE[HEAP32[$9_1 + 12 >> 2]]($0_1, $3_1, $4_1) | 0) {
      break block6
     }
     $1_1 = $7_1 - $6_1 & 65535;
     $5_1 = 0;
     while (1) {
      if ($1_1 >>> 0 <= ($5_1 & 65535) >>> 0) {
       return 0
      }
      $5_1 = $5_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$9_1 + 16 >> 2]]($0_1, $10_1) | 0)) {
       continue
      }
      break;
     };
     break block6;
    }
    if (FUNCTION_TABLE[HEAP32[$12_1 + 12 >> 2]]($10_1, $3_1, $4_1) | 0) {
     break block6
    }
    HEAP32[$0_1 + 8 >> 2] = $7_1;
    HEAP32[$0_1 + 12 >> 2] = $13_1;
    return 0;
   }
   $8_1 = 1;
   $6_1 = HEAP32[$0_1 >> 2];
   $0_1 = HEAP32[$0_1 + 4 >> 2];
   if ($46($6_1, $0_1, $11_1, $1_1, $2_1)) {
    break block6
   }
   $8_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($6_1, $3_1, $4_1) | 0;
  }
  return $8_1;
 }
 
 function $46($0_1, $1_1, $2_1, $3_1, $4_1) {
  block : {
   if (($2_1 | 0) == -1) {
    break block
   }
   if (!(FUNCTION_TABLE[HEAP32[$1_1 + 16 >> 2]]($0_1, $2_1) | 0)) {
    break block
   }
   return 1;
  }
  if (!$3_1) {
   return 0
  }
  return FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $3_1, $4_1) | 0;
 }
 
 function $47($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $37($2_1 + 8 | 0, 1051528, $2_1 + 12 | 0, 1051528, 1051612);
  wasm2js_trap();
 }
 
 function $48($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $6_1 = global$0 - 32 | 0;
  global$0 = $6_1;
  $4_1 = HEAP32[$0_1 >> 2];
  block1 : {
   block : {
    $0_1 = HEAP32[$1_1 + 8 >> 2];
    if (!($0_1 & 33554432)) {
     if ($0_1 & 67108864) {
      break block
     }
     $0_1 = 20;
     $2_1 = HEAP32[$4_1 + 4 >> 2];
     $13_1 = $2_1;
     $8_1 = HEAP32[$4_1 >> 2];
     $3_1 = $8_1;
     if (!$2_1 & $3_1 >>> 0 >= 1e3 | $2_1) {
      while (1) {
       $9_1 = ($6_1 + 12 | 0) + $0_1 | 0;
       $7_1 = $9_1 - 4 | 0;
       $4_1 = $3_1;
       $10_1 = $2_1;
       $3_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($3_1, $2_1, 1e4);
       $2_1 = i64toi32_i32$HIGH_BITS;
       $11_1 = $4_1 - __wasm_i64_mul($3_1, $2_1, 1e4, 0) | 0;
       $12_1 = (($11_1 & 65535) >>> 0) / 100 | 0;
       $5_1 = $12_1 << 1;
       $5_1 = HEAPU8[$5_1 + 1051838 | 0] | HEAPU8[$5_1 + 1051839 | 0] << 8;
       HEAP8[$7_1 | 0] = $5_1;
       HEAP8[$7_1 + 1 | 0] = $5_1 >>> 8;
       $7_1 = $9_1 - 2 | 0;
       $5_1 = ($11_1 - Math_imul($12_1, 100) & 65535) << 1;
       $5_1 = HEAPU8[$5_1 + 1051838 | 0] | HEAPU8[$5_1 + 1051839 | 0] << 8;
       HEAP8[$7_1 | 0] = $5_1;
       HEAP8[$7_1 + 1 | 0] = $5_1 >>> 8;
       $0_1 = $0_1 - 4 | 0;
       if (!$10_1 & $4_1 >>> 0 > 9999999 | $10_1) {
        continue
       }
       break;
      }
     }
     if (!$2_1 & $3_1 >>> 0 > 9 | $2_1) {
      $0_1 = $0_1 - 2 | 0;
      $4_1 = $0_1 + ($6_1 + 12 | 0) | 0;
      $2_1 = $3_1;
      $3_1 = (($3_1 & 65535) >>> 0) / 100 | 0;
      $2_1 = ($2_1 - Math_imul($3_1, 100) & 65535) << 1;
      $2_1 = HEAPU8[$2_1 + 1051838 | 0] | HEAPU8[$2_1 + 1051839 | 0] << 8;
      HEAP8[$4_1 | 0] = $2_1;
      HEAP8[$4_1 + 1 | 0] = $2_1 >>> 8;
      $2_1 = 0;
     }
     if (!(!($2_1 | $3_1) & ($13_1 | $8_1) != 0)) {
      $0_1 = $0_1 - 1 | 0;
      HEAP8[$0_1 + ($6_1 + 12 | 0) | 0] = HEAPU8[($3_1 << 1) + 1051839 | 0];
     }
     $0_1 = $45($1_1, 1, 0, ($6_1 + 12 | 0) + $0_1 | 0, 20 - $0_1 | 0);
     break block1;
    }
    $3_1 = HEAP32[$4_1 >> 2];
    $2_1 = HEAP32[$4_1 + 4 >> 2];
    $0_1 = 17;
    while (1) {
     HEAP8[($0_1 + $6_1 | 0) + 10 | 0] = HEAPU8[($3_1 & 15) + 1051496 | 0];
     $0_1 = $0_1 - 1 | 0;
     $4_1 = $2_1;
     $2_1 = $2_1 >>> 4 | 0;
     $3_1 = ($4_1 & 15) << 28 | $3_1 >>> 4;
     if ($2_1 | $3_1) {
      continue
     }
     break;
    };
    $0_1 = $45($1_1, 1054388, 2, ($0_1 + $6_1 | 0) + 11 | 0, 17 - $0_1 | 0);
    break block1;
   }
   $3_1 = HEAP32[$4_1 >> 2];
   $2_1 = HEAP32[$4_1 + 4 >> 2];
   $0_1 = 17;
   while (1) {
    HEAP8[($0_1 + $6_1 | 0) + 10 | 0] = HEAPU8[($3_1 & 15) + 1054390 | 0];
    $0_1 = $0_1 - 1 | 0;
    $4_1 = $2_1;
    $2_1 = $2_1 >>> 4 | 0;
    $3_1 = ($4_1 & 15) << 28 | $3_1 >>> 4;
    if ($2_1 | $3_1) {
     continue
    }
    break;
   };
   $0_1 = $45($1_1, 1054388, 2, ($0_1 + $6_1 | 0) + 11 | 0, 17 - $0_1 | 0);
  }
  global$0 = $6_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $49($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0;
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  block2 : {
   if ($0_1 >>> 0 <= $2_1 >>> 0) {
    if ($1_1 >>> 0 > $2_1 >>> 0) {
     break block2
    }
    if ($0_1 >>> 0 <= $1_1 >>> 0) {
     break block2
    }
    HEAP32[$4_1 + 8 >> 2] = $0_1;
    HEAP32[$4_1 + 12 >> 2] = $1_1;
    HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
    HEAP32[$4_1 + 28 >> 2] = 2;
    HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
    HEAP32[$4_1 + 20 >> 2] = 2;
    $25(1048576, $4_1 + 16 | 0, $3_1);
    wasm2js_trap();
   }
   HEAP32[$4_1 + 8 >> 2] = $0_1;
   HEAP32[$4_1 + 12 >> 2] = $2_1;
   HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
   HEAP32[$4_1 + 28 >> 2] = 2;
   HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
   HEAP32[$4_1 + 20 >> 2] = 2;
   $25(1048671, $4_1 + 16 | 0, $3_1);
   wasm2js_trap();
  }
  HEAP32[$4_1 + 8 >> 2] = $1_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
  HEAP32[$4_1 + 28 >> 2] = 2;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = 2;
  $25(1048728, $4_1 + 16 | 0, $3_1);
  wasm2js_trap();
 }
 
 function $50($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $9_1 = global$0 - 160 | 0;
  global$0 = $9_1;
  $113($9_1, 0, 160);
  block : {
   block1 : {
    $5_1 = HEAP32[$0_1 + 160 >> 2];
    if ($5_1 >>> 0 >= $2_1 >>> 0) {
     if ($5_1 >>> 0 >= 41) {
      break block
     }
     $18_1 = $5_1 + 1 | 0;
     $15_1 = $5_1 << 2;
     $7_1 = ($2_1 << 2) + $1_1 | 0;
     block2 : {
      while (1) {
       $3_1 = ($8_1 << 2) + $9_1 | 0;
       while (1) {
        $2_1 = $8_1;
        $6_1 = $3_1;
        if (($1_1 | 0) == ($7_1 | 0)) {
         break block1
        }
        $3_1 = $3_1 + 4 | 0;
        $8_1 = $2_1 + 1 | 0;
        $14_1 = HEAP32[$1_1 >> 2];
        $10_1 = $1_1 + 4 | 0;
        $1_1 = $10_1;
        if (!$14_1) {
         continue
        }
        break;
       };
       $4_1 = 0;
       $12_1 = $15_1;
       $1_1 = $2_1;
       $3_1 = $0_1;
       while (1) {
        if ($1_1 >>> 0 >= 40) {
         break block2
        }
        $11_1 = HEAP32[$6_1 >> 2];
        $16_1 = $11_1 + $4_1 | 0;
        $4_1 = $11_1 >>> 0 > $16_1 >>> 0;
        $17_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, $14_1, 0);
        $11_1 = $17_1 + $16_1 | 0;
        $4_1 = i64toi32_i32$HIGH_BITS + $4_1 | 0;
        $4_1 = $17_1 >>> 0 > $11_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
        HEAP32[$6_1 >> 2] = $11_1;
        $6_1 = $6_1 + 4 | 0;
        $1_1 = $1_1 + 1 | 0;
        $3_1 = $3_1 + 4 | 0;
        $12_1 = $12_1 - 4 | 0;
        if ($12_1) {
         continue
        }
        break;
       };
       block3 : {
        if ($4_1) {
         $1_1 = $2_1 + $5_1 | 0;
         if ($1_1 >>> 0 >= 40) {
          break block3
         }
         HEAP32[($1_1 << 2) + $9_1 >> 2] = $4_1;
         $1_1 = $18_1;
        } else {
         $1_1 = $5_1
        }
        $1_1 = $1_1 + $2_1 | 0;
        $13_1 = $1_1 >>> 0 < $13_1 >>> 0 ? $13_1 : $1_1;
        $1_1 = $10_1;
        continue;
       }
       break;
      };
      $12($1_1, 40, 1051684);
      wasm2js_trap();
     }
     $12($1_1, 40, 1051684);
     wasm2js_trap();
    }
    $11_1 = $2_1 + 1 | 0;
    $18_1 = $2_1 << 2;
    $16_1 = ($5_1 << 2) + $0_1 | 0;
    $3_1 = $0_1;
    block4 : {
     while (1) {
      $8_1 = ($12_1 << 2) + $9_1 | 0;
      while (1) {
       $10_1 = $12_1;
       $6_1 = $8_1;
       if (($3_1 | 0) == ($16_1 | 0)) {
        break block1
       }
       $8_1 = $6_1 + 4 | 0;
       $12_1 = $10_1 + 1 | 0;
       $15_1 = HEAP32[$3_1 >> 2];
       $14_1 = $3_1 + 4 | 0;
       $3_1 = $14_1;
       if (!$15_1) {
        continue
       }
       break;
      };
      $4_1 = 0;
      $5_1 = $18_1;
      $3_1 = $10_1;
      $8_1 = $1_1;
      while (1) {
       if ($3_1 >>> 0 >= 40) {
        break block4
       }
       $7_1 = $4_1;
       $4_1 = HEAP32[$6_1 >> 2];
       $7_1 = $7_1 + $4_1 | 0;
       $17_1 = $4_1 >>> 0 > $7_1 >>> 0;
       $4_1 = $7_1;
       $7_1 = __wasm_i64_mul(HEAP32[$8_1 >> 2], 0, $15_1, 0);
       $19_1 = $4_1 + $7_1 | 0;
       $4_1 = i64toi32_i32$HIGH_BITS + $17_1 | 0;
       HEAP32[$6_1 >> 2] = $19_1;
       $4_1 = $7_1 >>> 0 > $19_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
       $6_1 = $6_1 + 4 | 0;
       $3_1 = $3_1 + 1 | 0;
       $8_1 = $8_1 + 4 | 0;
       $5_1 = $5_1 - 4 | 0;
       if ($5_1) {
        continue
       }
       break;
      };
      block5 : {
       if ($4_1) {
        $3_1 = $2_1 + $10_1 | 0;
        if ($3_1 >>> 0 >= 40) {
         break block5
        }
        HEAP32[($3_1 << 2) + $9_1 >> 2] = $4_1;
        $3_1 = $11_1;
       } else {
        $3_1 = $2_1
       }
       $3_1 = $3_1 + $10_1 | 0;
       $13_1 = $3_1 >>> 0 < $13_1 >>> 0 ? $13_1 : $3_1;
       $3_1 = $14_1;
       continue;
      }
      break;
     };
     $12($3_1, 40, 1051684);
     wasm2js_trap();
    }
    $12($3_1, 40, 1051684);
    wasm2js_trap();
   }
   $112($0_1, $9_1, 160);
   HEAP32[$0_1 + 160 >> 2] = $13_1;
   global$0 = $9_1 + 160 | 0;
   return;
  }
  $49(0, $5_1, 40, 1051684);
  wasm2js_trap();
 }
 
 function $51($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  block4 : {
   block3 : {
    if ($1_1 >>> 0 < 1280) {
     $5_1 = $1_1 >>> 5 | 0;
     block1 : {
      block : {
       $2_1 = HEAP32[$0_1 + 160 >> 2];
       if ($2_1) {
        $3_1 = $2_1 - 1 | 0;
        $7_1 = (($2_1 << 2) + $0_1 | 0) - 4 | 0;
        $4_1 = (($2_1 + $5_1 << 2) + $0_1 | 0) - 4 | 0;
        $2_1 = $2_1 >>> 0 < 41;
        while (1) {
         if (!$2_1) {
          break block
         }
         $6_1 = $3_1 + $5_1 | 0;
         if ($6_1 >>> 0 >= 40) {
          break block1
         }
         HEAP32[$4_1 >> 2] = HEAP32[$7_1 >> 2];
         $4_1 = $4_1 - 4 | 0;
         $7_1 = $7_1 - 4 | 0;
         $3_1 = $3_1 - 1 | 0;
         if (($3_1 | 0) != -1) {
          continue
         }
         break;
        };
       }
       $4_1 = $1_1 & 31;
       block2 : {
        if (!$5_1) {
         break block2
        }
        $1_1 = $5_1 << 2;
        if (!$1_1) {
         break block2
        }
        $113($0_1, 0, $1_1);
       }
       $3_1 = HEAP32[$0_1 + 160 >> 2];
       $1_1 = $3_1 + $5_1 | 0;
       if (!$4_1) {
        HEAP32[$0_1 + 160 >> 2] = $1_1;
        return $0_1;
       }
       $2_1 = $1_1 - 1 | 0;
       if ($2_1 >>> 0 > 39) {
        break block3
       }
       $7_1 = $1_1;
       $6_1 = 32 - $4_1 | 0;
       $2_1 = HEAP32[($2_1 << 2) + $0_1 >> 2] >>> $6_1 | 0;
       if (!$2_1) {
        break block4
       }
       if ($1_1 >>> 0 <= 39) {
        HEAP32[($1_1 << 2) + $0_1 >> 2] = $2_1;
        $7_1 = $1_1 + 1 | 0;
        break block4;
       }
       $12($1_1, 40, 1051684);
       wasm2js_trap();
      }
      $12($3_1, 40, 1051684);
      wasm2js_trap();
     }
     $12($6_1, 40, 1051684);
     wasm2js_trap();
    }
    $21(1051700, 29, 1051684);
    wasm2js_trap();
   }
   $12($2_1, 40, 1051684);
   wasm2js_trap();
  }
  $9_1 = $5_1 + 1 | 0;
  block5 : {
   if ($1_1 >>> 0 <= $9_1 >>> 0) {
    break block5
   }
   block6 : {
    if ($3_1 & 1) {
     $2_1 = $1_1;
     break block6;
    }
    $2_1 = $1_1 - 1 | 0;
    $8_1 = ($2_1 << 2) + $0_1 | 0;
    HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] << $4_1 | HEAP32[(($1_1 << 2) + $0_1 | 0) - 8 >> 2] >>> $6_1;
   }
   if (($3_1 | 0) == 2) {
    break block5
   }
   $3_1 = (($2_1 << 2) + $0_1 | 0) - 12 | 0;
   while (1) {
    $1_1 = $3_1 + 8 | 0;
    $10_1 = $1_1;
    $11_1 = HEAP32[$1_1 >> 2] << $4_1;
    $1_1 = $3_1 + 4 | 0;
    $8_1 = HEAP32[$1_1 >> 2];
    HEAP32[$10_1 >> 2] = $11_1 | $8_1 >>> $6_1;
    HEAP32[$1_1 >> 2] = $8_1 << $4_1 | HEAP32[$3_1 >> 2] >>> $6_1;
    $3_1 = $3_1 - 8 | 0;
    $2_1 = $2_1 - 2 | 0;
    if ($9_1 >>> 0 < $2_1 >>> 0) {
     continue
    }
    break;
   };
  }
  $1_1 = ($5_1 << 2) + $0_1 | 0;
  HEAP32[$1_1 >> 2] = HEAP32[$1_1 >> 2] << $4_1;
  HEAP32[$0_1 + 160 >> 2] = $7_1;
  return $0_1;
 }
 
 function $52() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 + 4 >> 2] = 28;
  HEAP32[$0_1 >> 2] = 1055944;
  HEAP32[$0_1 + 8 >> 2] = $0_1;
  HEAP32[$0_1 + 12 >> 2] = 5;
  $25(1048944, $0_1 + 8 | 0, 1055972);
  wasm2js_trap();
 }
 
 function $53($0_1) {
  $25(1052039, 51, $0_1);
  wasm2js_trap();
 }
 
 function $54($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0;
  block : {
   if ($2_1) {
    if (HEAPU8[$1_1 | 0] <= 48) {
     break block
    }
    HEAP16[$5_1 >> 1] = 2;
    block3 : {
     block4 : {
      block1 : {
       block2 : {
        $6_1 = $3_1 << 16 >> 16;
        if (($6_1 | 0) > 0) {
         HEAP32[$5_1 + 4 >> 2] = $1_1;
         $3_1 = $3_1 & 65535;
         if ($3_1 >>> 0 < $2_1 >>> 0) {
          break block1
         }
         HEAP16[$5_1 + 12 >> 1] = 0;
         HEAP32[$5_1 + 8 >> 2] = $2_1;
         HEAP32[$5_1 + 16 >> 2] = $3_1 - $2_1;
         if ($4_1) {
          break block2
         }
         $1_1 = 2;
         break block3;
        }
        HEAP32[$5_1 + 32 >> 2] = $2_1;
        HEAP32[$5_1 + 28 >> 2] = $1_1;
        HEAP16[$5_1 + 24 >> 1] = 2;
        HEAP16[$5_1 + 12 >> 1] = 0;
        HEAP32[$5_1 + 8 >> 2] = 2;
        HEAP32[$5_1 + 4 >> 2] = 1051553;
        $3_1 = 0 - $6_1 | 0;
        HEAP32[$5_1 + 16 >> 2] = $3_1;
        $1_1 = 3;
        if ($2_1 >>> 0 >= $4_1 >>> 0) {
         break block3
        }
        $2_1 = $4_1 - $2_1 | 0;
        if ($2_1 >>> 0 <= $3_1 >>> 0) {
         break block3
        }
        $4_1 = $2_1 + $6_1 | 0;
        break block4;
       }
       HEAP32[$5_1 + 32 >> 2] = 1;
       HEAP32[$5_1 + 28 >> 2] = 1052038;
       HEAP16[$5_1 + 24 >> 1] = 2;
       break block4;
      }
      HEAP16[$5_1 + 24 >> 1] = 2;
      HEAP32[$5_1 + 20 >> 2] = 1;
      HEAP32[$5_1 + 16 >> 2] = 1052038;
      HEAP16[$5_1 + 12 >> 1] = 2;
      HEAP32[$5_1 + 8 >> 2] = $3_1;
      $2_1 = $2_1 - $3_1 | 0;
      HEAP32[$5_1 + 32 >> 2] = $2_1;
      HEAP32[$5_1 + 28 >> 2] = $1_1 + $3_1;
      if ($2_1 >>> 0 >= $4_1 >>> 0) {
       $1_1 = 3;
       break block3;
      }
      $4_1 = $4_1 - $2_1 | 0;
     }
     HEAP32[$5_1 + 40 >> 2] = $4_1;
     HEAP16[$5_1 + 36 >> 1] = 0;
     $1_1 = 4;
    }
    HEAP32[$0_1 + 4 >> 2] = $1_1;
    HEAP32[$0_1 >> 2] = $5_1;
    return;
   }
   $21(1052064, 33, 1052100);
   wasm2js_trap();
  }
  $21(1052116, 31, 1052148);
  wasm2js_trap();
 }
 
 function $55($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0;
  block3 : {
   block1 : {
    block : {
     if ($1_1 >>> 0 >= 8) {
      $2_1 = $1_1 & 7;
      if (!$2_1) {
       break block
      }
      $7_1 = HEAP32[$0_1 + 160 >> 2];
      if ($7_1 >>> 0 > 40) {
       break block1
      }
      if (!$7_1) {
       HEAP32[$0_1 + 160 >> 2] = 0;
       break block;
      }
      $12_1 = $7_1 << 2;
      $3_1 = $12_1 - 4 | 0;
      $5_1 = ($3_1 >>> 2 | 0) + 1 | 0;
      $11_1 = $5_1 & 3;
      $9_1 = HEAP32[($2_1 << 2) + 1054144 >> 2] >>> $2_1 | 0;
      $2_1 = $0_1;
      block2 : {
       if ($3_1 >>> 0 >= 12) {
        $8_1 = $5_1 & 2147483644;
        while (1) {
         $10_1 = $2_1;
         $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0);
         $4_1 = i64toi32_i32$HIGH_BITS;
         $2_1 = $2_1 + $6_1 | 0;
         $4_1 = $2_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
         HEAP32[$10_1 >> 2] = $2_1;
         $2_1 = $10_1 + 4 | 0;
         $5_1 = $2_1;
         $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0) + $4_1 | 0;
         $3_1 = i64toi32_i32$HIGH_BITS;
         $3_1 = $2_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
         HEAP32[$5_1 >> 2] = $2_1;
         $2_1 = $10_1 + 8 | 0;
         $5_1 = $2_1;
         $4_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0) + $3_1 | 0;
         $2_1 = i64toi32_i32$HIGH_BITS;
         $2_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
         HEAP32[$5_1 >> 2] = $4_1;
         $4_1 = $10_1 + 12 | 0;
         $3_1 = $4_1;
         $4_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, $9_1, 0) + $2_1 | 0;
         $5_1 = i64toi32_i32$HIGH_BITS;
         HEAP32[$3_1 >> 2] = $4_1;
         $6_1 = $4_1 >>> 0 < $2_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
         $2_1 = $10_1 + 16 | 0;
         $8_1 = $8_1 - 4 | 0;
         if ($8_1) {
          continue
         }
         break;
        };
        if (!$11_1) {
         break block2
        }
       }
       $8_1 = $11_1 << 2;
       while (1) {
        $3_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0);
        $4_1 = i64toi32_i32$HIGH_BITS;
        $3_1 = $3_1 + $6_1 | 0;
        $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
        HEAP32[$2_1 >> 2] = $3_1;
        $2_1 = $2_1 + 4 | 0;
        $6_1 = $4_1;
        $8_1 = $8_1 - 4 | 0;
        if ($8_1) {
         continue
        }
        break;
       };
      }
      if ($6_1) {
       if (($7_1 | 0) == 40) {
        break block3
       }
       HEAP32[$0_1 + $12_1 >> 2] = $6_1;
       $7_1 = $7_1 + 1 | 0;
      }
      HEAP32[$0_1 + 160 >> 2] = $7_1;
      break block;
     }
     $7_1 = HEAP32[$0_1 + 160 >> 2];
     if ($7_1 >>> 0 > 40) {
      break block1
     }
     if (!$7_1) {
      HEAP32[$0_1 + 160 >> 2] = 0;
      return;
     }
     $1_1 = HEAP32[($1_1 << 2) + 1054144 >> 2];
     $11_1 = $7_1 << 2;
     $3_1 = $11_1 - 4 | 0;
     $5_1 = ($3_1 >>> 2 | 0) + 1 | 0;
     $10_1 = $5_1 & 3;
     $2_1 = $0_1;
     block4 : {
      if ($3_1 >>> 0 >= 12) {
       $8_1 = $5_1 & 2147483644;
       while (1) {
        $9_1 = $2_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0);
        $3_1 = i64toi32_i32$HIGH_BITS;
        $2_1 = $2_1 + $6_1 | 0;
        $3_1 = $2_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
        HEAP32[$9_1 >> 2] = $2_1;
        $2_1 = $9_1 + 4 | 0;
        $4_1 = $2_1;
        $5_1 = $3_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0) + $3_1 | 0;
        $3_1 = i64toi32_i32$HIGH_BITS;
        $3_1 = $2_1 >>> 0 < $5_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
        HEAP32[$4_1 >> 2] = $2_1;
        $2_1 = $9_1 + 8 | 0;
        $4_1 = $2_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0) + $3_1 | 0;
        $5_1 = i64toi32_i32$HIGH_BITS;
        $5_1 = $2_1 >>> 0 < $3_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
        HEAP32[$4_1 >> 2] = $2_1;
        $2_1 = $9_1 + 12 | 0;
        $3_1 = $2_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0) + $5_1 | 0;
        $4_1 = i64toi32_i32$HIGH_BITS;
        HEAP32[$3_1 >> 2] = $2_1;
        $6_1 = $2_1 >>> 0 < $5_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
        $2_1 = $9_1 + 16 | 0;
        $8_1 = $8_1 - 4 | 0;
        if ($8_1) {
         continue
        }
        break;
       };
       if (!$10_1) {
        break block4
       }
      }
      $8_1 = $10_1 << 2;
      while (1) {
       $5_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0);
       $3_1 = i64toi32_i32$HIGH_BITS;
       $4_1 = $6_1 + $5_1 | 0;
       $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
       HEAP32[$2_1 >> 2] = $4_1;
       $2_1 = $2_1 + 4 | 0;
       $6_1 = $3_1;
       $8_1 = $8_1 - 4 | 0;
       if ($8_1) {
        continue
       }
       break;
      };
     }
     if ($6_1) {
      if (($7_1 | 0) == 40) {
       break block3
      }
      HEAP32[$0_1 + $11_1 >> 2] = $6_1;
      $7_1 = $7_1 + 1 | 0;
     }
     HEAP32[$0_1 + 160 >> 2] = $7_1;
     return;
    }
    block7 : {
     if ($1_1 & 8) {
      $7_1 = HEAP32[$0_1 + 160 >> 2];
      if ($7_1 >>> 0 > 40) {
       break block1
      }
      block5 : {
       if (!$7_1) {
        $7_1 = 0;
        break block5;
       }
       $10_1 = $7_1 << 2;
       $3_1 = $10_1 - 4 | 0;
       $5_1 = ($3_1 >>> 2 | 0) + 1 | 0;
       $9_1 = $5_1 & 3;
       $6_1 = 0;
       $2_1 = $0_1;
       block6 : {
        if ($3_1 >>> 0 >= 12) {
         $8_1 = $5_1 & 2147483644;
         while (1) {
          $5_1 = $2_1;
          $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0);
          $3_1 = i64toi32_i32$HIGH_BITS;
          $2_1 = $2_1 + $6_1 | 0;
          $3_1 = $2_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
          HEAP32[$5_1 >> 2] = $2_1;
          $2_1 = $5_1 + 4 | 0;
          $6_1 = $2_1;
          $4_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0) + $3_1 | 0;
          $2_1 = i64toi32_i32$HIGH_BITS;
          $2_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
          HEAP32[$6_1 >> 2] = $4_1;
          $4_1 = $5_1 + 8 | 0;
          $6_1 = $4_1;
          $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 390625, 0) + $2_1 | 0;
          $3_1 = i64toi32_i32$HIGH_BITS;
          $3_1 = $4_1 >>> 0 < $2_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
          HEAP32[$6_1 >> 2] = $4_1;
          $2_1 = $5_1 + 12 | 0;
          $6_1 = $2_1;
          $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0) + $3_1 | 0;
          $4_1 = i64toi32_i32$HIGH_BITS;
          HEAP32[$6_1 >> 2] = $2_1;
          $6_1 = $2_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
          $2_1 = $5_1 + 16 | 0;
          $8_1 = $8_1 - 4 | 0;
          if ($8_1) {
           continue
          }
          break;
         };
         if (!$9_1) {
          break block6
         }
        }
        $8_1 = $9_1 << 2;
        while (1) {
         $5_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0);
         $3_1 = i64toi32_i32$HIGH_BITS;
         $4_1 = $6_1 + $5_1 | 0;
         $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
         HEAP32[$2_1 >> 2] = $4_1;
         $2_1 = $2_1 + 4 | 0;
         $6_1 = $3_1;
         $8_1 = $8_1 - 4 | 0;
         if ($8_1) {
          continue
         }
         break;
        };
       }
       if (!$6_1) {
        break block5
       }
       if (($7_1 | 0) == 40) {
        break block7
       }
       HEAP32[$0_1 + $10_1 >> 2] = $6_1;
       $7_1 = $7_1 + 1 | 0;
      }
      HEAP32[$0_1 + 160 >> 2] = $7_1;
     }
     if ($1_1 & 16) {
      $50($0_1, 1054184, 2)
     }
     if ($1_1 & 32) {
      $50($0_1, 1054192, 3)
     }
     if ($1_1 & 64) {
      $50($0_1, 1054204, 5)
     }
     if ($1_1 & 128) {
      $50($0_1, 1054224, 10)
     }
     if ($1_1 & 256) {
      $50($0_1, 1054264, 19)
     }
     $51($0_1, $1_1);
     return;
    }
    break block3;
   }
   $49(0, $7_1, 40, 1051684);
   wasm2js_trap();
  }
  $12(40, 40, 1051684);
  wasm2js_trap();
 }
 
 function $56($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
  var $12_1 = 0, $13_1 = 0, $14_1 = 0;
  block2 : {
   block7 : {
    block3 : {
     block : {
      block1 : {
       block5 : {
        block4 : {
         if (($9_1 | 0) == ($11_1 | 0) & $8_1 >>> 0 > $10_1 >>> 0 | $9_1 >>> 0 > $11_1 >>> 0) {
          $12_1 = $9_1 - (($8_1 >>> 0 < $10_1 >>> 0) + $11_1 | 0) | 0;
          if (($11_1 | 0) == ($12_1 | 0) & $10_1 >>> 0 >= $8_1 - $10_1 >>> 0 | $11_1 >>> 0 > $12_1 >>> 0) {
           break block
          }
          $12_1 = $9_1 - (($6_1 >>> 0 > $8_1 >>> 0) + $7_1 | 0) | 0;
          if (($12_1 | 0) == ($7_1 | 0) & $8_1 - $6_1 >>> 0 > $6_1 >>> 0 | $7_1 >>> 0 < $12_1 >>> 0) {
           $12_1 = $6_1 << 1;
           $14_1 = $8_1 - $12_1 | 0;
           $13_1 = $9_1 - (($7_1 << 1 | $6_1 >>> 31) + ($8_1 >>> 0 < $12_1 >>> 0) | 0) | 0;
           $12_1 = $11_1 << 1 | $10_1 >>> 31;
           if (($13_1 | 0) == ($12_1 | 0) & $10_1 << 1 >>> 0 <= $14_1 >>> 0 | $12_1 >>> 0 < $13_1 >>> 0) {
            break block1
           }
          }
          if (($7_1 | 0) == ($11_1 | 0) & $6_1 >>> 0 <= $10_1 >>> 0 | $7_1 >>> 0 < $11_1 >>> 0) {
           break block2
          }
          $13_1 = $6_1 - $10_1 | 0;
          $12_1 = $8_1 - $13_1 | 0;
          $6_1 = $7_1 - (($6_1 >>> 0 < $10_1 >>> 0) + $11_1 | 0) | 0;
          $7_1 = $9_1 - ($6_1 + ($8_1 >>> 0 < $13_1 >>> 0) | 0) | 0;
          if (($7_1 | 0) == ($6_1 | 0) & $12_1 >>> 0 > $13_1 >>> 0 | $6_1 >>> 0 < $7_1 >>> 0) {
           break block2
          }
          if ($2_1 >>> 0 < $3_1 >>> 0) {
           break block3
          }
          $9_1 = $1_1 + $3_1 | 0;
          $6_1 = $3_1;
          while (1) {
           $7_1 = $6_1;
           if (!$6_1) {
            break block4
           }
           $6_1 = $6_1 - 1 | 0;
           $8_1 = $6_1 + $1_1 | 0;
           if (HEAPU8[$8_1 | 0] == 57) {
            continue
           }
           break;
          };
          HEAP8[$8_1 | 0] = HEAPU8[$8_1 | 0] + 1;
          $5_1 = $3_1 - $7_1 | 0;
          if (!$5_1) {
           break block5
          }
          $113($1_1 + $7_1 | 0, 48, $5_1);
          break block5;
         }
         HEAP32[$0_1 >> 2] = 0;
         return;
        }
        block6 : {
         if (!$3_1) {
          $6_1 = 49;
          break block6;
         }
         HEAP8[$1_1 | 0] = 49;
         $6_1 = 48;
         $7_1 = $3_1 - 1 | 0;
         if (!$7_1) {
          break block6
         }
         $113($1_1 + 1 | 0, 48, $7_1);
        }
        $4_1 = $4_1 + 1 << 16 >> 16;
        if (($4_1 | 0) <= $5_1 << 16 >> 16) {
         break block5
        }
        if ($2_1 >>> 0 <= $3_1 >>> 0) {
         break block5
        }
        HEAP8[$9_1 | 0] = $6_1;
        $3_1 = $3_1 + 1 | 0;
       }
       if ($2_1 >>> 0 >= $3_1 >>> 0) {
        break block7
       }
       $49(0, $3_1, $2_1, 1054340);
       wasm2js_trap();
      }
      if ($2_1 >>> 0 >= $3_1 >>> 0) {
       break block7
      }
      $49(0, $3_1, $2_1, 1054372);
      wasm2js_trap();
     }
     HEAP32[$0_1 >> 2] = 0;
     return;
    }
    $49(0, $3_1, $2_1, 1054356);
    wasm2js_trap();
   }
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP32[$0_1 + 4 >> 2] = $3_1;
   HEAP32[$0_1 >> 2] = $1_1;
   return;
  }
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $57($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0;
  $16_1 = global$0 - 80 | 0;
  global$0 = $16_1;
  $4_1 = HEAP32[$1_1 + 4 >> 2];
  $5_1 = $4_1;
  block5 : {
   block8 : {
    block6 : {
     block7 : {
      block4 : {
       block3 : {
        block2 : {
         block1 : {
          block : {
           $6_1 = HEAP32[$1_1 >> 2];
           if ($4_1 | $6_1) {
            $4_1 = HEAP32[$1_1 + 12 >> 2];
            $12_1 = $4_1;
            $7_1 = HEAP32[$1_1 + 8 >> 2];
            if (!($4_1 | $7_1)) {
             break block
            }
            $4_1 = HEAP32[$1_1 + 16 >> 2];
            $3_1 = HEAP32[$1_1 + 20 >> 2];
            if (!($4_1 | $3_1)) {
             break block1
            }
            $8_1 = $3_1;
            $3_1 = $3_1 + $5_1 | 0;
            $9_1 = $4_1;
            $4_1 = $4_1 + $6_1 | 0;
            $3_1 = $9_1 >>> 0 > $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $15_1 = $4_1;
            $4_1 = $3_1;
            if (($3_1 | 0) == ($8_1 | 0) & $9_1 >>> 0 > $15_1 >>> 0 | $3_1 >>> 0 < $8_1 >>> 0) {
             break block2
            }
            $25_1 = $6_1 >>> 0 < $7_1 >>> 0;
            if ($25_1 & ($5_1 | 0) == ($12_1 | 0) | $5_1 >>> 0 < $12_1 >>> 0) {
             break block3
            }
            if (($3_1 | 0) == 536870912 | $3_1 >>> 0 > 536870912) {
             break block4
            }
            $14_1 = HEAPU16[$1_1 + 24 >> 1];
            HEAP16[$16_1 + 64 >> 1] = $14_1;
            $8_1 = $6_1 - $7_1 | 0;
            $1_1 = $5_1 - ($12_1 + $25_1 | 0) | 0;
            $17_1 = $1_1;
            HEAP32[$16_1 + 56 >> 2] = $8_1;
            HEAP32[$16_1 + 60 >> 2] = $1_1;
            $12_1 = $8_1;
            $3_1 = Math_clz32($3_1);
            $9_1 = ($3_1 | 0) == 32 ? Math_clz32($15_1) + 32 | 0 : $3_1;
            $3_1 = $9_1;
            $7_1 = $3_1 & 31;
            if (($3_1 & 63) >>> 0 >= 32) {
             $3_1 = $8_1 << $7_1;
             $12_1 = 0;
            } else {
             $3_1 = (1 << $7_1) - 1 & $12_1 >>> 32 - $7_1 | $1_1 << $7_1;
             $12_1 = $12_1 << $7_1;
            }
            $7_1 = $3_1;
            $19_1 = $12_1;
            $1_1 = $9_1 & 31;
            if (($9_1 & 63) >>> 0 >= 32) {
             $3_1 = 0;
             $1_1 = $7_1 >>> $1_1 | 0;
            } else {
             $3_1 = $7_1 >>> $1_1 | 0;
             $1_1 = ((1 << $1_1) - 1 & $7_1) << 32 - $1_1 | $19_1 >>> $1_1;
            }
            HEAP32[$16_1 + 72 >> 2] = $1_1;
            HEAP32[$16_1 + 76 >> 2] = $3_1;
            if (($1_1 | 0) != ($8_1 | 0) | ($3_1 | 0) != ($17_1 | 0)) {
             break block5
            }
            HEAP16[$16_1 + 64 >> 1] = $14_1;
            HEAP32[$16_1 + 56 >> 2] = $6_1;
            HEAP32[$16_1 + 60 >> 2] = $5_1;
            $8_1 = $6_1;
            $1_1 = $9_1 & 31;
            if (($9_1 & 63) >>> 0 >= 32) {
             $3_1 = $6_1 << $1_1;
             $17_1 = 0;
            } else {
             $3_1 = (1 << $1_1) - 1 & $8_1 >>> 32 - $1_1 | $5_1 << $1_1;
             $17_1 = $8_1 << $1_1;
            }
            $8_1 = $3_1;
            $19_1 = $17_1;
            $1_1 = $9_1 & 31;
            if (($9_1 & 63) >>> 0 >= 32) {
             $3_1 = 0;
             $1_1 = $8_1 >>> $1_1 | 0;
            } else {
             $3_1 = $8_1 >>> $1_1 | 0;
             $1_1 = ((1 << $1_1) - 1 & $8_1) << 32 - $1_1 | $19_1 >>> $1_1;
            }
            HEAP32[$16_1 + 72 >> 2] = $1_1;
            HEAP32[$16_1 + 76 >> 2] = $3_1;
            if (($1_1 | 0) != ($6_1 | 0) | ($3_1 | 0) != ($5_1 | 0)) {
             break block5
            }
            $10_1 = $14_1 - $9_1 | 0;
            $1_1 = (Math_imul(-96 - $10_1 << 16 >> 16, 80) + 86960 | 0) / 2126 | 0;
            if ($1_1 >>> 0 > 80) {
             break block6
            }
            $14_1 = $1_1 << 4;
            $3_1 = $14_1;
            $1_1 = HEAP32[$3_1 + 1052200 >> 2];
            $3_1 = HEAP32[$3_1 + 1052204 >> 2];
            $19_1 = $3_1;
            $5_1 = $15_1;
            $6_1 = $9_1 & 31;
            $15_1 = $16_1 + 32 | 0;
            $19_1 = $3_1;
            if (($9_1 & 63) >>> 0 >= 32) {
             $3_1 = $5_1 << $6_1;
             $4_1 = 0;
            } else {
             $3_1 = (1 << $6_1) - 1 & $5_1 >>> 32 - $6_1 | $4_1 << $6_1;
             $4_1 = $5_1 << $6_1;
            }
            $111($15_1, $1_1, $19_1, $4_1, $3_1);
            $111($16_1 + 16 | 0, $1_1, $19_1, $12_1, $7_1);
            $111($16_1, $1_1, $19_1, $17_1, $8_1);
            $4_1 = 0 - ($10_1 + HEAPU16[$14_1 + 1052208 >> 1] | 0) | 0;
            $1_1 = $4_1 & 31;
            if (($4_1 & 63) >>> 0 >= 32) {
             $3_1 = 1 << $1_1;
             $8_1 = 0;
            } else {
             $8_1 = 1 << $1_1;
             $3_1 = $8_1 - 1 & 1 >>> 32 - $1_1;
            }
            $11_1 = $8_1;
            $23_1 = $11_1 - 1 | 0;
            $20_1 = $3_1;
            $32_1 = $3_1 - !$11_1 | 0;
            $1_1 = HEAP32[$16_1 + 20 >> 2] >> 31;
            $28_1 = $1_1;
            $28_1 = $1_1;
            $33_1 = HEAP32[$16_1 + 4 >> 2] >>> 31 | 0;
            $25_1 = HEAP32[$16_1 + 8 >> 2];
            $35_1 = HEAP32[$16_1 + 12 >> 2];
            $6_1 = HEAPU16[$14_1 + 1052210 >> 1];
            $14_1 = $4_1 & 63;
            $24_1 = HEAP32[$16_1 + 24 >> 2];
            $36_1 = HEAP32[$16_1 + 28 >> 2];
            $1_1 = HEAP32[$16_1 + 44 >> 2];
            $41_1 = $1_1;
            $30_1 = HEAP32[$16_1 + 40 >> 2];
            $34_1 = HEAP32[$16_1 + 36 >> 2] >>> 31 | 0;
            $5_1 = $34_1;
            $26_1 = $30_1 + $5_1 | 0;
            $3_1 = 0 + $1_1 | 0;
            $3_1 = $5_1 >>> 0 > $26_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $17_1 = $3_1;
            $9_1 = $26_1 + 1 | 0;
            $3_1 = $9_1 ? $3_1 : $3_1 + 1 | 0;
            $21_1 = $3_1;
            $5_1 = $9_1;
            $1_1 = $4_1 & 31;
            if (($4_1 & 63) >>> 0 >= 32) {
             $10_1 = $3_1 >>> $1_1 | 0
            } else {
             $10_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
            }
            if ($10_1 >>> 0 >= 1e4) {
             if ($10_1 >>> 0 < 1e6) {
              break block7
             }
             if ($10_1 >>> 0 >= 1e8) {
              $1_1 = $10_1 >>> 0 < 1e9;
              $22_1 = $1_1 ? 8 : 9;
              $13_1 = $1_1 ? 1e8 : 1e9;
              break block8;
             }
             $1_1 = $10_1 >>> 0 < 1e7;
             $22_1 = $1_1 ? 6 : 7;
             $13_1 = $1_1 ? 1e6 : 1e7;
             break block8;
            }
            if ($10_1 >>> 0 >= 100) {
             $1_1 = $10_1 >>> 0 < 1e3;
             $22_1 = $1_1 ? 2 : 3;
             $13_1 = $1_1 ? 100 : 1e3;
             break block8;
            }
            $22_1 = $10_1 >>> 0 > 9;
            $13_1 = $22_1 ? 10 : 1;
            break block8;
           }
           $21(1053496, 28, 1053588);
           wasm2js_trap();
          }
          $21(1053604, 29, 1053636);
          wasm2js_trap();
         }
         $21(1053652, 28, 1053680);
         wasm2js_trap();
        }
        $21(1053864, 54, 1053920);
        wasm2js_trap();
       }
       $21(1053792, 55, 1053848);
       wasm2js_trap();
      }
      $21(1053696, 45, 1053744);
      wasm2js_trap();
     }
     $1_1 = $10_1 >>> 0 < 1e5;
     $22_1 = $1_1 ? 4 : 5;
     $13_1 = $1_1 ? 1e4 : 1e5;
     break block8;
    }
    $12($1_1, 81, 1053540);
    wasm2js_trap();
   }
   $5_1 = $9_1 & $23_1;
   $15_1 = $21_1 & $32_1;
   $3_1 = $35_1;
   $18_1 = $25_1 + $33_1 | 0;
   $27_1 = $18_1 >>> 0 < $25_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
   $37_1 = ($22_1 - $6_1 | 0) + 1 | 0;
   $3_1 = $21_1 + ($28_1 - (($24_1 >>> 0 > $28_1 >>> 0) + $36_1 | 0) | 0) | 0;
   $4_1 = $9_1 + ($28_1 - $24_1 | 0) | 0;
   $1_1 = $4_1 >>> 0 < $9_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
   $12_1 = $4_1 + 1 | 0;
   $1_1 = $12_1 ? $1_1 : $1_1 + 1 | 0;
   $7_1 = $12_1 & $23_1;
   $19_1 = $1_1;
   $8_1 = $32_1 & $1_1;
   $1_1 = 0;
   block19 : {
    block20 : {
     block14 : {
      block11 : {
       block17 : {
        block15 : {
         block10 : {
          block9 : {
           block12 : {
            while (1) {
             $38_1 = $1_1 + $2_1 | 0;
             $4_1 = ($10_1 >>> 0) / ($13_1 >>> 0) | 0;
             $31_1 = $4_1 + 48 | 0;
             HEAP8[$38_1 | 0] = $31_1;
             $39_1 = $1_1 + 1 | 0;
             $10_1 = $10_1 - Math_imul($4_1, $13_1) | 0;
             $4_1 = $14_1 & 31;
             if (($14_1 & 63) >>> 0 >= 32) {
              $3_1 = $10_1 << $4_1;
              $29_1 = 0;
             } else {
              $3_1 = (1 << $4_1) - 1 & $10_1 >>> 32 - $4_1;
              $29_1 = $10_1 << $4_1;
             }
             $4_1 = $5_1 + $29_1 | 0;
             $40_1 = $3_1;
             $3_1 = $15_1 + $3_1 | 0;
             $6_1 = $4_1 >>> 0 < $5_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             if (($6_1 | 0) == ($19_1 | 0) & $4_1 >>> 0 < $12_1 >>> 0 | $6_1 >>> 0 < $19_1 >>> 0) {
              break block9
             }
             if (($1_1 | 0) == ($22_1 | 0)) {
              $4_1 = 1;
              $6_1 = 0;
              while (1) {
               $19_1 = $4_1;
               $25_1 = $6_1;
               $26_1 = $1_1;
               if (($1_1 | 0) == 16) {
                break block10
               }
               $1_1 = __wasm_i64_mul($5_1, $15_1, 10, 0);
               $5_1 = i64toi32_i32$HIGH_BITS;
               $4_1 = $5_1;
               $3_1 = $1_1;
               $6_1 = $1_1;
               $1_1 = $14_1 & 31;
               $12_1 = ($2_1 + $26_1 | 0) + 1 | 0;
               if (($14_1 & 63) >>> 0 >= 32) {
                $1_1 = $4_1 >>> $1_1 | 0
               } else {
                $1_1 = ((1 << $1_1) - 1 & $4_1) << 32 - $1_1 | $6_1 >>> $1_1
               }
               $10_1 = $1_1 + 48 | 0;
               HEAP8[$12_1 | 0] = $10_1;
               $4_1 = __wasm_i64_mul($19_1, $25_1, 10, 0);
               $6_1 = i64toi32_i32$HIGH_BITS;
               $1_1 = $26_1 + 1 | 0;
               $7_1 = __wasm_i64_mul($7_1, $8_1, 10, 0);
               $8_1 = i64toi32_i32$HIGH_BITS;
               $15_1 = $5_1 & $32_1;
               $5_1 = $3_1 & $23_1;
               if (($8_1 | 0) == ($15_1 | 0) & $5_1 >>> 0 >= $7_1 >>> 0 | $8_1 >>> 0 < $15_1 >>> 0) {
                continue
               }
               break;
              };
              $23_1 = $8_1 - (($7_1 >>> 0 < $5_1 >>> 0) + $15_1 | 0) | 0;
              $12_1 = $23_1;
              $24_1 = $7_1 - $5_1 | 0;
              $13_1 = ($20_1 | 0) == ($12_1 | 0) & $11_1 >>> 0 > $24_1 >>> 0 | $12_1 >>> 0 < $20_1 >>> 0;
              $9_1 = __wasm_i64_mul($4_1, $6_1, $9_1 - $18_1 | 0, $21_1 - (($9_1 >>> 0 < $18_1 >>> 0) + $27_1 | 0) | 0);
              $18_1 = i64toi32_i32$HIGH_BITS;
              $3_1 = $6_1 + $18_1 | 0;
              $12_1 = $4_1 + $9_1 | 0;
              $14_1 = $12_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              $17_1 = $9_1 - $4_1 | 0;
              $21_1 = $18_1 - (($4_1 >>> 0 > $9_1 >>> 0) + $6_1 | 0) | 0;
              $4_1 = $21_1;
              if (($4_1 | 0) == ($15_1 | 0) & $5_1 >>> 0 >= $17_1 >>> 0 | $4_1 >>> 0 < $15_1 >>> 0) {
               break block11
              }
              if (($20_1 | 0) == ($23_1 | 0) & $11_1 >>> 0 <= $24_1 >>> 0 | $20_1 >>> 0 < $23_1 >>> 0) {
               break block12
              }
              break block11;
             }
             $4_1 = $13_1 >>> 0 < 10;
             $13_1 = ($13_1 >>> 0) / 10 | 0;
             $1_1 = $39_1;
             if (!$4_1) {
              continue
             }
             break;
            };
            $53(1053760);
            wasm2js_trap();
           }
           $28_1 = $1_1 + $2_1 | 0;
           $18_1 = $7_1 - $11_1 | 0;
           $22_1 = $8_1 - (($7_1 >>> 0 < $11_1 >>> 0) + $20_1 | 0) | 0;
           $24_1 = $11_1 - $17_1 | 0;
           $30_1 = $20_1 - (($11_1 >>> 0 < $17_1 >>> 0) + $21_1 | 0) | 0;
           $9_1 = 0 - $5_1 | 0;
           $23_1 = 0 - ((($5_1 | 0) != 0) + $15_1 | 0) | 0;
           while (1) {
            $1_1 = $15_1 + $20_1 | 0;
            block13 : {
             $4_1 = $5_1 + $11_1 | 0;
             $6_1 = $4_1 >>> 0 < $11_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
             if (($21_1 | 0) == ($6_1 | 0) & $4_1 >>> 0 < $17_1 >>> 0 | $6_1 >>> 0 < $21_1 >>> 0) {
              break block13
             }
             $3_1 = $21_1 + $23_1 | 0;
             $1_1 = $9_1 + $17_1 | 0;
             $3_1 = $1_1 >>> 0 < $9_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             $13_1 = $1_1;
             $1_1 = $3_1;
             $3_1 = $15_1 + $30_1 | 0;
             $27_1 = $5_1 + $24_1 | 0;
             $3_1 = $27_1 >>> 0 < $24_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             if (($3_1 | 0) == ($1_1 | 0) & $13_1 >>> 0 >= $27_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0) {
              break block13
             }
             $13_1 = 0;
             break block11;
            }
            $10_1 = $10_1 - 1 | 0;
            HEAP8[$28_1 | 0] = $10_1;
            $1_1 = $23_1 + $22_1 | 0;
            $27_1 = $9_1 + $18_1 | 0;
            $1_1 = $27_1 >>> 0 < $18_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
            $13_1 = ($20_1 | 0) == ($1_1 | 0) & $11_1 >>> 0 > $27_1 >>> 0 | $1_1 >>> 0 < $20_1 >>> 0;
            if (($6_1 | 0) == ($21_1 | 0) & $4_1 >>> 0 >= $17_1 >>> 0 | $6_1 >>> 0 > $21_1 >>> 0) {
             break block14
            }
            $3_1 = $9_1;
            $9_1 = $3_1 - $11_1 | 0;
            $23_1 = $23_1 - (($3_1 >>> 0 < $11_1 >>> 0) + $20_1 | 0) | 0;
            $5_1 = $4_1;
            $15_1 = $6_1;
            if (($1_1 | 0) == ($20_1 | 0) & $11_1 >>> 0 <= $27_1 >>> 0 | $1_1 >>> 0 > $20_1 >>> 0) {
             continue
            }
            break;
           };
           break block14;
          }
          $3_1 = $19_1 - (($4_1 >>> 0 > $12_1 >>> 0) + $6_1 | 0) | 0;
          $10_1 = $3_1;
          $8_1 = $12_1 - $4_1 | 0;
          $7_1 = $14_1 & 31;
          if (($14_1 & 63) >>> 0 >= 32) {
           $1_1 = $13_1 << $7_1;
           $11_1 = 0;
          } else {
           $1_1 = (1 << $7_1) - 1 & $13_1 >>> 32 - $7_1;
           $11_1 = $13_1 << $7_1;
          }
          $7_1 = $11_1;
          $13_1 = $1_1;
          $1_1 = ($1_1 | 0) == ($3_1 | 0) & $7_1 >>> 0 > $8_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0;
          $3_1 = $21_1 - (($9_1 >>> 0 < $18_1 >>> 0) + $27_1 | 0) | 0;
          $7_1 = $9_1 - $18_1 | 0;
          $9_1 = $7_1 + 1 | 0;
          $14_1 = $9_1 ? $3_1 : $3_1 + 1 | 0;
          $22_1 = $3_1 - !$7_1 | 0;
          $3_1 = $22_1;
          $20_1 = $7_1 - 1 | 0;
          if (($3_1 | 0) == ($6_1 | 0) & $4_1 >>> 0 >= $20_1 >>> 0 | $3_1 >>> 0 < $6_1 >>> 0) {
           break block15
          }
          if (($13_1 | 0) == ($10_1 | 0) & $8_1 >>> 0 < $11_1 >>> 0 | $13_1 >>> 0 > $10_1 >>> 0) {
           break block15
          }
          $3_1 = $17_1 + $28_1 | 0;
          $1_1 = $26_1 + $28_1 | 0;
          $3_1 = $1_1 >>> 0 < $26_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
          $7_1 = $1_1 - $24_1 | 0;
          $10_1 = $3_1 - (($1_1 >>> 0 < $24_1 >>> 0) + $36_1 | 0) | 0;
          $3_1 = $13_1 + $15_1 | 0;
          $1_1 = $5_1 + $11_1 | 0;
          $5_1 = $1_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
          $3_1 = $40_1 + $5_1 | 0;
          $8_1 = $1_1 + $29_1 | 0;
          $3_1 = $10_1 - (($8_1 >>> 0 < $29_1 >>> 0 ? $3_1 + 1 | 0 : $3_1) + ($7_1 >>> 0 < $8_1 >>> 0) | 0) | 0;
          $24_1 = ($7_1 - $8_1 | 0) + 2 | 0;
          $23_1 = $24_1 >>> 0 < 2 ? $3_1 + 1 | 0 : $3_1;
          $3_1 = $26_1 - $18_1 | 0;
          $21_1 = $3_1 - $4_1 | 0;
          $26_1 = $17_1 - (($18_1 >>> 0 > $26_1 >>> 0) + $27_1 | 0) - (($3_1 >>> 0 < $4_1 >>> 0) + $6_1) | 0;
          $3_1 = $5_1;
          $1_1 = $1_1 + $33_1 | 0;
          $3_1 = $35_1 + ($1_1 >>> 0 < $33_1 >>> 0 ? $3_1 + 1 | 0 : $3_1) | 0;
          $1_1 = $1_1 + $25_1 | 0;
          $3_1 = $1_1 >>> 0 < $25_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
          $5_1 = $1_1 - $34_1 | 0;
          $7_1 = $5_1 - $30_1 | 0;
          $3_1 = $40_1 + ($3_1 - ($1_1 >>> 0 < $34_1 >>> 0) - (($5_1 >>> 0 < $30_1 >>> 0) + $41_1) | 0) | 0;
          $10_1 = $7_1 + $29_1 | 0;
          $17_1 = $10_1 >>> 0 < $29_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
          $5_1 = 0;
          $15_1 = 0;
          while (1) {
           $3_1 = $6_1 + $13_1 | 0;
           block16 : {
            $7_1 = $4_1 + $11_1 | 0;
            $8_1 = $7_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            if (($22_1 | 0) == ($8_1 | 0) & $7_1 >>> 0 < $20_1 >>> 0 | $8_1 >>> 0 < $22_1 >>> 0) {
             break block16
            }
            $3_1 = $15_1 + $26_1 | 0;
            $1_1 = $5_1 + $21_1 | 0;
            $3_1 = $1_1 >>> 0 < $21_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            if (($17_1 | 0) == ($3_1 | 0) & $1_1 >>> 0 >= $10_1 >>> 0 | $3_1 >>> 0 > $17_1 >>> 0) {
             break block16
            }
            $1_1 = 0;
            break block15;
           }
           $31_1 = $31_1 - 1 | 0;
           HEAP8[$38_1 | 0] = $31_1;
           $3_1 = $15_1 + $23_1 | 0;
           $1_1 = $5_1 + $24_1 | 0;
           $18_1 = $1_1 >>> 0 < $24_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $25_1 = $1_1;
           $1_1 = ($13_1 | 0) == ($18_1 | 0) & $11_1 >>> 0 > $1_1 >>> 0 | $13_1 >>> 0 > $18_1 >>> 0;
           if (($8_1 | 0) == ($22_1 | 0) & $7_1 >>> 0 >= $20_1 >>> 0 | $8_1 >>> 0 > $22_1 >>> 0) {
            break block17
           }
           $3_1 = $13_1 + $17_1 | 0;
           $10_1 = $11_1 + $10_1 | 0;
           $17_1 = $10_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $4_1 = $5_1;
           $5_1 = $4_1 - $11_1 | 0;
           $15_1 = $15_1 - (($4_1 >>> 0 < $11_1 >>> 0) + $13_1 | 0) | 0;
           $4_1 = $7_1;
           $6_1 = $8_1;
           if (($13_1 | 0) == ($18_1 | 0) & $11_1 >>> 0 <= $25_1 >>> 0 | $13_1 >>> 0 < $18_1 >>> 0) {
            continue
           }
           break;
          };
          break block17;
         }
         $12(17, 17, 1053776);
         wasm2js_trap();
        }
        $7_1 = $4_1;
        $8_1 = $6_1;
       }
       block18 : {
        if (($8_1 | 0) == ($14_1 | 0) & $7_1 >>> 0 >= $9_1 >>> 0 | $8_1 >>> 0 > $14_1 >>> 0) {
         break block18
        }
        if ($1_1) {
         break block18
        }
        $3_1 = $8_1 + $13_1 | 0;
        $1_1 = $7_1 + $11_1 | 0;
        $3_1 = $1_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
        $4_1 = $1_1 - $9_1 | 0;
        $5_1 = ($3_1 | 0) == ($14_1 | 0) & $1_1 >>> 0 >= $9_1 >>> 0 | $3_1 >>> 0 > $14_1 >>> 0;
        $6_1 = $14_1 - (($7_1 >>> 0 > $9_1 >>> 0) + $8_1 | 0) | 0;
        $1_1 = $3_1 - (($1_1 >>> 0 < $9_1 >>> 0) + $14_1 | 0) | 0;
        if ($5_1 & (($6_1 | 0) == ($1_1 | 0) & $9_1 - $7_1 >>> 0 < $4_1 >>> 0 | $1_1 >>> 0 > $6_1 >>> 0)) {
         break block18
        }
        HEAP32[$0_1 >> 2] = 0;
        break block19;
       }
       $4_1 = $19_1 - ($12_1 >>> 0 < 4) | 0;
       if (!((($4_1 | 0) == ($8_1 | 0) & $12_1 - 4 >>> 0 >= $7_1 >>> 0 | $4_1 >>> 0 > $8_1 >>> 0) & (!$8_1 & $7_1 >>> 0 >= 2 | ($8_1 | 0) != 0))) {
        HEAP32[$0_1 >> 2] = 0;
        break block19;
       }
       HEAP16[$0_1 + 8 >> 1] = $37_1;
       HEAP32[$0_1 + 4 >> 2] = $39_1;
       break block20;
      }
      $4_1 = $5_1;
      $6_1 = $15_1;
     }
     block21 : {
      if (($6_1 | 0) == ($14_1 | 0) & $4_1 >>> 0 >= $12_1 >>> 0 | $6_1 >>> 0 > $14_1 >>> 0) {
       break block21
      }
      if ($13_1) {
       break block21
      }
      $3_1 = $6_1 + $20_1 | 0;
      $1_1 = $4_1 + $11_1 | 0;
      $3_1 = $1_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
      $5_1 = $1_1 - $12_1 | 0;
      $15_1 = ($3_1 | 0) == ($14_1 | 0) & $1_1 >>> 0 >= $12_1 >>> 0 | $3_1 >>> 0 > $14_1 >>> 0;
      $9_1 = $14_1 - (($4_1 >>> 0 > $12_1 >>> 0) + $6_1 | 0) | 0;
      $1_1 = $3_1 - (($1_1 >>> 0 < $12_1 >>> 0) + $14_1 | 0) | 0;
      if ($15_1 & (($9_1 | 0) == ($1_1 | 0) & $5_1 >>> 0 > $12_1 - $4_1 >>> 0 | $1_1 >>> 0 > $9_1 >>> 0)) {
       break block21
      }
      HEAP32[$0_1 >> 2] = 0;
      break block19;
     }
     $1_1 = __wasm_i64_mul($19_1, $25_1, 20, 0);
     block22 : {
      $3_1 = i64toi32_i32$HIGH_BITS;
      if (($3_1 | 0) == ($6_1 | 0) & $1_1 >>> 0 <= $4_1 >>> 0 | $3_1 >>> 0 < $6_1 >>> 0) {
       $5_1 = __wasm_i64_mul($19_1, $25_1, -40, -1);
       $1_1 = $5_1 + $7_1 | 0;
       $3_1 = i64toi32_i32$HIGH_BITS + $8_1 | 0;
       $3_1 = $1_1 >>> 0 < $5_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
       if (($3_1 | 0) == ($6_1 | 0) & $1_1 >>> 0 >= $4_1 >>> 0 | $3_1 >>> 0 > $6_1 >>> 0) {
        break block22
       }
      }
      HEAP32[$0_1 >> 2] = 0;
      break block19;
     }
     HEAP16[$0_1 + 8 >> 1] = $37_1;
     HEAP32[$0_1 + 4 >> 2] = $26_1 + 2;
    }
    HEAP32[$0_1 >> 2] = $2_1;
   }
   global$0 = $16_1 + 80 | 0;
   return;
  }
  $47($16_1 + 72 | 0, $16_1 + 56 | 0);
  wasm2js_trap();
 }
 
 function $58($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0;
  $6_1 = global$0 - 1328 | 0;
  global$0 = $6_1;
  $3_1 = HEAP32[$1_1 + 4 >> 2];
  $11_1 = $3_1;
  folding_inner0 : {
   block28 : {
    block11 : {
     block10 : {
      block29 : {
       block63 : {
        block60 : {
         block62 : {
          block43 : {
           block3 : {
            block2 : {
             block1 : {
              block : {
               $10_1 = HEAP32[$1_1 >> 2];
               if ($3_1 | $10_1) {
                $3_1 = HEAP32[$1_1 + 12 >> 2];
                $7_1 = $3_1;
                $14_1 = HEAP32[$1_1 + 8 >> 2];
                if (!($3_1 | $14_1)) {
                 break block
                }
                $3_1 = HEAP32[$1_1 + 20 >> 2];
                $12_1 = $3_1;
                $4_1 = HEAP32[$1_1 + 16 >> 2];
                if (!($3_1 | $4_1)) {
                 break block1
                }
                $3_1 = $11_1 + $3_1 | 0;
                $8_1 = $4_1 + $10_1 | 0;
                $3_1 = $8_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                if (($12_1 | 0) == ($3_1 | 0) & $4_1 >>> 0 > $8_1 >>> 0 | $3_1 >>> 0 < $12_1 >>> 0) {
                 break block2
                }
                if (($7_1 | 0) == ($11_1 | 0) & $10_1 >>> 0 < $14_1 >>> 0 | $7_1 >>> 0 > $11_1 >>> 0) {
                 break block3
                }
                $19_1 = HEAP8[$1_1 + 26 | 0];
                $1_1 = HEAP16[$1_1 + 24 >> 1];
                HEAP32[$6_1 + 8 >> 2] = $10_1;
                HEAP32[$6_1 + 12 >> 2] = $11_1;
                HEAP32[$6_1 + 168 >> 2] = $11_1 ? 2 : 1;
                $113($6_1 + 16 | 0, 0, 152);
                HEAP32[$6_1 + 176 >> 2] = $14_1;
                HEAP32[$6_1 + 180 >> 2] = $7_1;
                HEAP32[$6_1 + 336 >> 2] = $7_1 ? 2 : 1;
                $113($6_1 + 184 | 0, 0, 152);
                HEAP32[$6_1 + 344 >> 2] = $4_1;
                HEAP32[$6_1 + 348 >> 2] = $12_1;
                HEAP32[$6_1 + 504 >> 2] = $12_1 ? 2 : 1;
                $113($6_1 + 352 | 0, 0, 152);
                $113($6_1 + 512 | 0, 0, 156);
                HEAP32[$6_1 + 508 >> 2] = 1;
                HEAP32[$6_1 + 668 >> 2] = 1;
                $3_1 = Math_clz32($3_1 - !$8_1 | 0);
                $3_1 = ($3_1 | 0) == 32 ? Math_clz32($8_1 - 1 | 0) + 32 | 0 : $3_1;
                $4_1 = __wasm_i64_mul($1_1 - $3_1 | 0, ($1_1 >> 31) - ($1_1 >>> 0 < $3_1 >>> 0) | 0, 1292913986, 0);
                $3_1 = i64toi32_i32$HIGH_BITS + 19 | 0;
                $3_1 = $4_1 + 1142116480 >>> 0 < 1142116480 ? $3_1 + 1 | 0 : $3_1;
                $17_1 = $3_1 << 16 >> 16;
                block4 : {
                 if (($1_1 | 0) >= 0) {
                  $51($6_1 + 8 | 0, $1_1);
                  $51($6_1 + 176 | 0, $1_1);
                  $51($6_1 + 344 | 0, $1_1);
                  break block4;
                 }
                 $51($6_1 + 508 | 0, 0 - $1_1 << 16 >> 16);
                }
                block5 : {
                 if (($17_1 | 0) < 0) {
                  $1_1 = 0 - $17_1 & 65535;
                  $55($6_1 + 8 | 0, $1_1);
                  $55($6_1 + 176 | 0, $1_1);
                  $55($6_1 + 344 | 0, $1_1);
                  break block5;
                 }
                 $55($6_1 + 508 | 0, $3_1 & 32767);
                }
                $112($6_1 + 1164 | 0, $6_1 + 8 | 0, 164);
                $1_1 = HEAP32[$6_1 + 1324 >> 2];
                $10_1 = HEAP32[$6_1 + 504 >> 2];
                $3_1 = $1_1 >>> 0 > $10_1 >>> 0 ? $1_1 : $10_1;
                if ($3_1 >>> 0 > 40) {
                 break folding_inner0
                }
                block7 : {
                 if (!$3_1) {
                  $3_1 = 0;
                  break block7;
                 }
                 block9 : {
                  block8 : {
                   if (($3_1 | 0) != 1) {
                    $14_1 = $3_1 & 1;
                    $11_1 = $3_1 & 62;
                    $1_1 = $6_1 + 1164 | 0;
                    $8_1 = $6_1 + 344 | 0;
                    while (1) {
                     $7_1 = $5_1 & 1;
                     $5_1 = HEAP32[$8_1 >> 2];
                     $4_1 = $5_1 + HEAP32[$1_1 >> 2] | 0;
                     $12_1 = $7_1 + $4_1 | 0;
                     HEAP32[$1_1 >> 2] = $12_1;
                     $5_1 = $4_1 >>> 0 < $5_1 >>> 0 | $4_1 >>> 0 > $12_1 >>> 0;
                     $7_1 = HEAP32[$8_1 + 4 >> 2];
                     $12_1 = $1_1 + 4 | 0;
                     $4_1 = $7_1 + HEAP32[$12_1 >> 2] | 0;
                     $5_1 = $5_1 + $4_1 | 0;
                     HEAP32[$12_1 >> 2] = $5_1;
                     $5_1 = $4_1 >>> 0 < $7_1 >>> 0 | $4_1 >>> 0 > $5_1 >>> 0;
                     $8_1 = $8_1 + 8 | 0;
                     $1_1 = $1_1 + 8 | 0;
                     $9_1 = $9_1 + 2 | 0;
                     if (($11_1 | 0) != ($9_1 | 0)) {
                      continue
                     }
                     break;
                    };
                    if (!$14_1) {
                     break block8
                    }
                   }
                   $1_1 = $9_1 << 2;
                   $4_1 = $1_1 + ($6_1 + 1164 | 0) | 0;
                   $7_1 = $4_1;
                   $12_1 = HEAP32[$4_1 >> 2];
                   $4_1 = HEAP32[$1_1 + ($6_1 + 344 | 0) >> 2];
                   $1_1 = $12_1 + $4_1 | 0;
                   $5_1 = $1_1 + $5_1 | 0;
                   HEAP32[$7_1 >> 2] = $5_1;
                   if ($1_1 >>> 0 < $4_1 >>> 0) {
                    break block9
                   }
                   if ($1_1 >>> 0 > $5_1 >>> 0) {
                    break block9
                   }
                   break block7;
                  }
                  if (!$5_1) {
                   break block7
                  }
                 }
                 if (($3_1 | 0) == 40) {
                  break block10
                 }
                 HEAP32[($6_1 + 1164 | 0) + ($3_1 << 2) >> 2] = 1;
                 $3_1 = $3_1 + 1 | 0;
                }
                HEAP32[$6_1 + 1324 >> 2] = $3_1;
                $16_1 = HEAP32[$6_1 + 668 >> 2];
                $1_1 = $3_1 >>> 0 < $16_1 >>> 0 ? $16_1 : $3_1;
                if ($1_1 >>> 0 >= 41) {
                 break block11
                }
                $1_1 = $1_1 << 2;
                $5_1 = $6_1 + 1160 | 0;
                block12 : {
                 while (1) {
                  $3_1 = 0;
                  if (!$1_1) {
                   break block12
                  }
                  $4_1 = $1_1 + $5_1 | 0;
                  $1_1 = $1_1 - 4 | 0;
                  $3_1 = HEAP32[$1_1 + ($6_1 + 508 | 0) >> 2];
                  $4_1 = HEAP32[$4_1 >> 2];
                  if (($3_1 | 0) == ($4_1 | 0)) {
                   continue
                  }
                  break;
                 };
                 $3_1 = ($3_1 >>> 0 > $4_1 >>> 0) - ($3_1 >>> 0 < $4_1 >>> 0) | 0;
                }
                block23 : {
                 if (($3_1 | 0) >= ($19_1 | 0)) {
                  block13 : {
                   block16 : {
                    block15 : {
                     block14 : {
                      $5_1 = HEAP32[$6_1 + 168 >> 2];
                      if ($5_1 >>> 0 <= 40) {
                       if (!$5_1) {
                        $5_1 = 0;
                        break block13;
                       }
                       $9_1 = $5_1 << 2;
                       $1_1 = $9_1 - 4 | 0;
                       $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                       $14_1 = $3_1 & 3;
                       if ($1_1 >>> 0 >= 12) {
                        break block14
                       }
                       $7_1 = 0;
                       $1_1 = $6_1 + 8 | 0;
                       break block15;
                      }
                      $49(0, $5_1, 40, 1051684);
                      wasm2js_trap();
                     }
                     $8_1 = $3_1 & 2147483644;
                     $7_1 = 0;
                     $1_1 = $6_1 + 8 | 0;
                     while (1) {
                      $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $4_1 + $7_1 | 0;
                      $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$1_1 >> 2] = $4_1;
                      $4_1 = $1_1 + 4 | 0;
                      $11_1 = $4_1;
                      $12_1 = $3_1;
                      $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $4_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$11_1 >> 2] = $4_1;
                      $4_1 = $1_1 + 8 | 0;
                      $12_1 = $4_1;
                      $11_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $11_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$12_1 >> 2] = $11_1;
                      $3_1 = $1_1 + 12 | 0;
                      $11_1 = $3_1;
                      $12_1 = $4_1;
                      $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $3_1 >>> 0 < $12_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$11_1 >> 2] = $3_1;
                      $7_1 = $4_1;
                      $1_1 = $1_1 + 16 | 0;
                      $8_1 = $8_1 - 4 | 0;
                      if ($8_1) {
                       continue
                      }
                      break;
                     };
                     if (!$14_1) {
                      break block16
                     }
                    }
                    $8_1 = $14_1 << 2;
                    while (1) {
                     $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $4_1 = $4_1 + $7_1 | 0;
                     $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$1_1 >> 2] = $4_1;
                     $1_1 = $1_1 + 4 | 0;
                     $7_1 = $3_1;
                     $8_1 = $8_1 - 4 | 0;
                     if ($8_1) {
                      continue
                     }
                     break;
                    };
                   }
                   if (!$7_1) {
                    break block13
                   }
                   if (($5_1 | 0) == 40) {
                    break block10
                   }
                   HEAP32[$9_1 + ($6_1 + 8 | 0) >> 2] = $7_1;
                   $5_1 = $5_1 + 1 | 0;
                  }
                  HEAP32[$6_1 + 168 >> 2] = $5_1;
                  block17 : {
                   block20 : {
                    block19 : {
                     block18 : {
                      $11_1 = HEAP32[$6_1 + 336 >> 2];
                      if ($11_1 >>> 0 <= 40) {
                       $14_1 = 0;
                       $1_1 = 0;
                       if (!$11_1) {
                        break block17
                       }
                       $18_1 = $11_1 << 2;
                       $1_1 = $18_1 - 4 | 0;
                       $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                       $9_1 = $3_1 & 3;
                       if ($1_1 >>> 0 >= 12) {
                        break block18
                       }
                       $7_1 = 0;
                       $1_1 = $6_1 + 176 | 0;
                       break block19;
                      }
                      $49(0, $11_1, 40, 1051684);
                      wasm2js_trap();
                     }
                     $8_1 = $3_1 & 2147483644;
                     $7_1 = 0;
                     $1_1 = $6_1 + 176 | 0;
                     while (1) {
                      $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $4_1 + $7_1 | 0;
                      $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$1_1 >> 2] = $4_1;
                      $4_1 = $1_1 + 4 | 0;
                      $12_1 = $4_1;
                      $7_1 = $3_1;
                      $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$12_1 >> 2] = $4_1;
                      $4_1 = $1_1 + 8 | 0;
                      $7_1 = $4_1;
                      $12_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $12_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$7_1 >> 2] = $12_1;
                      $3_1 = $1_1 + 12 | 0;
                      $12_1 = $3_1;
                      $7_1 = $4_1;
                      $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $3_1 >>> 0 < $7_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$12_1 >> 2] = $3_1;
                      $7_1 = $4_1;
                      $1_1 = $1_1 + 16 | 0;
                      $8_1 = $8_1 - 4 | 0;
                      if ($8_1) {
                       continue
                      }
                      break;
                     };
                     if (!$9_1) {
                      break block20
                     }
                    }
                    $8_1 = $9_1 << 2;
                    while (1) {
                     $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $4_1 = $4_1 + $7_1 | 0;
                     $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$1_1 >> 2] = $4_1;
                     $1_1 = $1_1 + 4 | 0;
                     $7_1 = $3_1;
                     $8_1 = $8_1 - 4 | 0;
                     if ($8_1) {
                      continue
                     }
                     break;
                    };
                   }
                   $1_1 = $11_1;
                   if (!$7_1) {
                    break block17
                   }
                   if (($1_1 | 0) == 40) {
                    break block10
                   }
                   HEAP32[$18_1 + ($6_1 + 176 | 0) >> 2] = $7_1;
                   $1_1 = $1_1 + 1 | 0;
                  }
                  HEAP32[$6_1 + 336 >> 2] = $1_1;
                  if ($10_1) {
                   $9_1 = $10_1 << 2;
                   $1_1 = $9_1 - 4 | 0;
                   $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                   $14_1 = $3_1 & 3;
                   block22 : {
                    block21 : {
                     if ($1_1 >>> 0 < 12) {
                      $7_1 = 0;
                      $1_1 = $6_1 + 344 | 0;
                      break block21;
                     }
                     $8_1 = $3_1 & 2147483644;
                     $7_1 = 0;
                     $1_1 = $6_1 + 344 | 0;
                     while (1) {
                      $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $4_1 + $7_1 | 0;
                      $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$1_1 >> 2] = $4_1;
                      $4_1 = $1_1 + 4 | 0;
                      $11_1 = $4_1;
                      $12_1 = $3_1;
                      $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $4_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$11_1 >> 2] = $4_1;
                      $4_1 = $1_1 + 8 | 0;
                      $12_1 = $4_1;
                      $11_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $11_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$12_1 >> 2] = $11_1;
                      $3_1 = $1_1 + 12 | 0;
                      $11_1 = $3_1;
                      $12_1 = $4_1;
                      $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $3_1 >>> 0 < $12_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$11_1 >> 2] = $3_1;
                      $7_1 = $4_1;
                      $1_1 = $1_1 + 16 | 0;
                      $8_1 = $8_1 - 4 | 0;
                      if ($8_1) {
                       continue
                      }
                      break;
                     };
                     if (!$14_1) {
                      break block22
                     }
                    }
                    $8_1 = $14_1 << 2;
                    while (1) {
                     $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $4_1 = $4_1 + $7_1 | 0;
                     $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$1_1 >> 2] = $4_1;
                     $1_1 = $1_1 + 4 | 0;
                     $7_1 = $3_1;
                     $8_1 = $8_1 - 4 | 0;
                     if ($8_1) {
                      continue
                     }
                     break;
                    };
                   }
                   if (!$7_1) {
                    $14_1 = $10_1;
                    HEAP32[$6_1 + 504 >> 2] = $10_1;
                    break block23;
                   }
                   if (($10_1 | 0) == 40) {
                    break block10
                   }
                   HEAP32[$9_1 + ($6_1 + 344 | 0) >> 2] = $7_1;
                   $14_1 = $10_1 + 1 | 0;
                  }
                  HEAP32[$6_1 + 504 >> 2] = $14_1;
                  break block23;
                 }
                 $17_1 = $17_1 + 1 | 0;
                 $5_1 = HEAP32[$6_1 + 168 >> 2];
                 $14_1 = $10_1;
                }
                $3_1 = $6_1 + 672 | 0;
                $1_1 = $6_1 + 508 | 0;
                $112($3_1, $1_1, 164);
                $21_1 = $51($3_1, 1);
                $3_1 = $6_1 + 836 | 0;
                $112($3_1, $1_1, 164);
                $22_1 = $51($3_1, 2);
                $3_1 = $6_1 + 1e3 | 0;
                $112($3_1, $1_1, 164);
                block50 : {
                 block49 : {
                  $23_1 = $51($3_1, 3);
                  $18_1 = HEAP32[$23_1 + 160 >> 2];
                  $10_1 = $5_1 >>> 0 > $18_1 >>> 0 ? $5_1 : $18_1;
                  if ($10_1 >>> 0 <= 40) {
                   $29_1 = $6_1 + 504 | 0;
                   $30_1 = $6_1 + 1160 | 0;
                   $31_1 = $6_1 + 668 | 0;
                   $32_1 = $6_1 + 832 | 0;
                   $33_1 = $6_1 + 996 | 0;
                   $24_1 = HEAP32[$21_1 + 160 >> 2];
                   $25_1 = HEAP32[$22_1 + 160 >> 2];
                   $11_1 = 0;
                   while (1) {
                    $4_1 = $11_1;
                    $1_1 = $10_1 << 2;
                    block25 : {
                     block24 : {
                      while (1) {
                       if (!$1_1) {
                        break block24
                       }
                       $3_1 = $1_1 + $33_1 | 0;
                       $1_1 = $1_1 - 4 | 0;
                       $9_1 = HEAP32[$1_1 + ($6_1 + 8 | 0) >> 2];
                       $3_1 = HEAP32[$3_1 >> 2];
                       if (($9_1 | 0) == ($3_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      $11_1 = 0;
                      if ($3_1 >>> 0 > $9_1 >>> 0) {
                       break block25
                      }
                     }
                     block26 : {
                      if (!$10_1) {
                       break block26
                      }
                      $5_1 = 1;
                      $9_1 = 0;
                      block27 : {
                       if (($10_1 | 0) != 1) {
                        $11_1 = $10_1 & 1;
                        $12_1 = $10_1 & 62;
                        $1_1 = $6_1 + 8 | 0;
                        $8_1 = $6_1 + 1e3 | 0;
                        while (1) {
                         $7_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $3_1 = $5_1 + (HEAP32[$8_1 >> 2] ^ -1) | 0;
                         $7_1 = $7_1 + $3_1 | 0;
                         HEAP32[$1_1 >> 2] = $7_1;
                         $5_1 = $3_1 >>> 0 < $5_1 >>> 0 | $3_1 >>> 0 > $7_1 >>> 0;
                         $7_1 = $1_1 + 4 | 0;
                         $13_1 = HEAP32[$7_1 >> 2];
                         $3_1 = $13_1 + (HEAP32[$8_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $3_1 | 0;
                         HEAP32[$7_1 >> 2] = $5_1;
                         $5_1 = $3_1 >>> 0 < $13_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0;
                         $8_1 = $8_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $9_1 = $9_1 + 2 | 0;
                         if (($12_1 | 0) != ($9_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$11_1) {
                         break block27
                        }
                       }
                       $3_1 = $9_1 << 2;
                       $11_1 = $3_1 + ($6_1 + 8 | 0) | 0;
                       $1_1 = HEAP32[$11_1 >> 2];
                       $3_1 = $1_1 + (HEAP32[$3_1 + $23_1 >> 2] ^ -1) | 0;
                       $5_1 = $3_1 + $5_1 | 0;
                       HEAP32[$11_1 >> 2] = $5_1;
                       if ($1_1 >>> 0 > $3_1 >>> 0) {
                        break block26
                       }
                       if ($3_1 >>> 0 > $5_1 >>> 0) {
                        break block26
                       }
                       break block28;
                      }
                      if (!$5_1) {
                       break block28
                      }
                     }
                     HEAP32[$6_1 + 168 >> 2] = $10_1;
                     $5_1 = $10_1;
                     $11_1 = 8;
                    }
                    $10_1 = $5_1 >>> 0 > $25_1 >>> 0 ? $5_1 : $25_1;
                    if ($10_1 >>> 0 >= 41) {
                     break block29
                    }
                    $1_1 = $10_1 << 2;
                    block31 : {
                     block30 : {
                      while (1) {
                       if (!$1_1) {
                        break block30
                       }
                       $3_1 = $1_1 + $32_1 | 0;
                       $1_1 = $1_1 - 4 | 0;
                       $9_1 = HEAP32[$1_1 + ($6_1 + 8 | 0) >> 2];
                       $3_1 = HEAP32[$3_1 >> 2];
                       if (($9_1 | 0) == ($3_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      if ($3_1 >>> 0 <= $9_1 >>> 0) {
                       break block30
                      }
                      $10_1 = $5_1;
                      break block31;
                     }
                     block32 : {
                      if (!$10_1) {
                       break block32
                      }
                      $5_1 = 1;
                      $9_1 = 0;
                      block33 : {
                       if (($10_1 | 0) != 1) {
                        $12_1 = $10_1 & 1;
                        $7_1 = $10_1 & 62;
                        $1_1 = $6_1 + 8 | 0;
                        $8_1 = $6_1 + 836 | 0;
                        while (1) {
                         $15_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $3_1 = $5_1 + (HEAP32[$8_1 >> 2] ^ -1) | 0;
                         $13_1 = $15_1 + $3_1 | 0;
                         HEAP32[$1_1 >> 2] = $13_1;
                         $5_1 = $3_1 >>> 0 < $5_1 >>> 0 | $3_1 >>> 0 > $13_1 >>> 0;
                         $13_1 = $1_1 + 4 | 0;
                         $15_1 = HEAP32[$13_1 >> 2];
                         $3_1 = $15_1 + (HEAP32[$8_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $3_1 | 0;
                         HEAP32[$13_1 >> 2] = $5_1;
                         $5_1 = $3_1 >>> 0 < $15_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0;
                         $8_1 = $8_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $9_1 = $9_1 + 2 | 0;
                         if (($7_1 | 0) != ($9_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$12_1) {
                         break block33
                        }
                       }
                       $3_1 = $9_1 << 2;
                       $9_1 = $3_1 + ($6_1 + 8 | 0) | 0;
                       $1_1 = HEAP32[$9_1 >> 2];
                       $3_1 = $1_1 + (HEAP32[$3_1 + $22_1 >> 2] ^ -1) | 0;
                       $5_1 = $3_1 + $5_1 | 0;
                       HEAP32[$9_1 >> 2] = $5_1;
                       if ($1_1 >>> 0 > $3_1 >>> 0) {
                        break block32
                       }
                       if ($3_1 >>> 0 > $5_1 >>> 0) {
                        break block32
                       }
                       break block28;
                      }
                      if (!$5_1) {
                       break block28
                      }
                     }
                     HEAP32[$6_1 + 168 >> 2] = $10_1;
                     $11_1 = $11_1 | 4;
                    }
                    $3_1 = $10_1 >>> 0 > $24_1 >>> 0 ? $10_1 : $24_1;
                    if ($3_1 >>> 0 >= 41) {
                     break folding_inner0
                    }
                    $1_1 = $3_1 << 2;
                    block36 : {
                     block35 : {
                      while (1) {
                       if (!$1_1) {
                        break block35
                       }
                       $5_1 = $1_1 + $31_1 | 0;
                       $1_1 = $1_1 - 4 | 0;
                       $9_1 = HEAP32[$1_1 + ($6_1 + 8 | 0) >> 2];
                       $5_1 = HEAP32[$5_1 >> 2];
                       if (($9_1 | 0) == ($5_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      if ($5_1 >>> 0 <= $9_1 >>> 0) {
                       break block35
                      }
                      $3_1 = $10_1;
                      break block36;
                     }
                     block37 : {
                      if (!$3_1) {
                       break block37
                      }
                      $5_1 = 1;
                      $9_1 = 0;
                      block38 : {
                       if (($3_1 | 0) != 1) {
                        $12_1 = $3_1 & 1;
                        $7_1 = $3_1 & 62;
                        $1_1 = $6_1 + 8 | 0;
                        $8_1 = $6_1 + 672 | 0;
                        while (1) {
                         $15_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $10_1 = $5_1 + (HEAP32[$8_1 >> 2] ^ -1) | 0;
                         $13_1 = $15_1 + $10_1 | 0;
                         HEAP32[$1_1 >> 2] = $13_1;
                         $5_1 = $10_1 >>> 0 > $13_1 >>> 0 | $5_1 >>> 0 > $10_1 >>> 0;
                         $13_1 = $1_1 + 4 | 0;
                         $15_1 = HEAP32[$13_1 >> 2];
                         $10_1 = $15_1 + (HEAP32[$8_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $10_1 | 0;
                         HEAP32[$13_1 >> 2] = $5_1;
                         $5_1 = $5_1 >>> 0 < $10_1 >>> 0 | $10_1 >>> 0 < $15_1 >>> 0;
                         $8_1 = $8_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $9_1 = $9_1 + 2 | 0;
                         if (($7_1 | 0) != ($9_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$12_1) {
                         break block38
                        }
                       }
                       $10_1 = $9_1 << 2;
                       $9_1 = $10_1 + ($6_1 + 8 | 0) | 0;
                       $1_1 = HEAP32[$9_1 >> 2];
                       $10_1 = $1_1 + (HEAP32[$10_1 + $21_1 >> 2] ^ -1) | 0;
                       $5_1 = $10_1 + $5_1 | 0;
                       HEAP32[$9_1 >> 2] = $5_1;
                       if ($1_1 >>> 0 > $10_1 >>> 0) {
                        break block37
                       }
                       if ($5_1 >>> 0 < $10_1 >>> 0) {
                        break block37
                       }
                       break block28;
                      }
                      if (!$5_1) {
                       break block28
                      }
                     }
                     HEAP32[$6_1 + 168 >> 2] = $3_1;
                     $11_1 = $11_1 + 2 | 0;
                    }
                    $10_1 = $3_1 >>> 0 > $16_1 >>> 0 ? $3_1 : $16_1;
                    if ($10_1 >>> 0 >= 41) {
                     break block29
                    }
                    $1_1 = $10_1 << 2;
                    block40 : {
                     block39 : {
                      while (1) {
                       if (!$1_1) {
                        break block39
                       }
                       $1_1 = $1_1 - 4 | 0;
                       $5_1 = HEAP32[$1_1 + ($6_1 + 8 | 0) >> 2];
                       $9_1 = HEAP32[($6_1 + 508 | 0) + $1_1 >> 2];
                       if (($5_1 | 0) == ($9_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      if ($5_1 >>> 0 >= $9_1 >>> 0) {
                       break block39
                      }
                      $10_1 = $3_1;
                      break block40;
                     }
                     block41 : {
                      if (!$10_1) {
                       break block41
                      }
                      $5_1 = 1;
                      $9_1 = 0;
                      block42 : {
                       if (($10_1 | 0) != 1) {
                        $12_1 = $10_1 & 1;
                        $7_1 = $10_1 & 62;
                        $1_1 = $6_1 + 8 | 0;
                        $8_1 = $6_1 + 508 | 0;
                        while (1) {
                         $15_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $3_1 = $5_1 + (HEAP32[$8_1 >> 2] ^ -1) | 0;
                         $13_1 = $15_1 + $3_1 | 0;
                         HEAP32[$1_1 >> 2] = $13_1;
                         $5_1 = $3_1 >>> 0 < $5_1 >>> 0 | $3_1 >>> 0 > $13_1 >>> 0;
                         $13_1 = $1_1 + 4 | 0;
                         $15_1 = HEAP32[$13_1 >> 2];
                         $3_1 = $15_1 + (HEAP32[$8_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $3_1 | 0;
                         HEAP32[$13_1 >> 2] = $5_1;
                         $5_1 = $3_1 >>> 0 < $15_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0;
                         $8_1 = $8_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $9_1 = $9_1 + 2 | 0;
                         if (($7_1 | 0) != ($9_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$12_1) {
                         break block42
                        }
                       }
                       $3_1 = $9_1 << 2;
                       $9_1 = $3_1 + ($6_1 + 8 | 0) | 0;
                       $1_1 = HEAP32[$9_1 >> 2];
                       $3_1 = $1_1 + (HEAP32[$3_1 + ($6_1 + 508 | 0) >> 2] ^ -1) | 0;
                       $5_1 = $3_1 + $5_1 | 0;
                       HEAP32[$9_1 >> 2] = $5_1;
                       if ($1_1 >>> 0 > $3_1 >>> 0) {
                        break block41
                       }
                       if ($3_1 >>> 0 > $5_1 >>> 0) {
                        break block41
                       }
                       break block28;
                      }
                      if (!$5_1) {
                       break block28
                      }
                     }
                     HEAP32[$6_1 + 168 >> 2] = $10_1;
                     $11_1 = $11_1 + 1 | 0;
                    }
                    if (($4_1 | 0) == 17) {
                     break block43
                    }
                    HEAP8[$2_1 + $4_1 | 0] = $11_1 + 48;
                    $12_1 = HEAP32[$6_1 + 336 >> 2];
                    $1_1 = $10_1 >>> 0 > $12_1 >>> 0 ? $10_1 : $12_1;
                    if ($1_1 >>> 0 >= 41) {
                     break block11
                    }
                    $11_1 = $4_1 + 1 | 0;
                    $1_1 = $1_1 << 2;
                    block44 : {
                     while (1) {
                      $5_1 = 0;
                      if (!$1_1) {
                       break block44
                      }
                      $1_1 = $1_1 - 4 | 0;
                      $3_1 = HEAP32[$1_1 + ($6_1 + 8 | 0) >> 2];
                      $5_1 = HEAP32[($6_1 + 176 | 0) + $1_1 >> 2];
                      if (($3_1 | 0) == ($5_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     $5_1 = ($3_1 >>> 0 > $5_1 >>> 0) - ($3_1 >>> 0 < $5_1 >>> 0) | 0;
                    }
                    $112($6_1 + 1164 | 0, $6_1 + 8 | 0, 164);
                    $1_1 = HEAP32[$6_1 + 1324 >> 2];
                    $3_1 = $1_1 >>> 0 > $14_1 >>> 0 ? $1_1 : $14_1;
                    if ($3_1 >>> 0 > 40) {
                     break folding_inner0
                    }
                    $7_1 = $5_1;
                    block45 : {
                     if (!$3_1) {
                      $3_1 = 0;
                      break block45;
                     }
                     $5_1 = 0;
                     $9_1 = 0;
                     block47 : {
                      block46 : {
                       if (($3_1 | 0) != 1) {
                        $15_1 = $3_1 & 1;
                        $34_1 = $3_1 & 62;
                        $1_1 = $6_1 + 1164 | 0;
                        $8_1 = $6_1 + 344 | 0;
                        while (1) {
                         $20_1 = HEAP32[$8_1 >> 2];
                         $13_1 = $20_1 + HEAP32[$1_1 >> 2] | 0;
                         $26_1 = $13_1 + ($5_1 & 1) | 0;
                         HEAP32[$1_1 >> 2] = $26_1;
                         $27_1 = HEAP32[$8_1 + 4 >> 2];
                         $28_1 = $1_1 + 4 | 0;
                         $5_1 = $27_1 + HEAP32[$28_1 >> 2] | 0;
                         $13_1 = $5_1 + ($13_1 >>> 0 < $20_1 >>> 0 | $13_1 >>> 0 > $26_1 >>> 0) | 0;
                         HEAP32[$28_1 >> 2] = $13_1;
                         $5_1 = $5_1 >>> 0 < $27_1 >>> 0 | $5_1 >>> 0 > $13_1 >>> 0;
                         $8_1 = $8_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $9_1 = $9_1 + 2 | 0;
                         if (($34_1 | 0) != ($9_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$15_1) {
                         break block46
                        }
                       }
                       $1_1 = $9_1 << 2;
                       $9_1 = $1_1 + ($6_1 + 1164 | 0) | 0;
                       $15_1 = $9_1;
                       $20_1 = $5_1;
                       $5_1 = HEAP32[$1_1 + ($6_1 + 344 | 0) >> 2];
                       $1_1 = $5_1 + HEAP32[$9_1 >> 2] | 0;
                       $9_1 = $20_1 + $1_1 | 0;
                       HEAP32[$15_1 >> 2] = $9_1;
                       if ($1_1 >>> 0 < $5_1 >>> 0) {
                        break block47
                       }
                       if ($1_1 >>> 0 > $9_1 >>> 0) {
                        break block47
                       }
                       break block45;
                      }
                      if (!$5_1) {
                       break block45
                      }
                     }
                     if (($3_1 | 0) == 40) {
                      break block10
                     }
                     HEAP32[($6_1 + 1164 | 0) + ($3_1 << 2) >> 2] = 1;
                     $3_1 = $3_1 + 1 | 0;
                    }
                    HEAP32[$6_1 + 1324 >> 2] = $3_1;
                    $1_1 = $3_1 >>> 0 < $16_1 >>> 0 ? $16_1 : $3_1;
                    if ($1_1 >>> 0 >= 41) {
                     break block11
                    }
                    $1_1 = $1_1 << 2;
                    block48 : {
                     while (1) {
                      $3_1 = 0;
                      if (!$1_1) {
                       break block48
                      }
                      $5_1 = $1_1 + $30_1 | 0;
                      $3_1 = $1_1 + $29_1 | 0;
                      $1_1 = $1_1 - 4 | 0;
                      $3_1 = HEAP32[$3_1 >> 2];
                      $5_1 = HEAP32[$5_1 >> 2];
                      if (($3_1 | 0) == ($5_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     $3_1 = ($3_1 >>> 0 > $5_1 >>> 0) - ($3_1 >>> 0 < $5_1 >>> 0) | 0;
                    }
                    if (($7_1 | 0) < ($19_1 | 0)) {
                     break block49
                    }
                    if (($3_1 | 0) < ($19_1 | 0)) {
                     break block50
                    }
                    $9_1 = 0;
                    $5_1 = 0;
                    block51 : {
                     if (!$10_1) {
                      break block51
                     }
                     $13_1 = $10_1 << 2;
                     $1_1 = $13_1 - 4 | 0;
                     $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                     $5_1 = $3_1 & 3;
                     block53 : {
                      block52 : {
                       if ($1_1 >>> 0 < 12) {
                        $7_1 = 0;
                        $1_1 = $6_1 + 8 | 0;
                        break block52;
                       }
                       $8_1 = $3_1 & 2147483644;
                       $7_1 = 0;
                       $1_1 = $6_1 + 8 | 0;
                       while (1) {
                        $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $4_1 + $7_1 | 0;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$1_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 4 | 0;
                        $7_1 = $4_1;
                        $15_1 = $3_1;
                        $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $4_1 >>> 0 < $15_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$7_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 8 | 0;
                        $15_1 = $4_1;
                        $7_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $4_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $7_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                        HEAP32[$15_1 >> 2] = $7_1;
                        $3_1 = $1_1 + 12 | 0;
                        $7_1 = $3_1;
                        $15_1 = $4_1;
                        $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                        $4_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $3_1 >>> 0 < $15_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                        HEAP32[$7_1 >> 2] = $3_1;
                        $7_1 = $4_1;
                        $1_1 = $1_1 + 16 | 0;
                        $8_1 = $8_1 - 4 | 0;
                        if ($8_1) {
                         continue
                        }
                        break;
                       };
                       if (!$5_1) {
                        break block53
                       }
                      }
                      $8_1 = $5_1 << 2;
                      while (1) {
                       $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $3_1 = i64toi32_i32$HIGH_BITS;
                       $4_1 = $4_1 + $7_1 | 0;
                       $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                       HEAP32[$1_1 >> 2] = $4_1;
                       $1_1 = $1_1 + 4 | 0;
                       $7_1 = $3_1;
                       $8_1 = $8_1 - 4 | 0;
                       if ($8_1) {
                        continue
                       }
                       break;
                      };
                     }
                     $5_1 = $10_1;
                     if (!$7_1) {
                      break block51
                     }
                     if (($5_1 | 0) == 40) {
                      break block10
                     }
                     HEAP32[$13_1 + ($6_1 + 8 | 0) >> 2] = $7_1;
                     $5_1 = $5_1 + 1 | 0;
                    }
                    HEAP32[$6_1 + 168 >> 2] = $5_1;
                    block54 : {
                     if (!$12_1) {
                      break block54
                     }
                     $13_1 = $12_1 << 2;
                     $1_1 = $13_1 - 4 | 0;
                     $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                     $10_1 = $3_1 & 3;
                     block56 : {
                      block55 : {
                       if ($1_1 >>> 0 < 12) {
                        $7_1 = 0;
                        $1_1 = $6_1 + 176 | 0;
                        break block55;
                       }
                       $8_1 = $3_1 & 2147483644;
                       $7_1 = 0;
                       $1_1 = $6_1 + 176 | 0;
                       while (1) {
                        $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $4_1 + $7_1 | 0;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$1_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 4 | 0;
                        $9_1 = $4_1;
                        $7_1 = $3_1;
                        $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$9_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 8 | 0;
                        $7_1 = $4_1;
                        $9_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $4_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $9_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                        HEAP32[$7_1 >> 2] = $9_1;
                        $3_1 = $1_1 + 12 | 0;
                        $9_1 = $3_1;
                        $7_1 = $4_1;
                        $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                        $4_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $3_1 >>> 0 < $7_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                        HEAP32[$9_1 >> 2] = $3_1;
                        $7_1 = $4_1;
                        $1_1 = $1_1 + 16 | 0;
                        $8_1 = $8_1 - 4 | 0;
                        if ($8_1) {
                         continue
                        }
                        break;
                       };
                       if (!$10_1) {
                        break block56
                       }
                      }
                      $8_1 = $10_1 << 2;
                      while (1) {
                       $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $3_1 = i64toi32_i32$HIGH_BITS;
                       $4_1 = $4_1 + $7_1 | 0;
                       $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                       HEAP32[$1_1 >> 2] = $4_1;
                       $1_1 = $1_1 + 4 | 0;
                       $7_1 = $3_1;
                       $8_1 = $8_1 - 4 | 0;
                       if ($8_1) {
                        continue
                       }
                       break;
                      };
                     }
                     if (!$7_1) {
                      $9_1 = $12_1;
                      break block54;
                     }
                     if (($12_1 | 0) == 40) {
                      break block10
                     }
                     HEAP32[$13_1 + ($6_1 + 176 | 0) >> 2] = $7_1;
                     $9_1 = $12_1 + 1 | 0;
                    }
                    HEAP32[$6_1 + 336 >> 2] = $9_1;
                    block57 : {
                     if (!$14_1) {
                      $14_1 = 0;
                      break block57;
                     }
                     $12_1 = $14_1 << 2;
                     $1_1 = $12_1 - 4 | 0;
                     $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                     $10_1 = $3_1 & 3;
                     block59 : {
                      block58 : {
                       if ($1_1 >>> 0 < 12) {
                        $7_1 = 0;
                        $1_1 = $6_1 + 344 | 0;
                        break block58;
                       }
                       $8_1 = $3_1 & 2147483644;
                       $7_1 = 0;
                       $1_1 = $6_1 + 344 | 0;
                       while (1) {
                        $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $4_1 + $7_1 | 0;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$1_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 4 | 0;
                        $9_1 = $4_1;
                        $7_1 = $3_1;
                        $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$9_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 8 | 0;
                        $7_1 = $4_1;
                        $9_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $4_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $9_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                        HEAP32[$7_1 >> 2] = $9_1;
                        $3_1 = $1_1 + 12 | 0;
                        $9_1 = $3_1;
                        $7_1 = $4_1;
                        $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                        $4_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $3_1 >>> 0 < $7_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                        HEAP32[$9_1 >> 2] = $3_1;
                        $7_1 = $4_1;
                        $1_1 = $1_1 + 16 | 0;
                        $8_1 = $8_1 - 4 | 0;
                        if ($8_1) {
                         continue
                        }
                        break;
                       };
                       if (!$10_1) {
                        break block59
                       }
                      }
                      $8_1 = $10_1 << 2;
                      while (1) {
                       $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $3_1 = i64toi32_i32$HIGH_BITS;
                       $4_1 = $4_1 + $7_1 | 0;
                       $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                       HEAP32[$1_1 >> 2] = $4_1;
                       $1_1 = $1_1 + 4 | 0;
                       $7_1 = $3_1;
                       $8_1 = $8_1 - 4 | 0;
                       if ($8_1) {
                        continue
                       }
                       break;
                      };
                     }
                     if (!$7_1) {
                      break block57
                     }
                     if (($14_1 | 0) == 40) {
                      break block10
                     }
                     HEAP32[$12_1 + ($6_1 + 344 | 0) >> 2] = $7_1;
                     $14_1 = $14_1 + 1 | 0;
                    }
                    HEAP32[$6_1 + 504 >> 2] = $14_1;
                    $10_1 = $5_1 >>> 0 > $18_1 >>> 0 ? $5_1 : $18_1;
                    if ($10_1 >>> 0 < 41) {
                     continue
                    }
                    break;
                   };
                  }
                  break block29;
                 }
                 if (($3_1 | 0) >= ($19_1 | 0)) {
                  break block60
                 }
                 $51($6_1 + 8 | 0, 1);
                 $1_1 = HEAP32[$6_1 + 168 >> 2];
                 $1_1 = $1_1 >>> 0 > $16_1 >>> 0 ? $1_1 : $16_1;
                 if ($1_1 >>> 0 >= 41) {
                  break block11
                 }
                 $1_1 = $1_1 << 2;
                 $3_1 = $6_1 + 4 | 0;
                 $10_1 = $6_1 + 504 | 0;
                 while (1) {
                  if (!$1_1) {
                   break block50
                  }
                  $5_1 = $1_1 + $10_1 | 0;
                  $14_1 = $1_1 + $3_1 | 0;
                  $1_1 = $1_1 - 4 | 0;
                  $14_1 = HEAP32[$14_1 >> 2];
                  $5_1 = HEAP32[$5_1 >> 2];
                  if (($14_1 | 0) == ($5_1 | 0)) {
                   continue
                  }
                  break;
                 };
                 if ($5_1 >>> 0 > $14_1 >>> 0) {
                  break block60
                 }
                }
                $5_1 = $2_1 + $11_1 | 0;
                $1_1 = $11_1;
                block61 : {
                 while (1) {
                  $3_1 = $1_1;
                  if (!$3_1) {
                   break block61
                  }
                  $1_1 = $3_1 - 1 | 0;
                  $10_1 = $2_1 + $1_1 | 0;
                  if (HEAPU8[$10_1 | 0] == 57) {
                   continue
                  }
                  break;
                 };
                 HEAP8[$10_1 | 0] = HEAPU8[$10_1 | 0] + 1;
                 $1_1 = $11_1 - $3_1 | 0;
                 if (!$1_1) {
                  break block60
                 }
                 $113($2_1 + $3_1 | 0, 48, $1_1);
                 break block60;
                }
                HEAP8[$2_1 | 0] = 49;
                if ($4_1) {
                 $113($2_1 + 1 | 0, 48, $4_1)
                }
                if ($4_1 >>> 0 > 15) {
                 break block62
                }
                HEAP8[$5_1 | 0] = 48;
                $17_1 = $17_1 + 1 | 0;
                $11_1 = $4_1 + 2 | 0;
                break block63;
               }
               $21(1053496, 28, 1054016);
               wasm2js_trap();
              }
              $21(1053604, 29, 1054032);
              wasm2js_trap();
             }
             $21(1053652, 28, 1054048);
             wasm2js_trap();
            }
            $21(1053864, 54, 1054128);
            wasm2js_trap();
           }
           $21(1053792, 55, 1054112);
           wasm2js_trap();
          }
          $12(17, 17, 1054064);
          wasm2js_trap();
         }
         $12($11_1, 17, 1054080);
         wasm2js_trap();
        }
        if ($4_1 >>> 0 <= 16) {
         break block63
        }
        $49(0, $11_1, 17, 1054096);
        wasm2js_trap();
       }
       HEAP16[$0_1 + 8 >> 1] = $17_1;
       HEAP32[$0_1 + 4 >> 2] = $11_1;
       HEAP32[$0_1 >> 2] = $2_1;
       global$0 = $6_1 + 1328 | 0;
       return;
      }
      $49(0, $10_1, 40, 1051684);
      wasm2js_trap();
     }
     $12(40, 40, 1051684);
     wasm2js_trap();
    }
    $49(0, $1_1, 40, 1051684);
    wasm2js_trap();
   }
   $21(1051655, 26, 1051684);
   wasm2js_trap();
  }
  $49(0, $3_1, 40, 1051684);
  wasm2js_trap();
 }
 
 function $59($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  $4_1 = HEAPU16[$0_1 + 12 >> 1];
  block : {
   if (!$4_1) {
    $3_1 = $60(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $1_1);
    break block;
   }
   $8_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$6_1 + 12 >> 2] = $8_1;
   $3_1 = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$6_1 + 8 >> 2] = $3_1;
   $5_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$6_1 + 4 >> 2] = $5_1;
   $2_1 = HEAP32[$1_1 >> 2];
   HEAP32[$6_1 >> 2] = $2_1;
   $9_1 = HEAP32[$0_1 + 12 >> 2];
   block1 : {
    $1_1 = HEAP32[$0_1 + 8 >> 2];
    $7_1 = $1_1;
    if ($7_1 & 16777216) {
     if (FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $2_1, $5_1) | 0) {
      break block1
     }
     $7_1 = $7_1 & -1612709888 | 536870960;
     HEAP32[$0_1 + 8 >> 2] = $7_1;
     HEAP32[$6_1 >> 2] = 1;
     HEAP32[$6_1 + 4 >> 2] = 0;
     $2_1 = $5_1 & 65535;
     $5_1 = 0;
     $2_1 = $4_1 - $2_1 | 0;
     $4_1 = $2_1 >>> 0 <= $4_1 >>> 0 ? $2_1 : 0;
    }
    if ($8_1) {
     while (1) {
      block5 : {
       block6 : {
        block3 : {
         switch (HEAPU16[$3_1 >> 1] - 1 | 0) {
         default:
          $2_1 = HEAP32[$3_1 + 4 >> 2];
          break block5;
         case 0:
          $2_1 = HEAPU16[$3_1 + 2 >> 1];
          if ($2_1) {
           break block6
          }
          $2_1 = 1;
          break block5;
         case 1:
          break block3;
         };
        }
        $2_1 = HEAP32[$3_1 + 8 >> 2];
        break block5;
       }
       $2_1 = (($2_1 + 393206 & $2_1 + 524188 ^ $2_1 + 916504 & $2_1 + 514288) >>> 17 | 0) + 1 | 0;
      }
      $2_1 = $2_1 + $5_1 | 0;
      $5_1 = $2_1 >>> 0 < $5_1 >>> 0 ? -1 : $2_1;
      $3_1 = $3_1 + 12 | 0;
      $8_1 = $8_1 - 1 | 0;
      if ($8_1) {
       continue
      }
      break;
     }
    }
    block7 : {
     if (($4_1 & 65535) >>> 0 <= $5_1 >>> 0) {
      $3_1 = $60(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $6_1);
      break block7;
     }
     $5_1 = $4_1 - $5_1 | 0;
     $3_1 = 0;
     $4_1 = 0;
     block10 : {
      block9 : {
       switch (($7_1 >>> 29 & 3) - 1 | 0) {
       case 0:
       case 2:
        $4_1 = $5_1;
        break block10;
       case 1:
        break block9;
       default:
        break block10;
       };
      }
      $4_1 = ($5_1 & 65534) >>> 1 | 0;
     }
     $8_1 = $7_1 & 2097151;
     $7_1 = HEAP32[$0_1 + 4 >> 2];
     $2_1 = HEAP32[$0_1 >> 2];
     while (1) {
      if (($3_1 & 65535) >>> 0 < ($4_1 & 65535) >>> 0) {
       $3_1 = $3_1 + 1 | 0;
       if (!(FUNCTION_TABLE[HEAP32[$7_1 + 16 >> 2]]($2_1, $8_1) | 0)) {
        continue
       }
       break block1;
      }
      break;
     };
     if ($60($2_1, $7_1, $6_1)) {
      break block1
     }
     $5_1 = $5_1 - $4_1 & 65535;
     $4_1 = 0;
     while (1) {
      if ($5_1 >>> 0 <= ($4_1 & 65535) >>> 0) {
       $3_1 = 0;
       break block7;
      }
      $3_1 = 1;
      $4_1 = $4_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$7_1 + 16 >> 2]]($2_1, $8_1) | 0)) {
       continue
      }
      break;
     };
    }
    HEAP32[$0_1 + 8 >> 2] = $1_1;
    HEAP32[$0_1 + 12 >> 2] = $9_1;
    break block;
   }
   $3_1 = 1;
  }
  global$0 = $6_1 + 16 | 0;
  return $3_1;
 }
 
 function $60($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block1 : {
   block : {
    $3_1 = HEAP32[$2_1 + 4 >> 2];
    if (!$3_1) {
     break block
    }
    if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, HEAP32[$2_1 >> 2], $3_1) | 0)) {
     break block
    }
    $4_1 = 1;
    break block1;
   }
   $3_1 = HEAP32[$2_1 + 12 >> 2];
   if ($3_1) {
    $5_1 = HEAP32[$2_1 + 8 >> 2];
    $9_1 = $5_1 + Math_imul($3_1, 12) | 0;
    while (1) {
     block6 : {
      block2 : {
       switch (HEAPU16[$5_1 >> 1] - 1 | 0) {
       default:
        $2_1 = HEAP32[$5_1 + 4 >> 2];
        block5 : {
         if ($2_1 >>> 0 >= 65) {
          $3_1 = HEAP32[$1_1 + 12 >> 2];
          while (1) {
           $4_1 = 1;
           if (FUNCTION_TABLE[$3_1 | 0]($0_1, 1051729, 64) | 0) {
            break block1
           }
           $2_1 = $2_1 + -64 | 0;
           if ($2_1 >>> 0 > 64) {
            continue
           }
           break;
          };
          break block5;
         }
         if (!$2_1) {
          break block6
         }
         $3_1 = HEAP32[$1_1 + 12 >> 2];
        }
        if (!(FUNCTION_TABLE[$3_1 | 0]($0_1, 1051729, $2_1) | 0)) {
         break block6
        }
        $4_1 = 1;
        break block1;
       case 1:
        if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, HEAP32[$5_1 + 4 >> 2], HEAP32[$5_1 + 8 >> 2]) | 0)) {
         break block6
        }
        $4_1 = 1;
        break block1;
       case 0:
        break block2;
       };
      }
      $2_1 = HEAPU16[$5_1 + 2 >> 1];
      HEAP8[$6_1 + 12 | 0] = 0;
      HEAP32[$6_1 + 8 >> 2] = 0;
      block7 : {
       if (!$2_1) {
        HEAP8[$6_1 + 8 | 0] = 48;
        $3_1 = 1;
        break block7;
       }
       $7_1 = ($2_1 + 393206 & $2_1 + 524188 ^ $2_1 + 916504 & $2_1 + 514288) >>> 17 | 0;
       $4_1 = $7_1 + ($6_1 + 8 | 0) | 0;
       $8_1 = ($2_1 >>> 0) / 10 | 0;
       HEAP8[$4_1 | 0] = $2_1 - Math_imul($8_1, 10) | 48;
       $3_1 = $7_1 + 1 | 0;
       if (!$7_1) {
        break block7
       }
       HEAP8[$4_1 - 1 | 0] = ($8_1 >>> 0) % 10 | 48;
       if (($3_1 | 0) == 2) {
        break block7
       }
       HEAP8[$4_1 - 2 | 0] = (($2_1 >>> 0) / 100 >>> 0) % 10 | 48;
       if (($3_1 | 0) == 3) {
        break block7
       }
       HEAP8[$4_1 - 3 | 0] = (($2_1 >>> 0) / 1e3 >>> 0) % 10 | 48;
       if (($3_1 | 0) == 4) {
        break block7
       }
       HEAP8[$4_1 - 4 | 0] = ($2_1 >>> 0) / 1e4 | 48;
      }
      if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $6_1 + 8 | 0, $3_1) | 0)) {
       break block6
      }
      $4_1 = 1;
      break block1;
     }
     $5_1 = $5_1 + 12 | 0;
     if (($9_1 | 0) != ($5_1 | 0)) {
      continue
     }
     break;
    };
   }
   $4_1 = 0;
  }
  global$0 = $6_1 + 16 | 0;
  return $4_1;
 }
 
 function $61($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $3_1 = global$0 - 128 | 0;
  global$0 = $3_1;
  $8_1 = (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2));
  $6_1 = $8_1 & 8388607;
  $9_1 = $8_1 >>> 23 & 255;
  $4_1 = $9_1 ? $6_1 | 8388608 : $8_1 << 1 & 16777214;
  $10_1 = $4_1 & 1;
  $5_1 = 2;
  block4 : {
   block3 : {
    block2 : {
     block1 : {
      block : {
       $12_1 = !$6_1;
       $13_1 = $6_1 ? 3 : 2;
       $6_1 = $8_1 & 2139095040;
       switch ((($6_1 | 0) == 2139095040 ? $12_1 : $6_1 ? 4 : $13_1) - 1 | 0) {
       case 0:
        break block;
       case 1:
        break block1;
       case 2:
        break block2;
       case 3:
        break block3;
       default:
        break block4;
       };
      }
      $5_1 = 3;
      break block4;
     }
     $5_1 = 4;
     break block4;
    }
    $11_1 = $9_1 - 150 | 0;
    $5_1 = !$10_1;
    $7_1 = 1;
    break block4;
   }
   $5_1 = $4_1 >>> 31 | 0;
   $6_1 = ($4_1 | 0) == 8388608;
   $4_1 = $6_1 ? 33554432 : $4_1 << 1;
   $14_1 = $6_1 ? 0 : $5_1;
   $7_1 = $6_1 ? 2 : 1;
   $5_1 = !$10_1;
   $11_1 = ($6_1 ? -152 : -151) + $9_1 | 0;
  }
  HEAP16[$3_1 + 120 >> 1] = $11_1;
  HEAP32[$3_1 + 112 >> 2] = $7_1;
  HEAP32[$3_1 + 116 >> 2] = 0;
  HEAP32[$3_1 + 104 >> 2] = 1;
  HEAP32[$3_1 + 108 >> 2] = 0;
  HEAP32[$3_1 + 96 >> 2] = $4_1;
  HEAP32[$3_1 + 100 >> 2] = $14_1;
  HEAP8[$3_1 + 122 | 0] = $5_1;
  block9 : {
   block8 : {
    block7 : {
     block6 : {
      block5 : {
       if (($5_1 & 255) >>> 0 <= 1) {
        $4_1 = ($8_1 | 0) < 0;
        $7_1 = $4_1 ? 1051544 : 1;
        $4_1 = $4_1 ? 1051544 : 1051545;
        $5_1 = $8_1 >>> 31 | 0;
        $57($3_1 + 32 | 0, $3_1 + 96 | 0, $3_1 + 15 | 0);
        if (!HEAP32[$3_1 + 32 >> 2]) {
         break block5
        }
        HEAP32[$3_1 + 88 >> 2] = HEAP32[$3_1 + 40 >> 2];
        $8_1 = HEAP32[$3_1 + 36 >> 2];
        HEAP32[$3_1 + 80 >> 2] = HEAP32[$3_1 + 32 >> 2];
        HEAP32[$3_1 + 84 >> 2] = $8_1;
        break block6;
       }
       $4_1 = $5_1 - 2 & 255;
       if (!$4_1) {
        break block7
       }
       $5_1 = 1;
       $7_1 = ($8_1 | 0) < 0;
       $7_1 = $2_1 ? ($7_1 ? 1051544 : 1051545) : $7_1 ? 1051544 : 1;
       $2_1 = $2_1 ? 1 : $8_1 >>> 31 | 0;
       HEAP16[$3_1 + 32 >> 1] = 2;
       if (($4_1 | 0) == 2) {
        break block8
       }
       HEAP32[$3_1 + 40 >> 2] = 3;
       HEAP32[$3_1 + 36 >> 2] = 1051549;
       $4_1 = $3_1 + 32 | 0;
       break block9;
      }
      $58($3_1 + 80 | 0, $3_1 + 96 | 0, $3_1 + 15 | 0);
     }
     $7_1 = $2_1 ? $4_1 : $7_1;
     $2_1 = $2_1 ? 1 : $5_1;
     $54($3_1, HEAP32[$3_1 + 80 >> 2], HEAP32[$3_1 + 84 >> 2], HEAPU16[$3_1 + 88 >> 1], 1, $3_1 + 32 | 0);
     $5_1 = HEAP32[$3_1 + 4 >> 2];
     $4_1 = HEAP32[$3_1 >> 2];
     break block9;
    }
    HEAP32[$3_1 + 40 >> 2] = 3;
    HEAP32[$3_1 + 36 >> 2] = 1051546;
    HEAP16[$3_1 + 32 >> 1] = 2;
    $7_1 = 1;
    $2_1 = 0;
    $5_1 = 1;
    $4_1 = $3_1 + 32 | 0;
    break block9;
   }
   HEAP32[$3_1 + 48 >> 2] = 1;
   HEAP16[$3_1 + 44 >> 1] = 0;
   HEAP32[$3_1 + 40 >> 2] = 2;
   HEAP32[$3_1 + 36 >> 2] = 1051553;
   $5_1 = 2;
   $4_1 = $3_1 + 32 | 0;
  }
  HEAP32[$3_1 + 92 >> 2] = $5_1;
  HEAP32[$3_1 + 88 >> 2] = $4_1;
  HEAP32[$3_1 + 84 >> 2] = $2_1;
  HEAP32[$3_1 + 80 >> 2] = $7_1;
  $0_1 = $59($0_1, $3_1 + 80 | 0);
  global$0 = $3_1 + 128 | 0;
  return $0_1;
 }
 
 function $62($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $3_1 = global$0 - 160 | 0;
  global$0 = $3_1;
  $6_1 = (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2));
  $9_1 = $6_1 & 8388607;
  $10_1 = $6_1 >>> 23 & 255;
  $4_1 = $10_1 ? $9_1 | 8388608 : $6_1 << 1 & 16777214;
  $11_1 = $4_1 & 1;
  $5_1 = 2;
  block4 : {
   block3 : {
    block2 : {
     block1 : {
      block : {
       $12_1 = !$9_1;
       $13_1 = $9_1 ? 3 : 2;
       $9_1 = $6_1 & 2139095040;
       switch ((($9_1 | 0) == 2139095040 ? $12_1 : $9_1 ? 4 : $13_1) - 1 | 0) {
       case 0:
        break block;
       case 1:
        break block1;
       case 2:
        break block2;
       case 3:
        break block3;
       default:
        break block4;
       };
      }
      $5_1 = 3;
      break block4;
     }
     $5_1 = 4;
     break block4;
    }
    $7_1 = $10_1 - 150 | 0;
    $5_1 = !$11_1;
    $8_1 = 1;
    break block4;
   }
   $5_1 = $4_1 >>> 31 | 0;
   $7_1 = ($4_1 | 0) == 8388608;
   $4_1 = $7_1 ? 33554432 : $4_1 << 1;
   $14_1 = $7_1 ? 0 : $5_1;
   $8_1 = $7_1 ? 2 : 1;
   $5_1 = !$11_1;
   $7_1 = $10_1 + ($7_1 ? -152 : -151) | 0;
  }
  HEAP16[$3_1 + 136 >> 1] = $7_1;
  HEAP32[$3_1 + 128 >> 2] = $8_1;
  HEAP32[$3_1 + 132 >> 2] = 0;
  HEAP32[$3_1 + 120 >> 2] = 1;
  HEAP32[$3_1 + 124 >> 2] = 0;
  HEAP32[$3_1 + 112 >> 2] = $4_1;
  HEAP32[$3_1 + 116 >> 2] = $14_1;
  HEAP8[$3_1 + 138 | 0] = $5_1;
  block9 : {
   block12 : {
    block11 : {
     block10 : {
      block8 : {
       block7 : {
        block6 : {
         block5 : {
          if ($5_1 >>> 0 <= 1) {
           $57($3_1 + 96 | 0, $3_1 + 112 | 0, $3_1 + 7 | 0);
           if (!HEAP32[$3_1 + 96 >> 2]) {
            break block5
           }
           HEAP32[$3_1 + 152 >> 2] = HEAP32[$3_1 + 104 >> 2];
           $4_1 = HEAP32[$3_1 + 100 >> 2];
           HEAP32[$3_1 + 144 >> 2] = HEAP32[$3_1 + 96 >> 2];
           HEAP32[$3_1 + 148 >> 2] = $4_1;
           break block6;
          }
          $4_1 = $5_1 - 2 & 255;
          if (!$4_1) {
           break block7
          }
          $5_1 = 1;
          $8_1 = ($6_1 | 0) < 0;
          $8_1 = $2_1 ? ($8_1 ? 1051544 : 1051545) : $8_1 ? 1051544 : 1;
          $7_1 = $2_1 ? 1 : $6_1 >>> 31 | 0;
          HEAP16[$3_1 + 24 >> 1] = 2;
          if (($4_1 | 0) == 2) {
           break block8
          }
          HEAP32[$3_1 + 32 >> 2] = 3;
          HEAP32[$3_1 + 28 >> 2] = 1051549;
          break block9;
         }
         $58($3_1 + 144 | 0, $3_1 + 112 | 0, $3_1 + 7 | 0);
        }
        $4_1 = HEAP32[$3_1 + 148 >> 2];
        if (!$4_1) {
         break block10
        }
        $8_1 = HEAP32[$3_1 + 144 >> 2];
        if (HEAPU8[$8_1 | 0] <= 48) {
         break block11
        }
        $5_1 = ($6_1 | 0) < 0;
        $7_1 = $5_1 ? 1051544 : 1;
        $9_1 = $5_1 ? 1051544 : 1051545;
        $10_1 = $6_1 >>> 31 | 0;
        $6_1 = HEAP16[$3_1 + 152 >> 1];
        HEAP32[$3_1 + 32 >> 2] = 1;
        HEAP32[$3_1 + 28 >> 2] = $8_1;
        HEAP16[$3_1 + 24 >> 1] = 2;
        $5_1 = $4_1 - 1 | 0;
        if (!$5_1) {
         $4_1 = $3_1 + 36 | 0;
         $5_1 = 3;
         break block12;
        }
        $4_1 = $3_1 + 60 | 0;
        HEAP32[$3_1 + 56 >> 2] = $5_1;
        HEAP16[$3_1 + 48 >> 1] = 2;
        HEAP32[$3_1 + 40 >> 2] = 1052038;
        HEAP16[$3_1 + 36 >> 1] = 2;
        HEAP32[$3_1 + 44 >> 2] = 1;
        HEAP32[$3_1 + 52 >> 2] = $8_1 + 1;
        $5_1 = 5;
        break block12;
       }
       HEAP32[$3_1 + 32 >> 2] = 3;
       HEAP32[$3_1 + 28 >> 2] = 1051546;
       HEAP16[$3_1 + 24 >> 1] = 2;
       $8_1 = 1;
       $7_1 = 0;
       $5_1 = 1;
       break block9;
      }
      HEAP32[$3_1 + 32 >> 2] = 3;
      HEAP32[$3_1 + 28 >> 2] = 1051555;
      break block9;
     }
     $21(1052064, 33, 1052164);
     wasm2js_trap();
    }
    $21(1052116, 31, 1052180);
    wasm2js_trap();
   }
   $8_1 = $2_1 ? $9_1 : $7_1;
   $7_1 = $2_1 ? 1 : $10_1;
   HEAP16[$4_1 + 12 >> 1] = 1;
   HEAP16[$4_1 >> 1] = 2;
   $2_1 = ($6_1 | 0) <= 0;
   HEAP32[$4_1 + 8 >> 2] = $2_1 ? 2 : 1;
   HEAP32[$4_1 + 4 >> 2] = $2_1 ? 1052197 : 1052196;
   $6_1 = $6_1 - 1 | 0;
   $2_1 = $6_1 >> 31;
   HEAP16[$4_1 + 14 >> 1] = ($2_1 ^ $6_1) - $2_1;
  }
  HEAP32[$3_1 + 108 >> 2] = $5_1;
  HEAP32[$3_1 + 100 >> 2] = $7_1;
  HEAP32[$3_1 + 96 >> 2] = $8_1;
  HEAP32[$3_1 + 104 >> 2] = $3_1 + 24;
  $0_1 = $59($0_1, $3_1 + 96 | 0);
  global$0 = $3_1 + 160 | 0;
  return $0_1;
 }
 
 function $63($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0;
  $7_1 = global$0 - 1904 | 0;
  global$0 = $7_1;
  $28_1 = (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2));
  $6_1 = $28_1 & 8388607;
  $8_1 = $28_1 >>> 23 & 255;
  $9_1 = $8_1 ? $6_1 | 8388608 : $28_1 << 1 & 16777214;
  $5_1 = $9_1 & 1;
  $11_1 = 2;
  $32_1 = $3_1 & 65535;
  block50 : {
   block44 : {
    block37 : {
     block33 : {
      block28 : {
       block10 : {
        block7 : {
         block6 : {
          block5 : {
           block2 : {
            block4 : {
             block : {
              block3 : {
               block1 : {
                $10_1 = !$6_1;
                $12_1 = $6_1 ? 3 : 2;
                $6_1 = $28_1 & 2139095040;
                switch ((($6_1 | 0) == 2139095040 ? $10_1 : $6_1 ? 4 : $12_1) - 1 | 0) {
                case 0:
                 break block;
                case 1:
                 break block1;
                case 2:
                 break block2;
                case 3:
                 break block3;
                default:
                 break block4;
                };
               }
               $11_1 = 4;
               break block4;
              }
              $4_1 = $9_1 >>> 31 | 0;
              $6_1 = ($9_1 | 0) == 8388608;
              $9_1 = $6_1 ? 33554432 : $9_1 << 1;
              $4_1 = $6_1 ? 0 : $4_1;
              $15_1 = $8_1 + ($6_1 ? -152 : -151) | 0;
              $6_1 = !$5_1;
              break block5;
             }
             $11_1 = 3;
            }
            $4_1 = $11_1 - 2 | 0;
            break block6;
           }
           $15_1 = $8_1 - 150 | 0;
           $6_1 = !$5_1;
          }
          if (($6_1 & 255) >>> 0 <= 1) {
           break block7
          }
          $4_1 = $6_1 - 2 | 0;
         }
         $6_1 = $28_1 >>> 31 | 0;
         block9 : {
          block8 : {
           $4_1 = $4_1 & 255;
           if ($4_1) {
            $5_1 = 1;
            $11_1 = $2_1 ? ($6_1 ? 1051544 : 1051545) : $6_1 ? 1051544 : 1;
            $6_1 = $2_1 ? 1 : $6_1;
            if (($4_1 | 0) != 2) {
             break block8
            }
            HEAP16[$7_1 + 1740 >> 1] = 2;
            if ($3_1 & 65535) {
             break block9
            }
            HEAP32[$7_1 + 1748 >> 2] = 1;
            HEAP32[$7_1 + 1744 >> 2] = 1051552;
            $2_1 = $7_1 + 1740 | 0;
            break block10;
           }
           HEAP32[$7_1 + 1748 >> 2] = 3;
           HEAP32[$7_1 + 1744 >> 2] = 1051546;
           HEAP16[$7_1 + 1740 >> 1] = 2;
           $11_1 = 1;
           $6_1 = 0;
           $5_1 = 1;
           $2_1 = $7_1 + 1740 | 0;
           break block10;
          }
          HEAP32[$7_1 + 1748 >> 2] = 3;
          HEAP32[$7_1 + 1744 >> 2] = 1051549;
          HEAP16[$7_1 + 1740 >> 1] = 2;
          $2_1 = $7_1 + 1740 | 0;
          break block10;
         }
         HEAP32[$7_1 + 1756 >> 2] = $32_1;
         HEAP16[$7_1 + 1752 >> 1] = 0;
         $5_1 = 2;
         HEAP32[$7_1 + 1748 >> 2] = 2;
         HEAP32[$7_1 + 1744 >> 2] = 1051553;
         $2_1 = $7_1 + 1740 | 0;
         break block10;
        }
        block22 : {
         block21 : {
          block20 : {
           block16 : {
            block19 : {
             block17 : {
              block13 : {
               block15 : {
                block14 : {
                 block12 : {
                  block11 : {
                   $5_1 = Math_imul(($15_1 | 0) < 0 ? -12 : 5, $15_1);
                   if ($5_1 >>> 0 < 16064) {
                    if (!($4_1 | $9_1)) {
                     break block11
                    }
                    $6_1 = Math_clz32($4_1);
                    $13_1 = ($6_1 | 0) == 32 ? Math_clz32($9_1) + 32 | 0 : $6_1;
                    $6_1 = $15_1 - $13_1 | 0;
                    $8_1 = (Math_imul($6_1, -80) + 79280 | 0) / 2126 | 0;
                    if ($8_1 >>> 0 > 80) {
                     break block12
                    }
                    $12_1 = $5_1 >>> 4 | 0;
                    $18_1 = $12_1 + 21 | 0;
                    $27_1 = ($3_1 << 16 >> 16 < 0 ? -32768 : 0 - $3_1 | 0) << 16 >> 16;
                    $17_1 = $4_1;
                    $5_1 = $13_1 & 31;
                    $10_1 = $7_1 + 16 | 0;
                    $8_1 = $8_1 << 4;
                    $16_1 = HEAP32[$8_1 + 1052200 >> 2];
                    $24_1 = HEAP32[$8_1 + 1052204 >> 2];
                    if (($13_1 & 63) >>> 0 >= 32) {
                     $4_1 = $9_1 << $5_1;
                     $5_1 = 0;
                    } else {
                     $4_1 = (1 << $5_1) - 1 & $9_1 >>> 32 - $5_1 | $17_1 << $5_1;
                     $5_1 = $9_1 << $5_1;
                    }
                    $111($10_1, $16_1, $24_1, $5_1, $4_1);
                    $11_1 = -64 - ($6_1 + HEAPU16[$8_1 + 1052208 >> 1] | 0) | 0;
                    $4_1 = $11_1 & 31;
                    if (($11_1 & 63) >>> 0 >= 32) {
                     $4_1 = 1 << $4_1;
                     $6_1 = 0;
                    } else {
                     $6_1 = 1 << $4_1;
                     $4_1 = $6_1 - 1 & 1 >>> 32 - $4_1;
                    }
                    $29_1 = $6_1;
                    $13_1 = $4_1;
                    $6_1 = $4_1 - !$29_1 | 0;
                    $22_1 = $6_1;
                    $5_1 = HEAP32[$7_1 + 20 >> 2] >>> 31 | 0;
                    $4_1 = $5_1 + HEAP32[$7_1 + 24 >> 2] | 0;
                    $6_1 = HEAP32[$7_1 + 28 >> 2];
                    $14_1 = $4_1 >>> 0 < $5_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                    $6_1 = $22_1 & $14_1;
                    $10_1 = $6_1;
                    $19_1 = $29_1 - 1 | 0;
                    $20_1 = $4_1 & $19_1;
                    if (!($6_1 | $20_1)) {
                     break block13
                    }
                    $16_1 = HEAPU16[$8_1 + 1052210 >> 1];
                    $6_1 = $11_1 & 31;
                    $23_1 = $11_1 & 63;
                    if ($23_1 >>> 0 >= 32) {
                     $6_1 = $14_1 >>> $6_1 | 0
                    } else {
                     $6_1 = ((1 << $6_1) - 1 & $14_1) << 32 - $6_1 | $4_1 >>> $6_1
                    }
                    if ($6_1 >>> 0 >= 1e4) {
                     if ($6_1 >>> 0 < 1e6) {
                      break block14
                     }
                     if ($6_1 >>> 0 >= 1e8) {
                      $5_1 = $6_1 >>> 0 < 1e9;
                      $8_1 = $5_1 ? 8 : 9;
                      $5_1 = $5_1 ? 1e8 : 1e9;
                      break block15;
                     }
                     $5_1 = $6_1 >>> 0 < 1e7;
                     $8_1 = $5_1 ? 6 : 7;
                     $5_1 = $5_1 ? 1e6 : 1e7;
                     break block15;
                    }
                    if ($6_1 >>> 0 >= 100) {
                     $5_1 = $6_1 >>> 0 < 1e3;
                     $8_1 = $5_1 ? 2 : 3;
                     $5_1 = $5_1 ? 100 : 1e3;
                     break block15;
                    }
                    $8_1 = $6_1 >>> 0 > 9;
                    $5_1 = $8_1 ? 10 : 1;
                    break block15;
                   }
                   $21(1051558, 37, 1051596);
                   wasm2js_trap();
                  }
                  $21(1053496, 28, 1053524);
                  wasm2js_trap();
                 }
                 $12($8_1, 81, 1053540);
                 wasm2js_trap();
                }
                $5_1 = $6_1 >>> 0 < 1e5;
                $8_1 = $5_1 ? 4 : 5;
                $5_1 = $5_1 ? 1e4 : 1e5;
               }
               $24_1 = ($8_1 - $16_1 | 0) + 1 << 16 >> 16;
               if (($24_1 | 0) <= ($27_1 | 0)) {
                break block16
               }
               $14_1 = $11_1 & 65535;
               $4_1 = $24_1 - $27_1 | 0;
               $30_1 = $4_1 >>> 0 < $18_1 >>> 0 ? $4_1 << 16 >> 16 : $18_1;
               $16_1 = $30_1 - 1 | 0;
               $11_1 = 0;
               block18 : {
                while (1) {
                 $4_1 = ($6_1 >>> 0) / ($5_1 >>> 0) | 0;
                 HEAP8[($7_1 + 44 | 0) + $11_1 | 0] = $4_1 + 48;
                 $6_1 = $6_1 - Math_imul($4_1, $5_1) | 0;
                 if (($11_1 | 0) == ($16_1 | 0)) {
                  break block17
                 }
                 if (($8_1 | 0) == ($11_1 | 0)) {
                  break block18
                 }
                 $11_1 = $11_1 + 1 | 0;
                 $4_1 = $5_1 >>> 0 < 10;
                 $5_1 = ($5_1 >>> 0) / 10 | 0;
                 if (!$4_1) {
                  continue
                 }
                 break;
                };
                $53(1053556);
                wasm2js_trap();
               }
               $5_1 = $11_1 + 1 | 0;
               $11_1 = -20 - $12_1 | 0;
               $26_1 = $14_1 - 1 & 63;
               $12_1 = 1;
               $4_1 = 0;
               while (1) {
                $16_1 = $4_1;
                $8_1 = $12_1;
                $6_1 = $26_1 & 31;
                if ($26_1 >>> 0 >= 32) {
                 $4_1 = 0;
                 $6_1 = $16_1 >>> $6_1 | 0;
                } else {
                 $4_1 = $16_1 >>> $6_1 | 0;
                 $6_1 = ((1 << $6_1) - 1 & $16_1) << 32 - $6_1 | $8_1 >>> $6_1;
                }
                if ($6_1 | $4_1) {
                 break block13
                }
                if (($5_1 + $11_1 | 0) == 1) {
                 break block19
                }
                $6_1 = __wasm_i64_mul($20_1, $10_1, 10, 0);
                $10_1 = i64toi32_i32$HIGH_BITS;
                $12_1 = $10_1;
                $4_1 = $6_1;
                $31_1 = $23_1 & 31;
                $14_1 = $7_1 + 44 | 0;
                $20_1 = $14_1 + $5_1 | 0;
                if ($23_1 >>> 0 >= 32) {
                 $4_1 = $10_1 >>> $31_1 | 0
                } else {
                 $4_1 = ((1 << $31_1) - 1 & $12_1) << 32 - $31_1 | $4_1 >>> $31_1
                }
                HEAP8[$20_1 | 0] = $4_1 + 48;
                $12_1 = __wasm_i64_mul($8_1, $16_1, 10, 0);
                $4_1 = i64toi32_i32$HIGH_BITS;
                $20_1 = $6_1 & $19_1;
                $10_1 = $10_1 & $22_1;
                $5_1 = $5_1 + 1 | 0;
                if (($30_1 | 0) != ($5_1 | 0)) {
                 continue
                }
                break;
               };
               $56($7_1 + 1068 | 0, $14_1, $18_1, $30_1, $24_1, $27_1, $20_1, $10_1, $29_1, $13_1, $12_1, $4_1);
               break block20;
              }
              HEAP32[$7_1 + 1068 >> 2] = 0;
              break block21;
             }
             $4_1 = $23_1 & 31;
             $16_1 = $7_1 + 1068 | 0;
             $11_1 = $7_1 + 44 | 0;
             if ($23_1 >>> 0 >= 32) {
              $12_1 = $6_1 << $4_1;
              $4_1 = 0;
             } else {
              $12_1 = (1 << $4_1) - 1 & $6_1 >>> 32 - $4_1;
              $4_1 = $6_1 << $4_1;
             }
             $6_1 = $4_1 + $20_1 | 0;
             $8_1 = $6_1;
             $4_1 = $10_1 + $12_1 | 0;
             $10_1 = $6_1 >>> 0 < $20_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
             $6_1 = $23_1 & 31;
             if ($23_1 >>> 0 >= 32) {
              $4_1 = $5_1 << $6_1;
              $6_1 = 0;
             } else {
              $4_1 = (1 << $6_1) - 1 & $5_1 >>> 32 - $6_1;
              $6_1 = $5_1 << $6_1;
             }
             $56($16_1, $11_1, $18_1, $30_1, $24_1, $27_1, $8_1, $10_1, $6_1, $4_1, $29_1, $13_1);
             break block20;
            }
            $12($5_1, $18_1, 1053572);
            wasm2js_trap();
           }
           $6_1 = $7_1 + 1068 | 0;
           $8_1 = $7_1 + 44 | 0;
           $10_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($4_1, $14_1, 10);
           $16_1 = i64toi32_i32$HIGH_BITS;
           $4_1 = $23_1 & 31;
           if ($23_1 >>> 0 >= 32) {
            $12_1 = $5_1 << $4_1;
            $4_1 = 0;
           } else {
            $12_1 = (1 << $4_1) - 1 & $5_1 >>> 32 - $4_1;
            $4_1 = $5_1 << $4_1;
           }
           $56($6_1, $8_1, $18_1, 0, $24_1, $27_1, $10_1, $16_1, $4_1, $12_1, $29_1, $13_1);
          }
          $10_1 = HEAP32[$7_1 + 1068 >> 2];
          if (!$10_1) {
           break block21
          }
          $20_1 = HEAPU16[$7_1 + 1076 >> 1];
          $14_1 = HEAP32[$7_1 + 1072 >> 2];
          break block22;
         }
         HEAP32[$7_1 + 1240 >> 2] = 1;
         HEAP32[$7_1 + 1080 >> 2] = $9_1;
         HEAP32[$7_1 + 1084 >> 2] = $17_1;
         $113($7_1 + 1088 | 0, 0, 152);
         $113($7_1 + 1252 | 0, 0, 156);
         HEAP32[$7_1 + 1248 >> 2] = 1;
         HEAP32[$7_1 + 1408 >> 2] = 1;
         $4_1 = Math_clz32($17_1 - !$9_1 | 0);
         $4_1 = ($4_1 | 0) == 32 ? Math_clz32($9_1 - 1 | 0) + 32 | 0 : $4_1;
         $6_1 = __wasm_i64_mul($15_1 - $4_1 | 0, ($15_1 >> 31) - ($4_1 >>> 0 > $15_1 >>> 0) | 0, 1292913986, 0);
         $4_1 = i64toi32_i32$HIGH_BITS + 19 | 0;
         $4_1 = $6_1 + 1142116480 >>> 0 < 1142116480 ? $4_1 + 1 | 0 : $4_1;
         $20_1 = $4_1 << 16 >> 16;
         block23 : {
          if (($15_1 | 0) >= 0) {
           $51($7_1 + 1080 | 0, $15_1);
           break block23;
          }
          $51($7_1 + 1248 | 0, 0 - $15_1 & 65535);
         }
         block24 : {
          if (($20_1 | 0) < 0) {
           $55($7_1 + 1080 | 0, 0 - $20_1 & 65535);
           break block24;
          }
          $55($7_1 + 1248 | 0, $4_1 & 32767);
         }
         $112($7_1 + 1740 | 0, $7_1 + 1248 | 0, 164);
         $17_1 = $7_1 + 1732 | 0;
         $10_1 = $18_1;
         while (1) {
          block25 : {
           block27 : {
            block26 : {
             $5_1 = HEAP32[$7_1 + 1900 >> 2];
             if ($5_1 >>> 0 <= 40) {
              if (!$5_1) {
               break block25
              }
              $4_1 = $5_1 << 2;
              $16_1 = $4_1 - 4 | 0;
              if ($16_1) {
               break block26
              }
              $5_1 = $4_1 + ($7_1 + 1740 | 0) | 0;
              $9_1 = 0;
              break block27;
             }
             break block28;
            }
            $11_1 = $4_1 + $17_1 | 0;
            $6_1 = ($16_1 >>> 2 | 0) + 1 & 2147483646;
            $9_1 = 0;
            while (1) {
             $5_1 = $11_1;
             $4_1 = $5_1 + 4 | 0;
             $8_1 = $4_1;
             $13_1 = HEAP32[$4_1 >> 2];
             $4_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($13_1, $9_1, 1e9);
             HEAP32[$8_1 >> 2] = $4_1;
             $8_1 = HEAP32[$5_1 >> 2];
             $4_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($8_1, $13_1 - __wasm_i64_mul($4_1, i64toi32_i32$HIGH_BITS, 1e9, 0) | 0, 1e9);
             HEAP32[$5_1 >> 2] = $4_1;
             $9_1 = $8_1 - __wasm_i64_mul($4_1, i64toi32_i32$HIGH_BITS, 1e9, 0) | 0;
             $11_1 = $5_1 - 8 | 0;
             $6_1 = $6_1 - 2 | 0;
             if ($6_1) {
              continue
             }
             break;
            };
            if ($16_1 & 4) {
             break block25
            }
           }
           $6_1 = $5_1 - 4 | 0;
           $4_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E(HEAP32[$6_1 >> 2], $9_1, 1e9);
           HEAP32[$6_1 >> 2] = $4_1;
          }
          $10_1 = $10_1 - 9 | 0;
          if ($10_1 >>> 0 > 9) {
           continue
          }
          break;
         };
         block69 : {
          block43 : {
           block68 : {
            block55 : {
             $13_1 = HEAP32[($10_1 << 2) + 1054144 >> 2] << 1;
             if ($13_1) {
              block29 : {
               block32 : {
                block31 : {
                 block30 : {
                  $5_1 = HEAP32[$7_1 + 1900 >> 2];
                  if ($5_1 >>> 0 <= 40) {
                   $4_1 = 0;
                   if (!$5_1) {
                    break block29
                   }
                   $4_1 = $5_1 << 2;
                   $9_1 = $4_1 - 4 | 0;
                   if ($9_1) {
                    break block30
                   }
                   $5_1 = $4_1 + ($7_1 + 1740 | 0) | 0;
                   $12_1 = 0;
                   break block31;
                  }
                  break block28;
                 }
                 $11_1 = ($9_1 >>> 2 | 0) + 1 & 2147483646;
                 $6_1 = ($4_1 + $7_1 | 0) + 1732 | 0;
                 $12_1 = 0;
                 while (1) {
                  $5_1 = $6_1;
                  $4_1 = $5_1 + 4 | 0;
                  $6_1 = $4_1;
                  $8_1 = HEAP32[$4_1 >> 2];
                  $4_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($8_1, $12_1, $13_1);
                  HEAP32[$6_1 >> 2] = $4_1;
                  $6_1 = HEAP32[$5_1 >> 2];
                  $4_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($6_1, $8_1 - __wasm_i64_mul($13_1, 0, $4_1, i64toi32_i32$HIGH_BITS) | 0, $13_1);
                  HEAP32[$5_1 >> 2] = $4_1;
                  $12_1 = $6_1 - __wasm_i64_mul($13_1, 0, $4_1, i64toi32_i32$HIGH_BITS) | 0;
                  $6_1 = $5_1 - 8 | 0;
                  $11_1 = $11_1 - 2 | 0;
                  if ($11_1) {
                   continue
                  }
                  break;
                 };
                 if ($9_1 & 4) {
                  break block32
                 }
                }
                $6_1 = $5_1 - 4 | 0;
                $4_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E(HEAP32[$6_1 >> 2], $12_1, $13_1);
                HEAP32[$6_1 >> 2] = $4_1;
               }
               $4_1 = HEAP32[$7_1 + 1900 >> 2];
              }
              $6_1 = HEAP32[$7_1 + 1240 >> 2];
              $8_1 = $4_1 >>> 0 > $6_1 >>> 0 ? $4_1 : $6_1;
              if ($8_1 >>> 0 > 40) {
               break block33
              }
              block34 : {
               if (!$8_1) {
                $8_1 = 0;
                break block34;
               }
               $10_1 = 0;
               $15_1 = 0;
               block36 : {
                block35 : {
                 if (($8_1 | 0) != 1) {
                  $14_1 = $8_1 & 1;
                  $16_1 = $8_1 & 62;
                  $5_1 = $7_1 + 1740 | 0;
                  $11_1 = $7_1 + 1080 | 0;
                  while (1) {
                   $17_1 = HEAP32[$11_1 >> 2];
                   $19_1 = $17_1 + HEAP32[$5_1 >> 2] | 0;
                   $13_1 = $19_1 + ($10_1 & 1) | 0;
                   HEAP32[$5_1 >> 2] = $13_1;
                   $9_1 = HEAP32[$11_1 + 4 >> 2];
                   $4_1 = $5_1 + 4 | 0;
                   $12_1 = $9_1 + HEAP32[$4_1 >> 2] | 0;
                   $13_1 = $12_1 + ($13_1 >>> 0 < $19_1 >>> 0 | $17_1 >>> 0 > $19_1 >>> 0) | 0;
                   HEAP32[$4_1 >> 2] = $13_1;
                   $10_1 = $9_1 >>> 0 > $12_1 >>> 0 | $12_1 >>> 0 > $13_1 >>> 0;
                   $11_1 = $11_1 + 8 | 0;
                   $5_1 = $5_1 + 8 | 0;
                   $15_1 = $15_1 + 2 | 0;
                   if (($16_1 | 0) != ($15_1 | 0)) {
                    continue
                   }
                   break;
                  };
                  if (!$14_1) {
                   break block35
                  }
                 }
                 $5_1 = $15_1 << 2;
                 $4_1 = $5_1 + ($7_1 + 1740 | 0) | 0;
                 $12_1 = $4_1;
                 $5_1 = HEAP32[$5_1 + ($7_1 + 1080 | 0) >> 2];
                 $9_1 = $5_1 + HEAP32[$4_1 >> 2] | 0;
                 $4_1 = $9_1 + $10_1 | 0;
                 HEAP32[$12_1 >> 2] = $4_1;
                 if ($5_1 >>> 0 > $9_1 >>> 0) {
                  break block36
                 }
                 if ($4_1 >>> 0 < $9_1 >>> 0) {
                  break block36
                 }
                 break block34;
                }
                if (!$10_1) {
                 break block34
                }
               }
               if (($8_1 | 0) == 40) {
                break block37
               }
               HEAP32[($7_1 + 1740 | 0) + ($8_1 << 2) >> 2] = 1;
               $8_1 = $8_1 + 1 | 0;
              }
              HEAP32[$7_1 + 1900 >> 2] = $8_1;
              $16_1 = HEAP32[$7_1 + 1408 >> 2];
              $5_1 = $8_1 >>> 0 > $16_1 >>> 0 ? $8_1 : $16_1;
              if ($5_1 >>> 0 >= 41) {
               break block28
              }
              $5_1 = $5_1 << 2;
              $9_1 = $7_1 + 1736 | 0;
              block39 : {
               block38 : {
                while (1) {
                 if (!$5_1) {
                  break block38
                 }
                 $8_1 = HEAP32[$5_1 + $9_1 >> 2];
                 $5_1 = $5_1 - 4 | 0;
                 $4_1 = HEAP32[$5_1 + ($7_1 + 1248 | 0) >> 2];
                 if (($8_1 | 0) == ($4_1 | 0)) {
                  continue
                 }
                 break;
                };
                if ($4_1 >>> 0 <= $8_1 >>> 0) {
                 break block38
                }
                if (!$6_1) {
                 $6_1 = 0;
                 HEAP32[$7_1 + 1240 >> 2] = 0;
                 break block39;
                }
                $13_1 = $6_1 << 2;
                $5_1 = $13_1 - 4 | 0;
                $4_1 = ($5_1 >>> 2 | 0) + 1 | 0;
                $14_1 = $4_1 & 3;
                block41 : {
                 block40 : {
                  if ($5_1 >>> 0 < 12) {
                   $9_1 = 0;
                   $5_1 = $7_1 + 1080 | 0;
                   break block40;
                  }
                  $11_1 = $4_1 & 2147483644;
                  $9_1 = 0;
                  $5_1 = $7_1 + 1080 | 0;
                  while (1) {
                   $8_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 10, 0);
                   $4_1 = i64toi32_i32$HIGH_BITS;
                   $12_1 = $4_1 + 1 | 0;
                   $10_1 = $4_1;
                   $4_1 = $8_1 + $9_1 | 0;
                   $17_1 = $4_1 >>> 0 < $9_1 >>> 0 ? $12_1 : $10_1;
                   HEAP32[$5_1 >> 2] = $4_1;
                   $4_1 = $5_1 + 4 | 0;
                   $9_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $17_1 | 0;
                   $8_1 = i64toi32_i32$HIGH_BITS;
                   HEAP32[$4_1 >> 2] = $9_1;
                   $4_1 = $5_1 + 8 | 0;
                   $8_1 = $9_1 >>> 0 < $17_1 >>> 0 ? $8_1 + 1 | 0 : $8_1;
                   $17_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $8_1 | 0;
                   $9_1 = i64toi32_i32$HIGH_BITS;
                   HEAP32[$4_1 >> 2] = $17_1;
                   $4_1 = $5_1 + 12 | 0;
                   $9_1 = $8_1 >>> 0 > $17_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
                   $8_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $9_1 | 0;
                   HEAP32[$4_1 >> 2] = $8_1;
                   $4_1 = i64toi32_i32$HIGH_BITS;
                   $9_1 = $8_1 >>> 0 < $9_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                   $5_1 = $5_1 + 16 | 0;
                   $11_1 = $11_1 - 4 | 0;
                   if ($11_1) {
                    continue
                   }
                   break;
                  };
                  if (!$14_1) {
                   break block41
                  }
                 }
                 $11_1 = $14_1 << 2;
                 while (1) {
                  $8_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 10, 0);
                  $4_1 = i64toi32_i32$HIGH_BITS;
                  $12_1 = $4_1 + 1 | 0;
                  $10_1 = $4_1;
                  $4_1 = $8_1 + $9_1 | 0;
                  $9_1 = $4_1 >>> 0 < $9_1 >>> 0 ? $12_1 : $10_1;
                  HEAP32[$5_1 >> 2] = $4_1;
                  $5_1 = $5_1 + 4 | 0;
                  $11_1 = $11_1 - 4 | 0;
                  if ($11_1) {
                   continue
                  }
                  break;
                 };
                }
                if ($9_1) {
                 if (($6_1 | 0) == 40) {
                  break block37
                 }
                 HEAP32[$13_1 + ($7_1 + 1080 | 0) >> 2] = $9_1;
                 $6_1 = $6_1 + 1 | 0;
                }
                HEAP32[$7_1 + 1240 >> 2] = $6_1;
                break block39;
               }
               $20_1 = $20_1 + 1 | 0;
              }
              $17_1 = 0;
              $8_1 = 1;
              block42 : {
               $4_1 = $20_1 << 16 >> 16;
               $23_1 = ($4_1 | 0) < ($27_1 | 0);
               if (!$23_1) {
                $14_1 = $4_1 - $27_1 >>> 0 < $18_1 >>> 0 ? $20_1 - $27_1 << 16 >> 16 : $18_1;
                if ($14_1) {
                 break block42
                }
               }
               $14_1 = 0;
               break block43;
              }
              $4_1 = $7_1 + 1412 | 0;
              $5_1 = $7_1 + 1248 | 0;
              $112($4_1, $5_1, 164);
              $33_1 = $51($4_1, 1);
              $4_1 = $7_1 + 1576 | 0;
              $112($4_1, $5_1, 164);
              $34_1 = $51($4_1, 2);
              $4_1 = $7_1 + 1740 | 0;
              $112($4_1, $5_1, 164);
              $29_1 = $7_1 + 1244 | 0;
              $24_1 = $7_1 + 1408 | 0;
              $31_1 = $7_1 + 1572 | 0;
              $30_1 = $7_1 + 1736 | 0;
              $35_1 = $51($4_1, 3);
              $36_1 = HEAP32[$33_1 + 160 >> 2];
              $37_1 = HEAP32[$34_1 + 160 >> 2];
              $38_1 = HEAP32[$35_1 + 160 >> 2];
              $13_1 = 0;
              block45 : {
               block64 : {
                while (1) {
                 $9_1 = $13_1;
                 if ($6_1 >>> 0 >= 41) {
                  break block44
                 }
                 $13_1 = $9_1 + 1 | 0;
                 $8_1 = $6_1 << 2;
                 $5_1 = 0;
                 while (1) {
                  if (($5_1 | 0) == ($8_1 | 0)) {
                   break block45
                  }
                  $4_1 = ($7_1 + 1080 | 0) + $5_1 | 0;
                  $5_1 = $5_1 + 4 | 0;
                  if (!HEAP32[$4_1 >> 2]) {
                   continue
                  }
                  break;
                 };
                 $8_1 = $6_1 >>> 0 > $38_1 >>> 0 ? $6_1 : $38_1;
                 if ($8_1 >>> 0 >= 41) {
                  break block33
                 }
                 $5_1 = $8_1 << 2;
                 block47 : {
                  block46 : {
                   while (1) {
                    if (!$5_1) {
                     break block46
                    }
                    $4_1 = $5_1 + $30_1 | 0;
                    $5_1 = $5_1 - 4 | 0;
                    $12_1 = HEAP32[$5_1 + ($7_1 + 1080 | 0) >> 2];
                    $4_1 = HEAP32[$4_1 >> 2];
                    if (($12_1 | 0) == ($4_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   $5_1 = 0;
                   if ($4_1 >>> 0 > $12_1 >>> 0) {
                    break block47
                   }
                  }
                  $10_1 = 1;
                  $15_1 = 0;
                  block49 : {
                   block48 : {
                    if (($8_1 | 0) != 1) {
                     $26_1 = $8_1 & 1;
                     $22_1 = $8_1 & 62;
                     $5_1 = $7_1 + 1080 | 0;
                     $11_1 = $7_1 + 1740 | 0;
                     while (1) {
                      $19_1 = HEAP32[$5_1 >> 2];
                      $21_1 = $19_1 + (HEAP32[$11_1 >> 2] ^ -1) | 0;
                      $12_1 = $21_1 + ($10_1 & 1) | 0;
                      HEAP32[$5_1 >> 2] = $12_1;
                      $6_1 = $5_1 + 4 | 0;
                      $4_1 = HEAP32[$6_1 >> 2];
                      $10_1 = $4_1 + (HEAP32[$11_1 + 4 >> 2] ^ -1) | 0;
                      $12_1 = $10_1 + ($12_1 >>> 0 < $21_1 >>> 0 | $19_1 >>> 0 > $21_1 >>> 0) | 0;
                      HEAP32[$6_1 >> 2] = $12_1;
                      $10_1 = $4_1 >>> 0 > $10_1 >>> 0 | $10_1 >>> 0 > $12_1 >>> 0;
                      $11_1 = $11_1 + 8 | 0;
                      $5_1 = $5_1 + 8 | 0;
                      $15_1 = $15_1 + 2 | 0;
                      if (($22_1 | 0) != ($15_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     if (!$26_1) {
                      break block48
                     }
                    }
                    $6_1 = $15_1 << 2;
                    $4_1 = $6_1 + ($7_1 + 1080 | 0) | 0;
                    $5_1 = HEAP32[$4_1 >> 2];
                    $12_1 = $4_1;
                    $6_1 = $5_1 + (HEAP32[$6_1 + $35_1 >> 2] ^ -1) | 0;
                    $4_1 = $6_1 + $10_1 | 0;
                    HEAP32[$12_1 >> 2] = $4_1;
                    if ($5_1 >>> 0 > $6_1 >>> 0) {
                     break block49
                    }
                    if ($4_1 >>> 0 < $6_1 >>> 0) {
                     break block49
                    }
                    break block50;
                   }
                   if (!$10_1) {
                    break block50
                   }
                  }
                  HEAP32[$7_1 + 1240 >> 2] = $8_1;
                  $6_1 = $8_1;
                  $5_1 = 8;
                 }
                 $12_1 = $5_1;
                 $8_1 = $6_1 >>> 0 > $37_1 >>> 0 ? $6_1 : $37_1;
                 if ($8_1 >>> 0 >= 41) {
                  break block33
                 }
                 $5_1 = $8_1 << 2;
                 block52 : {
                  block51 : {
                   while (1) {
                    if (!$5_1) {
                     break block51
                    }
                    $4_1 = $5_1 + $31_1 | 0;
                    $5_1 = $5_1 - 4 | 0;
                    $10_1 = HEAP32[$5_1 + ($7_1 + 1080 | 0) >> 2];
                    $4_1 = HEAP32[$4_1 >> 2];
                    if (($10_1 | 0) == ($4_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   if ($4_1 >>> 0 <= $10_1 >>> 0) {
                    break block51
                   }
                   $8_1 = $6_1;
                   break block52;
                  }
                  block53 : {
                   if (!$8_1) {
                    break block53
                   }
                   $10_1 = 1;
                   $15_1 = 0;
                   block54 : {
                    if (($8_1 | 0) != 1) {
                     $26_1 = $8_1 & 1;
                     $22_1 = $8_1 & 62;
                     $5_1 = $7_1 + 1080 | 0;
                     $11_1 = $7_1 + 1576 | 0;
                     while (1) {
                      $19_1 = HEAP32[$5_1 >> 2];
                      $25_1 = $19_1 + (HEAP32[$11_1 >> 2] ^ -1) | 0;
                      $10_1 = $25_1 + ($10_1 & 1) | 0;
                      HEAP32[$5_1 >> 2] = $10_1;
                      $6_1 = $5_1 + 4 | 0;
                      $4_1 = HEAP32[$6_1 >> 2];
                      $21_1 = $4_1 + (HEAP32[$11_1 + 4 >> 2] ^ -1) | 0;
                      $10_1 = $21_1 + ($10_1 >>> 0 < $25_1 >>> 0 | $19_1 >>> 0 > $25_1 >>> 0) | 0;
                      HEAP32[$6_1 >> 2] = $10_1;
                      $10_1 = $10_1 >>> 0 < $21_1 >>> 0 | $4_1 >>> 0 > $21_1 >>> 0;
                      $11_1 = $11_1 + 8 | 0;
                      $5_1 = $5_1 + 8 | 0;
                      $15_1 = $15_1 + 2 | 0;
                      if (($22_1 | 0) != ($15_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     if (!$26_1) {
                      break block54
                     }
                    }
                    $6_1 = $15_1 << 2;
                    $4_1 = $6_1 + ($7_1 + 1080 | 0) | 0;
                    $5_1 = HEAP32[$4_1 >> 2];
                    $11_1 = $4_1;
                    $6_1 = $5_1 + (HEAP32[$6_1 + $34_1 >> 2] ^ -1) | 0;
                    $4_1 = $6_1 + $10_1 | 0;
                    HEAP32[$11_1 >> 2] = $4_1;
                    if ($5_1 >>> 0 > $6_1 >>> 0) {
                     break block53
                    }
                    if ($4_1 >>> 0 < $6_1 >>> 0) {
                     break block53
                    }
                    break block50;
                   }
                   if (!$10_1) {
                    break block50
                   }
                  }
                  HEAP32[$7_1 + 1240 >> 2] = $8_1;
                  $12_1 = $12_1 | 4;
                 }
                 $4_1 = $8_1 >>> 0 > $36_1 >>> 0 ? $8_1 : $36_1;
                 if ($4_1 >>> 0 >= 41) {
                  break block55
                 }
                 $5_1 = $4_1 << 2;
                 block57 : {
                  block56 : {
                   while (1) {
                    if (!$5_1) {
                     break block56
                    }
                    $6_1 = $5_1 + $24_1 | 0;
                    $5_1 = $5_1 - 4 | 0;
                    $10_1 = HEAP32[$5_1 + ($7_1 + 1080 | 0) >> 2];
                    $6_1 = HEAP32[$6_1 >> 2];
                    if (($10_1 | 0) == ($6_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   if ($6_1 >>> 0 <= $10_1 >>> 0) {
                    break block56
                   }
                   $4_1 = $8_1;
                   break block57;
                  }
                  block58 : {
                   if (!$4_1) {
                    break block58
                   }
                   $10_1 = 1;
                   $15_1 = 0;
                   block59 : {
                    if (($4_1 | 0) != 1) {
                     $26_1 = $4_1 & 1;
                     $22_1 = $4_1 & 62;
                     $5_1 = $7_1 + 1080 | 0;
                     $11_1 = $7_1 + 1412 | 0;
                     while (1) {
                      $19_1 = HEAP32[$5_1 >> 2];
                      $25_1 = $19_1 + (HEAP32[$11_1 >> 2] ^ -1) | 0;
                      $10_1 = $25_1 + ($10_1 & 1) | 0;
                      HEAP32[$5_1 >> 2] = $10_1;
                      $8_1 = $5_1 + 4 | 0;
                      $6_1 = HEAP32[$8_1 >> 2];
                      $21_1 = $6_1 + (HEAP32[$11_1 + 4 >> 2] ^ -1) | 0;
                      $10_1 = $21_1 + ($10_1 >>> 0 < $25_1 >>> 0 | $19_1 >>> 0 > $25_1 >>> 0) | 0;
                      HEAP32[$8_1 >> 2] = $10_1;
                      $10_1 = $10_1 >>> 0 < $21_1 >>> 0 | $6_1 >>> 0 > $21_1 >>> 0;
                      $11_1 = $11_1 + 8 | 0;
                      $5_1 = $5_1 + 8 | 0;
                      $15_1 = $15_1 + 2 | 0;
                      if (($22_1 | 0) != ($15_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     if (!$26_1) {
                      break block59
                     }
                    }
                    $5_1 = $15_1 << 2;
                    $6_1 = $5_1 + ($7_1 + 1080 | 0) | 0;
                    $8_1 = HEAP32[$6_1 >> 2];
                    $11_1 = $6_1;
                    $5_1 = $8_1 + (HEAP32[$5_1 + $33_1 >> 2] ^ -1) | 0;
                    $6_1 = $5_1 + $10_1 | 0;
                    HEAP32[$11_1 >> 2] = $6_1;
                    if ($5_1 >>> 0 < $8_1 >>> 0) {
                     break block58
                    }
                    if ($5_1 >>> 0 > $6_1 >>> 0) {
                     break block58
                    }
                    break block50;
                   }
                   if (!$10_1) {
                    break block50
                   }
                  }
                  HEAP32[$7_1 + 1240 >> 2] = $4_1;
                  $12_1 = $12_1 + 2 | 0;
                 }
                 $6_1 = $4_1 >>> 0 > $16_1 >>> 0 ? $4_1 : $16_1;
                 if ($6_1 >>> 0 >= 41) {
                  break block44
                 }
                 $5_1 = $6_1 << 2;
                 block61 : {
                  block60 : {
                   while (1) {
                    if (!$5_1) {
                     break block60
                    }
                    $8_1 = $5_1 + $29_1 | 0;
                    $5_1 = $5_1 - 4 | 0;
                    $10_1 = HEAP32[$5_1 + ($7_1 + 1080 | 0) >> 2];
                    $8_1 = HEAP32[$8_1 >> 2];
                    if (($10_1 | 0) == ($8_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   if ($8_1 >>> 0 <= $10_1 >>> 0) {
                    break block60
                   }
                   $6_1 = $4_1;
                   break block61;
                  }
                  block62 : {
                   if (!$6_1) {
                    break block62
                   }
                   $10_1 = 1;
                   $15_1 = 0;
                   block63 : {
                    if (($6_1 | 0) != 1) {
                     $26_1 = $6_1 & 1;
                     $22_1 = $6_1 & 62;
                     $5_1 = $7_1 + 1080 | 0;
                     $11_1 = $7_1 + 1248 | 0;
                     while (1) {
                      $19_1 = HEAP32[$5_1 >> 2];
                      $25_1 = $19_1 + (HEAP32[$11_1 >> 2] ^ -1) | 0;
                      $10_1 = $25_1 + ($10_1 & 1) | 0;
                      HEAP32[$5_1 >> 2] = $10_1;
                      $8_1 = $5_1 + 4 | 0;
                      $4_1 = HEAP32[$8_1 >> 2];
                      $21_1 = $4_1 + (HEAP32[$11_1 + 4 >> 2] ^ -1) | 0;
                      $10_1 = $21_1 + ($10_1 >>> 0 < $25_1 >>> 0 | $19_1 >>> 0 > $25_1 >>> 0) | 0;
                      HEAP32[$8_1 >> 2] = $10_1;
                      $10_1 = $10_1 >>> 0 < $21_1 >>> 0 | $4_1 >>> 0 > $21_1 >>> 0;
                      $11_1 = $11_1 + 8 | 0;
                      $5_1 = $5_1 + 8 | 0;
                      $15_1 = $15_1 + 2 | 0;
                      if (($22_1 | 0) != ($15_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     if (!$26_1) {
                      break block63
                     }
                    }
                    $5_1 = $15_1 << 2;
                    $4_1 = $5_1 + ($7_1 + 1080 | 0) | 0;
                    $8_1 = HEAP32[$4_1 >> 2];
                    $11_1 = $4_1;
                    $5_1 = $8_1 + (HEAP32[$5_1 + ($7_1 + 1248 | 0) >> 2] ^ -1) | 0;
                    $4_1 = $5_1 + $10_1 | 0;
                    HEAP32[$11_1 >> 2] = $4_1;
                    if ($5_1 >>> 0 < $8_1 >>> 0) {
                     break block62
                    }
                    if ($4_1 >>> 0 < $5_1 >>> 0) {
                     break block62
                    }
                    break block50;
                   }
                   if (!$10_1) {
                    break block50
                   }
                  }
                  HEAP32[$7_1 + 1240 >> 2] = $6_1;
                  $12_1 = $12_1 + 1 | 0;
                 }
                 if (($9_1 | 0) == ($18_1 | 0)) {
                  break block64
                 }
                 HEAP8[$9_1 + ($7_1 + 44 | 0) | 0] = $12_1 + 48;
                 block65 : {
                  if (!$6_1) {
                   $6_1 = 0;
                   break block65;
                  }
                  $12_1 = $6_1 << 2;
                  $5_1 = $12_1 - 4 | 0;
                  $4_1 = ($5_1 >>> 2 | 0) + 1 | 0;
                  $19_1 = $4_1 & 3;
                  block67 : {
                   block66 : {
                    if ($5_1 >>> 0 < 12) {
                     $9_1 = 0;
                     $5_1 = $7_1 + 1080 | 0;
                     break block66;
                    }
                    $11_1 = $4_1 & 2147483644;
                    $9_1 = 0;
                    $5_1 = $7_1 + 1080 | 0;
                    while (1) {
                     $8_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 10, 0);
                     $4_1 = i64toi32_i32$HIGH_BITS;
                     $22_1 = $4_1 + 1 | 0;
                     $10_1 = $4_1;
                     $4_1 = $8_1 + $9_1 | 0;
                     $10_1 = $9_1 >>> 0 > $4_1 >>> 0 ? $22_1 : $10_1;
                     HEAP32[$5_1 >> 2] = $4_1;
                     $4_1 = $5_1 + 4 | 0;
                     $9_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $10_1 | 0;
                     $8_1 = i64toi32_i32$HIGH_BITS;
                     HEAP32[$4_1 >> 2] = $9_1;
                     $4_1 = $5_1 + 8 | 0;
                     $8_1 = $9_1 >>> 0 < $10_1 >>> 0 ? $8_1 + 1 | 0 : $8_1;
                     $10_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $8_1 | 0;
                     $9_1 = i64toi32_i32$HIGH_BITS;
                     HEAP32[$4_1 >> 2] = $10_1;
                     $4_1 = $5_1 + 12 | 0;
                     $9_1 = $8_1 >>> 0 > $10_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
                     $8_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $9_1 | 0;
                     HEAP32[$4_1 >> 2] = $8_1;
                     $4_1 = i64toi32_i32$HIGH_BITS;
                     $9_1 = $8_1 >>> 0 < $9_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                     $5_1 = $5_1 + 16 | 0;
                     $11_1 = $11_1 - 4 | 0;
                     if ($11_1) {
                      continue
                     }
                     break;
                    };
                    if (!$19_1) {
                     break block67
                    }
                   }
                   $11_1 = $19_1 << 2;
                   while (1) {
                    $8_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 10, 0);
                    $4_1 = i64toi32_i32$HIGH_BITS;
                    $22_1 = $4_1 + 1 | 0;
                    $10_1 = $4_1;
                    $4_1 = $8_1 + $9_1 | 0;
                    $9_1 = $9_1 >>> 0 > $4_1 >>> 0 ? $22_1 : $10_1;
                    HEAP32[$5_1 >> 2] = $4_1;
                    $5_1 = $5_1 + 4 | 0;
                    $11_1 = $11_1 - 4 | 0;
                    if ($11_1) {
                     continue
                    }
                    break;
                   };
                  }
                  if (!$9_1) {
                   break block65
                  }
                  if (($6_1 | 0) == 40) {
                   break block37
                  }
                  HEAP32[$12_1 + ($7_1 + 1080 | 0) >> 2] = $9_1;
                  $6_1 = $6_1 + 1 | 0;
                 }
                 HEAP32[$7_1 + 1240 >> 2] = $6_1;
                 if (($13_1 | 0) != ($14_1 | 0)) {
                  continue
                 }
                 break;
                };
                $8_1 = 0;
                break block43;
               }
               $12($18_1, $18_1, 1053984);
               wasm2js_trap();
              }
              if ($14_1 >>> 0 > $18_1 >>> 0) {
               break block68
              }
              if (($9_1 | 0) == ($14_1 | 0)) {
               break block69
              }
              $4_1 = $14_1 - $9_1 | 0;
              if (!$4_1) {
               break block69
              }
              $113($9_1 + ($7_1 + 44 | 0) | 0, 48, $4_1);
              break block69;
             }
             $21(1051628, 27, 1051684);
             wasm2js_trap();
            }
            $49(0, $4_1, 40, 1051684);
            wasm2js_trap();
           }
           $49($9_1, $14_1, $18_1, 1054e3);
           wasm2js_trap();
          }
          block70 : {
           if (!$16_1) {
            break block70
           }
           $17_1 = $16_1 << 2;
           $5_1 = $17_1 - 4 | 0;
           $4_1 = ($5_1 >>> 2 | 0) + 1 | 0;
           $10_1 = $4_1 & 3;
           block72 : {
            block71 : {
             if ($5_1 >>> 0 < 12) {
              $9_1 = 0;
              $5_1 = $7_1 + 1248 | 0;
              break block71;
             }
             $11_1 = $4_1 & 2147483644;
             $9_1 = 0;
             $5_1 = $7_1 + 1248 | 0;
             while (1) {
              $13_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 5, 0);
              $4_1 = i64toi32_i32$HIGH_BITS;
              $24_1 = $4_1 + 1 | 0;
              $12_1 = $4_1;
              $4_1 = $9_1 + $13_1 | 0;
              $12_1 = $9_1 >>> 0 > $4_1 >>> 0 ? $24_1 : $12_1;
              HEAP32[$5_1 >> 2] = $4_1;
              $4_1 = $5_1 + 4 | 0;
              $13_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 5, 0) + $12_1 | 0;
              $9_1 = i64toi32_i32$HIGH_BITS;
              HEAP32[$4_1 >> 2] = $13_1;
              $4_1 = $5_1 + 8 | 0;
              $9_1 = $12_1 >>> 0 > $13_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
              $12_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 5, 0) + $9_1 | 0;
              $13_1 = i64toi32_i32$HIGH_BITS;
              HEAP32[$4_1 >> 2] = $12_1;
              $4_1 = $5_1 + 12 | 0;
              $13_1 = $9_1 >>> 0 > $12_1 >>> 0 ? $13_1 + 1 | 0 : $13_1;
              $9_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 5, 0) + $13_1 | 0;
              HEAP32[$4_1 >> 2] = $9_1;
              $4_1 = i64toi32_i32$HIGH_BITS;
              $9_1 = $9_1 >>> 0 < $13_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
              $5_1 = $5_1 + 16 | 0;
              $11_1 = $11_1 - 4 | 0;
              if ($11_1) {
               continue
              }
              break;
             };
             if (!$10_1) {
              break block72
             }
            }
            $11_1 = $10_1 << 2;
            while (1) {
             $13_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 5, 0);
             $4_1 = i64toi32_i32$HIGH_BITS;
             $12_1 = $4_1 + 1 | 0;
             $10_1 = $4_1;
             $4_1 = $9_1 + $13_1 | 0;
             $9_1 = $9_1 >>> 0 > $4_1 >>> 0 ? $12_1 : $10_1;
             HEAP32[$5_1 >> 2] = $4_1;
             $5_1 = $5_1 + 4 | 0;
             $11_1 = $11_1 - 4 | 0;
             if ($11_1) {
              continue
             }
             break;
            };
           }
           if (!$9_1) {
            $17_1 = $16_1;
            break block70;
           }
           if (($16_1 | 0) == 40) {
            break block37
           }
           HEAP32[$17_1 + ($7_1 + 1248 | 0) >> 2] = $9_1;
           $17_1 = $16_1 + 1 | 0;
          }
          HEAP32[$7_1 + 1408 >> 2] = $17_1;
          $5_1 = $6_1 >>> 0 > $17_1 >>> 0 ? $6_1 : $17_1;
          if ($5_1 >>> 0 >= 41) {
           break block28
          }
          $5_1 = $5_1 << 2;
          $13_1 = $7_1 + 1076 | 0;
          $9_1 = $7_1 + 1244 | 0;
          block75 : {
           block77 : {
            block76 : {
             block74 : {
              block73 : {
               while (1) {
                if (!$5_1) {
                 break block73
                }
                $6_1 = $5_1 + $9_1 | 0;
                $4_1 = $5_1 + $13_1 | 0;
                $5_1 = $5_1 - 4 | 0;
                $17_1 = HEAP32[$4_1 >> 2];
                $4_1 = HEAP32[$6_1 >> 2];
                if (($17_1 | 0) == ($4_1 | 0)) {
                 continue
                }
                break;
               };
               switch (($4_1 >>> 0 < $17_1 >>> 0) - ($4_1 >>> 0 > $17_1 >>> 0) & 255) {
               case 0:
                break block73;
               case 1:
                break block74;
               default:
                break block75;
               };
              }
              if ($8_1) {
               $14_1 = 0;
               break block69;
              }
              $4_1 = $14_1 - 1 | 0;
              if ($4_1 >>> 0 >= $18_1 >>> 0) {
               break block76
              }
              if (!(HEAP8[$4_1 + ($7_1 + 44 | 0) | 0] & 1)) {
               break block75
              }
             }
             if ($14_1 >>> 0 > $18_1 >>> 0) {
              break block77
             }
             $6_1 = ($7_1 + 44 | 0) + $14_1 | 0;
             $5_1 = $14_1;
             block78 : {
              while (1) {
               $4_1 = $5_1;
               if (!$4_1) {
                break block78
               }
               $5_1 = $4_1 - 1 | 0;
               $9_1 = $7_1 + 44 | 0;
               if (HEAPU8[$5_1 + $9_1 | 0] == 57) {
                continue
               }
               break;
              };
              $6_1 = $5_1 + $9_1 | 0;
              HEAP8[$6_1 | 0] = HEAPU8[$6_1 | 0] + 1;
              $6_1 = $14_1 - $4_1 | 0;
              if (!$6_1) {
               break block75
              }
              $113($4_1 + $9_1 | 0, 48, $6_1);
              break block75;
             }
             $5_1 = 49;
             block79 : {
              if ($8_1) {
               break block79
              }
              HEAP8[$7_1 + 44 | 0] = 49;
              $5_1 = 48;
              $4_1 = $14_1 - 1 | 0;
              if (!$4_1) {
               break block79
              }
              $113($7_1 + 45 | 0, 48, $4_1);
             }
             $20_1 = $20_1 + 1 | 0;
             if ($23_1) {
              break block75
             }
             if ($14_1 >>> 0 >= $18_1 >>> 0) {
              break block75
             }
             HEAP8[$6_1 | 0] = $5_1;
             $14_1 = $14_1 + 1 | 0;
             break block75;
            }
            $12($4_1, $18_1, 1053936);
            wasm2js_trap();
           }
           $49(0, $14_1, $18_1, 1053952);
           wasm2js_trap();
          }
          if ($14_1 >>> 0 <= $18_1 >>> 0) {
           break block69
          }
          $49(0, $14_1, $18_1, 1053968);
          wasm2js_trap();
         }
         $10_1 = $7_1 + 44 | 0;
        }
        $4_1 = ($28_1 | 0) < 0;
        $11_1 = $2_1 ? ($4_1 ? 1051544 : 1051545) : $4_1 ? 1051544 : 1;
        $6_1 = $2_1 ? 1 : $28_1 >>> 31 | 0;
        if ($20_1 << 16 >> 16 > ($27_1 | 0)) {
         $54($7_1 + 8 | 0, $10_1, $14_1, $20_1, $32_1, $7_1 + 1740 | 0);
         $5_1 = HEAP32[$7_1 + 12 >> 2];
         $2_1 = HEAP32[$7_1 + 8 >> 2];
         break block10;
        }
        $5_1 = 2;
        HEAP16[$7_1 + 1740 >> 1] = 2;
        if (!($3_1 & 65535)) {
         $5_1 = 1;
         HEAP32[$7_1 + 1748 >> 2] = 1;
         HEAP32[$7_1 + 1744 >> 2] = 1051552;
         $2_1 = $7_1 + 1740 | 0;
         break block10;
        }
        HEAP32[$7_1 + 1756 >> 2] = $32_1;
        HEAP16[$7_1 + 1752 >> 1] = 0;
        HEAP32[$7_1 + 1748 >> 2] = 2;
        HEAP32[$7_1 + 1744 >> 2] = 1051553;
        $2_1 = $7_1 + 1740 | 0;
       }
       HEAP32[$7_1 + 1588 >> 2] = $5_1;
       HEAP32[$7_1 + 1584 >> 2] = $2_1;
       HEAP32[$7_1 + 1580 >> 2] = $6_1;
       HEAP32[$7_1 + 1576 >> 2] = $11_1;
       $0_1 = $59($0_1, $7_1 + 1576 | 0);
       global$0 = $7_1 + 1904 | 0;
       return $0_1;
      }
      $49(0, $5_1, 40, 1051684);
      wasm2js_trap();
     }
     $49(0, $8_1, 40, 1051684);
     wasm2js_trap();
    }
    $12(40, 40, 1051684);
    wasm2js_trap();
   }
   $49(0, $6_1, 40, 1051684);
   wasm2js_trap();
  }
  $21(1051655, 26, 1051684);
  wasm2js_trap();
 }
 
 function $64() {
  $25(1054406, 57, 1054436);
  wasm2js_trap();
 }
 
 function $65($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0;
  block6 : {
   block7 : {
    block : {
     $26_1 = HEAP32[$0_1 + 12 >> 2];
     $3_1 = $26_1 + 1 | 0;
     if (!$3_1) {
      break block
     }
     $13_1 = HEAP32[$0_1 + 4 >> 2];
     $9_1 = $13_1 + 1 | 0;
     $4_1 = $9_1 >>> 3 | 0;
     $27_1 = Math_imul($4_1, 7);
     block2 : {
      block1 : {
       $2_1 = $13_1 >>> 0 < 8 ? $13_1 : $27_1;
       if ($3_1 >>> 0 > $2_1 >>> 1 >>> 0) {
        $2_1 = $2_1 + 1 | 0;
        $2_1 = $2_1 >>> 0 < $3_1 >>> 0 ? $3_1 : $2_1;
        if ($2_1 >>> 0 < 15) {
         break block1
        }
        if ($2_1 >>> 0 > 536870911) {
         break block
        }
        $2_1 = (($2_1 << 3 >>> 0) / 7 | 0) - 1 | 0;
        if ($2_1 >>> 0 > 268435455) {
         break block
        }
        $2_1 = 1 << 32 - Math_clz32($2_1);
        break block2;
       }
       $32_1 = $0_1;
       if ($9_1) {
        $10_1 = HEAP32[$0_1 >> 2];
        $0_1 = $4_1 + (($9_1 & 7) != 0) | 0;
        block3 : {
         if (($0_1 | 0) != 1) {
          $5_1 = $0_1 & 1;
          $7_1 = $0_1 & 1073741822;
          while (1) {
           $8_1 = $10_1 + $24_1 | 0;
           $0_1 = HEAP32[$8_1 >> 2];
           $2_1 = HEAP32[$8_1 + 4 >> 2];
           $3_1 = $2_1;
           $6_1 = $2_1 ^ -1;
           $2_1 = $6_1 >>> 7 | 0;
           $6_1 = (($6_1 & 127) << 25 | ($0_1 ^ -1) >>> 7) & 16843009;
           $0_1 = $0_1 | 2139062143;
           $4_1 = $6_1 + $0_1 | 0;
           $2_1 = ($2_1 & 16843009) + ($3_1 | 2139062143) | 0;
           HEAP32[$8_1 >> 2] = $4_1;
           HEAP32[$8_1 + 4 >> 2] = $0_1 >>> 0 > $4_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $2_1 = $8_1 + 8 | 0;
           $8_1 = $2_1;
           $0_1 = HEAP32[$2_1 >> 2];
           $2_1 = HEAP32[$2_1 + 4 >> 2];
           $3_1 = $2_1;
           $6_1 = $2_1 ^ -1;
           $2_1 = $6_1 >>> 7 | 0;
           $6_1 = (($6_1 & 127) << 25 | ($0_1 ^ -1) >>> 7) & 16843009;
           $0_1 = $0_1 | 2139062143;
           $4_1 = $6_1 + $0_1 | 0;
           $2_1 = ($2_1 & 16843009) + ($3_1 | 2139062143) | 0;
           HEAP32[$8_1 >> 2] = $4_1;
           HEAP32[$8_1 + 4 >> 2] = $0_1 >>> 0 > $4_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $24_1 = $24_1 + 16 | 0;
           $7_1 = $7_1 - 2 | 0;
           if ($7_1) {
            continue
           }
           break;
          };
          if (!$5_1) {
           break block3
          }
         }
         $2_1 = $10_1 + $24_1 | 0;
         $6_1 = $2_1;
         $0_1 = HEAP32[$2_1 >> 2];
         $2_1 = HEAP32[$2_1 + 4 >> 2];
         $3_1 = $2_1;
         $5_1 = $2_1 ^ -1;
         $2_1 = $5_1 >>> 7 | 0;
         $8_1 = (($5_1 & 127) << 25 | ($0_1 ^ -1) >>> 7) & 16843009;
         $0_1 = $0_1 | 2139062143;
         $4_1 = $8_1 + $0_1 | 0;
         $2_1 = ($2_1 & 16843009) + ($3_1 | 2139062143) | 0;
         HEAP32[$6_1 >> 2] = $4_1;
         HEAP32[$6_1 + 4 >> 2] = $0_1 >>> 0 > $4_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
        }
        block4 : {
         if ($9_1 >>> 0 >= 8) {
          $2_1 = HEAPU8[$10_1 + 4 | 0] | HEAPU8[$10_1 + 5 | 0] << 8 | (HEAPU8[$10_1 + 6 | 0] << 16 | HEAPU8[$10_1 + 7 | 0] << 24);
          $4_1 = $9_1 + $10_1 | 0;
          $0_1 = HEAPU8[$10_1 | 0] | HEAPU8[$10_1 + 1 | 0] << 8 | (HEAPU8[$10_1 + 2 | 0] << 16 | HEAPU8[$10_1 + 3 | 0] << 24);
          HEAP8[$4_1 | 0] = $0_1;
          HEAP8[$4_1 + 1 | 0] = $0_1 >>> 8;
          HEAP8[$4_1 + 2 | 0] = $0_1 >>> 16;
          HEAP8[$4_1 + 3 | 0] = $0_1 >>> 24;
          HEAP8[$4_1 + 4 | 0] = $2_1;
          HEAP8[$4_1 + 5 | 0] = $2_1 >>> 8;
          HEAP8[$4_1 + 6 | 0] = $2_1 >>> 16;
          HEAP8[$4_1 + 7 | 0] = $2_1 >>> 24;
          break block4;
         }
         $112($10_1 + 8 | 0, $10_1, $9_1);
        }
        $3_1 = HEAP32[$1_1 + 12 >> 2];
        $8_1 = $3_1;
        $2_1 = HEAP32[$1_1 + 4 >> 2];
        $6_1 = $2_1;
        $3_1 = $3_1 ^ 1685025377;
        $2_1 = $3_1 + ($2_1 ^ 1936682341) | 0;
        $4_1 = HEAP32[$1_1 + 8 >> 2];
        $5_1 = $4_1 ^ 1852075885;
        $1_1 = HEAP32[$1_1 >> 2];
        $0_1 = $1_1 ^ 1886610805;
        $9_1 = $5_1 + $0_1 | 0;
        $2_1 = $0_1 >>> 0 > $9_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
        $25_1 = __wasm_rotl_i64($9_1, $2_1, 32);
        $33_1 = i64toi32_i32$HIGH_BITS;
        $3_1 = __wasm_rotl_i64($5_1, $3_1, 13);
        $0_1 = $2_1 ^ i64toi32_i32$HIGH_BITS;
        $34_1 = $0_1;
        $28_1 = $3_1 ^ $9_1;
        $20_1 = __wasm_rotl_i64($28_1, $0_1, 17);
        $22_1 = i64toi32_i32$HIGH_BITS;
        $15_1 = $4_1 ^ 2037671283;
        $16_1 = $8_1 ^ 1885693026;
        $30_1 = $1_1 ^ 1852142177;
        $17_1 = $6_1 ^ 1819895653;
        $1_1 = 0;
        while (1) {
         $23_1 = $1_1;
         $29_1 = $1_1 + $10_1 | 0;
         block5 : {
          if (HEAPU8[$29_1 | 0] != 128) {
           break block5
          }
          $19_1 = ($10_1 - ($1_1 << 3) | 0) - 8 | 0;
          $4_1 = $10_1 + (($1_1 ^ -1) << 3) | 0;
          while (1) {
           $3_1 = HEAP32[$19_1 >> 2];
           $1_1 = $15_1 ^ $3_1;
           $5_1 = __wasm_rotl_i64($1_1, $16_1, 16);
           $2_1 = $16_1 + $17_1 | 0;
           $1_1 = $1_1 + $30_1 | 0;
           $0_1 = $1_1 >>> 0 < $30_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $14_1 = $0_1 ^ i64toi32_i32$HIGH_BITS;
           $2_1 = $33_1 + $14_1 | 0;
           $11_1 = $1_1 ^ $5_1;
           $8_1 = $25_1 + $11_1 | 0;
           $2_1 = $8_1 >>> 0 < $25_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $3_1 = $3_1 ^ $8_1;
           $6_1 = $2_1;
           $9_1 = $2_1 ^ 67108864;
           $2_1 = $0_1 + $34_1 | 0;
           $5_1 = $1_1 + $28_1 | 0;
           $2_1 = $5_1 >>> 0 < $1_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $0_1 = $3_1;
           $3_1 = $5_1 ^ $20_1;
           $7_1 = $0_1 + $3_1 | 0;
           $1_1 = $2_1;
           $0_1 = $22_1 ^ $2_1;
           $2_1 = $0_1 + $9_1 | 0;
           $2_1 = $3_1 >>> 0 > $7_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $3_1 = __wasm_rotl_i64($3_1, $0_1, 13) ^ $7_1;
           $9_1 = $2_1;
           $0_1 = $2_1 ^ i64toi32_i32$HIGH_BITS;
           $2_1 = __wasm_rotl_i64($11_1, $14_1, 21);
           $18_1 = $6_1 ^ i64toi32_i32$HIGH_BITS;
           $12_1 = $2_1 ^ $8_1;
           $1_1 = __wasm_rotl_i64($5_1, $1_1, 32) ^ 255;
           $5_1 = $12_1 + $1_1 | 0;
           $2_1 = i64toi32_i32$HIGH_BITS + $18_1 | 0;
           $1_1 = $1_1 >>> 0 > $5_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $2_1 = $1_1 + $0_1 | 0;
           $8_1 = $3_1 + $5_1 | 0;
           $2_1 = $8_1 >>> 0 < $5_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $3_1 = __wasm_rotl_i64($3_1, $0_1, 17) ^ $8_1;
           $6_1 = $2_1;
           $0_1 = $2_1 ^ i64toi32_i32$HIGH_BITS;
           $14_1 = __wasm_rotl_i64($3_1, $0_1, 13);
           $11_1 = i64toi32_i32$HIGH_BITS;
           $31_1 = __wasm_rotl_i64($12_1, $18_1, 16) ^ $5_1;
           $18_1 = i64toi32_i32$HIGH_BITS ^ $1_1;
           $1_1 = __wasm_rotl_i64($7_1, $9_1, 32);
           $5_1 = $1_1 + $31_1 | 0;
           $2_1 = i64toi32_i32$HIGH_BITS + $18_1 | 0;
           $1_1 = $1_1 >>> 0 > $5_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $2_1 = $1_1 + $0_1 | 0;
           $7_1 = $3_1 + $5_1 | 0;
           $2_1 = $7_1 >>> 0 < $5_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $3_1 = $7_1 ^ $14_1;
           $9_1 = $2_1;
           $0_1 = $2_1 ^ $11_1;
           $12_1 = __wasm_rotl_i64($3_1, $0_1, 17);
           $14_1 = i64toi32_i32$HIGH_BITS;
           $2_1 = __wasm_rotl_i64($31_1, $18_1, 21);
           $18_1 = $1_1 ^ i64toi32_i32$HIGH_BITS;
           $11_1 = $2_1 ^ $5_1;
           $1_1 = __wasm_rotl_i64($8_1, $6_1, 32);
           $8_1 = $11_1 + $1_1 | 0;
           $2_1 = i64toi32_i32$HIGH_BITS + $18_1 | 0;
           $1_1 = $1_1 >>> 0 > $8_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $2_1 = $1_1 + $0_1 | 0;
           $6_1 = $3_1 + $8_1 | 0;
           $2_1 = $6_1 >>> 0 < $8_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $3_1 = $6_1 ^ $12_1;
           $5_1 = $2_1;
           $0_1 = $2_1 ^ $14_1;
           $12_1 = __wasm_rotl_i64($3_1, $0_1, 13);
           $14_1 = i64toi32_i32$HIGH_BITS;
           $2_1 = __wasm_rotl_i64($11_1, $18_1, 16);
           $18_1 = $1_1 ^ i64toi32_i32$HIGH_BITS;
           $11_1 = $2_1 ^ $8_1;
           $8_1 = __wasm_rotl_i64($7_1, $9_1, 32);
           $1_1 = $11_1 + $8_1 | 0;
           $2_1 = i64toi32_i32$HIGH_BITS + $18_1 | 0;
           $9_1 = $0_1;
           $0_1 = $1_1 >>> 0 < $8_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $2_1 = $9_1 + $0_1 | 0;
           $3_1 = $1_1 + $3_1 | 0;
           $2_1 = ($3_1 >>> 0 < $1_1 >>> 0 ? $2_1 + 1 | 0 : $2_1) ^ $14_1;
           $9_1 = $2_1;
           $7_1 = $3_1 ^ $12_1;
           $8_1 = __wasm_rotl_i64($7_1, $2_1, 17);
           $3_1 = __wasm_rotl_i64($11_1, $18_1, 21);
           $2_1 = $0_1 ^ i64toi32_i32$HIGH_BITS;
           $0_1 = $1_1 ^ $3_1;
           $3_1 = __wasm_rotl_i64($0_1, $2_1, 16);
           $1_1 = i64toi32_i32$HIGH_BITS;
           $21_1 = $0_1;
           $0_1 = __wasm_rotl_i64($6_1, $5_1, 32);
           $5_1 = $21_1 + $0_1 | 0;
           $2_1 = i64toi32_i32$HIGH_BITS + $2_1 | 0;
           $2_1 = $0_1 >>> 0 > $5_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $1_1 = __wasm_rotl_i64($3_1 ^ $5_1, $2_1 ^ $1_1, 21) ^ $8_1;
           $2_1 = $2_1 + $9_1 | 0;
           $0_1 = $5_1 + $7_1 | 0;
           $5_1 = ($0_1 >>> 0 < $7_1 >>> 0 ? $2_1 + 1 | 0 : $2_1) ^ $1_1 ^ $0_1;
           $3_1 = $5_1 & $13_1;
           $1_1 = $3_1;
           $0_1 = $10_1 + $3_1 | 0;
           $2_1 = HEAPU8[$0_1 | 0] | HEAPU8[$0_1 + 1 | 0] << 8 | (HEAPU8[$0_1 + 2 | 0] << 16 | HEAPU8[$0_1 + 3 | 0] << 24);
           $0_1 = (HEAPU8[$0_1 + 4 | 0] | HEAPU8[$0_1 + 5 | 0] << 8 | (HEAPU8[$0_1 + 6 | 0] << 16 | HEAPU8[$0_1 + 7 | 0] << 24)) & -2139062144;
           $21_1 = $0_1;
           $12_1 = $2_1 & -2139062144;
           if (!($0_1 | $12_1)) {
            $7_1 = 8;
            while (1) {
             $0_1 = $1_1 + $7_1 | 0;
             $7_1 = $7_1 + 8 | 0;
             $1_1 = $0_1 & $13_1;
             $0_1 = $10_1 + $1_1 | 0;
             $2_1 = HEAPU8[$0_1 | 0] | HEAPU8[$0_1 + 1 | 0] << 8 | (HEAPU8[$0_1 + 2 | 0] << 16 | HEAPU8[$0_1 + 3 | 0] << 24);
             $0_1 = (HEAPU8[$0_1 + 4 | 0] | HEAPU8[$0_1 + 5 | 0] << 8 | (HEAPU8[$0_1 + 6 | 0] << 16 | HEAPU8[$0_1 + 7 | 0] << 24)) & -2139062144;
             $21_1 = $0_1;
             $12_1 = $2_1 & -2139062144;
             if (!($0_1 | $12_1)) {
              continue
             }
             break;
            };
           }
           $1_1 = (__wasm_ctz_i64($12_1, $21_1) >>> 3 | 0) + $1_1 & $13_1;
           if (HEAP8[$10_1 + $1_1 | 0] >= 0) {
            $1_1 = __wasm_ctz_i64(HEAP32[$10_1 >> 2] & -2139062144, HEAP32[$10_1 + 4 >> 2] & -2139062144) >>> 3 | 0
           }
           if ((($1_1 - $3_1 ^ $23_1 - $3_1) & $13_1) >>> 0 >= 8) {
            $0_1 = $1_1 + $10_1 | 0;
            $2_1 = HEAPU8[$0_1 | 0];
            $3_1 = $0_1;
            $0_1 = $5_1 >>> 25 | 0;
            HEAP8[$3_1 | 0] = $0_1;
            HEAP8[($10_1 + ($1_1 - 8 & $13_1) | 0) + 8 | 0] = $0_1;
            $0_1 = $10_1 + (($1_1 ^ -1) << 3) | 0;
            if (($2_1 | 0) == 255) {
             HEAP8[$29_1 | 0] = 255;
             HEAP8[($10_1 + ($23_1 - 8 & $13_1) | 0) + 8 | 0] = 255;
             $2_1 = HEAPU8[$4_1 + 4 | 0] | HEAPU8[$4_1 + 5 | 0] << 8 | (HEAPU8[$4_1 + 6 | 0] << 16 | HEAPU8[$4_1 + 7 | 0] << 24);
             $1_1 = HEAPU8[$4_1 | 0] | HEAPU8[$4_1 + 1 | 0] << 8 | (HEAPU8[$4_1 + 2 | 0] << 16 | HEAPU8[$4_1 + 3 | 0] << 24);
             HEAP8[$0_1 | 0] = $1_1;
             HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
             HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
             HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
             HEAP8[$0_1 + 4 | 0] = $2_1;
             HEAP8[$0_1 + 5 | 0] = $2_1 >>> 8;
             HEAP8[$0_1 + 6 | 0] = $2_1 >>> 16;
             HEAP8[$0_1 + 7 | 0] = $2_1 >>> 24;
             break block5;
            }
            $2_1 = HEAPU8[$4_1 | 0] | HEAPU8[$4_1 + 1 | 0] << 8 | (HEAPU8[$4_1 + 2 | 0] << 16 | HEAPU8[$4_1 + 3 | 0] << 24);
            $1_1 = HEAPU8[$4_1 + 4 | 0] | HEAPU8[$4_1 + 5 | 0] << 8 | (HEAPU8[$4_1 + 6 | 0] << 16 | HEAPU8[$4_1 + 7 | 0] << 24);
            $5_1 = HEAPU8[$0_1 + 4 | 0] | HEAPU8[$0_1 + 5 | 0] << 8 | (HEAPU8[$0_1 + 6 | 0] << 16 | HEAPU8[$0_1 + 7 | 0] << 24);
            $3_1 = HEAPU8[$0_1 | 0] | HEAPU8[$0_1 + 1 | 0] << 8 | (HEAPU8[$0_1 + 2 | 0] << 16 | HEAPU8[$0_1 + 3 | 0] << 24);
            HEAP8[$4_1 | 0] = $3_1;
            HEAP8[$4_1 + 1 | 0] = $3_1 >>> 8;
            HEAP8[$4_1 + 2 | 0] = $3_1 >>> 16;
            HEAP8[$4_1 + 3 | 0] = $3_1 >>> 24;
            HEAP8[$4_1 + 4 | 0] = $5_1;
            HEAP8[$4_1 + 5 | 0] = $5_1 >>> 8;
            HEAP8[$4_1 + 6 | 0] = $5_1 >>> 16;
            HEAP8[$4_1 + 7 | 0] = $5_1 >>> 24;
            HEAP8[$0_1 | 0] = $2_1;
            HEAP8[$0_1 + 1 | 0] = $2_1 >>> 8;
            HEAP8[$0_1 + 2 | 0] = $2_1 >>> 16;
            HEAP8[$0_1 + 3 | 0] = $2_1 >>> 24;
            HEAP8[$0_1 + 4 | 0] = $1_1;
            HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
            HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
            HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
            continue;
           }
           break;
          };
          $0_1 = $5_1 >>> 25 | 0;
          HEAP8[$29_1 | 0] = $0_1;
          HEAP8[($10_1 + ($23_1 - 8 & $13_1) | 0) + 8 | 0] = $0_1;
         }
         $1_1 = $23_1 + 1 | 0;
         if (($13_1 | 0) != ($23_1 | 0)) {
          continue
         }
         break;
        };
        $0_1 = $13_1 >>> 0 < 8 ? $13_1 : $27_1;
       } else {
        $0_1 = 0
       }
       HEAP32[$32_1 + 8 >> 2] = $0_1 - $26_1;
       break block6;
      }
      $2_1 = $2_1 >>> 0 < 4 ? 4 : ($2_1 & 8) + 8 | 0;
     }
     $5_1 = $2_1 + 8 | 0;
     $3_1 = $2_1 << 3;
     $4_1 = $3_1 + $5_1 | 0;
     if ($5_1 >>> 0 > $4_1 >>> 0) {
      break block
     }
     if ($4_1 >>> 0 > 2147483640) {
      break block
     }
     $4_1 = $82($4_1);
     if ($4_1) {
      break block7
     }
     $85();
     wasm2js_trap();
    }
    $64();
    wasm2js_trap();
   }
   $19_1 = $3_1 + $4_1 | 0;
   if ($5_1) {
    $113($19_1, 255, $5_1)
   }
   $11_1 = $2_1 - 1 | 0;
   $30_1 = $2_1 >>> 0 < 9 ? $11_1 : Math_imul($2_1 >>> 3 | 0, 7);
   $14_1 = HEAP32[$0_1 >> 2];
   if ($26_1) {
    $5_1 = HEAP32[$1_1 + 12 >> 2];
    $9_1 = $5_1;
    $2_1 = HEAP32[$1_1 + 4 >> 2];
    $8_1 = $2_1;
    $5_1 = $5_1 ^ 1685025377;
    $2_1 = $5_1 + ($2_1 ^ 1936682341) | 0;
    $3_1 = HEAP32[$1_1 + 8 >> 2];
    $6_1 = $3_1 ^ 1852075885;
    $4_1 = HEAP32[$1_1 >> 2];
    $1_1 = $4_1 ^ 1886610805;
    $7_1 = $6_1 + $1_1 | 0;
    $2_1 = $1_1 >>> 0 > $7_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
    $23_1 = __wasm_rotl_i64($7_1, $2_1, 32);
    $29_1 = i64toi32_i32$HIGH_BITS;
    $5_1 = __wasm_rotl_i64($6_1, $5_1, 13);
    $1_1 = $2_1 ^ i64toi32_i32$HIGH_BITS;
    $31_1 = $1_1;
    $35_1 = $5_1 ^ $7_1;
    $32_1 = __wasm_rotl_i64($35_1, $1_1, 17);
    $18_1 = i64toi32_i32$HIGH_BITS;
    $33_1 = $3_1 ^ 2037671283;
    $36_1 = $9_1 ^ 1885693026;
    $10_1 = $4_1 ^ 1852142177;
    $34_1 = $8_1 ^ 1819895653;
    $12_1 = (HEAP32[$14_1 >> 2] ^ -1) & -2139062144;
    $21_1 = (HEAP32[$14_1 + 4 >> 2] ^ -1) & -2139062144;
    $25_1 = $14_1;
    $1_1 = $26_1;
    while (1) {
     if (!($12_1 | $21_1)) {
      while (1) {
       $24_1 = $24_1 + 8 | 0;
       $25_1 = $25_1 + 8 | 0;
       $3_1 = $25_1;
       $4_1 = HEAP32[$3_1 >> 2] & -2139062144;
       $2_1 = HEAP32[$3_1 + 4 >> 2] & -2139062144;
       if (($4_1 | 0) == -2139062144 & ($2_1 | 0) == -2139062144) {
        continue
       }
       break;
      };
      $21_1 = $2_1 ^ -2139062144;
      $12_1 = $4_1 ^ -2139062144;
     }
     $28_1 = (__wasm_ctz_i64($12_1, $21_1) >>> 3 | 0) + $24_1 | 0;
     $5_1 = HEAP32[($14_1 - ($28_1 << 3) | 0) - 8 >> 2];
     $3_1 = $33_1 ^ $5_1;
     $6_1 = __wasm_rotl_i64($3_1, $36_1, 16);
     $2_1 = $34_1 + $36_1 | 0;
     $3_1 = $3_1 + $10_1 | 0;
     $4_1 = $3_1 >>> 0 < $10_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $15_1 = $4_1 ^ i64toi32_i32$HIGH_BITS;
     $2_1 = $29_1 + $15_1 | 0;
     $17_1 = $3_1 ^ $6_1;
     $9_1 = $23_1 + $17_1 | 0;
     $2_1 = $9_1 >>> 0 < $23_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $5_1 = $5_1 ^ $9_1;
     $8_1 = $2_1;
     $7_1 = $2_1 ^ 67108864;
     $2_1 = $4_1 + $31_1 | 0;
     $6_1 = $3_1 + $35_1 | 0;
     $2_1 = $6_1 >>> 0 < $35_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $3_1 = $5_1;
     $5_1 = $6_1 ^ $32_1;
     $20_1 = $3_1 + $5_1 | 0;
     $3_1 = $2_1;
     $4_1 = $18_1 ^ $2_1;
     $2_1 = $4_1 + $7_1 | 0;
     $2_1 = $5_1 >>> 0 > $20_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $5_1 = __wasm_rotl_i64($5_1, $4_1, 13) ^ $20_1;
     $7_1 = $2_1;
     $4_1 = $2_1 ^ i64toi32_i32$HIGH_BITS;
     $17_1 = __wasm_rotl_i64($17_1, $15_1, 21);
     $16_1 = $8_1 ^ i64toi32_i32$HIGH_BITS;
     $22_1 = $9_1 ^ $17_1;
     $3_1 = __wasm_rotl_i64($6_1, $3_1, 32) ^ 255;
     $6_1 = $22_1 + $3_1 | 0;
     $2_1 = i64toi32_i32$HIGH_BITS + $16_1 | 0;
     $3_1 = $3_1 >>> 0 > $6_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $2_1 = $3_1 + $4_1 | 0;
     $9_1 = $5_1 + $6_1 | 0;
     $2_1 = $9_1 >>> 0 < $6_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $5_1 = __wasm_rotl_i64($5_1, $4_1, 17) ^ $9_1;
     $8_1 = $2_1;
     $4_1 = $2_1 ^ i64toi32_i32$HIGH_BITS;
     $15_1 = __wasm_rotl_i64($5_1, $4_1, 13);
     $17_1 = i64toi32_i32$HIGH_BITS;
     $27_1 = __wasm_rotl_i64($22_1, $16_1, 16) ^ $6_1;
     $16_1 = i64toi32_i32$HIGH_BITS ^ $3_1;
     $3_1 = __wasm_rotl_i64($20_1, $7_1, 32);
     $6_1 = $3_1 + $27_1 | 0;
     $2_1 = i64toi32_i32$HIGH_BITS + $16_1 | 0;
     $3_1 = $3_1 >>> 0 > $6_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $2_1 = $3_1 + $4_1 | 0;
     $20_1 = $5_1 + $6_1 | 0;
     $2_1 = $20_1 >>> 0 < $6_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $5_1 = $15_1 ^ $20_1;
     $7_1 = $2_1;
     $4_1 = $2_1 ^ $17_1;
     $22_1 = __wasm_rotl_i64($5_1, $4_1, 17);
     $15_1 = i64toi32_i32$HIGH_BITS;
     $2_1 = __wasm_rotl_i64($27_1, $16_1, 21);
     $16_1 = $3_1 ^ i64toi32_i32$HIGH_BITS;
     $17_1 = $2_1 ^ $6_1;
     $3_1 = __wasm_rotl_i64($9_1, $8_1, 32);
     $9_1 = $17_1 + $3_1 | 0;
     $2_1 = i64toi32_i32$HIGH_BITS + $16_1 | 0;
     $3_1 = $3_1 >>> 0 > $9_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $2_1 = $3_1 + $4_1 | 0;
     $8_1 = $5_1 + $9_1 | 0;
     $2_1 = $8_1 >>> 0 < $9_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $5_1 = $8_1 ^ $22_1;
     $6_1 = $2_1;
     $4_1 = $2_1 ^ $15_1;
     $22_1 = __wasm_rotl_i64($5_1, $4_1, 13);
     $15_1 = i64toi32_i32$HIGH_BITS;
     $2_1 = __wasm_rotl_i64($17_1, $16_1, 16);
     $16_1 = $3_1 ^ i64toi32_i32$HIGH_BITS;
     $17_1 = $2_1 ^ $9_1;
     $9_1 = __wasm_rotl_i64($20_1, $7_1, 32);
     $3_1 = $17_1 + $9_1 | 0;
     $2_1 = i64toi32_i32$HIGH_BITS + $16_1 | 0;
     $7_1 = $4_1;
     $4_1 = $3_1 >>> 0 < $9_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $2_1 = $7_1 + $4_1 | 0;
     $5_1 = $3_1 + $5_1 | 0;
     $2_1 = ($5_1 >>> 0 < $3_1 >>> 0 ? $2_1 + 1 | 0 : $2_1) ^ $15_1;
     $20_1 = $2_1;
     $15_1 = $5_1 ^ $22_1;
     $7_1 = __wasm_rotl_i64($15_1, $2_1, 17);
     $2_1 = __wasm_rotl_i64($17_1, $16_1, 21);
     $4_1 = $4_1 ^ i64toi32_i32$HIGH_BITS;
     $9_1 = $4_1;
     $2_1 = $2_1 ^ $3_1;
     $5_1 = __wasm_rotl_i64($2_1, $4_1, 16);
     $3_1 = i64toi32_i32$HIGH_BITS;
     $4_1 = __wasm_rotl_i64($8_1, $6_1, 32);
     $6_1 = $4_1 + $2_1 | 0;
     $2_1 = i64toi32_i32$HIGH_BITS + $9_1 | 0;
     $2_1 = $4_1 >>> 0 > $6_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $3_1 = __wasm_rotl_i64($5_1 ^ $6_1, $2_1 ^ $3_1, 21) ^ $7_1;
     $2_1 = $2_1 + $20_1 | 0;
     $4_1 = $6_1 + $15_1 | 0;
     $3_1 = ($4_1 >>> 0 < $15_1 >>> 0 ? $2_1 + 1 | 0 : $2_1) ^ $3_1 ^ $4_1;
     $7_1 = $11_1 & $3_1;
     $2_1 = $19_1 + $7_1 | 0;
     $4_1 = HEAPU8[$2_1 | 0] | HEAPU8[$2_1 + 1 | 0] << 8 | (HEAPU8[$2_1 + 2 | 0] << 16 | HEAPU8[$2_1 + 3 | 0] << 24);
     $2_1 = (HEAPU8[$2_1 + 4 | 0] | HEAPU8[$2_1 + 5 | 0] << 8 | (HEAPU8[$2_1 + 6 | 0] << 16 | HEAPU8[$2_1 + 7 | 0] << 24)) & -2139062144;
     $6_1 = $2_1;
     $5_1 = $4_1 & -2139062144;
     if (!($2_1 | $5_1)) {
      $8_1 = 8;
      while (1) {
       $2_1 = $8_1 + $7_1 | 0;
       $8_1 = $8_1 + 8 | 0;
       $7_1 = $2_1 & $11_1;
       $2_1 = $19_1 + $7_1 | 0;
       $4_1 = HEAPU8[$2_1 | 0] | HEAPU8[$2_1 + 1 | 0] << 8 | (HEAPU8[$2_1 + 2 | 0] << 16 | HEAPU8[$2_1 + 3 | 0] << 24);
       $2_1 = (HEAPU8[$2_1 + 4 | 0] | HEAPU8[$2_1 + 5 | 0] << 8 | (HEAPU8[$2_1 + 6 | 0] << 16 | HEAPU8[$2_1 + 7 | 0] << 24)) & -2139062144;
       $6_1 = $2_1;
       $5_1 = $4_1 & -2139062144;
       if (!($2_1 | $5_1)) {
        continue
       }
       break;
      };
     }
     $2_1 = $12_1;
     $12_1 = $2_1 - 1 & $2_1;
     $21_1 = $21_1 & $21_1 - !$2_1;
     $7_1 = $11_1 & (__wasm_ctz_i64($5_1, $6_1) >>> 3 | 0) + $7_1;
     if (HEAP8[$19_1 + $7_1 | 0] >= 0) {
      $7_1 = __wasm_ctz_i64(HEAP32[$19_1 >> 2] & -2139062144, HEAP32[$19_1 + 4 >> 2] & -2139062144) >>> 3 | 0
     }
     $2_1 = $3_1 >>> 25 | 0;
     HEAP8[$7_1 + $19_1 | 0] = $2_1;
     HEAP8[($19_1 + ($11_1 & $7_1 - 8) | 0) + 8 | 0] = $2_1;
     $3_1 = $14_1 + (($28_1 ^ -1) << 3) | 0;
     $2_1 = HEAPU8[$3_1 + 4 | 0] | HEAPU8[$3_1 + 5 | 0] << 8 | (HEAPU8[$3_1 + 6 | 0] << 16 | HEAPU8[$3_1 + 7 | 0] << 24);
     $4_1 = $19_1 + (($7_1 ^ -1) << 3) | 0;
     HEAP32[$4_1 >> 2] = HEAPU8[$3_1 | 0] | HEAPU8[$3_1 + 1 | 0] << 8 | (HEAPU8[$3_1 + 2 | 0] << 16 | HEAPU8[$3_1 + 3 | 0] << 24);
     HEAP32[$4_1 + 4 >> 2] = $2_1;
     $1_1 = $1_1 - 1 | 0;
     if ($1_1) {
      continue
     }
     break;
    };
   }
   HEAP32[$0_1 + 4 >> 2] = $11_1;
   HEAP32[$0_1 >> 2] = $19_1;
   HEAP32[$0_1 + 8 >> 2] = $30_1 - $26_1;
   if (!$13_1) {
    break block6
   }
   $1_1 = ($13_1 << 3) + 15 & -8;
   $0_1 = ($1_1 + $13_1 | 0) + 9 | 0;
   if (!$0_1) {
    break block6
   }
   $4($14_1 - $1_1 | 0, $0_1);
  }
 }
 
 function $66($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $2(0);
   wasm2js_trap();
  }
  $1_1 = 0;
  $7_1 = $5_1 + 12 | 0;
  $6_1 = HEAP32[$0_1 >> 2];
  $4_1 = $6_1 << 1;
  $2_1 = $2_1 >>> 0 < $4_1 >>> 0 ? $4_1 : $2_1;
  $4_1 = $2_1 >>> 0 <= 4 ? 4 : $2_1;
  $2_1 = __wasm_i64_mul($3_1, 0, $4_1, 0);
  block2 : {
   block : {
    if (i64toi32_i32$HIGH_BITS) {
     break block
    }
    if ($2_1 >>> 0 > 2147483644) {
     break block
    }
    block1 : {
     if ($6_1) {
      $1_1 = $3(HEAP32[$0_1 + 4 >> 2], Math_imul($3_1, $6_1), $2_1);
      break block1;
     }
     if (!$2_1) {
      $1_1 = 4;
      break block2;
     }
     $1_1 = $82($2_1);
    }
    if ($1_1) {
     break block2
    }
    HEAP32[$5_1 + 12 >> 2] = 4;
    $7_1 = $5_1 + 8 | 0;
    $1_1 = $2_1;
   }
   HEAP32[$7_1 >> 2] = $1_1;
   $2(HEAP32[$5_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $67($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0);
  block : {
   $5_1 = $82(36);
   if ($5_1) {
    $7_1 = $107($3_1);
    $6_1 = $107($2_1);
    $9_1 = Math_fround($7_1 * $6_1);
    HEAPF32[$5_1 >> 2] = $9_1;
    $3_1 = $106($3_1);
    $10_1 = Math_fround($6_1 * $3_1);
    HEAPF32[$5_1 + 4 >> 2] = $10_1;
    $8_1 = $107($1_1);
    $11_1 = Math_fround($6_1 * $8_1);
    HEAPF32[$5_1 + 32 >> 2] = $11_1;
    $1_1 = $106($1_1);
    $6_1 = Math_fround($6_1 * $1_1);
    HEAPF32[$5_1 + 20 >> 2] = $6_1;
    $2_1 = $106($2_1);
    $12_1 = Math_fround(-$2_1);
    HEAPF32[$5_1 + 8 >> 2] = $12_1;
    $13_1 = Math_fround($8_1 * $2_1);
    $14_1 = Math_fround(Math_fround($1_1 * $3_1) + Math_fround($7_1 * $13_1));
    HEAPF32[$5_1 + 24 >> 2] = $14_1;
    $2_1 = Math_fround($1_1 * $2_1);
    $15_1 = Math_fround(Math_fround($7_1 * $2_1) - Math_fround($8_1 * $3_1));
    HEAPF32[$5_1 + 12 >> 2] = $15_1;
    $1_1 = Math_fround(Math_fround($13_1 * $3_1) - Math_fround($1_1 * $7_1));
    HEAPF32[$5_1 + 28 >> 2] = $1_1;
    $2_1 = Math_fround(Math_fround($8_1 * $7_1) + Math_fround($2_1 * $3_1));
    HEAPF32[$5_1 + 16 >> 2] = $2_1;
    $4_1 = $82(64);
    if (!$4_1) {
     break block
    }
    HEAP32[$4_1 + 32 >> 2] = 0;
    HEAP32[$4_1 + 36 >> 2] = 0;
    HEAP32[$4_1 + 16 >> 2] = 0;
    HEAP32[$4_1 + 20 >> 2] = 0;
    HEAP32[$4_1 >> 2] = 0;
    HEAP32[$4_1 + 4 >> 2] = 0;
    HEAP32[$4_1 + 40 >> 2] = 0;
    HEAP32[$4_1 + 44 >> 2] = 0;
    HEAP32[$4_1 + 24 >> 2] = 0;
    HEAP32[$4_1 + 28 >> 2] = 0;
    HEAP32[$4_1 + 8 >> 2] = 0;
    HEAP32[$4_1 + 12 >> 2] = 0;
    HEAP32[$4_1 + 56 >> 2] = 0;
    HEAP32[$4_1 + 60 >> 2] = 1065353216;
    HEAP32[$4_1 + 48 >> 2] = 0;
    HEAP32[$4_1 + 52 >> 2] = 0;
    HEAP32[$0_1 + 8 >> 2] = 16;
    HEAP32[$0_1 + 12 >> 2] = 4;
    HEAP8[$0_1 + 20 | 0] = 0;
    HEAP32[$0_1 + 16 >> 2] = 4;
    HEAP32[$0_1 + 4 >> 2] = $4_1;
    HEAP32[$0_1 >> 2] = 16;
    HEAPF32[$4_1 + 32 >> 2] = $14_1;
    HEAPF32[$4_1 + 16 >> 2] = $15_1;
    HEAPF32[$4_1 >> 2] = $9_1;
    HEAPF32[$4_1 + 36 >> 2] = $1_1;
    HEAPF32[$4_1 + 20 >> 2] = $2_1;
    HEAPF32[$4_1 + 4 >> 2] = $10_1;
    HEAPF32[$4_1 + 40 >> 2] = $11_1;
    HEAPF32[$4_1 + 24 >> 2] = $6_1;
    HEAPF32[$4_1 + 8 >> 2] = $12_1;
    $4($5_1, 36);
    return;
   }
   $2(4);
   wasm2js_trap();
  }
  $2(4);
  wasm2js_trap();
 }
 
 function $68($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block3 : {
   block2 : {
    block1 : {
     block : {
      if (HEAPU32[$1_1 + 12 >> 2] > 2) {
       $2_1 = $82(64);
       if (!$2_1) {
        break block
       }
       HEAP32[$2_1 + 36 >> 2] = 0;
       HEAP32[$2_1 + 40 >> 2] = 0;
       HEAP32[$2_1 + 20 >> 2] = 0;
       HEAP32[$2_1 + 24 >> 2] = 0;
       HEAP32[$2_1 + 44 >> 2] = 0;
       HEAP32[$2_1 + 28 >> 2] = 0;
       HEAP32[$2_1 + 32 >> 2] = 0;
       HEAP32[$2_1 + 12 >> 2] = 0;
       HEAP32[$2_1 + 16 >> 2] = 0;
       HEAP32[$2_1 + 4 >> 2] = 0;
       HEAP32[$2_1 + 8 >> 2] = 0;
       HEAP32[$2_1 >> 2] = 1065353216;
       HEAP32[$2_1 + 60 >> 2] = 1065353216;
       HEAP32[$2_1 + 40 >> 2] = 1065353216;
       HEAP32[$2_1 + 20 >> 2] = 1065353216;
       $3_1 = HEAP32[$1_1 + 8 >> 2];
       if (!$3_1) {
        break block1
       }
       $1_1 = HEAP32[$1_1 + 4 >> 2];
       HEAPF32[$2_1 + 48 >> 2] = HEAPF32[$1_1 >> 2];
       if (($3_1 | 0) == 1) {
        break block2
       }
       HEAPF32[$2_1 + 52 >> 2] = HEAPF32[$1_1 + 4 >> 2];
       if ($3_1 >>> 0 <= 2) {
        break block3
       }
       HEAP8[$0_1 + 20 | 0] = 0;
       HEAP32[$0_1 + 16 >> 2] = 4;
       HEAP32[$0_1 + 8 >> 2] = 16;
       HEAP32[$0_1 + 12 >> 2] = 4;
       HEAP32[$0_1 + 4 >> 2] = $2_1;
       HEAP32[$0_1 >> 2] = 16;
       HEAPF32[$2_1 + 56 >> 2] = HEAPF32[$1_1 + 8 >> 2];
       return;
      }
      $21(1055416, 31, 1055600);
      wasm2js_trap();
     }
     $2(4);
     wasm2js_trap();
    }
    $12(0, 0, 1055504);
    wasm2js_trap();
   }
   $12(1, 1, 1055504);
   wasm2js_trap();
  }
  $12(2, 2, 1055504);
  wasm2js_trap();
 }
 
 function $69($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0;
  block11 : {
   block10 : {
    block9 : {
     block13 : {
      block6 : {
       block8 : {
        block12 : {
         $11_1 = HEAP32[$1_1 + 16 >> 2];
         if (($11_1 | 0) == HEAP32[$2_1 + 12 >> 2]) {
          $7_1 = HEAP32[$1_1 + 12 >> 2];
          $12_1 = HEAP32[$2_1 + 16 >> 2];
          $15_1 = Math_imul($7_1, $12_1);
          $5_1 = $15_1 << 2;
          block : {
           if ($15_1 >>> 0 > 1073741823) {
            break block
           }
           if ($5_1 >>> 0 >= 2147483645) {
            break block
           }
           block2 : {
            block1 : {
             if (!$5_1) {
              $13_1 = 4;
              $4_1 = 0;
              break block1;
             }
             $13_1 = $82($5_1);
             if (!$13_1) {
              break block2
             }
             $4_1 = $15_1;
            }
            $24_1 = $4_1;
            $4_1 = $13_1;
            block3 : {
             block4 : {
              switch ($15_1 | 0) {
              default:
               $4_1 = $5_1 - 4 | 0;
               if ($4_1) {
                $113($13_1, 0, $4_1)
               }
               $4_1 = $4_1 + $13_1 | 0;
               break;
              case 0:
               break block3;
              case 1:
               break block4;
              };
             }
             HEAP32[$4_1 >> 2] = 0;
             if (!$5_1) {
              break block3
             }
             $113($13_1, 0, $5_1);
            }
            if (!$7_1) {
             break block6
            }
            if (!$12_1) {
             break block6
            }
            block7 : {
             if (!$11_1) {
              $5_1 = $7_1 << 2;
              $6_1 = $13_1;
              $1_1 = 0;
              break block7;
             }
             $22_1 = HEAP32[$2_1 + 4 >> 2];
             $14_1 = HEAP32[$1_1 + 4 >> 2];
             $18_1 = HEAP32[$2_1 + 8 >> 2];
             $19_1 = HEAP32[$1_1 + 8 >> 2];
             $2_1 = HEAPU8[$2_1 + 20 | 0];
             if (HEAP8[$1_1 + 20 | 0] & 1) {
              if ($2_1 & 1) {
               break block8
              }
              $23_1 = $11_1 << 2;
              while (1) {
               $20_1 = $10_1 + 1 | 0;
               $5_1 = $22_1;
               $4_1 = 0;
               $17_1 = 0;
               while (1) {
                $21_1 = $17_1 + 1 | 0;
                $9_1 = Math_fround(0.0);
                $8_1 = $11_1;
                $1_1 = $14_1;
                $3_1 = $16_1;
                $6_1 = $5_1;
                $2_1 = $4_1;
                while (1) {
                 if ($3_1 >>> 0 >= $19_1 >>> 0) {
                  break block9
                 }
                 if ($2_1 >>> 0 >= $18_1 >>> 0) {
                  break block10
                 }
                 $3_1 = $3_1 + 1 | 0;
                 $2_1 = $2_1 + 1 | 0;
                 $9_1 = Math_fround($9_1 + Math_fround(HEAPF32[$1_1 >> 2] * HEAPF32[$6_1 >> 2]));
                 $1_1 = $1_1 + 4 | 0;
                 $6_1 = $6_1 + 4 | 0;
                 $8_1 = $8_1 - 1 | 0;
                 if ($8_1) {
                  continue
                 }
                 break;
                };
                $3_1 = Math_imul($7_1, $17_1) + $10_1 | 0;
                if ($15_1 >>> 0 <= $3_1 >>> 0) {
                 break block11
                }
                HEAPF32[($3_1 << 2) + $13_1 >> 2] = $9_1;
                $5_1 = $5_1 + $23_1 | 0;
                $4_1 = $4_1 + $11_1 | 0;
                $17_1 = $21_1;
                if (($17_1 | 0) != ($12_1 | 0)) {
                 continue
                }
                break;
               };
               $14_1 = $14_1 + $23_1 | 0;
               $16_1 = $11_1 + $16_1 | 0;
               $10_1 = $20_1;
               if (($10_1 | 0) != ($7_1 | 0)) {
                continue
               }
               break;
              };
              break block6;
             }
             if (!($2_1 & 1)) {
              $17_1 = $7_1 << 2;
              $20_1 = $11_1 << 2;
              while (1) {
               $21_1 = $10_1 + 1 | 0;
               $4_1 = $22_1;
               $8_1 = 0;
               $5_1 = 0;
               while (1) {
                $16_1 = $5_1 + 1 | 0;
                $9_1 = Math_fround(0.0);
                $2_1 = 0;
                $1_1 = $14_1;
                $3_1 = $10_1;
                $6_1 = $4_1;
                while (1) {
                 if ($3_1 >>> 0 >= $19_1 >>> 0) {
                  break block9
                 }
                 if ($2_1 + $8_1 >>> 0 >= $18_1 >>> 0) {
                  break block12
                 }
                 $3_1 = $3_1 + $7_1 | 0;
                 $9_1 = Math_fround($9_1 + Math_fround(HEAPF32[$1_1 >> 2] * HEAPF32[$6_1 >> 2]));
                 $1_1 = $1_1 + $17_1 | 0;
                 $6_1 = $6_1 + 4 | 0;
                 $2_1 = $2_1 + 1 | 0;
                 if (($11_1 | 0) != ($2_1 | 0)) {
                  continue
                 }
                 break;
                };
                $3_1 = Math_imul($5_1, $7_1) + $10_1 | 0;
                if ($15_1 >>> 0 <= $3_1 >>> 0) {
                 break block11
                }
                HEAPF32[($3_1 << 2) + $13_1 >> 2] = $9_1;
                $4_1 = $4_1 + $20_1 | 0;
                $8_1 = $8_1 + $11_1 | 0;
                $5_1 = $16_1;
                if (($12_1 | 0) != ($5_1 | 0)) {
                 continue
                }
                break;
               };
               $14_1 = $14_1 + 4 | 0;
               $10_1 = $21_1;
               if (($10_1 | 0) != ($7_1 | 0)) {
                continue
               }
               break;
              };
              break block6;
             }
             $17_1 = $7_1 << 2;
             $20_1 = $12_1 << 2;
             while (1) {
              $21_1 = $16_1 + 1 | 0;
              $5_1 = $22_1;
              $4_1 = 0;
              while (1) {
               $10_1 = $4_1 + 1 | 0;
               $9_1 = Math_fround(0.0);
               $8_1 = $11_1;
               $1_1 = $14_1;
               $3_1 = $16_1;
               $6_1 = $5_1;
               $2_1 = $4_1;
               while (1) {
                if ($3_1 >>> 0 >= $19_1 >>> 0) {
                 break block9
                }
                if ($2_1 >>> 0 >= $18_1 >>> 0) {
                 break block10
                }
                $3_1 = $3_1 + $7_1 | 0;
                $2_1 = $2_1 + $12_1 | 0;
                $9_1 = Math_fround($9_1 + Math_fround(HEAPF32[$1_1 >> 2] * HEAPF32[$6_1 >> 2]));
                $1_1 = $1_1 + $17_1 | 0;
                $6_1 = $6_1 + $20_1 | 0;
                $8_1 = $8_1 - 1 | 0;
                if ($8_1) {
                 continue
                }
                break;
               };
               $3_1 = Math_imul($4_1, $7_1) + $16_1 | 0;
               if ($15_1 >>> 0 <= $3_1 >>> 0) {
                break block11
               }
               HEAPF32[($3_1 << 2) + $13_1 >> 2] = $9_1;
               $5_1 = $5_1 + 4 | 0;
               $4_1 = $10_1;
               if (($12_1 | 0) != ($4_1 | 0)) {
                continue
               }
               break;
              };
              $14_1 = $14_1 + 4 | 0;
              $16_1 = $21_1;
              if (($16_1 | 0) != ($7_1 | 0)) {
               continue
              }
              break;
             };
             break block6;
            }
            while (1) {
             $3_1 = $1_1;
             $1_1 = $3_1 + 1 | 0;
             $2_1 = $6_1;
             $4_1 = $12_1;
             while (1) {
              if ($3_1 >>> 0 >= $15_1 >>> 0) {
               break block11
              }
              HEAP32[$2_1 >> 2] = 0;
              $2_1 = $2_1 + $5_1 | 0;
              $3_1 = $3_1 + $7_1 | 0;
              $4_1 = $4_1 - 1 | 0;
              if ($4_1) {
               continue
              }
              break;
             };
             $6_1 = $6_1 + 4 | 0;
             if (($1_1 | 0) != ($7_1 | 0)) {
              continue
             }
             break;
            };
            break block6;
           }
           $2(4);
           wasm2js_trap();
          }
          $2(0);
          wasm2js_trap();
         }
         $21(1055188, 45, 1055236);
         wasm2js_trap();
        }
        $2_1 = $8_1 >>> 0 < $18_1 >>> 0 ? $18_1 : $8_1;
        break block10;
       }
       $17_1 = $11_1 << 2;
       $20_1 = $12_1 << 2;
       while (1) {
        $21_1 = $10_1 + 1 | 0;
        $4_1 = $22_1;
        $5_1 = 0;
        while (1) {
         $16_1 = $5_1 + 1 | 0;
         $9_1 = Math_fround(0.0);
         $3_1 = 0;
         $1_1 = $14_1;
         $6_1 = $4_1;
         $2_1 = $5_1;
         while (1) {
          if ($3_1 + $8_1 >>> 0 >= $19_1 >>> 0) {
           break block13
          }
          if ($2_1 >>> 0 >= $18_1 >>> 0) {
           break block10
          }
          $2_1 = $2_1 + $12_1 | 0;
          $9_1 = Math_fround($9_1 + Math_fround(HEAPF32[$1_1 >> 2] * HEAPF32[$6_1 >> 2]));
          $1_1 = $1_1 + 4 | 0;
          $6_1 = $6_1 + $20_1 | 0;
          $3_1 = $3_1 + 1 | 0;
          if (($11_1 | 0) != ($3_1 | 0)) {
           continue
          }
          break;
         };
         $3_1 = Math_imul($5_1, $7_1) + $10_1 | 0;
         if ($15_1 >>> 0 <= $3_1 >>> 0) {
          break block11
         }
         HEAPF32[($3_1 << 2) + $13_1 >> 2] = $9_1;
         $4_1 = $4_1 + 4 | 0;
         $5_1 = $16_1;
         if (($12_1 | 0) != ($5_1 | 0)) {
          continue
         }
         break;
        };
        $14_1 = $14_1 + $17_1 | 0;
        $8_1 = $8_1 + $11_1 | 0;
        $10_1 = $21_1;
        if (($10_1 | 0) != ($7_1 | 0)) {
         continue
        }
        break;
       };
      }
      HEAP8[$0_1 + 20 | 0] = 0;
      HEAP32[$0_1 + 16 >> 2] = $12_1;
      HEAP32[$0_1 + 12 >> 2] = $7_1;
      HEAP32[$0_1 + 8 >> 2] = $15_1;
      HEAP32[$0_1 + 4 >> 2] = $13_1;
      HEAP32[$0_1 >> 2] = $24_1;
      return;
     }
     $3_1 = $8_1 >>> 0 < $19_1 >>> 0 ? $19_1 : $8_1;
    }
    $12($3_1, $19_1, 1055332);
    wasm2js_trap();
   }
   $12($2_1, $18_1, 1055332);
   wasm2js_trap();
  }
  $12($3_1, $15_1, 1055348);
  wasm2js_trap();
 }
 
 function $70($0_1, $1_1) {
  var $2_1 = Math_fround(0), $3_1 = Math_fround(0), $4_1 = Math_fround(0), $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = 0, $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0);
  block3 : {
   block2 : {
    block1 : {
     block : {
      if (HEAPU32[$1_1 + 12 >> 2] > 2) {
       $9_1 = HEAP32[$1_1 + 8 >> 2];
       if (!$9_1) {
        break block
       }
       if (($9_1 | 0) == 1) {
        break block1
       }
       if ($9_1 >>> 0 <= 2) {
        break block2
       }
       $1_1 = HEAP32[$1_1 + 4 >> 2];
       $3_1 = HEAPF32[$1_1 >> 2];
       $4_1 = HEAPF32[$1_1 + 4 >> 2];
       $5_1 = HEAPF32[$1_1 + 8 >> 2];
       $1_1 = $82(64);
       if (!$1_1) {
        break block3
       }
       HEAP32[$1_1 + 48 >> 2] = 0;
       HEAP32[$1_1 + 52 >> 2] = 0;
       HEAP32[$1_1 + 40 >> 2] = 0;
       HEAP32[$1_1 + 44 >> 2] = 0;
       HEAP32[$1_1 + 32 >> 2] = 0;
       HEAP32[$1_1 + 36 >> 2] = 0;
       HEAP32[$1_1 + 24 >> 2] = 0;
       HEAP32[$1_1 + 28 >> 2] = 0;
       HEAP32[$1_1 + 16 >> 2] = 0;
       HEAP32[$1_1 + 20 >> 2] = 0;
       HEAP32[$1_1 + 8 >> 2] = 0;
       HEAP32[$1_1 + 12 >> 2] = 0;
       HEAP32[$1_1 >> 2] = 0;
       HEAP32[$1_1 + 4 >> 2] = 0;
       HEAP32[$1_1 + 56 >> 2] = 0;
       HEAP32[$1_1 + 60 >> 2] = 1065353216;
       $2_1 = Math_fround(1.0);
       $6_1 = Math_fround(1.0);
       $8_1 = Math_fround(1.0);
       $7_1 = Math_fround(Math_fround(Math_fround($3_1 * $3_1) + Math_fround($4_1 * $4_1)) + Math_fround($5_1 * $5_1));
       if (!($7_1 < Math_fround(9.9999998245167e-15))) {
        $2_1 = Math_fround(Math_sqrt($7_1));
        $7_1 = $107($2_1);
        $6_1 = $106($2_1);
        $4_1 = Math_fround($4_1 / $2_1);
        $8_1 = Math_fround($6_1 * $4_1);
        $5_1 = Math_fround($5_1 / $2_1);
        $2_1 = Math_fround($3_1 / $2_1);
        $3_1 = Math_fround(Math_fround(1.0) - $7_1);
        $10_1 = Math_fround($2_1 * $3_1);
        HEAPF32[$1_1 + 32 >> 2] = $8_1 + Math_fround($5_1 * $10_1);
        $12_1 = Math_fround($6_1 * $5_1);
        HEAPF32[$1_1 + 16 >> 2] = Math_fround($4_1 * $10_1) - $12_1;
        $11_1 = Math_fround($4_1 * $3_1);
        $6_1 = Math_fround($6_1 * $2_1);
        HEAPF32[$1_1 + 36 >> 2] = Math_fround($5_1 * $11_1) - $6_1;
        HEAPF32[$1_1 + 4 >> 2] = $12_1 + Math_fround($2_1 * $11_1);
        $3_1 = Math_fround($5_1 * $3_1);
        HEAPF32[$1_1 + 24 >> 2] = $6_1 + Math_fround($4_1 * $3_1);
        HEAPF32[$1_1 + 8 >> 2] = Math_fround($2_1 * $3_1) - $8_1;
        $8_1 = Math_fround($7_1 + Math_fround($5_1 * $3_1));
        $6_1 = Math_fround($7_1 + Math_fround($4_1 * $11_1));
        $2_1 = Math_fround($7_1 + Math_fround($2_1 * $10_1));
       }
       HEAPF32[$1_1 + 40 >> 2] = $8_1;
       HEAPF32[$1_1 + 20 >> 2] = $6_1;
       HEAPF32[$1_1 >> 2] = $2_1;
       HEAP8[$0_1 + 20 | 0] = 0;
       HEAP32[$0_1 + 16 >> 2] = 4;
       HEAP32[$0_1 + 8 >> 2] = 16;
       HEAP32[$0_1 + 12 >> 2] = 4;
       HEAP32[$0_1 + 4 >> 2] = $1_1;
       HEAP32[$0_1 >> 2] = 16;
       return;
      }
      $21(1055616, 40, 1055656);
      wasm2js_trap();
     }
     $12(0, 0, 1055504);
     wasm2js_trap();
    }
    $12(1, 1, 1055504);
    wasm2js_trap();
   }
   $12(2, 2, 1055504);
   wasm2js_trap();
  }
  $2(4);
  wasm2js_trap();
 }
 
 function $71($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $5_1 = $2_1 + 12 | 0;
  block1 : {
   $4_1 = HEAP32[$0_1 >> 2];
   $1_1 = $4_1 << 1;
   $1_1 = $1_1 >>> 0 <= 8 ? 8 : $1_1;
   if (($1_1 | 0) >= 0) {
    block : {
     if ($4_1) {
      $3_1 = $3(HEAP32[$0_1 + 4 >> 2], $4_1, $1_1);
      break block;
     }
     $3_1 = $82($1_1);
    }
    if ($3_1) {
     break block1
    }
    HEAP32[$2_1 + 12 >> 2] = 1;
    $5_1 = $2_1 + 8 | 0;
    $3_1 = $1_1;
   }
   HEAP32[$5_1 >> 2] = $3_1;
   $2(HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $3_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $72($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0;
  $4_1 = $82(12);
  if (!$4_1) {
   $2(4);
   wasm2js_trap();
  }
  HEAPF32[$4_1 + 4 >> 2] = $2_1;
  HEAPF32[$4_1 >> 2] = $1_1;
  HEAP32[$0_1 + 16 >> 2] = 1;
  HEAP32[$0_1 + 8 >> 2] = 3;
  HEAP32[$0_1 + 12 >> 2] = 3;
  HEAP32[$0_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 >> 2] = 3;
  HEAPF32[$4_1 + 8 >> 2] = $3_1;
 }
 
 function $73($0_1, $1_1) {
  var $2_1 = 0;
  block : {
   if (HEAPU32[$0_1 + 12 >> 2] > $1_1 >>> 0) {
    $2_1 = HEAP32[$0_1 + 8 >> 2];
    if ($2_1 >>> 0 > $1_1 >>> 0) {
     break block
    }
    $12($1_1, $2_1, 1055504);
    wasm2js_trap();
   }
   $21(1055447, 38, 1055488);
   wasm2js_trap();
  }
  return HEAPF32[HEAP32[$0_1 + 4 >> 2] + ($1_1 << 2) >> 2];
 }
 
 function $74($0_1, $1_1) {
  var $2_1 = 0, $3_1 = Math_fround(0), $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $4_1 = HEAP32[$0_1 + 12 >> 2];
  HEAP32[$2_1 + 8 >> 2] = $4_1;
  $5_1 = HEAP32[$1_1 + 12 >> 2];
  HEAP32[$2_1 + 12 >> 2] = $5_1;
  block : {
   if (($4_1 | 0) == ($5_1 | 0)) {
    $4_1 = HEAP32[$1_1 + 4 >> 2];
    $5_1 = HEAP32[$0_1 + 4 >> 2];
    $0_1 = HEAP32[$0_1 + 8 >> 2];
    $1_1 = HEAP32[$1_1 + 8 >> 2];
    HEAP32[$2_1 + 12 >> 2] = $1_1;
    HEAP32[$2_1 + 8 >> 2] = $0_1;
    if (($0_1 | 0) != ($1_1 | 0)) {
     break block
    }
    block1 : {
     if (!$0_1) {
      $3_1 = Math_fround(-0.0);
      break block1;
     }
     $6_1 = $0_1 & 3;
     block2 : {
      if ($0_1 >>> 0 < 4) {
       $3_1 = Math_fround(-0.0);
       break block2;
      }
      $8_1 = $0_1 & -4;
      $3_1 = Math_fround(-0.0);
      $0_1 = $5_1;
      $1_1 = $4_1;
      while (1) {
       $3_1 = Math_fround(Math_fround(Math_fround(Math_fround($3_1 + Math_fround(HEAPF32[$0_1 >> 2] * HEAPF32[$1_1 >> 2])) + Math_fround(HEAPF32[$0_1 + 4 >> 2] * HEAPF32[$1_1 + 4 >> 2])) + Math_fround(HEAPF32[$0_1 + 8 >> 2] * HEAPF32[$1_1 + 8 >> 2])) + Math_fround(HEAPF32[$0_1 + 12 >> 2] * HEAPF32[$1_1 + 12 >> 2]));
       $0_1 = $0_1 + 16 | 0;
       $1_1 = $1_1 + 16 | 0;
       $7_1 = $7_1 + 4 | 0;
       if (($8_1 | 0) != ($7_1 | 0)) {
        continue
       }
       break;
      };
      if (!$6_1) {
       break block1
      }
     }
     $1_1 = $7_1 << 2;
     $0_1 = $1_1 + $5_1 | 0;
     $1_1 = $1_1 + $4_1 | 0;
     while (1) {
      $3_1 = Math_fround($3_1 + Math_fround(HEAPF32[$0_1 >> 2] * HEAPF32[$1_1 >> 2]));
      $0_1 = $0_1 + 4 | 0;
      $1_1 = $1_1 + 4 | 0;
      $6_1 = $6_1 - 1 | 0;
      if ($6_1) {
       continue
      }
      break;
     };
    }
    global$0 = $2_1 + 16 | 0;
    return $3_1;
   }
   $30($2_1 + 8 | 0, $2_1 + 12 | 0, 1055008);
   wasm2js_trap();
  }
  $30($2_1 + 8 | 0, $2_1 + 12 | 0, 1055584);
  wasm2js_trap();
 }
 
 function $75($0_1, $1_1) {
  var $2_1 = Math_fround(0), $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 - 48 | 0;
  global$0 = $3_1;
  block3 : {
   block1 : {
    block : {
     if (HEAP32[$1_1 + 12 >> 2]) {
      if (!HEAP32[$1_1 + 8 >> 2]) {
       break block
      }
      block2 : {
       if (!(Math_fround(Math_abs(HEAPF32[HEAP32[$1_1 + 4 >> 2] >> 2])) < Math_fround(.8999999761581421))) {
        $4_1 = $82(12);
        if (!$4_1) {
         break block1
        }
        HEAP32[$4_1 >> 2] = 0;
        HEAP32[$4_1 + 4 >> 2] = 1065353216;
        break block2;
       }
       $4_1 = $82(12);
       if (!$4_1) {
        break block3
       }
       HEAP32[$4_1 >> 2] = 1065353216;
       HEAP32[$4_1 + 4 >> 2] = 0;
      }
      HEAP32[$4_1 + 8 >> 2] = 0;
      HEAP32[$3_1 + 44 >> 2] = 1;
      HEAP32[$3_1 + 36 >> 2] = 3;
      HEAP32[$3_1 + 40 >> 2] = 3;
      HEAP32[$3_1 + 32 >> 2] = $4_1;
      HEAP32[$3_1 + 28 >> 2] = 3;
      $23($3_1 + 8 | 0, $1_1, $3_1 + 28 | 0);
      $4($4_1, 12);
      $4_1 = HEAP32[$3_1 + 12 >> 2];
      block7 : {
       block4 : {
        $1_1 = HEAP32[$3_1 + 16 >> 2];
        if (!$1_1) {
         break block4
        }
        $6_1 = $1_1 & 3;
        block6 : {
         block5 : {
          if ($1_1 >>> 0 < 4) {
           $2_1 = Math_fround(-0.0);
           break block5;
          }
          $8_1 = $1_1 & -4;
          $2_1 = Math_fround(-0.0);
          $1_1 = $4_1;
          while (1) {
           $5_1 = $2_1;
           $2_1 = HEAPF32[$1_1 >> 2];
           $5_1 = Math_fround($5_1 + Math_fround($2_1 * $2_1));
           $2_1 = HEAPF32[$1_1 + 4 >> 2];
           $5_1 = Math_fround($5_1 + Math_fround($2_1 * $2_1));
           $2_1 = HEAPF32[$1_1 + 8 >> 2];
           $5_1 = Math_fround($5_1 + Math_fround($2_1 * $2_1));
           $2_1 = HEAPF32[$1_1 + 12 >> 2];
           $2_1 = Math_fround($5_1 + Math_fround($2_1 * $2_1));
           $1_1 = $1_1 + 16 | 0;
           $7_1 = $7_1 + 4 | 0;
           if (($8_1 | 0) != ($7_1 | 0)) {
            continue
           }
           break;
          };
          if (!$6_1) {
           break block6
          }
         }
         $1_1 = $4_1 + ($7_1 << 2) | 0;
         while (1) {
          $5_1 = $2_1;
          $2_1 = HEAPF32[$1_1 >> 2];
          $2_1 = Math_fround($5_1 + Math_fround($2_1 * $2_1));
          $1_1 = $1_1 + 4 | 0;
          $6_1 = $6_1 - 1 | 0;
          if ($6_1) {
           continue
          }
          break;
         };
        }
        if (Math_fround(Math_sqrt($2_1)) < Math_fround(1.000000013351432e-10)) {
         break block4
        }
        $1_1 = $3_1 + 28 | 0;
        $19($1_1, $3_1 + 8 | 0);
        $16($0_1, $1_1, Math_fround(3.1415927410125732));
        $0_1 = HEAP32[$3_1 + 28 >> 2];
        if (!$0_1) {
         break block7
        }
        $4(HEAP32[$3_1 + 32 >> 2], $0_1 << 2);
        break block7;
       }
       HEAP32[$0_1 + 8 >> 2] = 0;
       HEAP32[$0_1 + 12 >> 2] = 0;
       HEAP32[$0_1 >> 2] = 1065353216;
       HEAP32[$0_1 + 4 >> 2] = 0;
      }
      $0_1 = HEAP32[$3_1 + 8 >> 2];
      if ($0_1) {
       $4($4_1, $0_1 << 2)
      }
      global$0 = $3_1 + 48 | 0;
      return;
     }
     $21(1055447, 38, 1055488);
     wasm2js_trap();
    }
    $12(0, 0, 1055504);
    wasm2js_trap();
   }
   $2(4);
   wasm2js_trap();
  }
  $2(4);
  wasm2js_trap();
 }
 
 function $76($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = HEAP32[$0_1 + 4 >> 2];
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  $6_1 = HEAP32[$2_1 + 4 >> 2];
  $4_1 = HEAP32[$2_1 + 8 >> 2];
  $2_1 = HEAP32[$2_1 + 12 >> 2];
  block1 : {
   block5 : {
    block4 : {
     block3 : {
      block6 : {
       block2 : {
        block : {
         if (!(HEAP8[$0_1 + 20 | 0] & 1)) {
          if ($2_1) {
           break block
          }
          break block1;
         }
         if (!$2_1) {
          break block1
         }
         if (!$4_1) {
          break block2
         }
         if ($1_1 >>> 0 >= $3_1 >>> 0) {
          break block3
         }
         $7_1 = HEAP32[$0_1 + 16 >> 2];
         HEAPF64[($1_1 << 3) + $5_1 >> 3] = HEAPF32[$6_1 >> 2];
         $0_1 = 1;
         if (($2_1 | 0) == 1) {
          break block1
         }
         if (($4_1 | 0) == 1) {
          break block4
         }
         $0_1 = $1_1 + $7_1 | 0;
         if ($0_1 >>> 0 >= $3_1 >>> 0) {
          $1_1 = $0_1;
          break block3;
         }
         HEAPF64[($0_1 << 3) + $5_1 >> 3] = HEAPF32[$6_1 + 4 >> 2];
         $0_1 = 2;
         if (($2_1 | 0) == 2) {
          break block1
         }
         if (($4_1 | 0) == 2) {
          break block4
         }
         $1_1 = ($7_1 << 1) + $1_1 | 0;
         if ($3_1 >>> 0 <= $1_1 >>> 0) {
          break block3
         }
         break block5;
        }
        if ($4_1) {
         break block6
        }
       }
       $0_1 = 0;
       break block4;
      }
      $1_1 = Math_imul(HEAP32[$0_1 + 12 >> 2], $1_1);
      if ($3_1 >>> 0 <= $1_1 >>> 0) {
       break block3
      }
      HEAPF64[($1_1 << 3) + $5_1 >> 3] = HEAPF32[$6_1 >> 2];
      $0_1 = 1;
      if (($2_1 | 0) == 1) {
       break block1
      }
      if (($4_1 | 0) == 1) {
       break block4
      }
      $0_1 = $1_1 + 1 | 0;
      if ($0_1 >>> 0 >= $3_1 >>> 0) {
       $1_1 = $0_1;
       break block3;
      }
      HEAPF64[($0_1 << 3) + $5_1 >> 3] = HEAPF32[$6_1 + 4 >> 2];
      $0_1 = 2;
      if (($2_1 | 0) == 2) {
       break block1
      }
      if (($4_1 | 0) == 2) {
       break block4
      }
      $1_1 = $1_1 + 2 | 0;
      if ($3_1 >>> 0 > $1_1 >>> 0) {
       break block5
      }
     }
     $12($1_1, $3_1, 1055348);
     wasm2js_trap();
    }
    $12($0_1, $4_1, 1055504);
    wasm2js_trap();
   }
   HEAPF64[($1_1 << 3) + $5_1 >> 3] = HEAPF32[$6_1 + 8 >> 2];
   return;
  }
  $21(1055447, 38, 1055488);
  wasm2js_trap();
 }
 
 function $77($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  block1 : {
   $1_1 = HEAP32[$0_1 >> 2];
   if ($1_1 >>> 0 > 44739242) {
    $0_1 = $2_1 + 12 | 0
   } else {
    $3_1 = $1_1 << 1;
    $4_1 = $3_1 >>> 0 <= 4 ? 4 : $3_1;
    $3_1 = Math_imul($4_1, 24);
    block : {
     if ($1_1) {
      $1_1 = $3(HEAP32[$0_1 + 4 >> 2], Math_imul($1_1, 24), $3_1);
      break block;
     }
     $1_1 = $82($3_1);
    }
    if ($1_1) {
     break block1
    }
    HEAP32[$2_1 + 12 >> 2] = 8;
    $0_1 = $2_1 + 8 | 0;
   }
   HEAP32[$0_1 >> 2] = $3_1;
   $2(HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $78($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0);
  block : {
   block6 : {
    block5 : {
     block4 : {
      block3 : {
       block2 : {
        block1 : {
         $3_1 = $82(12);
         if ($3_1) {
          $4_1 = HEAP32[$1_1 + 28 >> 2];
          if (!$4_1) {
           break block
          }
          $5_1 = HEAP32[$1_1 + 24 >> 2];
          if (!$5_1) {
           break block1
          }
          $6_1 = HEAP32[$2_1 + 12 >> 2];
          if (!$6_1) {
           break block
          }
          $7_1 = HEAP32[$2_1 + 8 >> 2];
          if (!$7_1) {
           break block2
          }
          $1_1 = HEAP32[$1_1 + 20 >> 2];
          $2_1 = HEAP32[$2_1 + 4 >> 2];
          HEAPF32[$3_1 >> 2] = HEAPF32[$1_1 >> 2] - HEAPF32[$2_1 >> 2];
          if (($4_1 | 0) == 1) {
           break block
          }
          if (($5_1 | 0) == 1) {
           break block3
          }
          if (($6_1 | 0) == 1) {
           break block
          }
          if (($7_1 | 0) == 1) {
           break block4
          }
          HEAPF32[$3_1 + 4 >> 2] = HEAPF32[$1_1 + 4 >> 2] - HEAPF32[$2_1 + 4 >> 2];
          if ($4_1 >>> 0 <= 2) {
           break block
          }
          if ($5_1 >>> 0 <= 2) {
           break block5
          }
          if ($6_1 >>> 0 <= 2) {
           break block
          }
          if ($7_1 >>> 0 <= 2) {
           break block6
          }
          $8_1 = HEAPF32[$1_1 + 8 >> 2];
          HEAP32[$0_1 + 16 >> 2] = 1;
          HEAP32[$0_1 + 8 >> 2] = 3;
          HEAP32[$0_1 + 12 >> 2] = 3;
          HEAP32[$0_1 + 4 >> 2] = $3_1;
          HEAP32[$0_1 >> 2] = 3;
          HEAPF32[$3_1 + 8 >> 2] = $8_1 - HEAPF32[$2_1 + 8 >> 2];
          return;
         }
         $2(4);
         wasm2js_trap();
        }
        $12(0, 0, 1055504);
        wasm2js_trap();
       }
       $12(0, 0, 1055504);
       wasm2js_trap();
      }
      $12(1, 1, 1055504);
      wasm2js_trap();
     }
     $12(1, 1, 1055504);
     wasm2js_trap();
    }
    $12(2, 2, 1055504);
    wasm2js_trap();
   }
   $12(2, 2, 1055504);
   wasm2js_trap();
  }
  $21(1055447, 38, 1055488);
  wasm2js_trap();
 }
 
 function $79($0_1) {
  var $1_1 = 0;
  $1_1 = $82($0_1);
  block : {
   if (!$1_1) {
    break block
   }
   if (!(HEAPU8[$1_1 - 4 | 0] & 3)) {
    break block
   }
   if (!$0_1) {
    break block
   }
   $113($1_1, 0, $0_1);
  }
  return $1_1;
 }
 
 function $80($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP8[$1_1 + 15 | 0] = 0;
  block1 : {
   block : {
    $2_1 = $82(1);
    if ($2_1) {
     HEAP32[$0_1 >> 2] = $1_1 + 15;
     HEAP32[$0_1 + 4 >> 2] = 0;
     HEAP32[$0_1 + 8 >> 2] = $2_1;
     HEAP32[$0_1 + 12 >> 2] = 0;
     $0_1 = HEAP32[$2_1 - 4 >> 2];
     $3_1 = $0_1 & -8;
     $0_1 = $0_1 & 3;
     if ($3_1 >>> 0 < ($0_1 ? 5 : 9) >>> 0) {
      break block
     }
     if ($3_1 >>> 0 >= 41 ? $0_1 : 0) {
      break block1
     }
     $89($2_1);
     global$0 = $1_1 + 16 | 0;
     return;
    }
    $85();
    wasm2js_trap();
   }
   $21(1055800, 46, 1055848);
   wasm2js_trap();
  }
  $21(1055864, 46, 1055912);
  wasm2js_trap();
 }
 
 function $81($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = HEAP32[264244];
  HEAP32[264244] = $4_1 + 1;
  block : {
   if (($4_1 | 0) < 0) {
    break block
   }
   block1 : {
    if (!HEAPU8[1056948]) {
     HEAP8[1056948] = 1;
     HEAP32[264236] = HEAP32[264236] + 1;
     $0_1 = HEAP32[264243];
     if (($0_1 | 0) < 0) {
      break block
     }
     $1_1 = $0_1;
     $0_1 = $0_1 + 1 | 0;
     if (($1_1 | 0) <= ($0_1 | 0)) {
      break block1
     }
     $52();
     wasm2js_trap();
    }
    FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($3_1 + 8 | 0, $0_1);
    break block;
   }
   HEAP32[264243] = $0_1 - 1;
   HEAP8[1056948] = 0;
   if (!$2_1) {
    break block
   }
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $82($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  block14 : {
   block : {
    block1 : {
     block2 : {
      if ($0_1 >>> 0 >= 245) {
       $1_1 = (-48 - HEAP32[264230] & -9) - 3 | 0;
       if (($1_1 >>> 0 >= 4294967232 ? -64 : $1_1) >>> 0 <= $0_1 >>> 0) {
        break block
       }
       $1_1 = $0_1 + 11 | 0;
       $5_1 = $1_1 & -8;
       $8_1 = HEAP32[264220];
       if (!$8_1) {
        break block1
       }
       $7_1 = 31;
       if ($0_1 >>> 0 >= 16777205) {
        break block2
       }
       $0_1 = Math_clz32($1_1 >>> 8 | 0);
       $7_1 = (($5_1 >>> 38 - $0_1 & 1) - ($0_1 << 1) | 0) + 62 | 0;
       break block2;
      }
      block8 : {
       block10 : {
        block12 : {
         block4 : {
          block3 : {
           $2_1 = HEAP32[264219];
           $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
           $0_1 = $5_1 >>> 3 | 0;
           $1_1 = $2_1 >>> $0_1 | 0;
           if ($1_1 & 3) {
            $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
            $0_1 = $6_1 << 3;
            $4_1 = $0_1 + 1056612 | 0;
            $1_1 = HEAP32[$0_1 + 1056620 >> 2];
            $3_1 = HEAP32[$1_1 + 8 >> 2];
            if (($4_1 | 0) == ($3_1 | 0)) {
             break block3
            }
            HEAP32[$3_1 + 12 >> 2] = $4_1;
            HEAP32[$4_1 + 8 >> 2] = $3_1;
            break block4;
           }
           if (HEAPU32[264221] >= $5_1 >>> 0) {
            break block1
           }
           if (!$1_1) {
            $0_1 = HEAP32[264220];
            if (!$0_1) {
             break block1
            }
            $2_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 1056468 >> 2];
            $3_1 = (HEAP32[$2_1 + 4 >> 2] & -8) - $5_1 | 0;
            $1_1 = $2_1;
            while (1) {
             block5 : {
              $0_1 = HEAP32[$2_1 + 16 >> 2];
              if (!$0_1) {
               $0_1 = HEAP32[$2_1 + 20 >> 2];
               if (!$0_1) {
                break block5
               }
              }
              $4_1 = (HEAP32[$0_1 + 4 >> 2] & -8) - $5_1 | 0;
              $2_1 = $4_1 >>> 0 < $3_1 >>> 0;
              $3_1 = $2_1 ? $4_1 : $3_1;
              $1_1 = $2_1 ? $0_1 : $1_1;
              $2_1 = $0_1;
              continue;
             }
             break;
            };
            $7_1 = HEAP32[$1_1 + 24 >> 2];
            block7 : {
             block6 : {
              $0_1 = HEAP32[$1_1 + 12 >> 2];
              if (($1_1 | 0) == ($0_1 | 0)) {
               $0_1 = HEAP32[$1_1 + 20 >> 2];
               $2_1 = HEAP32[($0_1 ? 20 : 16) + $1_1 >> 2];
               if ($2_1) {
                break block6
               }
               $0_1 = 0;
               break block7;
              }
              $2_1 = HEAP32[$1_1 + 8 >> 2];
              HEAP32[$2_1 + 12 >> 2] = $0_1;
              HEAP32[$0_1 + 8 >> 2] = $2_1;
              break block7;
             }
             $4_1 = $0_1 ? $1_1 + 20 | 0 : $1_1 + 16 | 0;
             while (1) {
              $6_1 = $4_1;
              $0_1 = $2_1;
              $2_1 = HEAP32[$0_1 + 20 >> 2];
              $4_1 = $2_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
              $2_1 = HEAP32[($2_1 ? 20 : 16) + $0_1 >> 2];
              if ($2_1) {
               continue
              }
              break;
             };
             HEAP32[$6_1 >> 2] = 0;
            }
            if (!$7_1) {
             break block8
            }
            $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1056468 | 0;
            block9 : {
             if (HEAP32[$2_1 >> 2] != ($1_1 | 0)) {
              if (HEAP32[$7_1 + 16 >> 2] != ($1_1 | 0)) {
               HEAP32[$7_1 + 20 >> 2] = $0_1;
               if ($0_1) {
                break block9
               }
               break block8;
              }
              HEAP32[$7_1 + 16 >> 2] = $0_1;
              if ($0_1) {
               break block9
              }
              break block8;
             }
             HEAP32[$2_1 >> 2] = $0_1;
             if (!$0_1) {
              break block10
             }
            }
            HEAP32[$0_1 + 24 >> 2] = $7_1;
            $2_1 = HEAP32[$1_1 + 16 >> 2];
            if ($2_1) {
             HEAP32[$0_1 + 16 >> 2] = $2_1;
             HEAP32[$2_1 + 24 >> 2] = $0_1;
            }
            $2_1 = HEAP32[$1_1 + 20 >> 2];
            if (!$2_1) {
             break block8
            }
            HEAP32[$0_1 + 20 >> 2] = $2_1;
            HEAP32[$2_1 + 24 >> 2] = $0_1;
            break block8;
           }
           $4_1 = 2 << $0_1;
           $6_1 = __wasm_ctz_i32((0 - $4_1 | $4_1) & $1_1 << $0_1);
           $1_1 = $6_1 << 3;
           $4_1 = $1_1 + 1056612 | 0;
           $0_1 = HEAP32[$1_1 + 1056620 >> 2];
           $3_1 = HEAP32[$0_1 + 8 >> 2];
           block11 : {
            if (($4_1 | 0) != ($3_1 | 0)) {
             HEAP32[$3_1 + 12 >> 2] = $4_1;
             HEAP32[$4_1 + 8 >> 2] = $3_1;
             break block11;
            }
            (wasm2js_i32$0 = 1056876, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $2_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
           }
           HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
           $3_1 = $1_1 - $5_1 | 0;
           HEAP32[$0_1 + $1_1 >> 2] = $3_1;
           $6_1 = $0_1 + $5_1 | 0;
           HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
           $2_1 = HEAP32[264221];
           if (!$2_1) {
            break block12
           }
           $1_1 = HEAP32[264223];
           $4_1 = HEAP32[264219];
           $5_1 = 1 << ($2_1 >>> 3);
           block13 : {
            if (!($4_1 & $5_1)) {
             HEAP32[264219] = $4_1 | $5_1;
             $5_1 = ($2_1 & -8) + 1056612 | 0;
             $4_1 = $5_1;
             break block13;
            }
            $2_1 = $2_1 & -8;
            $4_1 = $2_1 + 1056612 | 0;
            $5_1 = HEAP32[$2_1 + 1056620 >> 2];
           }
           HEAP32[$4_1 + 8 >> 2] = $1_1;
           HEAP32[$5_1 + 12 >> 2] = $1_1;
           HEAP32[$1_1 + 12 >> 2] = $4_1;
           HEAP32[$1_1 + 8 >> 2] = $5_1;
           break block12;
          }
          (wasm2js_i32$0 = 1056876, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $2_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
         }
         HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
         $0_1 = $0_1 + $1_1 | 0;
         HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
         return $1_1 + 8 | 0;
        }
        HEAP32[264223] = $6_1;
        HEAP32[264221] = $3_1;
        break block14;
       }
       (wasm2js_i32$0 = 1056880, wasm2js_i32$1 = HEAP32[264220] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
      }
      block17 : {
       block15 : {
        if ($3_1 >>> 0 >= 16) {
         HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
         $6_1 = $1_1 + $5_1 | 0;
         HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
         HEAP32[$3_1 + $6_1 >> 2] = $3_1;
         $2_1 = HEAP32[264221];
         if (!$2_1) {
          break block15
         }
         $0_1 = HEAP32[264223];
         $4_1 = HEAP32[264219];
         $7_1 = 1 << ($2_1 >>> 3);
         block16 : {
          if (!($4_1 & $7_1)) {
           HEAP32[264219] = $4_1 | $7_1;
           $4_1 = ($2_1 & -8) + 1056612 | 0;
           $2_1 = $4_1;
           break block16;
          }
          $4_1 = $2_1 & -8;
          $2_1 = $4_1 + 1056612 | 0;
          $4_1 = HEAP32[$4_1 + 1056620 >> 2];
         }
         HEAP32[$2_1 + 8 >> 2] = $0_1;
         HEAP32[$4_1 + 12 >> 2] = $0_1;
         HEAP32[$0_1 + 12 >> 2] = $2_1;
         HEAP32[$0_1 + 8 >> 2] = $4_1;
         break block15;
        }
        $0_1 = $3_1 + $5_1 | 0;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
        $0_1 = $0_1 + $1_1 | 0;
        HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
        break block17;
       }
       HEAP32[264223] = $6_1;
       HEAP32[264221] = $3_1;
      }
      $3_1 = $1_1 + 8 | 0;
      if (!$3_1) {
       break block1
      }
      break block;
     }
     $3_1 = 0 - $5_1 | 0;
     $1_1 = HEAP32[($7_1 << 2) + 1056468 >> 2];
     block21 : {
      block20 : {
       block18 : {
        if (!$1_1) {
         $0_1 = 0;
         break block18;
        }
        $4_1 = $5_1 << (($7_1 | 0) != 31 ? 25 - ($7_1 >>> 1 | 0) | 0 : 0);
        $0_1 = 0;
        while (1) {
         block19 : {
          $6_1 = HEAP32[$1_1 + 4 >> 2] & -8;
          if ($6_1 >>> 0 < $5_1 >>> 0) {
           break block19
          }
          $6_1 = $6_1 - $5_1 | 0;
          if ($6_1 >>> 0 >= $3_1 >>> 0) {
           break block19
          }
          $2_1 = $1_1;
          $3_1 = $6_1;
          if ($3_1) {
           break block19
          }
          $3_1 = 0;
          $0_1 = $1_1;
          break block20;
         }
         $6_1 = HEAP32[$1_1 + 20 >> 2];
         $1_1 = HEAP32[(($4_1 >>> 29 & 4) + $1_1 | 0) + 16 >> 2];
         $0_1 = $6_1 ? (($6_1 | 0) != ($1_1 | 0) ? $6_1 : $0_1) : $0_1;
         $4_1 = $4_1 << 1;
         if ($1_1) {
          continue
         }
         break;
        };
       }
       if (!($0_1 | $2_1)) {
        $2_1 = 0;
        $0_1 = 2 << $7_1;
        $0_1 = (0 - $0_1 | $0_1) & $8_1;
        if (!$0_1) {
         break block1
        }
        $0_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 1056468 >> 2];
       }
       if (!$0_1) {
        break block21
       }
      }
      while (1) {
       $6_1 = HEAP32[$0_1 + 4 >> 2] & -8;
       $4_1 = $6_1 - $5_1 | 0;
       $7_1 = $3_1 >>> 0 > $4_1 >>> 0 ? $4_1 : $3_1;
       $1_1 = HEAP32[$0_1 + 16 >> 2];
       if (!$1_1) {
        $1_1 = HEAP32[$0_1 + 20 >> 2]
       }
       $0_1 = $3_1 >>> 0 <= $4_1 >>> 0 ? $2_1 : $0_1;
       $4_1 = $5_1 >>> 0 > $6_1 >>> 0;
       $3_1 = $4_1 ? $3_1 : $7_1;
       $2_1 = $4_1 ? $2_1 : $0_1;
       $0_1 = $1_1;
       if ($0_1) {
        continue
       }
       break;
      };
     }
     if (!$2_1) {
      break block1
     }
     $0_1 = HEAP32[264221];
     if ($0_1 >>> 0 >= $5_1 >>> 0 & $0_1 - $5_1 >>> 0 <= $3_1 >>> 0) {
      break block1
     }
     $7_1 = HEAP32[$2_1 + 24 >> 2];
     block23 : {
      block22 : {
       $0_1 = HEAP32[$2_1 + 12 >> 2];
       if (($2_1 | 0) == ($0_1 | 0)) {
        $0_1 = HEAP32[$2_1 + 20 >> 2];
        $1_1 = HEAP32[($0_1 ? 20 : 16) + $2_1 >> 2];
        if ($1_1) {
         break block22
        }
        $0_1 = 0;
        break block23;
       }
       $1_1 = HEAP32[$2_1 + 8 >> 2];
       HEAP32[$1_1 + 12 >> 2] = $0_1;
       HEAP32[$0_1 + 8 >> 2] = $1_1;
       break block23;
      }
      $4_1 = $0_1 ? $2_1 + 20 | 0 : $2_1 + 16 | 0;
      while (1) {
       $6_1 = $4_1;
       $0_1 = $1_1;
       $1_1 = HEAP32[$0_1 + 20 >> 2];
       $4_1 = $1_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
       $1_1 = HEAP32[($1_1 ? 20 : 16) + $0_1 >> 2];
       if ($1_1) {
        continue
       }
       break;
      };
      HEAP32[$6_1 >> 2] = 0;
     }
     block24 : {
      if (!$7_1) {
       break block24
      }
      block26 : {
       $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1056468 | 0;
       block25 : {
        if (HEAP32[$1_1 >> 2] != ($2_1 | 0)) {
         if (HEAP32[$7_1 + 16 >> 2] != ($2_1 | 0)) {
          HEAP32[$7_1 + 20 >> 2] = $0_1;
          if ($0_1) {
           break block25
          }
          break block24;
         }
         HEAP32[$7_1 + 16 >> 2] = $0_1;
         if ($0_1) {
          break block25
         }
         break block24;
        }
        HEAP32[$1_1 >> 2] = $0_1;
        if (!$0_1) {
         break block26
        }
       }
       HEAP32[$0_1 + 24 >> 2] = $7_1;
       $1_1 = HEAP32[$2_1 + 16 >> 2];
       if ($1_1) {
        HEAP32[$0_1 + 16 >> 2] = $1_1;
        HEAP32[$1_1 + 24 >> 2] = $0_1;
       }
       $1_1 = HEAP32[$2_1 + 20 >> 2];
       if (!$1_1) {
        break block24
       }
       HEAP32[$0_1 + 20 >> 2] = $1_1;
       HEAP32[$1_1 + 24 >> 2] = $0_1;
       break block24;
      }
      (wasm2js_i32$0 = 1056880, wasm2js_i32$1 = HEAP32[264220] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block27 : {
      if ($3_1 >>> 0 >= 16) {
       HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
       $0_1 = $2_1 + $5_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
       HEAP32[$0_1 + $3_1 >> 2] = $3_1;
       if ($3_1 >>> 0 >= 256) {
        $102($0_1, $3_1);
        break block27;
       }
       $1_1 = HEAP32[264219];
       $4_1 = 1 << ($3_1 >>> 3);
       block28 : {
        if (!($1_1 & $4_1)) {
         HEAP32[264219] = $1_1 | $4_1;
         $3_1 = ($3_1 & 248) + 1056612 | 0;
         $1_1 = $3_1;
         break block28;
        }
        $4_1 = $3_1 & 248;
        $1_1 = $4_1 + 1056612 | 0;
        $3_1 = HEAP32[$4_1 + 1056620 >> 2];
       }
       HEAP32[$1_1 + 8 >> 2] = $0_1;
       HEAP32[$3_1 + 12 >> 2] = $0_1;
       HEAP32[$0_1 + 12 >> 2] = $1_1;
       HEAP32[$0_1 + 8 >> 2] = $3_1;
       break block27;
      }
      $0_1 = $3_1 + $5_1 | 0;
      HEAP32[$2_1 + 4 >> 2] = $0_1 | 3;
      $0_1 = $0_1 + $2_1 | 0;
      HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
     }
     $3_1 = $2_1 + 8 | 0;
     if ($3_1) {
      break block
     }
    }
    block30 : {
     block29 : {
      $1_1 = HEAP32[264221];
      if ($1_1 >>> 0 < $5_1 >>> 0) {
       $0_1 = HEAP32[264222];
       if ($0_1 >>> 0 <= $5_1 >>> 0) {
        $3_1 = 0;
        $0_1 = HEAP32[264230];
        $0_1 = ($0_1 + $5_1 | 0) + 47 & 0 - $0_1;
        if (!$0_1) {
         break block29
        }
        $2_1 = HEAPU8[1056940];
        HEAP8[1056940] = 1;
        $1_1 = 1056992;
        if ($0_1 >>> 0 > 57120) {
         break block29
        }
        if ($2_1) {
         break block29
        }
        $2_1 = 57120;
        break block30;
       }
       $1_1 = $0_1 - $5_1 | 0;
       HEAP32[264222] = $1_1;
       $0_1 = HEAP32[264224];
       $2_1 = $0_1 + $5_1 | 0;
       HEAP32[264224] = $2_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $3_1 = $0_1 + 8 | 0;
       break block;
      }
      $0_1 = HEAP32[264223];
      $2_1 = $1_1 - $5_1 | 0;
      block31 : {
       if ($2_1 >>> 0 <= 15) {
        HEAP32[264223] = 0;
        HEAP32[264221] = 0;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
        $1_1 = $0_1 + $1_1 | 0;
        HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
        break block31;
       }
       HEAP32[264221] = $2_1;
       $4_1 = $0_1 + $5_1 | 0;
       HEAP32[264223] = $4_1;
       HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $2_1;
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
      }
      break block14;
     }
     $0_1 = ($0_1 >>> 16 | 0) + (($0_1 & 65535) != 0) | 0;
     $1_1 = __wasm_memory_grow($0_1 | 0);
     if (($1_1 | 0) == -1) {
      break block
     }
     $1_1 = $1_1 << 16;
     if (!$1_1) {
      break block
     }
     $0_1 = $0_1 << 16;
     $2_1 = (0 - $0_1 | 0) == ($1_1 | 0) ? $0_1 - 16 | 0 : $0_1;
    }
    $0_1 = $2_1 + HEAP32[264225] | 0;
    HEAP32[264225] = $0_1;
    $4_1 = HEAP32[264226];
    HEAP32[264226] = $0_1 >>> 0 < $4_1 >>> 0 ? $4_1 : $0_1;
    block44 : {
     block35 : {
      block42 : {
       block34 : {
        block41 : {
         block40 : {
          block36 : {
           block33 : {
            block32 : {
             $4_1 = HEAP32[264224];
             if ($4_1) {
              $0_1 = 1056596;
              while (1) {
               $3_1 = HEAP32[$0_1 >> 2];
               $6_1 = HEAP32[$0_1 + 4 >> 2];
               if (($3_1 + $6_1 | 0) == ($1_1 | 0)) {
                break block32
               }
               $0_1 = HEAP32[$0_1 + 8 >> 2];
               if ($0_1) {
                continue
               }
               break;
              };
              break block33;
             }
             $0_1 = HEAP32[264228];
             if (!$0_1) {
              break block34
             }
             if ($0_1 >>> 0 > $1_1 >>> 0) {
              break block34
             }
             break block35;
            }
            if ($1_1 >>> 0 <= $4_1 >>> 0) {
             break block33
            }
            if ($3_1 >>> 0 > $4_1 >>> 0) {
             break block33
            }
            if (!HEAP32[$0_1 + 12 >> 2]) {
             break block36
            }
           }
           $0_1 = HEAP32[264228];
           HEAP32[264228] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
           $3_1 = $1_1 + $2_1 | 0;
           $0_1 = 1056596;
           block39 : {
            block38 : {
             block37 : {
              while (1) {
               $6_1 = HEAP32[$0_1 >> 2];
               if (($6_1 | 0) != ($3_1 | 0)) {
                $0_1 = HEAP32[$0_1 + 8 >> 2];
                if ($0_1) {
                 continue
                }
                break block37;
               }
               break;
              };
              if (!HEAP32[$0_1 + 12 >> 2]) {
               break block38
              }
             }
             $0_1 = 1056596;
             while (1) {
              $3_1 = HEAP32[$0_1 >> 2];
              if ($3_1 >>> 0 <= $4_1 >>> 0) {
               $6_1 = $3_1 + HEAP32[$0_1 + 4 >> 2] | 0;
               if ($6_1 >>> 0 > $4_1 >>> 0) {
                break block39
               }
              }
              $0_1 = HEAP32[$0_1 + 8 >> 2];
              continue;
             };
            }
            HEAP32[$0_1 >> 2] = $1_1;
            HEAP32[$0_1 + 4 >> 2] = $2_1 + HEAP32[$0_1 + 4 >> 2];
            $4_1 = ($1_1 + 15 & -8) - 8 | 0;
            HEAP32[$4_1 + 4 >> 2] = $5_1 | 3;
            $2_1 = ($6_1 + 15 & -8) - 8 | 0;
            $0_1 = $4_1 + $5_1 | 0;
            $3_1 = $2_1 - $0_1 | 0;
            if (HEAP32[264224] == ($2_1 | 0)) {
             break block40
            }
            if (HEAP32[264223] == ($2_1 | 0)) {
             break block41
            }
            $5_1 = HEAP32[$2_1 + 4 >> 2];
            if (($5_1 & 3) == 1) {
             $1_1 = $5_1 & -8;
             $103($2_1, $1_1);
             $2_1 = $1_1 + $2_1 | 0;
             $5_1 = HEAP32[$2_1 + 4 >> 2];
             $3_1 = $1_1 + $3_1 | 0;
            }
            HEAP32[$2_1 + 4 >> 2] = $5_1 & -2;
            HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
            HEAP32[$0_1 + $3_1 >> 2] = $3_1;
            if ($3_1 >>> 0 >= 256) {
             $102($0_1, $3_1);
             break block42;
            }
            $1_1 = HEAP32[264219];
            $2_1 = 1 << ($3_1 >>> 3);
            block43 : {
             if (!($1_1 & $2_1)) {
              HEAP32[264219] = $1_1 | $2_1;
              $3_1 = ($3_1 & 248) + 1056612 | 0;
              $5_1 = $3_1;
              break block43;
             }
             $1_1 = $3_1 & 248;
             $5_1 = $1_1 + 1056612 | 0;
             $3_1 = HEAP32[$1_1 + 1056620 >> 2];
            }
            HEAP32[$5_1 + 8 >> 2] = $0_1;
            HEAP32[$3_1 + 12 >> 2] = $0_1;
            HEAP32[$0_1 + 12 >> 2] = $5_1;
            HEAP32[$0_1 + 8 >> 2] = $3_1;
            break block42;
           }
           $0_1 = $1_1 + 15 & -8;
           $3_1 = $0_1 - 8 | 0;
           HEAP32[264224] = $3_1;
           $9_1 = $1_1 - $0_1 | 0;
           $0_1 = $2_1 - 40 | 0;
           $7_1 = ($9_1 + $0_1 | 0) + 8 | 0;
           HEAP32[264222] = $7_1;
           HEAP32[$3_1 + 4 >> 2] = $7_1 | 1;
           HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
           HEAP32[264227] = 2097152;
           $0_1 = ($6_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $4_1 + 16 >>> 0 ? $4_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $7_1 = HEAP32[264149];
           $8_1 = HEAP32[264150];
           $9_1 = HEAP32[264152];
           $0_1 = $3_1 + 16 | 0;
           HEAP32[$0_1 >> 2] = HEAP32[264151];
           HEAP32[$0_1 + 4 >> 2] = $9_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $7_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[264150] = $2_1;
           HEAP32[264149] = $1_1;
           HEAP32[264151] = $0_1;
           HEAP32[264152] = 0;
           $0_1 = $3_1 + 28 | 0;
           while (1) {
            HEAP32[$0_1 >> 2] = 7;
            $0_1 = $0_1 + 4 | 0;
            if ($6_1 >>> 0 > $0_1 >>> 0) {
             continue
            }
            break;
           };
           if (($3_1 | 0) == ($4_1 | 0)) {
            break block44
           }
           HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] & -2;
           $0_1 = $3_1 - $4_1 | 0;
           HEAP32[$4_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$3_1 >> 2] = $0_1;
           if ($0_1 >>> 0 >= 256) {
            $102($4_1, $0_1);
            break block44;
           }
           $1_1 = HEAP32[264219];
           $2_1 = 1 << ($0_1 >>> 3);
           block45 : {
            if (!($1_1 & $2_1)) {
             HEAP32[264219] = $1_1 | $2_1;
             $0_1 = ($0_1 & 248) + 1056612 | 0;
             $2_1 = $0_1;
             break block45;
            }
            $0_1 = $0_1 & 248;
            $2_1 = $0_1 + 1056612 | 0;
            $0_1 = HEAP32[$0_1 + 1056620 >> 2];
           }
           HEAP32[$2_1 + 8 >> 2] = $4_1;
           HEAP32[$0_1 + 12 >> 2] = $4_1;
           HEAP32[$4_1 + 12 >> 2] = $2_1;
           HEAP32[$4_1 + 8 >> 2] = $0_1;
           break block44;
          }
          HEAP32[$0_1 + 4 >> 2] = $2_1 + $6_1;
          $0_1 = HEAP32[264224];
          $1_1 = $0_1 + 15 & -8;
          $4_1 = $1_1 - 8 | 0;
          HEAP32[264224] = $4_1;
          $6_1 = $0_1 - $1_1 | 0;
          $1_1 = $2_1 + HEAP32[264222] | 0;
          $2_1 = ($6_1 + $1_1 | 0) + 8 | 0;
          HEAP32[264222] = $2_1;
          HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
          HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
          HEAP32[264227] = 2097152;
          break block44;
         }
         HEAP32[264224] = $0_1;
         $1_1 = HEAP32[264222] + $3_1 | 0;
         HEAP32[264222] = $1_1;
         HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
         break block42;
        }
        HEAP32[264223] = $0_1;
        $1_1 = HEAP32[264221] + $3_1 | 0;
        HEAP32[264221] = $1_1;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$0_1 + $1_1 >> 2] = $1_1;
        break block42;
       }
       HEAP32[264228] = $1_1;
       break block35;
      }
      return $4_1 + 8 | 0;
     }
     HEAP32[264150] = $2_1;
     HEAP32[264149] = $1_1;
     HEAP32[264156] = 1056612;
     HEAP32[264158] = 1056620;
     HEAP32[264155] = 1056612;
     HEAP32[264160] = 1056628;
     HEAP32[264157] = 1056620;
     HEAP32[264162] = 1056636;
     HEAP32[264159] = 1056628;
     HEAP32[264164] = 1056644;
     HEAP32[264161] = 1056636;
     HEAP32[264166] = 1056652;
     HEAP32[264163] = 1056644;
     HEAP32[264168] = 1056660;
     HEAP32[264165] = 1056652;
     HEAP32[264170] = 1056668;
     HEAP32[264167] = 1056660;
     $0_1 = HEAP32[264231];
     HEAP32[264229] = $0_1 ? $0_1 : -1;
     HEAP32[264152] = 0;
     HEAP32[264172] = 1056676;
     HEAP32[264169] = 1056668;
     HEAP32[264171] = 1056676;
     HEAP32[264174] = 1056684;
     HEAP32[264173] = 1056684;
     HEAP32[264176] = 1056692;
     HEAP32[264175] = 1056692;
     HEAP32[264178] = 1056700;
     HEAP32[264177] = 1056700;
     HEAP32[264180] = 1056708;
     HEAP32[264179] = 1056708;
     HEAP32[264182] = 1056716;
     HEAP32[264181] = 1056716;
     HEAP32[264184] = 1056724;
     HEAP32[264186] = 1056732;
     HEAP32[264183] = 1056724;
     HEAP32[264185] = 1056732;
     HEAP32[264188] = 1056740;
     HEAP32[264190] = 1056748;
     HEAP32[264187] = 1056740;
     HEAP32[264189] = 1056748;
     HEAP32[264192] = 1056756;
     HEAP32[264191] = 1056756;
     HEAP32[264194] = 1056764;
     HEAP32[264193] = 1056764;
     HEAP32[264196] = 1056772;
     HEAP32[264195] = 1056772;
     HEAP32[264198] = 1056780;
     HEAP32[264197] = 1056780;
     HEAP32[264200] = 1056788;
     HEAP32[264199] = 1056788;
     HEAP32[264202] = 1056796;
     HEAP32[264201] = 1056796;
     HEAP32[264204] = 1056804;
     HEAP32[264203] = 1056804;
     HEAP32[264206] = 1056812;
     HEAP32[264208] = 1056820;
     HEAP32[264205] = 1056812;
     HEAP32[264210] = 1056828;
     HEAP32[264207] = 1056820;
     HEAP32[264212] = 1056836;
     HEAP32[264209] = 1056828;
     HEAP32[264214] = 1056844;
     HEAP32[264211] = 1056836;
     HEAP32[264216] = 1056852;
     HEAP32[264213] = 1056844;
     HEAP32[264218] = 1056860;
     HEAP32[264215] = 1056852;
     $0_1 = $1_1 + 15 & -8;
     $4_1 = $0_1 - 8 | 0;
     HEAP32[264224] = $4_1;
     HEAP32[264217] = 1056860;
     $6_1 = $1_1 - $0_1 | 0;
     $0_1 = $2_1 - 40 | 0;
     $2_1 = ($6_1 + $0_1 | 0) + 8 | 0;
     HEAP32[264222] = $2_1;
     HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
     HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
     HEAP32[264227] = 2097152;
    }
    $3_1 = 0;
    $0_1 = HEAP32[264222];
    if ($0_1 >>> 0 <= $5_1 >>> 0) {
     break block
    }
    $1_1 = $0_1 - $5_1 | 0;
    HEAP32[264222] = $1_1;
    $0_1 = HEAP32[264224];
    $2_1 = $5_1 + $0_1 | 0;
    HEAP32[264224] = $2_1;
    HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
    HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
    break block14;
   }
   return $3_1;
  }
  return $0_1 + 8 | 0;
 }
 
 function $83($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $84($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263945];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[263944];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263943];
  HEAP32[$0_1 >> 2] = HEAP32[263942];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $85() {
  HEAP8[1056980] = 1;
  wasm2js_trap();
 }
 
 function $86($0_1) {
  $87($0_1);
  wasm2js_trap();
 }
 
 function $87($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $3_1 = HEAP32[$2_1 + 4 >> 2];
  if ($3_1 & 1) {
   $2_1 = HEAP32[$2_1 >> 2];
   HEAP32[$1_1 + 4 >> 2] = $3_1 >>> 1;
   HEAP32[$1_1 >> 2] = $2_1;
   $81($1_1, 1055712, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
   wasm2js_trap();
  }
  HEAP32[$1_1 >> 2] = -1;
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  $81($1_1, 1055740, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
  wasm2js_trap();
 }
 
 function $88($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_trap();
 }
 
 function $89($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $1_1 = $0_1 - 8 | 0;
  $3_1 = HEAP32[$0_1 - 4 >> 2];
  $0_1 = $3_1 & -8;
  $2_1 = $1_1 + $0_1 | 0;
  block1 : {
   block : {
    if ($3_1 & 1) {
     break block
    }
    if (!($3_1 & 2)) {
     break block1
    }
    $3_1 = HEAP32[$1_1 >> 2];
    $0_1 = $3_1 + $0_1 | 0;
    $1_1 = $1_1 - $3_1 | 0;
    if (($1_1 | 0) == HEAP32[264223]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[264221] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $103($1_1, $3_1);
   }
   block7 : {
    block8 : {
     block3 : {
      block6 : {
       block5 : {
        block2 : {
         $3_1 = HEAP32[$2_1 + 4 >> 2];
         block4 : {
          if (!($3_1 & 2)) {
           if (($2_1 | 0) == HEAP32[264224]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[264223]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $103($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[264223] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[264221] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $102($1_1, $0_1);
         $1_1 = 0;
         $0_1 = HEAP32[264229] - 1 | 0;
         HEAP32[264229] = $0_1;
         if (!$0_1) {
          break block6
         }
         break block1;
        }
        HEAP32[264224] = $1_1;
        $0_1 = HEAP32[264222] + $0_1 | 0;
        HEAP32[264222] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[264223] == ($1_1 | 0)) {
         HEAP32[264221] = 0;
         HEAP32[264223] = 0;
        }
        $3_1 = HEAP32[264227];
        if ($3_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $1_1 = HEAP32[264230];
        if ((-48 - $1_1 & -9) == 3) {
         break block1
        }
        $2_1 = HEAP32[264224];
        if (!$2_1) {
         break block1
        }
        $0_1 = 0;
        $4_1 = HEAP32[264222];
        if ($4_1 >>> 0 < 41) {
         break block7
        }
        if (!$1_1) {
         break block8
        }
        $1_1 = 1056596;
        while (1) {
         $5_1 = HEAP32[$1_1 >> 2];
         if ($2_1 >>> 0 >= $5_1 >>> 0 & $2_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $5_1 >>> 0) {
          break block7
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       $2_1 = HEAP32[264219];
       $3_1 = 1 << ($0_1 >>> 3);
       block9 : {
        if (!($2_1 & $3_1)) {
         HEAP32[264219] = $2_1 | $3_1;
         $0_1 = ($0_1 & 248) + 1056612 | 0;
         $2_1 = $0_1;
         break block9;
        }
        $0_1 = $0_1 & 248;
        $2_1 = $0_1 + 1056612 | 0;
        $0_1 = HEAP32[$0_1 + 1056620 >> 2];
       }
       HEAP32[$2_1 + 8 >> 2] = $1_1;
       HEAP32[$0_1 + 12 >> 2] = $1_1;
       HEAP32[$1_1 + 12 >> 2] = $2_1;
       HEAP32[$1_1 + 8 >> 2] = $0_1;
       return;
      }
      $0_1 = HEAP32[264151];
      if ($0_1) {
       while (1) {
        $1_1 = $1_1 + 1 | 0;
        $0_1 = HEAP32[$0_1 + 8 >> 2];
        if ($0_1) {
         continue
        }
        break;
       }
      }
      $0_1 = HEAP32[264231];
      HEAP32[264229] = $0_1 ? ($0_1 >>> 0 < $1_1 >>> 0 ? $1_1 : $0_1) : -1;
      return;
     }
     HEAP32[264223] = $1_1;
     $0_1 = HEAP32[264221] + $0_1 | 0;
     HEAP32[264221] = $0_1;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $0_1;
     return;
    }
    $53(1055928);
    wasm2js_trap();
   }
   $1_1 = HEAP32[264151];
   if ($1_1) {
    while (1) {
     $0_1 = $0_1 + 1 | 0;
     $1_1 = HEAP32[$1_1 + 8 >> 2];
     if ($1_1) {
      continue
     }
     break;
    }
   }
   $1_1 = HEAP32[264231];
   HEAP32[264229] = $1_1 ? ($0_1 >>> 0 > $1_1 >>> 0 ? $0_1 : $1_1) : -1;
   if ($3_1 >>> 0 >= $4_1 >>> 0) {
    break block1
   }
   HEAP32[264227] = -1;
  }
 }
 
 function $90($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $41(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $91($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  if (HEAP32[$1_1 >> 2] == -1) {
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$2_1 + 24 >> 2] = 0;
   HEAP32[$2_1 + 16 >> 2] = 0;
   HEAP32[$2_1 + 20 >> 2] = 1;
   $3_1 = HEAP32[$3_1 >> 2];
   $41($2_1 + 16 | 0, 1055688, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
   $4_1 = HEAP32[$2_1 + 24 >> 2];
   HEAP32[$2_1 + 8 >> 2] = $4_1;
   $5_1 = HEAP32[$2_1 + 20 >> 2];
   $3_1 = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$2_1 >> 2] = $3_1;
   HEAP32[$2_1 + 4 >> 2] = $5_1;
   HEAP32[$1_1 + 8 >> 2] = $4_1;
   HEAP32[$1_1 >> 2] = $3_1;
   HEAP32[$1_1 + 4 >> 2] = $5_1;
  }
  $3_1 = HEAP32[$1_1 + 8 >> 2];
  HEAP32[$1_1 + 8 >> 2] = 0;
  $5_1 = HEAP32[$1_1 >> 2];
  $4_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$1_1 >> 2] = 0;
  HEAP32[$1_1 + 4 >> 2] = 1;
  HEAP32[$2_1 + 24 >> 2] = $3_1;
  HEAP32[$2_1 + 16 >> 2] = $5_1;
  HEAP32[$2_1 + 20 >> 2] = $4_1;
  $1_1 = $82(12);
  if (!$1_1) {
   $85();
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $3_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1056004;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $92($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  if (HEAP32[$1_1 >> 2] == -1) {
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$2_1 + 28 >> 2] = 0;
   HEAP32[$2_1 + 20 >> 2] = 0;
   HEAP32[$2_1 + 24 >> 2] = 1;
   $3_1 = HEAP32[$3_1 >> 2];
   $41($2_1 + 20 | 0, 1055688, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
   $4_1 = HEAP32[$2_1 + 28 >> 2];
   HEAP32[$2_1 + 16 >> 2] = $4_1;
   $3_1 = HEAP32[$2_1 + 24 >> 2];
   $5_1 = HEAP32[$2_1 + 20 >> 2];
   HEAP32[$2_1 + 8 >> 2] = $5_1;
   HEAP32[$2_1 + 12 >> 2] = $3_1;
   HEAP32[$1_1 + 8 >> 2] = $4_1;
   HEAP32[$1_1 >> 2] = $5_1;
   HEAP32[$1_1 + 4 >> 2] = $3_1;
  }
  HEAP32[$0_1 + 4 >> 2] = 1056004;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $93($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $2(0);
   wasm2js_trap();
  }
  $1_1 = 0;
  $5_1 = $3_1 + 12 | 0;
  block1 : {
   $4_1 = HEAP32[$0_1 >> 2];
   $6_1 = $4_1 << 1;
   $2_1 = $2_1 >>> 0 < $6_1 >>> 0 ? $6_1 : $2_1;
   $2_1 = $2_1 >>> 0 <= 8 ? 8 : $2_1;
   if (($2_1 | 0) >= 0) {
    block : {
     if ($4_1) {
      $1_1 = $3(HEAP32[$0_1 + 4 >> 2], $4_1, $2_1);
      break block;
     }
     $1_1 = $82($2_1);
    }
    if ($1_1) {
     break block1
    }
    HEAP32[$3_1 + 12 >> 2] = 1;
    $5_1 = $3_1 + 8 | 0;
    $1_1 = $2_1;
   }
   HEAP32[$5_1 >> 2] = $1_1;
   $2(HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $94($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263949];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[263948];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263947];
  HEAP32[$0_1 >> 2] = HEAP32[263946];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $95($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $93($0_1, $3_1, $2_1);
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block;
    }
    if (!$2_1) {
     break block1
    }
   }
   $112(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $96($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = HEAP32[$0_1 + 8 >> 2];
  $3_1 = 1;
  block : {
   if ($1_1 >>> 0 < 128) {
    break block
   }
   $3_1 = 2;
   if ($1_1 >>> 0 < 2048) {
    break block
   }
   $3_1 = $1_1 >>> 0 < 65536 ? 3 : 4;
  }
  if ($3_1 >>> 0 > HEAP32[$0_1 >> 2] - $5_1 >>> 0) {
   $93($0_1, $5_1, $3_1)
  }
  $2_1 = HEAP32[$0_1 + 4 >> 2] + $5_1 | 0;
  block1 : {
   if ($1_1 >>> 0 >= 128) {
    $6_1 = $1_1 & 63 | -128;
    $4_1 = $1_1 >>> 6 | 0;
    if ($1_1 >>> 0 < 2048) {
     HEAP8[$2_1 + 1 | 0] = $6_1;
     HEAP8[$2_1 | 0] = $4_1 | 192;
     break block1;
    }
    $7_1 = $1_1 >>> 12 | 0;
    $4_1 = $4_1 & 63 | -128;
    if ($1_1 >>> 0 <= 65535) {
     HEAP8[$2_1 + 2 | 0] = $6_1;
     HEAP8[$2_1 + 1 | 0] = $4_1;
     HEAP8[$2_1 | 0] = $7_1 | 224;
     break block1;
    }
    HEAP8[$2_1 + 3 | 0] = $6_1;
    HEAP8[$2_1 + 2 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $7_1 & 63 | -128;
    HEAP8[$2_1 | 0] = $1_1 >>> 18 | -16;
    break block1;
   }
   HEAP8[$2_1 | 0] = $1_1;
  }
  HEAP32[$0_1 + 8 >> 2] = $5_1 + $3_1;
  return 0;
 }
 
 function $97($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $41($0_1, 1055688, $1_1, $2_1) | 0;
 }
 
 function $98($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $99($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $82(8);
  if (!$1_1) {
   $85();
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1055988;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $100($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1055988;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $101($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $2_1;
 }
 
 function $102($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = 31;
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  if ($1_1 >>> 0 < 16777216) {
   $3_1 = Math_clz32($1_1 >>> 8 | 0);
   $2_1 = ($1_1 >>> 38 - $3_1 & 1 | $3_1 << 1) ^ 62;
  }
  HEAP32[$0_1 + 28 >> 2] = $2_1;
  $4_1 = ($2_1 << 2) + 1056468 | 0;
  $3_1 = 1 << $2_1;
  if (!($3_1 & HEAP32[264220])) {
   HEAP32[$4_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $4_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[264220] = $3_1 | HEAP32[264220];
   return;
  }
  block1 : {
   $3_1 = HEAP32[$4_1 >> 2];
   block : {
    if ((HEAP32[$3_1 + 4 >> 2] & -8) == ($1_1 | 0)) {
     $2_1 = $3_1;
     break block;
    }
    $5_1 = $1_1 << (($2_1 | 0) != 31 ? 25 - ($2_1 >>> 1 | 0) | 0 : 0);
    while (1) {
     $4_1 = ($5_1 >>> 29 & 4) + $3_1 | 0;
     $2_1 = HEAP32[$4_1 + 16 >> 2];
     if (!$2_1) {
      break block1
     }
     $5_1 = $5_1 << 1;
     $3_1 = $2_1;
     if ((HEAP32[$2_1 + 4 >> 2] & -8) != ($1_1 | 0)) {
      continue
     }
     break;
    };
   }
   $1_1 = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$1_1 + 12 >> 2] = $0_1;
   HEAP32[$2_1 + 8 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = 0;
   HEAP32[$0_1 + 12 >> 2] = $2_1;
   HEAP32[$0_1 + 8 >> 2] = $1_1;
   return;
  }
  HEAP32[$4_1 + 16 >> 2] = $0_1;
  HEAP32[$0_1 + 24 >> 2] = $3_1;
  HEAP32[$0_1 + 12 >> 2] = $0_1;
  HEAP32[$0_1 + 8 >> 2] = $0_1;
 }
 
 function $103($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $2_1 = HEAP32[$0_1 + 12 >> 2];
  block5 : {
   block2 : {
    block4 : {
     if ($1_1 >>> 0 >= 256) {
      $3_1 = HEAP32[$0_1 + 24 >> 2];
      block1 : {
       block : {
        if (($0_1 | 0) == ($2_1 | 0)) {
         $2_1 = HEAP32[$0_1 + 20 >> 2];
         $1_1 = HEAP32[($2_1 ? 20 : 16) + $0_1 >> 2];
         if ($1_1) {
          break block
         }
         $2_1 = 0;
         break block1;
        }
        $1_1 = HEAP32[$0_1 + 8 >> 2];
        HEAP32[$1_1 + 12 >> 2] = $2_1;
        HEAP32[$2_1 + 8 >> 2] = $1_1;
        break block1;
       }
       $4_1 = $2_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
       while (1) {
        $5_1 = $4_1;
        $2_1 = $1_1;
        $1_1 = HEAP32[$2_1 + 20 >> 2];
        $4_1 = $1_1 ? $2_1 + 20 | 0 : $2_1 + 16 | 0;
        $1_1 = HEAP32[($1_1 ? 20 : 16) + $2_1 >> 2];
        if ($1_1) {
         continue
        }
        break;
       };
       HEAP32[$5_1 >> 2] = 0;
      }
      if (!$3_1) {
       break block2
      }
      block3 : {
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1056468 | 0;
       if (HEAP32[$1_1 >> 2] != ($0_1 | 0)) {
        if (HEAP32[$3_1 + 16 >> 2] == ($0_1 | 0)) {
         break block3
        }
        HEAP32[$3_1 + 20 >> 2] = $2_1;
        if ($2_1) {
         break block4
        }
        break block2;
       }
       HEAP32[$1_1 >> 2] = $2_1;
       if (!$2_1) {
        break block5
       }
       break block4;
      }
      HEAP32[$3_1 + 16 >> 2] = $2_1;
      if ($2_1) {
       break block4
      }
      break block2;
     }
     $0_1 = HEAP32[$0_1 + 8 >> 2];
     if (($0_1 | 0) != ($2_1 | 0)) {
      HEAP32[$0_1 + 12 >> 2] = $2_1;
      HEAP32[$2_1 + 8 >> 2] = $0_1;
      return;
     }
     (wasm2js_i32$0 = 1056876, wasm2js_i32$1 = HEAP32[264219] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     return;
    }
    HEAP32[$2_1 + 24 >> 2] = $3_1;
    $1_1 = HEAP32[$0_1 + 16 >> 2];
    if ($1_1) {
     HEAP32[$2_1 + 16 >> 2] = $1_1;
     HEAP32[$1_1 + 24 >> 2] = $2_1;
    }
    $0_1 = HEAP32[$0_1 + 20 >> 2];
    if (!$0_1) {
     break block2
    }
    HEAP32[$2_1 + 20 >> 2] = $0_1;
    HEAP32[$0_1 + 24 >> 2] = $2_1;
    return;
   }
   return;
  }
  (wasm2js_i32$0 = 1056880, wasm2js_i32$1 = HEAP32[264220] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $104($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = $0_1 + $1_1 | 0;
  block3 : {
   $3_1 = HEAP32[$0_1 + 4 >> 2];
   block1 : {
    block : {
     if ($3_1 & 1) {
      break block
     }
     if (!($3_1 & 2)) {
      break block1
     }
     $3_1 = HEAP32[$0_1 >> 2];
     $1_1 = $3_1 + $1_1 | 0;
     $0_1 = $0_1 - $3_1 | 0;
     if (($0_1 | 0) == HEAP32[264223]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[264221] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $103($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[264224]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[264223]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $103($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[264223] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[264221] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $102($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[264219];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[264219] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1056612 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1056612 | 0;
      $1_1 = HEAP32[$1_1 + 1056620 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[264224] = $0_1;
    $1_1 = HEAP32[264222] + $1_1 | 0;
    HEAP32[264222] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[264223] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[264221] = 0;
    HEAP32[264223] = 0;
   }
   return;
  }
  HEAP32[264223] = $0_1;
  $1_1 = HEAP32[264221] + $1_1 | 0;
  HEAP32[264221] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $105($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0.0, $15_1 = 0, $16_1 = 0, $17_1 = 0.0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0.0, $33_1 = 0, $34_1 = 0;
  $9_1 = global$0 - 560 | 0;
  global$0 = $9_1;
  $3_1 = $9_1;
  HEAP32[$3_1 + 152 >> 2] = 0;
  HEAP32[$3_1 + 156 >> 2] = 0;
  HEAP32[$3_1 + 144 >> 2] = 0;
  HEAP32[$3_1 + 148 >> 2] = 0;
  HEAP32[$3_1 + 136 >> 2] = 0;
  HEAP32[$3_1 + 140 >> 2] = 0;
  HEAP32[$3_1 + 128 >> 2] = 0;
  HEAP32[$3_1 + 132 >> 2] = 0;
  HEAP32[$3_1 + 120 >> 2] = 0;
  HEAP32[$3_1 + 124 >> 2] = 0;
  HEAP32[$3_1 + 112 >> 2] = 0;
  HEAP32[$3_1 + 116 >> 2] = 0;
  HEAP32[$3_1 + 104 >> 2] = 0;
  HEAP32[$3_1 + 108 >> 2] = 0;
  HEAP32[$3_1 + 96 >> 2] = 0;
  HEAP32[$3_1 + 100 >> 2] = 0;
  HEAP32[$3_1 + 88 >> 2] = 0;
  HEAP32[$3_1 + 92 >> 2] = 0;
  HEAP32[$3_1 + 80 >> 2] = 0;
  HEAP32[$3_1 + 84 >> 2] = 0;
  HEAP32[$3_1 + 72 >> 2] = 0;
  HEAP32[$3_1 + 76 >> 2] = 0;
  HEAP32[$3_1 + 64 >> 2] = 0;
  HEAP32[$3_1 + 68 >> 2] = 0;
  HEAP32[$3_1 + 56 >> 2] = 0;
  HEAP32[$3_1 + 60 >> 2] = 0;
  HEAP32[$3_1 + 48 >> 2] = 0;
  HEAP32[$3_1 + 52 >> 2] = 0;
  HEAP32[$3_1 + 40 >> 2] = 0;
  HEAP32[$3_1 + 44 >> 2] = 0;
  HEAP32[$3_1 + 32 >> 2] = 0;
  HEAP32[$3_1 + 36 >> 2] = 0;
  HEAP32[$3_1 + 24 >> 2] = 0;
  HEAP32[$3_1 + 28 >> 2] = 0;
  HEAP32[$3_1 + 16 >> 2] = 0;
  HEAP32[$3_1 + 20 >> 2] = 0;
  HEAP32[$3_1 + 8 >> 2] = 0;
  HEAP32[$3_1 + 12 >> 2] = 0;
  HEAP32[$3_1 >> 2] = 0;
  HEAP32[$3_1 + 4 >> 2] = 0;
  HEAP32[$3_1 + 312 >> 2] = 0;
  HEAP32[$3_1 + 316 >> 2] = 0;
  HEAP32[$3_1 + 304 >> 2] = 0;
  HEAP32[$3_1 + 308 >> 2] = 0;
  HEAP32[$3_1 + 296 >> 2] = 0;
  HEAP32[$3_1 + 300 >> 2] = 0;
  HEAP32[$3_1 + 288 >> 2] = 0;
  HEAP32[$3_1 + 292 >> 2] = 0;
  HEAP32[$3_1 + 280 >> 2] = 0;
  HEAP32[$3_1 + 284 >> 2] = 0;
  HEAP32[$3_1 + 272 >> 2] = 0;
  HEAP32[$3_1 + 276 >> 2] = 0;
  HEAP32[$3_1 + 264 >> 2] = 0;
  HEAP32[$3_1 + 268 >> 2] = 0;
  HEAP32[$3_1 + 256 >> 2] = 0;
  HEAP32[$3_1 + 260 >> 2] = 0;
  HEAP32[$3_1 + 248 >> 2] = 0;
  HEAP32[$3_1 + 252 >> 2] = 0;
  HEAP32[$3_1 + 240 >> 2] = 0;
  HEAP32[$3_1 + 244 >> 2] = 0;
  HEAP32[$3_1 + 232 >> 2] = 0;
  HEAP32[$3_1 + 236 >> 2] = 0;
  HEAP32[$3_1 + 224 >> 2] = 0;
  HEAP32[$3_1 + 228 >> 2] = 0;
  HEAP32[$3_1 + 216 >> 2] = 0;
  HEAP32[$3_1 + 220 >> 2] = 0;
  HEAP32[$3_1 + 208 >> 2] = 0;
  HEAP32[$3_1 + 212 >> 2] = 0;
  HEAP32[$3_1 + 200 >> 2] = 0;
  HEAP32[$3_1 + 204 >> 2] = 0;
  HEAP32[$3_1 + 192 >> 2] = 0;
  HEAP32[$3_1 + 196 >> 2] = 0;
  HEAP32[$3_1 + 184 >> 2] = 0;
  HEAP32[$3_1 + 188 >> 2] = 0;
  HEAP32[$3_1 + 176 >> 2] = 0;
  HEAP32[$3_1 + 180 >> 2] = 0;
  HEAP32[$3_1 + 168 >> 2] = 0;
  HEAP32[$3_1 + 172 >> 2] = 0;
  HEAP32[$3_1 + 160 >> 2] = 0;
  HEAP32[$3_1 + 164 >> 2] = 0;
  HEAP32[$3_1 + 472 >> 2] = 0;
  HEAP32[$3_1 + 476 >> 2] = 0;
  HEAP32[$3_1 + 464 >> 2] = 0;
  HEAP32[$3_1 + 468 >> 2] = 0;
  HEAP32[$3_1 + 456 >> 2] = 0;
  HEAP32[$3_1 + 460 >> 2] = 0;
  HEAP32[$3_1 + 448 >> 2] = 0;
  HEAP32[$3_1 + 452 >> 2] = 0;
  HEAP32[$3_1 + 440 >> 2] = 0;
  HEAP32[$3_1 + 444 >> 2] = 0;
  HEAP32[$3_1 + 432 >> 2] = 0;
  HEAP32[$3_1 + 436 >> 2] = 0;
  HEAP32[$3_1 + 424 >> 2] = 0;
  HEAP32[$3_1 + 428 >> 2] = 0;
  HEAP32[$3_1 + 416 >> 2] = 0;
  HEAP32[$3_1 + 420 >> 2] = 0;
  HEAP32[$3_1 + 408 >> 2] = 0;
  HEAP32[$3_1 + 412 >> 2] = 0;
  HEAP32[$3_1 + 400 >> 2] = 0;
  HEAP32[$3_1 + 404 >> 2] = 0;
  HEAP32[$3_1 + 392 >> 2] = 0;
  HEAP32[$3_1 + 396 >> 2] = 0;
  HEAP32[$3_1 + 384 >> 2] = 0;
  HEAP32[$3_1 + 388 >> 2] = 0;
  HEAP32[$3_1 + 376 >> 2] = 0;
  HEAP32[$3_1 + 380 >> 2] = 0;
  HEAP32[$3_1 + 368 >> 2] = 0;
  HEAP32[$3_1 + 372 >> 2] = 0;
  HEAP32[$3_1 + 360 >> 2] = 0;
  HEAP32[$3_1 + 364 >> 2] = 0;
  HEAP32[$3_1 + 352 >> 2] = 0;
  HEAP32[$3_1 + 356 >> 2] = 0;
  HEAP32[$3_1 + 344 >> 2] = 0;
  HEAP32[$3_1 + 348 >> 2] = 0;
  HEAP32[$3_1 + 336 >> 2] = 0;
  HEAP32[$3_1 + 340 >> 2] = 0;
  HEAP32[$3_1 + 328 >> 2] = 0;
  HEAP32[$3_1 + 332 >> 2] = 0;
  HEAP32[$3_1 + 320 >> 2] = 0;
  HEAP32[$3_1 + 324 >> 2] = 0;
  $113($3_1 + 480 | 0, 0, 80);
  $12_1 = HEAP32[264011];
  $6_1 = $12_1;
  $7_1 = ($2_1 - 3 | 0) / 24 | 0;
  $18_1 = ($7_1 | 0) > 0 ? $7_1 : 0;
  $7_1 = $18_1;
  $10_1 = ($7_1 << 2) + 1056060 | 0;
  while (1) {
   HEAPF64[$3_1 >> 3] = ($5_1 + $7_1 | 0) < 0 ? 0.0 : +HEAP32[$10_1 >> 2];
   $3_1 = $3_1 + 8 | 0;
   $10_1 = $10_1 + 4 | 0;
   $5_1 = $5_1 + 1 | 0;
   if ($6_1 >>> 0 >= $5_1 >>> 0) {
    continue
   }
   break;
  };
  $6_1 = $9_1 - 8 | 0;
  $7_1 = 0;
  while (1) {
   $3_1 = $7_1 << 3;
   HEAPF64[$3_1 + ($9_1 + 320 | 0) >> 3] = HEAPF64[$0_1 >> 3] * HEAPF64[$3_1 + $9_1 >> 3] + 0.0;
   $6_1 = $6_1 + 8 | 0;
   $7_1 = $7_1 + 1 | 0;
   if ($12_1 >>> 0 >= $7_1 >>> 0) {
    continue
   }
   break;
  };
  $13_1 = Math_imul($18_1, -24) + $2_1 | 0;
  $8_1 = $13_1 - 24 | 0;
  $19_1 = $8_1 >>> 0 > 2046;
  $20_1 = $8_1 >>> 0 < 4294965305;
  $21_1 = ($8_1 | 0) < -1022;
  $22_1 = ($8_1 | 0) > 1023;
  wasm2js_scratch_store_i32(0, 0);
  $16_1 = $19_1 ? ($8_1 >>> 0 >= 3069 ? 3069 : $8_1) - 2046 | 0 : $13_1 - 1047 | 0;
  $23_1 = $20_1 ? ($8_1 >>> 0 <= 4294964336 ? -2960 : $8_1) + 1938 | 0 : $13_1 + 945 | 0;
  wasm2js_scratch_store_i32(1, ($22_1 ? $16_1 : $21_1 ? $23_1 : $8_1) + 1023 << 20);
  $14_1 = ($22_1 ? ($19_1 ? Infinity : 8988465674311579538646525.0e283) : $21_1 ? ($20_1 ? 0.0 : 2.004168360008973e-292) : 1.0) * +wasm2js_scratch_load_f64();
  $24_1 = $9_1 + 476 | 0;
  $15_1 = $24_1 + ($12_1 << 2) | 0;
  $28_1 = 47 - $13_1 & 31;
  $25_1 = 48 - $13_1 & 31;
  $29_1 = $9_1 - 8 | 0;
  $30_1 = $9_1 + 312 | 0;
  $31_1 = $8_1 - 1 | 0;
  $7_1 = $12_1;
  block17 : {
   while (1) {
    $6_1 = $7_1;
    $3_1 = $6_1 << 3;
    $4_1 = HEAPF64[$3_1 + ($9_1 + 320 | 0) >> 3];
    if ($6_1) {
     $5_1 = $9_1 + 480 | 0;
     while (1) {
      $32_1 = $4_1;
      $17_1 = $4_1 * 5.9604644775390625e-08;
      if (Math_abs($17_1) < 2147483647.0) {
       $2_1 = ~~$17_1
      } else {
       $2_1 = -2147483648
      }
      $4_1 = +($2_1 | 0);
      $17_1 = $32_1 + $4_1 * -16777216.0;
      if (Math_abs($17_1) < 2147483647.0) {
       $2_1 = ~~$17_1
      } else {
       $2_1 = -2147483648
      }
      HEAP32[$5_1 >> 2] = $2_1;
      $4_1 = HEAPF64[$3_1 + $30_1 >> 3] + $4_1;
      $5_1 = $5_1 + 4 | 0;
      $3_1 = $3_1 - 8 | 0;
      if ($3_1) {
       continue
      }
      break;
     };
    }
    block1 : {
     block : {
      if (!$22_1) {
       if ($21_1) {
        break block
       }
       $2_1 = $8_1;
       break block1;
      }
      $4_1 = $4_1 * 8988465674311579538646525.0e283;
      $4_1 = $19_1 ? $4_1 * 8988465674311579538646525.0e283 : $4_1;
      $2_1 = $16_1;
      break block1;
     }
     $4_1 = $4_1 * 2.004168360008973e-292;
     $4_1 = $20_1 ? $4_1 * 2.004168360008973e-292 : $4_1;
     $2_1 = $23_1;
    }
    wasm2js_scratch_store_i32(0, 0);
    wasm2js_scratch_store_i32(1, $2_1 + 1023 << 20);
    $4_1 = $4_1 * +wasm2js_scratch_load_f64();
    $4_1 = $4_1 + Math_floor($4_1 * .125) * -8.0;
    if (Math_abs($4_1) < 2147483647.0) {
     $2_1 = ~~$4_1
    } else {
     $2_1 = -2147483648
    }
    $4_1 = $4_1 - +($2_1 | 0);
    block3 : {
     block14 : {
      $26_1 = ($8_1 | 0) > 0;
      block5 : {
       block4 : {
        block2 : {
         if (!$26_1) {
          if (!$8_1) {
           $11_1 = HEAP32[(($6_1 << 2) + $9_1 | 0) + 476 >> 2] >> 23;
           break block2;
          }
          $11_1 = 2;
          $3_1 = 0;
          if (!($4_1 >= .5)) {
           break block3
          }
          break block4;
         }
         $5_1 = (($6_1 << 2) + $9_1 | 0) + 476 | 0;
         $7_1 = HEAP32[$5_1 >> 2];
         $3_1 = $7_1 >> $25_1;
         $11_1 = $5_1;
         $5_1 = $7_1 - ($3_1 << $25_1) | 0;
         HEAP32[$11_1 >> 2] = $5_1;
         $2_1 = $2_1 + $3_1 | 0;
         $11_1 = $5_1 >> $28_1;
        }
        if (($11_1 | 0) <= 0) {
         break block5
        }
       }
       $5_1 = 1;
       block6 : {
        if (!$6_1) {
         break block6
        }
        $10_1 = 0;
        $7_1 = 0;
        if (($6_1 | 0) != 1) {
         $33_1 = $6_1 & 1;
         $34_1 = $6_1 & 30;
         $3_1 = $9_1 + 480 | 0;
         while (1) {
          $5_1 = HEAP32[$3_1 >> 2];
          block8 : {
           block7 : {
            if ($7_1) {
             $7_1 = 16777215
            } else {
             if (!$5_1) {
              break block7
             }
             $7_1 = 16777216;
            }
            HEAP32[$3_1 >> 2] = $7_1 - $5_1;
            $7_1 = 0;
            break block8;
           }
           $7_1 = 1;
          }
          $5_1 = $3_1 + 4 | 0;
          $27_1 = HEAP32[$5_1 >> 2];
          block10 : {
           block9 : {
            if ($7_1) {
             if (!$27_1) {
              break block9
             }
             $7_1 = 16777216;
            } else {
             $7_1 = 16777215
            }
            HEAP32[$5_1 >> 2] = $7_1 - $27_1;
            $7_1 = 1;
            $5_1 = 0;
            break block10;
           }
           $7_1 = 0;
           $5_1 = 1;
          }
          $3_1 = $3_1 + 8 | 0;
          $10_1 = $10_1 + 2 | 0;
          if (($34_1 | 0) != ($10_1 | 0)) {
           continue
          }
          break;
         };
         if (!$33_1) {
          break block6
         }
        }
        $3_1 = ($9_1 + 480 | 0) + ($10_1 << 2) | 0;
        $10_1 = HEAP32[$3_1 >> 2];
        if ($7_1) {
         $5_1 = 16777215
        } else {
         $5_1 = 1;
         if (!$10_1) {
          break block6
         }
         $5_1 = 16777216;
        }
        HEAP32[$3_1 >> 2] = $5_1 - $10_1;
        $5_1 = 0;
       }
       block11 : {
        if (!$26_1) {
         break block11
        }
        $3_1 = 8388607;
        block12 : {
         switch ($31_1 | 0) {
         case 1:
          $3_1 = 4194303;
          break;
         case 0:
          break block12;
         default:
          break block11;
         };
        }
        $7_1 = (($6_1 << 2) + $9_1 | 0) + 476 | 0;
        HEAP32[$7_1 >> 2] = HEAP32[$7_1 >> 2] & $3_1;
       }
       $2_1 = $2_1 + 1 | 0;
       if (($11_1 | 0) == 2) {
        break block14
       }
      }
      $3_1 = $11_1;
      break block3;
     }
     $4_1 = 1.0 - $4_1;
     $4_1 = $5_1 ? $4_1 : $4_1 - $14_1;
     $3_1 = 2;
    }
    $11_1 = $3_1;
    if ($4_1 == 0.0) {
     $3_1 = $15_1;
     $7_1 = $6_1;
     block15 : {
      $5_1 = $6_1 - 1 | 0;
      if ($12_1 >>> 0 > $5_1 >>> 0) {
       break block15
      }
      $3_1 = ($6_1 << 2) + $24_1 | 0;
      $10_1 = 0;
      while (1) {
       block16 : {
        $10_1 = HEAP32[$3_1 >> 2] | $10_1;
        if (!$5_1) {
         break block16
        }
        $3_1 = $3_1 - 4 | 0;
        $5_1 = $5_1 - 1 | 0;
        if ($12_1 >>> 0 <= $5_1 >>> 0) {
         continue
        }
       }
       break;
      };
      $3_1 = $15_1;
      $7_1 = $6_1;
      if (!$10_1) {
       break block15
      }
      $3_1 = (($6_1 << 2) + $9_1 | 0) + 476 | 0;
      while (1) {
       $6_1 = $6_1 - 1 | 0;
       $8_1 = $8_1 - 24 | 0;
       $0_1 = HEAP32[$3_1 >> 2];
       $3_1 = $3_1 - 4 | 0;
       if (!$0_1) {
        continue
       }
       break;
      };
      break block17;
     }
     while (1) {
      $7_1 = $7_1 + 1 | 0;
      $2_1 = HEAP32[$3_1 >> 2];
      $3_1 = $3_1 - 4 | 0;
      if (!$2_1) {
       continue
      }
      break;
     };
     if ($6_1 >>> 0 >= $7_1 >>> 0) {
      continue
     }
     $3_1 = $6_1 + 1 | 0;
     $2_1 = ($3_1 << 3) + $29_1 | 0;
     while (1) {
      $5_1 = ($6_1 + 1 << 3) + $9_1 | 0;
      $6_1 = $3_1;
      HEAPF64[$5_1 >> 3] = HEAP32[($18_1 + $3_1 << 2) + 1056060 >> 2];
      HEAPF64[($9_1 + 320 | 0) + ($3_1 << 3) >> 3] = HEAPF64[$0_1 >> 3] * HEAPF64[$5_1 >> 3] + 0.0;
      $2_1 = $2_1 + 8 | 0;
      $3_1 = $3_1 + 1 | 0;
      if ($7_1 >>> 0 >= $3_1 >>> 0) {
       continue
      }
      break;
     };
     continue;
    }
    break;
   };
   block18 : {
    block20 : {
     block19 : {
      $3_1 = 0 - $8_1 | 0;
      if (($3_1 | 0) <= 1023) {
       if (($3_1 | 0) >= -1022) {
        break block18
       }
       $4_1 = $4_1 * 2.004168360008973e-292;
       if ($3_1 >>> 0 <= 4294965304) {
        break block19
       }
       $3_1 = 969 - $8_1 | 0;
       break block18;
      }
      $4_1 = $4_1 * 8988465674311579538646525.0e283;
      if ($3_1 >>> 0 > 2046) {
       break block20
      }
      $3_1 = -1023 - $8_1 | 0;
      break block18;
     }
     $4_1 = $4_1 * 2.004168360008973e-292;
     $3_1 = ($3_1 >>> 0 <= 4294964336 ? -2960 : $3_1) + 1938 | 0;
     break block18;
    }
    $4_1 = $4_1 * 8988465674311579538646525.0e283;
    $3_1 = ($3_1 >>> 0 >= 3069 ? 3069 : $3_1) - 2046 | 0;
   }
   wasm2js_scratch_store_i32(0, 0);
   wasm2js_scratch_store_i32(1, $3_1 + 1023 << 20);
   $4_1 = $4_1 * +wasm2js_scratch_load_f64();
   if (!($4_1 >= 16777216.0)) {
    HEAP32[($9_1 + 480 | 0) + ($6_1 << 2) >> 2] = Math_abs($4_1) < 2147483647.0 ? ~~$4_1 : -2147483648;
    break block17;
   }
   $0_1 = $6_1 + 1 | 0;
   $5_1 = ($9_1 + 480 | 0) + ($0_1 << 2) | 0;
   $14_1 = $4_1 * 5.9604644775390625e-08;
   if (Math_abs($14_1) < 2147483647.0) {
    $3_1 = ~~$14_1
   } else {
    $3_1 = -2147483648
   }
   HEAP32[$5_1 >> 2] = $3_1;
   $5_1 = ($9_1 + 480 | 0) + ($6_1 << 2) | 0;
   $4_1 = $4_1 + +($3_1 | 0) * -16777216.0;
   if (Math_abs($4_1) < 2147483647.0) {
    $6_1 = ~~$4_1
   } else {
    $6_1 = -2147483648
   }
   HEAP32[$5_1 >> 2] = $6_1;
   $6_1 = $0_1;
   $8_1 = $13_1;
  }
  block22 : {
   block23 : {
    block21 : {
     if (($8_1 | 0) <= 1023) {
      if (($8_1 | 0) < -1022) {
       break block21
      }
      $4_1 = 1.0;
      break block22;
     }
     if ($8_1 >>> 0 > 2046) {
      break block23
     }
     $8_1 = $8_1 - 1023 | 0;
     $4_1 = 8988465674311579538646525.0e283;
     break block22;
    }
    if ($8_1 >>> 0 > 4294965304) {
     $8_1 = $8_1 + 969 | 0;
     $4_1 = 2.004168360008973e-292;
     break block22;
    }
    $8_1 = ($8_1 >>> 0 <= 4294964336 ? -2960 : $8_1) + 1938 | 0;
    $4_1 = 0.0;
    break block22;
   }
   $8_1 = ($8_1 >>> 0 >= 3069 ? 3069 : $8_1) - 2046 | 0;
   $4_1 = Infinity;
  }
  wasm2js_scratch_store_i32(0, 0);
  wasm2js_scratch_store_i32(1, $8_1 + 1023 << 20);
  $4_1 = $4_1 * +wasm2js_scratch_load_f64();
  if ($6_1 & 1) {
   $0_1 = $6_1
  } else {
   HEAPF64[($9_1 + 320 | 0) + ($6_1 << 3) >> 3] = $4_1 * +HEAP32[($9_1 + 480 | 0) + ($6_1 << 2) >> 2];
   $4_1 = $4_1 * 5.9604644775390625e-08;
   $0_1 = $6_1 - 1 | 0;
  }
  $10_1 = $0_1;
  if ($6_1) {
   $3_1 = (($10_1 << 2) + $9_1 | 0) + 476 | 0;
   $5_1 = (($10_1 << 3) + $9_1 | 0) + 312 | 0;
   while (1) {
    $14_1 = $4_1 * 5.9604644775390625e-08;
    HEAPF64[$5_1 >> 3] = $14_1 * +HEAP32[$3_1 >> 2];
    HEAPF64[$5_1 + 8 >> 3] = $4_1 * +HEAP32[$3_1 + 4 >> 2];
    $3_1 = $3_1 - 8 | 0;
    $5_1 = $5_1 - 16 | 0;
    $4_1 = $14_1 * 5.9604644775390625e-08;
    $10_1 = $10_1 - 2 | 0;
    if (($10_1 | 0) != -1) {
     continue
    }
    break;
   };
  }
  $10_1 = $6_1 + 1 | 0;
  $7_1 = ($9_1 + 320 | 0) + ($6_1 << 3) | 0;
  $3_1 = $6_1;
  while (1) {
   $0_1 = $3_1;
   $8_1 = $6_1 - $3_1 | 0;
   $15_1 = $8_1 >>> 0 > $12_1 >>> 0 ? $12_1 : $8_1;
   block25 : {
    block24 : {
     if (!$15_1) {
      $4_1 = 0.0;
      $5_1 = 0;
      break block24;
     }
     $13_1 = $15_1 + 1 & -2;
     $4_1 = 0.0;
     $3_1 = 0;
     $5_1 = 0;
     while (1) {
      $16_1 = $3_1 + $7_1 | 0;
      $4_1 = $4_1 + HEAPF64[$3_1 + 1056328 >> 3] * HEAPF64[$16_1 >> 3] + HEAPF64[$3_1 + 1056336 >> 3] * HEAPF64[$16_1 + 8 >> 3];
      $3_1 = $3_1 + 16 | 0;
      $5_1 = $5_1 + 2 | 0;
      if (($13_1 | 0) != ($5_1 | 0)) {
       continue
      }
      break;
     };
     if ($15_1 & 1) {
      break block25
     }
    }
    $4_1 = $4_1 + HEAPF64[($5_1 << 3) + 1056328 >> 3] * HEAPF64[($9_1 + 320 | 0) + ($0_1 + $5_1 << 3) >> 3];
   }
   HEAPF64[($9_1 + 160 | 0) + ($8_1 << 3) >> 3] = $4_1;
   $7_1 = $7_1 - 8 | 0;
   $3_1 = $0_1 - 1 | 0;
   if ($0_1) {
    continue
   }
   break;
  };
  $10_1 = $10_1 & 3;
  block26 : {
   if (!$10_1) {
    $4_1 = 0.0;
    $5_1 = $6_1;
    break block26;
   }
   $3_1 = ($9_1 + 160 | 0) + ($6_1 << 3) | 0;
   $4_1 = 0.0;
   $5_1 = $6_1;
   while (1) {
    $5_1 = $5_1 - 1 | 0;
    $4_1 = $4_1 + HEAPF64[$3_1 >> 3];
    $3_1 = $3_1 - 8 | 0;
    $10_1 = $10_1 - 1 | 0;
    if ($10_1) {
     continue
    }
    break;
   };
  }
  if ($6_1 >>> 0 >= 3) {
   $3_1 = (($5_1 << 3) + $9_1 | 0) + 136 | 0;
   while (1) {
    $4_1 = $4_1 + HEAPF64[$3_1 + 24 >> 3] + HEAPF64[$3_1 + 16 >> 3] + HEAPF64[$3_1 + 8 >> 3] + HEAPF64[$3_1 >> 3];
    $3_1 = $3_1 - 32 | 0;
    $5_1 = $5_1 - 4 | 0;
    if (($5_1 | 0) != -1) {
     continue
    }
    break;
   };
  }
  HEAPF64[$1_1 >> 3] = $11_1 ? -$4_1 : $4_1;
  global$0 = $9_1 + 560 | 0;
  return $2_1 & 7;
 }
 
 function $106($0_1) {
  var $1_1 = 0.0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $1_1 = +$0_1;
  $6_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
  $3_1 = $6_1 & 2147483647;
  block5 : {
   if ($3_1 >>> 0 >= 1061752795) {
    if ($3_1 >>> 0 >= 1081824210) {
     if ($3_1 >>> 0 >= 1088565718) {
      block2 : {
       block1 : {
        block4 : {
         block3 : {
          if ($3_1 >>> 0 <= 2139095039) {
           HEAP32[$5_1 + 8 >> 2] = 0;
           HEAP32[$5_1 + 12 >> 2] = 0;
           block : {
            if ($3_1 >>> 0 <= 1305022426) {
             $2_1 = $1_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
             $1_1 = $1_1 + $2_1 * -1.5707963109016418 + $2_1 * -1.5893254773528196e-08;
             $3_1 = Math_abs($2_1) < 2147483647.0 ? ~~$2_1 : -2147483648;
             break block;
            }
            $7_1 = $3_1;
            $3_1 = ($3_1 >>> 23 | 0) - 150 | 0;
            HEAPF64[$5_1 >> 3] = (wasm2js_scratch_store_i32(2, $7_1 - ($3_1 << 23) | 0), wasm2js_scratch_load_f32());
            $3_1 = $105($5_1, $5_1 + 8 | 0, $3_1);
            if (($6_1 | 0) >= 0) {
             $1_1 = HEAPF64[$5_1 + 8 >> 3];
             break block;
            }
            $3_1 = 0 - $3_1 | 0;
            $1_1 = -HEAPF64[$5_1 + 8 >> 3];
           }
           switch (($3_1 & 3) - 1 | 0) {
           case 0:
            break block1;
           case 1:
            break block2;
           case 2:
            break block3;
           default:
            break block4;
           };
          }
          $0_1 = Math_fround($0_1 - $0_1);
          break block5;
         }
         $1_1 = $1_1 * $1_1;
         $2_1 = $1_1 * $1_1;
         $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
         break block5;
        }
        $2_1 = $1_1 * $1_1;
        $4_1 = $1_1 * $2_1;
        $0_1 = Math_fround($4_1 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($1_1 + $4_1 * ($2_1 * .008333329385889463 + -.16666666641626524)));
        break block5;
       }
       $1_1 = $1_1 * $1_1;
       $2_1 = $1_1 * $1_1;
       $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
       break block5;
      }
      $2_1 = $1_1 * $1_1;
      $4_1 = $2_1 * -$1_1;
      $0_1 = Math_fround($4_1 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($4_1 * ($2_1 * .008333329385889463 + -.16666666641626524) - $1_1));
      break block5;
     }
     if ($3_1 >>> 0 >= 1085271520) {
      $2_1 = (($6_1 | 0) >= 0 ? -6.283185307179586 : 6.283185307179586) + $1_1;
      $1_1 = $2_1 * $2_1;
      $4_1 = $2_1 * $1_1;
      $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $4_1 * ($1_1 * .008333329385889463 + -.16666666641626524)));
      break block5;
     }
     if (($6_1 | 0) >= 0) {
      $1_1 = $1_1 + -4.71238898038469;
      $1_1 = $1_1 * $1_1;
      $2_1 = $1_1 * $1_1;
      $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
      break block5;
     }
     $1_1 = $1_1 + 4.71238898038469;
     $1_1 = $1_1 * $1_1;
     $2_1 = $1_1 * $1_1;
     $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
     break block5;
    }
    if ($3_1 >>> 0 >= 1075235812) {
     $2_1 = (($6_1 | 0) >= 0 ? -3.141592653589793 : 3.141592653589793) + $1_1;
     $1_1 = $2_1 * $2_1;
     $4_1 = $1_1 * -$2_1;
     $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($4_1 * ($1_1 * .008333329385889463 + -.16666666641626524) - $2_1));
     break block5;
    }
    if (($6_1 | 0) >= 0) {
     $1_1 = $1_1 + -1.5707963267948966;
     $1_1 = $1_1 * $1_1;
     $2_1 = $1_1 * $1_1;
     $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
     break block5;
    }
    $1_1 = $1_1 + 1.5707963267948966;
    $1_1 = $1_1 * $1_1;
    $2_1 = $1_1 * $1_1;
    $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
    break block5;
   }
   if ($3_1 >>> 0 >= 964689920) {
    $2_1 = $1_1 * $1_1;
    $4_1 = $2_1 * $1_1;
    $0_1 = Math_fround($4_1 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($4_1 * ($2_1 * .008333329385889463 + -.16666666641626524) + $1_1));
    break block5;
   }
   HEAPF32[$5_1 + 8 >> 2] = $3_1 >>> 0 < 8388608 ? Math_fround($0_1 * Math_fround(7.52316384526264e-37)) : Math_fround($0_1 + Math_fround(1329227995784915872903807.0e12));
  }
  global$0 = $5_1 + 16 | 0;
  return $0_1;
 }
 
 function $107($0_1) {
  var $1_1 = 0.0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $1_1 = +$0_1;
  block5 : {
   block7 : {
    block6 : {
     $6_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
     $3_1 = $6_1 & 2147483647;
     if ($3_1 >>> 0 >= 1061752795) {
      if ($3_1 >>> 0 >= 1081824210) {
       if ($3_1 >>> 0 >= 1088565718) {
        block2 : {
         block1 : {
          block4 : {
           block3 : {
            if ($3_1 >>> 0 <= 2139095039) {
             HEAP32[$5_1 + 8 >> 2] = 0;
             HEAP32[$5_1 + 12 >> 2] = 0;
             block : {
              if ($3_1 >>> 0 <= 1305022426) {
               $2_1 = $1_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
               $1_1 = $1_1 + $2_1 * -1.5707963109016418 + $2_1 * -1.5893254773528196e-08;
               $3_1 = Math_abs($2_1) < 2147483647.0 ? ~~$2_1 : -2147483648;
               break block;
              }
              $7_1 = $3_1;
              $3_1 = ($3_1 >>> 23 | 0) - 150 | 0;
              HEAPF64[$5_1 >> 3] = (wasm2js_scratch_store_i32(2, $7_1 - ($3_1 << 23) | 0), wasm2js_scratch_load_f32());
              $3_1 = $105($5_1, $5_1 + 8 | 0, $3_1);
              if (($6_1 | 0) >= 0) {
               $1_1 = HEAPF64[$5_1 + 8 >> 3];
               break block;
              }
              $3_1 = 0 - $3_1 | 0;
              $1_1 = -HEAPF64[$5_1 + 8 >> 3];
             }
             switch (($3_1 & 3) - 1 | 0) {
             case 0:
              break block1;
             case 1:
              break block2;
             case 2:
              break block3;
             default:
              break block4;
             };
            }
            $0_1 = Math_fround($0_1 - $0_1);
            break block5;
           }
           $2_1 = $1_1 * $1_1;
           $4_1 = $1_1 * $2_1;
           $0_1 = Math_fround($4_1 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($1_1 + $4_1 * ($2_1 * .008333329385889463 + -.16666666641626524)));
           break block5;
          }
          $1_1 = $1_1 * $1_1;
          $2_1 = $1_1 * $1_1;
          $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
          break block5;
         }
         $2_1 = $1_1 * $1_1;
         $4_1 = $2_1 * -$1_1;
         $0_1 = Math_fround($4_1 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($4_1 * ($2_1 * .008333329385889463 + -.16666666641626524) - $1_1));
         break block5;
        }
        $1_1 = $1_1 * $1_1;
        $2_1 = $1_1 * $1_1;
        $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
        break block5;
       }
       if ($3_1 >>> 0 > 1085271519) {
        break block6
       }
       if (($6_1 | 0) >= 0) {
        $2_1 = $1_1 + -4.71238898038469;
        $1_1 = $2_1 * $2_1;
        $4_1 = $2_1 * $1_1;
        $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $4_1 * ($1_1 * .008333329385889463 + -.16666666641626524)));
        break block5;
       }
       $2_1 = -4.71238898038469 - $1_1;
       $1_1 = $2_1 * $2_1;
       $4_1 = $2_1 * $1_1;
       $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $4_1 * ($1_1 * .008333329385889463 + -.16666666641626524)));
       break block5;
      }
      if ($3_1 >>> 0 > 1075235811) {
       break block7
      }
      if (($6_1 | 0) >= 0) {
       $2_1 = 1.5707963267948966 - $1_1;
       $1_1 = $2_1 * $2_1;
       $4_1 = $2_1 * $1_1;
       $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $4_1 * ($1_1 * .008333329385889463 + -.16666666641626524)));
       break block5;
      }
      $2_1 = $1_1 + 1.5707963267948966;
      $1_1 = $2_1 * $2_1;
      $4_1 = $2_1 * $1_1;
      $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $4_1 * ($1_1 * .008333329385889463 + -.16666666641626524)));
      break block5;
     }
     if ($3_1 >>> 0 >= 964689920) {
      $1_1 = $1_1 * $1_1;
      $2_1 = $1_1 * $1_1;
      $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
      break block5;
     }
     HEAPF32[$5_1 + 8 >> 2] = $0_1 + Math_fround(1329227995784915872903807.0e12);
     $0_1 = Math_fround(1.0);
     break block5;
    }
    $1_1 = (($6_1 | 0) >= 0 ? -6.283185307179586 : 6.283185307179586) + $1_1;
    $1_1 = $1_1 * $1_1;
    $2_1 = $1_1 * $1_1;
    $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
    break block5;
   }
   $1_1 = (($6_1 | 0) >= 0 ? -3.141592653589793 : 3.141592653589793) + $1_1;
   $1_1 = $1_1 * $1_1;
   $2_1 = $1_1 * $1_1;
   $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
  }
  global$0 = $5_1 + 16 | 0;
  return $0_1;
 }
 
 function $108($0_1) {
  var $1_1 = Math_fround(0), $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0), $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0;
  $7_1 = global$0 - 16 | 0;
  $5_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
  block3 : {
   $1_1 = Math_fround(Math_abs($0_1));
   $2_1 = (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2));
   if ($2_1 >>> 0 <= 1283457023) {
    block2 : {
     block : {
      block1 : {
       if ($2_1 >>> 0 >= 1054867456) {
        if ($2_1 >>> 0 < 1066926080) {
         break block
        }
        if ($2_1 >>> 0 < 1075576832) {
         break block1
        }
        $0_1 = Math_fround(Math_fround(-1.0) / $1_1);
        $3_1 = 3;
        break block2;
       }
       $3_1 = -1;
       if ($2_1 >>> 0 >= 964689920) {
        break block2
       }
       if ($2_1 >>> 0 >= 8388608) {
        break block3
       }
       HEAPF32[$7_1 + 12 >> 2] = $0_1 * $0_1;
       return $0_1;
      }
      $0_1 = Math_fround(Math_fround($1_1 + Math_fround(-1.5)) / Math_fround(Math_fround($1_1 * Math_fround(1.5)) + Math_fround(1.0)));
      $3_1 = 2;
      break block2;
     }
     if ($2_1 >>> 0 >= 1060110336) {
      $0_1 = Math_fround(Math_fround($1_1 + Math_fround(-1.0)) / Math_fround($1_1 + Math_fround(1.0)));
      $3_1 = 1;
      break block2;
     }
     $0_1 = Math_fround(Math_fround(Math_fround($1_1 + $1_1) + Math_fround(-1.0)) / Math_fround($1_1 + Math_fround(2.0)));
     $3_1 = 0;
    }
    $4_1 = Math_fround($0_1 * $0_1);
    $1_1 = Math_fround($4_1 * $4_1);
    $6_1 = Math_fround($1_1 * Math_fround(Math_fround($1_1 * Math_fround(-.106480173766613)) + Math_fround(-.19999158382415771)));
    $1_1 = Math_fround($4_1 * Math_fround(Math_fround($1_1 * Math_fround(Math_fround($1_1 * Math_fround(.06168760731816292)) + Math_fround(.14253635704517365))) + Math_fround(.333333283662796)));
    if ($2_1 >>> 0 >= 1054867456) {
     $2_1 = $3_1 << 2;
     $0_1 = Math_fround(HEAPF32[$2_1 + 1056392 >> 2] - Math_fround(Math_fround(Math_fround($0_1 * Math_fround($6_1 + $1_1)) - HEAPF32[$2_1 + 1056408 >> 2]) - $0_1));
     return ($5_1 | 0) >= 0 ? $0_1 : Math_fround(-$0_1);
    }
    $0_1 = Math_fround($0_1 - Math_fround($0_1 * Math_fround($6_1 + $1_1)));
    break block3;
   }
   if ($0_1 != $0_1) {
    break block3
   }
   return ($5_1 | 0) >= 0 ? Math_fround(1.570796251296997) : Math_fround(-1.570796251296997);
  }
  return $0_1;
 }
 
 function $109($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0;
  block6 : {
   block : {
    if (!($1_1 != $1_1 | $0_1 != $0_1)) {
     $2_1 = (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2));
     if (($2_1 | 0) == 1065353216) {
      return $108($0_1)
     }
     $6_1 = $2_1 >>> 30 & 2;
     $3_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
     $4_1 = $6_1 | $3_1 >>> 31;
     block1 : {
      block5 : {
       block4 : {
        block3 : {
         block2 : {
          $3_1 = $3_1 & 2147483647;
          if (!$3_1) {
           $1_1 = Math_fround(-3.1415927410125732);
           switch ($4_1 - 2 | 0) {
           case 0:
            break block;
           case 1:
            break block1;
           default:
            break block2;
           };
          }
          $2_1 = $2_1 & 2147483647;
          if (!$2_1) {
           break block3
          }
          if (($2_1 | 0) != 2139095040) {
           break block4
          }
          if (($3_1 | 0) != 2139095040) {
           break block5
          }
          return HEAPF32[($4_1 << 2) + 1056424 >> 2];
         }
         return $0_1;
        }
        return wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1070141403), wasm2js_scratch_load_f32();
       }
       if (($3_1 | 0) == 2139095040) {
        break block6
       }
       if ($3_1 >>> 0 > $2_1 + 218103808 >>> 0) {
        break block6
       }
       block7 : {
        if ($6_1) {
         $5_1 = Math_fround(0.0);
         if ($2_1 >>> 0 > $3_1 + 218103808 >>> 0) {
          break block7
         }
        }
        $5_1 = $108(Math_fround(Math_abs(Math_fround($0_1 / $1_1))));
       }
       $1_1 = $5_1;
       block9 : {
        switch ($4_1 - 1 | 0) {
        case 2:
         return Math_fround(Math_fround($1_1 + Math_fround(8.742277657347586e-08)) + Math_fround(-3.1415927410125732));
        case 0:
         return Math_fround(-$1_1);
        case 1:
         break block9;
        default:
         break block1;
        };
       }
       return Math_fround(Math_fround(3.1415927410125732) - Math_fround($1_1 + Math_fround(8.742277657347586e-08)));
      }
      $1_1 = HEAPF32[($4_1 << 2) + 1056440 >> 2];
     }
     return $1_1;
    }
    return Math_fround($0_1 + $1_1);
   }
   return Math_fround(3.1415927410125732);
  }
  return wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1070141403), wasm2js_scratch_load_f32();
 }
 
 function $110($0_1) {
  var $1_1 = Math_fround(0), $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0);
  block1 : {
   $3_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
   $2_1 = $3_1 & 2147483647;
   block : {
    if ($2_1 >>> 0 <= 1065353215) {
     if ($2_1 >>> 0 >= 1056964608) {
      if (($3_1 | 0) >= 0) {
       $0_1 = Math_fround(Math_fround(Math_fround(1.0) - $0_1) * Math_fround(.5));
       $4_1 = Math_fround(Math_sqrt($0_1));
       $1_1 = (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($4_1), wasm2js_scratch_load_i32(2)) & -4096), wasm2js_scratch_load_f32());
       $0_1 = Math_fround(Math_fround(Math_fround($4_1 * Math_fround(Math_fround($0_1 * Math_fround(Math_fround($0_1 * Math_fround(Math_fround($0_1 * Math_fround(-.008656363002955914)) + Math_fround(-.04274342209100723))) + Math_fround(.16666586697101593))) / Math_fround(Math_fround($0_1 * Math_fround(-.7066296339035034)) + Math_fround(1.0)))) + Math_fround(Math_fround($0_1 - Math_fround($1_1 * $1_1)) / Math_fround($4_1 + $1_1))) + $1_1);
       return Math_fround($0_1 + $0_1);
      }
      $0_1 = Math_fround(Math_fround($0_1 + Math_fround(1.0)) * Math_fround(.5));
      $1_1 = Math_fround(Math_sqrt($0_1));
      $0_1 = Math_fround(Math_fround(1.570796251296997) - Math_fround($1_1 + Math_fround(Math_fround($1_1 * Math_fround(Math_fround($0_1 * Math_fround(Math_fround($0_1 * Math_fround(Math_fround($0_1 * Math_fround(-.008656363002955914)) + Math_fround(-.04274342209100723))) + Math_fround(.16666586697101593))) / Math_fround(Math_fround($0_1 * Math_fround(-.7066296339035034)) + Math_fround(1.0)))) + Math_fround(-7.549789415861596e-08))));
      return Math_fround($0_1 + $0_1);
     }
     $1_1 = Math_fround(1.570796251296997);
     if ($2_1 >>> 0 < 847249409) {
      break block
     }
     $1_1 = Math_fround($0_1 * $0_1);
     return Math_fround(Math_fround(Math_fround(Math_fround(7.549789415861596e-08) - Math_fround($0_1 * Math_fround(Math_fround($1_1 * Math_fround(Math_fround($1_1 * Math_fround(Math_fround($1_1 * Math_fround(-.008656363002955914)) + Math_fround(-.04274342209100723))) + Math_fround(.16666586697101593))) / Math_fround(Math_fround($1_1 * Math_fround(-.7066296339035034)) + Math_fround(1.0))))) - $0_1) + Math_fround(1.570796251296997));
    }
    if (($2_1 | 0) == 1065353216) {
     break block1
    }
    $1_1 = Math_fround(Math_fround(0.0) / Math_fround($0_1 - $0_1));
   }
   return $1_1;
  }
  return ($3_1 | 0) >= 0 ? Math_fround(0.0) : Math_fround(3.141592502593994);
 }
 
 function $111($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $6_1 = $0_1;
  $5_1 = $3_1;
  $7_1 = __wasm_i64_mul($5_1, 0, $1_1, 0);
  $8_1 = i64toi32_i32$HIGH_BITS;
  $10_1 = $4_1;
  $4_1 = 0;
  $3_1 = __wasm_i64_mul($1_1, 0, $10_1, $4_1);
  $1_1 = i64toi32_i32$HIGH_BITS;
  $4_1 = $1_1;
  $11_1 = $2_1;
  $2_1 = 0;
  $2_1 = __wasm_i64_mul($5_1, 0, $11_1, $2_1);
  $0_1 = $2_1 + $3_1 | 0;
  $5_1 = i64toi32_i32$HIGH_BITS + $1_1 | 0;
  $1_1 = $0_1 >>> 0 < $2_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
  $9_1 = $0_1 + $8_1 | 0;
  $5_1 = 0;
  $2_1 = $5_1 + $7_1 | 0;
  HEAP32[$6_1 >> 2] = $2_1;
  HEAP32[$6_1 + 4 >> 2] = $9_1;
  $7_1 = ($9_1 | 0) == ($8_1 | 0) & $7_1 >>> 0 > $2_1 >>> 0 | $9_1 >>> 0 < $8_1 >>> 0;
  $0_1 = ($1_1 | 0) == ($4_1 | 0) & $0_1 >>> 0 < $3_1 >>> 0 | $1_1 >>> 0 < $4_1 >>> 0;
  $2_1 = __wasm_i64_mul($10_1, 0, $11_1, 0) + $1_1 | 0;
  $0_1 = $0_1 + i64toi32_i32$HIGH_BITS | 0;
  $0_1 = $1_1 >>> 0 > $2_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $1_1 = $2_1 + $7_1 | 0;
  $0_1 = $1_1 >>> 0 < $2_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  HEAP32[$6_1 + 8 >> 2] = $1_1;
  HEAP32[$6_1 + 12 >> 2] = $0_1;
 }
 
 function $112($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = __wasm_memory_size() << 16;
  if ($3_1 >>> 0 < $0_1 + $2_1 >>> 0 | $3_1 >>> 0 < $1_1 + $2_1 >>> 0) {
   wasm2js_trap()
  }
  if ($0_1 >>> 0 > $1_1 >>> 0) {
   $4_1 = $2_1 - 1 | 0;
   $2_1 = -1;
   $3_1 = -1;
  } else {
   $3_1 = 1
  }
  while (1) {
   if (($2_1 | 0) != ($4_1 | 0)) {
    HEAP8[$0_1 + $4_1 | 0] = HEAPU8[$1_1 + $4_1 | 0];
    $4_1 = $4_1 + $3_1 | 0;
    continue;
   }
   break;
  };
 }
 
 function $113($0_1, $1_1, $2_1) {
  if ($0_1 + $2_1 >>> 0 > __wasm_memory_size() << 16 >>> 0) {
   wasm2js_trap()
  }
  while (1) {
   if ($2_1) {
    $2_1 = $2_1 - 1 | 0;
    HEAP8[$2_1 + $0_1 | 0] = $1_1;
    continue;
   }
   break;
  };
 }
 
 function _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $4_1 = $2_1 >>> 16 | 0;
  $5_1 = $0_1 >>> 16 | 0;
  $9_1 = Math_imul($4_1, $5_1);
  $6_1 = $2_1 & 65535;
  $7_1 = $0_1 & 65535;
  $8_1 = Math_imul($6_1, $7_1);
  $5_1 = ($8_1 >>> 16 | 0) + Math_imul($5_1, $6_1) | 0;
  $4_1 = ($5_1 & 65535) + Math_imul($4_1, $7_1) | 0;
  i64toi32_i32$HIGH_BITS = (Math_imul($1_1, $2_1) + $9_1 | 0) + Math_imul($0_1, $3_1) + ($5_1 >>> 16) + ($4_1 >>> 16) | 0;
  return $8_1 & 65535 | $4_1 << 16;
 }
 
 function _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  label$1 : {
   label$2 : {
    label$3 : {
     label$4 : {
      label$5 : {
       label$6 : {
        label$7 : {
         label$9 : {
          label$11 : {
           if ($1_1) {
            $4_1 = $2_1;
            if (!$2_1) {
             break label$11
            }
            break label$9;
           }
           i64toi32_i32$HIGH_BITS = 0;
           return ($0_1 >>> 0) / ($2_1 >>> 0) | 0;
          }
          if (!$0_1) {
           break label$7
          }
          break label$6;
         }
         if (!($4_1 - 1 & $4_1)) {
          break label$5
         }
         $6_1 = (Math_clz32($4_1) + 33 | 0) - Math_clz32($1_1) | 0;
         $5_1 = 0 - $6_1 | 0;
         break label$3;
        }
        i64toi32_i32$HIGH_BITS = 0;
        return ($1_1 >>> 0) / 0 | 0;
       }
       $2_1 = 32 - Math_clz32($1_1) | 0;
       if ($2_1 >>> 0 < 31) {
        break label$4
       }
       break label$2;
      }
      if (($4_1 | 0) == 1) {
       break label$1
      }
      $2_1 = __wasm_ctz_i32($4_1);
      $4_1 = $2_1 & 31;
      if (($2_1 & 63) >>> 0 >= 32) {
       $2_1 = 0;
       $0_1 = $1_1 >>> $4_1 | 0;
      } else {
       $2_1 = $1_1 >>> $4_1 | 0;
       $0_1 = ((1 << $4_1) - 1 & $1_1) << 32 - $4_1 | $0_1 >>> $4_1;
      }
      i64toi32_i32$HIGH_BITS = $2_1;
      return $0_1;
     }
     $6_1 = $2_1 + 1 | 0;
     $5_1 = 63 - $2_1 | 0;
    }
    $2_1 = $6_1 & 63;
    $3_1 = $2_1 & 31;
    if ($2_1 >>> 0 >= 32) {
     $2_1 = 0;
     $8_1 = $1_1 >>> $3_1 | 0;
    } else {
     $2_1 = $1_1 >>> $3_1 | 0;
     $8_1 = ((1 << $3_1) - 1 & $1_1) << 32 - $3_1 | $0_1 >>> $3_1;
    }
    $5_1 = $5_1 & 63;
    $3_1 = $5_1 & 31;
    if ($5_1 >>> 0 >= 32) {
     $1_1 = $0_1 << $3_1;
     $0_1 = 0;
    } else {
     $1_1 = (1 << $3_1) - 1 & $0_1 >>> 32 - $3_1 | $1_1 << $3_1;
     $0_1 = $0_1 << $3_1;
    }
    if ($6_1) {
     $3_1 = $4_1 - 1 | 0;
     $10_1 = ($3_1 | 0) == -1 ? -1 : 0;
     while (1) {
      $7_1 = $2_1 << 1 | $8_1 >>> 31;
      $2_1 = $8_1 << 1 | $1_1 >>> 31;
      $5_1 = $10_1 - ($7_1 + ($2_1 >>> 0 > $3_1 >>> 0) | 0) >> 31;
      $9_1 = $4_1 & $5_1;
      $8_1 = $2_1 - $9_1 | 0;
      $2_1 = $7_1 - ($2_1 >>> 0 < $9_1 >>> 0) | 0;
      $1_1 = $1_1 << 1 | $0_1 >>> 31;
      $0_1 = $11_1 | $0_1 << 1;
      $7_1 = $5_1 & 1;
      $11_1 = $7_1;
      $6_1 = $6_1 - 1 | 0;
      if ($6_1) {
       continue
      }
      break;
     };
    }
    i64toi32_i32$HIGH_BITS = $1_1 << 1 | $0_1 >>> 31;
    return $7_1 | $0_1 << 1;
   }
   $0_1 = 0;
   $1_1 = 0;
  }
  i64toi32_i32$HIGH_BITS = $1_1;
  return $0_1;
 }
 
 function __wasm_ctz_i32($0_1) {
  if ($0_1) {
   return 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
  }
  return 32;
 }
 
 function __wasm_ctz_i64($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  if ($0_1 | $1_1) {
   $2_1 = $1_1 - 1 | 0;
   $3_1 = $0_1 - 1 | 0;
   $2_1 = ($3_1 | 0) != -1 ? $2_1 + 1 | 0 : $2_1;
   $3_1 = Math_clz32($0_1 ^ $3_1) + 32 | 0;
   $0_1 = Math_clz32($1_1 ^ $2_1);
   $0_1 = ($0_1 | 0) == 32 ? $3_1 : $0_1;
   $1_1 = 63 - $0_1 | 0;
   i64toi32_i32$HIGH_BITS = 0 - ($0_1 >>> 0 > 63) | 0;
   return $1_1;
  }
  i64toi32_i32$HIGH_BITS = 0;
  return 64;
 }
 
 function __wasm_i64_mul($0_1, $1_1, $2_1, $3_1) {
  $0_1 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0_1, $1_1, $2_1, $3_1);
  return $0_1;
 }
 
 function __wasm_rotl_i32($0_1) {
  var $1_1 = 0;
  $1_1 = $0_1 & 31;
  $0_1 = 0 - $0_1 & 31;
  return (-1 >>> $1_1 & -2) << $1_1 | (-1 << $0_1 & -2) >>> $0_1;
 }
 
 function __wasm_rotl_i64($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $6_1 = $2_1 & 63;
  $5_1 = $6_1;
  $4_1 = $5_1 & 31;
  if ($5_1 >>> 0 >= 32) {
   $5_1 = -1 >>> $4_1 | 0
  } else {
   $3_1 = -1 >>> $4_1 | 0;
   $5_1 = $3_1 | (1 << $4_1) - 1 << 32 - $4_1;
  }
  $5_1 = $5_1 & $0_1;
  $3_1 = $1_1 & $3_1;
  $4_1 = $6_1 & 31;
  if ($6_1 >>> 0 >= 32) {
   $3_1 = $5_1 << $4_1;
   $6_1 = 0;
  } else {
   $3_1 = (1 << $4_1) - 1 & $5_1 >>> 32 - $4_1 | $3_1 << $4_1;
   $6_1 = $5_1 << $4_1;
  }
  $5_1 = $3_1;
  $4_1 = 0 - $2_1 & 63;
  $3_1 = $4_1 & 31;
  if ($4_1 >>> 0 >= 32) {
   $3_1 = -1 << $3_1;
   $2_1 = 0;
  } else {
   $2_1 = -1 << $3_1;
   $3_1 = $2_1 | (1 << $3_1) - 1 & -1 >>> 32 - $3_1;
  }
  $0_1 = $2_1 & $0_1;
  $1_1 = $1_1 & $3_1;
  $3_1 = $4_1 & 31;
  if ($4_1 >>> 0 >= 32) {
   $2_1 = 0;
   $0_1 = $1_1 >>> $3_1 | 0;
  } else {
   $2_1 = $1_1 >>> $3_1 | 0;
   $0_1 = ((1 << $3_1) - 1 & $1_1) << 32 - $3_1 | $0_1 >>> $3_1;
  }
  $0_1 = $0_1 | $6_1;
  i64toi32_i32$HIGH_BITS = $2_1 | $5_1;
  return $0_1;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 var FUNCTION_TABLE = [null, $24, $44, $38, $39, $40, $43, $48, $88, $95, $96, $97, $98, $99, $100, $101, $88, $90, $91, $92, $83, $84, $94];
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages <= newPages) && (newPages < 65536)) {
   if (oldPages < newPages) {
    var newBuffer = new ArrayBuffer(newPages << 16);
    var newHEAP8 = new Int8Array(newBuffer);
    newHEAP8.set(HEAP8);
    HEAP8 = new Int8Array(newBuffer);
    HEAP16 = new Int16Array(newBuffer);
    HEAP32 = new Int32Array(newBuffer);
    HEAPU8 = new Uint8Array(newBuffer);
    HEAPU16 = new Uint16Array(newBuffer);
    HEAPU32 = new Uint32Array(newBuffer);
    HEAPF32 = new Float32Array(newBuffer);
    HEAPF64 = new Float64Array(newBuffer);
    buffer = newBuffer;
    bufferView = HEAPU8;
   }
   return oldPages;
  }
  return -1;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "count": $0, 
  "nodes": $1, 
  "reach": $5, 
  "reset": $35
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var count = retasmFunc.count;
export var nodes = retasmFunc.nodes;
export var reach = retasmFunc.reach;
export var reset = retasmFunc.reset;
