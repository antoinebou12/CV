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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "FnNsaWNlIGluZGV4IHN0YXJ0cyBhdCDADSBidXQgZW5kcyBhdCDAACBpbmRleCBvdXQgb2YgYm91bmRzOiB0aGUgbGVuIGlzIMASIGJ1dCB0aGUgaW5kZXggaXMgwAAScmFuZ2Ugc3RhcnQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAQcmFuZ2UgZW5kIGluZGV4IMAiIG91dCBvZiByYW5nZSBmb3Igc2xpY2Ugb2YgbGVuZ3RoIMAAJG1pbiA+IG1heCwgb3IgZWl0aGVyIHdhcyBOYU4uIG1pbiA9IMAILCBtYXggPSDAABBhc3NlcnRpb24gYGxlZnQgwBcgcmlnaHRgIGZhaWxlZAogIGxlZnQ6IMAJCiByaWdodDogwABzcmNcamVsbHkucnMAL3J1c3RjLzIwZGRkMDE3MTZhODdjMGZjZjA2YWU0NzUyZDg1YTRhYmMxNWJjZGYvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZ3Jpc3UucnMAQzpcVXNlcnNcYW50b2lcQXBwRGF0YVxMb2NhbFxUZW1wXGNsYXVkZVxzXDA3NjE1NTQ0MDI0NlxzY3JhdGNocGFkXHYyXGxhYnNcZGltZW5zaW9uXHNyY1xwaHlzaWNzXHNyY1xib2R5X2NvbnN0cmFpbnQucnMAQzpcVXNlcnNcYW50b2lcQXBwRGF0YVxMb2NhbFxUZW1wXGNsYXVkZVxzXDA3NjE1NTQ0MDI0NlxzY3JhdGNocGFkXHYyXGxhYnNcZGltZW5zaW9uXHNyY1xwaHlzaWNzXHNyY1xjb25zdHJhaW50LnJzAEM6XFVzZXJzXGFudG9pXEFwcERhdGFcTG9jYWxcVGVtcFxjbGF1ZGVcc1wwNzYxNTU0NDAyNDZcc2NyYXRjaHBhZFx2MlxsYWJzXGRpbWVuc2lvblxzcmNccGh5c2ljc1xzcmNcdGV0LnJzAEM6XFVzZXJzXGFudG9pXEFwcERhdGFcTG9jYWxcVGVtcFxjbGF1ZGVcc1wwNzYxNTU0NDAyNDZcc2NyYXRjaHBhZFx2MlxsYWJzXGRpbWVuc2lvblxzcmNccGh5c2ljc1xzcmNcY29udGFjdC5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZGl5X2Zsb2F0LnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvc3RkL3NyYy9zeXMvc3luYy9yd2xvY2svbm9fdGhyZWFkcy5ycwBDOlxVc2Vyc1xhbnRvaVxBcHBEYXRhXExvY2FsXFRlbXBcY2xhdWRlXHNcMDc2MTU1NDQwMjQ2XHNjcmF0Y2hwYWRcdjJcbGFic1xkaW1lbnNpb25cc3JjXHBoeXNpY3Ncc3JjXHNvbHZlci5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9zdHJhdGVneS9kcmFnb24ucnMAQzpcVXNlcnNcYW50b2lcQXBwRGF0YVxMb2NhbFxUZW1wXGNsYXVkZVxzXDA3NjE1NTQ0MDI0NlxzY3JhdGNocGFkXHYyXGxhYnNcZGltZW5zaW9uXHNyY1xwaHlzaWNzXHNyY1xuZW9ob29rZWFuLnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9iaWdudW0ucnMAQzpcVXNlcnNcYW50b2lcQXBwRGF0YVxMb2NhbFxUZW1wXGNsYXVkZVxzXDA3NjE1NTQ0MDI0NlxzY3JhdGNocGFkXHYyXGxhYnNcZGltZW5zaW9uXHNyY1xwaHlzaWNzXHNyY1xzcGF0aWFsLnJzAEM6XFVzZXJzXGFudG9pXEFwcERhdGFcTG9jYWxcVGVtcFxjbGF1ZGVcc1wwNzYxNTU0NDAyNDZcc2NyYXRjaHBhZFx2MlxsYWJzXGRpbWVuc2lvblxzcmNccGh5c2ljc1xzcmNcc2NodXJfY2cucnMAL3J1c3RjLzIwZGRkMDE3MTZhODdjMGZjZjA2YWU0NzUyZDg1YTRhYmMxNWJjZGYvbGlicmFyeS9hbGxvYy9zcmMvcmF3X3ZlYy9tb2QucnMAL3J1c3RjLzIwZGRkMDE3MTZhODdjMGZjZjA2YWU0NzUyZDg1YTRhYmMxNWJjZGYvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvbW9kLnJzAC9jYXJnby9yZWdpc3RyeS8yNWNkZDU3ZmFlOWYwNDYyL2RsbWFsbG9jLTAuMi4xNC9zcmMvZGxtYWxsb2MucnMAL3J1c3RjLzIwZGRkMDE3MTZhODdjMGZjZjA2YWU0NzUyZDg1YTRhYmMxNWJjZGYvbGlicmFyeS9jb3JlL3NyYy9udW0vZjMyLnJzAAAANwEQAAwAAACCAAAAGwAAADcBEAAMAAAARAAAADEAAAA3ARAADAAAAB4AAAAZAAAANwEQAAwAAADOAAAADgAAAB8CEAByAAAAzQAAABEAAAAfAhAAcgAAANwAAAAJAAAAHwIQAHIAAADfAAAAGgAAAP4CEABvAAAAMAAAABQAAAD+AhAAbwAAADAAAAAvAAAA/gIQAG8AAAA0AAAAEgAAAP4CEABvAAAANQAAABIAAAD+AhAAbwAAAEwAAAAJAAAA/gIQAG8AAABPAAAACQAAAP4CEABvAAAAUgAAAB8AAAD+AhAAbwAAAFMAAAAfAAAANwEQAAwAAABlAAAAFgAAADcBEAAMAAAAZgAAACQAAAA3ARAADAAAAI0AAAAeAAAAAAAAABwAAAAEAAAABQAAAAYAAAAHAAAANwEQAAwAAAC4AAAAKAAAADcBEAAMAAAArgAAACwAAAA3ARAADAAAALMAAAAqAAAANwEQAAwAAACeAAAAHAAAADcBEAAMAAAAnwAAACAAAAA3ARAADAAAAKAAAAAiAAAANwEQAAwAAACgAAAAKgAAAAAAAAAIAAAABAAAAAgAAAAJAAAACgAAAGNhcGFjaXR5IG92ZXJmbG93AAAAnAYQAFAAAAAdAAAABQAAADAxMjM0NTY3ODlhYmNkZWYAAAAABAAAAAQAAAALAAAALStOYU5pbmYwMC4wZTBhc3NlcnRpb24gZmFpbGVkOiBidWYubGVuKCkgPj0gbWF4bGVuAO0GEABXAAAAiwIAAA0AAABuAxAAVQAAAC4AAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogb3RoZXIgPiAwYXNzZXJ0aW9uIGZhaWxlZDogbm9ib3Jyb3cAAABoBRAAUgAAAIYBAAABAAAAYXNzZXJ0aW9uIGZhaWxlZDogZGlnaXRzIDwgNDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwY2FsbGVkIGBPcHRpb246OnVud3JhcCgpYCBvbiBhIGBOb25lYCB2YWx1ZT09MDAwMTAyMDMwNDA1MDYwNzA4MDkxMDExMTIxMzE0MTUxNjE3MTgxOTIwMjEyMjIzMjQyNTI2MjcyODI5MzAzMTMyMzMzNDM1MzYzNzM4Mzk0MDQxNDI0MzQ0NDU0NjQ3NDg0OTUwNTE1MjUzNTQ1NTU2NTc1ODU5NjA2MTYyNjM2NDY1NjY2NzY4Njk3MDcxNzI3Mzc0NzU3Njc3Nzg3OTgwODE4MjgzODQ4NTg2ODc4ODg5OTA5MTkyOTM5NDk1OTY5Nzk4OTkuYXR0ZW1wdCB0byBkaXZpZGUgYnkgemVyb2Fzc2VydGlvbiBmYWlsZWQ6ICFidWYuaXNfZW1wdHkoKQAAAO0GEABXAAAAtwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBidWZbMF0gPiBiJzAnAO0GEABXAAAAuAAAAAUAAADtBhAAVwAAAAkBAAAFAAAA7QYQAFcAAAAKAQAABQAAAGVlLQDfRRo9A88a5sH7zP4AAAAAysaaxxf+cKvc+9T+AAAAAE/cvL78sXf/9vvc/gAAAAAM1mtB75FWvhH85P4AAAAAPPx/kK0f0I0s/Oz+AAAAAIOaVTEoXFHTRvz0/gAAAAC1yaatj6xxnWH8/P4AAAAAy4vuI3cinOp7/AT/AAAAAG1TeECRScyulvwM/wAAAABXzrZdeRI8grH8FP8AAAAAN1b7TTaUEMLL/Bz/AAAAAE+YSDhv6paQ5vwk/wAAAADHOoIly4V01wD9LP8AAAAA9Je/l83PhqAb/TT/AAAAAOWsKheYCjTvNf08/wAAAACOsjUq+2c4slD9RP8AAAAAOz/G0t/UyIRr/Uz/AAAAALrN0xonRN3Fhf1U/wAAAACWySW7zp9rk6D9XP8AAAAAhKVifSRsrNu6/WT/AAAAAPbaXw1YZquj1f1s/wAAAAAm8cPek/ji8+/9dP8AAAAAuID/qqittbUK/nz/AAAAAItKfGwFX2KHJf6E/wAAAABTMME0YP+8yT/+jP8AAAAAVSa6kYyFTpZa/pT/AAAAAL1+KXAkd/nfdP6c/wAAAACPuOW4n73fpo/+pP8AAAAAlH10iM9fqfip/qz/AAAAAM+bqI+TcES5xP60/wAAAABrFQ+/+PAIit/+vP8AAAAAtjExZVUlsM35/sT/AAAAAKx/e9DG4j+ZFP/M/wAAAAAGOysqxBBc5C7/1P8AAAAA05JzaZkkJKpJ/9z/AAAAAA7KAIPytYf9Y//k/wAAAADrGhGSZAjlvH7/7P8AAAAAzIhQbwnMvIyZ//T/AAAAACxlGeJYF7fRs//8/w==");
  base64DecodeToExistingUint8Array(bufferView, 1052382, "QJzO/wQ=");
  base64DecodeToExistingUint8Array(bufferView, 1052396, "EKXU6Oj/DAAAAAAAAABirMXreK0DABQAAAAAAIQJlPh4OT+BHgAcAAAAAACzFQfJe86XwDgAJAAAAAAAcFzqe84yfo9TACwAAAAAAGiA6aukONLVbQA0AAAAAABFIpoXJidPn4gAPAAAAAAAJ/vE1DGiY+2iAEQAAAAAAKityIw4Zd6wvQBMAAAAAADbZasajgjHg9gAVAAAAAAAmh1xQvkdXcTyAFwAAAAAAFjnG6YsaU2SDQFkAAAAAADqjXAaZO4B2icBbAAAAAAASnfvmpmjbaJCAXQAAAAAAIVrfbR7eAnyXAF8AAAAAAB3GN15oeRUtHcBhAAAAAAAwsWbW5KGW4aSAYwAAAAAAD1dlsjFUzXIrAGUAAAAAACzoJf6XLQqlccBnAAAAAAA41+gmb2fRt7hAaQAAAAAACWMOds0wpul/AGsAAAAAABcn5ijcprG9hYCtAAAAAAAzr7pVFO/3LcxArwAAAAAAOJBIvIX8/yITALEAAAAAACleFzTm84gzGYCzAAAAAAA31Mhe/NaFpiBAtQAAAAAADowH5fctaDimwLcAAAAAACWs+NcU9HZqLYC5AAAAAAAPESnpNl8m/vQAuwAAAAAABBEpKdMTHa76wL0AAAAAAAanEC2746riwYD/AAAAAAALIRXphDvH9AgAwQBAAAAACkxkenlpBCbOwMMAQAAAACdDJyh+5sQ51UDFAEAAAAAKfQ7YtkgKKxwAxwBAAAAAIXPp3peS0SAiwMkAQAAAAAt3awDQOQhv6UDLAEAAAAAj/9EXi+cZ47AAzQBAAAAAEG4jJydFzPU2gM8AQAAAACpG+O0ktsZnvUDRAEAAAAA2Xffum6/lusPBEwBAAAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCA+IDBEARAAYgAAAN4BAAAFAAAARAEQAGIAAAB/AAAAFQAAAEQBEABiAAAANQIAABEAAABEARAAYgAAAG4CAAAJAAAARAEQAGIAAACrAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWludXMgPiAwAAAARAEQAGIAAACsAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQucGx1cyA+IDBEARAAYgAAAK0AAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50ICsgZC5wbHVzIDwgKDEgPDwgNjEpAAAARAEQAGIAAACxAAAABQAAAEQBEABiAAAADAEAABEAAABEARAAYgAAAEIBAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50LmNoZWNrZWRfc3ViKGQubWludXMpLmlzX3NvbWUoKQBEARAAYgAAAK8AAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50LmNoZWNrZWRfYWRkKGQucGx1cykuaXNfc29tZSgpAABEARAAYgAAAK4AAAAFAAAAkQQQAGMAAACUAQAAJAAAAJEEEABjAAAAmQEAAC8AAACRBBAAYwAAAKYBAAASAAAAkQQQAGMAAACIAQAADQAAAJEEEABjAAAAbgEAACIAAACRBBAAYwAAAJgAAAAFAAAAkQQQAGMAAACZAAAABQAAAJEEEABjAAAAmgAAAAUAAACRBBAAYwAAAOQAAAAJAAAAkQQQAGMAAAAdAQAADQAAAJEEEABjAAAAJAEAABIAAACRBBAAYwAAAJwAAAAFAAAAkQQQAGMAAACbAAAABQAAAAEAAAAKAAAAZAAAAOgDAAAQJwAAoIYBAEBCDwCAlpgAAOH1BQDKmjvBb/KGIwAAAIHvrIVbQW0t7gQAAAEfar9k7Thu7Zen2vT5P+kDTxgAAT6VLgmZ3wP9OBUPL+R0I+z1z9MI3ATE2rDNvBl/M6YDJh/pTgIAAAF8Lphbh9O+cp/Z2IcvFRLGUN5rcG5Kzw/YldVucbImsGbGrSQ2FR1a00I8DlT/Y8BzVcwX7/ll8ii8VffH3IDc7W70zu/cX/dTBQBEARAAYgAAAPECAAAmAAAARAEQAGIAAADlAgAAJgAAAEQBEABiAAAAzgIAACYAAAAweDAxMjM0NTY3ODlBQkNERUYAACIEEABuAAAAOAEAABAAAAAiBBAAbgAAADsBAAAQAAAAIgQQAG4AAAC0AAAAFgAAACIEEABuAAAAugAAABYAAACnARAAdwAAAEgAAAAjAAAApwEQAHcAAABJAAAAEwAAAKcBEAB3AAAARQAAACMAAACnARAAdwAAAEYAAAApAAAApwEQAHcAAABbAAAAHgAAAKcBEAB3AAAAXAAAAB4AAACSAhAAawAAADYAAAAWAAAAkgIQAGsAAAA3AAAAFgAAAJICEABrAAAAOAAAABYAAACSAhAAawAAADkAAAAWAAAAhgcQAEsAAACBBgAACQAAAG1pZCA+IGxlbgAAAKcBEAB3AAAA5gAAACMAAACnARAAdwAAAOcAAAATAAAApwEQAHcAAADjAAAAIwAAAKcBEAB3AAAA5AAAACkAAACnARAAdwAAAPkAAAAeAAAApwEQAHcAAAD6AAAAHgAAAPUEEAByAAAApAAAABEAAAD1BBAAcgAAACYAAAAOAAAA9QQQAHIAAAAnAAAADgAAAPUEEAByAAAAKAAAAA4AAAD1BBAAcgAAACkAAAAOAAAA9QQQAHIAAADuAAAAJwAAACIEEABuAAAAjgEAABoAAAAiBBAAbgAAAJQBAAAYAAAAIgQQAG4AAACYAQAAGwAAACIEEABuAAAAVQEAABoAAAAiBBAAbgAAAFsBAAAYAAAAIgQQAG4AAABfAQAAGwAAACIEEABuAAAA+gAAAC8AAAAiBBAAbgAAAKsAAAAiAAAAIgQQAG4AAADfAAAAMQAAACIEEABuAAAA5gAAADUAAAAiBBAAbgAAAOYAAAA9AAAAIgQQAG4AAADrAAAAKAAAACIEEABuAAAA7gAAAC0AAAAiBBAAbgAAAKIAAAAeAAAAuwUQAG8AAAAmAAAAJAAAACsGEABwAAAAdwAAACUAAAArBhAAcAAAAHgAAAAlAAAAKwYQAHAAAAB5AAAAFwAAACsGEABwAAAAegAAABcAAAArBhAAcAAAAJcAAAAXAAAAKwYQAHAAAACXAAAAIgAAACsGEABwAAAAlwAAADEAAAArBhAAcAAAAI0AAAAwAAAAKwYQAHAAAACNAAAAEQAAACsGEABwAAAAXAAAAA4AAAArBhAAcAAAAF0AAAAOAAAAKwYQAHAAAAAtAAAACgAAACsGEABwAAAAygAAABQAAAArBhAAcAAAAM0AAAAjAAAAKwYQAHAAAADOAAAAIwAAACsGEABwAAAA5QAAACwAAAArBhAAcAAAAOoAAAAWAAAADAAAAAwAAAAEAAAADQAAAA4AAAAPAAAAAAAAAAgAAAAEAAAAEAAAABEAAAASAAAAEwAAABQAAAAQAAAABAAAABUAAAAWAAAAFwAAABgAAABc9ulf3AL2ufHBcGzyYcEkpNg9qolFp1ruao8mJMuItWFzc2VydGlvbiBmYWlsZWQ6IHBzaXplID49IHNpemUgKyBtaW5fb3ZlcmhlYWQAAEUHEABAAAAA6QQAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBwc2l6ZSA8PSBzaXplICsgbWF4X292ZXJoZWFkAABFBxAAQAAAAO8EAAANAAAARQcQAEAAAABNBQAAHgAAAHJ3bG9jayBvdmVyZmxvd2VkIHJlYWQgbG9ja3PEAxAAXQAAABgAAAAsAAAAAAAAAAgAAAAEAAAAGQAAAAwAAAAMAAAABAAAABoAAAAAAAA/AAAAvwMAAAAEAAAABAAAAAYAAACD+aIARE5uAPwpFQDRVycA3TT1AGLbwAA8mZUAQZBDAGNR/gC73qsAt2HFADpuJADSTUIASQbgAAnqLgAcktEA6x3+ACmxHADoPqcA9TWCAES7LgCc6YQAtCZwAEF+XwDWkTkAU4M5AJz0OQCLX4QAKPm9APgfOwDe/5cAD5gFABEv7wAKWosAbR9tAM9+NgAJyycARk+3AJ5mPwAt6l8Auid1AOXrxwA9e/EA9zkHAJJSigD7a+oAH7FfAAhdjQAwA1YAe/xGAPCrawAgvM8ANvSaAOOpHQBeYZEACBvmAIWZZQCgFF8AjUBoAIDY/wAnc00ABgYxAMpWFQDJqHMAe+JgAGuMwAAAAABA+yH5PwAAAAAtRHQ+AAAAgJhG+DwAAABgUcx4OwAAAICDG/A5AAAAQCAlejgAAACAIoLjNgAAAAAd82k1");
  base64DecodeToExistingUint8Array(bufferView, 1055600, "Ag==");
  base64DecodeToExistingUint8Array(bufferView, 1056266, "AQD/Dw==");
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
 function $0($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  if ($0_1 >>> 0 > 4294967291) {
   $1(0);
   wasm2js_trap();
  }
  $2_1 = $1_1 + 12 | 0;
  block2 : {
   $4_1 = HEAP32[263946];
   $3_1 = $4_1 << 1;
   $0_1 = $0_1 + 4 | 0;
   $0_1 = $0_1 >>> 0 < $3_1 >>> 0 ? $3_1 : $0_1;
   block : {
    if ($0_1 >>> 0 > 1073741823) {
     $0_1 = 0;
     break block;
    }
    $3_1 = $0_1 >>> 0 <= 4 ? 4 : $0_1;
    $0_1 = $3_1 << 2;
    if ($0_1 >>> 0 > 2147483644) {
     $0_1 = 0;
     break block;
    }
    block1 : {
     if ($4_1) {
      $2_1 = $2(HEAP32[263947], $4_1 << 2, $0_1);
      break block1;
     }
     $2_1 = $73($0_1);
    }
    if ($2_1) {
     break block2
    }
    HEAP32[$1_1 + 12 >> 2] = 4;
    $2_1 = $1_1 + 8 | 0;
   }
   HEAP32[$2_1 >> 2] = $0_1;
   $1(HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[263947] = $2_1;
  HEAP32[263946] = $3_1;
  global$0 = $1_1 + 16 | 0;
 }
 
 function $1($0_1) {
  if ($0_1) {
   $76();
   wasm2js_trap();
  }
  $37();
  wasm2js_trap();
 }
 
 function $2($0_1, $1_1, $2_1) {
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
         $48(1055092, 46, 1055140);
         wasm2js_trap();
        }
        $8_1 = HEAP32[264066];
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
             if (($4_1 | 0) == HEAP32[264060]) {
              break block3
             }
             if (($4_1 | 0) == HEAP32[264059]) {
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
             $95($4_1, $6_1);
             $4_1 = $3_1 - $1_1 | 0;
             if ($4_1 >>> 0 < 16) {
              break block6
             }
             HEAP32[$7_1 >> 2] = $1_1 | HEAP32[$7_1 >> 2] & 1 | 2;
             $1_1 = $1_1 + $5_1 | 0;
             HEAP32[$1_1 + 4 >> 2] = $4_1 | 3;
             $3_1 = $3_1 + $5_1 | 0;
             HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] | 1;
             $96($1_1, $4_1);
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
          $3_1 = $3_1 + HEAP32[264057] | 0;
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
          HEAP32[264059] = $1_1;
          HEAP32[264057] = $4_1;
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
         $96($1_1, $3_1);
         break block7;
        }
        $3_1 = $3_1 + HEAP32[264058] | 0;
        if ($3_1 >>> 0 > $1_1 >>> 0) {
         break block9
        }
        break block5;
       }
       $48(1055028, 46, 1055076);
       wasm2js_trap();
      }
      HEAP32[$7_1 >> 2] = $1_1 | $6_1 & 1 | 2;
      $4_1 = $1_1 + $5_1 | 0;
      $1_1 = $3_1 - $1_1 | 0;
      HEAP32[$4_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[264058] = $1_1;
      HEAP32[264060] = $4_1;
     }
     if (!$5_1) {
      break block5
     }
     return $0_1;
    }
    $1_1 = $73($2_1);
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
   $102($1_1, $0_1, $2_1)
  }
  $80($0_1);
  return $1_1;
 }
 
 function $3() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $3_1 = $2_1 + 12 | 0;
  block2 : {
   $0_1 = HEAP32[263943];
   block : {
    if ($0_1 >>> 0 > 67108863) {
     break block
    }
    $1_1 = $0_1 << 1;
    $4_1 = $1_1 >>> 0 <= 4 ? 4 : $1_1;
    $1_1 = $4_1 << 5;
    if ($1_1 >>> 0 > 2147483644) {
     $1_1 = 0;
     break block;
    }
    block1 : {
     if ($0_1) {
      $0_1 = $2(HEAP32[263944], $0_1 << 5, $1_1);
      break block1;
     }
     $0_1 = $73($1_1);
    }
    if ($0_1) {
     break block2
    }
    HEAP32[$2_1 + 12 >> 2] = 4;
    $3_1 = $2_1 + 8 | 0;
   }
   HEAP32[$3_1 >> 2] = $1_1;
   $1(HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[263944] = $0_1;
  HEAP32[263943] = $4_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $4() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $0_1 = $1_1 + 12 | 0;
  block1 : {
   $2_1 = HEAP32[263905];
   if ($2_1 >>> 0 <= 29826161) {
    $0_1 = $2_1 << 1;
    $4_1 = $0_1 >>> 0 <= 4 ? 4 : $0_1;
    $3_1 = Math_imul($4_1, 36);
    block : {
     if ($2_1) {
      $0_1 = $2(HEAP32[263906], Math_imul($2_1, 36), $3_1);
      break block;
     }
     $0_1 = $73($3_1);
    }
    if ($0_1) {
     break block1
    }
    HEAP32[$1_1 + 12 >> 2] = 4;
    $0_1 = $1_1 + 8 | 0;
   }
   HEAP32[$0_1 >> 2] = $3_1;
   $1(HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[263906] = $0_1;
  HEAP32[263905] = $4_1;
  global$0 = $1_1 + 16 | 0;
 }
 
 function $5($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_trap();
 }
 
 function $6($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return HEAP32[$0_1 >> 2];
 }
 
 function $7($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = $5_1 | 0;
  $6_1 = $6_1 | 0;
  $7_1 = $7_1 | 0;
  $8_1 = $8_1 | 0;
  var $9_1 = 0, $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0);
  block3 : {
   block2 : {
    block1 : {
     $9_1 = $2_1;
     $2_1 = HEAP32[$0_1 >> 2];
     block : {
      if ($9_1 >>> 0 <= $2_1 >>> 0) {
       break block
      }
      $9_1 = Math_imul($2_1, 36) + $1_1 | 0;
      if (HEAPF32[$9_1 + 24 >> 2] <= Math_fround(0.0)) {
       break block
      }
      if ($2_1 >>> 0 >= $4_1 >>> 0) {
       break block1
      }
      $1_1 = $3_1;
      $3_1 = Math_imul($2_1, 12);
      $1_1 = $1_1 + $3_1 | 0;
      $11_1 = HEAPF32[$0_1 + 16 >> 2];
      $12_1 = HEAPF32[$0_1 + 20 >> 2];
      $13_1 = HEAPF32[$0_1 + 24 >> 2];
      $10_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$1_1 >> 2] - HEAPF32[$0_1 + 4 >> 2]) * $11_1) + Math_fround(Math_fround(HEAPF32[$1_1 + 4 >> 2] - HEAPF32[$0_1 + 8 >> 2]) * $12_1)) + Math_fround(Math_fround(HEAPF32[$1_1 + 8 >> 2] - HEAPF32[$0_1 + 12 >> 2]) * $13_1)) - HEAPF32[$9_1 + 32 >> 2]);
      if ($10_1 >= Math_fround(0.0)) {
       break block
      }
      if ($2_1 >>> 0 >= $6_1 >>> 0) {
       break block2
      }
      $0_1 = $3_1 + $5_1 | 0;
      HEAPF32[$0_1 >> 2] = HEAPF32[$0_1 >> 2] - Math_fround($11_1 * $10_1);
      HEAPF32[$0_1 + 4 >> 2] = HEAPF32[$0_1 + 4 >> 2] - Math_fround($12_1 * $10_1);
      HEAPF32[$0_1 + 8 >> 2] = HEAPF32[$0_1 + 8 >> 2] - Math_fround($13_1 * $10_1);
      if ($2_1 >>> 0 >= $8_1 >>> 0) {
       break block3
      }
      $1_1 = ($2_1 << 2) + $7_1 | 0;
      $0_1 = HEAP32[$1_1 >> 2] + 1 | 0;
      HEAP32[$1_1 >> 2] = $0_1 ? $0_1 : -1;
     }
     return;
    }
    $8($2_1, $4_1, 1050644);
    wasm2js_trap();
   }
   $8($2_1, $6_1, 1050660);
   wasm2js_trap();
  }
  $8($2_1, $8_1, 1050676);
  wasm2js_trap();
 }
 
 function $8($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 1;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 1;
  $36(1048616, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $9($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return HEAP32[(($1_1 | 0) == 1 ? 4 : 0) + $0_1 >> 2];
 }
 
 function $10($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = $5_1 | 0;
  $6_1 = $6_1 | 0;
  $7_1 = $7_1 | 0;
  $8_1 = $8_1 | 0;
  var $9_1 = Math_fround(0), $10_1 = 0, $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0, $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = Math_fround(0);
  block7 : {
   block6 : {
    block5 : {
     block4 : {
      block3 : {
       block2 : {
        block : {
         $10_1 = HEAP32[$0_1 >> 2];
         if ($10_1 >>> 0 < $2_1 >>> 0) {
          $0_1 = HEAP32[$0_1 + 4 >> 2];
          if ($0_1 >>> 0 >= $2_1 >>> 0) {
           break block
          }
          $16_1 = Math_imul($10_1, 36) + $1_1 | 0;
          $17_1 = Math_imul($0_1, 36) + $1_1 | 0;
          $12_1 = Math_fround(HEAPF32[$16_1 + 32 >> 2] + HEAPF32[$17_1 + 32 >> 2]);
          block1 : {
           if ($12_1 <= Math_fround(0.0)) {
            break block1
           }
           if ($4_1 >>> 0 <= $10_1 >>> 0) {
            break block2
           }
           if ($0_1 >>> 0 >= $4_1 >>> 0) {
            break block3
           }
           $4_1 = Math_imul($10_1, 12);
           $1_1 = $4_1 + $3_1 | 0;
           $2_1 = $3_1;
           $3_1 = Math_imul($0_1, 12);
           $2_1 = $2_1 + $3_1 | 0;
           $11_1 = Math_fround(HEAPF32[$1_1 >> 2] - HEAPF32[$2_1 >> 2]);
           $13_1 = Math_fround(HEAPF32[$1_1 + 4 >> 2] - HEAPF32[$2_1 + 4 >> 2]);
           $14_1 = Math_fround(HEAPF32[$1_1 + 8 >> 2] - HEAPF32[$2_1 + 8 >> 2]);
           $9_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($11_1 * $11_1) + Math_fround($13_1 * $13_1)) + Math_fround($14_1 * $14_1))));
           $9_1 = $9_1 != $9_1 ? Math_fround(9.99999993922529e-09) : $9_1;
           $9_1 = $9_1 > Math_fround(9.99999993922529e-09) ? $9_1 : Math_fround(9.99999993922529e-09);
           $12_1 = Math_fround($9_1 - $12_1);
           if ($12_1 >= Math_fround(0.0)) {
            break block1
           }
           $18_1 = HEAPF32[$16_1 + 24 >> 2];
           $19_1 = HEAPF32[$17_1 + 24 >> 2];
           $20_1 = Math_fround($18_1 + $19_1);
           if ($20_1 <= Math_fround(0.0)) {
            break block1
           }
           if ($6_1 >>> 0 <= $10_1 >>> 0) {
            break block4
           }
           $1_1 = $4_1 + $5_1 | 0;
           $15_1 = $11_1;
           $11_1 = Math_fround(Math_fround(1.0) / $9_1);
           $15_1 = Math_fround($15_1 * $11_1);
           $12_1 = Math_fround($12_1 / $20_1);
           $9_1 = Math_fround($18_1 * $12_1);
           HEAPF32[$1_1 >> 2] = HEAPF32[$1_1 >> 2] - Math_fround($15_1 * $9_1);
           $13_1 = Math_fround($13_1 * $11_1);
           HEAPF32[$1_1 + 4 >> 2] = HEAPF32[$1_1 + 4 >> 2] - Math_fround($13_1 * $9_1);
           $14_1 = Math_fround($14_1 * $11_1);
           HEAPF32[$1_1 + 8 >> 2] = HEAPF32[$1_1 + 8 >> 2] - Math_fround($14_1 * $9_1);
           if ($0_1 >>> 0 >= $6_1 >>> 0) {
            break block5
           }
           $1_1 = $3_1 + $5_1 | 0;
           $11_1 = Math_fround($19_1 * $12_1);
           HEAPF32[$1_1 >> 2] = Math_fround($15_1 * $11_1) + HEAPF32[$1_1 >> 2];
           HEAPF32[$1_1 + 4 >> 2] = Math_fround($13_1 * $11_1) + HEAPF32[$1_1 + 4 >> 2];
           HEAPF32[$1_1 + 8 >> 2] = Math_fround($14_1 * $11_1) + HEAPF32[$1_1 + 8 >> 2];
           if ($8_1 >>> 0 <= $10_1 >>> 0) {
            break block6
           }
           $2_1 = ($10_1 << 2) + $7_1 | 0;
           $1_1 = HEAP32[$2_1 >> 2] + 1 | 0;
           HEAP32[$2_1 >> 2] = $1_1 ? $1_1 : -1;
           if ($0_1 >>> 0 >= $8_1 >>> 0) {
            break block7
           }
           $1_1 = ($0_1 << 2) + $7_1 | 0;
           $0_1 = HEAP32[$1_1 >> 2] + 1 | 0;
           HEAP32[$1_1 >> 2] = $0_1 ? $0_1 : -1;
          }
          return;
         }
         $8($10_1, $2_1, 1050692);
         wasm2js_trap();
        }
        $8($0_1, $2_1, 1050708);
        wasm2js_trap();
       }
       $8($10_1, $4_1, 1050724);
       wasm2js_trap();
      }
      $8($0_1, $4_1, 1050740);
      wasm2js_trap();
     }
     $8($10_1, $6_1, 1050756);
     wasm2js_trap();
    }
    $8($0_1, $6_1, 1050772);
    wasm2js_trap();
   }
   $8($10_1, $8_1, 1050788);
   wasm2js_trap();
  }
  $8($0_1, $8_1, 1050804);
  wasm2js_trap();
 }
 
 function $11($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = Math_fround($0_1);
  $1_1 = Math_fround($1_1);
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  $4_1 = Math_fround($4_1);
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  block1 : {
   block : {
    if (HEAP32[263900] != 2) {
     $6_1 = HEAP32[263907];
     if (($6_1 | 0) == HEAP32[263905]) {
      $4()
     }
     $5_1 = HEAP32[263906] + Math_imul($6_1, 36) | 0;
     HEAP32[$5_1 + 12 >> 2] = 0;
     HEAP32[$5_1 + 16 >> 2] = 0;
     HEAPF32[$5_1 + 8 >> 2] = $4_1;
     HEAPF32[$5_1 + 4 >> 2] = $3_1;
     HEAPF32[$5_1 >> 2] = $2_1;
     HEAP32[$5_1 + 20 >> 2] = 0;
     HEAPF32[$5_1 + 32 >> 2] = $0_1;
     HEAP32[$5_1 + 28 >> 2] = 0;
     HEAPF32[$5_1 + 24 >> 2] = Math_fround(1.0) / $1_1;
     HEAP32[263907] = $6_1 + 1;
     $8_1 = $73(4);
     if (!$8_1) {
      break block
     }
     HEAP32[$8_1 >> 2] = $6_1;
     $9_1 = $12(12);
     if (!$9_1) {
      break block1
     }
     $7_1 = HEAP32[263945];
     if (($7_1 | 0) == HEAP32[263943]) {
      $3()
     }
     $5_1 = HEAP32[263944] + ($7_1 << 5) | 0;
     HEAP32[$5_1 + 28 >> 2] = 1;
     HEAP32[$5_1 + 24 >> 2] = $6_1;
     HEAP32[$5_1 + 20 >> 2] = 1;
     HEAP32[$5_1 + 16 >> 2] = $9_1;
     HEAP32[$5_1 + 8 >> 2] = 1;
     HEAP32[$5_1 + 12 >> 2] = 1;
     HEAP32[$5_1 + 4 >> 2] = $8_1;
     HEAP32[$5_1 >> 2] = 1;
     HEAP32[263945] = $7_1 + 1;
     return $7_1 | 0;
    }
    $13();
    wasm2js_trap();
   }
   $76();
   wasm2js_trap();
  }
  $76();
  wasm2js_trap();
 }
 
 function $12($0_1) {
  var $1_1 = 0;
  $1_1 = $73($0_1);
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
   $103($1_1, 0, $0_1);
  }
  return $1_1;
 }
 
 function $13() {
  $48(1051345, 43, 1050612);
  wasm2js_trap();
 }
 
 function $14($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  $0_1 = $0_1 | 0;
  $1_1 = Math_fround($1_1);
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  $4_1 = Math_fround($4_1);
  $5_1 = Math_fround($5_1);
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = Math_fround(0), $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = Math_fround(0), $30_1 = Math_fround(0), $31_1 = 0, $32_1 = 0, $33_1 = Math_fround(0), $34_1 = Math_fround(0), $35_1 = 0, $36_1 = 0, $37_1 = Math_fround(0), $38_1 = Math_fround(0), $39_1 = Math_fround(0), $40_1 = 0, $41_1 = Math_fround(0), $42_1 = Math_fround(0), $43_1 = Math_fround(0), $44_1 = 0, $45_1 = Math_fround(0), $46_1 = Math_fround(0), $47_1 = Math_fround(0), $48_1 = Math_fround(0);
  $6_1 = global$0 - 96 | 0;
  global$0 = $6_1;
  block15 : {
   block1 : {
    block14 : {
     block8 : {
      block5 : {
       if (HEAP32[263900] != 2) {
        $18_1 = $0_1 + 1 | 0;
        $9_1 = Math_imul($18_1, $18_1);
        $11_1 = Math_imul($9_1, $18_1);
        $8_1 = Math_imul($11_1, 12);
        if ($11_1 >>> 0 < 178956971) {
         block : {
          if (!$8_1) {
           $21_1 = 4;
           $11_1 = 0;
           break block;
          }
          $21_1 = $73($8_1);
          if (!$21_1) {
           break block1
          }
         }
         HEAP32[$6_1 + 56 >> 2] = 0;
         HEAP32[$6_1 + 52 >> 2] = $21_1;
         HEAP32[$6_1 + 48 >> 2] = $11_1;
         if ($18_1) {
          $11_1 = 0;
          while (1) {
           $8_1 = $11_1;
           $19_1 = Math_fround($1_1 * Math_fround($8_1 >>> 0));
           $11_1 = 0;
           while (1) {
            $7_1 = Math_imul($12_1, 12);
            $13_1 = $11_1;
            $30_1 = Math_fround($1_1 * Math_fround($11_1 >>> 0));
            $11_1 = 0;
            $17_1 = HEAP32[$6_1 + 48 >> 2];
            while (1) {
             $14_1 = $11_1 + $12_1 | 0;
             if (($14_1 | 0) == ($17_1 | 0)) {
              $15($6_1 + 48 | 0);
              $21_1 = HEAP32[$6_1 + 52 >> 2];
              $17_1 = HEAP32[$6_1 + 48 >> 2];
             }
             $10_1 = $7_1 + $21_1 | 0;
             HEAPF32[$10_1 >> 2] = $1_1 * Math_fround($11_1 >>> 0);
             HEAPF32[$10_1 + 8 >> 2] = $19_1;
             HEAPF32[$10_1 + 4 >> 2] = $30_1;
             HEAP32[$6_1 + 56 >> 2] = $14_1 + 1;
             $7_1 = $7_1 + 12 | 0;
             $11_1 = $11_1 + 1 | 0;
             if (($18_1 | 0) != ($11_1 | 0)) {
              continue
             }
             break;
            };
            $12_1 = $11_1 + $12_1 | 0;
            $11_1 = $13_1 + 1 | 0;
            if (($0_1 | 0) != ($13_1 | 0)) {
             continue
            }
            break;
           };
           $11_1 = $8_1 + 1 | 0;
           if (($0_1 | 0) != ($8_1 | 0)) {
            continue
           }
           break;
          };
         }
         $7_1 = Math_imul(Math_imul($0_1, $0_1), $0_1);
         $8_1 = Math_imul($7_1, 96);
         block2 : {
          $10_1 = Math_imul($7_1, 6);
          if ($10_1 >>> 0 > 268435455) {
           break block2
          }
          if ($8_1 >>> 0 >= 2147483645) {
           break block2
          }
          block4 : {
           block3 : {
            if (!$8_1) {
             $7_1 = 4;
             $10_1 = 0;
             break block3;
            }
            $7_1 = $73($8_1);
            if (!$7_1) {
             break block4
            }
           }
           HEAP32[$6_1 + 68 >> 2] = 0;
           HEAP32[$6_1 + 64 >> 2] = $7_1;
           HEAP32[$6_1 + 60 >> 2] = $10_1;
           if (!$0_1) {
            break block5
           }
           $17_1 = $0_1 + $9_1 | 0;
           $8_1 = $0_1;
           $13_1 = $9_1;
           $12_1 = 0;
           while (1) {
            $36_1 = $36_1 + 1 | 0;
            $14_1 = $31_1;
            $20_1 = $8_1;
            $27_1 = $13_1;
            $24_1 = $17_1;
            $35_1 = 0;
            while (1) {
             $11_1 = $12_1 << 4;
             $35_1 = $35_1 + 1 | 0;
             $15_1 = 0;
             while (1) {
              $32_1 = $15_1 + $20_1 | 0;
              $28_1 = $32_1 + 1 | 0;
              $22_1 = $14_1 + $15_1 | 0;
              $25_1 = $22_1 + 1 | 0;
              $40_1 = $15_1 + $24_1 | 0;
              $26_1 = $40_1 + 2 | 0;
              $21_1 = $12_1;
              if (($10_1 | 0) == ($12_1 | 0)) {
               $16($6_1 + 60 | 0);
               $7_1 = HEAP32[$6_1 + 64 >> 2];
              }
              $7_1 = $7_1 + $11_1 | 0;
              HEAP32[$7_1 >> 2] = $22_1;
              $12_1 = $15_1 + $27_1 | 0;
              HEAP32[$7_1 + 12 >> 2] = $12_1;
              HEAP32[$7_1 + 8 >> 2] = $28_1;
              HEAP32[$7_1 + 4 >> 2] = $25_1;
              $23_1 = $21_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $23_1;
              $7_1 = HEAP32[$6_1 + 60 >> 2];
              if (($23_1 | 0) == ($7_1 | 0)) {
               $16($6_1 + 60 | 0);
               $7_1 = HEAP32[$6_1 + 60 >> 2];
              }
              $10_1 = HEAP32[$6_1 + 64 >> 2];
              $16_1 = $10_1 + $11_1 | 0;
              HEAP32[$16_1 + 28 >> 2] = $26_1;
              HEAP32[$16_1 + 24 >> 2] = $28_1;
              HEAP32[$16_1 + 20 >> 2] = $32_1 + 2;
              HEAP32[$16_1 + 16 >> 2] = $25_1;
              $23_1 = $23_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $23_1;
              if (($7_1 | 0) == ($23_1 | 0)) {
               $16($6_1 + 60 | 0);
               $10_1 = HEAP32[$6_1 + 64 >> 2];
               $7_1 = HEAP32[$6_1 + 60 >> 2];
              }
              $16_1 = $10_1 + $11_1 | 0;
              HEAP32[$16_1 + 44 >> 2] = $26_1;
              HEAP32[$16_1 + 40 >> 2] = $12_1 + 1;
              HEAP32[$16_1 + 36 >> 2] = $12_1;
              HEAP32[$16_1 + 32 >> 2] = $25_1;
              $16_1 = $23_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $16_1;
              if (($7_1 | 0) == ($16_1 | 0)) {
               $16($6_1 + 60 | 0);
               $10_1 = HEAP32[$6_1 + 64 >> 2];
              }
              $7_1 = $10_1 + $11_1 | 0;
              HEAP32[$7_1 + 60 >> 2] = $40_1 + 1;
              HEAP32[$7_1 + 56 >> 2] = $26_1;
              HEAP32[$7_1 + 52 >> 2] = $12_1;
              HEAP32[$7_1 + 48 >> 2] = $28_1;
              $23_1 = $16_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $23_1;
              $10_1 = HEAP32[$6_1 + 60 >> 2];
              if (($23_1 | 0) == ($10_1 | 0)) {
               $16($6_1 + 60 | 0);
               $10_1 = HEAP32[$6_1 + 60 >> 2];
              }
              $7_1 = HEAP32[$6_1 + 64 >> 2];
              $16_1 = $11_1 + $7_1 | 0;
              HEAP32[$16_1 + 76 >> 2] = $26_1;
              HEAP32[$16_1 + 72 >> 2] = $12_1;
              HEAP32[$16_1 + 68 >> 2] = $28_1;
              HEAP32[$16_1 - -64 >> 2] = $25_1;
              $16_1 = $23_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $16_1;
              if (($10_1 | 0) == ($16_1 | 0)) {
               $16($6_1 + 60 | 0);
               $10_1 = HEAP32[$6_1 + 60 >> 2];
               $7_1 = HEAP32[$6_1 + 64 >> 2];
              }
              $26_1 = $7_1 + $11_1 | 0;
              HEAP32[$26_1 + 92 >> 2] = $12_1;
              HEAP32[$26_1 + 88 >> 2] = $28_1;
              HEAP32[$26_1 + 84 >> 2] = $25_1;
              HEAP32[$26_1 + 80 >> 2] = $22_1;
              $12_1 = $16_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $12_1;
              $11_1 = $11_1 + 96 | 0;
              $15_1 = $15_1 + 1 | 0;
              if (($15_1 | 0) != ($0_1 | 0)) {
               continue
              }
              break;
             };
             $12_1 = $21_1 + 6 | 0;
             $14_1 = $14_1 + $18_1 | 0;
             $20_1 = $18_1 + $20_1 | 0;
             $27_1 = $18_1 + $27_1 | 0;
             $24_1 = $18_1 + $24_1 | 0;
             if (($0_1 | 0) != ($35_1 | 0)) {
              continue
             }
             break;
            };
            $31_1 = $9_1 + $31_1 | 0;
            $8_1 = $8_1 + $9_1 | 0;
            $13_1 = $9_1 + $13_1 | 0;
            $17_1 = $9_1 + $17_1 | 0;
            if (($0_1 | 0) != ($36_1 | 0)) {
             continue
            }
            break;
           };
           $17_1 = 0;
           HEAP32[$6_1 + 68 >> 2] = 0;
           $12_1 = Math_imul($18_1, $18_1);
           $31_1 = $12_1 + $0_1 | 0;
           $8_1 = $0_1;
           $13_1 = $12_1;
           $9_1 = 0;
           $36_1 = 0;
           while (1) {
            $36_1 = $36_1 + 1 | 0;
            $14_1 = $17_1;
            $20_1 = $8_1;
            $27_1 = $13_1;
            $24_1 = $31_1;
            $35_1 = 0;
            while (1) {
             $11_1 = $9_1 << 4;
             $35_1 = $35_1 + 1 | 0;
             $21_1 = 0;
             while (1) {
              $40_1 = $21_1 + $24_1 | 0;
              $28_1 = $40_1 + 2 | 0;
              $26_1 = $21_1 + $27_1 | 0;
              $16_1 = $26_1 + 1 | 0;
              $25_1 = $14_1 + $21_1 | 0;
              $22_1 = $25_1 + 1 | 0;
              $44_1 = $21_1 + $20_1 | 0;
              $23_1 = $44_1 + 2 | 0;
              $15_1 = $9_1;
              if (($10_1 | 0) == ($9_1 | 0)) {
               $16($6_1 + 60 | 0);
               $7_1 = HEAP32[$6_1 + 64 >> 2];
              }
              $7_1 = $7_1 + $11_1 | 0;
              HEAP32[$7_1 >> 2] = $25_1;
              HEAP32[$7_1 + 12 >> 2] = $28_1;
              HEAP32[$7_1 + 8 >> 2] = $22_1;
              HEAP32[$7_1 + 4 >> 2] = $16_1;
              $32_1 = $15_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $32_1;
              $7_1 = HEAP32[$6_1 + 60 >> 2];
              if (($32_1 | 0) == ($7_1 | 0)) {
               $16($6_1 + 60 | 0);
               $7_1 = HEAP32[$6_1 + 60 >> 2];
              }
              $10_1 = HEAP32[$6_1 + 64 >> 2];
              $9_1 = $10_1 + $11_1 | 0;
              HEAP32[$9_1 + 28 >> 2] = $28_1;
              HEAP32[$9_1 + 24 >> 2] = $23_1;
              HEAP32[$9_1 + 20 >> 2] = $22_1;
              HEAP32[$9_1 + 16 >> 2] = $25_1;
              $22_1 = $32_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $22_1;
              if (($7_1 | 0) == ($22_1 | 0)) {
               $16($6_1 + 60 | 0);
               $10_1 = HEAP32[$6_1 + 64 >> 2];
               $7_1 = HEAP32[$6_1 + 60 >> 2];
              }
              $9_1 = $10_1 + $11_1 | 0;
              HEAP32[$9_1 + 44 >> 2] = $28_1;
              $32_1 = $44_1 + 1 | 0;
              HEAP32[$9_1 + 40 >> 2] = $32_1;
              HEAP32[$9_1 + 36 >> 2] = $23_1;
              HEAP32[$9_1 + 32 >> 2] = $25_1;
              $9_1 = $22_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $9_1;
              if (($7_1 | 0) == ($9_1 | 0)) {
               $16($6_1 + 60 | 0);
               $10_1 = HEAP32[$6_1 + 64 >> 2];
              }
              $7_1 = $10_1 + $11_1 | 0;
              HEAP32[$7_1 + 60 >> 2] = $28_1;
              $23_1 = $40_1 + 1 | 0;
              HEAP32[$7_1 + 56 >> 2] = $23_1;
              HEAP32[$7_1 + 52 >> 2] = $32_1;
              HEAP32[$7_1 + 48 >> 2] = $25_1;
              $22_1 = $9_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $22_1;
              $10_1 = HEAP32[$6_1 + 60 >> 2];
              if (($22_1 | 0) == ($10_1 | 0)) {
               $16($6_1 + 60 | 0);
               $10_1 = HEAP32[$6_1 + 60 >> 2];
              }
              $7_1 = HEAP32[$6_1 + 64 >> 2];
              $9_1 = $11_1 + $7_1 | 0;
              HEAP32[$9_1 + 76 >> 2] = $28_1;
              HEAP32[$9_1 + 72 >> 2] = $26_1;
              HEAP32[$9_1 + 68 >> 2] = $23_1;
              HEAP32[$9_1 - -64 >> 2] = $25_1;
              $22_1 = $22_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $22_1;
              if (($10_1 | 0) == ($22_1 | 0)) {
               $16($6_1 + 60 | 0);
               $10_1 = HEAP32[$6_1 + 60 >> 2];
               $7_1 = HEAP32[$6_1 + 64 >> 2];
              }
              $9_1 = $7_1 + $11_1 | 0;
              HEAP32[$9_1 + 92 >> 2] = $28_1;
              HEAP32[$9_1 + 88 >> 2] = $16_1;
              HEAP32[$9_1 + 84 >> 2] = $26_1;
              HEAP32[$9_1 + 80 >> 2] = $25_1;
              $9_1 = $22_1 + 1 | 0;
              HEAP32[$6_1 + 68 >> 2] = $9_1;
              $11_1 = $11_1 + 96 | 0;
              $21_1 = $21_1 + 1 | 0;
              if (($21_1 | 0) != ($0_1 | 0)) {
               continue
              }
              break;
             };
             $9_1 = $15_1 + 6 | 0;
             $14_1 = $14_1 + $18_1 | 0;
             $20_1 = $18_1 + $20_1 | 0;
             $27_1 = $18_1 + $27_1 | 0;
             $24_1 = $18_1 + $24_1 | 0;
             if (($0_1 | 0) != ($35_1 | 0)) {
              continue
             }
             break;
            };
            $17_1 = $12_1 + $17_1 | 0;
            $8_1 = $8_1 + $12_1 | 0;
            $13_1 = $12_1 + $13_1 | 0;
            $31_1 = $12_1 + $31_1 | 0;
            if (($0_1 | 0) != ($36_1 | 0)) {
             continue
            }
            break;
           };
           $8_1 = Math_imul($9_1, 36);
           if ($9_1 >>> 0 < 59652324) {
            $17_1 = HEAP32[$6_1 + 52 >> 2];
            $12_1 = HEAP32[$6_1 + 56 >> 2];
            block7 : {
             block6 : {
              if (!$8_1) {
               $14_1 = 4;
               $8_1 = 0;
               break block6;
              }
              $14_1 = $73($8_1);
              if (!$14_1) {
               break block7
              }
              $8_1 = $9_1;
             }
             HEAP32[$6_1 + 80 >> 2] = 0;
             HEAP32[$6_1 + 76 >> 2] = $14_1;
             HEAP32[$6_1 + 72 >> 2] = $8_1;
             if (!$9_1) {
              break block8
             }
             $8_1 = $9_1 << 2;
             $13_1 = $73($8_1);
             if ($13_1) {
              $10_1 = 0;
              HEAP32[$6_1 + 92 >> 2] = 0;
              HEAP32[$6_1 + 88 >> 2] = $13_1;
              HEAP32[$6_1 + 84 >> 2] = $9_1;
              $27_1 = ($9_1 << 4) + $7_1 | 0;
              $11_1 = 0;
              $15_1 = 0;
              while (1) {
               block13 : {
                block12 : {
                 block11 : {
                  block10 : {
                   block9 : {
                    $8_1 = HEAP32[$7_1 >> 2];
                    if ($8_1 >>> 0 < $12_1 >>> 0) {
                     $13_1 = HEAP32[$7_1 + 4 >> 2];
                     if ($13_1 >>> 0 >= $12_1 >>> 0) {
                      break block9
                     }
                     $9_1 = HEAP32[$7_1 + 8 >> 2];
                     if ($9_1 >>> 0 >= $12_1 >>> 0) {
                      break block10
                     }
                     $20_1 = HEAP32[$7_1 + 12 >> 2];
                     if ($20_1 >>> 0 >= $12_1 >>> 0) {
                      break block11
                     }
                     $20_1 = Math_imul($20_1, 12) + $17_1 | 0;
                     $8_1 = Math_imul($8_1, 12) + $17_1 | 0;
                     $19_1 = HEAPF32[$8_1 >> 2];
                     $30_1 = Math_fround(HEAPF32[$20_1 >> 2] - $19_1);
                     $13_1 = Math_imul($13_1, 12) + $17_1 | 0;
                     $29_1 = HEAPF32[$8_1 + 4 >> 2];
                     $37_1 = Math_fround(HEAPF32[$13_1 + 4 >> 2] - $29_1);
                     $9_1 = Math_imul($9_1, 12) + $17_1 | 0;
                     $33_1 = HEAPF32[$8_1 + 8 >> 2];
                     $38_1 = Math_fround(HEAPF32[$9_1 + 8 >> 2] - $33_1);
                     $41_1 = Math_fround(HEAPF32[$13_1 + 8 >> 2] - $33_1);
                     $42_1 = Math_fround(HEAPF32[$9_1 + 4 >> 2] - $29_1);
                     $45_1 = Math_fround(Math_fround($37_1 * $38_1) - Math_fround($41_1 * $42_1));
                     $34_1 = Math_fround(HEAPF32[$13_1 >> 2] - $19_1);
                     $33_1 = Math_fround(HEAPF32[$20_1 + 8 >> 2] - $33_1);
                     $43_1 = Math_fround(HEAPF32[$20_1 + 4 >> 2] - $29_1);
                     $46_1 = Math_fround(Math_fround($42_1 * $33_1) - Math_fround($38_1 * $43_1));
                     $29_1 = Math_fround(HEAPF32[$9_1 >> 2] - $19_1);
                     $19_1 = Math_fround($37_1 * $33_1);
                     $39_1 = Math_fround($41_1 * $43_1);
                     $47_1 = Math_fround(Math_fround($30_1 * $45_1) + Math_fround(Math_fround($34_1 * $46_1) - Math_fround($29_1 * Math_fround($19_1 - $39_1))));
                     $48_1 = Math_fround(Math_abs($47_1));
                     if ($48_1 < Math_fround(9.999999960041972e-13)) {
                      break block12
                     }
                     $39_1 = Math_fround($39_1 - $19_1);
                     $19_1 = Math_fround(Math_fround(1.0) / $47_1);
                     $39_1 = Math_fround($39_1 * $19_1);
                     if (HEAP32[$6_1 + 72 >> 2] == ($15_1 | 0)) {
                      $17($6_1 + 72 | 0);
                      $14_1 = HEAP32[$6_1 + 76 >> 2];
                     }
                     $8_1 = $10_1 + $14_1 | 0;
                     HEAPF32[$8_1 >> 2] = $46_1 * $19_1;
                     HEAPF32[$8_1 + 32 >> 2] = Math_fround(Math_fround($34_1 * $42_1) - Math_fround($37_1 * $29_1)) * $19_1;
                     HEAPF32[$8_1 + 28 >> 2] = Math_fround(Math_fround($41_1 * $29_1) - Math_fround($34_1 * $38_1)) * $19_1;
                     HEAPF32[$8_1 + 24 >> 2] = $45_1 * $19_1;
                     HEAPF32[$8_1 + 20 >> 2] = Math_fround(Math_fround($37_1 * $30_1) - Math_fround($34_1 * $43_1)) * $19_1;
                     HEAPF32[$8_1 + 16 >> 2] = Math_fround(Math_fround($34_1 * $33_1) - Math_fround($41_1 * $30_1)) * $19_1;
                     HEAPF32[$8_1 + 12 >> 2] = $39_1;
                     HEAPF32[$8_1 + 8 >> 2] = Math_fround(Math_fround($29_1 * $43_1) - Math_fround($42_1 * $30_1)) * $19_1;
                     HEAPF32[$8_1 + 4 >> 2] = Math_fround(Math_fround($38_1 * $30_1) - Math_fround($29_1 * $33_1)) * $19_1;
                     $11_1 = HEAP32[$6_1 + 92 >> 2];
                     break block13;
                    }
                    $8($8_1, $12_1, 1054120);
                    wasm2js_trap();
                   }
                   $8($13_1, $12_1, 1054136);
                   wasm2js_trap();
                  }
                  $8($9_1, $12_1, 1054152);
                  wasm2js_trap();
                 }
                 $8($20_1, $12_1, 1054168);
                 wasm2js_trap();
                }
                if (HEAP32[$6_1 + 72 >> 2] == ($15_1 | 0)) {
                 $17($6_1 + 72 | 0)
                }
                $14_1 = HEAP32[$6_1 + 76 >> 2];
                $8_1 = $14_1 + $10_1 | 0;
                HEAP32[$8_1 >> 2] = 1065353216;
                HEAP32[$8_1 + 4 >> 2] = 0;
                HEAP32[$8_1 + 32 >> 2] = 1065353216;
                $13_1 = $8_1 + 24 | 0;
                HEAP32[$13_1 >> 2] = 0;
                HEAP32[$13_1 + 4 >> 2] = 0;
                $13_1 = $8_1 + 16 | 0;
                HEAP32[$13_1 >> 2] = 1065353216;
                HEAP32[$13_1 + 4 >> 2] = 0;
                $8_1 = $8_1 + 8 | 0;
                HEAP32[$8_1 >> 2] = 0;
                HEAP32[$8_1 + 4 >> 2] = 0;
               }
               $15_1 = $15_1 + 1 | 0;
               HEAP32[$6_1 + 80 >> 2] = $15_1;
               if (HEAP32[$6_1 + 84 >> 2] == ($11_1 | 0)) {
                $18($6_1 + 84 | 0)
               }
               HEAPF32[HEAP32[$6_1 + 88 >> 2] + ($11_1 << 2) >> 2] = $48_1 / Math_fround(6.0);
               $11_1 = $11_1 + 1 | 0;
               HEAP32[$6_1 + 92 >> 2] = $11_1;
               $10_1 = $10_1 + 36 | 0;
               $7_1 = $7_1 + 16 | 0;
               if (($27_1 | 0) != ($7_1 | 0)) {
                continue
               }
               break;
              };
              $12_1 = HEAP32[$6_1 + 56 >> 2];
              $17_1 = HEAP32[$6_1 + 52 >> 2];
              break block14;
             }
             break block1;
            }
            break block1;
           }
           break block15;
          }
          break block1;
         }
         break block15;
        }
        break block15;
       }
       $13();
       wasm2js_trap();
      }
      $17_1 = HEAP32[$6_1 + 52 >> 2];
      HEAP32[$6_1 + 80 >> 2] = 0;
      HEAP32[$6_1 + 72 >> 2] = 0;
      HEAP32[$6_1 + 76 >> 2] = 4;
     }
     HEAP32[$6_1 + 92 >> 2] = 0;
     HEAP32[$6_1 + 84 >> 2] = 0;
     HEAP32[$6_1 + 88 >> 2] = 4;
    }
    HEAP32[$6_1 + 28 >> 2] = HEAP32[$6_1 + 80 >> 2];
    $8_1 = HEAP32[$6_1 + 76 >> 2];
    HEAP32[$6_1 + 20 >> 2] = HEAP32[$6_1 + 72 >> 2];
    HEAP32[$6_1 + 24 >> 2] = $8_1;
    $8_1 = HEAP32[$6_1 + 88 >> 2];
    HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 84 >> 2];
    HEAP32[$6_1 + 36 >> 2] = $8_1;
    HEAP32[$6_1 + 40 >> 2] = HEAP32[$6_1 + 92 >> 2];
    $8_1 = HEAP32[$6_1 + 64 >> 2];
    HEAP32[$6_1 + 8 >> 2] = HEAP32[$6_1 + 60 >> 2];
    HEAP32[$6_1 + 12 >> 2] = $8_1;
    HEAP32[$6_1 + 16 >> 2] = HEAP32[$6_1 + 68 >> 2];
    $27_1 = HEAP32[$6_1 + 48 >> 2];
    $11_1 = HEAP32[263907];
    $19_1 = $100($5_1);
    $30_1 = $99($5_1);
    block16 : {
     if (!$12_1) {
      $20_1 = 4;
      $7_1 = 0;
      $14_1 = 0;
      $9_1 = 4;
      $8_1 = 0;
      break block16;
     }
     block19 : {
      block18 : {
       $13_1 = Math_imul($12_1, 12);
       $20_1 = $73($13_1);
       if ($20_1) {
        $5_1 = Math_fround(Math_fround($1_1 * Math_fround($0_1 >>> 0)) * Math_fround(.5));
        $15_1 = 0;
        block17 : {
         if (($12_1 | 0) != 1) {
          $9_1 = $12_1 & 1;
          $14_1 = $12_1 & -2;
          $10_1 = 0;
          while (1) {
           $8_1 = $10_1 + $20_1 | 0;
           $7_1 = $10_1 + $17_1 | 0;
           HEAPF32[$8_1 >> 2] = HEAPF32[$7_1 >> 2] - $5_1;
           HEAPF32[$8_1 + 8 >> 2] = HEAPF32[$7_1 + 8 >> 2] - $5_1;
           HEAPF32[$8_1 + 4 >> 2] = HEAPF32[$7_1 + 4 >> 2] - $5_1;
           HEAPF32[$8_1 + 20 >> 2] = HEAPF32[$7_1 + 20 >> 2] - $5_1;
           HEAPF32[$8_1 + 16 >> 2] = HEAPF32[$7_1 + 16 >> 2] - $5_1;
           HEAPF32[$8_1 + 12 >> 2] = HEAPF32[$7_1 + 12 >> 2] - $5_1;
           $10_1 = $10_1 + 24 | 0;
           $15_1 = $15_1 + 2 | 0;
           if (($14_1 | 0) != ($15_1 | 0)) {
            continue
           }
           break;
          };
          if (!$9_1) {
           break block17
          }
         }
         $7_1 = Math_imul($15_1, 12);
         $8_1 = $7_1 + $20_1 | 0;
         $7_1 = $7_1 + $17_1 | 0;
         HEAPF32[$8_1 + 8 >> 2] = HEAPF32[$7_1 + 8 >> 2] - $5_1;
         HEAPF32[$8_1 + 4 >> 2] = HEAPF32[$7_1 + 4 >> 2] - $5_1;
         HEAPF32[$8_1 >> 2] = HEAPF32[$7_1 >> 2] - $5_1;
        }
        $13_1 = $13_1 + $17_1 | 0;
        $10_1 = Math_imul($11_1, 36);
        $1_1 = Math_fround($1_1 * Math_fround(.44999998807907104));
        $21_1 = HEAP32[263905];
        $15_1 = $11_1;
        $7_1 = $17_1;
        while (1) {
         $34_1 = Math_fround(HEAPF32[$7_1 >> 2] - $5_1);
         $29_1 = Math_fround(HEAPF32[$7_1 + 8 >> 2] - $5_1);
         $37_1 = Math_fround(Math_fround($4_1 - Math_fround($30_1 * $34_1)) + Math_fround($19_1 * $29_1));
         $38_1 = Math_fround($3_1 + HEAPF32[$7_1 + 4 >> 2]);
         if (($15_1 | 0) == ($21_1 | 0)) {
          $4();
          $21_1 = HEAP32[263905];
         }
         $8_1 = HEAP32[263906] + $10_1 | 0;
         HEAPF32[$8_1 >> 2] = Math_fround($2_1 + Math_fround($19_1 * $34_1)) + Math_fround($30_1 * $29_1);
         $9_1 = $8_1 + 12 | 0;
         HEAP32[$9_1 >> 2] = 0;
         HEAP32[$9_1 + 4 >> 2] = 0;
         HEAPF32[$8_1 + 8 >> 2] = $37_1;
         HEAPF32[$8_1 + 4 >> 2] = $38_1;
         HEAP32[$8_1 + 20 >> 2] = 0;
         HEAPF32[$8_1 + 32 >> 2] = $1_1;
         $8_1 = $8_1 + 24 | 0;
         HEAP32[$8_1 >> 2] = 1065353216;
         HEAP32[$8_1 + 4 >> 2] = 0;
         $15_1 = $15_1 + 1 | 0;
         HEAP32[263907] = $15_1;
         $10_1 = $10_1 + 36 | 0;
         $7_1 = $7_1 + 12 | 0;
         if (($13_1 | 0) != ($7_1 | 0)) {
          continue
         }
         break;
        };
        if (!$18_1) {
         break block18
        }
        $9_1 = $73(16);
        if (!$9_1) {
         break block19
        }
        HEAP32[$9_1 >> 2] = $11_1;
        $8_1 = 1;
        $14_1 = 4;
        $7_1 = 1;
        while (1) {
         $13_1 = $7_1 >>> 0 < $12_1 >>> 0 ? $12_1 : $7_1;
         while (1) {
          $10_1 = $7_1;
          if (($13_1 | 0) == ($7_1 | 0)) {
           $7_1 = $12_1;
           break block16;
          }
          $7_1 = ($10_1 >>> 0) / ($18_1 >>> 0) | 0;
          $24_1 = ($7_1 >>> 0) / ($18_1 >>> 0) | 0;
          $31_1 = ($24_1 >>> 0) % ($18_1 >>> 0) | 0;
          block20 : {
           if (!$31_1) {
            break block20
           }
           if (($0_1 | 0) == ($31_1 | 0)) {
            break block20
           }
           $24_1 = $7_1 - Math_imul($18_1, $24_1) | 0;
           if (!$24_1) {
            break block20
           }
           if (($0_1 | 0) == ($24_1 | 0)) {
            break block20
           }
           $24_1 = $10_1 - Math_imul($7_1, $18_1) | 0;
           if (!$24_1) {
            break block20
           }
           $7_1 = $10_1 + 1 | 0;
           if (($0_1 | 0) != ($24_1 | 0)) {
            continue
           }
          }
          break;
         };
         $7_1 = $10_1 + 1 | 0;
         $13_1 = $8_1 + 1 | 0;
         block21 : {
          if (($8_1 | 0) != ($14_1 | 0)) {
           break block21
          }
          $14_1 = $8_1 << 1;
          $14_1 = $13_1 >>> 0 < $14_1 >>> 0 ? $14_1 : $13_1;
          block22 : {
           if ($14_1 >>> 0 > 536870911) {
            $15_1 = 0;
            $0_1 = $6_1 + 84 | 0;
            break block22;
           }
           $14_1 = $14_1 >>> 0 <= 4 ? 4 : $14_1;
           $15_1 = $14_1 << 2;
           $9_1 = $2($9_1, $8_1 << 2, $15_1);
           if ($9_1) {
            break block21
           }
           HEAP32[$6_1 + 84 >> 2] = 4;
           $0_1 = $6_1 + 72 | 0;
          }
          HEAP32[$0_1 >> 2] = $15_1;
          $1(HEAP32[$6_1 + 84 >> 2]);
          wasm2js_trap();
         }
         HEAP32[($8_1 << 2) + $9_1 >> 2] = $10_1 + $11_1;
         $8_1 = $13_1;
         continue;
        };
       }
       $1(4);
       wasm2js_trap();
      }
      $19(1050596);
      wasm2js_trap();
     }
     $1(4);
     wasm2js_trap();
    }
    $13_1 = HEAP32[263945];
    if (($13_1 | 0) == HEAP32[263943]) {
     $3()
    }
    $0_1 = HEAP32[263944] + ($13_1 << 5) | 0;
    HEAP32[$0_1 + 28 >> 2] = $12_1;
    HEAP32[$0_1 + 24 >> 2] = $11_1;
    HEAP32[$0_1 + 20 >> 2] = $7_1;
    HEAP32[$0_1 + 16 >> 2] = $20_1;
    HEAP32[$0_1 + 12 >> 2] = $7_1;
    HEAP32[$0_1 + 8 >> 2] = $8_1;
    HEAP32[$0_1 + 4 >> 2] = $9_1;
    HEAP32[$0_1 >> 2] = $14_1;
    $10_1 = $13_1 + 1 | 0;
    HEAP32[263945] = $10_1;
    $1_1 = HEAPF32[263949];
    $2_1 = Math_fround($1_1 * Math_fround(1.0e3));
    $8_1 = HEAP32[263913];
    if (($8_1 | 0) == HEAP32[263911]) {
     $20();
     $10_1 = HEAP32[263945];
    }
    $0_1 = HEAP32[263912] + Math_imul($8_1, 56) | 0;
    HEAP32[$0_1 + 32 >> 2] = HEAP32[$6_1 + 40 >> 2];
    $7_1 = HEAP32[$6_1 + 36 >> 2];
    HEAP32[$0_1 + 24 >> 2] = HEAP32[$6_1 + 32 >> 2];
    HEAP32[$0_1 + 28 >> 2] = $7_1;
    $7_1 = HEAP32[$6_1 + 28 >> 2];
    HEAP32[$0_1 + 16 >> 2] = HEAP32[$6_1 + 24 >> 2];
    HEAP32[$0_1 + 20 >> 2] = $7_1;
    $7_1 = HEAP32[$6_1 + 20 >> 2];
    HEAP32[$0_1 + 8 >> 2] = HEAP32[$6_1 + 16 >> 2];
    HEAP32[$0_1 + 12 >> 2] = $7_1;
    $7_1 = HEAP32[$6_1 + 12 >> 2];
    HEAP32[$0_1 >> 2] = HEAP32[$6_1 + 8 >> 2];
    HEAP32[$0_1 + 4 >> 2] = $7_1;
    HEAP32[$0_1 + 52 >> 2] = 0;
    HEAPF32[$0_1 + 48 >> 2] = $2_1;
    HEAPF32[$0_1 + 44 >> 2] = $1_1 * Math_fround(200.0);
    HEAP32[$0_1 + 40 >> 2] = $12_1;
    HEAP32[$0_1 + 36 >> 2] = $11_1;
    HEAP32[263913] = $8_1 + 1;
    if ($27_1) {
     $21($17_1, Math_imul($27_1, 12))
    }
    global$0 = $6_1 + 96 | 0;
    return $10_1 - 1 | 0;
   }
   $1(4);
   wasm2js_trap();
  }
  $1(0);
  wasm2js_trap();
 }
 
 function $15($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  block1 : {
   $1_1 = HEAP32[$0_1 >> 2];
   if ($1_1 >>> 0 > 89478485) {
    $0_1 = $2_1 + 12 | 0
   } else {
    $3_1 = $1_1 << 1;
    $4_1 = $3_1 >>> 0 <= 4 ? 4 : $3_1;
    $3_1 = Math_imul($4_1, 12);
    block : {
     if ($1_1) {
      $1_1 = $2(HEAP32[$0_1 + 4 >> 2], Math_imul($1_1, 12), $3_1);
      break block;
     }
     $1_1 = $73($3_1);
    }
    if ($1_1) {
     break block1
    }
    HEAP32[$2_1 + 12 >> 2] = 4;
    $0_1 = $2_1 + 8 | 0;
   }
   HEAP32[$0_1 >> 2] = $3_1;
   $1(HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $16($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $5_1 = $2_1 + 12 | 0;
  block2 : {
   $4_1 = HEAP32[$0_1 >> 2];
   block : {
    if ($4_1 >>> 0 > 134217727) {
     break block
    }
    $1_1 = $4_1 << 1;
    $6_1 = $1_1 >>> 0 <= 4 ? 4 : $1_1;
    $1_1 = $6_1 << 4;
    if ($1_1 >>> 0 > 2147483644) {
     break block
    }
    block1 : {
     if ($4_1) {
      $3_1 = $2(HEAP32[$0_1 + 4 >> 2], $4_1 << 4, $1_1);
      break block1;
     }
     $3_1 = $73($1_1);
    }
    if ($3_1) {
     break block2
    }
    HEAP32[$2_1 + 12 >> 2] = 4;
    $5_1 = $2_1 + 8 | 0;
    $3_1 = $1_1;
   }
   HEAP32[$5_1 >> 2] = $3_1;
   $1(HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $6_1;
  HEAP32[$0_1 + 4 >> 2] = $3_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $17($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  block1 : {
   $1_1 = HEAP32[$0_1 >> 2];
   if ($1_1 >>> 0 > 29826161) {
    $0_1 = $2_1 + 12 | 0
   } else {
    $3_1 = $1_1 << 1;
    $4_1 = $3_1 >>> 0 <= 4 ? 4 : $3_1;
    $3_1 = Math_imul($4_1, 36);
    block : {
     if ($1_1) {
      $1_1 = $2(HEAP32[$0_1 + 4 >> 2], Math_imul($1_1, 36), $3_1);
      break block;
     }
     $1_1 = $73($3_1);
    }
    if ($1_1) {
     break block1
    }
    HEAP32[$2_1 + 12 >> 2] = 4;
    $0_1 = $2_1 + 8 | 0;
   }
   HEAP32[$0_1 >> 2] = $3_1;
   $1(HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $18($0_1) {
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
      $3_1 = $2(HEAP32[$0_1 + 4 >> 2], $4_1 << 2, $1_1);
      break block1;
     }
     $3_1 = $73($1_1);
    }
    if ($3_1) {
     break block2
    }
    HEAP32[$2_1 + 12 >> 2] = 4;
    $5_1 = $2_1 + 8 | 0;
    $3_1 = $1_1;
   }
   HEAP32[$5_1 >> 2] = $3_1;
   $1(HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $6_1;
  HEAP32[$0_1 + 4 >> 2] = $3_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $19($0_1) {
  $36(1051591, 51, $0_1);
  wasm2js_trap();
 }
 
 function $20() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $0_1 = $1_1 + 12 | 0;
  block1 : {
   $2_1 = HEAP32[263911];
   if ($2_1 >>> 0 <= 19173961) {
    $0_1 = $2_1 << 1;
    $4_1 = $0_1 >>> 0 <= 4 ? 4 : $0_1;
    $3_1 = Math_imul($4_1, 56);
    block : {
     if ($2_1) {
      $0_1 = $2(HEAP32[263912], Math_imul($2_1, 56), $3_1);
      break block;
     }
     $0_1 = $73($3_1);
    }
    if ($0_1) {
     break block1
    }
    HEAP32[$1_1 + 12 >> 2] = 4;
    $0_1 = $1_1 + 8 | 0;
   }
   HEAP32[$0_1 >> 2] = $3_1;
   $1(HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[263912] = $0_1;
  HEAP32[263911] = $4_1;
  global$0 = $1_1 + 16 | 0;
 }
 
 function $21($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block : {
   $2_1 = HEAP32[$0_1 - 4 >> 2];
   $3_1 = $2_1 & -8;
   $2_1 = $2_1 & 3;
   if ($3_1 >>> 0 >= ($2_1 ? 4 : 8) + $1_1 >>> 0) {
    if ($1_1 + 39 >>> 0 < $3_1 >>> 0 ? $2_1 : 0) {
     break block
    }
    $80($0_1);
    return;
   }
   $48(1055028, 46, 1055076);
   wasm2js_trap();
  }
  $48(1055092, 46, 1055140);
  wasm2js_trap();
 }
 
 function $22() {
  if (HEAP32[263900] == 2) {
   $13();
   wasm2js_trap();
  }
  return HEAP32[263907];
 }
 
 function $23($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = Math_fround($1_1);
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  if (HEAP32[263900] == 2) {
   $13();
   wasm2js_trap();
  }
  HEAPF32[263904] = $3_1;
  HEAPF32[263903] = $2_1;
  HEAPF32[263902] = $1_1;
  HEAP32[263901] = $0_1;
  HEAP32[263900] = 1;
 }
 
 function $24() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0);
  if (HEAP32[263900] != 2) {
   HEAP32[263948] = 0;
   $0_1 = HEAP32[263907];
   if (!$0_1) {
    return HEAP32[263947]
   }
   $1_1 = HEAP32[263906];
   $5_1 = $1_1 + Math_imul($0_1, 36) | 0;
   $3_1 = HEAP32[263946];
   $0_1 = 0;
   while (1) {
    $6_1 = HEAPF32[$1_1 + 32 >> 2];
    $7_1 = HEAPF32[$1_1 + 8 >> 2];
    $8_1 = HEAPF32[$1_1 + 4 >> 2];
    $9_1 = HEAPF32[$1_1 >> 2];
    if ($3_1 - $0_1 >>> 0 <= 3) {
     $0($0_1);
     $3_1 = HEAP32[263946];
     $0_1 = HEAP32[263948];
    }
    $4_1 = HEAP32[263947];
    $2_1 = $4_1 + ($0_1 << 2) | 0;
    HEAPF32[$2_1 + 12 >> 2] = $6_1;
    HEAPF32[$2_1 + 8 >> 2] = $7_1;
    HEAPF32[$2_1 + 4 >> 2] = $8_1;
    HEAPF32[$2_1 >> 2] = $9_1;
    $0_1 = $0_1 + 4 | 0;
    HEAP32[263948] = $0_1;
    $1_1 = $1_1 + 36 | 0;
    if (($5_1 | 0) != ($1_1 | 0)) {
     continue
    }
    break;
   };
   return $4_1 | 0;
  }
  $13();
  wasm2js_trap();
 }
 
 function $25($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = Math_fround($1_1);
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  var $4_1 = 0, $5_1 = 0, $6_1 = 0;
  block1 : {
   block : {
    if (HEAP32[263900] != 2) {
     $5_1 = HEAP32[263945];
     if ($5_1 >>> 0 <= $0_1 >>> 0) {
      break block
     }
     $4_1 = HEAP32[263907];
     $0_1 = HEAP32[263944] + ($0_1 << 5) | 0;
     $5_1 = HEAP32[$0_1 + 28 >> 2];
     $0_1 = HEAP32[$0_1 + 24 >> 2];
     $6_1 = $0_1 + $5_1 | 0;
     if ($5_1 >>> 0 > $6_1 >>> 0) {
      break block1
     }
     if ($4_1 >>> 0 < $6_1 >>> 0) {
      break block1
     }
     block2 : {
      if (!$5_1) {
       break block2
      }
      $4_1 = HEAP32[263906] + Math_imul($0_1, 36) | 0;
      $0_1 = $4_1;
      $5_1 = Math_imul($5_1, 36);
      $6_1 = $5_1 - 36 | 0;
      if (!(($6_1 >>> 0) / 36 & 1)) {
       HEAPF32[$0_1 + 20 >> 2] = $3_1 + HEAPF32[$0_1 + 20 >> 2];
       HEAPF32[$0_1 + 16 >> 2] = $2_1 + HEAPF32[$0_1 + 16 >> 2];
       HEAPF32[$0_1 + 12 >> 2] = $1_1 + HEAPF32[$0_1 + 12 >> 2];
       $0_1 = $0_1 + 36 | 0;
      }
      if ($6_1 >>> 0 < 36) {
       break block2
      }
      $5_1 = $4_1 + $5_1 | 0;
      while (1) {
       $4_1 = $0_1 + 20 | 0;
       HEAPF32[$4_1 >> 2] = $3_1 + HEAPF32[$4_1 >> 2];
       $4_1 = $0_1 + 16 | 0;
       HEAPF32[$4_1 >> 2] = $2_1 + HEAPF32[$4_1 >> 2];
       $4_1 = $0_1 + 12 | 0;
       HEAPF32[$4_1 >> 2] = $1_1 + HEAPF32[$4_1 >> 2];
       $4_1 = $0_1 + 48 | 0;
       HEAPF32[$4_1 >> 2] = $1_1 + HEAPF32[$4_1 >> 2];
       $4_1 = $0_1 + 52 | 0;
       HEAPF32[$4_1 >> 2] = $2_1 + HEAPF32[$4_1 >> 2];
       $4_1 = $0_1 + 56 | 0;
       HEAPF32[$4_1 >> 2] = $3_1 + HEAPF32[$4_1 >> 2];
       $0_1 = $0_1 + 72 | 0;
       if (($5_1 | 0) != ($0_1 | 0)) {
        continue
       }
       break;
      };
     }
     return;
    }
    $13();
    wasm2js_trap();
   }
   $8($0_1, $5_1, 1050820);
   wasm2js_trap();
  }
  $26($0_1, $6_1, $4_1, 1050836);
  wasm2js_trap();
 }
 
 function $26($0_1, $1_1, $2_1, $3_1) {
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
    HEAP32[$4_1 + 28 >> 2] = 1;
    HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
    HEAP32[$4_1 + 20 >> 2] = 1;
    $36(1048576, $4_1 + 16 | 0, $3_1);
    wasm2js_trap();
   }
   HEAP32[$4_1 + 8 >> 2] = $0_1;
   HEAP32[$4_1 + 12 >> 2] = $2_1;
   HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
   HEAP32[$4_1 + 28 >> 2] = 1;
   HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
   HEAP32[$4_1 + 20 >> 2] = 1;
   $36(1048671, $4_1 + 16 | 0, $3_1);
   wasm2js_trap();
  }
  HEAP32[$4_1 + 8 >> 2] = $1_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
  HEAP32[$4_1 + 28 >> 2] = 1;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = 1;
  $36(1048728, $4_1 + 16 | 0, $3_1);
  wasm2js_trap();
 }
 
 function $27() {
  if (HEAP32[263900] == 2) {
   $13();
   wasm2js_trap();
  }
  HEAP32[263900] = 0;
 }
 
 function $28() {
  return HEAP32[264068];
 }
 
 function $29($0_1, $1_1, $2_1, $3_1) {
  $0_1 = Math_fround($0_1);
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = Math_fround($3_1);
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  block : {
   if (HEAP32[263900] == 2) {
    break block
   }
   $4_1 = HEAP32[263905];
   if ($4_1) {
    $21(HEAP32[263906], Math_imul($4_1, 36))
   }
   $4_1 = HEAP32[263908];
   if ($4_1) {
    $21(HEAP32[263909], Math_imul($4_1, 144))
   }
   $5_1 = HEAP32[263913];
   if ($5_1) {
    $4_1 = HEAP32[263912];
    while (1) {
     $6_1 = HEAP32[$4_1 >> 2];
     if ($6_1) {
      $21(HEAP32[$4_1 + 4 >> 2], $6_1 << 4)
     }
     $6_1 = HEAP32[$4_1 + 12 >> 2];
     if ($6_1) {
      $21(HEAP32[$4_1 + 16 >> 2], Math_imul($6_1, 36))
     }
     $6_1 = HEAP32[$4_1 + 24 >> 2];
     if ($6_1) {
      $21(HEAP32[$4_1 + 28 >> 2], $6_1 << 2)
     }
     $4_1 = $4_1 + 56 | 0;
     $5_1 = $5_1 - 1 | 0;
     if ($5_1) {
      continue
     }
     break;
    };
   }
   $4_1 = HEAP32[263911];
   if ($4_1) {
    $21(HEAP32[263912], Math_imul($4_1, 56))
   }
   $5_1 = HEAP32[263932];
   if ($5_1) {
    $4_1 = HEAP32[263931];
    while (1) {
     $6_1 = HEAP32[$4_1 >> 2];
     $7_1 = HEAP32[$4_1 + 4 >> 2];
     $8_1 = HEAP32[$7_1 >> 2];
     if ($8_1) {
      FUNCTION_TABLE[$8_1 | 0]($6_1)
     }
     $7_1 = HEAP32[$7_1 + 4 >> 2];
     if ($7_1) {
      $21($6_1, $7_1)
     }
     $4_1 = $4_1 + 8 | 0;
     $5_1 = $5_1 - 1 | 0;
     if ($5_1) {
      continue
     }
     break;
    };
   }
   $4_1 = HEAP32[263930];
   if ($4_1) {
    $21(HEAP32[263931], $4_1 << 3)
   }
   $4_1 = HEAP32[263933];
   if ($4_1) {
    $21(HEAP32[263934], Math_imul($4_1, 48))
   }
   $4_1 = HEAP32[263936];
   if ($4_1) {
    $21(HEAP32[263937], Math_imul($4_1, 84))
   }
   $4_1 = HEAP32[263939];
   block1 : {
    if (!$4_1) {
     break block1
    }
    $5_1 = HEAP32[263940];
    $6_1 = HEAP32[$5_1 >> 2];
    if ($6_1) {
     FUNCTION_TABLE[$6_1 | 0]($4_1)
    }
    $5_1 = HEAP32[$5_1 + 4 >> 2];
    if (!$5_1) {
     break block1
    }
    $21($4_1, $5_1);
   }
   $4_1 = HEAP32[263941];
   block2 : {
    if (!$4_1) {
     break block2
    }
    $5_1 = HEAP32[263942];
    $6_1 = HEAP32[$5_1 >> 2];
    if ($6_1) {
     FUNCTION_TABLE[$6_1 | 0]($4_1)
    }
    $5_1 = HEAP32[$5_1 + 4 >> 2];
    if (!$5_1) {
     break block2
    }
    $21($4_1, $5_1);
   }
   $5_1 = HEAP32[263945];
   if ($5_1) {
    $4_1 = HEAP32[263944];
    while (1) {
     $6_1 = HEAP32[$4_1 >> 2];
     if ($6_1) {
      $21(HEAP32[$4_1 + 4 >> 2], $6_1 << 2)
     }
     $6_1 = HEAP32[$4_1 + 12 >> 2];
     if ($6_1) {
      $21(HEAP32[$4_1 + 16 >> 2], Math_imul($6_1, 12))
     }
     $4_1 = $4_1 + 32 | 0;
     $5_1 = $5_1 - 1 | 0;
     if ($5_1) {
      continue
     }
     break;
    };
   }
   $4_1 = HEAP32[263943];
   if ($4_1) {
    $21(HEAP32[263944], $4_1 << 5)
   }
   $4_1 = HEAP32[263946];
   if (!$4_1) {
    break block
   }
   $21(HEAP32[263947], $4_1 << 2);
  }
  HEAPF32[263952] = $3_1;
  HEAP32[263951] = $1_1;
  HEAPF32[263950] = $0_1;
  HEAP32[263949] = 1065353216;
  HEAP32[263947] = 4;
  HEAP32[263948] = 0;
  HEAP32[263945] = 0;
  HEAP32[263946] = 0;
  HEAP32[263943] = 0;
  HEAP32[263944] = 4;
  HEAP32[263938] = 0;
  HEAP32[263939] = 0;
  HEAP32[263936] = 0;
  HEAP32[263937] = 4;
  HEAP32[263934] = 4;
  HEAP32[263935] = 0;
  HEAP32[263932] = 0;
  HEAP32[263933] = 0;
  HEAP32[263930] = 0;
  HEAP32[263931] = 4;
  HEAP32[263927] = 730643660;
  HEAP32[263928] = 1050253722;
  HEAP32[263926] = 50;
  HEAP32[263924] = 1036831949;
  HEAP32[263925] = 1017370378;
  HEAP32[263922] = 0;
  HEAP32[263923] = 1056964608;
  HEAP32[263920] = 0;
  HEAP32[263921] = -1055066685;
  HEAP32[263918] = 1067030938;
  HEAP32[263919] = 897988541;
  HEAP32[263917] = 1;
  HEAP32[263916] = $2_1;
  HEAP32[263915] = 1;
  HEAP32[263913] = 0;
  HEAP32[263914] = 1015580809;
  HEAP32[263911] = 0;
  HEAP32[263912] = 4;
  HEAP32[263909] = 4;
  HEAP32[263910] = 0;
  HEAP32[263907] = 0;
  HEAP32[263908] = 0;
  HEAP32[263905] = 0;
  HEAP32[263906] = 4;
  HEAP32[263941] = 0;
  HEAP8[1055716] = 0;
  HEAP32[263900] = 0;
 }
 
 function $30($0_1, $1_1) {
  $0_1 = Math_fround($0_1);
  $1_1 = Math_fround($1_1);
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  if (HEAP32[263900] != 2) {
   HEAPF32[263949] = $0_1;
   HEAPF32[263921] = -$1_1;
   HEAP32[263922] = 0;
   HEAP32[263920] = 0;
   $3_1 = HEAP32[263913];
   block : {
    if (!$3_1) {
     break block
    }
    $1_1 = Math_fround($0_1 * Math_fround(1.0e3));
    $0_1 = Math_fround($0_1 * Math_fround(200.0));
    $4_1 = HEAP32[263912];
    $2_1 = $4_1;
    $5_1 = Math_imul($3_1, 56);
    $6_1 = $5_1 - 56 | 0;
    $3_1 = (($6_1 >>> 0) / 56 | 0) + 1 & 7;
    if ($3_1) {
     $3_1 = Math_imul($3_1, 56);
     while (1) {
      HEAPF32[$2_1 + 48 >> 2] = $1_1;
      HEAPF32[$2_1 + 44 >> 2] = $0_1;
      $2_1 = $2_1 + 56 | 0;
      $3_1 = $3_1 - 56 | 0;
      if ($3_1) {
       continue
      }
      break;
     };
    }
    if ($6_1 >>> 0 < 392) {
     break block
    }
    $3_1 = $4_1 + $5_1 | 0;
    while (1) {
     HEAPF32[$2_1 + 440 >> 2] = $1_1;
     HEAPF32[$2_1 + 436 >> 2] = $0_1;
     HEAPF32[$2_1 + 384 >> 2] = $1_1;
     HEAPF32[$2_1 + 380 >> 2] = $0_1;
     HEAPF32[$2_1 + 328 >> 2] = $1_1;
     HEAPF32[$2_1 + 324 >> 2] = $0_1;
     HEAPF32[$2_1 + 272 >> 2] = $1_1;
     HEAPF32[$2_1 + 268 >> 2] = $0_1;
     HEAPF32[$2_1 + 216 >> 2] = $1_1;
     HEAPF32[$2_1 + 212 >> 2] = $0_1;
     HEAPF32[$2_1 + 160 >> 2] = $1_1;
     HEAPF32[$2_1 + 156 >> 2] = $0_1;
     HEAPF32[$2_1 + 104 >> 2] = $1_1;
     HEAPF32[$2_1 + 100 >> 2] = $0_1;
     HEAPF32[$2_1 + 48 >> 2] = $1_1;
     HEAPF32[$2_1 + 44 >> 2] = $0_1;
     $2_1 = $2_1 + 448 | 0;
     if (($3_1 | 0) != ($2_1 | 0)) {
      continue
     }
     break;
    };
   }
   return;
  }
  $13();
  wasm2js_trap();
 }
 
 function $31($0_1) {
  $0_1 = Math_fround($0_1);
  var $1_1 = 0, $2_1 = 0, $3_1 = Math_fround(0), $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = 0, $13_1 = Math_fround(0), $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = 0, $19_1 = 0, $20_1 = Math_fround(0), $21_1 = 0, $22_1 = Math_fround(0), $23_1 = 0, $24_1 = 0, $25_1 = Math_fround(0), $26_1 = 0, $27_1 = 0, $28_1 = Math_fround(0), $29_1 = Math_fround(0), $30_1 = 0, $31_1 = 0, $32_1 = Math_fround(0), $33_1 = 0, $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = 0, $37_1 = Math_fround(0), $38_1 = Math_fround(0), $39_1 = 0, $40_1 = Math_fround(0), $41_1 = Math_fround(0), $42_1 = Math_fround(0);
  $12_1 = global$0 - 32 | 0;
  global$0 = $12_1;
  block : {
   block9 : {
    if (HEAP32[263900] != 2) {
     $6_1 = HEAP32[263932];
     HEAP32[263932] = 0;
     $32_1 = HEAPF32[263950];
     if ($6_1) {
      $1_1 = HEAP32[263931];
      while (1) {
       $4_1 = HEAP32[$1_1 >> 2];
       $5_1 = HEAP32[$1_1 + 4 >> 2];
       $2_1 = HEAP32[$5_1 >> 2];
       if ($2_1) {
        FUNCTION_TABLE[$2_1 | 0]($4_1)
       }
       $2_1 = HEAP32[$5_1 + 4 >> 2];
       if ($2_1) {
        $21($4_1, $2_1)
       }
       $1_1 = $1_1 + 8 | 0;
       $6_1 = $6_1 - 1 | 0;
       if ($6_1) {
        continue
       }
       break;
      };
     }
     $27_1 = HEAP32[263945];
     $39_1 = Math_imul($27_1, 28);
     if (!$27_1) {
      HEAP32[$12_1 + 24 >> 2] = 0;
      HEAP32[$12_1 + 16 >> 2] = 0;
      HEAP32[$12_1 + 20 >> 2] = 4;
      $33_1 = 4;
      break block;
     }
     $8_1 = HEAP32[263944];
     $33_1 = $73($39_1);
     if ($33_1) {
      $5_1 = HEAP32[263906];
      $6_1 = HEAP32[263907];
      block2 : {
       while (1) {
        $2_1 = ($15_1 << 5) + $8_1 | 0;
        $1_1 = HEAP32[$2_1 + 8 >> 2];
        block1 : {
         if (!$1_1) {
          $20_1 = Math_fround(3402823466385288598117041.0e14);
          $25_1 = Math_fround(-3402823466385288598117041.0e14);
          $11_1 = Math_fround(-3402823466385288598117041.0e14);
          $10_1 = Math_fround(-3402823466385288598117041.0e14);
          $17_1 = Math_fround(3402823466385288598117041.0e14);
          $22_1 = Math_fround(3402823466385288598117041.0e14);
          break block1;
         }
         $4_1 = $1_1 << 2;
         $2_1 = HEAP32[$2_1 + 4 >> 2];
         $20_1 = Math_fround(3402823466385288598117041.0e14);
         $25_1 = Math_fround(-3402823466385288598117041.0e14);
         $11_1 = Math_fround(-3402823466385288598117041.0e14);
         $10_1 = Math_fround(-3402823466385288598117041.0e14);
         $17_1 = Math_fround(3402823466385288598117041.0e14);
         $22_1 = Math_fround(3402823466385288598117041.0e14);
         while (1) {
          $1_1 = HEAP32[$2_1 >> 2];
          if ($1_1 >>> 0 >= $6_1 >>> 0) {
           break block2
          }
          $1_1 = $5_1 + Math_imul($1_1, 36) | 0;
          $13_1 = Math_fround(HEAPF32[$1_1 + 32 >> 2] + Math_fround(.019999999552965164));
          $7_1 = HEAPF32[$1_1 + 8 >> 2];
          $3_1 = Math_fround($7_1 + Math_fround($0_1 * HEAPF32[$1_1 + 20 >> 2]));
          $9_1 = $7_1 != $7_1 ? $3_1 : $7_1;
          $16_1 = $3_1 != $3_1 ? $9_1 : $3_1;
          $3_1 = Math_fround($13_1 + ($9_1 > $16_1 ? $9_1 : $16_1));
          $7_1 = $25_1 != $25_1 ? $3_1 : $25_1;
          $3_1 = $3_1 != $3_1 ? $7_1 : $3_1;
          $25_1 = $3_1 < $7_1 ? $7_1 : $3_1;
          $3_1 = Math_fround(($9_1 < $16_1 ? $9_1 : $16_1) - $13_1);
          $7_1 = $20_1 != $20_1 ? $3_1 : $20_1;
          $3_1 = $3_1 != $3_1 ? $7_1 : $3_1;
          $20_1 = $3_1 > $7_1 ? $7_1 : $3_1;
          $7_1 = HEAPF32[$1_1 + 4 >> 2];
          $3_1 = Math_fround($7_1 + Math_fround($0_1 * HEAPF32[$1_1 + 16 >> 2]));
          $9_1 = $7_1 != $7_1 ? $3_1 : $7_1;
          $16_1 = $3_1 != $3_1 ? $9_1 : $3_1;
          $3_1 = Math_fround($13_1 + ($9_1 > $16_1 ? $9_1 : $16_1));
          $7_1 = $11_1 != $11_1 ? $3_1 : $11_1;
          $3_1 = $3_1 != $3_1 ? $7_1 : $3_1;
          $11_1 = $3_1 < $7_1 ? $7_1 : $3_1;
          $3_1 = Math_fround(($9_1 < $16_1 ? $9_1 : $16_1) - $13_1);
          $7_1 = $17_1 != $17_1 ? $3_1 : $17_1;
          $3_1 = $3_1 != $3_1 ? $7_1 : $3_1;
          $17_1 = $3_1 > $7_1 ? $7_1 : $3_1;
          $7_1 = HEAPF32[$1_1 >> 2];
          $3_1 = Math_fround($7_1 + Math_fround($0_1 * HEAPF32[$1_1 + 12 >> 2]));
          $9_1 = $7_1 != $7_1 ? $3_1 : $7_1;
          $16_1 = $3_1 != $3_1 ? $9_1 : $3_1;
          $3_1 = Math_fround($13_1 + ($9_1 > $16_1 ? $9_1 : $16_1));
          $7_1 = $10_1 != $10_1 ? $3_1 : $10_1;
          $3_1 = $3_1 != $3_1 ? $7_1 : $3_1;
          $10_1 = $3_1 < $7_1 ? $7_1 : $3_1;
          $3_1 = Math_fround(($9_1 < $16_1 ? $9_1 : $16_1) - $13_1);
          $7_1 = $22_1 != $22_1 ? $3_1 : $22_1;
          $3_1 = $3_1 != $3_1 ? $7_1 : $3_1;
          $22_1 = $3_1 > $7_1 ? $7_1 : $3_1;
          $2_1 = $2_1 + 4 | 0;
          $4_1 = $4_1 - 4 | 0;
          if ($4_1) {
           continue
          }
          break;
         };
        }
        $1_1 = Math_imul($15_1, 28) + $33_1 | 0;
        HEAPF32[$1_1 + 24 >> 2] = $25_1;
        HEAPF32[$1_1 + 20 >> 2] = $11_1;
        HEAPF32[$1_1 + 16 >> 2] = $10_1;
        HEAPF32[$1_1 + 12 >> 2] = $20_1;
        HEAPF32[$1_1 + 8 >> 2] = $17_1;
        HEAPF32[$1_1 + 4 >> 2] = $22_1;
        HEAP32[$1_1 >> 2] = $15_1;
        $15_1 = $15_1 + 1 | 0;
        if (($27_1 | 0) != ($15_1 | 0)) {
         continue
        }
        break;
       };
       $14_1 = ($27_1 << 5) + $8_1 | 0;
       $22_1 = Math_fround(-$32_1);
       $15_1 = 0;
       while (1) {
        if (($15_1 | 0) == ($27_1 | 0)) {
         $8($27_1, $27_1, 1050852);
         wasm2js_trap();
        }
        $1_1 = Math_imul($15_1, 28) + $33_1 | 0;
        $13_1 = HEAPF32[$1_1 + 24 >> 2];
        $9_1 = HEAPF32[$1_1 + 16 >> 2];
        $16_1 = HEAPF32[$1_1 + 4 >> 2];
        $7_1 = HEAPF32[$1_1 + 12 >> 2];
        $3_1 = HEAPF32[$1_1 + 8 >> 2];
        HEAP32[$12_1 + 24 >> 2] = 0;
        HEAP32[$12_1 + 28 >> 2] = 0;
        HEAP32[$12_1 + 16 >> 2] = 0;
        HEAP32[$12_1 + 20 >> 2] = 0;
        block4 : {
         block3 : {
          if (!($3_1 < Math_fround(0.0))) {
           break block3
          }
          $1_1 = HEAP32[$8_1 + 8 >> 2];
          if (!$1_1) {
           break block3
          }
          $6_1 = $1_1 << 2;
          $2_1 = HEAP32[$8_1 + 4 >> 2];
          while (1) {
           $1_1 = HEAP32[$2_1 >> 2];
           $4_1 = $73(28);
           if (!$4_1) {
            break block4
           }
           HEAP32[$4_1 + 20 >> 2] = 1065353216;
           HEAP32[$4_1 + 24 >> 2] = 0;
           HEAP32[$4_1 + 12 >> 2] = 0;
           HEAP32[$4_1 + 16 >> 2] = 0;
           HEAP32[$4_1 + 4 >> 2] = 0;
           HEAP32[$4_1 + 8 >> 2] = 0;
           HEAP32[$4_1 >> 2] = $1_1;
           $5_1 = HEAP32[263932];
           if (($5_1 | 0) == HEAP32[263930]) {
            $32()
           }
           $2_1 = $2_1 + 4 | 0;
           $1_1 = HEAP32[263931] + ($5_1 << 3) | 0;
           HEAP32[$1_1 + 4 >> 2] = 1050868;
           HEAP32[$1_1 >> 2] = $4_1;
           HEAP32[263932] = $5_1 + 1;
           $6_1 = $6_1 - 4 | 0;
           if ($6_1) {
            continue
           }
           break;
          };
         }
         block5 : {
          if (!($16_1 < $22_1)) {
           break block5
          }
          $1_1 = HEAP32[$8_1 + 8 >> 2];
          if (!$1_1) {
           break block5
          }
          $6_1 = $1_1 << 2;
          $2_1 = HEAP32[$8_1 + 4 >> 2];
          while (1) {
           $1_1 = HEAP32[$2_1 >> 2];
           $4_1 = $73(28);
           if (!$4_1) {
            break block4
           }
           HEAP32[$4_1 + 24 >> 2] = 0;
           HEAP32[$4_1 + 16 >> 2] = 1065353216;
           HEAP32[$4_1 + 20 >> 2] = 0;
           HEAP32[$4_1 + 8 >> 2] = 0;
           HEAP32[$4_1 + 12 >> 2] = 0;
           HEAPF32[$4_1 + 4 >> 2] = $22_1;
           HEAP32[$4_1 >> 2] = $1_1;
           $5_1 = HEAP32[263932];
           if (($5_1 | 0) == HEAP32[263930]) {
            $32()
           }
           $2_1 = $2_1 + 4 | 0;
           $1_1 = HEAP32[263931] + ($5_1 << 3) | 0;
           HEAP32[$1_1 + 4 >> 2] = 1050868;
           HEAP32[$1_1 >> 2] = $4_1;
           HEAP32[263932] = $5_1 + 1;
           $6_1 = $6_1 - 4 | 0;
           if ($6_1) {
            continue
           }
           break;
          };
         }
         block6 : {
          if (!($9_1 > $32_1)) {
           break block6
          }
          $1_1 = HEAP32[$8_1 + 8 >> 2];
          if (!$1_1) {
           break block6
          }
          $6_1 = $1_1 << 2;
          $2_1 = HEAP32[$8_1 + 4 >> 2];
          $1_1 = HEAP32[$12_1 + 16 >> 2];
          $4_1 = HEAP32[$12_1 + 20 >> 2];
          while (1) {
           $5_1 = HEAP32[$2_1 >> 2];
           $18_1 = $73(28);
           if (!$18_1) {
            break block4
           }
           HEAP32[$18_1 + 20 >> 2] = $1_1;
           HEAP32[$18_1 + 24 >> 2] = $4_1;
           HEAP32[$18_1 + 16 >> 2] = -1082130432;
           HEAP32[$18_1 + 8 >> 2] = 0;
           HEAP32[$18_1 + 12 >> 2] = 0;
           HEAPF32[$18_1 + 4 >> 2] = $32_1;
           HEAP32[$18_1 >> 2] = $5_1;
           $21_1 = HEAP32[263932];
           if (($21_1 | 0) == HEAP32[263930]) {
            $32()
           }
           $2_1 = $2_1 + 4 | 0;
           $5_1 = HEAP32[263931] + ($21_1 << 3) | 0;
           HEAP32[$5_1 + 4 >> 2] = 1050868;
           HEAP32[$5_1 >> 2] = $18_1;
           HEAP32[263932] = $21_1 + 1;
           $6_1 = $6_1 - 4 | 0;
           if ($6_1) {
            continue
           }
           break;
          };
         }
         block7 : {
          if (!($7_1 < $22_1)) {
           break block7
          }
          $1_1 = HEAP32[$8_1 + 8 >> 2];
          if (!$1_1) {
           break block7
          }
          $6_1 = $1_1 << 2;
          $2_1 = HEAP32[$8_1 + 4 >> 2];
          $1_1 = HEAP32[$12_1 + 24 >> 2];
          $4_1 = HEAP32[$12_1 + 28 >> 2];
          while (1) {
           $5_1 = HEAP32[$2_1 >> 2];
           $18_1 = $73(28);
           if (!$18_1) {
            break block4
           }
           HEAP32[$18_1 + 24 >> 2] = 1065353216;
           HEAP32[$18_1 + 16 >> 2] = 0;
           HEAP32[$18_1 + 20 >> 2] = 0;
           HEAPF32[$18_1 + 12 >> 2] = $22_1;
           HEAP32[$18_1 + 4 >> 2] = $1_1;
           HEAP32[$18_1 + 8 >> 2] = $4_1;
           HEAP32[$18_1 >> 2] = $5_1;
           $21_1 = HEAP32[263932];
           if (($21_1 | 0) == HEAP32[263930]) {
            $32()
           }
           $2_1 = $2_1 + 4 | 0;
           $5_1 = HEAP32[263931] + ($21_1 << 3) | 0;
           HEAP32[$5_1 + 4 >> 2] = 1050868;
           HEAP32[$5_1 >> 2] = $18_1;
           HEAP32[263932] = $21_1 + 1;
           $6_1 = $6_1 - 4 | 0;
           if ($6_1) {
            continue
           }
           break;
          };
         }
         block8 : {
          if (!($13_1 > $32_1)) {
           break block8
          }
          $1_1 = HEAP32[$8_1 + 8 >> 2];
          if (!$1_1) {
           break block8
          }
          $6_1 = $1_1 << 2;
          $2_1 = HEAP32[$8_1 + 4 >> 2];
          while (1) {
           $1_1 = HEAP32[$2_1 >> 2];
           $4_1 = $73(28);
           if (!$4_1) {
            break block4
           }
           HEAP32[$4_1 + 24 >> 2] = -1082130432;
           HEAP32[$4_1 + 16 >> 2] = 0;
           HEAP32[$4_1 + 20 >> 2] = 0;
           HEAPF32[$4_1 + 12 >> 2] = $32_1;
           HEAP32[$4_1 + 4 >> 2] = 0;
           HEAP32[$4_1 + 8 >> 2] = 0;
           HEAP32[$4_1 >> 2] = $1_1;
           $5_1 = HEAP32[263932];
           if (($5_1 | 0) == HEAP32[263930]) {
            $32()
           }
           $2_1 = $2_1 + 4 | 0;
           $1_1 = HEAP32[263931] + ($5_1 << 3) | 0;
           HEAP32[$1_1 + 4 >> 2] = 1050868;
           HEAP32[$1_1 >> 2] = $4_1;
           HEAP32[263932] = $5_1 + 1;
           $6_1 = $6_1 - 4 | 0;
           if ($6_1) {
            continue
           }
           break;
          };
         }
         $15_1 = $15_1 + 1 | 0;
         $8_1 = $8_1 + 32 | 0;
         if (($14_1 | 0) == ($8_1 | 0)) {
          break block9
         }
         continue;
        }
        break;
       };
       $76();
       wasm2js_trap();
      }
      $8($1_1, $6_1, 1050580);
      wasm2js_trap();
     }
     $1(4);
     wasm2js_trap();
    }
    $13();
    wasm2js_trap();
   }
   $8_1 = 0;
   HEAP32[$12_1 + 24 >> 2] = 0;
   HEAP32[$12_1 + 16 >> 2] = 0;
   HEAP32[$12_1 + 20 >> 2] = 4;
   $21_1 = $33_1 + $39_1 | 0;
   $5_1 = 4;
   $15_1 = 0;
   $4_1 = $33_1;
   while (1) {
    $1_1 = $8_1;
    $8_1 = $1_1 + 1 | 0;
    block10 : {
     if (($1_1 | 0) != ($27_1 | 0)) {
      if (($8_1 | 0) == ($27_1 | 0)) {
       break block10
      }
      $14_1 = HEAP32[$4_1 >> 2];
      $3_1 = HEAPF32[$4_1 + 4 >> 2];
      $1_1 = $4_1;
      while (1) {
       $2_1 = $1_1;
       $1_1 = $1_1 + 28 | 0;
       block11 : {
        if (!($3_1 <= HEAPF32[$2_1 + 44 >> 2])) {
         break block11
        }
        if (!(HEAPF32[$4_1 + 16 >> 2] >= HEAPF32[$2_1 + 32 >> 2])) {
         break block11
        }
        if (!(HEAPF32[$4_1 + 8 >> 2] <= HEAPF32[$2_1 + 48 >> 2])) {
         break block11
        }
        if (!(HEAPF32[$4_1 + 20 >> 2] >= HEAPF32[$2_1 + 36 >> 2])) {
         break block11
        }
        if (!(HEAPF32[$4_1 + 12 >> 2] <= HEAPF32[$2_1 + 52 >> 2])) {
         break block11
        }
        if (!(HEAPF32[$4_1 + 24 >> 2] >= HEAPF32[$2_1 + 40 >> 2])) {
         break block11
        }
        $6_1 = HEAP32[$1_1 >> 2];
        if (HEAP32[$12_1 + 16 >> 2] == ($15_1 | 0)) {
         $33($12_1 + 16 | 0);
         $5_1 = HEAP32[$12_1 + 20 >> 2];
        }
        $2_1 = ($15_1 << 3) + $5_1 | 0;
        HEAP32[$2_1 + 4 >> 2] = $6_1;
        HEAP32[$2_1 >> 2] = $14_1;
        $15_1 = $15_1 + 1 | 0;
        HEAP32[$12_1 + 24 >> 2] = $15_1;
       }
       if (($21_1 | 0) != ($1_1 + 28 | 0)) {
        continue
       }
       break;
      };
      break block10;
     }
     $26($8_1, $27_1, $27_1, 1054628);
     wasm2js_trap();
    }
    $4_1 = $4_1 + 28 | 0;
    if (($21_1 | 0) != ($4_1 | 0)) {
     continue
    }
    break;
   };
   $2_1 = HEAP32[$12_1 + 20 >> 2];
   $26_1 = HEAP32[$12_1 + 16 >> 2];
   if ($15_1) {
    $18_1 = $2_1 + ($15_1 << 3) | 0;
    $1_1 = $2_1;
    while (1) {
     block12 : {
      block13 : {
       $4_1 = HEAP32[$1_1 >> 2];
       $5_1 = HEAP32[263945];
       if ($4_1 >>> 0 < $5_1 >>> 0) {
        $5_1 = HEAP32[263944] + ($4_1 << 5) | 0;
        $4_1 = HEAP32[$5_1 + 8 >> 2];
        if (!$4_1) {
         break block12
        }
        $19_1 = HEAP32[$1_1 + 4 >> 2];
        $5_1 = HEAP32[$5_1 + 4 >> 2];
        $21_1 = $5_1 + ($4_1 << 2) | 0;
        break block13;
       }
       $8($4_1, $5_1, 1050940);
       wasm2js_trap();
      }
      while (1) {
       block14 : {
        block17 : {
         block16 : {
          block15 : {
           $4_1 = HEAP32[263945];
           if ($4_1 >>> 0 > $19_1 >>> 0) {
            $8_1 = HEAP32[263944] + ($19_1 << 5) | 0;
            $4_1 = HEAP32[$8_1 + 8 >> 2];
            if (!$4_1) {
             break block14
            }
            $31_1 = HEAP32[$5_1 >> 2];
            $6_1 = $4_1 << 2;
            $4_1 = HEAP32[$8_1 + 4 >> 2];
            $15_1 = HEAP32[263907];
            $8_1 = HEAP32[263906];
            while (1) {
             if ($15_1 >>> 0 <= $31_1 >>> 0) {
              break block15
             }
             $14_1 = HEAP32[$4_1 >> 2];
             if ($14_1 >>> 0 >= $15_1 >>> 0) {
              break block16
             }
             $23_1 = Math_imul($31_1, 36) + $8_1 | 0;
             $24_1 = Math_imul($14_1, 36) + $8_1 | 0;
             $3_1 = Math_fround(HEAPF32[$23_1 >> 2] - HEAPF32[$24_1 >> 2]);
             $28_1 = Math_fround($3_1 * $3_1);
             $3_1 = Math_fround(HEAPF32[$23_1 + 4 >> 2] - HEAPF32[$24_1 + 4 >> 2]);
             $28_1 = Math_fround($28_1 + Math_fround($3_1 * $3_1));
             $3_1 = Math_fround(HEAPF32[$23_1 + 8 >> 2] - HEAPF32[$24_1 + 8 >> 2]);
             $28_1 = Math_fround($28_1 + Math_fround($3_1 * $3_1));
             $3_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$23_1 + 32 >> 2] + HEAPF32[$24_1 + 32 >> 2]) + Math_fround(.019999999552965164)) + Math_fround($0_1 * Math_fround(Math_fround(Math_fround(Math_abs(Math_fround(HEAPF32[$23_1 + 12 >> 2] - HEAPF32[$24_1 + 12 >> 2]))) + Math_fround(Math_abs(Math_fround(HEAPF32[$23_1 + 16 >> 2] - HEAPF32[$24_1 + 16 >> 2])))) + Math_fround(Math_abs(Math_fround(HEAPF32[$23_1 + 20 >> 2] - HEAPF32[$24_1 + 20 >> 2]))))));
             if ($28_1 < Math_fround($3_1 * $3_1)) {
              $23_1 = $73(8);
              if (!$23_1) {
               break block17
              }
              HEAP32[$23_1 + 4 >> 2] = $14_1;
              HEAP32[$23_1 >> 2] = $31_1;
              $24_1 = HEAP32[263932];
              if (($24_1 | 0) == HEAP32[263930]) {
               $32();
               $15_1 = HEAP32[263907];
               $8_1 = HEAP32[263906];
              }
              $14_1 = HEAP32[263931] + ($24_1 << 3) | 0;
              HEAP32[$14_1 + 4 >> 2] = 1051004;
              HEAP32[$14_1 >> 2] = $23_1;
              HEAP32[263932] = $24_1 + 1;
             }
             $4_1 = $4_1 + 4 | 0;
             $6_1 = $6_1 - 4 | 0;
             if ($6_1) {
              continue
             }
             break;
            };
            break block14;
           }
           $8($19_1, $4_1, 1050956);
           wasm2js_trap();
          }
          $8($31_1, $15_1, 1050972);
          wasm2js_trap();
         }
         $8($14_1, $15_1, 1050988);
         wasm2js_trap();
        }
        $76();
        wasm2js_trap();
       }
       $5_1 = $5_1 + 4 | 0;
       if (($21_1 | 0) != ($5_1 | 0)) {
        continue
       }
       break;
      };
     }
     $1_1 = $1_1 + 8 | 0;
     if (($18_1 | 0) != ($1_1 | 0)) {
      continue
     }
     break;
    };
   }
   if (!$26_1) {
    break block
   }
   $21($2_1, $26_1 << 3);
  }
  $31_1 = HEAP32[263951];
  block25 : {
   if ($31_1) {
    $37_1 = Math_fround($0_1 / Math_fround($31_1 >>> 0));
    $19_1 = 0;
    while (1) {
     block21 : {
      block19 : {
       block20 : {
        block18 : {
         if (!HEAP32[263900]) {
          break block18
         }
         $2_1 = HEAP32[263945] << 5;
         $4_1 = HEAP32[263944];
         $7_1 = HEAPF32[263904];
         $3_1 = HEAPF32[263903];
         $0_1 = HEAPF32[263902];
         $14_1 = HEAP32[263901];
         while (1) {
          if (!$2_1) {
           break block18
          }
          $2_1 = $2_1 - 32 | 0;
          $1_1 = $4_1;
          $4_1 = $1_1 + 32 | 0;
          $6_1 = HEAP32[$1_1 + 24 >> 2];
          if ($6_1 >>> 0 > $14_1 >>> 0) {
           continue
          }
          $8_1 = HEAP32[$1_1 + 28 >> 2];
          $5_1 = $8_1 + $6_1 | 0;
          if ($5_1 >>> 0 <= $14_1 >>> 0) {
           continue
          }
          break;
         };
         $1_1 = HEAP32[263907];
         if ($1_1 >>> 0 < $5_1 >>> 0) {
          break block19
         }
         $1_1 = $14_1 - $6_1 | 0;
         if ($1_1 >>> 0 >= $8_1 >>> 0) {
          break block20
         }
         $1_1 = HEAP32[263906];
         $2_1 = $1_1 + Math_imul($14_1, 36) | 0;
         $22_1 = HEAPF32[$2_1 + 8 >> 2];
         $7_1 = Math_fround($7_1 - $22_1);
         $13_1 = HEAPF32[$2_1 >> 2];
         $17_1 = Math_fround($0_1 - $13_1);
         $9_1 = HEAPF32[$2_1 + 4 >> 2];
         $3_1 = Math_fround($3_1 - $9_1);
         $0_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($17_1 * $17_1) + Math_fround($3_1 * $3_1)) + Math_fround($7_1 * $7_1))));
         $0_1 = $0_1 != $0_1 ? Math_fround(.5) : $0_1;
         $0_1 = Math_fround(Math_fround(.5) / ($0_1 > Math_fround(.5) ? $0_1 : Math_fround(.5)));
         $16_1 = Math_fround(Math_fround($7_1 * $0_1) * Math_fround(520.0));
         $7_1 = Math_fround(Math_fround($3_1 * $0_1) * Math_fround(520.0));
         $3_1 = Math_fround(Math_fround($17_1 * $0_1) * Math_fround(520.0));
         $1_1 = $1_1 + Math_imul($6_1, 36) | 0;
         $5_1 = $1_1 + Math_imul($8_1, 36) | 0;
         while (1) {
          $2_1 = $1_1 + 12 | 0;
          $0_1 = HEAPF32[$2_1 >> 2];
          $28_1 = $0_1;
          $38_1 = Math_fround($3_1 - Math_fround($0_1 * Math_fround(24.0)));
          $0_1 = Math_fround(HEAPF32[$1_1 >> 2] - $13_1);
          $34_1 = Math_fround($0_1 * $0_1);
          $0_1 = Math_fround(HEAPF32[$1_1 + 4 >> 2] - $9_1);
          $34_1 = Math_fround($34_1 + Math_fround($0_1 * $0_1));
          $0_1 = Math_fround(HEAPF32[$1_1 + 8 >> 2] - $22_1);
          $17_1 = $97(Math_fround(Math_fround($34_1 + Math_fround($0_1 * $0_1)) * Math_fround(-5.0)));
          HEAPF32[$2_1 >> 2] = $28_1 + Math_fround($37_1 * Math_fround($38_1 * $17_1));
          $2_1 = $1_1 + 16 | 0;
          $0_1 = HEAPF32[$2_1 >> 2];
          HEAPF32[$2_1 >> 2] = $0_1 + Math_fround($37_1 * Math_fround($17_1 * Math_fround($7_1 - Math_fround($0_1 * Math_fround(24.0)))));
          $2_1 = $1_1 + 20 | 0;
          $0_1 = HEAPF32[$2_1 >> 2];
          HEAPF32[$2_1 >> 2] = $0_1 + Math_fround($37_1 * Math_fround($17_1 * Math_fround($16_1 - Math_fround($0_1 * Math_fround(24.0)))));
          $1_1 = $1_1 + 36 | 0;
          if (($5_1 | 0) != ($1_1 | 0)) {
           continue
          }
          break;
         };
        }
        $34(HEAP32[263931], HEAP32[263932], HEAP32[263934], HEAP32[263935], HEAP32[263937], HEAP32[263938], $37_1);
        $36_1 = HEAP32[263945];
        $15_1 = $36_1 << 5;
        $8_1 = HEAP32[263944];
        if (!$36_1) {
         break block21
        }
        $24_1 = $8_1 + $15_1 | 0;
        $40_1 = HEAPF32[263952];
        $18_1 = HEAP32[263906];
        $23_1 = HEAP32[263907];
        $6_1 = $8_1;
        while (1) {
         $30_1 = HEAP32[$6_1 + 28 >> 2];
         $1_1 = HEAP32[$6_1 + 24 >> 2];
         $2_1 = $30_1 + $1_1 | 0;
         if (!($2_1 >>> 0 <= $23_1 >>> 0 & $2_1 >>> 0 >= $30_1 >>> 0)) {
          $26($1_1, $2_1, $23_1, 1050924);
          wasm2js_trap();
         }
         if ($30_1) {
          $5_1 = $18_1 + Math_imul($1_1, 36) | 0;
          $35_1 = Math_fround($30_1 >>> 0);
          $26_1 = $30_1 & 1;
          $2_1 = 0;
          $13_1 = Math_fround(0.0);
          $11_1 = Math_fround(0.0);
          $10_1 = Math_fround(0.0);
          $20_1 = Math_fround(0.0);
          $4_1 = 0;
          $21_1 = $30_1 - 1 | 0;
          block24 : {
           block23 : {
            block22 : {
             if ($21_1) {
              $14_1 = $30_1 & -2;
              $1_1 = $5_1;
              while (1) {
               $20_1 = Math_fround(Math_fround($20_1 + HEAPF32[$1_1 >> 2]) + HEAPF32[$1_1 + 36 >> 2]);
               $11_1 = Math_fround(Math_fround($11_1 + HEAPF32[$1_1 + 8 >> 2]) + HEAPF32[$1_1 + 44 >> 2]);
               $10_1 = Math_fround(Math_fround($10_1 + HEAPF32[$1_1 + 4 >> 2]) + HEAPF32[$1_1 + 40 >> 2]);
               $1_1 = $1_1 + 72 | 0;
               $4_1 = $4_1 + 2 | 0;
               if (($14_1 | 0) != ($4_1 | 0)) {
                continue
               }
               break;
              };
              if (!$26_1) {
               break block22
              }
             }
             $1_1 = $5_1 + Math_imul($4_1, 36) | 0;
             $11_1 = Math_fround($11_1 + HEAPF32[$1_1 + 8 >> 2]);
             $10_1 = Math_fround($10_1 + HEAPF32[$1_1 + 4 >> 2]);
             $20_1 = Math_fround($20_1 + HEAPF32[$1_1 >> 2]);
             $25_1 = Math_fround(0.0);
             $29_1 = Math_fround(0.0);
             if (!$21_1) {
              break block23
             }
            }
            $4_1 = $30_1 & -2;
            $1_1 = $5_1;
            $25_1 = Math_fround(0.0);
            $29_1 = Math_fround(0.0);
            while (1) {
             $13_1 = Math_fround(Math_fround($13_1 + HEAPF32[$1_1 + 20 >> 2]) + HEAPF32[$1_1 + 56 >> 2]);
             $25_1 = Math_fround(Math_fround($25_1 + HEAPF32[$1_1 + 16 >> 2]) + HEAPF32[$1_1 + 52 >> 2]);
             $29_1 = Math_fround(Math_fround($29_1 + HEAPF32[$1_1 + 12 >> 2]) + HEAPF32[$1_1 + 48 >> 2]);
             $1_1 = $1_1 + 72 | 0;
             $2_1 = $2_1 + 2 | 0;
             if (($4_1 | 0) != ($2_1 | 0)) {
              continue
             }
             break;
            };
            if (!$26_1) {
             break block24
            }
           }
           $1_1 = $5_1 + Math_imul($2_1, 36) | 0;
           $13_1 = Math_fround($13_1 + HEAPF32[$1_1 + 20 >> 2]);
           $25_1 = Math_fround($25_1 + HEAPF32[$1_1 + 16 >> 2]);
           $29_1 = Math_fround($29_1 + HEAPF32[$1_1 + 12 >> 2]);
          }
          $42_1 = Math_fround($11_1 / $35_1);
          $38_1 = Math_fround($10_1 / $35_1);
          $34_1 = Math_fround($20_1 / $35_1);
          $4_1 = Math_imul($30_1, 36);
          $2_1 = $4_1 + $5_1 | 0;
          $10_1 = Math_fround(0.0);
          $17_1 = Math_fround(0.0);
          $1_1 = $5_1;
          $11_1 = Math_fround(0.0);
          $22_1 = Math_fround(0.0);
          while (1) {
           $9_1 = Math_fround(HEAPF32[$1_1 >> 2] - $34_1);
           $3_1 = HEAPF32[$1_1 + 16 >> 2];
           $16_1 = Math_fround(HEAPF32[$1_1 + 4 >> 2] - $38_1);
           $0_1 = HEAPF32[$1_1 + 12 >> 2];
           $10_1 = Math_fround(Math_fround($10_1 + Math_fround($9_1 * $3_1)) - Math_fround($16_1 * $0_1));
           $7_1 = Math_fround(HEAPF32[$1_1 + 8 >> 2] - $42_1);
           $28_1 = Math_fround($17_1 + Math_fround($7_1 * $0_1));
           $0_1 = HEAPF32[$1_1 + 20 >> 2];
           $17_1 = Math_fround($28_1 - Math_fround($9_1 * $0_1));
           $22_1 = Math_fround(Math_fround($22_1 + Math_fround($16_1 * $0_1)) - Math_fround($7_1 * $3_1));
           $11_1 = Math_fround($11_1 + Math_fround(Math_fround(Math_fround($9_1 * $9_1) + Math_fround($16_1 * $16_1)) + Math_fround($7_1 * $7_1)));
           $1_1 = $1_1 + 36 | 0;
           if (($2_1 | 0) != ($1_1 | 0)) {
            continue
           }
           break;
          };
          $0_1 = Math_fround(0.0);
          $20_1 = Math_fround(0.0);
          $41_1 = Math_fround(0.0);
          if ($11_1 > Math_fround(0.0)) {
           $41_1 = Math_fround(Math_fround($10_1 * Math_fround(1.5)) / $11_1);
           $20_1 = Math_fround(Math_fround($17_1 * Math_fround(1.5)) / $11_1);
           $0_1 = Math_fround(Math_fround($22_1 * Math_fround(1.5)) / $11_1);
          }
          $17_1 = Math_fround($13_1 / $35_1);
          $22_1 = Math_fround($25_1 / $35_1);
          $13_1 = Math_fround($29_1 / $35_1);
          $2_1 = 0;
          while (1) {
           $26_1 = $2_1 + $5_1 | 0;
           $1_1 = $26_1 + 16 | 0;
           $3_1 = HEAPF32[$1_1 >> 2];
           $9_1 = Math_fround(HEAPF32[$26_1 >> 2] - $34_1);
           $7_1 = Math_fround(HEAPF32[$26_1 + 8 >> 2] - $42_1);
           $29_1 = Math_fround($3_1 + Math_fround($40_1 * Math_fround(Math_fround(Math_fround($22_1 + Math_fround($41_1 * $9_1)) - Math_fround($0_1 * $7_1)) - $3_1)));
           HEAPF32[$1_1 >> 2] = $29_1;
           $21_1 = $26_1 + 12 | 0;
           $3_1 = HEAPF32[$21_1 >> 2];
           $28_1 = Math_fround($13_1 + Math_fround($20_1 * $7_1));
           $16_1 = HEAPF32[$26_1 + 4 >> 2];
           $7_1 = Math_fround($16_1 - $38_1);
           $11_1 = Math_fround($3_1 + Math_fround($40_1 * Math_fround(Math_fround($28_1 - Math_fround($41_1 * $7_1)) - $3_1)));
           HEAPF32[$21_1 >> 2] = $11_1;
           $14_1 = $26_1 + 20 | 0;
           $3_1 = HEAPF32[$14_1 >> 2];
           $10_1 = Math_fround($3_1 + Math_fround($40_1 * Math_fround(Math_fround(Math_fround($17_1 + Math_fround($0_1 * $7_1)) - Math_fround($20_1 * $9_1)) - $3_1)));
           HEAPF32[$14_1 >> 2] = $10_1;
           if ($16_1 < Math_fround(HEAPF32[$26_1 + 32 >> 2] + Math_fround(.009999999776482582))) {
            $10_1 = Math_fround($10_1 * Math_fround(.9800000190734863));
            HEAPF32[$14_1 >> 2] = $10_1;
            $11_1 = Math_fround($11_1 * Math_fround(.9800000190734863));
            HEAPF32[$21_1 >> 2] = $11_1;
           }
           $3_1 = Math_fround(Math_sqrt(Math_fround(Math_fround($10_1 * $10_1) + Math_fround(Math_fround($29_1 * $29_1) + Math_fround($11_1 * $11_1)))));
           if ($3_1 > Math_fround(9.0)) {
            HEAPF32[$1_1 >> 2] = Math_fround($29_1 * Math_fround(9.0)) / $3_1;
            HEAPF32[$21_1 >> 2] = Math_fround($11_1 * Math_fround(9.0)) / $3_1;
            HEAPF32[$14_1 >> 2] = Math_fround($10_1 * Math_fround(9.0)) / $3_1;
           }
           $2_1 = $2_1 + 36 | 0;
           if (($4_1 | 0) != ($2_1 | 0)) {
            continue
           }
           break;
          };
         }
         $6_1 = $6_1 + 32 | 0;
         if (($24_1 | 0) != ($6_1 | 0)) {
          continue
         }
         break;
        };
        break block21;
       }
       $8($1_1, $8_1, 1050628);
       wasm2js_trap();
      }
      $26($6_1, $5_1, $1_1, 1050908);
      wasm2js_trap();
     }
     $19_1 = $19_1 + 1 | 0;
     if (($31_1 | 0) != ($19_1 | 0)) {
      continue
     }
     break;
    };
    break block25;
   }
   $36_1 = HEAP32[263945];
   $15_1 = $36_1 << 5;
   $8_1 = HEAP32[263944];
  }
  block26 : {
   if (!$36_1) {
    break block26
   }
   $21_1 = $8_1 + $15_1 | 0;
   $13_1 = Math_fround($32_1 + Math_fround(-.6000000238418579));
   $9_1 = Math_fround(Math_fround(.6000000238418579) - $32_1);
   $23_1 = HEAP32[263906];
   $26_1 = HEAP32[263907];
   $24_1 = HEAP32[264068];
   while (1) {
    $19_1 = HEAP32[$8_1 + 28 >> 2];
    $1_1 = HEAP32[$8_1 + 24 >> 2];
    $2_1 = $19_1 + $1_1 | 0;
    if (!($2_1 >>> 0 <= $26_1 >>> 0 & $2_1 >>> 0 >= $19_1 >>> 0)) {
     $26($1_1, $2_1, $26_1, 1050892);
     wasm2js_trap();
    }
    $14_1 = Math_imul($1_1, 36);
    $1_1 = $14_1 + $23_1 | 0;
    block37 : {
     block27 : {
      if (!$19_1) {
       $17_1 = Math_fround(NaN);
       $10_1 = Math_fround(NaN);
       $0_1 = Math_fround(NaN);
       break block27;
      }
      $4_1 = $19_1 & 3;
      block33 : {
       block32 : {
        block31 : {
         block30 : {
          block29 : {
           block28 : {
            $18_1 = $19_1 >>> 0 < 4;
            if ($18_1) {
             $20_1 = Math_fround(-0.0);
             $6_1 = 0;
             break block28;
            }
            $5_1 = $19_1 & -4;
            $20_1 = Math_fround(-0.0);
            $6_1 = 0;
            $2_1 = $1_1;
            while (1) {
             $20_1 = Math_fround(Math_fround(Math_fround(Math_fround($20_1 + HEAPF32[$2_1 >> 2]) + HEAPF32[$2_1 + 36 >> 2]) + HEAPF32[$2_1 + 72 >> 2]) + HEAPF32[$2_1 + 108 >> 2]);
             $2_1 = $2_1 + 144 | 0;
             $6_1 = $6_1 + 4 | 0;
             if (($5_1 | 0) != ($6_1 | 0)) {
              continue
             }
             break;
            };
            if ($4_1) {
             break block28
            }
            $4_1 = $19_1 & 3;
            $5_1 = $1_1 + 4 | 0;
            break block29;
           }
           $2_1 = $23_1 + ($14_1 + Math_imul($6_1, 36) | 0) | 0;
           while (1) {
            $20_1 = Math_fround($20_1 + HEAPF32[$2_1 >> 2]);
            $2_1 = $2_1 + 36 | 0;
            $4_1 = $4_1 - 1 | 0;
            if ($4_1) {
             continue
            }
            break;
           };
           $4_1 = $19_1 & 3;
           $5_1 = $1_1 + 4 | 0;
           if (!$18_1) {
            break block29
           }
           $10_1 = Math_fround(-0.0);
           $6_1 = 0;
           break block30;
          }
          $14_1 = $19_1 & -4;
          $10_1 = Math_fround(-0.0);
          $6_1 = 0;
          $2_1 = $5_1;
          while (1) {
           $10_1 = Math_fround(Math_fround(Math_fround(Math_fround($10_1 + HEAPF32[$2_1 >> 2]) + HEAPF32[$2_1 + 36 >> 2]) + HEAPF32[$2_1 + 72 >> 2]) + HEAPF32[$2_1 + 108 >> 2]);
           $2_1 = $2_1 + 144 | 0;
           $6_1 = $6_1 + 4 | 0;
           if (($14_1 | 0) != ($6_1 | 0)) {
            continue
           }
           break;
          };
          if ($4_1) {
           break block30
          }
          $4_1 = $19_1 & 3;
          $5_1 = $1_1 + 8 | 0;
          break block31;
         }
         $2_1 = Math_imul($6_1, 36) + $5_1 | 0;
         while (1) {
          $10_1 = Math_fround($10_1 + HEAPF32[$2_1 >> 2]);
          $2_1 = $2_1 + 36 | 0;
          $4_1 = $4_1 - 1 | 0;
          if ($4_1) {
           continue
          }
          break;
         };
         $4_1 = $19_1 & 3;
         $5_1 = $1_1 + 8 | 0;
         if (!$18_1) {
          break block31
         }
         $11_1 = Math_fround(-0.0);
         $6_1 = 0;
         break block32;
        }
        $14_1 = $19_1 & -4;
        $11_1 = Math_fround(-0.0);
        $6_1 = 0;
        $2_1 = $5_1;
        while (1) {
         $11_1 = Math_fround(Math_fround(Math_fround(Math_fround($11_1 + HEAPF32[$2_1 >> 2]) + HEAPF32[$2_1 + 36 >> 2]) + HEAPF32[$2_1 + 72 >> 2]) + HEAPF32[$2_1 + 108 >> 2]);
         $2_1 = $2_1 + 144 | 0;
         $6_1 = $6_1 + 4 | 0;
         if (($14_1 | 0) != ($6_1 | 0)) {
          continue
         }
         break;
        };
        if (!$4_1) {
         break block33
        }
       }
       $2_1 = Math_imul($6_1, 36) + $5_1 | 0;
       while (1) {
        $11_1 = Math_fround($11_1 + HEAPF32[$2_1 >> 2]);
        $2_1 = $2_1 + 36 | 0;
        $4_1 = $4_1 - 1 | 0;
        if ($4_1) {
         continue
        }
        break;
       };
      }
      $0_1 = Math_fround($19_1 >>> 0);
      $17_1 = Math_fround($11_1 / $0_1);
      $10_1 = Math_fround($10_1 / $0_1);
      $0_1 = Math_fround($20_1 / $0_1);
     }
     block35 : {
      block34 : {
       if (!(Math_fround(Math_abs($0_1)) < Math_fround(9.0))) {
        if ($19_1) {
         break block34
        }
        break block35;
       }
       if (!(Math_fround(Math_abs($10_1)) < Math_fround(9.0))) {
        if ($19_1) {
         break block34
        }
        break block35;
       }
       if (Math_fround(Math_abs($17_1)) < Math_fround(9.0)) {
        $4_1 = Math_imul($19_1, 36);
        $2_1 = $1_1;
        while (1) {
         if (!$4_1) {
          break block35
         }
         if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$2_1 >> 2] - $0_1))) < Math_fround(.800000011920929))) {
          break block34
         }
         if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$2_1 + 4 >> 2] - $10_1))) < Math_fround(.800000011920929))) {
          break block34
         }
         $4_1 = $4_1 - 36 | 0;
         $3_1 = HEAPF32[$2_1 + 8 >> 2];
         $2_1 = $2_1 + 36 | 0;
         if (Math_fround(Math_abs(Math_fround($3_1 - $17_1))) < Math_fround(.800000011920929)) {
          continue
         }
         break;
        };
        break block34;
       }
       if (!$19_1) {
        break block35
       }
      }
      block39 : {
       block40 : {
        block38 : {
         block36 : {
          if ((wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2)) << 1 >>> 0 <= 4278190079) {
           if ($9_1 <= $13_1) {
            break block36
           }
           break block37;
          }
          if ((wasm2js_scratch_store_f32($10_1), wasm2js_scratch_load_i32(2)) << 1 >>> 0 <= 4278190079) {
           break block38
          }
          $11_1 = Math_fround(0.0);
          $0_1 = Math_fround(.6000000238418579);
          break block39;
         }
         $0_1 = $0_1 < $9_1 ? $9_1 : $0_1;
         $11_1 = $0_1 > $13_1 ? $13_1 : $0_1;
         if ((wasm2js_scratch_store_f32($10_1), wasm2js_scratch_load_i32(2)) << 1 >>> 0 <= 4278190079) {
          break block40
         }
         $0_1 = Math_fround(.6000000238418579);
         break block39;
        }
        $11_1 = Math_fround(0.0);
        if (!($9_1 <= $13_1)) {
         break block37
        }
       }
       $0_1 = $10_1 < $9_1 ? $9_1 : $10_1;
       $0_1 = $0_1 > $13_1 ? $13_1 : $0_1;
       $0_1 = $0_1 != $0_1 ? Math_fround(0.0) : $0_1;
       $0_1 = Math_fround(($0_1 > Math_fround(0.0) ? $0_1 : Math_fround(0.0)) + Math_fround(.6000000238418579));
      }
      $25_1 = Math_fround(0.0);
      if ((wasm2js_scratch_store_f32($17_1), wasm2js_scratch_load_i32(2)) << 1 >>> 0 <= 4278190079) {
       if (!($9_1 <= $13_1)) {
        break block37
       }
       $3_1 = $9_1 > $17_1 ? $9_1 : $17_1;
       $25_1 = $3_1 > $13_1 ? $13_1 : $3_1;
      }
      $2_1 = HEAP32[$8_1 + 20 >> 2];
      $4_1 = $2_1 >>> 0 > $19_1 >>> 0 ? $19_1 : $2_1;
      if ($4_1) {
       $2_1 = HEAP32[$8_1 + 16 >> 2];
       while (1) {
        $16_1 = HEAPF32[$2_1 + 4 >> 2];
        $7_1 = HEAPF32[$2_1 + 8 >> 2];
        $3_1 = HEAPF32[$2_1 >> 2];
        $5_1 = $1_1 + 12 | 0;
        HEAP32[$5_1 >> 2] = 0;
        HEAP32[$5_1 + 4 >> 2] = 0;
        HEAPF32[$1_1 >> 2] = $11_1 + $3_1;
        HEAP32[$1_1 + 20 >> 2] = 0;
        HEAPF32[$1_1 + 8 >> 2] = $25_1 + $7_1;
        HEAPF32[$1_1 + 4 >> 2] = $0_1 + $16_1;
        $2_1 = $2_1 + 12 | 0;
        $1_1 = $1_1 + 36 | 0;
        $4_1 = $4_1 - 1 | 0;
        if ($4_1) {
         continue
        }
        break;
       };
      }
      $24_1 = $24_1 + 1 | 0;
      HEAP32[264068] = $24_1;
     }
     $8_1 = $8_1 + 32 | 0;
     if (($21_1 | 0) != ($8_1 | 0)) {
      continue
     }
     break block26;
    }
    break;
   };
   HEAPF32[$12_1 + 8 >> 2] = $9_1;
   HEAPF32[$12_1 + 12 >> 2] = $13_1;
   HEAP32[$12_1 + 24 >> 2] = $12_1 + 12;
   HEAP32[$12_1 + 28 >> 2] = 2;
   HEAP32[$12_1 + 16 >> 2] = $12_1 + 8;
   HEAP32[$12_1 + 20 >> 2] = 2;
   $36(1048783, $12_1 + 16 | 0, 1054184);
   wasm2js_trap();
  }
  if ($27_1) {
   $21($33_1, $39_1)
  }
  global$0 = $12_1 + 32 | 0;
 }
 
 function $32() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $3_1 = $2_1 + 12 | 0;
  block2 : {
   $0_1 = HEAP32[263930];
   block : {
    if ($0_1 >>> 0 > 268435455) {
     break block
    }
    $1_1 = $0_1 << 1;
    $4_1 = $1_1 >>> 0 <= 4 ? 4 : $1_1;
    $1_1 = $4_1 << 3;
    if ($1_1 >>> 0 > 2147483644) {
     $1_1 = 0;
     break block;
    }
    block1 : {
     if ($0_1) {
      $0_1 = $2(HEAP32[263931], $0_1 << 3, $1_1);
      break block1;
     }
     $0_1 = $73($1_1);
    }
    if ($0_1) {
     break block2
    }
    HEAP32[$2_1 + 12 >> 2] = 4;
    $3_1 = $2_1 + 8 | 0;
   }
   HEAP32[$3_1 >> 2] = $1_1;
   $1(HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[263931] = $0_1;
  HEAP32[263930] = $4_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $33($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $5_1 = $2_1 + 12 | 0;
  block2 : {
   $4_1 = HEAP32[$0_1 >> 2];
   block : {
    if ($4_1 >>> 0 > 268435455) {
     break block
    }
    $1_1 = $4_1 << 1;
    $6_1 = $1_1 >>> 0 <= 4 ? 4 : $1_1;
    $1_1 = $6_1 << 3;
    if ($1_1 >>> 0 > 2147483644) {
     break block
    }
    block1 : {
     if ($4_1) {
      $3_1 = $2(HEAP32[$0_1 + 4 >> 2], $4_1 << 3, $1_1);
      break block1;
     }
     $3_1 = $73($1_1);
    }
    if ($3_1) {
     break block2
    }
    HEAP32[$2_1 + 12 >> 2] = 4;
    $5_1 = $2_1 + 8 | 0;
    $3_1 = $1_1;
   }
   HEAP32[$5_1 >> 2] = $3_1;
   $1(HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $6_1;
  HEAP32[$0_1 + 4 >> 2] = $3_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $34($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1) {
  var $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = 0, $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = 0, $27_1 = 0, $28_1 = Math_fround(0), $29_1 = 0, $30_1 = Math_fround(0), $31_1 = Math_fround(0), $32_1 = Math_fround(0), $33_1 = 0, $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = 0, $37_1 = Math_fround(0), $38_1 = Math_fround(0), $39_1 = Math_fround(0), $40_1 = Math_fround(0), $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = Math_fround(0), $45_1 = Math_fround(0), $46_1 = 0, $47_1 = Math_fround(0), $48_1 = 0, $49_1 = Math_fround(0), $50_1 = 0, $51_1 = Math_fround(0), $52_1 = 0, $53_1 = 0, $54_1 = 0, $55_1 = 0, $56_1 = Math_fround(0), $57_1 = Math_fround(0), $58_1 = 0, $59_1 = 0, $60_1 = 0, $61_1 = 0, $62_1 = 0, $63_1 = Math_fround(0), $64_1 = Math_fround(0), $65_1 = Math_fround(0), $66_1 = Math_fround(0), $67_1 = Math_fround(0), $68_1 = Math_fround(0), $69_1 = Math_fround(0), $70_1 = Math_fround(0), $71_1 = Math_fround(0), $72_1 = Math_fround(0), $73_1 = Math_fround(0), $74_1 = Math_fround(0), $75_1 = 0, $76_1 = Math_fround(0), $77_1 = Math_fround(0), $78_1 = Math_fround(0), $79_1 = Math_fround(0), $80_1 = Math_fround(0), $81_1 = Math_fround(0), $82_1 = 0, $83_1 = Math_fround(0), $84_1 = Math_fround(0), $85_1 = 0, $86_1 = 0, $87_1 = 0, $88_1 = Math_fround(0), $89_1 = 0, $90_1 = Math_fround(0), $91_1 = Math_fround(0), $92_1 = Math_fround(0), $93_1 = Math_fround(0), $94_1 = Math_fround(0), $95_1 = Math_fround(0), $96_1 = Math_fround(0), $97_1 = Math_fround(0), $98_1 = Math_fround(0), $99_1 = Math_fround(0), $100_1 = Math_fround(0), $101_1 = Math_fround(0), $102_1 = 0, $103_1 = 0, $104 = 0, $105 = Math_fround(0), $106 = Math_fround(0), $107 = Math_fround(0), $108 = Math_fround(0), $109 = Math_fround(0), $110 = Math_fround(0), $111 = Math_fround(0), $112 = Math_fround(0), $113 = Math_fround(0), $114 = Math_fround(0), $115 = Math_fround(0), $116 = Math_fround(0), $117 = 0, $118 = 0, $119 = 0, $120 = 0, $121 = 0, $122 = 0, $123 = 0, $124 = 0, $125 = Math_fround(0), $126 = Math_fround(0), $127 = Math_fround(0), $128 = 0, $129 = 0, $130 = 0, $131 = Math_fround(0), $132 = 0, $133 = Math_fround(0), $134 = 0, $135 = Math_fround(0), $136 = Math_fround(0), $137 = Math_fround(0), $138 = Math_fround(0), $139 = Math_fround(0), $140 = Math_fround(0), $141 = Math_fround(0), $142 = Math_fround(0), $143 = Math_fround(0), $144 = 0, $145 = 0, $146 = 0, $147 = 0, $148 = 0, $149 = 0, $150 = 0, $151 = 0, $152 = 0, $153 = 0, $154 = 0, $155 = 0, $156 = 0, $157 = 0, $158 = 0, $159 = 0, $160 = 0, $161 = 0, $162 = 0, $163 = Math_fround(0), $164 = 0, $165 = Math_fround(0), $166 = 0, $167 = Math_fround(0), $168 = 0, $169 = 0, $170 = 0, $171 = 0, $172 = 0, $173 = Math_fround(0), $174 = Math_fround(0), $175 = Math_fround(0);
  $20_1 = global$0 - 96 | 0;
  global$0 = $20_1;
  $7_1 = HEAP32[263916];
  $144 = $7_1 >>> 0 <= 1 ? 1 : $7_1;
  $145 = $4_1 + 72 | 0;
  $146 = $4_1 + 324 | 0;
  $147 = $2_1 + 36 | 0;
  $148 = $2_1 + 180 | 0;
  $149 = $0_1 + 8 | 0;
  $59_1 = HEAP32[263906];
  $150 = $59_1 + 24 | 0;
  $102_1 = HEAP32[263912];
  $151 = $102_1 + 8 | 0;
  $7_1 = $1_1 << 3;
  $152 = $7_1 + $0_1 | 0;
  $46_1 = HEAP32[263907];
  $85_1 = $46_1 << 2;
  $54_1 = HEAP32[263913];
  $119 = Math_imul($54_1, 12);
  $36_1 = HEAP32[263910];
  $86_1 = Math_imul($36_1, 36);
  $87_1 = HEAPU8[1055716] & ($3_1 | 0) != 0;
  $8_1 = Math_imul($5_1, 84);
  $153 = $8_1 + $4_1 | 0;
  $10_1 = Math_imul($3_1, 48);
  $154 = $10_1 + $2_1 | 0;
  $103_1 = Math_imul($36_1, 144);
  $155 = Math_imul($46_1, 36);
  $120 = $7_1 - 8 | 0;
  $156 = $120 & 8;
  $157 = Math_imul($54_1, 56) + $102_1 | 0;
  $7_1 = $8_1 - 84 | 0;
  $8_1 = (($7_1 >>> 0) / 84 | 0) + 1 | 0;
  $158 = $8_1 & 134217724;
  $121 = $10_1 - 48 | 0;
  $10_1 = (($121 >>> 0) / 48 | 0) + 1 | 0;
  $159 = $10_1 & 268435452;
  $122 = $8_1 & 3;
  $160 = Math_imul($122, 84);
  $123 = $10_1 & 3;
  $161 = Math_imul($123, 48);
  $8_1 = HEAP32[263915];
  $124 = $8_1 >>> 0 <= 1 ? 1 : $8_1;
  $47_1 = Math_fround($6_1 / Math_fround($124 >>> 0));
  $74_1 = Math_fround(Math_fround(1.0) / $47_1);
  $88_1 = Math_fround($47_1 * Math_fround(.5));
  $125 = Math_fround($47_1 * HEAPF32[263922]);
  $126 = Math_fround($47_1 * HEAPF32[263921]);
  $127 = Math_fround($47_1 * HEAPF32[263920]);
  $75_1 = Math_imul($46_1, 12);
  $128 = $75_1 - 12 | 0;
  $129 = (($128 >>> 0) / 12 | 0) + 1 & 7;
  $162 = Math_imul($129, 12);
  $163 = Math_fround($47_1 * $47_1);
  $164 = HEAP32[263942];
  $130 = HEAP32[263941];
  $165 = HEAPF32[263923];
  $131 = HEAPF32[263927];
  $132 = HEAP32[263926];
  $133 = HEAPF32[263928];
  $50_1 = HEAP32[263909];
  $166 = HEAP32[263940];
  $134 = HEAP32[263939];
  $167 = HEAPF32[263918];
  $6_1 = HEAPF32[263919];
  $135 = Math_fround($6_1 * $6_1);
  $168 = $7_1 >>> 0 < 252;
  while (1) {
   if ($134) {
    FUNCTION_TABLE[HEAP32[$166 + 16 >> 2]]($134, $89_1, $47_1)
   }
   block : {
    if (!$46_1) {
     HEAP32[$20_1 + 12 >> 2] = 0;
     HEAP32[$20_1 + 4 >> 2] = 0;
     HEAP32[$20_1 + 8 >> 2] = 4;
     break block;
    }
    $26_1 = $73($75_1);
    if ($26_1) {
     $11_1 = 0;
     HEAP32[$20_1 + 12 >> 2] = 0;
     HEAP32[$20_1 + 8 >> 2] = $26_1;
     HEAP32[$20_1 + 4 >> 2] = $46_1;
     $8_1 = 1;
     $10_1 = 8;
     while (1) {
      $7_1 = $11_1 + $59_1 | 0;
      $43_1 = $7_1 + 12 | 0;
      $6_1 = HEAPF32[$43_1 >> 2];
      block1 : {
       if (!(HEAPF32[$7_1 + 24 >> 2] > Math_fround(0.0))) {
        $13_1 = HEAPF32[$7_1 + 20 >> 2];
        $9_1 = HEAPF32[$7_1 + 16 >> 2];
        break block1;
       }
       $6_1 = Math_fround($127 + $6_1);
       HEAPF32[$43_1 >> 2] = $6_1;
       $43_1 = $7_1 + 16 | 0;
       $9_1 = Math_fround($126 + HEAPF32[$43_1 >> 2]);
       HEAPF32[$43_1 >> 2] = $9_1;
       $43_1 = $7_1 + 20 | 0;
       $13_1 = Math_fround($125 + HEAPF32[$43_1 >> 2]);
       HEAPF32[$43_1 >> 2] = $13_1;
      }
      $13_1 = Math_fround(HEAPF32[$7_1 + 8 >> 2] + Math_fround($47_1 * $13_1));
      $9_1 = Math_fround(HEAPF32[$7_1 + 4 >> 2] + Math_fround($47_1 * $9_1));
      $6_1 = Math_fround(HEAPF32[$7_1 >> 2] + Math_fround($47_1 * $6_1));
      if (HEAP32[$20_1 + 4 >> 2] == ($8_1 - 1 | 0)) {
       $15($20_1 + 4 | 0);
       $26_1 = HEAP32[$20_1 + 8 >> 2];
      }
      $7_1 = $10_1 + $26_1 | 0;
      HEAPF32[$7_1 >> 2] = $13_1;
      HEAPF32[$7_1 - 4 >> 2] = $9_1;
      HEAPF32[$7_1 - 8 >> 2] = $6_1;
      $10_1 = $10_1 + 12 | 0;
      HEAP32[$20_1 + 12 >> 2] = $8_1;
      $8_1 = $8_1 + 1 | 0;
      $11_1 = $11_1 + 36 | 0;
      if (($155 | 0) != ($11_1 | 0)) {
       continue
      }
      break;
     };
     break block;
    }
    $1(4);
    wasm2js_trap();
   }
   if ($36_1) {
    $8_1 = 0;
    while (1) {
     $7_1 = $8_1 + $50_1 | 0;
     block2 : {
      if (!(HEAPF32[$7_1 + 40 >> 2] > Math_fround(0.0))) {
       HEAP32[$7_1 + 120 >> 2] = HEAP32[$7_1 + 24 >> 2];
       $26_1 = $7_1 + 16 | 0;
       $11_1 = HEAP32[$26_1 + 4 >> 2];
       $10_1 = $7_1 + 112 | 0;
       HEAP32[$10_1 >> 2] = HEAP32[$26_1 >> 2];
       HEAP32[$10_1 + 4 >> 2] = $11_1;
       $26_1 = $7_1 + 44 | 0;
       $11_1 = HEAP32[$26_1 + 4 >> 2];
       $10_1 = $7_1 + 124 | 0;
       HEAP32[$10_1 >> 2] = HEAP32[$26_1 >> 2];
       HEAP32[$10_1 + 4 >> 2] = $11_1;
       $10_1 = $7_1 + 132 | 0;
       $7_1 = $7_1 + 52 | 0;
       $26_1 = HEAP32[$7_1 + 4 >> 2];
       HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
       HEAP32[$10_1 + 4 >> 2] = $26_1;
       break block2;
      }
      $10_1 = $7_1 + 28 | 0;
      $6_1 = Math_fround($127 + HEAPF32[$10_1 >> 2]);
      HEAPF32[$10_1 >> 2] = $6_1;
      $10_1 = $7_1 + 32 | 0;
      $9_1 = Math_fround($126 + HEAPF32[$10_1 >> 2]);
      HEAPF32[$10_1 >> 2] = $9_1;
      $10_1 = $7_1 + 36 | 0;
      $13_1 = Math_fround($125 + HEAPF32[$10_1 >> 2]);
      HEAPF32[$10_1 >> 2] = $13_1;
      HEAPF32[$7_1 + 120 >> 2] = Math_fround($47_1 * $13_1) + HEAPF32[$7_1 + 24 >> 2];
      HEAPF32[$7_1 + 116 >> 2] = Math_fround($47_1 * $9_1) + HEAPF32[$7_1 + 20 >> 2];
      HEAPF32[$7_1 + 112 >> 2] = Math_fround($47_1 * $6_1) + HEAPF32[$7_1 + 16 >> 2];
      $19_1 = Math_fround(0.0);
      $17_1 = Math_fround(1.0);
      $34_1 = Math_fround(0.0);
      $6_1 = Math_fround(0.0);
      $9_1 = HEAPF32[$7_1 + 56 >> 2];
      $16_1 = HEAPF32[$7_1 + 68 >> 2];
      $13_1 = HEAPF32[$7_1 + 44 >> 2];
      $15_1 = HEAPF32[$7_1 + 60 >> 2];
      $12_1 = HEAPF32[$7_1 + 52 >> 2];
      $22_1 = HEAPF32[$7_1 - -64 >> 2];
      $14_1 = HEAPF32[$7_1 + 48 >> 2];
      $24_1 = Math_fround($9_1 + Math_fround($88_1 * Math_fround(Math_fround($16_1 * $13_1) + Math_fround(Math_fround(Math_fround($15_1 * $12_1) + Math_fround($9_1 * Math_fround(0.0))) - Math_fround($22_1 * $14_1)))));
      $28_1 = Math_fround($13_1 + Math_fround($88_1 * Math_fround(Math_fround(Math_fround(Math_fround($13_1 * Math_fround(0.0)) - Math_fround($15_1 * $14_1)) - Math_fround($22_1 * $12_1)) - Math_fround($16_1 * $9_1))));
      $18_1 = Math_fround($14_1 + Math_fround($88_1 * Math_fround(Math_fround(Math_fround(Math_fround($15_1 * $13_1) + Math_fround($14_1 * Math_fround(0.0))) + Math_fround($22_1 * $9_1)) - Math_fround($16_1 * $12_1))));
      $13_1 = Math_fround($12_1 + Math_fround($88_1 * Math_fround(Math_fround($16_1 * $14_1) + Math_fround(Math_fround($22_1 * $13_1) + Math_fround(Math_fround($12_1 * Math_fround(0.0)) - Math_fround($15_1 * $9_1))))));
      $9_1 = Math_fround(Math_sqrt(Math_fround(Math_fround($24_1 * $24_1) + Math_fround(Math_fround(Math_fround($28_1 * $28_1) + Math_fround($18_1 * $18_1)) + Math_fround($13_1 * $13_1)))));
      if (!($9_1 < Math_fround(9.999999960041972e-13))) {
       $9_1 = Math_fround(Math_fround(1.0) / $9_1);
       $6_1 = Math_fround($24_1 * $9_1);
       $17_1 = Math_fround($28_1 * $9_1);
       $34_1 = Math_fround($13_1 * $9_1);
       $19_1 = Math_fround($18_1 * $9_1);
      }
      HEAPF32[$7_1 + 136 >> 2] = $6_1;
      HEAPF32[$7_1 + 132 >> 2] = $34_1;
      HEAPF32[$7_1 + 128 >> 2] = $19_1;
      HEAPF32[$7_1 + 124 >> 2] = $17_1;
     }
     $8_1 = $8_1 + 144 | 0;
     if (($103_1 | 0) != ($8_1 | 0)) {
      continue
     }
     break;
    };
   }
   block3 : {
    if (!$3_1) {
     break block3
    }
    $8_1 = 0;
    if ($121 >>> 0 >= 144) {
     $7_1 = $148;
     while (1) {
      HEAP32[$7_1 >> 2] = 0;
      HEAP32[$7_1 + 4 >> 2] = 0;
      HEAP32[$7_1 + 8 >> 2] = 0;
      $10_1 = $7_1 - 144 | 0;
      HEAP32[$10_1 + 8 >> 2] = 0;
      HEAP32[$10_1 >> 2] = 0;
      HEAP32[$10_1 + 4 >> 2] = 0;
      $10_1 = $7_1 - 96 | 0;
      HEAP32[$10_1 >> 2] = 0;
      HEAP32[$10_1 + 4 >> 2] = 0;
      HEAP32[$10_1 + 8 >> 2] = 0;
      $10_1 = $7_1 - 48 | 0;
      HEAP32[$10_1 >> 2] = 0;
      HEAP32[$10_1 + 4 >> 2] = 0;
      HEAP32[$10_1 + 8 >> 2] = 0;
      $7_1 = $7_1 + 192 | 0;
      $8_1 = $8_1 + 4 | 0;
      if (($159 | 0) != ($8_1 | 0)) {
       continue
      }
      break;
     };
     if (!$123) {
      break block3
     }
    }
    $7_1 = Math_imul($8_1, 48) + $147 | 0;
    $8_1 = $161;
    while (1) {
     HEAP32[$7_1 + 8 >> 2] = 0;
     HEAP32[$7_1 >> 2] = 0;
     HEAP32[$7_1 + 4 >> 2] = 0;
     $7_1 = $7_1 + 48 | 0;
     $8_1 = $8_1 - 48 | 0;
     if ($8_1) {
      continue
     }
     break;
    };
   }
   block4 : {
    if (!$5_1) {
     break block4
    }
    $8_1 = 0;
    if (!$168) {
     $7_1 = $146;
     while (1) {
      HEAP32[$7_1 >> 2] = 0;
      HEAP32[$7_1 + 4 >> 2] = 0;
      HEAP32[$7_1 + 8 >> 2] = 0;
      $10_1 = $7_1 - 252 | 0;
      HEAP32[$10_1 + 8 >> 2] = 0;
      HEAP32[$10_1 >> 2] = 0;
      HEAP32[$10_1 + 4 >> 2] = 0;
      $10_1 = $7_1 - 168 | 0;
      HEAP32[$10_1 >> 2] = 0;
      HEAP32[$10_1 + 4 >> 2] = 0;
      HEAP32[$10_1 + 8 >> 2] = 0;
      $10_1 = $7_1 - 84 | 0;
      HEAP32[$10_1 >> 2] = 0;
      HEAP32[$10_1 + 4 >> 2] = 0;
      HEAP32[$10_1 + 8 >> 2] = 0;
      $7_1 = $7_1 + 336 | 0;
      $8_1 = $8_1 + 4 | 0;
      if (($158 | 0) != ($8_1 | 0)) {
       continue
      }
      break;
     };
     if (!$122) {
      break block4
     }
    }
    $7_1 = Math_imul($8_1, 84) + $145 | 0;
    $8_1 = $160;
    while (1) {
     HEAP32[$7_1 + 8 >> 2] = 0;
     HEAP32[$7_1 >> 2] = 0;
     HEAP32[$7_1 + 4 >> 2] = 0;
     $7_1 = $7_1 + 84 | 0;
     $8_1 = $8_1 - 84 | 0;
     if ($8_1) {
      continue
     }
     break;
    };
   }
   block5 : {
    if (!$87_1) {
     break block5
    }
    if (!$36_1) {
     $65($2_1, $3_1, $50_1, 0, 4, 0, $47_1, $133, $132, $131);
     break block5;
    }
    $43_1 = $73($86_1);
    if ($43_1) {
     $11_1 = 0;
     $10_1 = 0;
     $26_1 = $36_1;
     while (1) {
      $8_1 = $10_1 + $43_1 | 0;
      $7_1 = $11_1 + $50_1 | 0;
      $12_1 = HEAPF32[$7_1 + 128 >> 2];
      $16_1 = HEAPF32[$7_1 + 136 >> 2];
      $14_1 = Math_fround($16_1 + $16_1);
      $32_1 = Math_fround($12_1 * $14_1);
      $15_1 = HEAPF32[$7_1 + 124 >> 2];
      $13_1 = HEAPF32[$7_1 + 132 >> 2];
      $19_1 = Math_fround($13_1 + $13_1);
      $39_1 = Math_fround($15_1 * $19_1);
      $6_1 = Math_fround($32_1 - $39_1);
      $34_1 = HEAPF32[$7_1 + 96 >> 2];
      $17_1 = Math_fround($12_1 + $12_1);
      $40_1 = Math_fround($12_1 * $17_1);
      $38_1 = Math_fround($13_1 * $19_1);
      $9_1 = Math_fround(Math_fround(1.0) - Math_fround($40_1 + $38_1));
      $22_1 = HEAPF32[$7_1 + 72 >> 2];
      $24_1 = HEAPF32[$7_1 + 84 >> 2];
      $44_1 = Math_fround($15_1 * $17_1);
      $37_1 = Math_fround($13_1 * $14_1);
      $13_1 = Math_fround($44_1 + $37_1);
      $17_1 = Math_fround(Math_fround($34_1 * $9_1) + Math_fround(Math_fround($6_1 * $22_1) + Math_fround($24_1 * $13_1)));
      $28_1 = HEAPF32[$7_1 + 76 >> 2];
      $18_1 = HEAPF32[$7_1 + 88 >> 2];
      $21_1 = HEAPF32[$7_1 + 100 >> 2];
      $23_1 = Math_fround(Math_fround(Math_fround($6_1 * $28_1) + Math_fround($13_1 * $18_1)) + Math_fround($9_1 * $21_1));
      $31_1 = HEAPF32[$7_1 + 80 >> 2];
      $25_1 = HEAPF32[$7_1 + 92 >> 2];
      $35_1 = HEAPF32[$7_1 + 104 >> 2];
      $30_1 = Math_fround(Math_fround(Math_fround($6_1 * $31_1) + Math_fround($13_1 * $25_1)) + Math_fround($9_1 * $35_1));
      HEAPF32[$8_1 + 32 >> 2] = Math_fround(Math_fround($6_1 * $17_1) + Math_fround($13_1 * $23_1)) + Math_fround($9_1 * $30_1);
      $19_1 = Math_fround($12_1 * $19_1);
      $45_1 = Math_fround($15_1 * $14_1);
      $12_1 = Math_fround($19_1 + $45_1);
      $15_1 = Math_fround($16_1 * $14_1);
      $14_1 = Math_fround(Math_fround(1.0) - Math_fround($40_1 + $15_1));
      $16_1 = Math_fround($37_1 - $44_1);
      HEAPF32[$8_1 + 28 >> 2] = Math_fround(Math_fround($12_1 * $17_1) + Math_fround($14_1 * $23_1)) + Math_fround($16_1 * $30_1);
      $15_1 = Math_fround(Math_fround(1.0) - Math_fround($38_1 + $15_1));
      $19_1 = Math_fround($19_1 - $45_1);
      $37_1 = Math_fround(Math_fround($15_1 * $17_1) + Math_fround($19_1 * $23_1));
      $17_1 = Math_fround($39_1 + $32_1);
      HEAPF32[$8_1 + 24 >> 2] = $37_1 + Math_fround($17_1 * $30_1);
      $23_1 = Math_fround(Math_fround($34_1 * $16_1) + Math_fround(Math_fround($22_1 * $12_1) + Math_fround($24_1 * $14_1)));
      $30_1 = Math_fround(Math_fround(Math_fround($12_1 * $28_1) + Math_fround($14_1 * $18_1)) + Math_fround($16_1 * $21_1));
      $32_1 = Math_fround(Math_fround(Math_fround($12_1 * $31_1) + Math_fround($14_1 * $25_1)) + Math_fround($16_1 * $35_1));
      HEAPF32[$8_1 + 20 >> 2] = Math_fround(Math_fround($6_1 * $23_1) + Math_fround($13_1 * $30_1)) + Math_fround($9_1 * $32_1);
      HEAPF32[$8_1 + 16 >> 2] = Math_fround(Math_fround($12_1 * $23_1) + Math_fround($14_1 * $30_1)) + Math_fround($16_1 * $32_1);
      HEAPF32[$8_1 + 12 >> 2] = Math_fround(Math_fround($15_1 * $23_1) + Math_fround($19_1 * $30_1)) + Math_fround($17_1 * $32_1);
      $37_1 = $6_1;
      $6_1 = Math_fround(Math_fround($17_1 * $34_1) + Math_fround(Math_fround($24_1 * $19_1) + Math_fround($22_1 * $15_1)));
      $22_1 = $13_1;
      $13_1 = Math_fround(Math_fround(Math_fround($15_1 * $28_1) + Math_fround($19_1 * $18_1)) + Math_fround($17_1 * $21_1));
      $24_1 = $9_1;
      $9_1 = Math_fround(Math_fround(Math_fround($15_1 * $31_1) + Math_fround($19_1 * $25_1)) + Math_fround($17_1 * $35_1));
      HEAPF32[$8_1 + 8 >> 2] = Math_fround(Math_fround($37_1 * $6_1) + Math_fround($22_1 * $13_1)) + Math_fround($24_1 * $9_1);
      HEAPF32[$8_1 + 4 >> 2] = Math_fround(Math_fround($12_1 * $6_1) + Math_fround($14_1 * $13_1)) + Math_fround($16_1 * $9_1);
      HEAPF32[$8_1 >> 2] = Math_fround(Math_fround($15_1 * $6_1) + Math_fround($19_1 * $13_1)) + Math_fround($17_1 * $9_1);
      $11_1 = $11_1 + 144 | 0;
      $10_1 = $10_1 + 36 | 0;
      $26_1 = $26_1 - 1 | 0;
      if ($26_1) {
       continue
      }
      break;
     };
     $65($2_1, $3_1, $50_1, $36_1, $43_1, $36_1, $47_1, $133, $132, $131);
     $21($43_1, $86_1);
     break block5;
    }
    $1(4);
    wasm2js_trap();
   }
   $43_1 = 4;
   $82_1 = 4;
   block48 : {
    block6 : {
     block8 : {
      if ($54_1) {
       $11_1 = $151;
       $10_1 = $54_1;
       $82_1 = $73($119);
       $7_1 = $82_1;
       if (!$7_1) {
        break block6
       }
       while (1) {
        $8_1 = HEAP32[$11_1 >> 2];
        block7 : {
         if (!$8_1) {
          $26_1 = 4;
          break block7;
         }
         $53_1 = $8_1 << 3;
         $26_1 = $12($53_1);
         if (!$26_1) {
          break block8
         }
        }
        HEAP32[$7_1 >> 2] = $8_1;
        HEAP32[$7_1 + 8 >> 2] = $8_1;
        HEAP32[$7_1 + 4 >> 2] = $26_1;
        $11_1 = $11_1 + 56 | 0;
        $7_1 = $7_1 + 12 | 0;
        $10_1 = $10_1 - 1 | 0;
        if ($10_1) {
         continue
        }
        break;
       };
      }
      block10 : {
       block11 : {
        block9 : {
         if (!$46_1) {
          $53_1 = 4;
          $7_1 = 0;
          break block9;
         }
         $43_1 = $12($75_1);
         if (!$43_1) {
          break block10
         }
         $53_1 = $12($85_1);
         if (!$53_1) {
          break block11
         }
         $7_1 = $85_1;
        }
        $169 = $7_1;
        block13 : {
         block12 : {
          if (!$36_1) {
           $52_1 = 4;
           break block12;
          }
          $52_1 = $12($86_1);
          if (!$52_1) {
           break block13
          }
         }
         $170 = $89_1 + 1 | 0;
         $171 = $43_1 + $75_1 | 0;
         $104 = 0;
         while (1) {
          block14 : {
           if (!$46_1) {
            break block14
           }
           $7_1 = $43_1;
           if ($129) {
            $8_1 = $162;
            while (1) {
             HEAP32[$7_1 >> 2] = 0;
             HEAP32[$7_1 + 4 >> 2] = 0;
             HEAP32[$7_1 + 8 >> 2] = 0;
             $7_1 = $7_1 + 12 | 0;
             $8_1 = $8_1 - 12 | 0;
             if ($8_1) {
              continue
             }
             break;
            };
           }
           if ($128 >>> 0 >= 84) {
            while (1) {
             HEAP32[$7_1 >> 2] = 0;
             HEAP32[$7_1 + 4 >> 2] = 0;
             $8_1 = $7_1 + 88 | 0;
             HEAP32[$8_1 >> 2] = 0;
             HEAP32[$8_1 + 4 >> 2] = 0;
             $8_1 = $7_1 + 80 | 0;
             HEAP32[$8_1 >> 2] = 0;
             HEAP32[$8_1 + 4 >> 2] = 0;
             $8_1 = $7_1 + 72 | 0;
             HEAP32[$8_1 >> 2] = 0;
             HEAP32[$8_1 + 4 >> 2] = 0;
             $8_1 = $7_1 - -64 | 0;
             HEAP32[$8_1 >> 2] = 0;
             HEAP32[$8_1 + 4 >> 2] = 0;
             $8_1 = $7_1 + 56 | 0;
             HEAP32[$8_1 >> 2] = 0;
             HEAP32[$8_1 + 4 >> 2] = 0;
             $8_1 = $7_1 + 48 | 0;
             HEAP32[$8_1 >> 2] = 0;
             HEAP32[$8_1 + 4 >> 2] = 0;
             $8_1 = $7_1 + 40 | 0;
             HEAP32[$8_1 >> 2] = 0;
             HEAP32[$8_1 + 4 >> 2] = 0;
             $8_1 = $7_1 + 32 | 0;
             HEAP32[$8_1 >> 2] = 0;
             HEAP32[$8_1 + 4 >> 2] = 0;
             $8_1 = $7_1 + 24 | 0;
             HEAP32[$8_1 >> 2] = 0;
             HEAP32[$8_1 + 4 >> 2] = 0;
             $8_1 = $7_1 + 16 | 0;
             HEAP32[$8_1 >> 2] = 0;
             HEAP32[$8_1 + 4 >> 2] = 0;
             $8_1 = $7_1 + 8 | 0;
             HEAP32[$8_1 >> 2] = 0;
             HEAP32[$8_1 + 4 >> 2] = 0;
             $7_1 = $7_1 + 96 | 0;
             if (($171 | 0) != ($7_1 | 0)) {
              continue
             }
             break;
            }
           }
           if (!$85_1) {
            break block14
           }
           $103($53_1, 0, $85_1);
          }
          block15 : {
           if (!$1_1) {
            break block15
           }
           $8_1 = HEAP32[$20_1 + 12 >> 2];
           $10_1 = HEAP32[$20_1 + 8 >> 2];
           $7_1 = $0_1;
           if (!$156) {
            FUNCTION_TABLE[HEAP32[HEAP32[$7_1 + 4 >> 2] + 20 >> 2]](HEAP32[$7_1 >> 2], $59_1, $46_1, $10_1, $8_1, $43_1, $46_1, $53_1, $46_1);
            $7_1 = $149;
            if (!$120) {
             break block15
            }
           }
           while (1) {
            FUNCTION_TABLE[HEAP32[HEAP32[$7_1 + 4 >> 2] + 20 >> 2]](HEAP32[$7_1 >> 2], $59_1, $46_1, $10_1, $8_1, $43_1, $46_1, $53_1, $46_1);
            FUNCTION_TABLE[HEAP32[HEAP32[$7_1 + 12 >> 2] + 20 >> 2]](HEAP32[$7_1 + 8 >> 2], $59_1, $46_1, $10_1, $8_1, $43_1, $46_1, $53_1, $46_1);
            $7_1 = $7_1 + 16 | 0;
            if (($152 | 0) != ($7_1 | 0)) {
             continue
            }
            break;
           };
          }
          if ($46_1) {
           $11_1 = 0;
           $29_1 = HEAP32[$20_1 + 8 >> 2];
           $48_1 = HEAP32[$20_1 + 12 >> 2];
           $7_1 = $53_1;
           $8_1 = $150;
           $10_1 = 0;
           while (1) {
            block16 : {
             $33_1 = HEAP32[$7_1 >> 2];
             if (!$33_1) {
              break block16
             }
             if (!(HEAPF32[$8_1 >> 2] > Math_fround(0.0))) {
              break block16
             }
             if ($10_1 >>> 0 < $48_1 >>> 0) {
              $26_1 = $11_1 + $29_1 | 0;
              $6_1 = Math_fround($167 / Math_fround($33_1 >>> 0));
              $33_1 = $11_1 + $43_1 | 0;
              HEAPF32[$26_1 >> 2] = HEAPF32[$26_1 >> 2] + Math_fround($6_1 * HEAPF32[$33_1 >> 2]);
              $27_1 = $26_1 + 4 | 0;
              HEAPF32[$27_1 >> 2] = HEAPF32[$27_1 >> 2] + Math_fround($6_1 * HEAPF32[$33_1 + 4 >> 2]);
              $26_1 = $26_1 + 8 | 0;
              HEAPF32[$26_1 >> 2] = HEAPF32[$26_1 >> 2] + Math_fround($6_1 * HEAPF32[$33_1 + 8 >> 2]);
              break block16;
             }
             $8($10_1, $48_1, 1054612);
             wasm2js_trap();
            }
            $10_1 = $10_1 + 1 | 0;
            $7_1 = $7_1 + 4 | 0;
            $8_1 = $8_1 + 36 | 0;
            $11_1 = $11_1 + 12 | 0;
            if (($75_1 | 0) != ($11_1 | 0)) {
             continue
            }
            break;
           };
          }
          block18 : {
           block19 : {
            block17 : {
             if (!$36_1) {
              $66($20_1 + 16 | 0, 0, $3_1, $2_1, $3_1);
              $67($20_1 + 28 | 0, 0, $5_1, $4_1, $5_1);
              $48_1 = HEAP32[$20_1 + 20 >> 2];
              $60_1 = HEAP32[$20_1 + 24 >> 2];
              $68($20_1 + 40 | 0, $2_1, $3_1, $50_1, 0, $52_1, 0, $48_1, $60_1);
              $26_1 = HEAP32[$20_1 + 32 >> 2];
              $61_1 = HEAP32[$20_1 + 36 >> 2];
              $69($20_1 + 52 | 0, $4_1, $5_1, $50_1, 0, $52_1, 0, $26_1, $61_1);
              if (!$87_1) {
               break block17
              }
              break block18;
             }
             $26_1 = -1;
             $11_1 = 0;
             $10_1 = 0;
             while (1) {
              $26_1 = $26_1 + 1 | 0;
              if (($36_1 | 0) == ($26_1 | 0)) {
               break block19
              }
              $8_1 = $10_1 + $52_1 | 0;
              $7_1 = $11_1 + $50_1 | 0;
              $12_1 = HEAPF32[$7_1 + 128 >> 2];
              $16_1 = HEAPF32[$7_1 + 136 >> 2];
              $14_1 = Math_fround($16_1 + $16_1);
              $32_1 = Math_fround($12_1 * $14_1);
              $15_1 = HEAPF32[$7_1 + 124 >> 2];
              $13_1 = HEAPF32[$7_1 + 132 >> 2];
              $19_1 = Math_fround($13_1 + $13_1);
              $39_1 = Math_fround($15_1 * $19_1);
              $6_1 = Math_fround($32_1 - $39_1);
              $34_1 = HEAPF32[$7_1 + 96 >> 2];
              $17_1 = Math_fround($12_1 + $12_1);
              $40_1 = Math_fround($12_1 * $17_1);
              $38_1 = Math_fround($13_1 * $19_1);
              $9_1 = Math_fround(Math_fround(1.0) - Math_fround($40_1 + $38_1));
              $22_1 = HEAPF32[$7_1 + 72 >> 2];
              $44_1 = Math_fround($17_1 * $15_1);
              $37_1 = Math_fround($14_1 * $13_1);
              $13_1 = Math_fround($44_1 + $37_1);
              $24_1 = HEAPF32[$7_1 + 84 >> 2];
              $17_1 = Math_fround(Math_fround($34_1 * $9_1) + Math_fround(Math_fround($6_1 * $22_1) + Math_fround($13_1 * $24_1)));
              $28_1 = HEAPF32[$7_1 + 76 >> 2];
              $18_1 = HEAPF32[$7_1 + 88 >> 2];
              $21_1 = HEAPF32[$7_1 + 100 >> 2];
              $23_1 = Math_fround(Math_fround(Math_fround($6_1 * $28_1) + Math_fround($13_1 * $18_1)) + Math_fround($9_1 * $21_1));
              $31_1 = HEAPF32[$7_1 + 80 >> 2];
              $25_1 = HEAPF32[$7_1 + 92 >> 2];
              $35_1 = HEAPF32[$7_1 + 104 >> 2];
              $30_1 = Math_fround(Math_fround(Math_fround($6_1 * $31_1) + Math_fround($13_1 * $25_1)) + Math_fround($9_1 * $35_1));
              HEAPF32[$8_1 + 32 >> 2] = Math_fround(Math_fround($6_1 * $17_1) + Math_fround($13_1 * $23_1)) + Math_fround($9_1 * $30_1);
              $45_1 = Math_fround($15_1 * $14_1);
              $19_1 = Math_fround($12_1 * $19_1);
              $12_1 = Math_fround($45_1 + $19_1);
              $15_1 = Math_fround($16_1 * $14_1);
              $14_1 = Math_fround(Math_fround(1.0) - Math_fround($40_1 + $15_1));
              $16_1 = Math_fround($37_1 - $44_1);
              HEAPF32[$8_1 + 28 >> 2] = Math_fround(Math_fround($12_1 * $17_1) + Math_fround($14_1 * $23_1)) + Math_fround($16_1 * $30_1);
              $15_1 = Math_fround(Math_fround(1.0) - Math_fround($15_1 + $38_1));
              $19_1 = Math_fround($19_1 - $45_1);
              $37_1 = Math_fround(Math_fround($15_1 * $17_1) + Math_fround($19_1 * $23_1));
              $17_1 = Math_fround($32_1 + $39_1);
              HEAPF32[$8_1 + 24 >> 2] = $37_1 + Math_fround($17_1 * $30_1);
              $23_1 = Math_fround(Math_fround($34_1 * $16_1) + Math_fround(Math_fround($22_1 * $12_1) + Math_fround($14_1 * $24_1)));
              $30_1 = Math_fround(Math_fround(Math_fround($12_1 * $28_1) + Math_fround($14_1 * $18_1)) + Math_fround($16_1 * $21_1));
              $32_1 = Math_fround(Math_fround(Math_fround($12_1 * $31_1) + Math_fround($14_1 * $25_1)) + Math_fround($16_1 * $35_1));
              HEAPF32[$8_1 + 20 >> 2] = Math_fround(Math_fround($6_1 * $23_1) + Math_fround($13_1 * $30_1)) + Math_fround($9_1 * $32_1);
              HEAPF32[$8_1 + 16 >> 2] = Math_fround(Math_fround($12_1 * $23_1) + Math_fround($14_1 * $30_1)) + Math_fround($16_1 * $32_1);
              HEAPF32[$8_1 + 12 >> 2] = Math_fround(Math_fround($15_1 * $23_1) + Math_fround($19_1 * $30_1)) + Math_fround($17_1 * $32_1);
              $37_1 = $6_1;
              $6_1 = Math_fround(Math_fround($34_1 * $17_1) + Math_fround(Math_fround($24_1 * $19_1) + Math_fround($22_1 * $15_1)));
              $22_1 = $13_1;
              $13_1 = Math_fround(Math_fround(Math_fround($15_1 * $28_1) + Math_fround($19_1 * $18_1)) + Math_fround($17_1 * $21_1));
              $24_1 = $9_1;
              $9_1 = Math_fround(Math_fround(Math_fround($15_1 * $31_1) + Math_fround($19_1 * $25_1)) + Math_fround($17_1 * $35_1));
              HEAPF32[$8_1 + 8 >> 2] = Math_fround(Math_fround($37_1 * $6_1) + Math_fround($22_1 * $13_1)) + Math_fround($24_1 * $9_1);
              HEAPF32[$8_1 + 4 >> 2] = Math_fround(Math_fround($12_1 * $6_1) + Math_fround($14_1 * $13_1)) + Math_fround($16_1 * $9_1);
              HEAPF32[$8_1 >> 2] = Math_fround(Math_fround($15_1 * $6_1) + Math_fround($19_1 * $13_1)) + Math_fround($17_1 * $9_1);
              $7_1 = $11_1 + 144 | 0;
              $11_1 = $7_1;
              $10_1 = $10_1 + 36 | 0;
              if (($7_1 | 0) != ($103_1 | 0)) {
               continue
              }
              break;
             };
             $66($20_1 + 16 | 0, $36_1, $3_1, $2_1, $3_1);
             $67($20_1 + 28 | 0, $36_1, $5_1, $4_1, $5_1);
             $48_1 = HEAP32[$20_1 + 20 >> 2];
             $60_1 = HEAP32[$20_1 + 24 >> 2];
             $68($20_1 + 40 | 0, $2_1, $3_1, $50_1, $36_1, $52_1, $36_1, $48_1, $60_1);
             $26_1 = HEAP32[$20_1 + 32 >> 2];
             $61_1 = HEAP32[$20_1 + 36 >> 2];
             $69($20_1 + 52 | 0, $4_1, $5_1, $50_1, $36_1, $52_1, $36_1, $26_1, $61_1);
             if ($87_1) {
              break block18
             }
            }
            $33_1 = HEAP32[$20_1 + 44 >> 2];
            $55_1 = HEAP32[$20_1 + 40 >> 2];
            block27 : {
             block26 : {
              block20 : {
               if (!$3_1) {
                break block20
               }
               $7_1 = HEAP32[$20_1 + 48 >> 2];
               if (!$7_1) {
                break block20
               }
               $62_1 = $33_1 + Math_imul($7_1, 12) | 0;
               $8_1 = $33_1;
               $7_1 = $2_1;
               while (1) {
                HEAP32[$20_1 + 72 >> 2] = HEAP32[$8_1 + 8 >> 2];
                $10_1 = HEAP32[$8_1 + 4 >> 2];
                HEAP32[$20_1 + 64 >> 2] = HEAP32[$8_1 >> 2];
                HEAP32[$20_1 + 68 >> 2] = $10_1;
                block21 : {
                 block24 : {
                  block25 : {
                   block23 : {
                    block22 : {
                     $10_1 = HEAP32[$7_1 >> 2];
                     $11_1 = HEAP32[$7_1 + 4 >> 2];
                     if ($10_1 >>> 0 >= $11_1 >>> 0) {
                      if ($11_1 >>> 0 >= $10_1 >>> 0) {
                       break block21
                      }
                      if ($10_1 >>> 0 > $36_1 >>> 0) {
                       break block22
                      }
                      if (($10_1 | 0) == ($36_1 | 0)) {
                       break block23
                      }
                      break block24;
                     }
                     if ($11_1 >>> 0 > $36_1 >>> 0) {
                      break block25
                     }
                     if (($11_1 | 0) != ($36_1 | 0)) {
                      break block24
                     }
                     $8(0, 0, 1054072);
                     wasm2js_trap();
                    }
                    $36(1054200, 19, 1054024);
                    wasm2js_trap();
                   }
                   $8(0, 0, 1054040);
                   wasm2js_trap();
                  }
                  $36(1054200, 19, 1054056);
                  wasm2js_trap();
                 }
                 $29_1 = Math_imul($10_1, 144) + $50_1 | 0;
                 $39_1 = HEAPF32[$29_1 + 120 >> 2];
                 $27_1 = Math_imul($11_1, 144) + $50_1 | 0;
                 $40_1 = HEAPF32[$27_1 + 120 >> 2];
                 $38_1 = HEAPF32[$29_1 + 112 >> 2];
                 $44_1 = HEAPF32[$27_1 + 112 >> 2];
                 $6_1 = HEAPF32[$29_1 + 136 >> 2];
                 $34_1 = HEAPF32[$7_1 + 8 >> 2];
                 $9_1 = HEAPF32[$29_1 + 128 >> 2];
                 $24_1 = HEAPF32[$7_1 + 16 >> 2];
                 $13_1 = Math_fround(Math_fround($6_1 * $34_1) - Math_fround($9_1 * $24_1));
                 $13_1 = Math_fround($13_1 + $13_1);
                 $12_1 = HEAPF32[$29_1 + 132 >> 2];
                 $19_1 = HEAPF32[$7_1 + 12 >> 2];
                 $14_1 = Math_fround(Math_fround($12_1 * $24_1) - Math_fround($6_1 * $19_1));
                 $14_1 = Math_fround($14_1 + $14_1);
                 $16_1 = HEAPF32[$27_1 + 136 >> 2];
                 $22_1 = HEAPF32[$7_1 + 20 >> 2];
                 $15_1 = HEAPF32[$27_1 + 128 >> 2];
                 $23_1 = HEAPF32[$7_1 + 28 >> 2];
                 $17_1 = Math_fround(Math_fround($16_1 * $22_1) - Math_fround($15_1 * $23_1));
                 $28_1 = Math_fround($17_1 + $17_1);
                 $18_1 = HEAPF32[$27_1 + 132 >> 2];
                 $17_1 = HEAPF32[$7_1 + 24 >> 2];
                 $21_1 = Math_fround(Math_fround($18_1 * $23_1) - Math_fround($16_1 * $17_1));
                 $21_1 = Math_fround($21_1 + $21_1);
                 $31_1 = HEAPF32[$29_1 + 124 >> 2];
                 $37_1 = Math_fround($19_1 + Math_fround($31_1 * $13_1));
                 $19_1 = Math_fround(Math_fround($9_1 * $19_1) - Math_fround($12_1 * $34_1));
                 $25_1 = Math_fround($19_1 + $19_1);
                 $19_1 = Math_fround($37_1 + Math_fround(Math_fround($6_1 * $14_1) - Math_fround($9_1 * $25_1)));
                 $35_1 = HEAPF32[$27_1 + 124 >> 2];
                 $37_1 = Math_fround($17_1 + Math_fround($35_1 * $28_1));
                 $17_1 = Math_fround(Math_fround($15_1 * $17_1) - Math_fround($18_1 * $22_1));
                 $30_1 = Math_fround($17_1 + $17_1);
                 $17_1 = Math_fround($37_1 + Math_fround(Math_fround($16_1 * $21_1) - Math_fround($15_1 * $30_1)));
                 $32_1 = Math_fround(Math_fround($19_1 + HEAPF32[$29_1 + 116 >> 2]) - Math_fround($17_1 + HEAPF32[$27_1 + 116 >> 2]));
                 HEAPF32[$20_1 + 84 >> 2] = $32_1;
                 $34_1 = Math_fround(Math_fround($34_1 + Math_fround($31_1 * $14_1)) + Math_fround(Math_fround($12_1 * $25_1) - Math_fround($6_1 * $13_1)));
                 $22_1 = Math_fround(Math_fround($22_1 + Math_fround($35_1 * $21_1)) + Math_fround(Math_fround($18_1 * $30_1) - Math_fround($16_1 * $28_1)));
                 $6_1 = Math_fround(Math_fround($38_1 + $34_1) - Math_fround($44_1 + $22_1));
                 HEAPF32[$20_1 + 80 >> 2] = $6_1;
                 $24_1 = Math_fround(Math_fround($24_1 + Math_fround($31_1 * $25_1)) + Math_fround(Math_fround($9_1 * $13_1) - Math_fround($12_1 * $14_1)));
                 $28_1 = Math_fround(Math_fround($23_1 + Math_fround($35_1 * $30_1)) + Math_fround(Math_fround($15_1 * $28_1) - Math_fround($18_1 * $21_1)));
                 $9_1 = Math_fround(Math_fround($39_1 + $24_1) - Math_fround($40_1 + $28_1));
                 HEAPF32[$20_1 + 88 >> 2] = $9_1;
                 if (Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround($32_1 * $32_1)) + Math_fround($9_1 * $9_1)))) < Math_fround(1.000000013351432e-10)) {
                  break block21
                 }
                 if ($10_1 >>> 0 >= $36_1 >>> 0) {
                  break block26
                 }
                 if ($11_1 >>> 0 >= $36_1 >>> 0) {
                  break block27
                 }
                 $41_1 = Math_imul($11_1, 36) + $52_1 | 0;
                 $37_1 = HEAPF32[$41_1 + 32 >> 2];
                 $45_1 = HEAPF32[$41_1 + 28 >> 2];
                 $56_1 = HEAPF32[$41_1 + 24 >> 2];
                 $57_1 = HEAPF32[$41_1 + 20 >> 2];
                 $63_1 = HEAPF32[$41_1 + 16 >> 2];
                 $64_1 = HEAPF32[$41_1 + 12 >> 2];
                 $65_1 = HEAPF32[$41_1 + 8 >> 2];
                 $66_1 = HEAPF32[$41_1 + 4 >> 2];
                 $67_1 = HEAPF32[$41_1 >> 2];
                 $42_1 = Math_imul($10_1, 36) + $52_1 | 0;
                 $68_1 = HEAPF32[$42_1 + 32 >> 2];
                 $69_1 = HEAPF32[$42_1 + 28 >> 2];
                 $49_1 = HEAPF32[$42_1 + 24 >> 2];
                 $51_1 = HEAPF32[$42_1 + 20 >> 2];
                 $76_1 = HEAPF32[$42_1 + 16 >> 2];
                 $77_1 = HEAPF32[$42_1 + 12 >> 2];
                 $78_1 = HEAPF32[$42_1 + 8 >> 2];
                 $79_1 = HEAPF32[$42_1 + 4 >> 2];
                 $80_1 = HEAPF32[$42_1 >> 2];
                 $39_1 = HEAPF32[$7_1 + 32 >> 2];
                 $11_1 = 0;
                 $10_1 = 0;
                 while (1) {
                  $6_1 = Math_fround(1.0);
                  $13_1 = Math_fround(0.0);
                  $9_1 = Math_fround(0.0);
                  block30 : {
                   block31 : {
                    block29 : {
                     switch ($10_1 | 0) {
                     case 0:
                      $13_1 = Math_fround(1.0);
                      $9_1 = Math_fround(0.0);
                      break block31;
                     case 1:
                      break block29;
                     default:
                      break block30;
                     };
                    }
                    $9_1 = Math_fround(1.0);
                   }
                   $6_1 = Math_fround(0.0);
                  }
                  $16_1 = HEAPF32[$29_1 + 40 >> 2];
                  $12_1 = Math_fround(Math_fround($19_1 * $6_1) - Math_fround($24_1 * $9_1));
                  $14_1 = Math_fround(Math_fround($24_1 * $13_1) - Math_fround($6_1 * $34_1));
                  $15_1 = Math_fround(Math_fround($9_1 * $34_1) - Math_fround($19_1 * $13_1));
                  $38_1 = Math_fround($16_1 + Math_fround(Math_fround(Math_fround($12_1 * Math_fround(Math_fround(Math_fround($12_1 * $80_1) + Math_fround($79_1 * $14_1)) + Math_fround($15_1 * $78_1))) + Math_fround($14_1 * Math_fround(Math_fround(Math_fround($12_1 * $77_1) + Math_fround($14_1 * $76_1)) + Math_fround($15_1 * $51_1)))) + Math_fround($15_1 * Math_fround(Math_fround(Math_fround($12_1 * $49_1) + Math_fround($14_1 * $69_1)) + Math_fround($15_1 * $68_1)))));
                  $18_1 = HEAPF32[$27_1 + 40 >> 2];
                  $12_1 = Math_fround(Math_fround($17_1 * $6_1) - Math_fround($28_1 * $9_1));
                  $14_1 = Math_fround(Math_fround($28_1 * $13_1) - Math_fround($6_1 * $22_1));
                  $15_1 = Math_fround(Math_fround($9_1 * $22_1) - Math_fround($17_1 * $13_1));
                  $12_1 = Math_fround($38_1 + Math_fround($18_1 + Math_fround(Math_fround(Math_fround($12_1 * Math_fround(Math_fround(Math_fround($12_1 * $67_1) + Math_fround($66_1 * $14_1)) + Math_fround($15_1 * $65_1))) + Math_fround($14_1 * Math_fround(Math_fround(Math_fround($12_1 * $64_1) + Math_fround($14_1 * $63_1)) + Math_fround($15_1 * $57_1)))) + Math_fround($15_1 * Math_fround(Math_fround(Math_fround($12_1 * $56_1) + Math_fround($14_1 * $45_1)) + Math_fround($15_1 * $37_1))))));
                  block32 : {
                   if ($12_1 < Math_fround(9.999999682655225e-21)) {
                    break block32
                   }
                   $58_1 = ($7_1 + $11_1 | 0) + 36 | 0;
                   $15_1 = HEAPF32[$58_1 >> 2];
                   $14_1 = Math_fround(Math_fround(Math_fround(Math_fround(-HEAPF32[($20_1 + 80 | 0) + $11_1 >> 2]) - Math_fround($39_1 * $15_1)) - HEAPF32[($20_1 - -64 | 0) + $11_1 >> 2]) / Math_fround($12_1 + $39_1));
                   HEAPF32[$58_1 >> 2] = $15_1 + $14_1;
                   $6_1 = Math_fround($6_1 * $14_1);
                   $12_1 = Math_fround($9_1 * $14_1);
                   $14_1 = Math_fround($13_1 * $14_1);
                   if ($16_1 > Math_fround(0.0)) {
                    HEAPF32[$29_1 + 120 >> 2] = Math_fround($16_1 * $6_1) + HEAPF32[$29_1 + 120 >> 2];
                    HEAPF32[$29_1 + 116 >> 2] = Math_fround($16_1 * $12_1) + HEAPF32[$29_1 + 116 >> 2];
                    HEAPF32[$29_1 + 112 >> 2] = Math_fround($16_1 * $14_1) + HEAPF32[$29_1 + 112 >> 2];
                    $16_1 = Math_fround(0.0);
                    $15_1 = Math_fround(1.0);
                    $13_1 = Math_fround(0.0);
                    $9_1 = Math_fround(0.0);
                    $21_1 = HEAPF32[$29_1 + 136 >> 2];
                    $23_1 = HEAPF32[$29_1 + 124 >> 2];
                    $25_1 = Math_fround(Math_fround($19_1 * $6_1) - Math_fround($24_1 * $12_1));
                    $32_1 = Math_fround(Math_fround($24_1 * $14_1) - Math_fround($34_1 * $6_1));
                    $40_1 = Math_fround(Math_fround($34_1 * $12_1) - Math_fround($19_1 * $14_1));
                    $35_1 = Math_fround(Math_fround(Math_fround(Math_fround($25_1 * HEAPF32[$42_1 + 24 >> 2]) + Math_fround($32_1 * HEAPF32[$42_1 + 28 >> 2])) + Math_fround($40_1 * HEAPF32[$42_1 + 32 >> 2])) * Math_fround(.5));
                    $30_1 = Math_fround(Math_fround(Math_fround(Math_fround($25_1 * HEAPF32[$42_1 >> 2]) + Math_fround($32_1 * HEAPF32[$42_1 + 4 >> 2])) + Math_fround($40_1 * HEAPF32[$42_1 + 8 >> 2])) * Math_fround(.5));
                    $31_1 = HEAPF32[$29_1 + 132 >> 2];
                    $32_1 = Math_fround(Math_fround(Math_fround(Math_fround($25_1 * HEAPF32[$42_1 + 12 >> 2]) + Math_fround($32_1 * HEAPF32[$42_1 + 16 >> 2])) + Math_fround($40_1 * HEAPF32[$42_1 + 20 >> 2])) * Math_fround(.5));
                    $25_1 = HEAPF32[$29_1 + 128 >> 2];
                    $40_1 = Math_fround($21_1 + Math_fround(Math_fround($23_1 * $35_1) + Math_fround(Math_fround(Math_fround($30_1 * $31_1) + Math_fround($21_1 * Math_fround(0.0))) - Math_fround($32_1 * $25_1))));
                    $38_1 = Math_fround($23_1 + Math_fround(Math_fround(Math_fround(Math_fround($23_1 * Math_fround(0.0)) - Math_fround($30_1 * $25_1)) - Math_fround($32_1 * $31_1)) - Math_fround($35_1 * $21_1)));
                    $44_1 = Math_fround($25_1 + Math_fround(Math_fround(Math_fround(Math_fround($30_1 * $23_1) + Math_fround($25_1 * Math_fround(0.0))) + Math_fround($32_1 * $21_1)) - Math_fround($35_1 * $31_1)));
                    $21_1 = Math_fround($31_1 + Math_fround(Math_fround($35_1 * $25_1) + Math_fround(Math_fround($32_1 * $23_1) + Math_fround(Math_fround($31_1 * Math_fround(0.0)) - Math_fround($30_1 * $21_1)))));
                    $23_1 = Math_fround(Math_sqrt(Math_fround(Math_fround($40_1 * $40_1) + Math_fround(Math_fround(Math_fround($38_1 * $38_1) + Math_fround($44_1 * $44_1)) + Math_fround($21_1 * $21_1)))));
                    if (!($23_1 < Math_fround(9.999999960041972e-13))) {
                     $15_1 = Math_fround(Math_fround(1.0) / $23_1);
                     $16_1 = Math_fround($40_1 * $15_1);
                     $13_1 = Math_fround($21_1 * $15_1);
                     $9_1 = Math_fround($44_1 * $15_1);
                     $15_1 = Math_fround($38_1 * $15_1);
                    }
                    HEAPF32[$29_1 + 136 >> 2] = $16_1;
                    HEAPF32[$29_1 + 132 >> 2] = $13_1;
                    HEAPF32[$29_1 + 128 >> 2] = $9_1;
                    HEAPF32[$29_1 + 124 >> 2] = $15_1;
                   }
                   if (!($18_1 > Math_fround(0.0))) {
                    break block32
                   }
                   HEAPF32[$27_1 + 120 >> 2] = HEAPF32[$27_1 + 120 >> 2] - Math_fround($6_1 * $18_1);
                   HEAPF32[$27_1 + 116 >> 2] = HEAPF32[$27_1 + 116 >> 2] - Math_fround($12_1 * $18_1);
                   HEAPF32[$27_1 + 112 >> 2] = HEAPF32[$27_1 + 112 >> 2] - Math_fround($14_1 * $18_1);
                   $16_1 = Math_fround(0.0);
                   $15_1 = Math_fround(1.0);
                   $13_1 = Math_fround(0.0);
                   $9_1 = Math_fround(0.0);
                   $18_1 = HEAPF32[$27_1 + 136 >> 2];
                   $21_1 = HEAPF32[$27_1 + 124 >> 2];
                   $31_1 = Math_fround(Math_fround($17_1 * $6_1) - Math_fround($28_1 * $12_1));
                   $25_1 = Math_fround(Math_fround($28_1 * $14_1) - Math_fround($22_1 * $6_1));
                   $12_1 = Math_fround(Math_fround($22_1 * $12_1) - Math_fround($17_1 * $14_1));
                   $14_1 = Math_fround(Math_fround(Math_fround(Math_fround($31_1 * HEAPF32[$41_1 + 24 >> 2]) + Math_fround($25_1 * HEAPF32[$41_1 + 28 >> 2])) + Math_fround($12_1 * HEAPF32[$41_1 + 32 >> 2])) * Math_fround(-.5));
                   $23_1 = Math_fround(Math_fround(Math_fround(Math_fround($31_1 * HEAPF32[$41_1 >> 2]) + Math_fround($25_1 * HEAPF32[$41_1 + 4 >> 2])) + Math_fround($12_1 * HEAPF32[$41_1 + 8 >> 2])) * Math_fround(-.5));
                   $6_1 = HEAPF32[$27_1 + 132 >> 2];
                   $31_1 = Math_fround(Math_fround(Math_fround(Math_fround($31_1 * HEAPF32[$41_1 + 12 >> 2]) + Math_fround($25_1 * HEAPF32[$41_1 + 16 >> 2])) + Math_fround($12_1 * HEAPF32[$41_1 + 20 >> 2])) * Math_fround(-.5));
                   $12_1 = HEAPF32[$27_1 + 128 >> 2];
                   $25_1 = Math_fround($18_1 + Math_fround(Math_fround($21_1 * $14_1) + Math_fround(Math_fround(Math_fround($23_1 * $6_1) + Math_fround($18_1 * Math_fround(0.0))) - Math_fround($31_1 * $12_1))));
                   $35_1 = Math_fround($21_1 + Math_fround(Math_fround(Math_fround(Math_fround($21_1 * Math_fround(0.0)) - Math_fround($23_1 * $12_1)) - Math_fround($31_1 * $6_1)) - Math_fround($14_1 * $18_1)));
                   $30_1 = Math_fround($12_1 + Math_fround(Math_fround(Math_fround(Math_fround($23_1 * $21_1) + Math_fround($12_1 * Math_fround(0.0))) + Math_fround($31_1 * $18_1)) - Math_fround($14_1 * $6_1)));
                   $12_1 = Math_fround($6_1 + Math_fround(Math_fround($14_1 * $12_1) + Math_fround(Math_fround($31_1 * $21_1) + Math_fround(Math_fround($6_1 * Math_fround(0.0)) - Math_fround($23_1 * $18_1)))));
                   $6_1 = Math_fround(Math_sqrt(Math_fround(Math_fround($25_1 * $25_1) + Math_fround(Math_fround(Math_fround($35_1 * $35_1) + Math_fround($30_1 * $30_1)) + Math_fround($12_1 * $12_1)))));
                   if (!($6_1 < Math_fround(9.999999960041972e-13))) {
                    $6_1 = Math_fround(Math_fround(1.0) / $6_1);
                    $16_1 = Math_fround($25_1 * $6_1);
                    $13_1 = Math_fround($12_1 * $6_1);
                    $15_1 = Math_fround($35_1 * $6_1);
                    $9_1 = Math_fround($30_1 * $6_1);
                   }
                   HEAPF32[$27_1 + 136 >> 2] = $16_1;
                   HEAPF32[$27_1 + 132 >> 2] = $13_1;
                   HEAPF32[$27_1 + 128 >> 2] = $9_1;
                   HEAPF32[$27_1 + 124 >> 2] = $15_1;
                  }
                  $11_1 = $11_1 + 4 | 0;
                  $10_1 = $10_1 + 1 | 0;
                  if (($10_1 | 0) != 3) {
                   continue
                  }
                  break;
                 };
                }
                $7_1 = $7_1 + 48 | 0;
                if (($154 | 0) == ($7_1 | 0)) {
                 break block20
                }
                $8_1 = $8_1 + 12 | 0;
                if (($62_1 | 0) != ($8_1 | 0)) {
                 continue
                }
                break;
               };
              }
              if (!$55_1) {
               break block18
              }
              $21($33_1, Math_imul($55_1, 12));
              break block18;
             }
             $8($10_1, $36_1, 1054088);
             wasm2js_trap();
            }
            $8($11_1, $36_1, 1054104);
            wasm2js_trap();
           }
           $8($36_1, $36_1, 1054516);
           wasm2js_trap();
          }
          $8_1 = HEAP32[$20_1 + 56 >> 2];
          $41_1 = HEAP32[$20_1 + 52 >> 2];
          block47 : {
           block39 : {
            block40 : {
             block41 : {
              block33 : {
               if (!$5_1) {
                break block33
               }
               $7_1 = HEAP32[$20_1 + 60 >> 2];
               if (!$7_1) {
                break block33
               }
               $172 = $8_1 + Math_imul($7_1, 12) | 0;
               $10_1 = $8_1;
               $7_1 = $4_1;
               while (1) {
                $173 = HEAPF32[$10_1 + 8 >> 2];
                $174 = HEAPF32[$10_1 + 4 >> 2];
                $175 = HEAPF32[$10_1 >> 2];
                block34 : {
                 block37 : {
                  block38 : {
                   block36 : {
                    block35 : {
                     $29_1 = HEAP32[$7_1 >> 2];
                     $27_1 = HEAP32[$7_1 + 4 >> 2];
                     if ($29_1 >>> 0 >= $27_1 >>> 0) {
                      if ($29_1 >>> 0 <= $27_1 >>> 0) {
                       break block34
                      }
                      if ($29_1 >>> 0 > $36_1 >>> 0) {
                       break block35
                      }
                      if (($29_1 | 0) == ($36_1 | 0)) {
                       break block36
                      }
                      break block37;
                     }
                     if ($27_1 >>> 0 > $36_1 >>> 0) {
                      break block38
                     }
                     if (($27_1 | 0) != ($36_1 | 0)) {
                      break block37
                     }
                     $8(0, 0, 1054260);
                     wasm2js_trap();
                    }
                    $36(1054200, 19, 1054212);
                    wasm2js_trap();
                   }
                   $8(0, 0, 1054228);
                   wasm2js_trap();
                  }
                  $36(1054200, 19, 1054244);
                  wasm2js_trap();
                 }
                 $11_1 = Math_imul($29_1, 144) + $50_1 | 0;
                 $16_1 = HEAPF32[$11_1 + 124 >> 2];
                 $15_1 = HEAPF32[$11_1 + 132 >> 2];
                 $31_1 = HEAPF32[$7_1 + 16 >> 2];
                 $12_1 = HEAPF32[$11_1 + 136 >> 2];
                 $18_1 = HEAPF32[$7_1 + 12 >> 2];
                 $6_1 = Math_fround(Math_fround($15_1 * $31_1) - Math_fround($12_1 * $18_1));
                 $19_1 = Math_fround($6_1 + $6_1);
                 $17_1 = HEAPF32[$11_1 + 128 >> 2];
                 $6_1 = HEAPF32[$7_1 + 8 >> 2];
                 $9_1 = Math_fround(Math_fround($17_1 * $18_1) - Math_fround($15_1 * $6_1));
                 $34_1 = Math_fround($9_1 + $9_1);
                 $33_1 = Math_imul($27_1, 144) + $50_1 | 0;
                 $22_1 = HEAPF32[$33_1 + 124 >> 2];
                 $24_1 = HEAPF32[$33_1 + 132 >> 2];
                 $25_1 = HEAPF32[$7_1 + 28 >> 2];
                 $14_1 = HEAPF32[$33_1 + 136 >> 2];
                 $35_1 = HEAPF32[$7_1 + 24 >> 2];
                 $9_1 = Math_fround(Math_fround($24_1 * $25_1) - Math_fround($14_1 * $35_1));
                 $28_1 = Math_fround($9_1 + $9_1);
                 $21_1 = HEAPF32[$33_1 + 128 >> 2];
                 $13_1 = HEAPF32[$7_1 + 20 >> 2];
                 $9_1 = Math_fround(Math_fround($21_1 * $35_1) - Math_fround($24_1 * $13_1));
                 $23_1 = Math_fround($9_1 + $9_1);
                 $9_1 = Math_fround($6_1 + Math_fround($16_1 * $19_1));
                 $6_1 = Math_fround(Math_fround($12_1 * $6_1) - Math_fround($17_1 * $31_1));
                 $30_1 = Math_fround($6_1 + $6_1);
                 $9_1 = Math_fround($9_1 + Math_fround(Math_fround($15_1 * $34_1) - Math_fround($12_1 * $30_1)));
                 $6_1 = Math_fround(Math_fround($14_1 * $13_1) - Math_fround($21_1 * $25_1));
                 $32_1 = Math_fround($6_1 + $6_1);
                 $13_1 = Math_fround(Math_fround($13_1 + Math_fround($22_1 * $28_1)) + Math_fround(Math_fround($24_1 * $23_1) - Math_fround($14_1 * $32_1)));
                 $42_1 = $7_1 + 32 | 0;
                 $6_1 = HEAPF32[$42_1 >> 2];
                 $12_1 = Math_fround(Math_fround($18_1 + Math_fround($16_1 * $30_1)) + Math_fround(Math_fround($12_1 * $19_1) - Math_fround($17_1 * $34_1)));
                 $14_1 = Math_fround(Math_fround($35_1 + Math_fround($22_1 * $32_1)) + Math_fround(Math_fround($14_1 * $28_1) - Math_fround($21_1 * $23_1)));
                 $55_1 = $7_1 + 36 | 0;
                 $18_1 = HEAPF32[$55_1 >> 2];
                 $16_1 = Math_fround(Math_fround($31_1 + Math_fround($16_1 * $34_1)) + Math_fround(Math_fround($17_1 * $30_1) - Math_fround($15_1 * $19_1)));
                 $15_1 = Math_fround(Math_fround($25_1 + Math_fround($22_1 * $23_1)) + Math_fround(Math_fround($21_1 * $32_1) - Math_fround($24_1 * $28_1)));
                 $62_1 = $7_1 + 40 | 0;
                 $21_1 = HEAPF32[$62_1 >> 2];
                 $136 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($9_1 + HEAPF32[$11_1 + 112 >> 2]) - Math_fround($13_1 + HEAPF32[$33_1 + 112 >> 2])) * $6_1) + Math_fround(Math_fround(Math_fround($12_1 + HEAPF32[$11_1 + 116 >> 2]) - Math_fround($14_1 + HEAPF32[$33_1 + 116 >> 2])) * $18_1)) + Math_fround(Math_fround(Math_fround($16_1 + HEAPF32[$11_1 + 120 >> 2]) - Math_fround($15_1 + HEAPF32[$33_1 + 120 >> 2])) * $21_1));
                 if ($136 >= Math_fround(0.0)) {
                  break block34
                 }
                 if ($29_1 >>> 0 >= $36_1 >>> 0) {
                  break block39
                 }
                 if ($27_1 >>> 0 >= $36_1 >>> 0) {
                  break block40
                 }
                 $23_1 = HEAPF32[$11_1 + 40 >> 2];
                 $22_1 = HEAPF32[$62_1 >> 2];
                 $19_1 = HEAPF32[$7_1 - -64 >> 2];
                 $24_1 = HEAPF32[$55_1 >> 2];
                 $17_1 = HEAPF32[$7_1 + 60 >> 2];
                 $28_1 = HEAPF32[$42_1 >> 2];
                 $34_1 = HEAPF32[$7_1 + 56 >> 2];
                 $32_1 = Math_fround(Math_fround($22_1 * $19_1) + Math_fround(Math_fround($24_1 * $17_1) + Math_fround($28_1 * $34_1)));
                 $70_1 = Math_fround($23_1 * $32_1);
                 $63_1 = Math_fround(Math_fround($12_1 * $22_1) - Math_fround($16_1 * $24_1));
                 $29_1 = Math_imul($29_1, 36) + $52_1 | 0;
                 $49_1 = HEAPF32[$29_1 >> 2];
                 $31_1 = Math_fround(Math_fround($12_1 * $19_1) - Math_fround($16_1 * $17_1));
                 $51_1 = HEAPF32[$29_1 + 4 >> 2];
                 $25_1 = Math_fround(Math_fround($16_1 * $34_1) - Math_fround($9_1 * $19_1));
                 $35_1 = Math_fround(Math_fround($9_1 * $17_1) - Math_fround($12_1 * $34_1));
                 $76_1 = HEAPF32[$29_1 + 8 >> 2];
                 $105 = Math_fround(Math_fround(Math_fround($49_1 * $31_1) + Math_fround($51_1 * $25_1)) + Math_fround($35_1 * $76_1));
                 $64_1 = Math_fround(Math_fround($16_1 * $28_1) - Math_fround($22_1 * $9_1));
                 $77_1 = HEAPF32[$29_1 + 12 >> 2];
                 $78_1 = HEAPF32[$29_1 + 16 >> 2];
                 $79_1 = HEAPF32[$29_1 + 20 >> 2];
                 $106 = Math_fround(Math_fround(Math_fround($31_1 * $77_1) + Math_fround($25_1 * $78_1)) + Math_fround($35_1 * $79_1));
                 $65_1 = Math_fround(Math_fround($24_1 * $9_1) - Math_fround($12_1 * $28_1));
                 $80_1 = HEAPF32[$29_1 + 24 >> 2];
                 $90_1 = HEAPF32[$29_1 + 28 >> 2];
                 $91_1 = HEAPF32[$29_1 + 32 >> 2];
                 $107 = Math_fround(Math_fround(Math_fround($31_1 * $80_1) + Math_fround($25_1 * $90_1)) + Math_fround($35_1 * $91_1));
                 $30_1 = HEAPF32[$33_1 + 40 >> 2];
                 $71_1 = Math_fround($30_1 * $32_1);
                 $66_1 = Math_fround(Math_fround($14_1 * $22_1) - Math_fround($15_1 * $24_1));
                 $27_1 = Math_imul($27_1, 36) + $52_1 | 0;
                 $92_1 = HEAPF32[$27_1 >> 2];
                 $32_1 = Math_fround(Math_fround($14_1 * $19_1) - Math_fround($15_1 * $17_1));
                 $93_1 = HEAPF32[$27_1 + 4 >> 2];
                 $39_1 = Math_fround(Math_fround($15_1 * $34_1) - Math_fround($13_1 * $19_1));
                 $40_1 = Math_fround(Math_fround($13_1 * $17_1) - Math_fround($14_1 * $34_1));
                 $94_1 = HEAPF32[$27_1 + 8 >> 2];
                 $108 = Math_fround(Math_fround(Math_fround($92_1 * $32_1) + Math_fround($93_1 * $39_1)) + Math_fround($40_1 * $94_1));
                 $67_1 = Math_fround(Math_fround($15_1 * $28_1) - Math_fround($22_1 * $13_1));
                 $95_1 = HEAPF32[$27_1 + 12 >> 2];
                 $96_1 = HEAPF32[$27_1 + 16 >> 2];
                 $97_1 = HEAPF32[$27_1 + 20 >> 2];
                 $109 = Math_fround(Math_fround(Math_fround($32_1 * $95_1) + Math_fround($39_1 * $96_1)) + Math_fround($40_1 * $97_1));
                 $68_1 = Math_fround(Math_fround($24_1 * $13_1) - Math_fround($14_1 * $28_1));
                 $98_1 = HEAPF32[$27_1 + 24 >> 2];
                 $99_1 = HEAPF32[$27_1 + 28 >> 2];
                 $100_1 = HEAPF32[$27_1 + 32 >> 2];
                 $110 = Math_fround(Math_fround(Math_fround($32_1 * $98_1) + Math_fround($39_1 * $99_1)) + Math_fround($40_1 * $100_1));
                 $69_1 = Math_fround(Math_fround($70_1 + Math_fround(Math_fround(Math_fround($63_1 * $105) + Math_fround($64_1 * $106)) + Math_fround($65_1 * $107))) + Math_fround($71_1 + Math_fround(Math_fround(Math_fround($66_1 * $108) + Math_fround($67_1 * $109)) + Math_fround($68_1 * $110))));
                 $37_1 = $22_1;
                 $22_1 = HEAPF32[$7_1 + 52 >> 2];
                 $38_1 = $24_1;
                 $24_1 = HEAPF32[$7_1 + 48 >> 2];
                 $44_1 = $28_1;
                 $28_1 = HEAPF32[$7_1 + 44 >> 2];
                 $45_1 = Math_fround(Math_fround($37_1 * $22_1) + Math_fround(Math_fround($38_1 * $24_1) + Math_fround($44_1 * $28_1)));
                 $137 = Math_fround($23_1 * $45_1);
                 $38_1 = Math_fround(Math_fround($12_1 * $22_1) - Math_fround($16_1 * $24_1));
                 $83_1 = Math_fround(Math_fround(Math_fround($49_1 * $63_1) + Math_fround($51_1 * $64_1)) + Math_fround($65_1 * $76_1));
                 $44_1 = Math_fround(Math_fround($16_1 * $28_1) - Math_fround($9_1 * $22_1));
                 $84_1 = Math_fround(Math_fround(Math_fround($63_1 * $77_1) + Math_fround($64_1 * $78_1)) + Math_fround($65_1 * $79_1));
                 $37_1 = Math_fround(Math_fround($9_1 * $24_1) - Math_fround($12_1 * $28_1));
                 $81_1 = Math_fround(Math_fround(Math_fround($63_1 * $80_1) + Math_fround($64_1 * $90_1)) + Math_fround($65_1 * $91_1));
                 $138 = Math_fround($30_1 * $45_1);
                 $45_1 = Math_fround(Math_fround($14_1 * $22_1) - Math_fround($15_1 * $24_1));
                 $139 = Math_fround(Math_fround(Math_fround($92_1 * $66_1) + Math_fround($93_1 * $67_1)) + Math_fround($68_1 * $94_1));
                 $56_1 = Math_fround(Math_fround($15_1 * $28_1) - Math_fround($13_1 * $22_1));
                 $140 = Math_fround(Math_fround(Math_fround($66_1 * $95_1) + Math_fround($67_1 * $96_1)) + Math_fround($68_1 * $97_1));
                 $57_1 = Math_fround(Math_fround($13_1 * $24_1) - Math_fround($14_1 * $28_1));
                 $141 = Math_fround(Math_fround(Math_fround($66_1 * $98_1) + Math_fround($67_1 * $99_1)) + Math_fround($68_1 * $100_1));
                 $101_1 = Math_fround(Math_fround($137 + Math_fround(Math_fround(Math_fround($38_1 * $83_1) + Math_fround($44_1 * $84_1)) + Math_fround($37_1 * $81_1))) + Math_fround($138 + Math_fround(Math_fround(Math_fround($45_1 * $139) + Math_fround($56_1 * $140)) + Math_fround($57_1 * $141))));
                 $72_1 = Math_fround(Math_fround($22_1 * $19_1) + Math_fround(Math_fround($24_1 * $17_1) + Math_fround($28_1 * $34_1)));
                 $142 = Math_fround($23_1 * $72_1);
                 $111 = Math_fround(Math_fround(Math_fround($49_1 * $38_1) + Math_fround($51_1 * $44_1)) + Math_fround($37_1 * $76_1));
                 $112 = Math_fround(Math_fround(Math_fround($38_1 * $77_1) + Math_fround($44_1 * $78_1)) + Math_fround($37_1 * $79_1));
                 $113 = Math_fround(Math_fround(Math_fround($38_1 * $80_1) + Math_fround($44_1 * $90_1)) + Math_fround($37_1 * $91_1));
                 $143 = Math_fround($30_1 * $72_1);
                 $114 = Math_fround(Math_fround(Math_fround($92_1 * $45_1) + Math_fround($93_1 * $56_1)) + Math_fround($57_1 * $94_1));
                 $115 = Math_fround(Math_fround(Math_fround($45_1 * $95_1) + Math_fround($56_1 * $96_1)) + Math_fround($57_1 * $97_1));
                 $116 = Math_fround(Math_fround(Math_fround($45_1 * $98_1) + Math_fround($56_1 * $99_1)) + Math_fround($57_1 * $100_1));
                 $72_1 = Math_fround(Math_fround($142 + Math_fround(Math_fround(Math_fround($31_1 * $111) + Math_fround($25_1 * $112)) + Math_fround($35_1 * $113))) + Math_fround($143 + Math_fround(Math_fround(Math_fround($32_1 * $114) + Math_fround($39_1 * $115)) + Math_fround($40_1 * $116))));
                 $73_1 = Math_fround(Math_fround($22_1 * $22_1) + Math_fround(Math_fround($24_1 * $24_1) + Math_fround($28_1 * $28_1)));
                 $73_1 = Math_fround(Math_fround(Math_fround(Math_fround($23_1 * $73_1) + Math_fround(Math_fround(Math_fround($38_1 * $111) + Math_fround($44_1 * $112)) + Math_fround($37_1 * $113))) + Math_fround(Math_fround($30_1 * $73_1) + Math_fround(Math_fround(Math_fround($45_1 * $114) + Math_fround($56_1 * $115)) + Math_fround($57_1 * $116)))) + Math_fround(9.999999974752427e-07));
                 $70_1 = Math_fround(Math_fround($70_1 + Math_fround(Math_fround(Math_fround($31_1 * $83_1) + Math_fround($25_1 * $84_1)) + Math_fround($35_1 * $81_1))) + Math_fround($71_1 + Math_fround(Math_fround(Math_fround($32_1 * $139) + Math_fround($39_1 * $140)) + Math_fround($40_1 * $141))));
                 $83_1 = Math_fround(Math_fround($101_1 * $72_1) - Math_fround($73_1 * $70_1));
                 $84_1 = Math_fround(Math_fround($21_1 * $21_1) + Math_fround(Math_fround($18_1 * $18_1) + Math_fround($6_1 * $6_1)));
                 $71_1 = Math_fround(Math_fround($12_1 * $21_1) - Math_fround($16_1 * $18_1));
                 $81_1 = Math_fround($49_1 * $71_1);
                 $49_1 = Math_fround(Math_fround($16_1 * $6_1) - Math_fround($21_1 * $9_1));
                 $81_1 = Math_fround($81_1 + Math_fround($51_1 * $49_1));
                 $51_1 = Math_fround(Math_fround($18_1 * $9_1) - Math_fround($12_1 * $6_1));
                 $51_1 = Math_fround(Math_fround($23_1 * $84_1) + Math_fround(Math_fround(Math_fround($71_1 * Math_fround($81_1 + Math_fround($51_1 * $76_1))) + Math_fround($49_1 * Math_fround(Math_fround(Math_fround($71_1 * $77_1) + Math_fround($49_1 * $78_1)) + Math_fround($51_1 * $79_1)))) + Math_fround($51_1 * Math_fround(Math_fround(Math_fround($71_1 * $80_1) + Math_fround($49_1 * $90_1)) + Math_fround($51_1 * $91_1)))));
                 $49_1 = Math_fround(Math_fround($14_1 * $21_1) - Math_fround($15_1 * $18_1));
                 $21_1 = Math_fround(Math_fround($15_1 * $6_1) - Math_fround($21_1 * $13_1));
                 $6_1 = Math_fround(Math_fround($18_1 * $13_1) - Math_fround($14_1 * $6_1));
                 $18_1 = Math_fround(Math_fround($51_1 + Math_fround(Math_fround($30_1 * $84_1) + Math_fround(Math_fround(Math_fround($49_1 * Math_fround(Math_fround(Math_fround($92_1 * $49_1) + Math_fround($93_1 * $21_1)) + Math_fround($6_1 * $94_1))) + Math_fround($21_1 * Math_fround(Math_fround(Math_fround($49_1 * $95_1) + Math_fround($21_1 * $96_1)) + Math_fround($6_1 * $97_1)))) + Math_fround($6_1 * Math_fround(Math_fround(Math_fround($49_1 * $98_1) + Math_fround($21_1 * $99_1)) + Math_fround($6_1 * $100_1)))))) + Math_fround(9.999999974752427e-07));
                 $6_1 = Math_fround(Math_fround($19_1 * $19_1) + Math_fround(Math_fround($17_1 * $17_1) + Math_fround($34_1 * $34_1)));
                 $23_1 = Math_fround(Math_fround(Math_fround(Math_fround($23_1 * $6_1) + Math_fround(Math_fround(Math_fround($31_1 * $105) + Math_fround($25_1 * $106)) + Math_fround($35_1 * $107))) + Math_fround(Math_fround($30_1 * $6_1) + Math_fround(Math_fround(Math_fround($32_1 * $108) + Math_fround($39_1 * $109)) + Math_fround($40_1 * $110)))) + Math_fround(9.999999974752427e-07));
                 $31_1 = Math_fround(Math_fround($142 + Math_fround(Math_fround(Math_fround($38_1 * $105) + Math_fround($44_1 * $106)) + Math_fround($37_1 * $107))) + Math_fround($143 + Math_fround(Math_fround(Math_fround($45_1 * $108) + Math_fround($56_1 * $109)) + Math_fround($57_1 * $110))));
                 $40_1 = Math_fround(Math_fround($73_1 * $23_1) - Math_fround($31_1 * $72_1));
                 $21_1 = Math_fround(Math_fround($137 + Math_fround(Math_fround(Math_fround($63_1 * $111) + Math_fround($64_1 * $112)) + Math_fround($65_1 * $113))) + Math_fround($138 + Math_fround(Math_fround(Math_fround($66_1 * $114) + Math_fround($67_1 * $115)) + Math_fround($68_1 * $116))));
                 $35_1 = Math_fround($23_1 * $101_1);
                 $38_1 = Math_fround($31_1 * $70_1);
                 $6_1 = Math_fround(Math_fround($69_1 * $83_1) + Math_fround(Math_fround($18_1 * $40_1) - Math_fround($21_1 * Math_fround($35_1 - $38_1))));
                 if (Math_fround(Math_abs($6_1)) < Math_fround(9.999999960041972e-13)) {
                  break block34
                 }
                 $58_1 = $7_1 + 80 | 0;
                 $44_1 = HEAPF32[$58_1 >> 2];
                 $6_1 = Math_fround(Math_fround(1.0) / $6_1);
                 $25_1 = HEAPF32[$11_1 + 60 >> 2];
                 $30_1 = HEAPF32[$11_1 + 64 >> 2];
                 $32_1 = HEAPF32[$33_1 + 60 >> 2];
                 $39_1 = HEAPF32[$33_1 + 64 >> 2];
                 $37_1 = Math_fround(Math_fround(Math_fround(Math_fround($12_1 * $25_1) - Math_fround($9_1 * $30_1)) + HEAPF32[$11_1 + 36 >> 2]) - Math_fround(HEAPF32[$33_1 + 36 >> 2] + Math_fround(Math_fround($14_1 * $32_1) - Math_fround($13_1 * $39_1))));
                 $45_1 = Math_fround($16_1 * $30_1);
                 $30_1 = HEAPF32[$11_1 + 68 >> 2];
                 $49_1 = Math_fround($15_1 * $39_1);
                 $39_1 = HEAPF32[$33_1 + 68 >> 2];
                 $45_1 = Math_fround(Math_fround(HEAPF32[$11_1 + 28 >> 2] + Math_fround($45_1 - Math_fround($12_1 * $30_1))) - Math_fround(HEAPF32[$33_1 + 28 >> 2] + Math_fround($49_1 - Math_fround($14_1 * $39_1))));
                 $25_1 = Math_fround(Math_fround(HEAPF32[$11_1 + 32 >> 2] + Math_fround(Math_fround($9_1 * $30_1) - Math_fround($16_1 * $25_1))) - Math_fround(HEAPF32[$33_1 + 32 >> 2] + Math_fround(Math_fround($13_1 * $39_1) - Math_fround($15_1 * $32_1))));
                 $30_1 = Math_fround(Math_fround(Math_fround($19_1 * $37_1) + Math_fround(Math_fround($34_1 * $45_1) + Math_fround($17_1 * $25_1))) - $173);
                 $32_1 = Math_fround(Math_fround(-$136) - $175);
                 $39_1 = Math_fround(Math_fround(Math_fround($22_1 * $37_1) + Math_fround(Math_fround($28_1 * $45_1) + Math_fround($24_1 * $25_1))) - $174);
                 $25_1 = Math_fround($44_1 + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($18_1 * $73_1) - Math_fround($21_1 * $101_1)) * $6_1) * $30_1) + Math_fround(Math_fround(Math_fround($83_1 * $6_1) * $32_1) + Math_fround(Math_fround(Math_fround(Math_fround($21_1 * $70_1) - Math_fround($18_1 * $72_1)) * $6_1) * $39_1))));
                 HEAPF32[$58_1 >> 2] = $25_1;
                 $117 = $7_1 + 76 | 0;
                 $37_1 = HEAPF32[$117 >> 2];
                 $35_1 = Math_fround($37_1 + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($69_1 * $101_1) - Math_fround($18_1 * $31_1)) * $6_1) * $30_1) + Math_fround(Math_fround(Math_fround(Math_fround($38_1 - $35_1) * $6_1) * $32_1) + Math_fround(Math_fround(Math_fround(Math_fround($18_1 * $23_1) - Math_fround($69_1 * $70_1)) * $6_1) * $39_1))));
                 HEAPF32[$117 >> 2] = $35_1;
                 $118 = $7_1 + 72 | 0;
                 $38_1 = HEAPF32[$118 >> 2];
                 $6_1 = Math_fround($38_1 + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($21_1 * $31_1) - Math_fround($73_1 * $69_1)) * $6_1) * $30_1) + Math_fround(Math_fround(Math_fround($40_1 * $6_1) * $32_1) + Math_fround(Math_fround(Math_fround(Math_fround($69_1 * $72_1) - Math_fround($23_1 * $21_1)) * $6_1) * $39_1))));
                 HEAPF32[$118 >> 2] = $6_1;
                 if ($6_1 < Math_fround(0.0)) {
                  HEAP32[$118 >> 2] = 0;
                  $6_1 = Math_fround(0.0);
                 }
                 $18_1 = Math_fround($165 * $6_1);
                 $21_1 = Math_fround(-$18_1);
                 if (!($18_1 >= Math_fround(0.0))) {
                  break block41
                 }
                 $23_1 = $21_1 > $25_1 ? $21_1 : $25_1;
                 $23_1 = $18_1 < $23_1 ? $18_1 : $23_1;
                 HEAPF32[$58_1 >> 2] = $23_1;
                 $21_1 = $21_1 > $35_1 ? $21_1 : $35_1;
                 $18_1 = $18_1 < $21_1 ? $18_1 : $21_1;
                 HEAPF32[$117 >> 2] = $18_1;
                 $18_1 = Math_fround($18_1 - $37_1);
                 $37_1 = $19_1;
                 $19_1 = Math_fround($23_1 - $44_1);
                 $6_1 = Math_fround($6_1 - $38_1);
                 $22_1 = Math_fround(Math_fround(Math_fround($22_1 * $18_1) + Math_fround($37_1 * $19_1)) + Math_fround($6_1 * HEAPF32[$62_1 >> 2]));
                 $24_1 = Math_fround(Math_fround(Math_fround($24_1 * $18_1) + Math_fround($17_1 * $19_1)) + Math_fround($6_1 * HEAPF32[$55_1 >> 2]));
                 $28_1 = Math_fround(Math_fround(Math_fround($28_1 * $18_1) + Math_fround($34_1 * $19_1)) + Math_fround($6_1 * HEAPF32[$42_1 >> 2]));
                 $6_1 = HEAPF32[$11_1 + 40 >> 2];
                 if ($6_1 > Math_fround(0.0)) {
                  HEAPF32[$11_1 + 120 >> 2] = Math_fround($6_1 * $22_1) + HEAPF32[$11_1 + 120 >> 2];
                  HEAPF32[$11_1 + 116 >> 2] = Math_fround($24_1 * $6_1) + HEAPF32[$11_1 + 116 >> 2];
                  HEAPF32[$11_1 + 112 >> 2] = Math_fround($28_1 * $6_1) + HEAPF32[$11_1 + 112 >> 2];
                  $6_1 = Math_fround(0.0);
                  $19_1 = Math_fround(1.0);
                  $17_1 = Math_fround(0.0);
                  $34_1 = Math_fround(0.0);
                  $18_1 = HEAPF32[$11_1 + 136 >> 2];
                  $21_1 = HEAPF32[$11_1 + 124 >> 2];
                  $31_1 = Math_fround(Math_fround($12_1 * $22_1) - Math_fround($16_1 * $24_1));
                  $25_1 = Math_fround(Math_fround($16_1 * $28_1) - Math_fround($9_1 * $22_1));
                  $12_1 = Math_fround(Math_fround($9_1 * $24_1) - Math_fround($12_1 * $28_1));
                  $16_1 = Math_fround(Math_fround(Math_fround(Math_fround($31_1 * HEAPF32[$29_1 + 24 >> 2]) + Math_fround($25_1 * HEAPF32[$29_1 + 28 >> 2])) + Math_fround($12_1 * HEAPF32[$29_1 + 32 >> 2])) * Math_fround(.5));
                  $23_1 = Math_fround(Math_fround(Math_fround(Math_fround($31_1 * HEAPF32[$29_1 >> 2]) + Math_fround($25_1 * HEAPF32[$29_1 + 4 >> 2])) + Math_fround($12_1 * HEAPF32[$29_1 + 8 >> 2])) * Math_fround(.5));
                  $9_1 = HEAPF32[$11_1 + 132 >> 2];
                  $31_1 = Math_fround(Math_fround(Math_fround(Math_fround($31_1 * HEAPF32[$29_1 + 12 >> 2]) + Math_fround($25_1 * HEAPF32[$29_1 + 16 >> 2])) + Math_fround($12_1 * HEAPF32[$29_1 + 20 >> 2])) * Math_fround(.5));
                  $12_1 = HEAPF32[$11_1 + 128 >> 2];
                  $25_1 = Math_fround($18_1 + Math_fround(Math_fround($21_1 * $16_1) + Math_fround(Math_fround(Math_fround($23_1 * $9_1) + Math_fround($18_1 * Math_fround(0.0))) - Math_fround($31_1 * $12_1))));
                  $35_1 = Math_fround($21_1 + Math_fround(Math_fround(Math_fround(Math_fround($21_1 * Math_fround(0.0)) - Math_fround($23_1 * $12_1)) - Math_fround($31_1 * $9_1)) - Math_fround($16_1 * $18_1)));
                  $30_1 = Math_fround($12_1 + Math_fround(Math_fround(Math_fround(Math_fround($23_1 * $21_1) + Math_fround($12_1 * Math_fround(0.0))) + Math_fround($31_1 * $18_1)) - Math_fround($16_1 * $9_1)));
                  $12_1 = Math_fround($9_1 + Math_fround(Math_fround($16_1 * $12_1) + Math_fround(Math_fround($31_1 * $21_1) + Math_fround(Math_fround($9_1 * Math_fround(0.0)) - Math_fround($23_1 * $18_1)))));
                  $9_1 = Math_fround(Math_sqrt(Math_fround(Math_fround($25_1 * $25_1) + Math_fround(Math_fround(Math_fround($35_1 * $35_1) + Math_fround($30_1 * $30_1)) + Math_fround($12_1 * $12_1)))));
                  if (!($9_1 < Math_fround(9.999999960041972e-13))) {
                   $9_1 = Math_fround(Math_fround(1.0) / $9_1);
                   $6_1 = Math_fround($25_1 * $9_1);
                   $17_1 = Math_fround($12_1 * $9_1);
                   $34_1 = Math_fround($30_1 * $9_1);
                   $19_1 = Math_fround($35_1 * $9_1);
                  }
                  HEAPF32[$11_1 + 136 >> 2] = $6_1;
                  HEAPF32[$11_1 + 132 >> 2] = $17_1;
                  HEAPF32[$11_1 + 128 >> 2] = $34_1;
                  HEAPF32[$11_1 + 124 >> 2] = $19_1;
                 }
                 $6_1 = HEAPF32[$33_1 + 40 >> 2];
                 if (!($6_1 > Math_fround(0.0))) {
                  break block34
                 }
                 HEAPF32[$33_1 + 120 >> 2] = HEAPF32[$33_1 + 120 >> 2] - Math_fround($22_1 * $6_1);
                 HEAPF32[$33_1 + 116 >> 2] = HEAPF32[$33_1 + 116 >> 2] - Math_fround($24_1 * $6_1);
                 HEAPF32[$33_1 + 112 >> 2] = HEAPF32[$33_1 + 112 >> 2] - Math_fround($28_1 * $6_1);
                 $6_1 = Math_fround(0.0);
                 $19_1 = Math_fround(1.0);
                 $17_1 = Math_fround(0.0);
                 $34_1 = Math_fround(0.0);
                 $9_1 = HEAPF32[$33_1 + 136 >> 2];
                 $12_1 = HEAPF32[$33_1 + 124 >> 2];
                 $18_1 = Math_fround(Math_fround($14_1 * $22_1) - Math_fround($15_1 * $24_1));
                 $22_1 = Math_fround(Math_fround($15_1 * $28_1) - Math_fround($13_1 * $22_1));
                 $14_1 = Math_fround(Math_fround($13_1 * $24_1) - Math_fround($14_1 * $28_1));
                 $16_1 = Math_fround(Math_fround(Math_fround(Math_fround($18_1 * HEAPF32[$27_1 + 24 >> 2]) + Math_fround($22_1 * HEAPF32[$27_1 + 28 >> 2])) + Math_fround($14_1 * HEAPF32[$27_1 + 32 >> 2])) * Math_fround(-.5));
                 $15_1 = Math_fround(Math_fround(Math_fround(Math_fround($18_1 * HEAPF32[$27_1 >> 2]) + Math_fround($22_1 * HEAPF32[$27_1 + 4 >> 2])) + Math_fround($14_1 * HEAPF32[$27_1 + 8 >> 2])) * Math_fround(-.5));
                 $13_1 = HEAPF32[$33_1 + 132 >> 2];
                 $22_1 = Math_fround(Math_fround(Math_fround(Math_fround($18_1 * HEAPF32[$27_1 + 12 >> 2]) + Math_fround($22_1 * HEAPF32[$27_1 + 16 >> 2])) + Math_fround($14_1 * HEAPF32[$27_1 + 20 >> 2])) * Math_fround(-.5));
                 $14_1 = HEAPF32[$33_1 + 128 >> 2];
                 $24_1 = Math_fround($9_1 + Math_fround(Math_fround($12_1 * $16_1) + Math_fround(Math_fround(Math_fround($15_1 * $13_1) + Math_fround($9_1 * Math_fround(0.0))) - Math_fround($22_1 * $14_1))));
                 $28_1 = Math_fround($12_1 + Math_fround(Math_fround(Math_fround(Math_fround($12_1 * Math_fround(0.0)) - Math_fround($15_1 * $14_1)) - Math_fround($22_1 * $13_1)) - Math_fround($16_1 * $9_1)));
                 $18_1 = Math_fround($14_1 + Math_fround(Math_fround(Math_fround(Math_fround($15_1 * $12_1) + Math_fround($14_1 * Math_fround(0.0))) + Math_fround($22_1 * $9_1)) - Math_fround($16_1 * $13_1)));
                 $13_1 = Math_fround($13_1 + Math_fround(Math_fround($16_1 * $14_1) + Math_fround(Math_fround($22_1 * $12_1) + Math_fround(Math_fround($13_1 * Math_fround(0.0)) - Math_fround($15_1 * $9_1)))));
                 $9_1 = Math_fround(Math_sqrt(Math_fround(Math_fround($24_1 * $24_1) + Math_fround(Math_fround(Math_fround($28_1 * $28_1) + Math_fround($18_1 * $18_1)) + Math_fround($13_1 * $13_1)))));
                 if (!($9_1 < Math_fround(9.999999960041972e-13))) {
                  $9_1 = Math_fround(Math_fround(1.0) / $9_1);
                  $6_1 = Math_fround($24_1 * $9_1);
                  $17_1 = Math_fround($13_1 * $9_1);
                  $34_1 = Math_fround($18_1 * $9_1);
                  $19_1 = Math_fround($28_1 * $9_1);
                 }
                 HEAPF32[$33_1 + 136 >> 2] = $6_1;
                 HEAPF32[$33_1 + 132 >> 2] = $17_1;
                 HEAPF32[$33_1 + 128 >> 2] = $34_1;
                 HEAPF32[$33_1 + 124 >> 2] = $19_1;
                }
                $7_1 = $7_1 + 84 | 0;
                if (($153 | 0) == ($7_1 | 0)) {
                 break block33
                }
                $10_1 = $10_1 + 12 | 0;
                if (($172 | 0) != ($10_1 | 0)) {
                 continue
                }
                break;
               };
              }
              if ($41_1) {
               $21($8_1, Math_imul($41_1, 12))
              }
              if ($54_1) {
               $10_1 = 0;
               $29_1 = HEAP32[$20_1 + 12 >> 2];
               $27_1 = HEAP32[$20_1 + 8 >> 2];
               $8_1 = $102_1;
               while (1) {
                block42 : {
                 $41_1 = HEAP32[$8_1 + 8 >> 2];
                 if (!$41_1) {
                  break block42
                 }
                 block46 : {
                  block45 : {
                   block44 : {
                    block43 : {
                     if ($10_1 >>> 0 < $54_1 >>> 0) {
                      $33_1 = Math_imul($10_1, 12) + $82_1 | 0;
                      $7_1 = 0;
                      while (1) {
                       $11_1 = HEAP32[$8_1 + 8 >> 2];
                       if ($11_1 >>> 0 <= $7_1 >>> 0) {
                        break block43
                       }
                       $11_1 = HEAP32[$8_1 + 4 >> 2] + ($7_1 << 4) | 0;
                       $42_1 = HEAP32[$11_1 >> 2];
                       $55_1 = HEAP32[$11_1 + 4 >> 2];
                       $62_1 = HEAP32[$11_1 + 8 >> 2];
                       $58_1 = HEAP32[$11_1 + 12 >> 2];
                       $11_1 = HEAP32[$8_1 + 36 >> 2];
                       HEAP32[$20_1 + 92 >> 2] = $58_1 + $11_1;
                       HEAP32[$20_1 + 88 >> 2] = $11_1 + $62_1;
                       HEAP32[$20_1 + 84 >> 2] = $11_1 + $55_1;
                       HEAP32[$20_1 + 80 >> 2] = $11_1 + $42_1;
                       $11_1 = HEAP32[$33_1 + 8 >> 2];
                       if ($11_1 >>> 0 <= $7_1 >>> 0) {
                        break block44
                       }
                       $11_1 = HEAP32[$8_1 + 20 >> 2];
                       if ($11_1 >>> 0 <= $7_1 >>> 0) {
                        break block45
                       }
                       $11_1 = HEAP32[$8_1 + 32 >> 2];
                       if ($11_1 >>> 0 <= $7_1 >>> 0) {
                        break block46
                       }
                       $11_1 = HEAP32[$33_1 + 4 >> 2] + ($7_1 << 3) | 0;
                       $64($59_1, $46_1, $27_1, $29_1, $20_1 + 80 | 0, HEAP32[$8_1 + 16 >> 2] + Math_imul($7_1, 36) | 0, HEAPF32[$8_1 + 44 >> 2], HEAPF32[$8_1 + 48 >> 2], HEAPF32[HEAP32[$8_1 + 28 >> 2] + ($7_1 << 2) >> 2], $163, $11_1, $11_1 + 4 | 0);
                       $7_1 = $7_1 + 1 | 0;
                       if (($41_1 | 0) != ($7_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      break block42;
                     }
                     $8($10_1, $54_1, 1054548);
                     wasm2js_trap();
                    }
                    $8($7_1, $11_1, 1054532);
                    wasm2js_trap();
                   }
                   $8($7_1, $11_1, 1054564);
                   wasm2js_trap();
                  }
                  $8($7_1, $11_1, 1054580);
                  wasm2js_trap();
                 }
                 $8($7_1, $11_1, 1054596);
                 wasm2js_trap();
                }
                $10_1 = $10_1 + 1 | 0;
                $8_1 = $8_1 + 56 | 0;
                if (($157 | 0) != ($8_1 | 0)) {
                 continue
                }
                break;
               };
              }
              if (!$87_1) {
               break block47
              }
              $7_1 = HEAP32[$20_1 + 40 >> 2];
              if (!$7_1) {
               break block47
              }
              $21(HEAP32[$20_1 + 44 >> 2], Math_imul($7_1, 12));
              break block47;
             }
             HEAPF32[$20_1 + 76 >> 2] = $21_1;
             HEAPF32[$20_1 + 64 >> 2] = $18_1;
             HEAP32[$20_1 + 88 >> 2] = $20_1 - -64;
             HEAP32[$20_1 + 92 >> 2] = 2;
             HEAP32[$20_1 + 80 >> 2] = $20_1 + 76;
             HEAP32[$20_1 + 84 >> 2] = 2;
             $36(1048783, $20_1 + 80 | 0, 1054184);
             wasm2js_trap();
            }
            $8($27_1, $36_1, 1054292);
            wasm2js_trap();
           }
           $8($29_1, $36_1, 1054276);
           wasm2js_trap();
          }
          if ($61_1) {
           $7_1 = $26_1;
           while (1) {
            $8_1 = HEAP32[$7_1 >> 2];
            if ($8_1) {
             $21(HEAP32[$7_1 + 4 >> 2], $8_1 << 2)
            }
            $7_1 = $7_1 + 12 | 0;
            $61_1 = $61_1 - 1 | 0;
            if ($61_1) {
             continue
            }
            break;
           };
          }
          $7_1 = HEAP32[$20_1 + 28 >> 2];
          if ($7_1) {
           $21($26_1, Math_imul($7_1, 12))
          }
          if ($60_1) {
           $7_1 = $48_1;
           while (1) {
            $8_1 = HEAP32[$7_1 >> 2];
            if ($8_1) {
             $21(HEAP32[$7_1 + 4 >> 2], $8_1 << 2)
            }
            $7_1 = $7_1 + 12 | 0;
            $60_1 = $60_1 - 1 | 0;
            if ($60_1) {
             continue
            }
            break;
           };
          }
          $7_1 = HEAP32[$20_1 + 16 >> 2];
          if ($7_1) {
           $21($48_1, Math_imul($7_1, 12))
          }
          $104 = $104 + 1 | 0;
          if (($144 | 0) != ($104 | 0)) {
           continue
          }
          break;
         };
         break block48;
        }
        $1(4);
        wasm2js_trap();
       }
       $1(4);
       wasm2js_trap();
      }
      $1(4);
      wasm2js_trap();
     }
     $1(4);
     wasm2js_trap();
    }
    $1(4);
    wasm2js_trap();
   }
   if ($46_1) {
    $11_1 = 0;
    $8_1 = HEAP32[$20_1 + 8 >> 2];
    $10_1 = HEAP32[$20_1 + 12 >> 2];
    $7_1 = $59_1;
    while (1) {
     if (HEAPF32[$7_1 + 24 >> 2] > Math_fround(0.0)) {
      if ($11_1 >>> 0 >= $10_1 >>> 0) {
       $8($11_1, $10_1, 1054500);
       wasm2js_trap();
      }
      $6_1 = Math_fround(HEAPF32[$8_1 >> 2] - HEAPF32[$7_1 >> 2]);
      $9_1 = Math_fround(HEAPF32[$8_1 + 4 >> 2] - HEAPF32[$7_1 + 4 >> 2]);
      $13_1 = Math_fround(HEAPF32[$8_1 + 8 >> 2] - HEAPF32[$7_1 + 8 >> 2]);
      block49 : {
       if (!(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround($9_1 * $9_1)) + Math_fround($13_1 * $13_1)) < $135)) {
        HEAPF32[$7_1 + 20 >> 2] = $74_1 * $13_1;
        HEAPF32[$7_1 + 16 >> 2] = $74_1 * $9_1;
        HEAPF32[$7_1 + 12 >> 2] = $74_1 * $6_1;
        break block49;
       }
       $26_1 = HEAP32[$7_1 + 4 >> 2];
       $48_1 = HEAP32[$7_1 >> 2];
       HEAP32[$8_1 + 8 >> 2] = HEAP32[$7_1 + 8 >> 2];
       HEAP32[$8_1 >> 2] = $48_1;
       HEAP32[$8_1 + 4 >> 2] = $26_1;
      }
      $26_1 = HEAP32[$8_1 + 4 >> 2];
      $48_1 = HEAP32[$8_1 >> 2];
      HEAP32[$7_1 + 8 >> 2] = HEAP32[$8_1 + 8 >> 2];
      HEAP32[$7_1 >> 2] = $48_1;
      HEAP32[$7_1 + 4 >> 2] = $26_1;
     }
     $7_1 = $7_1 + 36 | 0;
     $8_1 = $8_1 + 12 | 0;
     $11_1 = $11_1 + 1 | 0;
     if (($46_1 | 0) != ($11_1 | 0)) {
      continue
     }
     break;
    };
   }
   if ($36_1) {
    $8_1 = 0;
    while (1) {
     $7_1 = $8_1 + $50_1 | 0;
     if (HEAPF32[$7_1 + 40 >> 2] > Math_fround(0.0)) {
      $10_1 = $7_1 + 112 | 0;
      $26_1 = $7_1 + 16 | 0;
      $6_1 = Math_fround(HEAPF32[$10_1 >> 2] - HEAPF32[$26_1 >> 2]);
      $9_1 = Math_fround(HEAPF32[$7_1 + 116 >> 2] - HEAPF32[$7_1 + 20 >> 2]);
      $13_1 = Math_fround(HEAPF32[$7_1 + 120 >> 2] - HEAPF32[$7_1 + 24 >> 2]);
      block50 : {
       if (!(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround($9_1 * $9_1)) + Math_fround($13_1 * $13_1)) < $135)) {
        HEAPF32[$7_1 + 36 >> 2] = $74_1 * $13_1;
        HEAPF32[$7_1 + 32 >> 2] = $74_1 * $9_1;
        HEAPF32[$7_1 + 28 >> 2] = $74_1 * $6_1;
        $6_1 = HEAPF32[$7_1 + 44 >> 2];
        $9_1 = HEAPF32[$7_1 + 136 >> 2];
        $13_1 = HEAPF32[$7_1 + 124 >> 2];
        $12_1 = HEAPF32[$7_1 + 56 >> 2];
        $14_1 = HEAPF32[$7_1 + 52 >> 2];
        $16_1 = HEAPF32[$7_1 + 128 >> 2];
        $15_1 = HEAPF32[$7_1 + 48 >> 2];
        $19_1 = HEAPF32[$7_1 + 132 >> 2];
        $17_1 = Math_fround(Math_fround($6_1 * $9_1) + Math_fround(Math_fround(Math_fround($13_1 * Math_fround(-$12_1)) - Math_fround($14_1 * $16_1)) + Math_fround($15_1 * $19_1)));
        $22_1 = Math_fround($17_1 + $17_1);
        $17_1 = Math_fround(Math_fround(Math_fround(Math_fround($6_1 * $13_1) + Math_fround($15_1 * $16_1)) + Math_fround($14_1 * $19_1)) + Math_fround($12_1 * $9_1)) < Math_fround(0.0) ? Math_fround(-1.0) : Math_fround(1.0);
        HEAPF32[$7_1 + 68 >> 2] = Math_fround($22_1 * $17_1) / $47_1;
        $34_1 = Math_fround(Math_fround(Math_fround($6_1 * $19_1) + Math_fround(Math_fround($12_1 * $16_1) - Math_fround($14_1 * $13_1))) - Math_fround($15_1 * $9_1));
        HEAPF32[$7_1 - -64 >> 2] = Math_fround(Math_fround($34_1 + $34_1) * $17_1) / $47_1;
        $6_1 = Math_fround(Math_fround(Math_fround(Math_fround($6_1 * $16_1) - Math_fround($15_1 * $13_1)) - Math_fround($12_1 * $19_1)) + Math_fround($14_1 * $9_1));
        HEAPF32[$7_1 + 60 >> 2] = Math_fround(Math_fround($6_1 + $6_1) * $17_1) / $47_1;
        break block50;
       }
       HEAP32[$10_1 + 8 >> 2] = HEAP32[$26_1 + 8 >> 2];
       $11_1 = HEAP32[$26_1 + 4 >> 2];
       HEAP32[$10_1 >> 2] = HEAP32[$26_1 >> 2];
       HEAP32[$10_1 + 4 >> 2] = $11_1;
       $48_1 = $7_1 + 44 | 0;
       $33_1 = HEAP32[$48_1 + 4 >> 2];
       $11_1 = $7_1 + 124 | 0;
       HEAP32[$11_1 >> 2] = HEAP32[$48_1 >> 2];
       HEAP32[$11_1 + 4 >> 2] = $33_1;
       $48_1 = $7_1 + 52 | 0;
       $33_1 = HEAP32[$48_1 + 4 >> 2];
       $11_1 = $7_1 + 132 | 0;
       HEAP32[$11_1 >> 2] = HEAP32[$48_1 >> 2];
       HEAP32[$11_1 + 4 >> 2] = $33_1;
      }
      HEAP32[$26_1 + 8 >> 2] = HEAP32[$10_1 + 8 >> 2];
      $11_1 = HEAP32[$10_1 + 4 >> 2];
      HEAP32[$26_1 >> 2] = HEAP32[$10_1 >> 2];
      HEAP32[$26_1 + 4 >> 2] = $11_1;
      $26_1 = $7_1 + 124 | 0;
      $11_1 = HEAP32[$26_1 + 4 >> 2];
      $10_1 = $7_1 + 44 | 0;
      HEAP32[$10_1 >> 2] = HEAP32[$26_1 >> 2];
      HEAP32[$10_1 + 4 >> 2] = $11_1;
      $10_1 = $7_1 + 52 | 0;
      $7_1 = $7_1 + 132 | 0;
      $26_1 = HEAP32[$7_1 + 4 >> 2];
      HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
      HEAP32[$10_1 + 4 >> 2] = $26_1;
     }
     $8_1 = $8_1 + 144 | 0;
     if (($103_1 | 0) != ($8_1 | 0)) {
      continue
     }
     break;
    };
   }
   if ($130) {
    FUNCTION_TABLE[HEAP32[$164 + 16 >> 2]]($130, $89_1, $47_1)
   }
   if ($36_1) {
    $21($52_1, $86_1)
   }
   if ($46_1) {
    $21($53_1, $169);
    $21($43_1, $75_1);
   }
   if ($54_1) {
    $7_1 = $82_1;
    $8_1 = $54_1;
    while (1) {
     $10_1 = HEAP32[$7_1 >> 2];
     if ($10_1) {
      $21(HEAP32[$7_1 + 4 >> 2], $10_1 << 3)
     }
     $7_1 = $7_1 + 12 | 0;
     $8_1 = $8_1 - 1 | 0;
     if ($8_1) {
      continue
     }
     break;
    };
    $21($82_1, $119);
   }
   $7_1 = HEAP32[$20_1 + 4 >> 2];
   if ($7_1) {
    $21(HEAP32[$20_1 + 8 >> 2], Math_imul($7_1, 12))
   }
   $89_1 = $170;
   if (($89_1 | 0) != ($124 | 0)) {
    continue
   }
   break;
  };
  global$0 = $20_1 + 96 | 0;
 }
 
 function $35($0_1, $1_1) {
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
    return $59($1_1, $2_1, ($3_1 | 0) != 0) | 0;
   }
   return $60($1_1, $2_1, ($3_1 | 0) != 0) | 0;
  }
  return $61($1_1, $2_1, ($3_1 | 0) != 0, HEAPU16[$1_1 + 14 >> 1]) | 0;
 }
 
 function $36($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 16 >> 2] = $1_1;
  HEAP32[$3_1 + 12 >> 2] = $0_1;
  HEAP16[$3_1 + 28 >> 1] = 1;
  HEAP32[$3_1 + 24 >> 2] = $2_1;
  HEAP32[$3_1 + 20 >> 2] = $3_1 + 12;
  $41($3_1 + 20 | 0);
  wasm2js_trap();
 }
 
 function $37() {
  $36(1051028, 35, 1051048);
  wasm2js_trap();
 }
 
 function $38($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 48 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 4 >> 2] = 1051080;
  HEAP32[$2_1 >> 2] = $0_1;
  HEAP32[$2_1 + 12 >> 2] = 1051080;
  HEAP32[$2_1 + 8 >> 2] = $1_1;
  HEAP32[$2_1 + 20 >> 2] = 2;
  HEAP32[$2_1 + 16 >> 2] = 1051388;
  HEAP32[$2_1 + 40 >> 2] = $2_1 + 8;
  HEAP32[$2_1 + 44 >> 2] = 3;
  HEAP32[$2_1 + 32 >> 2] = $2_1;
  HEAP32[$2_1 + 36 >> 2] = 3;
  HEAP32[$2_1 + 24 >> 2] = $2_1 + 16;
  HEAP32[$2_1 + 28 >> 2] = 4;
  $36(1048832, $2_1 + 24 | 0, 1051164);
  wasm2js_trap();
 }
 
 function $39($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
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
 
 function $41($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $3_1 = HEAP32[$0_1 >> 2];
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  HEAP32[$1_1 + 4 >> 2] = $3_1;
  HEAP32[$1_1 + 8 >> 2] = $2_1;
  $77($1_1 + 4 | 0);
  wasm2js_trap();
 }
 
 function $42($0_1, $1_1, $2_1, $3_1) {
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
 
 function $43($0_1, $1_1, $2_1, $3_1, $4_1) {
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
      if ($44($10_1, $12_1, $11_1, $1_1, $2_1)) {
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
     if ($44($0_1, $9_1, $11_1, $1_1, $2_1)) {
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
   if ($44($6_1, $0_1, $11_1, $1_1, $2_1)) {
    break block6
   }
   $8_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($6_1, $3_1, $4_1) | 0;
  }
  return $8_1;
 }
 
 function $44($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $45($0_1, $1_1) {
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
    $7_1 = HEAPU8[$7_1 + 1051390 | 0] | HEAPU8[$7_1 + 1051391 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1051390 | 0] | HEAPU8[$4_1 + 1051391 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1051390 | 0] | HEAPU8[$2_1 + 1051391 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1051391 | 0];
  }
  $0_1 = $43($1_1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $46($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $38($2_1 + 8 | 0, $2_1 + 12 | 0);
  wasm2js_trap();
 }
 
 function $47($0_1, $1_1) {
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
       $5_1 = HEAPU8[$5_1 + 1051390 | 0] | HEAPU8[$5_1 + 1051391 | 0] << 8;
       HEAP8[$7_1 | 0] = $5_1;
       HEAP8[$7_1 + 1 | 0] = $5_1 >>> 8;
       $7_1 = $9_1 - 2 | 0;
       $5_1 = ($11_1 - Math_imul($12_1, 100) & 65535) << 1;
       $5_1 = HEAPU8[$5_1 + 1051390 | 0] | HEAPU8[$5_1 + 1051391 | 0] << 8;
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
      $2_1 = HEAPU8[$2_1 + 1051390 | 0] | HEAPU8[$2_1 + 1051391 | 0] << 8;
      HEAP8[$4_1 | 0] = $2_1;
      HEAP8[$4_1 + 1 | 0] = $2_1 >>> 8;
      $2_1 = 0;
     }
     if (!(!($2_1 | $3_1) & ($13_1 | $8_1) != 0)) {
      $0_1 = $0_1 - 1 | 0;
      HEAP8[$0_1 + ($6_1 + 12 | 0) | 0] = HEAPU8[($3_1 << 1) + 1051391 | 0];
     }
     $0_1 = $43($1_1, 1, 0, ($6_1 + 12 | 0) + $0_1 | 0, 20 - $0_1 | 0);
     break block1;
    }
    $3_1 = HEAP32[$4_1 >> 2];
    $2_1 = HEAP32[$4_1 + 4 >> 2];
    $0_1 = 17;
    while (1) {
     HEAP8[($0_1 + $6_1 | 0) + 10 | 0] = HEAPU8[($3_1 & 15) + 1051064 | 0];
     $0_1 = $0_1 - 1 | 0;
     $4_1 = $2_1;
     $2_1 = $2_1 >>> 4 | 0;
     $3_1 = ($4_1 & 15) << 28 | $3_1 >>> 4;
     if ($2_1 | $3_1) {
      continue
     }
     break;
    };
    $0_1 = $43($1_1, 1053940, 2, ($0_1 + $6_1 | 0) + 11 | 0, 17 - $0_1 | 0);
    break block1;
   }
   $3_1 = HEAP32[$4_1 >> 2];
   $2_1 = HEAP32[$4_1 + 4 >> 2];
   $0_1 = 17;
   while (1) {
    HEAP8[($0_1 + $6_1 | 0) + 10 | 0] = HEAPU8[($3_1 & 15) + 1053942 | 0];
    $0_1 = $0_1 - 1 | 0;
    $4_1 = $2_1;
    $2_1 = $2_1 >>> 4 | 0;
    $3_1 = ($4_1 & 15) << 28 | $3_1 >>> 4;
    if ($2_1 | $3_1) {
     continue
    }
    break;
   };
   $0_1 = $43($1_1, 1053940, 2, ($0_1 + $6_1 | 0) + 11 | 0, 17 - $0_1 | 0);
  }
  global$0 = $6_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $48($0_1, $1_1, $2_1) {
  $36($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $49($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $9_1 = global$0 - 160 | 0;
  global$0 = $9_1;
  $103($9_1, 0, 160);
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
      $8($1_1, 40, 1051236);
      wasm2js_trap();
     }
     $8($1_1, 40, 1051236);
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
     $8($3_1, 40, 1051236);
     wasm2js_trap();
    }
    $8($3_1, 40, 1051236);
    wasm2js_trap();
   }
   $102($0_1, $9_1, 160);
   HEAP32[$0_1 + 160 >> 2] = $13_1;
   global$0 = $9_1 + 160 | 0;
   return;
  }
  $26(0, $5_1, 40, 1051236);
  wasm2js_trap();
 }
 
 function $50($0_1, $1_1) {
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
        $103($0_1, 0, $1_1);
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
       $8($1_1, 40, 1051236);
       wasm2js_trap();
      }
      $8($3_1, 40, 1051236);
      wasm2js_trap();
     }
     $8($6_1, 40, 1051236);
     wasm2js_trap();
    }
    $48(1051252, 29, 1051236);
    wasm2js_trap();
   }
   $8($2_1, 40, 1051236);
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
 
 function $51() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 + 4 >> 2] = 28;
  HEAP32[$0_1 >> 2] = 1055172;
  HEAP32[$0_1 + 8 >> 2] = $0_1;
  HEAP32[$0_1 + 12 >> 2] = 4;
  $36(1048885, $0_1 + 8 | 0, 1055200);
  wasm2js_trap();
 }
 
 function $52($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
        HEAP32[$5_1 + 4 >> 2] = 1051105;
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
       HEAP32[$5_1 + 28 >> 2] = 1051590;
       HEAP16[$5_1 + 24 >> 1] = 2;
       break block4;
      }
      HEAP16[$5_1 + 24 >> 1] = 2;
      HEAP32[$5_1 + 20 >> 2] = 1;
      HEAP32[$5_1 + 16 >> 2] = 1051590;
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
   $48(1051616, 33, 1051652);
   wasm2js_trap();
  }
  $48(1051668, 31, 1051700);
  wasm2js_trap();
 }
 
 function $53($0_1, $1_1) {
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
      $9_1 = HEAP32[($2_1 << 2) + 1053696 >> 2] >>> $2_1 | 0;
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
     $1_1 = HEAP32[($1_1 << 2) + 1053696 >> 2];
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
      $49($0_1, 1053736, 2)
     }
     if ($1_1 & 32) {
      $49($0_1, 1053744, 3)
     }
     if ($1_1 & 64) {
      $49($0_1, 1053756, 5)
     }
     if ($1_1 & 128) {
      $49($0_1, 1053776, 10)
     }
     if ($1_1 & 256) {
      $49($0_1, 1053816, 19)
     }
     $50($0_1, $1_1);
     return;
    }
    break block3;
   }
   $26(0, $7_1, 40, 1051236);
   wasm2js_trap();
  }
  $8(40, 40, 1051236);
  wasm2js_trap();
 }
 
 function $54($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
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
          $103($1_1 + $7_1 | 0, 48, $5_1);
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
         $103($1_1 + 1 | 0, 48, $7_1);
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
       $26(0, $3_1, $2_1, 1053892);
       wasm2js_trap();
      }
      if ($2_1 >>> 0 >= $3_1 >>> 0) {
       break block7
      }
      $26(0, $3_1, $2_1, 1053924);
      wasm2js_trap();
     }
     HEAP32[$0_1 >> 2] = 0;
     return;
    }
    $26(0, $3_1, $2_1, 1053908);
    wasm2js_trap();
   }
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP32[$0_1 + 4 >> 2] = $3_1;
   HEAP32[$0_1 >> 2] = $1_1;
   return;
  }
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $55($0_1, $1_1, $2_1) {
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
            $1_1 = HEAP32[$3_1 + 1051752 >> 2];
            $3_1 = HEAP32[$3_1 + 1051756 >> 2];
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
            $101($15_1, $1_1, $19_1, $4_1, $3_1);
            $101($16_1 + 16 | 0, $1_1, $19_1, $12_1, $7_1);
            $101($16_1, $1_1, $19_1, $17_1, $8_1);
            $4_1 = 0 - ($10_1 + HEAPU16[$14_1 + 1051760 >> 1] | 0) | 0;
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
            $6_1 = HEAPU16[$14_1 + 1051762 >> 1];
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
           $48(1053048, 28, 1053140);
           wasm2js_trap();
          }
          $48(1053156, 29, 1053188);
          wasm2js_trap();
         }
         $48(1053204, 28, 1053232);
         wasm2js_trap();
        }
        $48(1053416, 54, 1053472);
        wasm2js_trap();
       }
       $48(1053344, 55, 1053400);
       wasm2js_trap();
      }
      $48(1053248, 45, 1053296);
      wasm2js_trap();
     }
     $1_1 = $10_1 >>> 0 < 1e5;
     $22_1 = $1_1 ? 4 : 5;
     $13_1 = $1_1 ? 1e4 : 1e5;
     break block8;
    }
    $8($1_1, 81, 1053092);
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
            $19(1053312);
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
         $8(17, 17, 1053328);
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
  $46($16_1 + 72 | 0, $16_1 + 56 | 0);
  wasm2js_trap();
 }
 
 function $56($0_1, $1_1, $2_1) {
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
                $103($6_1 + 16 | 0, 0, 152);
                HEAP32[$6_1 + 176 >> 2] = $14_1;
                HEAP32[$6_1 + 180 >> 2] = $7_1;
                HEAP32[$6_1 + 336 >> 2] = $7_1 ? 2 : 1;
                $103($6_1 + 184 | 0, 0, 152);
                HEAP32[$6_1 + 344 >> 2] = $4_1;
                HEAP32[$6_1 + 348 >> 2] = $12_1;
                HEAP32[$6_1 + 504 >> 2] = $12_1 ? 2 : 1;
                $103($6_1 + 352 | 0, 0, 152);
                $103($6_1 + 512 | 0, 0, 156);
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
                  $50($6_1 + 8 | 0, $1_1);
                  $50($6_1 + 176 | 0, $1_1);
                  $50($6_1 + 344 | 0, $1_1);
                  break block4;
                 }
                 $50($6_1 + 508 | 0, 0 - $1_1 << 16 >> 16);
                }
                block5 : {
                 if (($17_1 | 0) < 0) {
                  $1_1 = 0 - $17_1 & 65535;
                  $53($6_1 + 8 | 0, $1_1);
                  $53($6_1 + 176 | 0, $1_1);
                  $53($6_1 + 344 | 0, $1_1);
                  break block5;
                 }
                 $53($6_1 + 508 | 0, $3_1 & 32767);
                }
                $102($6_1 + 1164 | 0, $6_1 + 8 | 0, 164);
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
                      $26(0, $5_1, 40, 1051236);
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
                      $26(0, $11_1, 40, 1051236);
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
                $102($3_1, $1_1, 164);
                $21_1 = $50($3_1, 1);
                $3_1 = $6_1 + 836 | 0;
                $102($3_1, $1_1, 164);
                $22_1 = $50($3_1, 2);
                $3_1 = $6_1 + 1e3 | 0;
                $102($3_1, $1_1, 164);
                block50 : {
                 block49 : {
                  $23_1 = $50($3_1, 3);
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
                    $102($6_1 + 1164 | 0, $6_1 + 8 | 0, 164);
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
                 $50($6_1 + 8 | 0, 1);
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
                 $103($2_1 + $3_1 | 0, 48, $1_1);
                 break block60;
                }
                HEAP8[$2_1 | 0] = 49;
                if ($4_1) {
                 $103($2_1 + 1 | 0, 48, $4_1)
                }
                if ($4_1 >>> 0 > 15) {
                 break block62
                }
                HEAP8[$5_1 | 0] = 48;
                $17_1 = $17_1 + 1 | 0;
                $11_1 = $4_1 + 2 | 0;
                break block63;
               }
               $48(1053048, 28, 1053568);
               wasm2js_trap();
              }
              $48(1053156, 29, 1053584);
              wasm2js_trap();
             }
             $48(1053204, 28, 1053600);
             wasm2js_trap();
            }
            $48(1053416, 54, 1053680);
            wasm2js_trap();
           }
           $48(1053344, 55, 1053664);
           wasm2js_trap();
          }
          $8(17, 17, 1053616);
          wasm2js_trap();
         }
         $8($11_1, 17, 1053632);
         wasm2js_trap();
        }
        if ($4_1 >>> 0 <= 16) {
         break block63
        }
        $26(0, $11_1, 17, 1053648);
        wasm2js_trap();
       }
       HEAP16[$0_1 + 8 >> 1] = $17_1;
       HEAP32[$0_1 + 4 >> 2] = $11_1;
       HEAP32[$0_1 >> 2] = $2_1;
       global$0 = $6_1 + 1328 | 0;
       return;
      }
      $26(0, $10_1, 40, 1051236);
      wasm2js_trap();
     }
     $8(40, 40, 1051236);
     wasm2js_trap();
    }
    $26(0, $1_1, 40, 1051236);
    wasm2js_trap();
   }
   $48(1051207, 26, 1051236);
   wasm2js_trap();
  }
  $26(0, $3_1, 40, 1051236);
  wasm2js_trap();
 }
 
 function $57($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  $4_1 = HEAPU16[$0_1 + 12 >> 1];
  block : {
   if (!$4_1) {
    $3_1 = $58(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $1_1);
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
      $3_1 = $58(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $6_1);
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
     if ($58($2_1, $7_1, $6_1)) {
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
 
 function $58($0_1, $1_1, $2_1) {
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
           if (FUNCTION_TABLE[$3_1 | 0]($0_1, 1051281, 64) | 0) {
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
        if (!(FUNCTION_TABLE[$3_1 | 0]($0_1, 1051281, $2_1) | 0)) {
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
 
 function $59($0_1, $1_1, $2_1) {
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
        $7_1 = $4_1 ? 1051096 : 1;
        $4_1 = $4_1 ? 1051096 : 1051097;
        $5_1 = $8_1 >>> 31 | 0;
        $55($3_1 + 32 | 0, $3_1 + 96 | 0, $3_1 + 15 | 0);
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
       $7_1 = $2_1 ? ($7_1 ? 1051096 : 1051097) : $7_1 ? 1051096 : 1;
       $2_1 = $2_1 ? 1 : $8_1 >>> 31 | 0;
       HEAP16[$3_1 + 32 >> 1] = 2;
       if (($4_1 | 0) == 2) {
        break block8
       }
       HEAP32[$3_1 + 40 >> 2] = 3;
       HEAP32[$3_1 + 36 >> 2] = 1051101;
       $4_1 = $3_1 + 32 | 0;
       break block9;
      }
      $56($3_1 + 80 | 0, $3_1 + 96 | 0, $3_1 + 15 | 0);
     }
     $7_1 = $2_1 ? $4_1 : $7_1;
     $2_1 = $2_1 ? 1 : $5_1;
     $52($3_1, HEAP32[$3_1 + 80 >> 2], HEAP32[$3_1 + 84 >> 2], HEAPU16[$3_1 + 88 >> 1], 1, $3_1 + 32 | 0);
     $5_1 = HEAP32[$3_1 + 4 >> 2];
     $4_1 = HEAP32[$3_1 >> 2];
     break block9;
    }
    HEAP32[$3_1 + 40 >> 2] = 3;
    HEAP32[$3_1 + 36 >> 2] = 1051098;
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
   HEAP32[$3_1 + 36 >> 2] = 1051105;
   $5_1 = 2;
   $4_1 = $3_1 + 32 | 0;
  }
  HEAP32[$3_1 + 92 >> 2] = $5_1;
  HEAP32[$3_1 + 88 >> 2] = $4_1;
  HEAP32[$3_1 + 84 >> 2] = $2_1;
  HEAP32[$3_1 + 80 >> 2] = $7_1;
  $0_1 = $57($0_1, $3_1 + 80 | 0);
  global$0 = $3_1 + 128 | 0;
  return $0_1;
 }
 
 function $60($0_1, $1_1, $2_1) {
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
           $55($3_1 + 96 | 0, $3_1 + 112 | 0, $3_1 + 7 | 0);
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
          $8_1 = $2_1 ? ($8_1 ? 1051096 : 1051097) : $8_1 ? 1051096 : 1;
          $7_1 = $2_1 ? 1 : $6_1 >>> 31 | 0;
          HEAP16[$3_1 + 24 >> 1] = 2;
          if (($4_1 | 0) == 2) {
           break block8
          }
          HEAP32[$3_1 + 32 >> 2] = 3;
          HEAP32[$3_1 + 28 >> 2] = 1051101;
          break block9;
         }
         $56($3_1 + 144 | 0, $3_1 + 112 | 0, $3_1 + 7 | 0);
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
        $7_1 = $5_1 ? 1051096 : 1;
        $9_1 = $5_1 ? 1051096 : 1051097;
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
        HEAP32[$3_1 + 40 >> 2] = 1051590;
        HEAP16[$3_1 + 36 >> 1] = 2;
        HEAP32[$3_1 + 44 >> 2] = 1;
        HEAP32[$3_1 + 52 >> 2] = $8_1 + 1;
        $5_1 = 5;
        break block12;
       }
       HEAP32[$3_1 + 32 >> 2] = 3;
       HEAP32[$3_1 + 28 >> 2] = 1051098;
       HEAP16[$3_1 + 24 >> 1] = 2;
       $8_1 = 1;
       $7_1 = 0;
       $5_1 = 1;
       break block9;
      }
      HEAP32[$3_1 + 32 >> 2] = 3;
      HEAP32[$3_1 + 28 >> 2] = 1051107;
      break block9;
     }
     $48(1051616, 33, 1051716);
     wasm2js_trap();
    }
    $48(1051668, 31, 1051732);
    wasm2js_trap();
   }
   $8_1 = $2_1 ? $9_1 : $7_1;
   $7_1 = $2_1 ? 1 : $10_1;
   HEAP16[$4_1 + 12 >> 1] = 1;
   HEAP16[$4_1 >> 1] = 2;
   $2_1 = ($6_1 | 0) <= 0;
   HEAP32[$4_1 + 8 >> 2] = $2_1 ? 2 : 1;
   HEAP32[$4_1 + 4 >> 2] = $2_1 ? 1051749 : 1051748;
   $6_1 = $6_1 - 1 | 0;
   $2_1 = $6_1 >> 31;
   HEAP16[$4_1 + 14 >> 1] = ($2_1 ^ $6_1) - $2_1;
  }
  HEAP32[$3_1 + 108 >> 2] = $5_1;
  HEAP32[$3_1 + 100 >> 2] = $7_1;
  HEAP32[$3_1 + 96 >> 2] = $8_1;
  HEAP32[$3_1 + 104 >> 2] = $3_1 + 24;
  $0_1 = $57($0_1, $3_1 + 96 | 0);
  global$0 = $3_1 + 160 | 0;
  return $0_1;
 }
 
 function $61($0_1, $1_1, $2_1, $3_1) {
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
            $11_1 = $2_1 ? ($6_1 ? 1051096 : 1051097) : $6_1 ? 1051096 : 1;
            $6_1 = $2_1 ? 1 : $6_1;
            if (($4_1 | 0) != 2) {
             break block8
            }
            HEAP16[$7_1 + 1740 >> 1] = 2;
            if ($3_1 & 65535) {
             break block9
            }
            HEAP32[$7_1 + 1748 >> 2] = 1;
            HEAP32[$7_1 + 1744 >> 2] = 1051104;
            $2_1 = $7_1 + 1740 | 0;
            break block10;
           }
           HEAP32[$7_1 + 1748 >> 2] = 3;
           HEAP32[$7_1 + 1744 >> 2] = 1051098;
           HEAP16[$7_1 + 1740 >> 1] = 2;
           $11_1 = 1;
           $6_1 = 0;
           $5_1 = 1;
           $2_1 = $7_1 + 1740 | 0;
           break block10;
          }
          HEAP32[$7_1 + 1748 >> 2] = 3;
          HEAP32[$7_1 + 1744 >> 2] = 1051101;
          HEAP16[$7_1 + 1740 >> 1] = 2;
          $2_1 = $7_1 + 1740 | 0;
          break block10;
         }
         HEAP32[$7_1 + 1756 >> 2] = $32_1;
         HEAP16[$7_1 + 1752 >> 1] = 0;
         $5_1 = 2;
         HEAP32[$7_1 + 1748 >> 2] = 2;
         HEAP32[$7_1 + 1744 >> 2] = 1051105;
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
                    $16_1 = HEAP32[$8_1 + 1051752 >> 2];
                    $24_1 = HEAP32[$8_1 + 1051756 >> 2];
                    if (($13_1 & 63) >>> 0 >= 32) {
                     $4_1 = $9_1 << $5_1;
                     $5_1 = 0;
                    } else {
                     $4_1 = (1 << $5_1) - 1 & $9_1 >>> 32 - $5_1 | $17_1 << $5_1;
                     $5_1 = $9_1 << $5_1;
                    }
                    $101($10_1, $16_1, $24_1, $5_1, $4_1);
                    $11_1 = -64 - ($6_1 + HEAPU16[$8_1 + 1051760 >> 1] | 0) | 0;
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
                    $16_1 = HEAPU16[$8_1 + 1051762 >> 1];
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
                   $48(1051110, 37, 1051148);
                   wasm2js_trap();
                  }
                  $48(1053048, 28, 1053076);
                  wasm2js_trap();
                 }
                 $8($8_1, 81, 1053092);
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
                $19(1053108);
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
               $54($7_1 + 1068 | 0, $14_1, $18_1, $30_1, $24_1, $27_1, $20_1, $10_1, $29_1, $13_1, $12_1, $4_1);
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
             $54($16_1, $11_1, $18_1, $30_1, $24_1, $27_1, $8_1, $10_1, $6_1, $4_1, $29_1, $13_1);
             break block20;
            }
            $8($5_1, $18_1, 1053124);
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
           $54($6_1, $8_1, $18_1, 0, $24_1, $27_1, $10_1, $16_1, $4_1, $12_1, $29_1, $13_1);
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
         $103($7_1 + 1088 | 0, 0, 152);
         $103($7_1 + 1252 | 0, 0, 156);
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
           $50($7_1 + 1080 | 0, $15_1);
           break block23;
          }
          $50($7_1 + 1248 | 0, 0 - $15_1 & 65535);
         }
         block24 : {
          if (($20_1 | 0) < 0) {
           $53($7_1 + 1080 | 0, 0 - $20_1 & 65535);
           break block24;
          }
          $53($7_1 + 1248 | 0, $4_1 & 32767);
         }
         $102($7_1 + 1740 | 0, $7_1 + 1248 | 0, 164);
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
             $13_1 = HEAP32[($10_1 << 2) + 1053696 >> 2] << 1;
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
              $102($4_1, $5_1, 164);
              $33_1 = $50($4_1, 1);
              $4_1 = $7_1 + 1576 | 0;
              $102($4_1, $5_1, 164);
              $34_1 = $50($4_1, 2);
              $4_1 = $7_1 + 1740 | 0;
              $102($4_1, $5_1, 164);
              $29_1 = $7_1 + 1244 | 0;
              $24_1 = $7_1 + 1408 | 0;
              $31_1 = $7_1 + 1572 | 0;
              $30_1 = $7_1 + 1736 | 0;
              $35_1 = $50($4_1, 3);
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
               $8($18_1, $18_1, 1053536);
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
              $103($9_1 + ($7_1 + 44 | 0) | 0, 48, $4_1);
              break block69;
             }
             $48(1051180, 27, 1051236);
             wasm2js_trap();
            }
            $26(0, $4_1, 40, 1051236);
            wasm2js_trap();
           }
           $26($9_1, $14_1, $18_1, 1053552);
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
              $103($4_1 + $9_1 | 0, 48, $6_1);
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
              $103($7_1 + 45 | 0, 48, $4_1);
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
            $8($4_1, $18_1, 1053488);
            wasm2js_trap();
           }
           $26(0, $14_1, $18_1, 1053504);
           wasm2js_trap();
          }
          if ($14_1 >>> 0 <= $18_1 >>> 0) {
           break block69
          }
          $26(0, $14_1, $18_1, 1053520);
          wasm2js_trap();
         }
         $10_1 = $7_1 + 44 | 0;
        }
        $4_1 = ($28_1 | 0) < 0;
        $11_1 = $2_1 ? ($4_1 ? 1051096 : 1051097) : $4_1 ? 1051096 : 1;
        $6_1 = $2_1 ? 1 : $28_1 >>> 31 | 0;
        if ($20_1 << 16 >> 16 > ($27_1 | 0)) {
         $52($7_1 + 8 | 0, $10_1, $14_1, $20_1, $32_1, $7_1 + 1740 | 0);
         $5_1 = HEAP32[$7_1 + 12 >> 2];
         $2_1 = HEAP32[$7_1 + 8 >> 2];
         break block10;
        }
        $5_1 = 2;
        HEAP16[$7_1 + 1740 >> 1] = 2;
        if (!($3_1 & 65535)) {
         $5_1 = 1;
         HEAP32[$7_1 + 1748 >> 2] = 1;
         HEAP32[$7_1 + 1744 >> 2] = 1051104;
         $2_1 = $7_1 + 1740 | 0;
         break block10;
        }
        HEAP32[$7_1 + 1756 >> 2] = $32_1;
        HEAP16[$7_1 + 1752 >> 1] = 0;
        HEAP32[$7_1 + 1748 >> 2] = 2;
        HEAP32[$7_1 + 1744 >> 2] = 1051105;
        $2_1 = $7_1 + 1740 | 0;
       }
       HEAP32[$7_1 + 1588 >> 2] = $5_1;
       HEAP32[$7_1 + 1584 >> 2] = $2_1;
       HEAP32[$7_1 + 1580 >> 2] = $6_1;
       HEAP32[$7_1 + 1576 >> 2] = $11_1;
       $0_1 = $57($0_1, $7_1 + 1576 | 0);
       global$0 = $7_1 + 1904 | 0;
       return $0_1;
      }
      $26(0, $5_1, 40, 1051236);
      wasm2js_trap();
     }
     $26(0, $8_1, 40, 1051236);
     wasm2js_trap();
    }
    $8(40, 40, 1051236);
    wasm2js_trap();
   }
   $26(0, $6_1, 40, 1051236);
   wasm2js_trap();
  }
  $48(1051207, 26, 1051236);
  wasm2js_trap();
 }
 
 function $62($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0);
  block2 : {
   block1 : {
    block : {
     $7_1 = HEAP32[$3_1 >> 2];
     if ($7_1 >>> 0 < $2_1 >>> 0) {
      $14_1 = HEAP32[$3_1 + 4 >> 2];
      if ($14_1 >>> 0 >= $2_1 >>> 0) {
       break block
      }
      $15_1 = HEAP32[$3_1 + 8 >> 2];
      if ($15_1 >>> 0 >= $2_1 >>> 0) {
       break block1
      }
      $3_1 = HEAP32[$3_1 + 12 >> 2];
      if ($3_1 >>> 0 < $2_1 >>> 0) {
       break block2
      }
      $8($3_1, $2_1, 1054372);
      wasm2js_trap();
     }
     $8($7_1, $2_1, 1054324);
     wasm2js_trap();
    }
    $8($14_1, $2_1, 1054340);
    wasm2js_trap();
   }
   $8($15_1, $2_1, 1054356);
   wasm2js_trap();
  }
  $2_1 = Math_imul($7_1, 12) + $1_1 | 0;
  $5_1 = HEAPF32[$2_1 + 4 >> 2];
  $8_1 = HEAPF32[$2_1 >> 2];
  $7_1 = Math_imul($14_1, 12) + $1_1 | 0;
  $13_1 = HEAPF32[$7_1 + 4 >> 2];
  $21_1 = HEAPF32[$7_1 >> 2];
  $6_1 = HEAPF32[$2_1 + 8 >> 2];
  $9_1 = Math_fround(HEAPF32[$7_1 + 8 >> 2] - $6_1);
  $10_1 = HEAPF32[$4_1 + 8 >> 2];
  $2_1 = Math_imul($15_1, 12) + $1_1 | 0;
  $11_1 = Math_fround(HEAPF32[$2_1 + 8 >> 2] - $6_1);
  $16_1 = HEAPF32[$4_1 + 20 >> 2];
  $1_1 = Math_imul($3_1, 12) + $1_1 | 0;
  $6_1 = Math_fround(HEAPF32[$1_1 + 8 >> 2] - $6_1);
  $17_1 = HEAPF32[$4_1 + 32 >> 2];
  HEAPF32[$0_1 + 32 >> 2] = Math_fround(Math_fround($9_1 * $10_1) + Math_fround($11_1 * $16_1)) + Math_fround($6_1 * $17_1);
  $18_1 = HEAPF32[$4_1 + 4 >> 2];
  $19_1 = HEAPF32[$4_1 + 16 >> 2];
  $20_1 = HEAPF32[$4_1 + 28 >> 2];
  HEAPF32[$0_1 + 28 >> 2] = Math_fround(Math_fround($9_1 * $18_1) + Math_fround($11_1 * $19_1)) + Math_fround($6_1 * $20_1);
  $12_1 = $9_1;
  $9_1 = HEAPF32[$4_1 >> 2];
  $22_1 = $11_1;
  $11_1 = HEAPF32[$4_1 + 12 >> 2];
  $23_1 = $6_1;
  $6_1 = HEAPF32[$4_1 + 24 >> 2];
  HEAPF32[$0_1 + 24 >> 2] = Math_fround(Math_fround($12_1 * $9_1) + Math_fround($22_1 * $11_1)) + Math_fround($23_1 * $6_1);
  $13_1 = Math_fround($13_1 - $5_1);
  $12_1 = Math_fround(HEAPF32[$2_1 + 4 >> 2] - $5_1);
  $5_1 = Math_fround(HEAPF32[$1_1 + 4 >> 2] - $5_1);
  HEAPF32[$0_1 + 20 >> 2] = Math_fround(Math_fround($10_1 * $13_1) + Math_fround($16_1 * $12_1)) + Math_fround($17_1 * $5_1);
  HEAPF32[$0_1 + 16 >> 2] = Math_fround(Math_fround($13_1 * $18_1) + Math_fround($12_1 * $19_1)) + Math_fround($5_1 * $20_1);
  HEAPF32[$0_1 + 12 >> 2] = Math_fround(Math_fround($13_1 * $9_1) + Math_fround($12_1 * $11_1)) + Math_fround($5_1 * $6_1);
  $5_1 = Math_fround($21_1 - $8_1);
  $12_1 = Math_fround($10_1 * $5_1);
  $10_1 = Math_fround(HEAPF32[$2_1 >> 2] - $8_1);
  $8_1 = Math_fround(HEAPF32[$1_1 >> 2] - $8_1);
  HEAPF32[$0_1 + 8 >> 2] = Math_fround($12_1 + Math_fround($16_1 * $10_1)) + Math_fround($17_1 * $8_1);
  HEAPF32[$0_1 + 4 >> 2] = Math_fround(Math_fround($5_1 * $18_1) + Math_fround($10_1 * $19_1)) + Math_fround($8_1 * $20_1);
  HEAPF32[$0_1 >> 2] = Math_fround(Math_fround($5_1 * $9_1) + Math_fround($10_1 * $11_1)) + Math_fround($8_1 * $6_1);
 }
 
 function $63($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  var $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = 0, $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0);
  block1 : {
   $11_1 = HEAP32[$3_1 >> 2];
   block : {
    if ($11_1 >>> 0 >= $2_1 >>> 0) {
     break block
    }
    $9_1 = HEAPF32[(Math_imul($11_1, 36) + $1_1 | 0) + 24 >> 2];
    if ($9_1 > Math_fround(0.0)) {
     $8_1 = HEAPF32[$4_1 >> 2];
     $12_1 = Math_fround($8_1 * $8_1);
     $8_1 = HEAPF32[$4_1 + 4 >> 2];
     $12_1 = Math_fround($12_1 + Math_fround($8_1 * $8_1));
     $8_1 = HEAPF32[$4_1 + 8 >> 2];
     $8_1 = Math_fround($9_1 * Math_fround($12_1 + Math_fround($8_1 * $8_1)));
    }
    $11_1 = HEAP32[$3_1 + 4 >> 2];
    if ($11_1 >>> 0 >= $2_1 >>> 0) {
     break block
    }
    $14_1 = HEAPF32[(Math_imul($11_1, 36) + $1_1 | 0) + 24 >> 2];
    if ($14_1 > Math_fround(0.0)) {
     $12_1 = $8_1;
     $8_1 = HEAPF32[$4_1 + 12 >> 2];
     $10_1 = Math_fround($8_1 * $8_1);
     $8_1 = HEAPF32[$4_1 + 16 >> 2];
     $10_1 = Math_fround($10_1 + Math_fround($8_1 * $8_1));
     $8_1 = HEAPF32[$4_1 + 20 >> 2];
     $8_1 = Math_fround($12_1 + Math_fround($14_1 * Math_fround($10_1 + Math_fround($8_1 * $8_1))));
    }
    $11_1 = HEAP32[$3_1 + 8 >> 2];
    if ($11_1 >>> 0 >= $2_1 >>> 0) {
     break block
    }
    $10_1 = HEAPF32[(Math_imul($11_1, 36) + $1_1 | 0) + 24 >> 2];
    if ($10_1 > Math_fround(0.0)) {
     $12_1 = $8_1;
     $8_1 = HEAPF32[$4_1 + 24 >> 2];
     $13_1 = Math_fround($8_1 * $8_1);
     $8_1 = HEAPF32[$4_1 + 28 >> 2];
     $13_1 = Math_fround($13_1 + Math_fround($8_1 * $8_1));
     $8_1 = HEAPF32[$4_1 + 32 >> 2];
     $8_1 = Math_fround($12_1 + Math_fround($10_1 * Math_fround($13_1 + Math_fround($8_1 * $8_1))));
    }
    $11_1 = HEAP32[$3_1 + 12 >> 2];
    if ($11_1 >>> 0 < $2_1 >>> 0) {
     break block1
    }
   }
   $8($11_1, $2_1, 1054308);
   wasm2js_trap();
  }
  $13_1 = HEAPF32[(Math_imul($11_1, 36) + $1_1 | 0) + 24 >> 2];
  if ($13_1 > Math_fround(0.0)) {
   $12_1 = $8_1;
   $8_1 = HEAPF32[$4_1 + 36 >> 2];
   $15_1 = Math_fround($8_1 * $8_1);
   $8_1 = HEAPF32[$4_1 + 40 >> 2];
   $15_1 = Math_fround($15_1 + Math_fround($8_1 * $8_1));
   $8_1 = HEAPF32[$4_1 + 44 >> 2];
   $8_1 = Math_fround($12_1 + Math_fround($13_1 * Math_fround($15_1 + Math_fround($8_1 * $8_1))));
  }
  if (!($8_1 < Math_fround(9.999999682655225e-21))) {
   $12_1 = Math_fround(-$5_1);
   $5_1 = HEAPF32[$7_1 >> 2];
   $6_1 = Math_fround(Math_fround($12_1 - Math_fround($6_1 * $5_1)) / Math_fround($6_1 + $8_1));
   $6_1 = $6_1 < Math_fround(-1.0e4) ? Math_fround(-1.0e4) : $6_1;
   $8_1 = $6_1 > Math_fround(1.0e4) ? Math_fround(1.0e4) : $6_1;
   if ($8_1 != $8_1) {
    HEAP32[$0_1 + 40 >> 2] = 0;
    HEAP32[$0_1 + 44 >> 2] = 0;
    HEAP32[$0_1 + 32 >> 2] = 0;
    HEAP32[$0_1 + 36 >> 2] = 0;
    HEAP32[$0_1 + 24 >> 2] = 0;
    HEAP32[$0_1 + 28 >> 2] = 0;
    HEAP32[$0_1 + 16 >> 2] = 0;
    HEAP32[$0_1 + 20 >> 2] = 0;
    HEAP32[$0_1 + 8 >> 2] = 0;
    HEAP32[$0_1 + 12 >> 2] = 0;
    HEAP32[$0_1 >> 2] = 0;
    HEAP32[$0_1 + 4 >> 2] = 0;
    return;
   }
   HEAPF32[$7_1 >> 2] = $5_1 + $8_1;
   $6_1 = Math_fround(0.0);
   $5_1 = Math_fround(0.0);
   if ($9_1 > Math_fround(0.0)) {
    $9_1 = Math_fround($8_1 * $9_1);
    $5_1 = Math_fround($9_1 * HEAPF32[$4_1 + 8 >> 2]);
    $16_1 = Math_fround($9_1 * HEAPF32[$4_1 + 4 >> 2]);
    $17_1 = Math_fround($9_1 * HEAPF32[$4_1 >> 2]);
   }
   $9_1 = Math_fround(0.0);
   if ($14_1 > Math_fround(0.0)) {
    $9_1 = Math_fround($8_1 * $14_1);
    $6_1 = Math_fround($9_1 * HEAPF32[$4_1 + 20 >> 2]);
    $18_1 = Math_fround($9_1 * HEAPF32[$4_1 + 12 >> 2]);
    $9_1 = Math_fround($9_1 * HEAPF32[$4_1 + 16 >> 2]);
   }
   $14_1 = Math_fround(0.0);
   if ($10_1 > Math_fround(0.0)) {
    $10_1 = Math_fround($8_1 * $10_1);
    $19_1 = Math_fround($10_1 * HEAPF32[$4_1 + 32 >> 2]);
    $20_1 = Math_fround($10_1 * HEAPF32[$4_1 + 28 >> 2]);
    $21_1 = Math_fround($10_1 * HEAPF32[$4_1 + 24 >> 2]);
   }
   $10_1 = Math_fround(0.0);
   if ($13_1 > Math_fround(0.0)) {
    $8_1 = Math_fround($8_1 * $13_1);
    $14_1 = Math_fround($8_1 * HEAPF32[$4_1 + 44 >> 2]);
    $22_1 = Math_fround($8_1 * HEAPF32[$4_1 + 36 >> 2]);
    $10_1 = Math_fround($8_1 * HEAPF32[$4_1 + 40 >> 2]);
   }
   HEAPF32[$0_1 + 44 >> 2] = $14_1;
   HEAPF32[$0_1 + 40 >> 2] = $10_1;
   HEAPF32[$0_1 + 36 >> 2] = $22_1;
   HEAPF32[$0_1 + 32 >> 2] = $19_1;
   HEAPF32[$0_1 + 28 >> 2] = $20_1;
   HEAPF32[$0_1 + 24 >> 2] = $21_1;
   HEAPF32[$0_1 + 20 >> 2] = $6_1;
   HEAPF32[$0_1 + 16 >> 2] = $9_1;
   HEAPF32[$0_1 + 12 >> 2] = $18_1;
   HEAPF32[$0_1 + 8 >> 2] = $5_1;
   HEAPF32[$0_1 + 4 >> 2] = $16_1;
   HEAPF32[$0_1 >> 2] = $17_1;
   return;
  }
  HEAP32[$0_1 + 40 >> 2] = 0;
  HEAP32[$0_1 + 44 >> 2] = 0;
  HEAP32[$0_1 + 32 >> 2] = 0;
  HEAP32[$0_1 + 36 >> 2] = 0;
  HEAP32[$0_1 + 24 >> 2] = 0;
  HEAP32[$0_1 + 28 >> 2] = 0;
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  HEAP32[$0_1 + 8 >> 2] = 0;
  HEAP32[$0_1 + 12 >> 2] = 0;
  HEAP32[$0_1 >> 2] = 0;
  HEAP32[$0_1 + 4 >> 2] = 0;
 }
 
 function $64($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
  var $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = 0, $26_1 = 0, $27_1 = Math_fround(0), $28_1 = Math_fround(0), $29_1 = Math_fround(0), $30_1 = Math_fround(0), $31_1 = Math_fround(0), $32_1 = Math_fround(0), $33_1 = Math_fround(0), $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = Math_fround(0), $37_1 = Math_fround(0), $38_1 = Math_fround(0), $39_1 = Math_fround(0);
  $12_1 = global$0 - 192 | 0;
  global$0 = $12_1;
  $62($12_1 + 60 | 0, $2_1, $3_1, $4_1, $5_1);
  $29_1 = HEAPF32[$5_1 + 8 >> 2];
  $19_1 = HEAPF32[$5_1 >> 2];
  $35_1 = HEAPF32[$5_1 + 4 >> 2];
  $20_1 = HEAPF32[$5_1 + 32 >> 2];
  $30_1 = HEAPF32[$5_1 + 24 >> 2];
  $31_1 = HEAPF32[$5_1 + 28 >> 2];
  $27_1 = HEAPF32[$12_1 + 60 >> 2];
  $22_1 = HEAPF32[$12_1 + 64 >> 2];
  $28_1 = HEAPF32[$12_1 + 68 >> 2];
  $18_1 = HEAPF32[$12_1 + 72 >> 2];
  $21_1 = HEAPF32[$12_1 + 76 >> 2];
  $14_1 = HEAPF32[$12_1 + 80 >> 2];
  $17_1 = HEAPF32[$12_1 + 84 >> 2];
  $16_1 = HEAPF32[$12_1 + 88 >> 2];
  $24_1 = HEAPF32[$12_1 + 92 >> 2];
  $13_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($27_1 * $27_1) + Math_fround($22_1 * $22_1)) + Math_fround($28_1 * $28_1)) + Math_fround($18_1 * $18_1)) + Math_fround($21_1 * $21_1)) + Math_fround($14_1 * $14_1)) + Math_fround($17_1 * $17_1)) + Math_fround($16_1 * $16_1)) + Math_fround($24_1 * $24_1))));
  $13_1 = $13_1 != $13_1 ? Math_fround(9.99999993922529e-09) : $13_1;
  $13_1 = $13_1 > Math_fround(9.99999993922529e-09) ? $13_1 : Math_fround(9.99999993922529e-09);
  $33_1 = HEAPF32[$5_1 + 12 >> 2];
  $17_1 = Math_fround($17_1 / $13_1);
  $23_1 = HEAPF32[$5_1 + 16 >> 2];
  $16_1 = Math_fround($16_1 / $13_1);
  $24_1 = Math_fround($24_1 / $13_1);
  $34_1 = HEAPF32[$5_1 + 20 >> 2];
  $32_1 = Math_fround(Math_fround(Math_fround($33_1 * $17_1) + Math_fround($23_1 * $16_1)) + Math_fround($24_1 * $34_1));
  HEAPF32[$12_1 + 176 >> 2] = $32_1;
  $36_1 = Math_fround(Math_fround(Math_fround($17_1 * $30_1) + Math_fround($16_1 * $31_1)) + Math_fround($24_1 * $20_1));
  HEAPF32[$12_1 + 188 >> 2] = $36_1;
  $17_1 = Math_fround(Math_fround($29_1 * $24_1) + Math_fround(Math_fround($19_1 * $17_1) + Math_fround($35_1 * $16_1)));
  HEAPF32[$12_1 + 164 >> 2] = $17_1;
  HEAPF32[$12_1 + 152 >> 2] = -Math_fround($17_1 + Math_fround($32_1 + $36_1));
  $18_1 = Math_fround($18_1 / $13_1);
  $21_1 = Math_fround($21_1 / $13_1);
  $14_1 = Math_fround($14_1 / $13_1);
  $17_1 = Math_fround(Math_fround(Math_fround($33_1 * $18_1) + Math_fround($23_1 * $21_1)) + Math_fround($34_1 * $14_1));
  HEAPF32[$12_1 + 172 >> 2] = $17_1;
  $16_1 = Math_fround(Math_fround(Math_fround($18_1 * $30_1) + Math_fround($21_1 * $31_1)) + Math_fround($14_1 * $20_1));
  HEAPF32[$12_1 + 184 >> 2] = $16_1;
  $18_1 = Math_fround(Math_fround($29_1 * $14_1) + Math_fround(Math_fround($19_1 * $18_1) + Math_fround($35_1 * $21_1)));
  HEAPF32[$12_1 + 160 >> 2] = $18_1;
  HEAPF32[$12_1 + 148 >> 2] = -Math_fround($18_1 + Math_fround($17_1 + $16_1));
  $27_1 = Math_fround($27_1 / $13_1);
  $22_1 = Math_fround($22_1 / $13_1);
  $28_1 = Math_fround($28_1 / $13_1);
  $18_1 = Math_fround(Math_fround(Math_fround($33_1 * $27_1) + Math_fround($23_1 * $22_1)) + Math_fround($34_1 * $28_1));
  HEAPF32[$12_1 + 168 >> 2] = $18_1;
  $20_1 = Math_fround(Math_fround(Math_fround($27_1 * $30_1) + Math_fround($22_1 * $31_1)) + Math_fround($28_1 * $20_1));
  HEAPF32[$12_1 + 180 >> 2] = $20_1;
  $19_1 = Math_fround(Math_fround($29_1 * $28_1) + Math_fround(Math_fround($19_1 * $27_1) + Math_fround($35_1 * $22_1)));
  HEAPF32[$12_1 + 156 >> 2] = $19_1;
  HEAPF32[$12_1 + 144 >> 2] = -Math_fround($19_1 + Math_fround($18_1 + $20_1));
  $14_1 = $13_1;
  $13_1 = Math_fround(Math_fround($6_1 * $8_1) * $9_1);
  $63($12_1 + 12 | 0, $0_1, $1_1, $4_1, $12_1 + 144 | 0, $14_1, $13_1 > Math_fround(9.999999682655225e-21) ? Math_fround(Math_fround(1.0) / $13_1) : Math_fround(0.0), $10_1);
  block1 : {
   $15_1 = HEAP32[$4_1 >> 2];
   block : {
    if ($15_1 >>> 0 >= $3_1 >>> 0) {
     break block
    }
    $10_1 = Math_imul($15_1, 12) + $2_1 | 0;
    HEAPF32[$10_1 + 8 >> 2] = HEAPF32[$10_1 + 8 >> 2] + HEAPF32[$12_1 + 20 >> 2];
    HEAPF32[$10_1 + 4 >> 2] = HEAPF32[$10_1 + 4 >> 2] + HEAPF32[$12_1 + 16 >> 2];
    HEAPF32[$10_1 >> 2] = HEAPF32[$10_1 >> 2] + HEAPF32[$12_1 + 12 >> 2];
    $15_1 = HEAP32[$4_1 + 4 >> 2];
    if ($15_1 >>> 0 >= $3_1 >>> 0) {
     break block
    }
    $25_1 = Math_imul($15_1, 12) + $2_1 | 0;
    HEAPF32[$25_1 + 8 >> 2] = HEAPF32[$25_1 + 8 >> 2] + HEAPF32[$12_1 + 32 >> 2];
    HEAPF32[$25_1 + 4 >> 2] = HEAPF32[$25_1 + 4 >> 2] + HEAPF32[$12_1 + 28 >> 2];
    HEAPF32[$25_1 >> 2] = HEAPF32[$25_1 >> 2] + HEAPF32[$12_1 + 24 >> 2];
    $15_1 = HEAP32[$4_1 + 8 >> 2];
    if ($15_1 >>> 0 >= $3_1 >>> 0) {
     break block
    }
    $26_1 = Math_imul($15_1, 12) + $2_1 | 0;
    HEAPF32[$26_1 + 8 >> 2] = HEAPF32[$26_1 + 8 >> 2] + HEAPF32[$12_1 + 44 >> 2];
    HEAPF32[$26_1 + 4 >> 2] = HEAPF32[$26_1 + 4 >> 2] + HEAPF32[$12_1 + 40 >> 2];
    HEAPF32[$26_1 >> 2] = HEAPF32[$26_1 >> 2] + HEAPF32[$12_1 + 36 >> 2];
    $15_1 = HEAP32[$4_1 + 12 >> 2];
    if ($15_1 >>> 0 < $3_1 >>> 0) {
     break block1
    }
   }
   $8($15_1, $3_1, 1054388);
   wasm2js_trap();
  }
  $15_1 = Math_imul($15_1, 12) + $2_1 | 0;
  HEAPF32[$15_1 + 8 >> 2] = HEAPF32[$15_1 + 8 >> 2] + HEAPF32[$12_1 + 56 >> 2];
  HEAPF32[$15_1 + 4 >> 2] = HEAPF32[$15_1 + 4 >> 2] + HEAPF32[$12_1 + 52 >> 2];
  HEAPF32[$15_1 >> 2] = HEAPF32[$15_1 >> 2] + HEAPF32[$12_1 + 48 >> 2];
  $62($12_1 + 108 | 0, $2_1, $3_1, $4_1, $5_1);
  $27_1 = HEAPF32[$5_1 >> 2];
  $22_1 = HEAPF32[$5_1 + 32 >> 2];
  $28_1 = HEAPF32[$5_1 + 24 >> 2];
  $18_1 = HEAPF32[$5_1 + 28 >> 2];
  $19_1 = HEAPF32[$12_1 + 128 >> 2];
  $20_1 = HEAPF32[$12_1 + 140 >> 2];
  $13_1 = HEAPF32[$12_1 + 116 >> 2];
  $21_1 = HEAPF32[$12_1 + 136 >> 2];
  $14_1 = HEAPF32[$12_1 + 120 >> 2];
  $17_1 = HEAPF32[$12_1 + 124 >> 2];
  $16_1 = HEAPF32[$12_1 + 132 >> 2];
  $24_1 = Math_fround(Math_fround($21_1 * $14_1) - Math_fround($17_1 * $16_1));
  $33_1 = HEAPF32[$5_1 + 12 >> 2];
  $30_1 = HEAPF32[$12_1 + 112 >> 2];
  $31_1 = HEAPF32[$12_1 + 108 >> 2];
  $23_1 = Math_fround(Math_fround($30_1 * $16_1) - Math_fround($31_1 * $21_1));
  $34_1 = HEAPF32[$5_1 + 16 >> 2];
  $32_1 = Math_fround(Math_fround($31_1 * $17_1) - Math_fround($30_1 * $14_1));
  $36_1 = HEAPF32[$5_1 + 20 >> 2];
  $37_1 = Math_fround(Math_fround(Math_fround($24_1 * $33_1) + Math_fround($23_1 * $34_1)) + Math_fround($32_1 * $36_1));
  HEAPF32[$12_1 + 176 >> 2] = $37_1;
  $38_1 = Math_fround(Math_fround(Math_fround($24_1 * $28_1) + Math_fround($23_1 * $18_1)) + Math_fround($32_1 * $22_1));
  HEAPF32[$12_1 + 188 >> 2] = $38_1;
  $23_1 = Math_fround(Math_fround(Math_fround($27_1 * $24_1) + Math_fround($23_1 * $35_1)) + Math_fround($32_1 * $29_1));
  HEAPF32[$12_1 + 164 >> 2] = $23_1;
  HEAPF32[$12_1 + 152 >> 2] = -Math_fround($23_1 + Math_fround($37_1 + $38_1));
  $32_1 = Math_fround($19_1 * $16_1);
  $37_1 = Math_fround($20_1 * $14_1);
  $23_1 = Math_fround($32_1 - $37_1);
  $16_1 = Math_fround(Math_fround($31_1 * $20_1) - Math_fround($16_1 * $13_1));
  $14_1 = Math_fround(Math_fround($14_1 * $13_1) - Math_fround($31_1 * $19_1));
  $38_1 = Math_fround(Math_fround(Math_fround($33_1 * $23_1) + Math_fround($34_1 * $16_1)) + Math_fround($36_1 * $14_1));
  HEAPF32[$12_1 + 172 >> 2] = $38_1;
  $39_1 = Math_fround(Math_fround(Math_fround($23_1 * $28_1) + Math_fround($16_1 * $18_1)) + Math_fround($14_1 * $22_1));
  HEAPF32[$12_1 + 184 >> 2] = $39_1;
  $14_1 = Math_fround(Math_fround(Math_fround($27_1 * $23_1) + Math_fround($35_1 * $16_1)) + Math_fround($14_1 * $29_1));
  HEAPF32[$12_1 + 160 >> 2] = $14_1;
  HEAPF32[$12_1 + 148 >> 2] = -Math_fround($14_1 + Math_fround($38_1 + $39_1));
  $14_1 = Math_fround(Math_fround($17_1 * $20_1) - Math_fround($19_1 * $21_1));
  $20_1 = Math_fround(Math_fround($21_1 * $13_1) - Math_fround($20_1 * $30_1));
  $19_1 = Math_fround(Math_fround($19_1 * $30_1) - Math_fround($17_1 * $13_1));
  $21_1 = Math_fround(Math_fround(Math_fround($33_1 * $14_1) + Math_fround($34_1 * $20_1)) + Math_fround($36_1 * $19_1));
  HEAPF32[$12_1 + 168 >> 2] = $21_1;
  $22_1 = Math_fround(Math_fround(Math_fround($14_1 * $28_1) + Math_fround($20_1 * $18_1)) + Math_fround($19_1 * $22_1));
  HEAPF32[$12_1 + 180 >> 2] = $22_1;
  $29_1 = Math_fround(Math_fround(Math_fround($14_1 * $27_1) + Math_fround($20_1 * $35_1)) + Math_fround($19_1 * $29_1));
  HEAPF32[$12_1 + 156 >> 2] = $29_1;
  HEAPF32[$12_1 + 144 >> 2] = -Math_fround($29_1 + Math_fround($21_1 + $22_1));
  $13_1 = Math_fround(Math_fround($13_1 * $24_1) + Math_fround(Math_fround($31_1 * $14_1) - Math_fround($30_1 * Math_fround($37_1 - $32_1))));
  $13_1 = $13_1 != $13_1 ? Math_fround(9.999999974752427e-07) : $13_1;
  $13_1 = Math_fround(($13_1 > Math_fround(9.999999974752427e-07) ? $13_1 : Math_fround(9.999999974752427e-07)) - (Math_fround(Math_abs($7_1)) > Math_fround(9.999999960041972e-13) ? Math_fround(Math_fround($6_1 / $7_1) + Math_fround(1.0)) : Math_fround(1.0)));
  $6_1 = Math_fround(Math_fround($7_1 * $8_1) * $9_1);
  $63($12_1 + 60 | 0, $0_1, $1_1, $4_1, $12_1 + 144 | 0, $13_1, $6_1 > Math_fround(9.999999682655225e-21) ? Math_fround(Math_fround(1.0) / $6_1) : Math_fround(0.0), $11_1);
  HEAPF32[$10_1 + 8 >> 2] = HEAPF32[$10_1 + 8 >> 2] + HEAPF32[$12_1 + 68 >> 2];
  HEAPF32[$10_1 + 4 >> 2] = HEAPF32[$10_1 + 4 >> 2] + HEAPF32[$12_1 + 64 >> 2];
  HEAPF32[$10_1 >> 2] = HEAPF32[$10_1 >> 2] + HEAPF32[$12_1 + 60 >> 2];
  HEAPF32[$25_1 + 8 >> 2] = HEAPF32[$25_1 + 8 >> 2] + HEAPF32[$12_1 + 80 >> 2];
  HEAPF32[$25_1 + 4 >> 2] = HEAPF32[$25_1 + 4 >> 2] + HEAPF32[$12_1 + 76 >> 2];
  HEAPF32[$25_1 >> 2] = HEAPF32[$25_1 >> 2] + HEAPF32[$12_1 + 72 >> 2];
  HEAPF32[$26_1 + 8 >> 2] = HEAPF32[$26_1 + 8 >> 2] + HEAPF32[$12_1 + 92 >> 2];
  HEAPF32[$26_1 + 4 >> 2] = HEAPF32[$26_1 + 4 >> 2] + HEAPF32[$12_1 + 88 >> 2];
  HEAPF32[$26_1 >> 2] = HEAPF32[$26_1 >> 2] + HEAPF32[$12_1 + 84 >> 2];
  HEAPF32[$15_1 + 8 >> 2] = HEAPF32[$15_1 + 8 >> 2] + HEAPF32[$12_1 + 104 >> 2];
  HEAPF32[$15_1 + 4 >> 2] = HEAPF32[$15_1 + 4 >> 2] + HEAPF32[$12_1 + 100 >> 2];
  HEAPF32[$15_1 >> 2] = HEAPF32[$15_1 >> 2] + HEAPF32[$12_1 + 96 >> 2];
  global$0 = $12_1 + 192 | 0;
 }
 
 function $65($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1) {
  var $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = Math_fround(0), $18_1 = 0, $19_1 = 0, $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = 0, $27_1 = Math_fround(0), $28_1 = 0, $29_1 = 0, $30_1 = Math_fround(0), $31_1 = Math_fround(0), $32_1 = Math_fround(0), $33_1 = Math_fround(0), $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = 0, $37_1 = Math_fround(0), $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = Math_fround(0), $42_1 = Math_fround(0), $43_1 = 0, $44_1 = 0, $45_1 = Math_fround(0), $46_1 = Math_fround(0), $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = 0, $51_1 = Math_fround(0), $52_1 = Math_fround(0), $53_1 = Math_fround(0), $54_1 = Math_fround(0), $55_1 = Math_fround(0), $56_1 = Math_fround(0), $57_1 = Math_fround(0), $58_1 = Math_fround(0);
  block3 : {
   block8 : {
    block2 : {
     block1 : {
      block : {
       $28_1 = Math_imul($1_1, 12);
       $40_1 = $12($28_1);
       if ($40_1) {
        $13_1 = $6_1 != $6_1 ? Math_fround(1.000000013351432e-10) : $6_1;
        $7_1 = Math_fround(Math_fround(Math_fround(-1.0) / ($13_1 > Math_fround(1.000000013351432e-10) ? $13_1 : Math_fround(1.000000013351432e-10))) * $7_1);
        $18_1 = Math_imul($1_1, 3);
        $29_1 = $18_1 + 3 | 0;
        $48_1 = Math_imul($1_1, 48) + $0_1 | 0;
        $19_1 = $40_1;
        $12_1 = $0_1;
        while (1) {
         $16_1 = HEAP32[$12_1 >> 2];
         if ($16_1 >>> 0 >= $3_1 >>> 0) {
          break block
         }
         $26_1 = HEAP32[$12_1 + 4 >> 2];
         if ($26_1 >>> 0 >= $3_1 >>> 0) {
          break block1
         }
         $11_1 = $10_1 + 3 | 0;
         if (($11_1 | 0) == ($29_1 | 0)) {
          break block2
         }
         $10_1 = Math_imul($26_1, 144) + $2_1 | 0;
         $51_1 = HEAPF32[$10_1 + 112 >> 2];
         $52_1 = HEAPF32[$10_1 + 28 >> 2];
         $53_1 = HEAPF32[$10_1 + 116 >> 2];
         $54_1 = HEAPF32[$10_1 + 32 >> 2];
         $24_1 = HEAPF32[$10_1 + 68 >> 2];
         $16_1 = Math_imul($16_1, 144) + $2_1 | 0;
         $55_1 = HEAPF32[$16_1 + 112 >> 2];
         $56_1 = HEAPF32[$16_1 + 28 >> 2];
         $57_1 = HEAPF32[$16_1 + 116 >> 2];
         $58_1 = HEAPF32[$16_1 + 32 >> 2];
         $33_1 = HEAPF32[$16_1 + 68 >> 2];
         $13_1 = HEAPF32[$16_1 + 128 >> 2];
         $27_1 = HEAPF32[$12_1 + 12 >> 2];
         $14_1 = HEAPF32[$16_1 + 132 >> 2];
         $37_1 = HEAPF32[$12_1 + 8 >> 2];
         $20_1 = Math_fround(Math_fround($13_1 * $27_1) - Math_fround($14_1 * $37_1));
         $20_1 = Math_fround($20_1 + $20_1);
         $23_1 = HEAPF32[$16_1 + 136 >> 2];
         $21_1 = HEAPF32[$12_1 + 16 >> 2];
         $15_1 = Math_fround(Math_fround($23_1 * $37_1) - Math_fround($13_1 * $21_1));
         $15_1 = Math_fround($15_1 + $15_1);
         $17_1 = HEAPF32[$10_1 + 128 >> 2];
         $34_1 = HEAPF32[$12_1 + 24 >> 2];
         $22_1 = HEAPF32[$10_1 + 132 >> 2];
         $35_1 = HEAPF32[$12_1 + 20 >> 2];
         $30_1 = Math_fround(Math_fround($17_1 * $34_1) - Math_fround($22_1 * $35_1));
         $30_1 = Math_fround($30_1 + $30_1);
         $32_1 = HEAPF32[$10_1 + 136 >> 2];
         $25_1 = HEAPF32[$12_1 + 28 >> 2];
         $31_1 = Math_fround(Math_fround($32_1 * $35_1) - Math_fround($17_1 * $25_1));
         $31_1 = Math_fround($31_1 + $31_1);
         $45_1 = HEAPF32[$16_1 + 124 >> 2];
         $41_1 = Math_fround($21_1 + Math_fround($45_1 * $20_1));
         $21_1 = Math_fround(Math_fround($14_1 * $21_1) - Math_fround($23_1 * $27_1));
         $21_1 = Math_fround($21_1 + $21_1);
         $41_1 = Math_fround($41_1 + Math_fround(Math_fround($13_1 * $15_1) - Math_fround($14_1 * $21_1)));
         $46_1 = HEAPF32[$10_1 + 124 >> 2];
         $42_1 = Math_fround($25_1 + Math_fround($46_1 * $30_1));
         $25_1 = Math_fround(Math_fround($22_1 * $25_1) - Math_fround($32_1 * $34_1));
         $25_1 = Math_fround($25_1 + $25_1);
         $42_1 = Math_fround($42_1 + Math_fround(Math_fround($17_1 * $31_1) - Math_fround($22_1 * $25_1)));
         $13_1 = Math_fround(Math_fround($27_1 + Math_fround($45_1 * $15_1)) + Math_fround(Math_fround($23_1 * $21_1) - Math_fround($13_1 * $20_1)));
         $27_1 = HEAPF32[$16_1 + 60 >> 2];
         $14_1 = Math_fround(Math_fround($37_1 + Math_fround($45_1 * $21_1)) + Math_fround(Math_fround($14_1 * $20_1) - Math_fround($23_1 * $15_1)));
         $15_1 = HEAPF32[$16_1 + 64 >> 2];
         $20_1 = Math_fround(Math_fround($34_1 + Math_fround($46_1 * $31_1)) + Math_fround(Math_fround($32_1 * $25_1) - Math_fround($17_1 * $30_1)));
         $17_1 = HEAPF32[$10_1 + 60 >> 2];
         $23_1 = Math_fround(Math_fround($35_1 + Math_fround($46_1 * $25_1)) + Math_fround(Math_fround($22_1 * $30_1) - Math_fround($32_1 * $31_1)));
         $22_1 = HEAPF32[$10_1 + 64 >> 2];
         HEAPF32[$19_1 + 8 >> 2] = Math_fround($7_1 * Math_fround(Math_fround($41_1 + HEAPF32[$16_1 + 120 >> 2]) - Math_fround(HEAPF32[$10_1 + 120 >> 2] + $42_1))) - Math_fround(Math_fround(Math_fround(Math_fround($13_1 * $27_1) - Math_fround($14_1 * $15_1)) + HEAPF32[$16_1 + 36 >> 2]) - Math_fround(Math_fround(Math_fround($20_1 * $17_1) - Math_fround($23_1 * $22_1)) + HEAPF32[$10_1 + 36 >> 2]));
         HEAPF32[$19_1 + 4 >> 2] = Math_fround($7_1 * Math_fround(Math_fround($13_1 + $57_1) - Math_fround($53_1 + $20_1))) - Math_fround(Math_fround($58_1 + Math_fround(Math_fround($14_1 * $33_1) - Math_fround($41_1 * $27_1))) - Math_fround($54_1 + Math_fround(Math_fround($23_1 * $24_1) - Math_fround($42_1 * $17_1))));
         HEAPF32[$19_1 >> 2] = Math_fround($7_1 * Math_fround(Math_fround($14_1 + $55_1) - Math_fround($23_1 + $51_1))) - Math_fround(Math_fround($56_1 + Math_fround(Math_fround($41_1 * $15_1) - Math_fround($13_1 * $33_1))) - Math_fround($52_1 + Math_fround(Math_fround($42_1 * $22_1) - Math_fround($20_1 * $24_1))));
         $19_1 = $19_1 + 12 | 0;
         $10_1 = $11_1;
         $12_1 = $12_1 + 48 | 0;
         if (($48_1 | 0) != ($12_1 | 0)) {
          continue
         }
         break;
        };
        $43_1 = $12($28_1);
        if (!$43_1) {
         break block3
        }
        $26_1 = $73($28_1);
        if (!$26_1) {
         break block3
        }
        $10_1 = !$28_1;
        if (!$10_1) {
         $102($26_1, $40_1, $28_1)
        }
        $16_1 = $73($28_1);
        if (!$16_1) {
         break block3
        }
        if (!$10_1) {
         $102($16_1, $40_1, $28_1)
        }
        $11_1 = $18_1 & 3;
        block5 : {
         block4 : {
          if ($1_1 >>> 0 < 2) {
           $12_1 = 0;
           $13_1 = Math_fround(-0.0);
           break block4;
          }
          $29_1 = $18_1 & 268435452;
          $12_1 = 0;
          $13_1 = Math_fround(-0.0);
          $10_1 = $26_1;
          while (1) {
           $7_1 = HEAPF32[$10_1 >> 2];
           $13_1 = Math_fround($13_1 + Math_fround($7_1 * $7_1));
           $7_1 = HEAPF32[$10_1 + 4 >> 2];
           $13_1 = Math_fround($13_1 + Math_fround($7_1 * $7_1));
           $7_1 = HEAPF32[$10_1 + 8 >> 2];
           $13_1 = Math_fround($13_1 + Math_fround($7_1 * $7_1));
           $7_1 = HEAPF32[$10_1 + 12 >> 2];
           $13_1 = Math_fround($13_1 + Math_fround($7_1 * $7_1));
           $10_1 = $10_1 + 16 | 0;
           $12_1 = $12_1 + 4 | 0;
           if (($29_1 | 0) != ($12_1 | 0)) {
            continue
           }
           break;
          };
          if (!$11_1) {
           break block5
          }
         }
         $10_1 = $26_1 + ($12_1 << 2) | 0;
         while (1) {
          $7_1 = HEAPF32[$10_1 >> 2];
          $13_1 = Math_fround($13_1 + Math_fround($7_1 * $7_1));
          $10_1 = $10_1 + 4 | 0;
          $11_1 = $11_1 - 1 | 0;
          if ($11_1) {
           continue
          }
          break;
         };
        }
        $29_1 = $12($28_1);
        if (!$29_1) {
         break block3
        }
        $70($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $16_1, $18_1, $29_1, $18_1);
        $12_1 = $18_1 & 3;
        block7 : {
         block6 : {
          if ($1_1 >>> 0 < 2) {
           $19_1 = 0;
           $7_1 = Math_fround(-0.0);
           break block6;
          }
          $36_1 = $18_1 & 268435452;
          $19_1 = 0;
          $7_1 = Math_fround(-0.0);
          $10_1 = $16_1;
          $11_1 = $29_1;
          while (1) {
           $7_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 + Math_fround(HEAPF32[$10_1 >> 2] * HEAPF32[$11_1 >> 2])) + Math_fround(HEAPF32[$10_1 + 4 >> 2] * HEAPF32[$11_1 + 4 >> 2])) + Math_fround(HEAPF32[$10_1 + 8 >> 2] * HEAPF32[$11_1 + 8 >> 2])) + Math_fround(HEAPF32[$10_1 + 12 >> 2] * HEAPF32[$11_1 + 12 >> 2]));
           $10_1 = $10_1 + 16 | 0;
           $11_1 = $11_1 + 16 | 0;
           $19_1 = $19_1 + 4 | 0;
           if (($36_1 | 0) != ($19_1 | 0)) {
            continue
           }
           break;
          };
          if (!$12_1) {
           break block7
          }
         }
         $11_1 = $19_1 << 2;
         $10_1 = $11_1 + $16_1 | 0;
         $11_1 = $11_1 + $29_1 | 0;
         while (1) {
          $7_1 = Math_fround($7_1 + Math_fround(HEAPF32[$10_1 >> 2] * HEAPF32[$11_1 >> 2]));
          $10_1 = $10_1 + 4 | 0;
          $11_1 = $11_1 + 4 | 0;
          $12_1 = $12_1 - 1 | 0;
          if ($12_1) {
           continue
          }
          break;
         };
        }
        if (!($9_1 < $13_1)) {
         break block8
        }
        if (!$8_1) {
         break block8
        }
        if (!($7_1 > Math_fround(9.999999682655225e-21))) {
         break block8
        }
        $38_1 = Math_imul($1_1, 12);
        $19_1 = $18_1 & 3;
        $47_1 = $18_1 & 268435454;
        $44_1 = $18_1 & 1;
        $36_1 = $18_1 & 268435452;
        $39_1 = $1_1 >>> 0 < 2;
        while (1) {
         $7_1 = Math_fround($13_1 / $7_1);
         $10_1 = 0;
         while (1) {
          $11_1 = $10_1 + $43_1 | 0;
          HEAPF32[$11_1 >> 2] = HEAPF32[$11_1 >> 2] + Math_fround($7_1 * HEAPF32[$10_1 + $16_1 >> 2]);
          $11_1 = $10_1 + $26_1 | 0;
          HEAPF32[$11_1 >> 2] = HEAPF32[$11_1 >> 2] - Math_fround($7_1 * HEAPF32[$10_1 + $29_1 >> 2]);
          $10_1 = $10_1 + 4 | 0;
          if (($38_1 | 0) != ($10_1 | 0)) {
           continue
          }
          break;
         };
         $11_1 = 0;
         $14_1 = Math_fround(-0.0);
         block9 : {
          if (!$39_1) {
           $10_1 = $26_1;
           while (1) {
            $7_1 = HEAPF32[$10_1 >> 2];
            $14_1 = Math_fround($14_1 + Math_fround($7_1 * $7_1));
            $7_1 = HEAPF32[$10_1 + 4 >> 2];
            $14_1 = Math_fround($14_1 + Math_fround($7_1 * $7_1));
            $7_1 = HEAPF32[$10_1 + 8 >> 2];
            $14_1 = Math_fround($14_1 + Math_fround($7_1 * $7_1));
            $7_1 = HEAPF32[$10_1 + 12 >> 2];
            $14_1 = Math_fround($14_1 + Math_fround($7_1 * $7_1));
            $10_1 = $10_1 + 16 | 0;
            $11_1 = $11_1 + 4 | 0;
            if (($36_1 | 0) != ($11_1 | 0)) {
             continue
            }
            break;
           };
           if (!$19_1) {
            break block9
           }
          }
          $10_1 = $26_1 + ($11_1 << 2) | 0;
          $11_1 = $19_1;
          while (1) {
           $7_1 = HEAPF32[$10_1 >> 2];
           $14_1 = Math_fround($14_1 + Math_fround($7_1 * $7_1));
           $10_1 = $10_1 + 4 | 0;
           $11_1 = $11_1 - 1 | 0;
           if ($11_1) {
            continue
           }
           break;
          };
         }
         $7_1 = Math_fround($14_1 / $13_1);
         $12_1 = 0;
         $10_1 = $16_1;
         $11_1 = $26_1;
         while (1) {
          HEAPF32[$10_1 >> 2] = HEAPF32[$11_1 >> 2] + Math_fround($7_1 * HEAPF32[$10_1 >> 2]);
          $49_1 = $10_1 + 4 | 0;
          HEAPF32[$49_1 >> 2] = HEAPF32[$11_1 + 4 >> 2] + Math_fround($7_1 * HEAPF32[$49_1 >> 2]);
          $10_1 = $10_1 + 8 | 0;
          $11_1 = $11_1 + 8 | 0;
          $12_1 = $12_1 + 2 | 0;
          if (($47_1 | 0) != ($12_1 | 0)) {
           continue
          }
          break;
         };
         if ($44_1) {
          $10_1 = $12_1 << 2;
          $11_1 = $10_1 + $16_1 | 0;
          HEAPF32[$11_1 >> 2] = HEAPF32[$10_1 + $26_1 >> 2] + Math_fround($7_1 * HEAPF32[$11_1 >> 2]);
         }
         $70($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $16_1, $18_1, $29_1, $18_1);
         $12_1 = 0;
         $7_1 = Math_fround(-0.0);
         block10 : {
          if (!$39_1) {
           $10_1 = $16_1;
           $11_1 = $29_1;
           while (1) {
            $7_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 + Math_fround(HEAPF32[$10_1 >> 2] * HEAPF32[$11_1 >> 2])) + Math_fround(HEAPF32[$10_1 + 4 >> 2] * HEAPF32[$11_1 + 4 >> 2])) + Math_fround(HEAPF32[$10_1 + 8 >> 2] * HEAPF32[$11_1 + 8 >> 2])) + Math_fround(HEAPF32[$10_1 + 12 >> 2] * HEAPF32[$11_1 + 12 >> 2]));
            $10_1 = $10_1 + 16 | 0;
            $11_1 = $11_1 + 16 | 0;
            $12_1 = $12_1 + 4 | 0;
            if (($36_1 | 0) != ($12_1 | 0)) {
             continue
            }
            break;
           };
           if (!$19_1) {
            break block10
           }
          }
          $11_1 = $12_1 << 2;
          $10_1 = $11_1 + $16_1 | 0;
          $11_1 = $11_1 + $29_1 | 0;
          $12_1 = $19_1;
          while (1) {
           $7_1 = Math_fround($7_1 + Math_fround(HEAPF32[$10_1 >> 2] * HEAPF32[$11_1 >> 2]));
           $10_1 = $10_1 + 4 | 0;
           $11_1 = $11_1 + 4 | 0;
           $12_1 = $12_1 - 1 | 0;
           if ($12_1) {
            continue
           }
           break;
          };
         }
         if (!($9_1 < $14_1)) {
          break block8
         }
         $50_1 = $50_1 + 1 | 0;
         if ($50_1 >>> 0 >= $8_1 >>> 0) {
          break block8
         }
         $13_1 = $14_1;
         if ($7_1 > Math_fround(9.999999682655225e-21)) {
          continue
         }
         break;
        };
        break block8;
       }
       break block3;
      }
      $8($16_1, $3_1, 1054788);
      wasm2js_trap();
     }
     $8($26_1, $3_1, 1054804);
     wasm2js_trap();
    }
    $8($10_1, $18_1, 1054820);
    wasm2js_trap();
   }
   block16 : {
    block15 : {
     block14 : {
      block13 : {
       block12 : {
        block11 : {
         $8_1 = Math_imul($3_1, 12);
         $36_1 = $12($8_1);
         if ($36_1) {
          $39_1 = $12($8_1);
          if (!$39_1) {
           break block11
          }
          $47_1 = Math_imul($1_1, 3) + 3 | 0;
          $10_1 = 0;
          $11_1 = $43_1;
          while (1) {
           $1_1 = $10_1 + 3 | 0;
           if (($1_1 | 0) == ($47_1 | 0)) {
            break block12
           }
           $12_1 = HEAP32[$0_1 >> 2];
           if ($12_1 >>> 0 >= $3_1 >>> 0) {
            break block13
           }
           $19_1 = HEAP32[$0_1 + 4 >> 2];
           if ($19_1 >>> 0 >= $3_1 >>> 0) {
            break block14
           }
           $7_1 = HEAPF32[$11_1 + 8 >> 2];
           $9_1 = HEAPF32[$11_1 + 4 >> 2];
           $44_1 = Math_imul($12_1, 12);
           $10_1 = $44_1 + $36_1 | 0;
           $13_1 = HEAPF32[$11_1 >> 2];
           HEAPF32[$10_1 >> 2] = $13_1 + HEAPF32[$10_1 >> 2];
           HEAPF32[$10_1 + 4 >> 2] = $9_1 + HEAPF32[$10_1 + 4 >> 2];
           $38_1 = Math_imul($19_1, 144) + $2_1 | 0;
           $30_1 = HEAPF32[$38_1 + 124 >> 2];
           $32_1 = HEAPF32[$0_1 + 20 >> 2];
           $14_1 = HEAPF32[$38_1 + 128 >> 2];
           $31_1 = HEAPF32[$0_1 + 28 >> 2];
           $20_1 = HEAPF32[$38_1 + 132 >> 2];
           $24_1 = HEAPF32[$0_1 + 24 >> 2];
           $23_1 = HEAPF32[$38_1 + 136 >> 2];
           $12_1 = Math_imul($12_1, 144) + $2_1 | 0;
           $33_1 = HEAPF32[$12_1 + 124 >> 2];
           $27_1 = HEAPF32[$0_1 + 8 >> 2];
           $15_1 = HEAPF32[$12_1 + 128 >> 2];
           $37_1 = HEAPF32[$0_1 + 16 >> 2];
           $17_1 = HEAPF32[$12_1 + 132 >> 2];
           $21_1 = HEAPF32[$0_1 + 12 >> 2];
           $22_1 = HEAPF32[$12_1 + 136 >> 2];
           HEAPF32[$10_1 + 8 >> 2] = $7_1 + HEAPF32[$10_1 + 8 >> 2];
           $10_1 = $39_1 + $44_1 | 0;
           $34_1 = Math_fround(Math_fround($27_1 * $22_1) - Math_fround($37_1 * $15_1));
           $34_1 = Math_fround($34_1 + $34_1);
           $25_1 = Math_fround($21_1 + Math_fround($33_1 * $34_1));
           $35_1 = Math_fround(Math_fround($37_1 * $17_1) - Math_fround($21_1 * $22_1));
           $35_1 = Math_fround($35_1 + $35_1);
           $21_1 = Math_fround(Math_fround($15_1 * $21_1) - Math_fround($17_1 * $27_1));
           $21_1 = Math_fround($21_1 + $21_1);
           $25_1 = Math_fround($25_1 + Math_fround(Math_fround($22_1 * $35_1) - Math_fround($15_1 * $21_1)));
           $15_1 = Math_fround(Math_fround($37_1 + Math_fround($33_1 * $21_1)) + Math_fround(Math_fround($15_1 * $34_1) - Math_fround($17_1 * $35_1)));
           HEAPF32[$10_1 >> 2] = Math_fround(Math_fround($7_1 * $25_1) - Math_fround($9_1 * $15_1)) + HEAPF32[$10_1 >> 2];
           $37_1 = Math_fround($13_1 * $15_1);
           $15_1 = Math_fround(Math_fround($27_1 + Math_fround($33_1 * $35_1)) + Math_fround(Math_fround($17_1 * $21_1) - Math_fround($22_1 * $34_1)));
           HEAPF32[$10_1 + 4 >> 2] = Math_fround($37_1 - Math_fround($7_1 * $15_1)) + HEAPF32[$10_1 + 4 >> 2];
           HEAPF32[$10_1 + 8 >> 2] = Math_fround(Math_fround($9_1 * $15_1) - Math_fround($13_1 * $25_1)) + HEAPF32[$10_1 + 8 >> 2];
           $12_1 = Math_imul($19_1, 12);
           $10_1 = $12_1 + $36_1 | 0;
           HEAPF32[$10_1 >> 2] = HEAPF32[$10_1 >> 2] - $13_1;
           HEAPF32[$10_1 + 4 >> 2] = HEAPF32[$10_1 + 4 >> 2] - $9_1;
           HEAPF32[$10_1 + 8 >> 2] = HEAPF32[$10_1 + 8 >> 2] - $7_1;
           $10_1 = $12_1 + $39_1 | 0;
           $15_1 = Math_fround(Math_fround($23_1 * $32_1) - Math_fround($14_1 * $31_1));
           $15_1 = Math_fround($15_1 + $15_1);
           $17_1 = Math_fround(Math_fround($20_1 * $31_1) - Math_fround($23_1 * $24_1));
           $17_1 = Math_fround($17_1 + $17_1);
           $22_1 = Math_fround(Math_fround($14_1 * $24_1) - Math_fround($20_1 * $32_1));
           $22_1 = Math_fround($22_1 + $22_1);
           $24_1 = Math_fround(Math_fround($24_1 + Math_fround($30_1 * $15_1)) + Math_fround(Math_fround($23_1 * $17_1) - Math_fround($14_1 * $22_1)));
           $14_1 = Math_fround(Math_fround($31_1 + Math_fround($30_1 * $22_1)) + Math_fround(Math_fround($14_1 * $15_1) - Math_fround($20_1 * $17_1)));
           HEAPF32[$10_1 >> 2] = HEAPF32[$10_1 >> 2] - Math_fround(Math_fround($7_1 * $24_1) - Math_fround($9_1 * $14_1));
           $21_1 = $7_1;
           $7_1 = Math_fround(Math_fround($32_1 + Math_fround($30_1 * $17_1)) + Math_fround(Math_fround($20_1 * $22_1) - Math_fround($23_1 * $15_1)));
           HEAPF32[$10_1 + 4 >> 2] = HEAPF32[$10_1 + 4 >> 2] - Math_fround(Math_fround($13_1 * $14_1) - Math_fround($21_1 * $7_1));
           HEAPF32[$10_1 + 8 >> 2] = HEAPF32[$10_1 + 8 >> 2] - Math_fround(Math_fround($9_1 * $7_1) - Math_fround($13_1 * $24_1));
           $11_1 = $11_1 + 12 | 0;
           $10_1 = $1_1;
           $0_1 = $0_1 + 48 | 0;
           if (($48_1 | 0) != ($0_1 | 0)) {
            continue
           }
           break;
          };
          $7_1 = Math_fround($6_1 * Math_fround(.5));
          $10_1 = Math_imul($3_1, 144);
          $12_1 = 0;
          $19_1 = 0;
          $11_1 = 0;
          while (1) {
           $0_1 = $2_1 + $12_1 | 0;
           $9_1 = HEAPF32[$0_1 + 40 >> 2];
           if (!($9_1 <= Math_fround(0.0))) {
            if ($3_1 >>> 0 <= $11_1 >>> 0) {
             break block15
            }
            $18_1 = $0_1 + 112 | 0;
            $1_1 = $19_1 + $36_1 | 0;
            HEAPF32[$18_1 >> 2] = Math_fround($6_1 * Math_fround($9_1 * HEAPF32[$1_1 >> 2])) + HEAPF32[$18_1 >> 2];
            $18_1 = $0_1 + 116 | 0;
            HEAPF32[$18_1 >> 2] = Math_fround($6_1 * Math_fround($9_1 * HEAPF32[$1_1 + 4 >> 2])) + HEAPF32[$18_1 >> 2];
            $18_1 = $0_1 + 120 | 0;
            HEAPF32[$18_1 >> 2] = Math_fround($6_1 * Math_fround($9_1 * HEAPF32[$1_1 + 8 >> 2])) + HEAPF32[$18_1 >> 2];
            if ($5_1 >>> 0 <= $11_1 >>> 0) {
             break block16
            }
            $22_1 = Math_fround(0.0);
            $30_1 = Math_fround(1.0);
            $32_1 = Math_fround(0.0);
            $31_1 = Math_fround(0.0);
            $18_1 = $0_1 + 136 | 0;
            $9_1 = HEAPF32[$18_1 >> 2];
            $38_1 = $0_1 + 124 | 0;
            $13_1 = HEAPF32[$38_1 >> 2];
            $1_1 = $19_1 + $39_1 | 0;
            $20_1 = HEAPF32[$1_1 >> 2];
            $17_1 = HEAPF32[$1_1 + 4 >> 2];
            $24_1 = HEAPF32[$1_1 + 8 >> 2];
            $23_1 = Math_fround(Math_fround(Math_fround($20_1 * HEAPF32[$4_1 + 24 >> 2]) + Math_fround($17_1 * HEAPF32[$4_1 + 28 >> 2])) + Math_fround($24_1 * HEAPF32[$4_1 + 32 >> 2]));
            $15_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$4_1 >> 2] * $20_1) + Math_fround(HEAPF32[$4_1 + 4 >> 2] * $17_1)) + Math_fround(HEAPF32[$4_1 + 8 >> 2] * $24_1));
            $1_1 = $0_1 + 132 | 0;
            $14_1 = HEAPF32[$1_1 >> 2];
            $17_1 = Math_fround(Math_fround(Math_fround($20_1 * HEAPF32[$4_1 + 12 >> 2]) + Math_fround($17_1 * HEAPF32[$4_1 + 16 >> 2])) + Math_fround($24_1 * HEAPF32[$4_1 + 20 >> 2]));
            $0_1 = $0_1 + 128 | 0;
            $20_1 = HEAPF32[$0_1 >> 2];
            $24_1 = Math_fround($9_1 + Math_fround($7_1 * Math_fround(Math_fround($13_1 * $23_1) + Math_fround(Math_fround(Math_fround($15_1 * $14_1) + Math_fround($9_1 * Math_fround(0.0))) - Math_fround($17_1 * $20_1)))));
            $33_1 = Math_fround($13_1 + Math_fround($7_1 * Math_fround(Math_fround(Math_fround(Math_fround($13_1 * Math_fround(0.0)) - Math_fround($15_1 * $20_1)) - Math_fround($17_1 * $14_1)) - Math_fround($23_1 * $9_1))));
            $27_1 = Math_fround($20_1 + Math_fround($7_1 * Math_fround(Math_fround(Math_fround(Math_fround($15_1 * $13_1) + Math_fround($20_1 * Math_fround(0.0))) + Math_fround($17_1 * $9_1)) - Math_fround($23_1 * $14_1))));
            $13_1 = Math_fround($14_1 + Math_fround($7_1 * Math_fround(Math_fround($20_1 * $23_1) + Math_fround(Math_fround($17_1 * $13_1) + Math_fround(Math_fround($14_1 * Math_fround(0.0)) - Math_fround($15_1 * $9_1))))));
            $9_1 = Math_fround(Math_sqrt(Math_fround(Math_fround($24_1 * $24_1) + Math_fround(Math_fround(Math_fround($33_1 * $33_1) + Math_fround($27_1 * $27_1)) + Math_fround($13_1 * $13_1)))));
            if (!($9_1 < Math_fround(9.999999960041972e-13))) {
             $9_1 = Math_fround(Math_fround(1.0) / $9_1);
             $31_1 = Math_fround($24_1 * $9_1);
             $32_1 = Math_fround($13_1 * $9_1);
             $30_1 = Math_fround($33_1 * $9_1);
             $22_1 = Math_fround($27_1 * $9_1);
            }
            HEAPF32[$0_1 >> 2] = $22_1;
            HEAPF32[$38_1 >> 2] = $30_1;
            HEAPF32[$1_1 >> 2] = $32_1;
            HEAPF32[$18_1 >> 2] = $31_1;
           }
           $11_1 = $11_1 + 1 | 0;
           $19_1 = $19_1 + 12 | 0;
           $4_1 = $4_1 + 36 | 0;
           $12_1 = $12_1 + 144 | 0;
           if (($10_1 | 0) != ($12_1 | 0)) {
            continue
           }
           break;
          };
          $21($39_1, $8_1);
          $21($36_1, $8_1);
          $21($29_1, $28_1);
          $21($16_1, $28_1);
          $21($26_1, $28_1);
          $21($43_1, $28_1);
          $21($40_1, $28_1);
          return;
         }
         $1(4);
         wasm2js_trap();
        }
        $1(4);
        wasm2js_trap();
       }
       $8($10_1, $18_1, 1054836);
       wasm2js_trap();
      }
      $8($12_1, $3_1, 1054852);
      wasm2js_trap();
     }
     $8($19_1, $3_1, 1054868);
     wasm2js_trap();
    }
    $8($11_1, $3_1, 1054884);
    wasm2js_trap();
   }
   $8($11_1, $5_1, 1054900);
   wasm2js_trap();
  }
  $1(4);
  wasm2js_trap();
 }
 
 function $66($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  HEAP32[$6_1 + 12 >> 2] = 0;
  HEAP32[$6_1 + 4 >> 2] = 0;
  HEAP32[$6_1 + 8 >> 2] = 4;
  $71($0_1, $6_1 + 4 | 0, $1_1);
  if ($2_1) {
   $11_1 = HEAP32[$0_1 + 4 >> 2];
   $9_1 = HEAP32[$0_1 + 8 >> 2];
   while (1) {
    block : {
     block1 : {
      if (($4_1 | 0) != ($7_1 | 0)) {
       $0_1 = HEAP32[$3_1 + 4 >> 2];
       $5_1 = HEAP32[$3_1 >> 2];
       if ($5_1 >>> 0 >= $1_1 >>> 0) {
        break block
       }
       if ($5_1 >>> 0 >= $9_1 >>> 0) {
        break block1
       }
       $8_1 = Math_imul($5_1, 12) + $11_1 | 0;
       $10_1 = HEAP32[$8_1 + 8 >> 2];
       if (($10_1 | 0) == HEAP32[$8_1 >> 2]) {
        $18($8_1)
       }
       HEAP32[HEAP32[$8_1 + 4 >> 2] + ($10_1 << 2) >> 2] = $7_1;
       HEAP32[$8_1 + 8 >> 2] = $10_1 + 1;
       break block;
      }
      $8($4_1, $4_1, 1053992);
      wasm2js_trap();
     }
     $8($5_1, $9_1, 1053960);
     wasm2js_trap();
    }
    block2 : {
     if ($0_1 >>> 0 >= $1_1 >>> 0) {
      break block2
     }
     if (($0_1 | 0) == ($5_1 | 0)) {
      break block2
     }
     if ($0_1 >>> 0 < $9_1 >>> 0) {
      $0_1 = Math_imul($0_1, 12) + $11_1 | 0;
      $5_1 = HEAP32[$0_1 + 8 >> 2];
      if (($5_1 | 0) == HEAP32[$0_1 >> 2]) {
       $18($0_1)
      }
      HEAP32[HEAP32[$0_1 + 4 >> 2] + ($5_1 << 2) >> 2] = $7_1;
      HEAP32[$0_1 + 8 >> 2] = $5_1 + 1;
      break block2;
     }
     $8($0_1, $9_1, 1053976);
     wasm2js_trap();
    }
    $3_1 = $3_1 + 48 | 0;
    $7_1 = $7_1 + 1 | 0;
    if (($7_1 | 0) != ($2_1 | 0)) {
     continue
    }
    break;
   };
  }
  global$0 = $6_1 + 16 | 0;
 }
 
 function $67($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  HEAP32[$6_1 + 12 >> 2] = 0;
  HEAP32[$6_1 + 4 >> 2] = 0;
  HEAP32[$6_1 + 8 >> 2] = 4;
  $71($0_1, $6_1 + 4 | 0, $1_1);
  if ($2_1) {
   $11_1 = HEAP32[$0_1 + 4 >> 2];
   $9_1 = HEAP32[$0_1 + 8 >> 2];
   while (1) {
    block : {
     block1 : {
      if (($4_1 | 0) != ($7_1 | 0)) {
       $0_1 = HEAP32[$3_1 + 4 >> 2];
       $5_1 = HEAP32[$3_1 >> 2];
       if ($5_1 >>> 0 >= $1_1 >>> 0) {
        break block
       }
       if ($5_1 >>> 0 >= $9_1 >>> 0) {
        break block1
       }
       $8_1 = Math_imul($5_1, 12) + $11_1 | 0;
       $10_1 = HEAP32[$8_1 + 8 >> 2];
       if (($10_1 | 0) == HEAP32[$8_1 >> 2]) {
        $18($8_1)
       }
       HEAP32[HEAP32[$8_1 + 4 >> 2] + ($10_1 << 2) >> 2] = $7_1;
       HEAP32[$8_1 + 8 >> 2] = $10_1 + 1;
       break block;
      }
      $8($4_1, $4_1, 1054008);
      wasm2js_trap();
     }
     $8($5_1, $9_1, 1053960);
     wasm2js_trap();
    }
    block2 : {
     if ($0_1 >>> 0 >= $1_1 >>> 0) {
      break block2
     }
     if (($0_1 | 0) == ($5_1 | 0)) {
      break block2
     }
     if ($0_1 >>> 0 < $9_1 >>> 0) {
      $0_1 = Math_imul($0_1, 12) + $11_1 | 0;
      $5_1 = HEAP32[$0_1 + 8 >> 2];
      if (($5_1 | 0) == HEAP32[$0_1 >> 2]) {
       $18($0_1)
      }
      HEAP32[HEAP32[$0_1 + 4 >> 2] + ($5_1 << 2) >> 2] = $7_1;
      HEAP32[$0_1 + 8 >> 2] = $5_1 + 1;
      break block2;
     }
     $8($0_1, $9_1, 1053976);
     wasm2js_trap();
    }
    $3_1 = $3_1 + 84 | 0;
    $7_1 = $7_1 + 1 | 0;
    if (($7_1 | 0) != ($2_1 | 0)) {
     continue
    }
    break;
   };
  }
  global$0 = $6_1 + 16 | 0;
 }
 
 function $68($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1) {
  var $9_1 = Math_fround(0), $10_1 = 0, $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = 0, $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = 0, $28_1 = Math_fround(0), $29_1 = Math_fround(0), $30_1 = 0, $31_1 = Math_fround(0), $32_1 = Math_fround(0), $33_1 = Math_fround(0), $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = Math_fround(0), $39_1 = Math_fround(0), $40_1 = 0, $41_1 = Math_fround(0), $42_1 = 0, $43_1 = 0, $44_1 = Math_fround(0), $45_1 = Math_fround(0), $46_1 = Math_fround(0), $47_1 = 0, $48_1 = Math_fround(0), $49_1 = Math_fround(0), $50_1 = Math_fround(0), $51_1 = Math_fround(0), $52_1 = Math_fround(0), $53_1 = Math_fround(0), $54_1 = Math_fround(0), $55_1 = Math_fround(0), $56_1 = Math_fround(0), $57_1 = Math_fround(0), $58_1 = Math_fround(0), $59_1 = 0;
  $37_1 = global$0 - 16 | 0;
  global$0 = $37_1;
  block1 : {
   block : {
    if (!$2_1) {
     HEAP32[$0_1 + 8 >> 2] = 0;
     HEAP32[$0_1 >> 2] = 0;
     HEAP32[$0_1 + 4 >> 2] = 4;
     break block;
    }
    $42_1 = Math_imul($2_1, 12);
    $43_1 = $12($42_1);
    if (!$43_1) {
     break block1
    }
    HEAP32[$0_1 + 8 >> 2] = $2_1;
    HEAP32[$0_1 + 4 >> 2] = $43_1;
    HEAP32[$0_1 >> 2] = $2_1;
    $0_1 = 0;
    while (1) {
     $30_1 = Math_imul($0_1, 48) + $1_1 | 0;
     HEAP32[$37_1 + 12 >> 2] = HEAP32[$30_1 + 4 >> 2];
     $59_1 = HEAP32[$30_1 >> 2];
     HEAP32[$37_1 + 8 >> 2] = $59_1;
     $42_1 = $0_1 + 1 | 0;
     $34_1 = Math_imul($0_1, 12) + $43_1 | 0;
     $40_1 = 0;
     while (1) {
      block2 : {
       $24_1 = HEAP32[($37_1 + 8 | 0) + $40_1 >> 2];
       if ($24_1 >>> 0 >= $4_1 >>> 0) {
        break block2
       }
       block5 : {
        block4 : {
         if ($6_1 >>> 0 > $24_1 >>> 0) {
          $10_1 = Math_imul($24_1, 144) + $3_1 | 0;
          block3 : {
           if (($24_1 | 0) != ($59_1 | 0)) {
            $20_1 = HEAPF32[$10_1 + 128 >> 2];
            $26_1 = HEAPF32[$30_1 + 24 >> 2];
            $25_1 = HEAPF32[$10_1 + 132 >> 2];
            $14_1 = HEAPF32[$30_1 + 20 >> 2];
            $11_1 = Math_fround(Math_fround($20_1 * $26_1) - Math_fround($25_1 * $14_1));
            $21_1 = Math_fround($11_1 + $11_1);
            $11_1 = HEAPF32[$10_1 + 136 >> 2];
            $9_1 = HEAPF32[$30_1 + 28 >> 2];
            $17_1 = Math_fround(Math_fround($11_1 * $14_1) - Math_fround($20_1 * $9_1));
            $16_1 = Math_fround($17_1 + $17_1);
            break block3;
           }
           $20_1 = HEAPF32[$10_1 + 128 >> 2];
           $26_1 = HEAPF32[$30_1 + 12 >> 2];
           $25_1 = HEAPF32[$10_1 + 132 >> 2];
           $14_1 = HEAPF32[$30_1 + 8 >> 2];
           $11_1 = Math_fround(Math_fround($20_1 * $26_1) - Math_fround($25_1 * $14_1));
           $21_1 = Math_fround($11_1 + $11_1);
           $11_1 = HEAPF32[$10_1 + 136 >> 2];
           $9_1 = HEAPF32[$30_1 + 16 >> 2];
           $17_1 = Math_fround(Math_fround($11_1 * $14_1) - Math_fround($20_1 * $9_1));
           $16_1 = Math_fround($17_1 + $17_1);
          }
          $17_1 = HEAPF32[$10_1 + 124 >> 2];
          $12_1 = Math_fround($9_1 + Math_fround($17_1 * $21_1));
          $9_1 = Math_fround(Math_fround($25_1 * $9_1) - Math_fround($11_1 * $26_1));
          $18_1 = Math_fround($9_1 + $9_1);
          $9_1 = Math_fround($12_1 + Math_fround(Math_fround($20_1 * $16_1) - Math_fround($25_1 * $18_1)));
          if ($8_1 >>> 0 <= $24_1 >>> 0) {
           break block4
          }
          $35_1 = Math_imul($24_1, 12) + $7_1 | 0;
          $36_1 = HEAP32[$35_1 + 8 >> 2];
          if (!$36_1) {
           break block2
          }
          $27_1 = Math_imul($24_1, 36) + $5_1 | 0;
          $36_1 = $36_1 << 2;
          $35_1 = HEAP32[$35_1 + 4 >> 2];
          $31_1 = Math_fround(Math_fround($14_1 + Math_fround($17_1 * $18_1)) + Math_fround(Math_fround($25_1 * $21_1) - Math_fround($11_1 * $16_1)));
          $14_1 = Math_fround($31_1 * Math_fround(0.0));
          $32_1 = Math_fround(Math_fround($26_1 + Math_fround($17_1 * $16_1)) + Math_fround(Math_fround($11_1 * $18_1) - Math_fround($20_1 * $21_1)));
          $16_1 = Math_fround($32_1 * Math_fround(0.0));
          $26_1 = Math_fround($14_1 - $16_1);
          $18_1 = Math_fround($9_1 * Math_fround(0.0));
          $44_1 = Math_fround($18_1 - $14_1);
          $45_1 = Math_fround($16_1 - $18_1);
          $41_1 = HEAPF32[$10_1 + 40 >> 2];
          $21_1 = Math_fround($41_1 * Math_fround(0.0));
          $46_1 = Math_fround($18_1 - $31_1);
          $18_1 = Math_fround($32_1 - $18_1);
          $31_1 = Math_fround($31_1 - $16_1);
          $16_1 = Math_fround($16_1 - $9_1);
          $32_1 = Math_fround($14_1 - $32_1);
          $14_1 = Math_fround($9_1 - $14_1);
          while (1) {
           $10_1 = HEAP32[$35_1 >> 2];
           if (($10_1 | 0) != ($0_1 | 0)) {
            if ($2_1 >>> 0 <= $10_1 >>> 0) {
             break block5
            }
            $10_1 = Math_imul($10_1, 48) + $1_1 | 0;
            $47_1 = HEAP32[$10_1 >> 2] == ($24_1 | 0);
            $9_1 = HEAPF32[($47_1 ? 12 : 24) + $10_1 >> 2];
            $19_1 = HEAPF32[$10_1 + ($47_1 ? 8 : 20) >> 2];
            $13_1 = HEAPF32[$10_1 + ($47_1 ? 16 : 28) >> 2];
            $15_1 = Math_fround(Math_fround($11_1 * $19_1) - Math_fround($20_1 * $13_1));
            $15_1 = Math_fround($15_1 + $15_1);
            $28_1 = Math_fround($9_1 + Math_fround($17_1 * $15_1));
            $12_1 = Math_fround(Math_fround($25_1 * $13_1) - Math_fround($11_1 * $9_1));
            $12_1 = Math_fround($12_1 + $12_1);
            $9_1 = Math_fround(Math_fround($20_1 * $9_1) - Math_fround($25_1 * $19_1));
            $22_1 = Math_fround($9_1 + $9_1);
            $33_1 = Math_fround($28_1 + Math_fround(Math_fround($11_1 * $12_1) - Math_fround($20_1 * $22_1)));
            $9_1 = Math_fround($33_1 * Math_fround(0.0));
            $23_1 = Math_fround(Math_fround($13_1 + Math_fround($17_1 * $22_1)) + Math_fround(Math_fround($20_1 * $15_1) - Math_fround($25_1 * $12_1)));
            $13_1 = Math_fround($23_1 * Math_fround(0.0));
            $28_1 = Math_fround($9_1 - $13_1);
            $48_1 = HEAPF32[$27_1 >> 2];
            $49_1 = HEAPF32[$27_1 + 4 >> 2];
            $15_1 = Math_fround(Math_fround($19_1 + Math_fround($17_1 * $12_1)) + Math_fround(Math_fround($25_1 * $22_1) - Math_fround($11_1 * $15_1)));
            $19_1 = Math_fround($15_1 * Math_fround(0.0));
            $12_1 = Math_fround($23_1 - $19_1);
            $22_1 = Math_fround($19_1 - $33_1);
            $50_1 = HEAPF32[$27_1 + 8 >> 2];
            $51_1 = Math_fround(Math_fround(Math_fround($28_1 * $48_1) + Math_fround($49_1 * $12_1)) + Math_fround($22_1 * $50_1));
            $52_1 = HEAPF32[$27_1 + 12 >> 2];
            $53_1 = HEAPF32[$27_1 + 16 >> 2];
            $54_1 = HEAPF32[$27_1 + 20 >> 2];
            $55_1 = Math_fround(Math_fround(Math_fround($28_1 * $52_1) + Math_fround($12_1 * $53_1)) + Math_fround($22_1 * $54_1));
            $29_1 = $28_1;
            $28_1 = HEAPF32[$27_1 + 24 >> 2];
            $38_1 = $12_1;
            $12_1 = HEAPF32[$27_1 + 28 >> 2];
            $39_1 = $22_1;
            $22_1 = HEAPF32[$27_1 + 32 >> 2];
            $38_1 = Math_fround(Math_fround(Math_fround($29_1 * $28_1) + Math_fround($38_1 * $12_1)) + Math_fround($39_1 * $22_1));
            $39_1 = HEAPF32[$10_1 + 36 >> 2];
            $23_1 = Math_fround($9_1 - $23_1);
            $29_1 = Math_fround($13_1 - $19_1);
            $56_1 = Math_fround($15_1 - $9_1);
            $57_1 = Math_fround(Math_fround(Math_fround($23_1 * $48_1) + Math_fround($49_1 * $29_1)) + Math_fround($56_1 * $50_1));
            $58_1 = Math_fround(Math_fround(Math_fround($23_1 * $52_1) + Math_fround($29_1 * $53_1)) + Math_fround($56_1 * $54_1));
            $23_1 = Math_fround(Math_fround(Math_fround($23_1 * $28_1) + Math_fround($29_1 * $12_1)) + Math_fround($56_1 * $22_1));
            $29_1 = HEAPF32[$10_1 + 40 >> 2];
            $33_1 = Math_fround($33_1 - $13_1);
            $13_1 = Math_fround($13_1 - $15_1);
            $9_1 = Math_fround($19_1 - $9_1);
            $19_1 = Math_fround(Math_fround(Math_fround($33_1 * $48_1) + Math_fround($49_1 * $13_1)) + Math_fround($9_1 * $50_1));
            $15_1 = Math_fround(Math_fround(Math_fround($33_1 * $52_1) + Math_fround($13_1 * $53_1)) + Math_fround($9_1 * $54_1));
            $9_1 = Math_fround(Math_fround(Math_fround($33_1 * $28_1) + Math_fround($13_1 * $12_1)) + Math_fround($9_1 * $22_1));
            $13_1 = HEAPF32[$10_1 + 44 >> 2];
            HEAPF32[$34_1 >> 2] = HEAPF32[$34_1 >> 2] + Math_fround(Math_fround(Math_fround(Math_fround($41_1 + Math_fround(Math_fround(Math_fround($45_1 * $51_1) + Math_fround($14_1 * $55_1)) + Math_fround($32_1 * $38_1))) * $39_1) + Math_fround(Math_fround($21_1 + Math_fround(Math_fround(Math_fround($45_1 * $57_1) + Math_fround($14_1 * $58_1)) + Math_fround($32_1 * $23_1))) * $29_1)) + Math_fround(Math_fround($21_1 + Math_fround(Math_fround(Math_fround($45_1 * $19_1) + Math_fround($14_1 * $15_1)) + Math_fround($32_1 * $9_1))) * $13_1));
            HEAPF32[$34_1 + 4 >> 2] = HEAPF32[$34_1 + 4 >> 2] + Math_fround(Math_fround(Math_fround($39_1 * Math_fround($21_1 + Math_fround(Math_fround(Math_fround($16_1 * $51_1) + Math_fround($44_1 * $55_1)) + Math_fround($31_1 * $38_1)))) + Math_fround($29_1 * Math_fround($41_1 + Math_fround(Math_fround(Math_fround($16_1 * $57_1) + Math_fround($44_1 * $58_1)) + Math_fround($31_1 * $23_1))))) + Math_fround($13_1 * Math_fround($21_1 + Math_fround(Math_fround(Math_fround($16_1 * $19_1) + Math_fround($44_1 * $15_1)) + Math_fround($31_1 * $9_1)))));
            HEAPF32[$34_1 + 8 >> 2] = HEAPF32[$34_1 + 8 >> 2] + Math_fround(Math_fround(Math_fround($39_1 * Math_fround($21_1 + Math_fround(Math_fround(Math_fround($18_1 * $51_1) + Math_fround($46_1 * $55_1)) + Math_fround($26_1 * $38_1)))) + Math_fround($29_1 * Math_fround($21_1 + Math_fround(Math_fround(Math_fround($18_1 * $57_1) + Math_fround($46_1 * $58_1)) + Math_fround($26_1 * $23_1))))) + Math_fround($13_1 * Math_fround($41_1 + Math_fround(Math_fround(Math_fround($18_1 * $19_1) + Math_fround($46_1 * $15_1)) + Math_fround($26_1 * $9_1)))));
           }
           $35_1 = $35_1 + 4 | 0;
           $36_1 = $36_1 - 4 | 0;
           if ($36_1) {
            continue
           }
           break;
          };
          break block2;
         }
         $8($24_1, $6_1, 1054452);
         wasm2js_trap();
        }
        $8($24_1, $8_1, 1054468);
        wasm2js_trap();
       }
       $8($10_1, $2_1, 1054484);
       wasm2js_trap();
      }
      $40_1 = $40_1 + 4 | 0;
      if (($40_1 | 0) != 8) {
       continue
      }
      break;
     };
     $0_1 = $42_1;
     if (($2_1 | 0) != ($0_1 | 0)) {
      continue
     }
     break;
    };
   }
   global$0 = $37_1 + 16 | 0;
   return;
  }
  $1(4);
  wasm2js_trap();
 }
 
 function $69($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1) {
  var $9_1 = 0, $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = 0, $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = 0, $28_1 = Math_fround(0), $29_1 = Math_fround(0), $30_1 = Math_fround(0), $31_1 = Math_fround(0), $32_1 = Math_fround(0), $33_1 = Math_fround(0), $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = Math_fround(0), $37_1 = Math_fround(0), $38_1 = Math_fround(0), $39_1 = Math_fround(0), $40_1 = Math_fround(0), $41_1 = Math_fround(0), $42_1 = Math_fround(0), $43_1 = Math_fround(0), $44_1 = Math_fround(0), $45_1 = Math_fround(0), $46_1 = Math_fround(0), $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = 0, $51_1 = Math_fround(0), $52_1 = Math_fround(0), $53_1 = Math_fround(0), $54_1 = Math_fround(0), $55_1 = Math_fround(0), $56_1 = Math_fround(0), $57_1 = Math_fround(0), $58_1 = Math_fround(0), $59_1 = 0, $60_1 = 0, $61_1 = 0, $62_1 = 0, $63_1 = Math_fround(0), $64_1 = Math_fround(0), $65_1 = Math_fround(0), $66_1 = Math_fround(0), $67_1 = Math_fround(0), $68_1 = Math_fround(0), $69_1 = 0;
  $50_1 = global$0 - 16 | 0;
  global$0 = $50_1;
  block1 : {
   block : {
    if (!$2_1) {
     HEAP32[$0_1 + 8 >> 2] = 0;
     HEAP32[$0_1 >> 2] = 0;
     HEAP32[$0_1 + 4 >> 2] = 4;
     break block;
    }
    $60_1 = Math_imul($2_1, 12);
    $61_1 = $12($60_1);
    if (!$61_1) {
     break block1
    }
    HEAP32[$0_1 + 8 >> 2] = $2_1;
    HEAP32[$0_1 + 4 >> 2] = $61_1;
    HEAP32[$0_1 >> 2] = $2_1;
    $0_1 = 0;
    while (1) {
     $12_1 = Math_imul($0_1, 84) + $1_1 | 0;
     HEAP32[$50_1 + 12 >> 2] = HEAP32[$12_1 + 4 >> 2];
     $69_1 = HEAP32[$12_1 >> 2];
     HEAP32[$50_1 + 8 >> 2] = $69_1;
     $60_1 = $0_1 + 1 | 0;
     $47_1 = Math_imul($0_1, 12) + $61_1 | 0;
     $59_1 = 0;
     while (1) {
      block2 : {
       $24_1 = HEAP32[($50_1 + 8 | 0) + $59_1 >> 2];
       if ($24_1 >>> 0 >= $4_1 >>> 0) {
        break block2
       }
       block5 : {
        block4 : {
         if ($6_1 >>> 0 > $24_1 >>> 0) {
          $9_1 = Math_imul($24_1, 144) + $3_1 | 0;
          block3 : {
           if (($24_1 | 0) != ($69_1 | 0)) {
            $20_1 = HEAPF32[$9_1 + 128 >> 2];
            $21_1 = HEAPF32[$12_1 + 24 >> 2];
            $25_1 = HEAPF32[$9_1 + 132 >> 2];
            $18_1 = HEAPF32[$12_1 + 20 >> 2];
            $14_1 = Math_fround(Math_fround($20_1 * $21_1) - Math_fround($25_1 * $18_1));
            $17_1 = Math_fround($14_1 + $14_1);
            $14_1 = HEAPF32[$9_1 + 136 >> 2];
            $15_1 = HEAPF32[$12_1 + 28 >> 2];
            $19_1 = Math_fround(Math_fround($14_1 * $18_1) - Math_fround($20_1 * $15_1));
            $22_1 = Math_fround($19_1 + $19_1);
            break block3;
           }
           $20_1 = HEAPF32[$9_1 + 128 >> 2];
           $21_1 = HEAPF32[$12_1 + 12 >> 2];
           $25_1 = HEAPF32[$9_1 + 132 >> 2];
           $18_1 = HEAPF32[$12_1 + 8 >> 2];
           $14_1 = Math_fround(Math_fround($20_1 * $21_1) - Math_fround($25_1 * $18_1));
           $17_1 = Math_fround($14_1 + $14_1);
           $14_1 = HEAPF32[$9_1 + 136 >> 2];
           $15_1 = HEAPF32[$12_1 + 16 >> 2];
           $19_1 = Math_fround(Math_fround($14_1 * $18_1) - Math_fround($20_1 * $15_1));
           $22_1 = Math_fround($19_1 + $19_1);
          }
          $19_1 = HEAPF32[$9_1 + 124 >> 2];
          $10_1 = Math_fround($15_1 + Math_fround($19_1 * $17_1));
          $15_1 = Math_fround(Math_fround($25_1 * $15_1) - Math_fround($14_1 * $21_1));
          $26_1 = Math_fround($15_1 + $15_1);
          $15_1 = Math_fround($10_1 + Math_fround(Math_fround($20_1 * $22_1) - Math_fround($25_1 * $26_1)));
          if ($8_1 >>> 0 <= $24_1 >>> 0) {
           break block4
          }
          $48_1 = Math_imul($24_1, 12) + $7_1 | 0;
          $49_1 = HEAP32[$48_1 + 8 >> 2];
          if (!$49_1) {
           break block2
          }
          $18_1 = Math_fround(Math_fround($18_1 + Math_fround($19_1 * $26_1)) + Math_fround(Math_fround($25_1 * $17_1) - Math_fround($14_1 * $22_1)));
          $22_1 = Math_fround(Math_fround($21_1 + Math_fround($19_1 * $22_1)) + Math_fround(Math_fround($14_1 * $26_1) - Math_fround($20_1 * $17_1)));
          $17_1 = HEAPF32[$9_1 + 40 >> 2];
          $27_1 = Math_imul($24_1, 36) + $5_1 | 0;
          $49_1 = $49_1 << 2;
          $48_1 = HEAP32[$48_1 + 4 >> 2];
          while (1) {
           $9_1 = HEAP32[$48_1 >> 2];
           if (($9_1 | 0) != ($0_1 | 0)) {
            if ($2_1 >>> 0 <= $9_1 >>> 0) {
             break block5
            }
            $21_1 = HEAPF32[$12_1 + 60 >> 2];
            $26_1 = HEAPF32[$12_1 + 56 >> 2];
            $51_1 = HEAPF32[$12_1 + 64 >> 2];
            $28_1 = HEAPF32[$12_1 + 48 >> 2];
            $29_1 = HEAPF32[$12_1 + 44 >> 2];
            $30_1 = HEAPF32[$12_1 + 52 >> 2];
            $9_1 = Math_imul($9_1, 84) + $1_1 | 0;
            $52_1 = HEAPF32[$9_1 + 40 >> 2];
            $31_1 = HEAPF32[$12_1 + 40 >> 2];
            $32_1 = HEAPF32[$12_1 + 36 >> 2];
            $36_1 = Math_fround(Math_fround($22_1 * $31_1) - Math_fround($15_1 * $32_1));
            $62_1 = HEAP32[$9_1 >> 2] == ($24_1 | 0);
            $13_1 = HEAPF32[$9_1 + ($62_1 ? 12 : 24) >> 2];
            $11_1 = HEAPF32[$9_1 + ($62_1 ? 8 : 20) >> 2];
            $10_1 = HEAPF32[$9_1 + ($62_1 ? 16 : 28) >> 2];
            $23_1 = Math_fround(Math_fround($14_1 * $11_1) - Math_fround($20_1 * $10_1));
            $16_1 = Math_fround($23_1 + $23_1);
            $33_1 = Math_fround($13_1 + Math_fround($19_1 * $16_1));
            $23_1 = Math_fround(Math_fround($25_1 * $10_1) - Math_fround($14_1 * $13_1));
            $34_1 = Math_fround($23_1 + $23_1);
            $13_1 = Math_fround(Math_fround($20_1 * $13_1) - Math_fround($25_1 * $11_1));
            $35_1 = Math_fround($13_1 + $13_1);
            $13_1 = Math_fround($33_1 + Math_fround(Math_fround($14_1 * $34_1) - Math_fround($20_1 * $35_1)));
            $10_1 = Math_fround(Math_fround($10_1 + Math_fround($19_1 * $35_1)) + Math_fround(Math_fround($20_1 * $16_1) - Math_fround($25_1 * $34_1)));
            $23_1 = HEAPF32[$9_1 + 36 >> 2];
            $33_1 = Math_fround(Math_fround($13_1 * $52_1) - Math_fround($10_1 * $23_1));
            $37_1 = HEAPF32[$27_1 >> 2];
            $38_1 = HEAPF32[$27_1 + 4 >> 2];
            $53_1 = HEAPF32[$9_1 + 32 >> 2];
            $11_1 = Math_fround(Math_fround($11_1 + Math_fround($19_1 * $34_1)) + Math_fround(Math_fround($25_1 * $35_1) - Math_fround($14_1 * $16_1)));
            $39_1 = Math_fround(Math_fround($10_1 * $53_1) - Math_fround($52_1 * $11_1));
            $40_1 = Math_fround(Math_fround($23_1 * $11_1) - Math_fround($13_1 * $53_1));
            $41_1 = HEAPF32[$27_1 + 8 >> 2];
            $63_1 = Math_fround(Math_fround(Math_fround($33_1 * $37_1) + Math_fround($38_1 * $39_1)) + Math_fround($40_1 * $41_1));
            $16_1 = HEAPF32[$12_1 + 32 >> 2];
            $42_1 = Math_fround(Math_fround($15_1 * $16_1) - Math_fround($31_1 * $18_1));
            $34_1 = HEAPF32[$9_1 + 52 >> 2];
            $35_1 = HEAPF32[$9_1 + 48 >> 2];
            $43_1 = Math_fround(Math_fround($13_1 * $34_1) - Math_fround($10_1 * $35_1));
            $54_1 = HEAPF32[$9_1 + 44 >> 2];
            $44_1 = Math_fround(Math_fround($10_1 * $54_1) - Math_fround($34_1 * $11_1));
            $55_1 = Math_fround(Math_fround($35_1 * $11_1) - Math_fround($13_1 * $54_1));
            $64_1 = Math_fround(Math_fround(Math_fround($43_1 * $37_1) + Math_fround($38_1 * $44_1)) + Math_fround($55_1 * $41_1));
            $56_1 = HEAPF32[$9_1 + 64 >> 2];
            $57_1 = HEAPF32[$9_1 + 60 >> 2];
            $65_1 = Math_fround(Math_fround($13_1 * $56_1) - Math_fround($10_1 * $57_1));
            $45_1 = Math_fround($65_1 * $37_1);
            $46_1 = $10_1;
            $10_1 = HEAPF32[$9_1 + 56 >> 2];
            $37_1 = Math_fround(Math_fround($46_1 * $10_1) - Math_fround($56_1 * $11_1));
            $11_1 = Math_fround(Math_fround($57_1 * $11_1) - Math_fround($13_1 * $10_1));
            $13_1 = Math_fround(Math_fround($45_1 + Math_fround($38_1 * $37_1)) + Math_fround($11_1 * $41_1));
            $38_1 = HEAPF32[$27_1 + 12 >> 2];
            $41_1 = HEAPF32[$27_1 + 16 >> 2];
            $66_1 = HEAPF32[$27_1 + 20 >> 2];
            $67_1 = Math_fround(Math_fround(Math_fround($33_1 * $38_1) + Math_fround($39_1 * $41_1)) + Math_fround($40_1 * $66_1));
            $68_1 = Math_fround(Math_fround($32_1 * $18_1) - Math_fround($22_1 * $16_1));
            $46_1 = $33_1;
            $33_1 = HEAPF32[$27_1 + 24 >> 2];
            $45_1 = $39_1;
            $39_1 = HEAPF32[$27_1 + 28 >> 2];
            $58_1 = $40_1;
            $40_1 = HEAPF32[$27_1 + 32 >> 2];
            $46_1 = Math_fround(Math_fround(Math_fround($46_1 * $33_1) + Math_fround($45_1 * $39_1)) + Math_fround($58_1 * $40_1));
            $45_1 = HEAPF32[$9_1 + 72 >> 2];
            $58_1 = Math_fround(Math_fround(Math_fround($43_1 * $38_1) + Math_fround($44_1 * $41_1)) + Math_fround($55_1 * $66_1));
            $43_1 = Math_fround(Math_fround(Math_fround($43_1 * $33_1) + Math_fround($44_1 * $39_1)) + Math_fround($55_1 * $40_1));
            $44_1 = HEAPF32[$9_1 + 76 >> 2];
            $55_1 = Math_fround(Math_fround(Math_fround(Math_fround($17_1 * Math_fround(Math_fround($31_1 * $52_1) + Math_fround(Math_fround($32_1 * $23_1) + Math_fround($16_1 * $53_1)))) + Math_fround(Math_fround(Math_fround($36_1 * $63_1) + Math_fround($42_1 * $67_1)) + Math_fround($68_1 * $46_1))) * $45_1) + Math_fround(Math_fround(Math_fround($17_1 * Math_fround(Math_fround($31_1 * $34_1) + Math_fround(Math_fround($32_1 * $35_1) + Math_fround($16_1 * $54_1)))) + Math_fround(Math_fround(Math_fround($36_1 * $64_1) + Math_fround($42_1 * $58_1)) + Math_fround($68_1 * $43_1))) * $44_1));
            $16_1 = Math_fround($17_1 * Math_fround(Math_fround($31_1 * $56_1) + Math_fround(Math_fround($32_1 * $57_1) + Math_fround($16_1 * $10_1))));
            $31_1 = Math_fround(Math_fround(Math_fround($65_1 * $38_1) + Math_fround($37_1 * $41_1)) + Math_fround($11_1 * $66_1));
            $11_1 = Math_fround(Math_fround(Math_fround($65_1 * $33_1) + Math_fround($37_1 * $39_1)) + Math_fround($11_1 * $40_1));
            $32_1 = HEAPF32[$9_1 + 80 >> 2];
            HEAPF32[$47_1 >> 2] = HEAPF32[$47_1 >> 2] + Math_fround($55_1 + Math_fround(Math_fround($16_1 + Math_fround(Math_fround(Math_fround($36_1 * $13_1) + Math_fround($42_1 * $31_1)) + Math_fround($68_1 * $11_1))) * $32_1));
            $16_1 = Math_fround(Math_fround($22_1 * $30_1) - Math_fround($15_1 * $28_1));
            $36_1 = Math_fround(Math_fround($15_1 * $29_1) - Math_fround($30_1 * $18_1));
            $42_1 = Math_fround(Math_fround($28_1 * $18_1) - Math_fround($22_1 * $29_1));
            HEAPF32[$47_1 + 4 >> 2] = HEAPF32[$47_1 + 4 >> 2] + Math_fround(Math_fround(Math_fround($45_1 * Math_fround(Math_fround($17_1 * Math_fround(Math_fround($30_1 * $52_1) + Math_fround(Math_fround($28_1 * $23_1) + Math_fround($29_1 * $53_1)))) + Math_fround(Math_fround(Math_fround($16_1 * $63_1) + Math_fround($36_1 * $67_1)) + Math_fround($42_1 * $46_1)))) + Math_fround($44_1 * Math_fround(Math_fround($17_1 * Math_fround(Math_fround($30_1 * $34_1) + Math_fround(Math_fround($28_1 * $35_1) + Math_fround($29_1 * $54_1)))) + Math_fround(Math_fround(Math_fround($16_1 * $64_1) + Math_fround($36_1 * $58_1)) + Math_fround($42_1 * $43_1))))) + Math_fround($32_1 * Math_fround(Math_fround($17_1 * Math_fround(Math_fround($30_1 * $56_1) + Math_fround(Math_fround($28_1 * $57_1) + Math_fround($29_1 * $10_1)))) + Math_fround(Math_fround(Math_fround($16_1 * $13_1) + Math_fround($36_1 * $31_1)) + Math_fround($42_1 * $11_1)))));
            $28_1 = Math_fround(Math_fround($22_1 * $51_1) - Math_fround($15_1 * $21_1));
            $29_1 = Math_fround(Math_fround($15_1 * $26_1) - Math_fround($51_1 * $18_1));
            $30_1 = Math_fround(Math_fround($21_1 * $18_1) - Math_fround($22_1 * $26_1));
            HEAPF32[$47_1 + 8 >> 2] = HEAPF32[$47_1 + 8 >> 2] + Math_fround(Math_fround(Math_fround($45_1 * Math_fround(Math_fround($17_1 * Math_fround(Math_fround($51_1 * $52_1) + Math_fround(Math_fround($21_1 * $23_1) + Math_fround($26_1 * $53_1)))) + Math_fround(Math_fround(Math_fround($28_1 * $63_1) + Math_fround($29_1 * $67_1)) + Math_fround($30_1 * $46_1)))) + Math_fround($44_1 * Math_fround(Math_fround($17_1 * Math_fround(Math_fround($51_1 * $34_1) + Math_fround(Math_fround($21_1 * $35_1) + Math_fround($26_1 * $54_1)))) + Math_fround(Math_fround(Math_fround($28_1 * $64_1) + Math_fround($29_1 * $58_1)) + Math_fround($30_1 * $43_1))))) + Math_fround($32_1 * Math_fround(Math_fround($17_1 * Math_fround(Math_fround($51_1 * $56_1) + Math_fround(Math_fround($21_1 * $57_1) + Math_fround($26_1 * $10_1)))) + Math_fround(Math_fround(Math_fround($28_1 * $13_1) + Math_fround($29_1 * $31_1)) + Math_fround($30_1 * $11_1)))));
           }
           $48_1 = $48_1 + 4 | 0;
           $49_1 = $49_1 - 4 | 0;
           if ($49_1) {
            continue
           }
           break;
          };
          break block2;
         }
         $8($24_1, $6_1, 1054404);
         wasm2js_trap();
        }
        $8($24_1, $8_1, 1054420);
        wasm2js_trap();
       }
       $8($9_1, $2_1, 1054436);
       wasm2js_trap();
      }
      $59_1 = $59_1 + 4 | 0;
      if (($59_1 | 0) != 8) {
       continue
      }
      break;
     };
     $0_1 = $60_1;
     if (($2_1 | 0) != ($0_1 | 0)) {
      continue
     }
     break;
    };
   }
   global$0 = $50_1 + 16 | 0;
   return;
  }
  $1(4);
  wasm2js_trap();
 }
 
 function $70($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1) {
  var $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = 0, $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = 0, $26_1 = 0, $27_1 = Math_fround(0), $28_1 = Math_fround(0), $29_1 = Math_fround(0), $30_1 = Math_fround(0), $31_1 = 0, $32_1 = Math_fround(0), $33_1 = Math_fround(0), $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = Math_fround(0), $37_1 = Math_fround(0), $38_1 = Math_fround(0), $39_1 = Math_fround(0), $40_1 = Math_fround(0), $41_1 = Math_fround(0), $42_1 = Math_fround(0), $43_1 = Math_fround(0), $44_1 = 0, $45_1 = 0, $46_1 = Math_fround(0), $47_1 = Math_fround(0), $48_1 = Math_fround(0), $49_1 = Math_fround(0), $50_1 = Math_fround(0), $51_1 = Math_fround(0), $52_1 = Math_fround(0), $53_1 = Math_fround(0), $54_1 = Math_fround(0), $55_1 = Math_fround(0), $56_1 = 0, $57_1 = 0, $58_1 = Math_fround(0), $59_1 = Math_fround(0), $60_1 = Math_fround(0), $61_1 = Math_fround(0), $62_1 = Math_fround(0), $63_1 = Math_fround(0), $64_1 = 0, $65_1 = 0, $66_1 = 0, $67_1 = Math_fround(0), $68_1 = Math_fround(0), $69_1 = Math_fround(0), $70_1 = Math_fround(0), $71_1 = Math_fround(0), $72_1 = Math_fround(0), $73_1 = Math_fround(0), $74_1 = Math_fround(0), $75_1 = Math_fround(0), $76_1 = Math_fround(0), $77_1 = 0, $78_1 = 0, $79_1 = Math_fround(0), $80_1 = Math_fround(0), $81_1 = Math_fround(0), $82_1 = Math_fround(0), $83_1 = Math_fround(0), $84_1 = Math_fround(0), $85_1 = Math_fround(0), $86_1 = Math_fround(0), $87_1 = Math_fround(0), $88_1 = Math_fround(0), $89_1 = Math_fround(0), $90_1 = 0, $91_1 = 0, $92_1 = 0, $93_1 = 0, $94_1 = 0, $95_1 = 0, $96_1 = 0, $97_1 = 0, $98_1 = 0, $99_1 = 0;
  $31_1 = $9_1 << 2;
  if ($31_1) {
   $103($8_1, 0, $31_1)
  }
  $93_1 = ($9_1 >>> 0) / 3 | 0;
  $94_1 = ($7_1 >>> 0) / 3 | 0;
  $95_1 = Math_imul($1_1, 48);
  $96_1 = (($9_1 - 2 >>> 0) / 3 | 0) + 1 | 0;
  $97_1 = (($7_1 - 2 >>> 0) / 3 | 0) + 1 | 0;
  $98_1 = (($7_1 - 1 >>> 0) / 3 | 0) + 1 | 0;
  $99_1 = (($9_1 - 1 >>> 0) / 3 | 0) + 1 | 0;
  block12 : {
   block5 : {
    block4 : {
     block : {
      block1 : {
       block2 : {
        while (1) {
         $16_1 = Math_imul($57_1, 48) + $0_1 | 0;
         $65_1 = HEAP32[$16_1 >> 2];
         if ($65_1 >>> 0 >= $3_1 >>> 0) {
          break block
         }
         $66_1 = HEAP32[$16_1 + 4 >> 2];
         if ($66_1 >>> 0 >= $3_1 >>> 0) {
          break block1
         }
         if ($5_1 >>> 0 <= $65_1 >>> 0) {
          break block2
         }
         block3 : {
          if ($5_1 >>> 0 > $66_1 >>> 0) {
           $25_1 = Math_imul($57_1, 3);
           if (($57_1 | 0) != ($99_1 | 0)) {
            break block3
           }
           $31_1 = $25_1;
           break block4;
          }
          $8($66_1, $5_1, 1054692);
          wasm2js_trap();
         }
         if (($57_1 | 0) == ($98_1 | 0)) {
          break block5
         }
         $31_1 = $25_1 + 1 | 0;
         if (($57_1 | 0) == ($97_1 | 0)) {
          $25_1 = $31_1;
          break block5;
         }
         $26_1 = $25_1 + 2 | 0;
         if (($57_1 | 0) == ($94_1 | 0)) {
          $25_1 = $26_1;
          break block5;
         }
         $20_1 = Math_imul($65_1, 144) + $2_1 | 0;
         $73_1 = HEAPF32[$20_1 + 40 >> 2];
         $67_1 = HEAPF32[$20_1 + 136 >> 2];
         $37_1 = HEAPF32[$16_1 + 8 >> 2];
         $68_1 = HEAPF32[$20_1 + 128 >> 2];
         $38_1 = HEAPF32[$16_1 + 16 >> 2];
         $18_1 = Math_fround(Math_fround($67_1 * $37_1) - Math_fround($68_1 * $38_1));
         $18_1 = Math_fround($18_1 + $18_1);
         $69_1 = HEAPF32[$20_1 + 132 >> 2];
         $22_1 = HEAPF32[$16_1 + 12 >> 2];
         $19_1 = Math_fround(Math_fround($69_1 * $38_1) - Math_fround($67_1 * $22_1));
         $19_1 = Math_fround($19_1 + $19_1);
         $75_1 = HEAPF32[$20_1 + 124 >> 2];
         $13_1 = Math_fround($22_1 + Math_fround($75_1 * $18_1));
         $22_1 = Math_fround(Math_fround($68_1 * $22_1) - Math_fround($69_1 * $37_1));
         $22_1 = Math_fround($22_1 + $22_1);
         $39_1 = Math_fround($13_1 + Math_fround(Math_fround($67_1 * $19_1) - Math_fround($68_1 * $22_1)));
         $32_1 = Math_fround($39_1 * Math_fround(0.0));
         $40_1 = Math_fround(Math_fround($38_1 + Math_fround($75_1 * $22_1)) + Math_fround(Math_fround($68_1 * $18_1) - Math_fround($69_1 * $19_1)));
         $33_1 = Math_fround($40_1 * Math_fround(0.0));
         $38_1 = Math_fround($32_1 - $33_1);
         $20_1 = Math_imul($65_1, 36) + $4_1 | 0;
         $10_1 = HEAPF32[$20_1 >> 2];
         $12_1 = HEAPF32[$20_1 + 4 >> 2];
         $11_1 = Math_fround(Math_fround($37_1 + Math_fround($75_1 * $19_1)) + Math_fround(Math_fround($69_1 * $22_1) - Math_fround($67_1 * $18_1)));
         $34_1 = Math_fround($11_1 * Math_fround(0.0));
         $37_1 = Math_fround($40_1 - $34_1);
         $22_1 = Math_fround($34_1 - $39_1);
         $14_1 = HEAPF32[$20_1 + 8 >> 2];
         $58_1 = Math_fround(Math_fround(Math_fround($38_1 * $10_1) + Math_fround($12_1 * $37_1)) + Math_fround($22_1 * $14_1));
         $44_1 = Math_imul($66_1, 144) + $2_1 | 0;
         $74_1 = HEAPF32[$44_1 + 40 >> 2];
         $70_1 = HEAPF32[$44_1 + 136 >> 2];
         $41_1 = HEAPF32[$16_1 + 20 >> 2];
         $71_1 = HEAPF32[$44_1 + 128 >> 2];
         $42_1 = HEAPF32[$16_1 + 28 >> 2];
         $18_1 = Math_fround(Math_fround($70_1 * $41_1) - Math_fround($71_1 * $42_1));
         $18_1 = Math_fround($18_1 + $18_1);
         $72_1 = HEAPF32[$44_1 + 132 >> 2];
         $23_1 = HEAPF32[$16_1 + 24 >> 2];
         $19_1 = Math_fround(Math_fround($72_1 * $42_1) - Math_fround($70_1 * $23_1));
         $19_1 = Math_fround($19_1 + $19_1);
         $76_1 = HEAPF32[$44_1 + 124 >> 2];
         $13_1 = Math_fround($23_1 + Math_fround($76_1 * $18_1));
         $23_1 = Math_fround(Math_fround($71_1 * $23_1) - Math_fround($72_1 * $41_1));
         $23_1 = Math_fround($23_1 + $23_1);
         $13_1 = Math_fround($13_1 + Math_fround(Math_fround($70_1 * $19_1) - Math_fround($71_1 * $23_1)));
         $35_1 = Math_fround($13_1 * Math_fround(0.0));
         $43_1 = Math_fround(Math_fround($42_1 + Math_fround($76_1 * $23_1)) + Math_fround(Math_fround($71_1 * $18_1) - Math_fround($72_1 * $19_1)));
         $36_1 = Math_fround($43_1 * Math_fround(0.0));
         $42_1 = Math_fround($35_1 - $36_1);
         $16_1 = Math_imul($66_1, 36) + $4_1 | 0;
         $15_1 = HEAPF32[$16_1 >> 2];
         $24_1 = HEAPF32[$16_1 + 4 >> 2];
         $17_1 = Math_fround(Math_fround($41_1 + Math_fround($76_1 * $19_1)) + Math_fround(Math_fround($72_1 * $23_1) - Math_fround($70_1 * $18_1)));
         $27_1 = Math_fround($17_1 * Math_fround(0.0));
         $41_1 = Math_fround($43_1 - $27_1);
         $23_1 = Math_fround($27_1 - $13_1);
         $21_1 = HEAPF32[$16_1 + 8 >> 2];
         $59_1 = Math_fround(Math_fround(Math_fround($42_1 * $15_1) + Math_fround($24_1 * $41_1)) + Math_fround($23_1 * $21_1));
         $45_1 = $25_1 << 2;
         $44_1 = $45_1 + $8_1 | 0;
         $46_1 = HEAPF32[$20_1 + 12 >> 2];
         $47_1 = HEAPF32[$20_1 + 16 >> 2];
         $48_1 = HEAPF32[$20_1 + 20 >> 2];
         $49_1 = Math_fround(Math_fround(Math_fround($38_1 * $46_1) + Math_fround($37_1 * $47_1)) + Math_fround($22_1 * $48_1));
         $50_1 = HEAPF32[$20_1 + 24 >> 2];
         $51_1 = HEAPF32[$20_1 + 28 >> 2];
         $52_1 = HEAPF32[$20_1 + 32 >> 2];
         $53_1 = Math_fround(Math_fround(Math_fround($38_1 * $50_1) + Math_fround($37_1 * $51_1)) + Math_fround($22_1 * $52_1));
         $28_1 = HEAPF32[$16_1 + 12 >> 2];
         $29_1 = HEAPF32[$16_1 + 16 >> 2];
         $30_1 = HEAPF32[$16_1 + 20 >> 2];
         $54_1 = Math_fround(Math_fround(Math_fround($42_1 * $28_1) + Math_fround($41_1 * $29_1)) + Math_fround($23_1 * $30_1));
         $55_1 = HEAPF32[$16_1 + 24 >> 2];
         $79_1 = HEAPF32[$16_1 + 28 >> 2];
         $80_1 = HEAPF32[$16_1 + 32 >> 2];
         $81_1 = Math_fround(Math_fround(Math_fround($42_1 * $55_1) + Math_fround($41_1 * $79_1)) + Math_fround($23_1 * $80_1));
         $82_1 = HEAPF32[$6_1 + $45_1 >> 2];
         $18_1 = Math_fround($73_1 * Math_fround(0.0));
         $40_1 = Math_fround($32_1 - $40_1);
         $60_1 = Math_fround($33_1 - $34_1);
         $61_1 = Math_fround($11_1 - $32_1);
         $83_1 = Math_fround(Math_fround(Math_fround($10_1 * $40_1) + Math_fround($12_1 * $60_1)) + Math_fround($61_1 * $14_1));
         $84_1 = Math_fround(Math_fround(Math_fround($40_1 * $46_1) + Math_fround($60_1 * $47_1)) + Math_fround($61_1 * $48_1));
         $85_1 = Math_fround(Math_fround(Math_fround($40_1 * $50_1) + Math_fround($60_1 * $51_1)) + Math_fround($61_1 * $52_1));
         $19_1 = Math_fround($74_1 * Math_fround(0.0));
         $43_1 = Math_fround($35_1 - $43_1);
         $62_1 = Math_fround($36_1 - $27_1);
         $63_1 = Math_fround($17_1 - $35_1);
         $86_1 = Math_fround(Math_fround(Math_fround($15_1 * $43_1) + Math_fround($24_1 * $62_1)) + Math_fround($63_1 * $21_1));
         $87_1 = Math_fround(Math_fround(Math_fround($43_1 * $28_1) + Math_fround($62_1 * $29_1)) + Math_fround($63_1 * $30_1));
         $88_1 = Math_fround(Math_fround(Math_fround($43_1 * $55_1) + Math_fround($62_1 * $79_1)) + Math_fround($63_1 * $80_1));
         $45_1 = $31_1 << 2;
         $89_1 = HEAPF32[$45_1 + $6_1 >> 2];
         $39_1 = Math_fround($39_1 - $33_1);
         $33_1 = Math_fround($33_1 - $11_1);
         $32_1 = Math_fround($34_1 - $32_1);
         $10_1 = Math_fround(Math_fround(Math_fround($10_1 * $39_1) + Math_fround($12_1 * $33_1)) + Math_fround($32_1 * $14_1));
         $12_1 = Math_fround(Math_fround(Math_fround($39_1 * $46_1) + Math_fround($33_1 * $47_1)) + Math_fround($32_1 * $48_1));
         $11_1 = Math_fround(Math_fround(Math_fround($39_1 * $50_1) + Math_fround($33_1 * $51_1)) + Math_fround($32_1 * $52_1));
         $34_1 = Math_fround($13_1 - $36_1);
         $36_1 = Math_fround($36_1 - $17_1);
         $35_1 = Math_fround($27_1 - $35_1);
         $27_1 = Math_fround(Math_fround(Math_fround($15_1 * $34_1) + Math_fround($24_1 * $36_1)) + Math_fround($35_1 * $21_1));
         $14_1 = Math_fround(Math_fround(Math_fround($34_1 * $28_1) + Math_fround($36_1 * $29_1)) + Math_fround($35_1 * $30_1));
         $13_1 = Math_fround(Math_fround(Math_fround($34_1 * $55_1) + Math_fround($36_1 * $79_1)) + Math_fround($35_1 * $80_1));
         $64_1 = $26_1 << 2;
         $15_1 = HEAPF32[$64_1 + $6_1 >> 2];
         HEAPF32[$44_1 >> 2] = Math_fround(Math_fround(HEAPF32[$44_1 >> 2] + Math_fround(Math_fround(Math_fround(Math_fround($73_1 + Math_fround(Math_fround(Math_fround($38_1 * $58_1) + Math_fround($37_1 * $49_1)) + Math_fround($22_1 * $53_1))) + Math_fround($74_1 + Math_fround(Math_fround(Math_fround($42_1 * $59_1) + Math_fround($41_1 * $54_1)) + Math_fround($23_1 * $81_1)))) + Math_fround(9.999999717180685e-10)) * $82_1)) + Math_fround(Math_fround(Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($38_1 * $83_1) + Math_fround($37_1 * $84_1)) + Math_fround($22_1 * $85_1))) + Math_fround($19_1 + Math_fround(Math_fround(Math_fround($42_1 * $86_1) + Math_fround($41_1 * $87_1)) + Math_fround($23_1 * $88_1)))) + Math_fround(0.0)) * $89_1)) + Math_fround(Math_fround(Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($38_1 * $10_1) + Math_fround($37_1 * $12_1)) + Math_fround($22_1 * $11_1))) + Math_fround($19_1 + Math_fround(Math_fround(Math_fround($42_1 * $27_1) + Math_fround($41_1 * $14_1)) + Math_fround($23_1 * $13_1)))) + Math_fround(0.0)) * $15_1);
         if (($57_1 | 0) == ($96_1 | 0)) {
          break block4
         }
         $45_1 = $8_1 + $45_1 | 0;
         HEAPF32[$45_1 >> 2] = Math_fround(Math_fround(HEAPF32[$45_1 >> 2] + Math_fround(Math_fround(Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($40_1 * $58_1) + Math_fround($60_1 * $49_1)) + Math_fround($61_1 * $53_1))) + Math_fround($19_1 + Math_fround(Math_fround(Math_fround($43_1 * $59_1) + Math_fround($62_1 * $54_1)) + Math_fround($63_1 * $81_1)))) + Math_fround(0.0)) * $82_1)) + Math_fround(Math_fround(Math_fround(Math_fround($73_1 + Math_fround(Math_fround(Math_fround($40_1 * $83_1) + Math_fround($60_1 * $84_1)) + Math_fround($61_1 * $85_1))) + Math_fround($74_1 + Math_fround(Math_fround(Math_fround($43_1 * $86_1) + Math_fround($62_1 * $87_1)) + Math_fround($63_1 * $88_1)))) + Math_fround(9.999999717180685e-10)) * $89_1)) + Math_fround(Math_fround(Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($40_1 * $10_1) + Math_fround($60_1 * $12_1)) + Math_fround($61_1 * $11_1))) + Math_fround($19_1 + Math_fround(Math_fround(Math_fround($43_1 * $27_1) + Math_fround($62_1 * $14_1)) + Math_fround($63_1 * $13_1)))) + Math_fround(0.0)) * $15_1);
         $31_1 = $26_1;
         if (($57_1 | 0) == ($93_1 | 0)) {
          break block4
         }
         $57_1 = $57_1 + 1 | 0;
         $64_1 = $8_1 + $64_1 | 0;
         HEAPF32[$64_1 >> 2] = Math_fround(Math_fround(HEAPF32[$64_1 >> 2] + Math_fround(Math_fround(Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($39_1 * $58_1) + Math_fround($33_1 * $49_1)) + Math_fround($32_1 * $53_1))) + Math_fround($19_1 + Math_fround(Math_fround(Math_fround($34_1 * $59_1) + Math_fround($36_1 * $54_1)) + Math_fround($35_1 * $81_1)))) + Math_fround(0.0)) * $82_1)) + Math_fround(Math_fround(Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($39_1 * $83_1) + Math_fround($33_1 * $84_1)) + Math_fround($32_1 * $85_1))) + Math_fround($19_1 + Math_fround(Math_fround(Math_fround($34_1 * $86_1) + Math_fround($36_1 * $87_1)) + Math_fround($35_1 * $88_1)))) + Math_fround(0.0)) * $89_1)) + Math_fround(Math_fround(Math_fround(Math_fround($73_1 + Math_fround(Math_fround(Math_fround($39_1 * $10_1) + Math_fround($33_1 * $12_1)) + Math_fround($32_1 * $11_1))) + Math_fround($74_1 + Math_fround(Math_fround(Math_fround($34_1 * $27_1) + Math_fround($36_1 * $14_1)) + Math_fround($35_1 * $13_1)))) + Math_fround(9.999999717180685e-10)) * $15_1);
         $25_1 = 0;
         $31_1 = $6_1;
         $26_1 = 0;
         while (1) {
          block6 : {
           if (($26_1 | 0) == ($90_1 | 0)) {
            break block6
           }
           block10 : {
            block9 : {
             block7 : {
              if ($7_1 >>> 0 > $25_1 >>> 0) {
               $56_1 = $25_1 + 1 | 0;
               if ($56_1 >>> 0 >= $7_1 >>> 0) {
                break block7
               }
               block8 : {
                $56_1 = $25_1 + 2 | 0;
                if ($56_1 >>> 0 < $7_1 >>> 0) {
                 $58_1 = HEAPF32[$31_1 >> 2];
                 $78_1 = 8;
                 $27_1 = HEAPF32[$31_1 + 8 >> 2];
                 $59_1 = HEAPF32[$31_1 + 4 >> 2];
                 $77_1 = $0_1 + $26_1 | 0;
                 $91_1 = HEAP32[$77_1 >> 2];
                 if (($91_1 | 0) != ($65_1 | 0)) {
                  break block8
                 }
                 $56_1 = 12;
                 $92_1 = 16;
                 break block9;
                }
                $8($56_1, $7_1, 1054740);
                wasm2js_trap();
               }
               if (HEAP32[$77_1 + 4 >> 2] != ($65_1 | 0)) {
                break block10
               }
               $56_1 = 24;
               $92_1 = 28;
               $78_1 = 20;
               break block9;
              }
              $8($25_1, $7_1, 1054708);
              wasm2js_trap();
             }
             $8($56_1, $7_1, 1054724);
             wasm2js_trap();
            }
            $13_1 = HEAPF32[($26_1 + $78_1 | 0) + $0_1 >> 2];
            $14_1 = HEAPF32[($26_1 + $92_1 | 0) + $0_1 >> 2];
            $10_1 = Math_fround(Math_fround($67_1 * $13_1) - Math_fround($68_1 * $14_1));
            $10_1 = Math_fround($10_1 + $10_1);
            $11_1 = HEAPF32[($26_1 + $56_1 | 0) + $0_1 >> 2];
            $12_1 = Math_fround(Math_fround($69_1 * $14_1) - Math_fround($67_1 * $11_1));
            $12_1 = Math_fround($12_1 + $12_1);
            $21_1 = Math_fround($11_1 + Math_fround($75_1 * $10_1));
            $11_1 = Math_fround(Math_fround($68_1 * $11_1) - Math_fround($69_1 * $13_1));
            $15_1 = Math_fround($11_1 + $11_1);
            $24_1 = Math_fround($21_1 + Math_fround(Math_fround($67_1 * $12_1) - Math_fround($68_1 * $15_1)));
            $11_1 = Math_fround($24_1 * Math_fround(0.0));
            $17_1 = Math_fround(Math_fround($14_1 + Math_fround($75_1 * $15_1)) + Math_fround(Math_fround($68_1 * $10_1) - Math_fround($69_1 * $12_1)));
            $14_1 = Math_fround($17_1 * Math_fround(0.0));
            $21_1 = Math_fround($11_1 - $14_1);
            $46_1 = HEAPF32[$20_1 >> 2];
            $47_1 = HEAPF32[$20_1 + 4 >> 2];
            $12_1 = Math_fround(Math_fround($13_1 + Math_fround($75_1 * $12_1)) + Math_fround(Math_fround($69_1 * $15_1) - Math_fround($67_1 * $10_1)));
            $10_1 = Math_fround($12_1 * Math_fround(0.0));
            $13_1 = Math_fround($17_1 - $10_1);
            $15_1 = Math_fround($10_1 - $24_1);
            $48_1 = HEAPF32[$20_1 + 8 >> 2];
            $49_1 = Math_fround(Math_fround(Math_fround($21_1 * $46_1) + Math_fround($47_1 * $13_1)) + Math_fround($15_1 * $48_1));
            $50_1 = HEAPF32[$20_1 + 12 >> 2];
            $51_1 = HEAPF32[$20_1 + 16 >> 2];
            $52_1 = HEAPF32[$20_1 + 20 >> 2];
            $53_1 = Math_fround(Math_fround(Math_fround($21_1 * $50_1) + Math_fround($13_1 * $51_1)) + Math_fround($15_1 * $52_1));
            $28_1 = $21_1;
            $21_1 = HEAPF32[$20_1 + 24 >> 2];
            $29_1 = $13_1;
            $13_1 = HEAPF32[$20_1 + 28 >> 2];
            $30_1 = $15_1;
            $15_1 = HEAPF32[$20_1 + 32 >> 2];
            $28_1 = Math_fround(Math_fround(Math_fround($28_1 * $21_1) + Math_fround($29_1 * $13_1)) + Math_fround($30_1 * $15_1));
            $17_1 = Math_fround($11_1 - $17_1);
            $29_1 = Math_fround($14_1 - $10_1);
            $30_1 = Math_fround($12_1 - $11_1);
            $54_1 = Math_fround(Math_fround(Math_fround($17_1 * $46_1) + Math_fround($47_1 * $29_1)) + Math_fround($30_1 * $48_1));
            $55_1 = Math_fround(Math_fround(Math_fround($17_1 * $50_1) + Math_fround($29_1 * $51_1)) + Math_fround($30_1 * $52_1));
            $17_1 = Math_fround(Math_fround(Math_fround($17_1 * $21_1) + Math_fround($29_1 * $13_1)) + Math_fround($30_1 * $15_1));
            $24_1 = Math_fround($24_1 - $14_1);
            $12_1 = Math_fround($14_1 - $12_1);
            $10_1 = Math_fround($10_1 - $11_1);
            $11_1 = Math_fround(Math_fround(Math_fround($24_1 * $46_1) + Math_fround($47_1 * $12_1)) + Math_fround($10_1 * $48_1));
            $14_1 = Math_fround(Math_fround(Math_fround($24_1 * $50_1) + Math_fround($12_1 * $51_1)) + Math_fround($10_1 * $52_1));
            $10_1 = Math_fround(Math_fround(Math_fround($24_1 * $21_1) + Math_fround($12_1 * $13_1)) + Math_fround($10_1 * $15_1));
            HEAPF32[$44_1 >> 2] = Math_fround(Math_fround(HEAPF32[$44_1 >> 2] + Math_fround(Math_fround($73_1 + Math_fround(Math_fround(Math_fround($38_1 * $49_1) + Math_fround($37_1 * $53_1)) + Math_fround($22_1 * $28_1))) * $58_1)) + Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($38_1 * $54_1) + Math_fround($37_1 * $55_1)) + Math_fround($22_1 * $17_1))) * $59_1)) + Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($38_1 * $11_1) + Math_fround($37_1 * $14_1)) + Math_fround($22_1 * $10_1))) * $27_1);
            HEAPF32[$45_1 >> 2] = Math_fround(Math_fround(HEAPF32[$45_1 >> 2] + Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($40_1 * $49_1) + Math_fround($60_1 * $53_1)) + Math_fround($61_1 * $28_1))) * $58_1)) + Math_fround(Math_fround($73_1 + Math_fround(Math_fround(Math_fround($40_1 * $54_1) + Math_fround($60_1 * $55_1)) + Math_fround($61_1 * $17_1))) * $59_1)) + Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($40_1 * $11_1) + Math_fround($60_1 * $14_1)) + Math_fround($61_1 * $10_1))) * $27_1);
            HEAPF32[$64_1 >> 2] = Math_fround(Math_fround(HEAPF32[$64_1 >> 2] + Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($39_1 * $49_1) + Math_fround($33_1 * $53_1)) + Math_fround($32_1 * $28_1))) * $58_1)) + Math_fround(Math_fround($18_1 + Math_fround(Math_fround(Math_fround($39_1 * $54_1) + Math_fround($33_1 * $55_1)) + Math_fround($32_1 * $17_1))) * $59_1)) + Math_fround(Math_fround($73_1 + Math_fround(Math_fround(Math_fround($39_1 * $11_1) + Math_fround($33_1 * $14_1)) + Math_fround($32_1 * $10_1))) * $27_1);
           }
           block11 : {
            if (($66_1 | 0) == ($91_1 | 0)) {
             $78_1 = 16;
             $77_1 = 12;
             $56_1 = 8;
             break block11;
            }
            if (HEAP32[$77_1 + 4 >> 2] != ($66_1 | 0)) {
             break block6
            }
            $78_1 = 28;
            $77_1 = 24;
            $56_1 = 20;
           }
           $13_1 = HEAPF32[($56_1 + $26_1 | 0) + $0_1 >> 2];
           $14_1 = HEAPF32[($26_1 + $78_1 | 0) + $0_1 >> 2];
           $10_1 = Math_fround(Math_fround($70_1 * $13_1) - Math_fround($71_1 * $14_1));
           $10_1 = Math_fround($10_1 + $10_1);
           $11_1 = HEAPF32[($26_1 + $77_1 | 0) + $0_1 >> 2];
           $12_1 = Math_fround(Math_fround($72_1 * $14_1) - Math_fround($70_1 * $11_1));
           $12_1 = Math_fround($12_1 + $12_1);
           $21_1 = Math_fround($11_1 + Math_fround($76_1 * $10_1));
           $11_1 = Math_fround(Math_fround($71_1 * $11_1) - Math_fround($72_1 * $13_1));
           $15_1 = Math_fround($11_1 + $11_1);
           $24_1 = Math_fround($21_1 + Math_fround(Math_fround($70_1 * $12_1) - Math_fround($71_1 * $15_1)));
           $11_1 = Math_fround($24_1 * Math_fround(0.0));
           $17_1 = Math_fround(Math_fround($14_1 + Math_fround($76_1 * $15_1)) + Math_fround(Math_fround($71_1 * $10_1) - Math_fround($72_1 * $12_1)));
           $14_1 = Math_fround($17_1 * Math_fround(0.0));
           $21_1 = Math_fround($11_1 - $14_1);
           $46_1 = HEAPF32[$16_1 >> 2];
           $47_1 = HEAPF32[$16_1 + 4 >> 2];
           $12_1 = Math_fround(Math_fround($13_1 + Math_fround($76_1 * $12_1)) + Math_fround(Math_fround($72_1 * $15_1) - Math_fround($70_1 * $10_1)));
           $10_1 = Math_fround($12_1 * Math_fround(0.0));
           $13_1 = Math_fround($17_1 - $10_1);
           $15_1 = Math_fround($10_1 - $24_1);
           $48_1 = HEAPF32[$16_1 + 8 >> 2];
           $49_1 = Math_fround(Math_fround(Math_fround($21_1 * $46_1) + Math_fround($47_1 * $13_1)) + Math_fround($15_1 * $48_1));
           $50_1 = HEAPF32[$16_1 + 12 >> 2];
           $51_1 = HEAPF32[$16_1 + 16 >> 2];
           $52_1 = HEAPF32[$16_1 + 20 >> 2];
           $53_1 = Math_fround(Math_fround(Math_fround($21_1 * $50_1) + Math_fround($13_1 * $51_1)) + Math_fround($15_1 * $52_1));
           $28_1 = $21_1;
           $21_1 = HEAPF32[$16_1 + 24 >> 2];
           $29_1 = $13_1;
           $13_1 = HEAPF32[$16_1 + 28 >> 2];
           $30_1 = $15_1;
           $15_1 = HEAPF32[$16_1 + 32 >> 2];
           $28_1 = Math_fround(Math_fround(Math_fround($28_1 * $21_1) + Math_fround($29_1 * $13_1)) + Math_fround($30_1 * $15_1));
           $17_1 = Math_fround($11_1 - $17_1);
           $29_1 = Math_fround($14_1 - $10_1);
           $30_1 = Math_fround($12_1 - $11_1);
           $54_1 = Math_fround(Math_fround(Math_fround($17_1 * $46_1) + Math_fround($47_1 * $29_1)) + Math_fround($30_1 * $48_1));
           $55_1 = Math_fround(Math_fround(Math_fround($17_1 * $50_1) + Math_fround($29_1 * $51_1)) + Math_fround($30_1 * $52_1));
           $17_1 = Math_fround(Math_fround(Math_fround($17_1 * $21_1) + Math_fround($29_1 * $13_1)) + Math_fround($30_1 * $15_1));
           $24_1 = Math_fround($24_1 - $14_1);
           $12_1 = Math_fround($14_1 - $12_1);
           $10_1 = Math_fround($10_1 - $11_1);
           $11_1 = Math_fround(Math_fround(Math_fround($24_1 * $46_1) + Math_fround($47_1 * $12_1)) + Math_fround($10_1 * $48_1));
           $14_1 = Math_fround(Math_fround(Math_fround($24_1 * $50_1) + Math_fround($12_1 * $51_1)) + Math_fround($10_1 * $52_1));
           $10_1 = Math_fround(Math_fround(Math_fround($24_1 * $21_1) + Math_fround($12_1 * $13_1)) + Math_fround($10_1 * $15_1));
           HEAPF32[$44_1 >> 2] = Math_fround(Math_fround(HEAPF32[$44_1 >> 2] + Math_fround(Math_fround($74_1 + Math_fround(Math_fround(Math_fround($42_1 * $49_1) + Math_fround($41_1 * $53_1)) + Math_fround($23_1 * $28_1))) * $58_1)) + Math_fround(Math_fround($19_1 + Math_fround(Math_fround(Math_fround($42_1 * $54_1) + Math_fround($41_1 * $55_1)) + Math_fround($23_1 * $17_1))) * $59_1)) + Math_fround(Math_fround($19_1 + Math_fround(Math_fround(Math_fround($42_1 * $11_1) + Math_fround($41_1 * $14_1)) + Math_fround($23_1 * $10_1))) * $27_1);
           HEAPF32[$45_1 >> 2] = Math_fround(Math_fround(HEAPF32[$45_1 >> 2] + Math_fround(Math_fround($19_1 + Math_fround(Math_fround(Math_fround($43_1 * $49_1) + Math_fround($62_1 * $53_1)) + Math_fround($63_1 * $28_1))) * $58_1)) + Math_fround(Math_fround($74_1 + Math_fround(Math_fround(Math_fround($43_1 * $54_1) + Math_fround($62_1 * $55_1)) + Math_fround($63_1 * $17_1))) * $59_1)) + Math_fround(Math_fround($19_1 + Math_fround(Math_fround(Math_fround($43_1 * $11_1) + Math_fround($62_1 * $14_1)) + Math_fround($63_1 * $10_1))) * $27_1);
           HEAPF32[$64_1 >> 2] = Math_fround(Math_fround(HEAPF32[$64_1 >> 2] + Math_fround(Math_fround($19_1 + Math_fround(Math_fround(Math_fround($34_1 * $49_1) + Math_fround($36_1 * $53_1)) + Math_fround($35_1 * $28_1))) * $58_1)) + Math_fround(Math_fround($19_1 + Math_fround(Math_fround(Math_fround($34_1 * $54_1) + Math_fround($36_1 * $55_1)) + Math_fround($35_1 * $17_1))) * $59_1)) + Math_fround(Math_fround($74_1 + Math_fround(Math_fround(Math_fround($34_1 * $11_1) + Math_fround($36_1 * $14_1)) + Math_fround($35_1 * $10_1))) * $27_1);
          }
          $31_1 = $31_1 + 12 | 0;
          $25_1 = $25_1 + 3 | 0;
          $26_1 = $26_1 + 48 | 0;
          if (($95_1 | 0) != ($26_1 | 0)) {
           continue
          }
          break;
         };
         $90_1 = $90_1 + 48 | 0;
         if (($1_1 | 0) != ($57_1 | 0)) {
          continue
         }
         break;
        };
        return;
       }
       $8($65_1, $5_1, 1054676);
       wasm2js_trap();
      }
      $8($66_1, $3_1, 1054660);
      wasm2js_trap();
     }
     $8($65_1, $3_1, 1054644);
     wasm2js_trap();
    }
    if ($7_1 >>> 0 > $25_1 >>> 0) {
     break block12
    }
   }
   $8($25_1, $7_1, 1054756);
   wasm2js_trap();
  }
  $8($31_1, $9_1, 1054772);
  wasm2js_trap();
 }
 
 function $71($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  block2 : {
   block : {
    block4 : {
     if ($2_1) {
      $5_1 = Math_imul($2_1, 12);
      $7_1 = $73($5_1);
      if (!$7_1) {
       break block
      }
      $3_1 = $7_1;
      $5_1 = 1;
      block1 : {
       if (($2_1 | 0) == 1) {
        break block1
       }
       $6_1 = HEAP32[$1_1 + 8 >> 2];
       block3 : {
        if ($6_1) {
         $5_1 = $6_1 << 2;
         $9_1 = HEAP32[$1_1 + 4 >> 2];
         $4_1 = 1;
         while (1) {
          $8_1 = $73($5_1);
          if (!$8_1) {
           break block2
          }
          if ($5_1) {
           $102($8_1, $9_1, $5_1)
          }
          HEAP32[$3_1 + 8 >> 2] = $6_1;
          HEAP32[$3_1 + 4 >> 2] = $8_1;
          HEAP32[$3_1 >> 2] = $6_1;
          $3_1 = $3_1 + 12 | 0;
          $4_1 = $4_1 + 1 | 0;
          if (($4_1 | 0) != ($2_1 | 0)) {
           continue
          }
          break;
         };
         break block3;
        }
        $5_1 = $2_1 - 1 | 0;
        $6_1 = $5_1 & 3;
        if ($2_1 - 2 >>> 0 >= 3) {
         $5_1 = $5_1 & -4;
         while (1) {
          HEAP32[$3_1 >> 2] = 0;
          HEAP32[$3_1 + 4 >> 2] = 4;
          $4_1 = $3_1 + 40 | 0;
          HEAP32[$4_1 >> 2] = 4;
          HEAP32[$4_1 + 4 >> 2] = 0;
          $4_1 = $3_1 + 32 | 0;
          HEAP32[$4_1 >> 2] = 0;
          HEAP32[$4_1 + 4 >> 2] = 0;
          $4_1 = $3_1 + 24 | 0;
          HEAP32[$4_1 >> 2] = 0;
          HEAP32[$4_1 + 4 >> 2] = 4;
          $4_1 = $3_1 + 16 | 0;
          HEAP32[$4_1 >> 2] = 4;
          HEAP32[$4_1 + 4 >> 2] = 0;
          $4_1 = $3_1 + 8 | 0;
          HEAP32[$4_1 >> 2] = 0;
          HEAP32[$4_1 + 4 >> 2] = 0;
          $3_1 = $3_1 + 48 | 0;
          $5_1 = $5_1 - 4 | 0;
          if ($5_1) {
           continue
          }
          break;
         };
         $5_1 = $2_1;
         if (!$6_1) {
          break block1
         }
        }
        while (1) {
         HEAP32[$3_1 >> 2] = 0;
         HEAP32[$3_1 + 4 >> 2] = 4;
         HEAP32[$3_1 + 8 >> 2] = 0;
         $3_1 = $3_1 + 12 | 0;
         $6_1 = $6_1 - 1 | 0;
         if ($6_1) {
          continue
         }
         break;
        };
       }
       $5_1 = $2_1;
      }
      HEAP32[$3_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
      $6_1 = HEAP32[$1_1 + 4 >> 2];
      HEAP32[$3_1 >> 2] = HEAP32[$1_1 >> 2];
      HEAP32[$3_1 + 4 >> 2] = $6_1;
      break block4;
     }
     $2_1 = HEAP32[$1_1 >> 2];
     if ($2_1) {
      $21(HEAP32[$1_1 + 4 >> 2], $2_1 << 2)
     }
     $7_1 = 4;
     $2_1 = 0;
    }
    HEAP32[$0_1 + 8 >> 2] = $2_1;
    HEAP32[$0_1 + 4 >> 2] = $7_1;
    HEAP32[$0_1 >> 2] = $5_1;
    return;
   }
   $1(4);
   wasm2js_trap();
  }
  $1(4);
  wasm2js_trap();
 }
 
 function $72($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = HEAP32[264073];
  HEAP32[264073] = $4_1 + 1;
  block : {
   if (($4_1 | 0) < 0) {
    break block
   }
   block1 : {
    if (!HEAPU8[1056284]) {
     HEAP8[1056284] = 1;
     HEAP32[264070] = HEAP32[264070] + 1;
     $0_1 = HEAP32[264072];
     if (($0_1 | 0) < 0) {
      break block
     }
     $1_1 = $0_1;
     $0_1 = $0_1 + 1 | 0;
     if (($1_1 | 0) <= ($0_1 | 0)) {
      break block1
     }
     $51();
     wasm2js_trap();
    }
    FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($3_1 + 8 | 0, $0_1);
    break block;
   }
   HEAP32[264072] = $0_1 - 1;
   HEAP8[1056284] = 0;
   if (!$2_1) {
    break block
   }
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $73($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  block14 : {
   block : {
    block1 : {
     block2 : {
      if ($0_1 >>> 0 >= 245) {
       $1_1 = (-48 - HEAP32[264066] & -9) - 3 | 0;
       if (($1_1 >>> 0 >= 4294967232 ? -64 : $1_1) >>> 0 <= $0_1 >>> 0) {
        break block
       }
       $1_1 = $0_1 + 11 | 0;
       $5_1 = $1_1 & -8;
       $8_1 = HEAP32[264056];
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
           $2_1 = HEAP32[264055];
           $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
           $0_1 = $5_1 >>> 3 | 0;
           $1_1 = $2_1 >>> $0_1 | 0;
           if ($1_1 & 3) {
            $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
            $0_1 = $6_1 << 3;
            $4_1 = $0_1 + 1055956 | 0;
            $1_1 = HEAP32[$0_1 + 1055964 >> 2];
            $3_1 = HEAP32[$1_1 + 8 >> 2];
            if (($4_1 | 0) == ($3_1 | 0)) {
             break block3
            }
            HEAP32[$3_1 + 12 >> 2] = $4_1;
            HEAP32[$4_1 + 8 >> 2] = $3_1;
            break block4;
           }
           if (HEAPU32[264057] >= $5_1 >>> 0) {
            break block1
           }
           if (!$1_1) {
            $0_1 = HEAP32[264056];
            if (!$0_1) {
             break block1
            }
            $2_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 1055812 >> 2];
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
            $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1055812 | 0;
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
           $4_1 = $1_1 + 1055956 | 0;
           $0_1 = HEAP32[$1_1 + 1055964 >> 2];
           $3_1 = HEAP32[$0_1 + 8 >> 2];
           block11 : {
            if (($4_1 | 0) != ($3_1 | 0)) {
             HEAP32[$3_1 + 12 >> 2] = $4_1;
             HEAP32[$4_1 + 8 >> 2] = $3_1;
             break block11;
            }
            (wasm2js_i32$0 = 1056220, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $2_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
           }
           HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
           $3_1 = $1_1 - $5_1 | 0;
           HEAP32[$0_1 + $1_1 >> 2] = $3_1;
           $6_1 = $0_1 + $5_1 | 0;
           HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
           $2_1 = HEAP32[264057];
           if (!$2_1) {
            break block12
           }
           $1_1 = HEAP32[264059];
           $4_1 = HEAP32[264055];
           $5_1 = 1 << ($2_1 >>> 3);
           block13 : {
            if (!($4_1 & $5_1)) {
             HEAP32[264055] = $4_1 | $5_1;
             $5_1 = ($2_1 & -8) + 1055956 | 0;
             $4_1 = $5_1;
             break block13;
            }
            $2_1 = $2_1 & -8;
            $4_1 = $2_1 + 1055956 | 0;
            $5_1 = HEAP32[$2_1 + 1055964 >> 2];
           }
           HEAP32[$4_1 + 8 >> 2] = $1_1;
           HEAP32[$5_1 + 12 >> 2] = $1_1;
           HEAP32[$1_1 + 12 >> 2] = $4_1;
           HEAP32[$1_1 + 8 >> 2] = $5_1;
           break block12;
          }
          (wasm2js_i32$0 = 1056220, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $2_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
         }
         HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
         $0_1 = $0_1 + $1_1 | 0;
         HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
         return $1_1 + 8 | 0;
        }
        HEAP32[264059] = $6_1;
        HEAP32[264057] = $3_1;
        break block14;
       }
       (wasm2js_i32$0 = 1056224, wasm2js_i32$1 = HEAP32[264056] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
      }
      block17 : {
       block15 : {
        if ($3_1 >>> 0 >= 16) {
         HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
         $6_1 = $1_1 + $5_1 | 0;
         HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
         HEAP32[$3_1 + $6_1 >> 2] = $3_1;
         $2_1 = HEAP32[264057];
         if (!$2_1) {
          break block15
         }
         $0_1 = HEAP32[264059];
         $4_1 = HEAP32[264055];
         $7_1 = 1 << ($2_1 >>> 3);
         block16 : {
          if (!($4_1 & $7_1)) {
           HEAP32[264055] = $4_1 | $7_1;
           $4_1 = ($2_1 & -8) + 1055956 | 0;
           $2_1 = $4_1;
           break block16;
          }
          $4_1 = $2_1 & -8;
          $2_1 = $4_1 + 1055956 | 0;
          $4_1 = HEAP32[$4_1 + 1055964 >> 2];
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
       HEAP32[264059] = $6_1;
       HEAP32[264057] = $3_1;
      }
      $3_1 = $1_1 + 8 | 0;
      if (!$3_1) {
       break block1
      }
      break block;
     }
     $3_1 = 0 - $5_1 | 0;
     $1_1 = HEAP32[($7_1 << 2) + 1055812 >> 2];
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
        $0_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 1055812 >> 2];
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
     $0_1 = HEAP32[264057];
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
       $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1055812 | 0;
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
      (wasm2js_i32$0 = 1056224, wasm2js_i32$1 = HEAP32[264056] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block27 : {
      if ($3_1 >>> 0 >= 16) {
       HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
       $0_1 = $2_1 + $5_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
       HEAP32[$0_1 + $3_1 >> 2] = $3_1;
       if ($3_1 >>> 0 >= 256) {
        $94($0_1, $3_1);
        break block27;
       }
       $1_1 = HEAP32[264055];
       $4_1 = 1 << ($3_1 >>> 3);
       block28 : {
        if (!($1_1 & $4_1)) {
         HEAP32[264055] = $1_1 | $4_1;
         $3_1 = ($3_1 & 248) + 1055956 | 0;
         $1_1 = $3_1;
         break block28;
        }
        $4_1 = $3_1 & 248;
        $1_1 = $4_1 + 1055956 | 0;
        $3_1 = HEAP32[$4_1 + 1055964 >> 2];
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
      $1_1 = HEAP32[264057];
      if ($1_1 >>> 0 < $5_1 >>> 0) {
       $0_1 = HEAP32[264058];
       if ($0_1 >>> 0 <= $5_1 >>> 0) {
        $3_1 = 0;
        $0_1 = HEAP32[264066];
        $0_1 = ($0_1 + $5_1 | 0) + 47 & 0 - $0_1;
        if (!$0_1) {
         break block29
        }
        $2_1 = HEAPU8[1056276];
        HEAP8[1056276] = 1;
        $1_1 = 1056304;
        if ($0_1 >>> 0 > 57808) {
         break block29
        }
        if ($2_1) {
         break block29
        }
        $2_1 = 57808;
        break block30;
       }
       $1_1 = $0_1 - $5_1 | 0;
       HEAP32[264058] = $1_1;
       $0_1 = HEAP32[264060];
       $2_1 = $0_1 + $5_1 | 0;
       HEAP32[264060] = $2_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $3_1 = $0_1 + 8 | 0;
       break block;
      }
      $0_1 = HEAP32[264059];
      $2_1 = $1_1 - $5_1 | 0;
      block31 : {
       if ($2_1 >>> 0 <= 15) {
        HEAP32[264059] = 0;
        HEAP32[264057] = 0;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
        $1_1 = $0_1 + $1_1 | 0;
        HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
        break block31;
       }
       HEAP32[264057] = $2_1;
       $4_1 = $0_1 + $5_1 | 0;
       HEAP32[264059] = $4_1;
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
    $0_1 = $2_1 + HEAP32[264061] | 0;
    HEAP32[264061] = $0_1;
    $4_1 = HEAP32[264062];
    HEAP32[264062] = $0_1 >>> 0 < $4_1 >>> 0 ? $4_1 : $0_1;
    block44 : {
     block35 : {
      block42 : {
       block34 : {
        block41 : {
         block40 : {
          block36 : {
           block33 : {
            block32 : {
             $4_1 = HEAP32[264060];
             if ($4_1) {
              $0_1 = 1055940;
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
             $0_1 = HEAP32[264064];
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
           $0_1 = HEAP32[264064];
           HEAP32[264064] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
           $3_1 = $1_1 + $2_1 | 0;
           $0_1 = 1055940;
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
             $0_1 = 1055940;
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
            if (HEAP32[264060] == ($2_1 | 0)) {
             break block40
            }
            if (HEAP32[264059] == ($2_1 | 0)) {
             break block41
            }
            $5_1 = HEAP32[$2_1 + 4 >> 2];
            if (($5_1 & 3) == 1) {
             $1_1 = $5_1 & -8;
             $95($2_1, $1_1);
             $2_1 = $1_1 + $2_1 | 0;
             $5_1 = HEAP32[$2_1 + 4 >> 2];
             $3_1 = $1_1 + $3_1 | 0;
            }
            HEAP32[$2_1 + 4 >> 2] = $5_1 & -2;
            HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
            HEAP32[$0_1 + $3_1 >> 2] = $3_1;
            if ($3_1 >>> 0 >= 256) {
             $94($0_1, $3_1);
             break block42;
            }
            $1_1 = HEAP32[264055];
            $2_1 = 1 << ($3_1 >>> 3);
            block43 : {
             if (!($1_1 & $2_1)) {
              HEAP32[264055] = $1_1 | $2_1;
              $3_1 = ($3_1 & 248) + 1055956 | 0;
              $5_1 = $3_1;
              break block43;
             }
             $1_1 = $3_1 & 248;
             $5_1 = $1_1 + 1055956 | 0;
             $3_1 = HEAP32[$1_1 + 1055964 >> 2];
            }
            HEAP32[$5_1 + 8 >> 2] = $0_1;
            HEAP32[$3_1 + 12 >> 2] = $0_1;
            HEAP32[$0_1 + 12 >> 2] = $5_1;
            HEAP32[$0_1 + 8 >> 2] = $3_1;
            break block42;
           }
           $0_1 = $1_1 + 15 & -8;
           $3_1 = $0_1 - 8 | 0;
           HEAP32[264060] = $3_1;
           $9_1 = $1_1 - $0_1 | 0;
           $0_1 = $2_1 - 40 | 0;
           $7_1 = ($9_1 + $0_1 | 0) + 8 | 0;
           HEAP32[264058] = $7_1;
           HEAP32[$3_1 + 4 >> 2] = $7_1 | 1;
           HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
           HEAP32[264063] = 2097152;
           $0_1 = ($6_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $4_1 + 16 >>> 0 ? $4_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $7_1 = HEAP32[263985];
           $8_1 = HEAP32[263986];
           $9_1 = HEAP32[263988];
           $0_1 = $3_1 + 16 | 0;
           HEAP32[$0_1 >> 2] = HEAP32[263987];
           HEAP32[$0_1 + 4 >> 2] = $9_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $7_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[263986] = $2_1;
           HEAP32[263985] = $1_1;
           HEAP32[263987] = $0_1;
           HEAP32[263988] = 0;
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
            $94($4_1, $0_1);
            break block44;
           }
           $1_1 = HEAP32[264055];
           $2_1 = 1 << ($0_1 >>> 3);
           block45 : {
            if (!($1_1 & $2_1)) {
             HEAP32[264055] = $1_1 | $2_1;
             $0_1 = ($0_1 & 248) + 1055956 | 0;
             $2_1 = $0_1;
             break block45;
            }
            $0_1 = $0_1 & 248;
            $2_1 = $0_1 + 1055956 | 0;
            $0_1 = HEAP32[$0_1 + 1055964 >> 2];
           }
           HEAP32[$2_1 + 8 >> 2] = $4_1;
           HEAP32[$0_1 + 12 >> 2] = $4_1;
           HEAP32[$4_1 + 12 >> 2] = $2_1;
           HEAP32[$4_1 + 8 >> 2] = $0_1;
           break block44;
          }
          HEAP32[$0_1 + 4 >> 2] = $2_1 + $6_1;
          $0_1 = HEAP32[264060];
          $1_1 = $0_1 + 15 & -8;
          $4_1 = $1_1 - 8 | 0;
          HEAP32[264060] = $4_1;
          $6_1 = $0_1 - $1_1 | 0;
          $1_1 = $2_1 + HEAP32[264058] | 0;
          $2_1 = ($6_1 + $1_1 | 0) + 8 | 0;
          HEAP32[264058] = $2_1;
          HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
          HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
          HEAP32[264063] = 2097152;
          break block44;
         }
         HEAP32[264060] = $0_1;
         $1_1 = HEAP32[264058] + $3_1 | 0;
         HEAP32[264058] = $1_1;
         HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
         break block42;
        }
        HEAP32[264059] = $0_1;
        $1_1 = HEAP32[264057] + $3_1 | 0;
        HEAP32[264057] = $1_1;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$0_1 + $1_1 >> 2] = $1_1;
        break block42;
       }
       HEAP32[264064] = $1_1;
       break block35;
      }
      return $4_1 + 8 | 0;
     }
     HEAP32[263986] = $2_1;
     HEAP32[263985] = $1_1;
     HEAP32[263992] = 1055956;
     HEAP32[263994] = 1055964;
     HEAP32[263991] = 1055956;
     HEAP32[263996] = 1055972;
     HEAP32[263993] = 1055964;
     HEAP32[263998] = 1055980;
     HEAP32[263995] = 1055972;
     HEAP32[264e3] = 1055988;
     HEAP32[263997] = 1055980;
     HEAP32[264002] = 1055996;
     HEAP32[263999] = 1055988;
     HEAP32[264004] = 1056004;
     HEAP32[264001] = 1055996;
     HEAP32[264006] = 1056012;
     HEAP32[264003] = 1056004;
     $0_1 = HEAP32[264067];
     HEAP32[264065] = $0_1 ? $0_1 : -1;
     HEAP32[263988] = 0;
     HEAP32[264008] = 1056020;
     HEAP32[264005] = 1056012;
     HEAP32[264007] = 1056020;
     HEAP32[264010] = 1056028;
     HEAP32[264009] = 1056028;
     HEAP32[264012] = 1056036;
     HEAP32[264011] = 1056036;
     HEAP32[264014] = 1056044;
     HEAP32[264013] = 1056044;
     HEAP32[264016] = 1056052;
     HEAP32[264015] = 1056052;
     HEAP32[264018] = 1056060;
     HEAP32[264017] = 1056060;
     HEAP32[264020] = 1056068;
     HEAP32[264022] = 1056076;
     HEAP32[264019] = 1056068;
     HEAP32[264021] = 1056076;
     HEAP32[264024] = 1056084;
     HEAP32[264026] = 1056092;
     HEAP32[264023] = 1056084;
     HEAP32[264025] = 1056092;
     HEAP32[264028] = 1056100;
     HEAP32[264027] = 1056100;
     HEAP32[264030] = 1056108;
     HEAP32[264029] = 1056108;
     HEAP32[264032] = 1056116;
     HEAP32[264031] = 1056116;
     HEAP32[264034] = 1056124;
     HEAP32[264033] = 1056124;
     HEAP32[264036] = 1056132;
     HEAP32[264035] = 1056132;
     HEAP32[264038] = 1056140;
     HEAP32[264037] = 1056140;
     HEAP32[264040] = 1056148;
     HEAP32[264039] = 1056148;
     HEAP32[264042] = 1056156;
     HEAP32[264044] = 1056164;
     HEAP32[264041] = 1056156;
     HEAP32[264046] = 1056172;
     HEAP32[264043] = 1056164;
     HEAP32[264048] = 1056180;
     HEAP32[264045] = 1056172;
     HEAP32[264050] = 1056188;
     HEAP32[264047] = 1056180;
     HEAP32[264052] = 1056196;
     HEAP32[264049] = 1056188;
     HEAP32[264054] = 1056204;
     HEAP32[264051] = 1056196;
     $0_1 = $1_1 + 15 & -8;
     $4_1 = $0_1 - 8 | 0;
     HEAP32[264060] = $4_1;
     HEAP32[264053] = 1056204;
     $6_1 = $1_1 - $0_1 | 0;
     $0_1 = $2_1 - 40 | 0;
     $2_1 = ($6_1 + $0_1 | 0) + 8 | 0;
     HEAP32[264058] = $2_1;
     HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
     HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
     HEAP32[264063] = 2097152;
    }
    $3_1 = 0;
    $0_1 = HEAP32[264058];
    if ($0_1 >>> 0 <= $5_1 >>> 0) {
     break block
    }
    $1_1 = $0_1 - $5_1 | 0;
    HEAP32[264058] = $1_1;
    $0_1 = HEAP32[264060];
    $2_1 = $5_1 + $0_1 | 0;
    HEAP32[264060] = $2_1;
    HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
    HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
    break block14;
   }
   return $3_1;
  }
  return $0_1 + 8 | 0;
 }
 
 function $74($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $75($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263752];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[263751];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263750];
  HEAP32[$0_1 >> 2] = HEAP32[263749];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $76() {
  HEAP8[1056296] = 1;
  wasm2js_trap();
 }
 
 function $77($0_1) {
  $78($0_1);
  wasm2js_trap();
 }
 
 function $78($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $3_1 = HEAP32[$2_1 + 4 >> 2];
  if ($3_1 & 1) {
   $2_1 = HEAP32[$2_1 >> 2];
   HEAP32[$1_1 + 4 >> 2] = $3_1 >>> 1;
   HEAP32[$1_1 >> 2] = $2_1;
   $72($1_1, 1054940, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
   wasm2js_trap();
  }
  HEAP32[$1_1 >> 2] = -1;
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  $72($1_1, 1054968, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
  wasm2js_trap();
 }
 
 function $79($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  block1 : {
   block : {
    $2_1 = HEAP32[$0_1 >> 2];
    if (($2_1 | 0) > 0) {
     $0_1 = HEAP32[$0_1 + 4 >> 2];
     $1_1 = HEAP32[$0_1 - 4 >> 2];
     $3_1 = $1_1 & -8;
     $1_1 = $1_1 & 3;
     if ($3_1 >>> 0 < ($1_1 ? 4 : 8) + $2_1 >>> 0) {
      break block
     }
     if ($2_1 + 39 >>> 0 < $3_1 >>> 0 ? $1_1 : 0) {
      break block1
     }
     $80($0_1);
    }
    return;
   }
   $48(1055028, 46, 1055076);
   wasm2js_trap();
  }
  $48(1055092, 46, 1055140);
  wasm2js_trap();
 }
 
 function $80($0_1) {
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
    if (($1_1 | 0) == HEAP32[264059]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[264057] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $95($1_1, $3_1);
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
           if (($2_1 | 0) == HEAP32[264060]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[264059]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $95($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[264059] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[264057] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $94($1_1, $0_1);
         $1_1 = 0;
         $0_1 = HEAP32[264065] - 1 | 0;
         HEAP32[264065] = $0_1;
         if (!$0_1) {
          break block6
         }
         break block1;
        }
        HEAP32[264060] = $1_1;
        $0_1 = HEAP32[264058] + $0_1 | 0;
        HEAP32[264058] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[264059] == ($1_1 | 0)) {
         HEAP32[264057] = 0;
         HEAP32[264059] = 0;
        }
        $3_1 = HEAP32[264063];
        if ($3_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $1_1 = HEAP32[264066];
        if ((-48 - $1_1 & -9) == 3) {
         break block1
        }
        $2_1 = HEAP32[264060];
        if (!$2_1) {
         break block1
        }
        $0_1 = 0;
        $4_1 = HEAP32[264058];
        if ($4_1 >>> 0 < 41) {
         break block7
        }
        if (!$1_1) {
         break block8
        }
        $1_1 = 1055940;
        while (1) {
         $5_1 = HEAP32[$1_1 >> 2];
         if ($2_1 >>> 0 >= $5_1 >>> 0 & $2_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $5_1 >>> 0) {
          break block7
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       $2_1 = HEAP32[264055];
       $3_1 = 1 << ($0_1 >>> 3);
       block9 : {
        if (!($2_1 & $3_1)) {
         HEAP32[264055] = $2_1 | $3_1;
         $0_1 = ($0_1 & 248) + 1055956 | 0;
         $2_1 = $0_1;
         break block9;
        }
        $0_1 = $0_1 & 248;
        $2_1 = $0_1 + 1055956 | 0;
        $0_1 = HEAP32[$0_1 + 1055964 >> 2];
       }
       HEAP32[$2_1 + 8 >> 2] = $1_1;
       HEAP32[$0_1 + 12 >> 2] = $1_1;
       HEAP32[$1_1 + 12 >> 2] = $2_1;
       HEAP32[$1_1 + 8 >> 2] = $0_1;
       return;
      }
      $0_1 = HEAP32[263987];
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
      $0_1 = HEAP32[264067];
      HEAP32[264065] = $0_1 ? ($0_1 >>> 0 < $1_1 >>> 0 ? $1_1 : $0_1) : -1;
      return;
     }
     HEAP32[264059] = $1_1;
     $0_1 = HEAP32[264057] + $0_1 | 0;
     HEAP32[264057] = $0_1;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $0_1;
     return;
    }
    $19(1055156);
    wasm2js_trap();
   }
   $1_1 = HEAP32[263987];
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
   $1_1 = HEAP32[264067];
   HEAP32[264065] = $1_1 ? ($0_1 >>> 0 > $1_1 >>> 0 ? $0_1 : $1_1) : -1;
   if ($3_1 >>> 0 >= $4_1 >>> 0) {
    break block1
   }
   HEAP32[264063] = -1;
  }
 }
 
 function $81($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $42(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $82($0_1, $1_1) {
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
   $42($2_1 + 16 | 0, 1054916, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $73(12);
  if (!$1_1) {
   $76();
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $3_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1055232;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $83($0_1, $1_1) {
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
   $42($2_1 + 20 | 0, 1054916, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1055232;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $84($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $1(0);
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
      $1_1 = $2(HEAP32[$0_1 + 4 >> 2], $4_1, $2_1);
      break block;
     }
     $1_1 = $73($2_1);
    }
    if ($1_1) {
     break block1
    }
    HEAP32[$3_1 + 12 >> 2] = 1;
    $5_1 = $3_1 + 8 | 0;
    $1_1 = $2_1;
   }
   HEAP32[$5_1 >> 2] = $1_1;
   $1(HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $85($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  block1 : {
   block : {
    $2_1 = HEAP32[$0_1 >> 2];
    if ($2_1) {
     $0_1 = HEAP32[$0_1 + 4 >> 2];
     $1_1 = HEAP32[$0_1 - 4 >> 2];
     $3_1 = $1_1 & -8;
     $1_1 = $1_1 & 3;
     if ($3_1 >>> 0 < ($1_1 ? 4 : 8) + $2_1 >>> 0) {
      break block
     }
     if ($2_1 + 39 >>> 0 < $3_1 >>> 0 ? $1_1 : 0) {
      break block1
     }
     $80($0_1);
    }
    return;
   }
   $48(1055028, 46, 1055076);
   wasm2js_trap();
  }
  $48(1055092, 46, 1055140);
  wasm2js_trap();
 }
 
 function $86($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263756];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[263755];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263754];
  HEAP32[$0_1 >> 2] = HEAP32[263753];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $87($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $84($0_1, $3_1, $2_1);
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block;
    }
    if (!$2_1) {
     break block1
    }
   }
   $102(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $88($0_1, $1_1) {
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
   $84($0_1, $5_1, $3_1)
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
 
 function $89($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $42($0_1, 1054916, $1_1, $2_1) | 0;
 }
 
 function $90($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $91($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $73(8);
  if (!$1_1) {
   $76();
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1055216;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $92($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1055216;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $93($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $2_1;
 }
 
 function $94($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = 31;
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  if ($1_1 >>> 0 < 16777216) {
   $3_1 = Math_clz32($1_1 >>> 8 | 0);
   $2_1 = ($1_1 >>> 38 - $3_1 & 1 | $3_1 << 1) ^ 62;
  }
  HEAP32[$0_1 + 28 >> 2] = $2_1;
  $4_1 = ($2_1 << 2) + 1055812 | 0;
  $3_1 = 1 << $2_1;
  if (!($3_1 & HEAP32[264056])) {
   HEAP32[$4_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $4_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[264056] = $3_1 | HEAP32[264056];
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
 
 function $95($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1055812 | 0;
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
     (wasm2js_i32$0 = 1056220, wasm2js_i32$1 = HEAP32[264055] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 1056224, wasm2js_i32$1 = HEAP32[264056] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $96($0_1, $1_1) {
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
     if (($0_1 | 0) == HEAP32[264059]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[264057] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $95($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[264060]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[264059]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $95($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[264059] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[264057] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $94($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[264055];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[264055] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1055956 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1055956 | 0;
      $1_1 = HEAP32[$1_1 + 1055964 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[264060] = $0_1;
    $1_1 = HEAP32[264058] + $1_1 | 0;
    HEAP32[264058] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[264059] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[264057] = 0;
    HEAP32[264059] = 0;
   }
   return;
  }
  HEAP32[264059] = $0_1;
  $1_1 = HEAP32[264057] + $1_1 | 0;
  HEAP32[264057] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $97($0_1) {
  var $1_1 = 0, $2_1 = Math_fround(0), $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0);
  $6_1 = global$0 - 16 | 0;
  $4_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
  $1_1 = $4_1 >>> 31 | 0;
  block1 : {
   block3 : {
    block5 : {
     block4 : {
      block2 : {
       $3_1 = $4_1 & 2147483647;
       block : {
        if ($3_1 >>> 0 >= 1118743632) {
         if ($3_1 >>> 0 > 2139095040) {
          return $0_1
         }
         if ($3_1 >>> 0 <= 1118925335) {
          if (($4_1 | 0) >= 0) {
           break block
          }
          HEAPF32[$6_1 + 8 >> 2] = Math_fround(-1.1754943508222875e-38) / $0_1;
          break block;
         }
         if (($4_1 | 0) < 0) {
          HEAPF32[$6_1 + 8 >> 2] = Math_fround(-1.1754943508222875e-38) / $0_1;
          if ($3_1 >>> 0 <= 1120924084) {
           break block
          }
          break block1;
         }
         return Math_fround($0_1 * Math_fround(1701411834604692317316873.0e14));
        }
        if ($3_1 >>> 0 <= 1051816472) {
         if ($3_1 >>> 0 <= 956301312) {
          break block2
         }
         $1_1 = 0;
         $5_1 = $0_1;
         break block3;
        }
        if ($3_1 >>> 0 <= 1065686418) {
         break block4
        }
       }
       $2_1 = Math_fround(Math_fround($0_1 * Math_fround(1.4426950216293335)) + HEAPF32[($1_1 << 2) + 1055248 >> 2]);
       if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
        $1_1 = ~~$2_1
       } else {
        $1_1 = -2147483648
       }
       break block5;
      }
      HEAPF32[$6_1 + 12 >> 2] = $0_1 + Math_fround(1701411834604692317316873.0e14);
      return Math_fround($0_1 + Math_fround(1.0));
     }
     $1_1 = !$1_1 - $1_1 | 0;
    }
    $2_1 = Math_fround($1_1 | 0);
    $0_1 = Math_fround($0_1 + Math_fround($2_1 * Math_fround(-.693145751953125)));
    $7_1 = Math_fround($2_1 * Math_fround(1.428606765330187e-06));
    $5_1 = Math_fround($0_1 - $7_1);
   }
   $2_1 = $5_1;
   $5_1 = $0_1;
   $0_1 = Math_fround($2_1 * $2_1);
   $0_1 = Math_fround($2_1 - Math_fround($0_1 * Math_fround(Math_fround($0_1 * Math_fround(-2.7667332906275988e-03)) + Math_fround(.16666625440120697))));
   $2_1 = Math_fround(Math_fround($5_1 + Math_fround(Math_fround(Math_fround($2_1 * $0_1) / Math_fround(Math_fround(2.0) - $0_1)) - $7_1)) + Math_fround(1.0));
   if (!$1_1) {
    break block1
   }
   block6 : {
    block8 : {
     block7 : {
      if (($1_1 | 0) <= 127) {
       if (($1_1 | 0) >= -126) {
        break block6
       }
       $2_1 = Math_fround($2_1 * Math_fround(1.9721522630525295e-31));
       if ($1_1 >>> 0 <= 4294967067) {
        break block7
       }
       $1_1 = $1_1 + 102 | 0;
       break block6;
      }
      $2_1 = Math_fround($2_1 * Math_fround(1701411834604692317316873.0e14));
      if ($1_1 >>> 0 > 254) {
       break block8
      }
      $1_1 = $1_1 - 127 | 0;
      break block6;
     }
     $2_1 = Math_fround($2_1 * Math_fround(1.9721522630525295e-31));
     $1_1 = ($1_1 >>> 0 <= 4294966966 ? -330 : $1_1) + 204 | 0;
     break block6;
    }
    $2_1 = Math_fround($2_1 * Math_fround(1701411834604692317316873.0e14));
    $1_1 = ($1_1 >>> 0 >= 381 ? 381 : $1_1) - 254 | 0;
   }
   $2_1 = Math_fround($2_1 * (wasm2js_scratch_store_i32(2, ($1_1 << 23) + 1065353216 & 2139095040), wasm2js_scratch_load_f32()));
  }
  return $2_1;
 }
 
 function $98($0_1, $1_1, $2_1) {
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
  $103($3_1 + 480 | 0, 0, 80);
  $12_1 = HEAP32[263814];
  $6_1 = $12_1;
  $7_1 = ($2_1 - 3 | 0) / 24 | 0;
  $18_1 = ($7_1 | 0) > 0 ? $7_1 : 0;
  $7_1 = $18_1;
  $10_1 = ($7_1 << 2) + 1055272 | 0;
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
      HEAPF64[$5_1 >> 3] = HEAP32[($18_1 + $3_1 << 2) + 1055272 >> 2];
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
      $4_1 = $4_1 + HEAPF64[$3_1 + 1055536 >> 3] * HEAPF64[$16_1 >> 3] + HEAPF64[$3_1 + 1055544 >> 3] * HEAPF64[$16_1 + 8 >> 3];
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
    $4_1 = $4_1 + HEAPF64[($5_1 << 3) + 1055536 >> 3] * HEAPF64[($9_1 + 320 | 0) + ($0_1 + $5_1 << 3) >> 3];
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
 
 function $99($0_1) {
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
            $3_1 = $98($5_1, $5_1 + 8 | 0, $3_1);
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
 
 function $100($0_1) {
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
              $3_1 = $98($5_1, $5_1 + 8 | 0, $3_1);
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
 
 function $101($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $102($0_1, $1_1, $2_1) {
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
 
 function $103($0_1, $1_1, $2_1) {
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
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 var FUNCTION_TABLE = [null, $45, $35, $39, $40, $5, $6, $7, $5, $9, $10, $47, $85, $87, $88, $89, $90, $91, $92, $93, $79, $81, $82, $83, $74, $75, $86];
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
  "add_ball": $11, 
  "add_jelly": $14, 
  "count": $22, 
  "grab": $23, 
  "points": $24, 
  "push": $25, 
  "release": $27, 
  "rescued": $28, 
  "reset": $29, 
  "set_material": $30, 
  "step": $31
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var add_ball = retasmFunc.add_ball;
export var add_jelly = retasmFunc.add_jelly;
export var count = retasmFunc.count;
export var grab = retasmFunc.grab;
export var points = retasmFunc.points;
export var push = retasmFunc.push;
export var release = retasmFunc.release;
export var rescued = retasmFunc.rescued;
export var reset = retasmFunc.reset;
export var set_material = retasmFunc.set_material;
export var step = retasmFunc.step;
