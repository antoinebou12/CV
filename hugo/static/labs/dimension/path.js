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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "YXNzZXJ0aW9uIGZhaWxlZDogc3RhcnQgPCBuICYmIGdvYWwgPCBuAGEBEABzAAAAXQAAAAUAAABhARAAcwAAAG4AAAATAAAAYQEQAHMAAAB3AAAAGQAAACBpbmRleCBvdXQgb2YgYm91bmRzOiB0aGUgbGVuIGlzIMASIGJ1dCB0aGUgaW5kZXggaXMgwABDOlxVc2Vyc1xhbnRvaVxBcHBEYXRhXExvY2FsXFRlbXBcY2xhdWRlXHNcMDc2MTU1NDQwMjQ2XHNjcmF0Y2hwYWRcdjJcbGFic1xkaW1lbnNpb25cc3JjXG1hdGhsaWJcc3JjXGdyYXBoXHR5cGVzLnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvc3RkL3NyYy9zeXMvc3luYy9yd2xvY2svbm9fdGhyZWFkcy5ycwBDOlxVc2Vyc1xhbnRvaVxBcHBEYXRhXExvY2FsXFRlbXBcY2xhdWRlXHNcMDc2MTU1NDQwMjQ2XHNjcmF0Y2hwYWRcdjJcbGFic1xkaW1lbnNpb25cc3JjXG1hdGhsaWJcc3JjXGdyYXBoXGFzdGFyLnJzAHNyY1xwYXRoLnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMvbW9kLnJzAC9jYXJnby9yZWdpc3RyeS8yNWNkZDU3ZmFlOWYwNDYyL2RsbWFsbG9jLTAuMi4xNC9zcmMvZGxtYWxsb2MucnMAANUBEAALAAAADwAAABsAAADVARAACwAAAEwAAAAWAAAAYXNzZXJ0aW9uIGZhaWxlZDogdSA8IHNlbGYubo8AEABzAAAA8AAAAAkAAACPABAAcwAAAPEAAAAXAAAAl6CJW1oPgw3JX2A1wukH4YwkZx5FjghjJfAVChe+BpT3eOpLABrFPl7828t1IwsgObEhWO2VOFeuFH2Iq6hEr0qlR4aLMBumTZKe51Nv5Xo804Xm3GlcKTcu9Sj0Zo82QRk/oQHYUEnRTIS70FkSqcjEh4J0vJ9WpGRtxq26A0A02eL6fHsFyiaTdn7/UlXUz8474y8QOhG2vRwq37eq1Xf4mAIsmqNG3Zllm6crrAmBFif9E2Jsbk9x4OiyuXBo2vZh5Psi8sHu0pAMv7Oi8VEzkev5Du9rMcDWH7XHap24VMywc3kyLX8Elv6K7M1d3nJDHRhI842Aw05C1z2ctNUBEAALAAAAMAAAABEAAADVARAACwAAADMAAAAbAAAA1QEQAAsAAAA6AAAAFQAAANUBEAALAAAAPgAAADAAAADVARAACwAAACAAAAAbAAAA1QEQAAsAAAAjAAAAGgAAANUBEAALAAAASwAAACIAAABjYXBhY2l0eSBvdmVyZmxvdwAAAOEBEABQAAAAHQAAAAUAAABjYWxsZWQgYE9wdGlvbjo6dW53cmFwKClgIG9uIGEgYE5vbmVgIHZhbHVlMDAwMTAyMDMwNDA1MDYwNzA4MDkxMDExMTIxMzE0MTUxNjE3MTgxOTIwMjEyMjIzMjQyNTI2MjcyODI5MzAzMTMyMzMzNDM1MzYzNzM4Mzk0MDQxNDI0MzQ0NDU0NjQ3NDg0OTUwNTE1MjUzNTQ1NTU2NTc1ODU5NjA2MTYyNjM2NDY1NjY2NzY4Njk3MDcxNzI3Mzc0NzU3Njc3Nzg3OTgwODE4MjgzODQ4NTg2ODc4ODg5OTA5MTkyOTM5NDk1OTY5Nzk4OTlhdHRlbXB0IHRvIGRpdmlkZSBieSB6ZXJvYXR0ZW1wdCB0byBjYWxjdWxhdGUgdGhlIHJlbWFpbmRlciB3aXRoIGEgZGl2aXNvciBvZiB6ZXJvAAAAjwAQAHMAAABHAAAAGQAAAGEBEABzAAAAigAAABkAAAADAAAADAAAAAQAAAAEAAAABQAAAAYAAAAAAAAACAAAAAQAAAAHAAAACAAAAAkAAAAKAAAACwAAABAAAAAEAAAADAAAAA0AAAAOAAAADwAAAFz26V/cAva58cFwbPJhwSSk2D2qiUWnWu5qjyYky4i1YXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPj0gc2l6ZSArIG1pbl9vdmVyaGVhZAAAMgIQAEAAAADpBAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplIDw9IHNpemUgKyBtYXhfb3ZlcmhlYWQAADICEABAAAAA7wQAAA0AAAAyAhAAQAAAAE0FAAAeAAAAcndsb2NrIG92ZXJmbG93ZWQgcmVhZCBsb2NrcwMBEABdAAAAGAAAACwAAAAAAAAACAAAAAQAAAAQAAAAAwAAAAwAAAAEAAAAEQ==");
  base64DecodeToExistingUint8Array(bufferView, 1050392, "/////w==");
  base64DecodeToExistingUint8Array(bufferView, 1050420, "BAAAAAEAAAAE");
  base64DecodeToExistingUint8Array(bufferView, 1050886, "AQD/Dw==");
}

  var scratchBuffer = new ArrayBuffer(16);
  var i32ScratchView = new Int32Array(scratchBuffer);
  var f32ScratchView = new Float32Array(scratchBuffer);
  var f64ScratchView = new Float64Array(scratchBuffer);
  
  function wasm2js_scratch_load_i32(index) {
    return i32ScratchView[index];
  }
      
  function wasm2js_scratch_store_i32(index, value) {
    i32ScratchView[index] = value;
  }
      
  function wasm2js_scratch_load_f64() {
    return f64ScratchView[0];
  }
      
  function wasm2js_scratch_store_f64(value) {
    f64ScratchView[0] = value;
  }
      function wasm2js_trap() { throw new Error('abort'); }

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
 function $0() {
  return HEAP32[262605];
 }
 
 function $1($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = +$1_1;
  $2_1 = +$2_1;
  var $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0.0, $18_1 = 0.0, $19_1 = 0, $20_1 = 0.0, $21_1 = 0, $22_1 = 0.0, $23_1 = 0.0, $24_1 = 0.0, $25_1 = 0.0, $26_1 = 0.0, $27_1 = 0;
  $7_1 = Math_imul($0_1, $0_1);
  $6_1 = $7_1 << 3;
  block24 : {
   block23 : {
    block3 : {
     block4 : {
      block2 : {
       block : {
        if ($7_1 >>> 0 > 536870911) {
         break block
        }
        if ($6_1 >>> 0 >= 2147483641) {
         break block
        }
        block1 : {
         if (!$6_1) {
          $10_1 = 8;
          break block1;
         }
         $21_1 = $7_1;
         $10_1 = $28($6_1);
         if (!$10_1) {
          break block2
         }
        }
        if (!$7_1) {
         break block3
        }
        if (!$0_1) {
         break block4
        }
        $23_1 = $1_1 * 9.1;
        $24_1 = $1_1 * 17.3;
        $22_1 = +($0_1 >>> 0);
        while (1) {
         $6_1 = $8_1 + 1 | 0;
         $4_1 = ($8_1 >>> 0) / ($0_1 >>> 0) | 0;
         $25_1 = $23_1 + $2_1 * (+($4_1 >>> 0) / $22_1) + .71;
         $26_1 = $24_1 + $2_1 * (+($8_1 - Math_imul($0_1, $4_1) >>> 0) / $22_1) + .37;
         $18_1 = 0.0;
         $19_1 = 5;
         $15_1 = 1.0;
         $14_1 = 1.0;
         $20_1 = 0.0;
         while (1) {
          $1_1 = $25_1 * $14_1;
          $3_1 = $1_1;
          $1_1 = Math_floor($1_1);
          if (Math_abs($1_1) < 2147483647.0) {
           $11_1 = ~~$1_1
          } else {
           $11_1 = -2147483648
          }
          $5_1 = $3_1 - +($11_1 | 0);
          $3_1 = $26_1 * $14_1;
          $1_1 = Math_floor($3_1);
          if (Math_abs($1_1) < 2147483647.0) {
           $4_1 = ~~$1_1
          } else {
           $4_1 = -2147483648
          }
          $12_1 = HEAPU8[($4_1 + 1 & 255) + 1049296 | 0];
          $9_1 = $3_1 - +($4_1 | 0);
          $16_1 = $9_1;
          block8 : {
           block6 : {
            block5 : {
             block7 : {
              $4_1 = HEAPU8[($4_1 & 255) + 1049296 | 0];
              switch ((HEAPU8[($11_1 + $4_1 & 255) + 1049296 | 0] & 3) - 1 | 0) {
              case 0:
               break block5;
              case 1:
               break block6;
              case 2:
               break block7;
              default:
               break block8;
              };
             }
             $16_1 = -$5_1;
             break block8;
            }
            $16_1 = -$9_1;
            break block8;
           }
           $16_1 = $5_1;
          }
          $13_1 = $9_1 + -1.0;
          $17_1 = $13_1;
          block12 : {
           block10 : {
            switch ((HEAPU8[($11_1 + $12_1 & 255) + 1049296 | 0] & 3) - 1 | 0) {
            case 2:
             $17_1 = -$5_1;
             break block12;
            case 0:
             $17_1 = -$13_1;
             break block12;
            case 1:
             break block10;
            default:
             break block12;
            };
           }
           $17_1 = $5_1;
          }
          $3_1 = $5_1 + -1.0;
          $1_1 = $9_1;
          block16 : {
           block14 : {
            block13 : {
             block15 : {
              $27_1 = $4_1;
              $4_1 = $11_1 + 1 | 0;
              switch ((HEAPU8[($27_1 + $4_1 & 255) + 1049296 | 0] & 3) - 1 | 0) {
              case 0:
               break block13;
              case 1:
               break block14;
              case 2:
               break block15;
              default:
               break block16;
              };
             }
             $1_1 = -$3_1;
             break block16;
            }
            $1_1 = -$9_1;
            break block16;
           }
           $1_1 = $3_1;
          }
          block20 : {
           block18 : {
            switch ((HEAPU8[($4_1 + $12_1 & 255) + 1049296 | 0] & 3) - 1 | 0) {
            case 2:
             $13_1 = -$3_1;
             break block20;
            case 0:
             $13_1 = -$13_1;
             break block20;
            case 1:
             break block18;
            default:
             break block20;
            };
           }
           $13_1 = $3_1;
          }
          $5_1 = $5_1 * ($5_1 * $5_1) * ($5_1 * ($5_1 * 6.0 + -15.0) + 10.0);
          $9_1 = $9_1 * ($9_1 * $9_1) * ($9_1 * ($9_1 * 6.0 + -15.0) + 10.0);
          $3_1 = 1.0 - $9_1;
          $18_1 = $18_1 + $15_1 * ((1.0 - $5_1) * ($3_1 * $16_1 + $9_1 * $17_1) + $5_1 * ($3_1 * $1_1 + $9_1 * $13_1));
          $20_1 = $15_1 + $20_1;
          $14_1 = $14_1 + $14_1;
          $15_1 = $15_1 * .45;
          $19_1 = $19_1 - 1 | 0;
          if ($19_1) {
           continue
          }
          break;
         };
         HEAPF64[($8_1 << 3) + $10_1 >> 3] = $18_1 / $20_1;
         $8_1 = $6_1;
         if (($6_1 | 0) != ($7_1 | 0)) {
          continue
         }
         break;
        };
        block22 : {
         block21 : {
          if ($7_1 >>> 0 <= 3) {
           $1_1 = HEAPF64[$10_1 >> 3];
           $1_1 = $1_1 != $1_1 ? 1797693134862315708145274.0e284 : $1_1;
           $1_1 = $1_1 < 1797693134862315708145274.0e284 ? $1_1 : 1797693134862315708145274.0e284;
           $3_1 = -1797693134862315708145274.0e284;
           $4_1 = 0;
           break block21;
          }
          $11_1 = $7_1 & 1;
          $8_1 = $7_1 & 536870908;
          $1_1 = 1797693134862315708145274.0e284;
          $4_1 = 0;
          $6_1 = $10_1;
          while (1) {
           $3_1 = HEAPF64[$6_1 >> 3];
           $2_1 = $1_1 != $1_1 ? $3_1 : $1_1;
           $1_1 = $3_1 != $3_1 ? $2_1 : $3_1;
           $3_1 = HEAPF64[$6_1 + 8 >> 3];
           $1_1 = $1_1 > $2_1 ? $2_1 : $1_1;
           $2_1 = $1_1 != $1_1 ? $3_1 : $1_1;
           $1_1 = $3_1 != $3_1 ? $2_1 : $3_1;
           $3_1 = HEAPF64[$6_1 + 16 >> 3];
           $1_1 = $1_1 > $2_1 ? $2_1 : $1_1;
           $2_1 = $1_1 != $1_1 ? $3_1 : $1_1;
           $1_1 = $3_1 != $3_1 ? $2_1 : $3_1;
           $3_1 = HEAPF64[$6_1 + 24 >> 3];
           $1_1 = $1_1 > $2_1 ? $2_1 : $1_1;
           $2_1 = $1_1 != $1_1 ? $3_1 : $1_1;
           $1_1 = $3_1 != $3_1 ? $2_1 : $3_1;
           $1_1 = $1_1 > $2_1 ? $2_1 : $1_1;
           $6_1 = $6_1 + 32 | 0;
           $4_1 = $4_1 + 4 | 0;
           if (($8_1 | 0) != ($4_1 | 0)) {
            continue
           }
           break;
          };
          if ($11_1) {
           $3_1 = HEAPF64[($4_1 << 3) + $10_1 >> 3];
           $2_1 = $1_1 != $1_1 ? $3_1 : $1_1;
           $1_1 = $3_1 != $3_1 ? $2_1 : $3_1;
           $1_1 = $1_1 > $2_1 ? $2_1 : $1_1;
          }
          $11_1 = $7_1 & 1;
          $8_1 = $7_1 & 536870908;
          $3_1 = -1797693134862315708145274.0e284;
          $4_1 = 0;
          $6_1 = $10_1;
          while (1) {
           $2_1 = HEAPF64[$6_1 >> 3];
           $3_1 = $3_1 != $3_1 ? $2_1 : $3_1;
           $2_1 = $2_1 != $2_1 ? $3_1 : $2_1;
           $5_1 = HEAPF64[$6_1 + 8 >> 3];
           $2_1 = $2_1 < $3_1 ? $3_1 : $2_1;
           $3_1 = $2_1 != $2_1 ? $5_1 : $2_1;
           $2_1 = $5_1 != $5_1 ? $3_1 : $5_1;
           $5_1 = HEAPF64[$6_1 + 16 >> 3];
           $2_1 = $2_1 < $3_1 ? $3_1 : $2_1;
           $3_1 = $2_1 != $2_1 ? $5_1 : $2_1;
           $2_1 = $5_1 != $5_1 ? $3_1 : $5_1;
           $5_1 = HEAPF64[$6_1 + 24 >> 3];
           $2_1 = $2_1 < $3_1 ? $3_1 : $2_1;
           $3_1 = $2_1 != $2_1 ? $5_1 : $2_1;
           $2_1 = $5_1 != $5_1 ? $3_1 : $5_1;
           $3_1 = $2_1 < $3_1 ? $3_1 : $2_1;
           $6_1 = $6_1 + 32 | 0;
           $4_1 = $4_1 + 4 | 0;
           if (($8_1 | 0) != ($4_1 | 0)) {
            continue
           }
           break;
          };
          if (!$11_1) {
           break block22
          }
         }
         $2_1 = HEAPF64[($4_1 << 3) + $10_1 >> 3];
         $3_1 = $3_1 != $3_1 ? $2_1 : $3_1;
         $2_1 = $2_1 != $2_1 ? $3_1 : $2_1;
         $3_1 = $2_1 < $3_1 ? $3_1 : $2_1;
        }
        $12_1 = 0;
        HEAP32[262725] = $0_1;
        $0_1 = $7_1 << 2;
        $8_1 = $28($0_1);
        if (!$8_1) {
         break block23
        }
        $2_1 = $3_1 - $1_1;
        if (($7_1 | 0) != 1) {
         $11_1 = $7_1 & 1;
         $0_1 = $7_1 & 536870908;
         $6_1 = $8_1;
         $4_1 = $10_1;
         while (1) {
          HEAPF32[$6_1 >> 2] = (HEAPF64[$4_1 >> 3] - $1_1) / $2_1;
          HEAPF32[$6_1 + 4 >> 2] = (HEAPF64[$4_1 + 8 >> 3] - $1_1) / $2_1;
          $6_1 = $6_1 + 8 | 0;
          $4_1 = $4_1 + 16 | 0;
          $12_1 = $12_1 + 2 | 0;
          if (($0_1 | 0) != ($12_1 | 0)) {
           continue
          }
          break;
         };
         if (!$11_1) {
          break block24
         }
        }
        HEAPF32[($12_1 << 2) + $8_1 >> 2] = (HEAPF64[($12_1 << 3) + $10_1 >> 3] - $1_1) / $2_1;
        break block24;
       }
       $2(0);
       wasm2js_trap();
      }
      $2(8);
      wasm2js_trap();
     }
     $3(1049204);
     wasm2js_trap();
    }
    $7_1 = 0;
    HEAP32[262725] = $0_1;
    $8_1 = 4;
    break block24;
   }
   $2(4);
   wasm2js_trap();
  }
  $0_1 = HEAP32[262723];
  if ($0_1) {
   $4(HEAP32[262605], $0_1 << 2)
  }
  HEAP32[262605] = $8_1;
  HEAP32[262723] = $7_1;
  HEAP32[262724] = $7_1;
  if ($21_1) {
   $4($10_1, $21_1 << 3)
  }
 }
 
 function $2($0_1) {
  if ($0_1) {
   $31();
   wasm2js_trap();
  }
  $16();
  wasm2js_trap();
 }
 
 function $3($0_1) {
  $17(1049968, 115, $0_1);
  wasm2js_trap();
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
    $35($0_1);
    return;
   }
   $11(1050172, 46, 1050220);
   wasm2js_trap();
  }
  $11(1050236, 46, 1050284);
  wasm2js_trap();
 }
 
 function $5($0_1, $1_1, $2_1) {
  $0_1 = +$0_1;
  $1_1 = Math_fround($1_1);
  $2_1 = +$2_1;
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0.0, $19_1 = 0, $20_1 = 0, $21_1 = Math_fround(0), $22_1 = 0.0, $23_1 = 0;
  $8_1 = global$0 - 80 | 0;
  global$0 = $8_1;
  $13_1 = HEAP32[262725];
  block5 : {
   block10 : {
    block8 : {
     block7 : {
      block14 : {
       block12 : {
        block11 : {
         block4 : {
          block3 : {
           block2 : {
            block : {
             $10_1 = $28(128);
             if ($10_1) {
              $11_1 = Math_imul($13_1, $13_1);
              $9_1 = Math_imul($11_1, 12);
              if ($11_1 >>> 0 >= 178956971) {
               break block
              }
              block1 : {
               if (!$9_1) {
                $14_1 = 4;
                break block1;
               }
               $23_1 = $11_1;
               $14_1 = $28($9_1);
               if (!$14_1) {
                break block2
               }
              }
              if ($11_1 >>> 0 >= 2) {
               $4_1 = $11_1 - 1 | 0;
               $5_1 = $4_1 & 3;
               $3_1 = $14_1;
               if (($11_1 | 0) != 4) {
                $7_1 = $4_1 & -4;
                while (1) {
                 HEAP32[$3_1 >> 2] = 0;
                 HEAP32[$3_1 + 4 >> 2] = 8;
                 $4_1 = $3_1 + 40 | 0;
                 HEAP32[$4_1 >> 2] = 8;
                 HEAP32[$4_1 + 4 >> 2] = 0;
                 $4_1 = $3_1 + 32 | 0;
                 HEAP32[$4_1 >> 2] = 0;
                 HEAP32[$4_1 + 4 >> 2] = 0;
                 $4_1 = $3_1 + 24 | 0;
                 HEAP32[$4_1 >> 2] = 0;
                 HEAP32[$4_1 + 4 >> 2] = 8;
                 $4_1 = $3_1 + 16 | 0;
                 HEAP32[$4_1 >> 2] = 8;
                 HEAP32[$4_1 + 4 >> 2] = 0;
                 $4_1 = $3_1 + 8 | 0;
                 HEAP32[$4_1 >> 2] = 0;
                 HEAP32[$4_1 + 4 >> 2] = 0;
                 $3_1 = $3_1 + 48 | 0;
                 $7_1 = $7_1 - 4 | 0;
                 if ($7_1) {
                  continue
                 }
                 break;
                };
                if (!$5_1) {
                 break block3
                }
               }
               while (1) {
                HEAP32[$3_1 >> 2] = 0;
                HEAP32[$3_1 + 4 >> 2] = 8;
                HEAP32[$3_1 + 8 >> 2] = 0;
                $3_1 = $3_1 + 12 | 0;
                $5_1 = $5_1 - 1 | 0;
                if ($5_1) {
                 continue
                }
                break;
               };
               break block3;
              }
              $3_1 = $14_1;
              if ($11_1) {
               break block3
              }
              $4($10_1, 128);
              $7_1 = 4;
              $9_1 = 0;
              break block4;
             }
             $2(8);
             wasm2js_trap();
            }
            $2(0);
            wasm2js_trap();
           }
           $2(4);
           wasm2js_trap();
          }
          HEAP32[$3_1 + 8 >> 2] = 0;
          HEAP32[$3_1 + 4 >> 2] = $10_1;
          HEAP32[$3_1 >> 2] = 8;
          $20_1 = $9_1 + $14_1 | 0;
          block9 : {
           if ($13_1) {
            $7_1 = $14_1;
            $4_1 = 0;
            while (1) {
             $5_1 = HEAP32[262724];
             if ($4_1 >>> 0 >= $5_1 >>> 0) {
              break block5
             }
             $6_1 = $4_1 << 2;
             if (!(HEAPF32[$6_1 + HEAP32[262605] >> 2] < $1_1)) {
              HEAP32[$8_1 + 72 >> 2] = -1;
              HEAP32[$8_1 + 76 >> 2] = -1;
              HEAP32[$8_1 + 64 >> 2] = -1;
              HEAP32[$8_1 + 68 >> 2] = 1;
              HEAP32[$8_1 + 56 >> 2] = 1;
              HEAP32[$8_1 + 60 >> 2] = -1;
              HEAP32[$8_1 + 48 >> 2] = 1;
              HEAP32[$8_1 + 52 >> 2] = 1;
              HEAP32[$8_1 + 40 >> 2] = 0;
              HEAP32[$8_1 + 44 >> 2] = -1;
              HEAP32[$8_1 + 32 >> 2] = 0;
              HEAP32[$8_1 + 36 >> 2] = 1;
              HEAP32[$8_1 + 24 >> 2] = -1;
              HEAP32[$8_1 + 28 >> 2] = 0;
              HEAP32[$8_1 + 16 >> 2] = 1;
              HEAP32[$8_1 + 20 >> 2] = 0;
              $12_1 = ($4_1 >>> 0) / ($13_1 >>> 0) | 0;
              $10_1 = $4_1 - Math_imul($13_1, $12_1) | 0;
              $3_1 = 0;
              while (1) {
               $5_1 = ($8_1 + 8 | 0) + $3_1 | 0;
               $19_1 = HEAP32[$5_1 + 12 >> 2];
               $15_1 = $19_1 + $12_1 | 0;
               block6 : {
                if (($15_1 | 0) >= ($13_1 | 0)) {
                 break block6
                }
                $16_1 = HEAP32[$5_1 + 8 >> 2];
                $5_1 = $10_1 + $16_1 | 0;
                if (($5_1 | 0) >= ($13_1 | 0)) {
                 break block6
                }
                if (($5_1 | $15_1) < 0) {
                 break block6
                }
                $17_1 = $5_1 + Math_imul($13_1, $15_1) | 0;
                $15_1 = HEAP32[262724];
                if ($17_1 >>> 0 >= $15_1 >>> 0) {
                 break block7
                }
                $5_1 = HEAP32[262605];
                $21_1 = HEAPF32[$5_1 + ($17_1 << 2) >> 2];
                if ($21_1 < $1_1) {
                 break block6
                }
                if ($4_1 >>> 0 >= $15_1 >>> 0) {
                 break block8
                }
                $18_1 = Math_sqrt(+(Math_imul($19_1, $19_1) + Math_imul($16_1, $16_1) | 0));
                $22_1 = $2_1 * +Math_fround(Math_abs(Math_fround($21_1 - HEAPF32[$5_1 + $6_1 >> 2]))) / $18_1;
                $18_1 = $18_1 * ($22_1 * ($0_1 * $22_1) + 1.0);
                $16_1 = HEAP32[$7_1 + 8 >> 2];
                if (($16_1 | 0) == HEAP32[$7_1 >> 2]) {
                 $6($7_1)
                }
                $5_1 = HEAP32[$7_1 + 4 >> 2] + ($16_1 << 4) | 0;
                HEAPF64[$5_1 + 8 >> 3] = $18_1;
                HEAP32[$5_1 >> 2] = $17_1;
                HEAP32[$7_1 + 8 >> 2] = $16_1 + 1;
               }
               $3_1 = $3_1 + 8 | 0;
               if (($3_1 | 0) != 64) {
                continue
               }
               break;
              };
             }
             $4_1 = $4_1 + 1 | 0;
             $7_1 = $7_1 + 12 | 0;
             if (($20_1 | 0) != ($7_1 | 0)) {
              continue
             }
             break;
            };
            break block9;
           }
           $3_1 = HEAP32[262605];
           $5_1 = HEAP32[262724];
           $7_1 = $5_1;
           $4_1 = $9_1;
           while (1) {
            if (!$7_1) {
             break block10
            }
            if (!(HEAPF32[$3_1 >> 2] < $1_1)) {
             break block11
            }
            if (($6_1 | 1) == ($5_1 | 0)) {
             break block10
            }
            if (!(HEAPF32[$3_1 + 4 >> 2] < $1_1)) {
             break block11
            }
            if (($6_1 | 2) == ($5_1 | 0)) {
             break block10
            }
            if (!(HEAPF32[$3_1 + 8 >> 2] < $1_1)) {
             break block11
            }
            if (($6_1 | 3) == ($5_1 | 0)) {
             break block10
            }
            if (!(HEAPF32[$3_1 + 12 >> 2] < $1_1)) {
             break block11
            }
            $7_1 = $7_1 - 4 | 0;
            $3_1 = $3_1 + 16 | 0;
            $6_1 = $6_1 + 4 | 0;
            $4_1 = $4_1 - 48 | 0;
            if ($4_1) {
             continue
            }
            break;
           };
          }
          $7_1 = $28($9_1);
          if (!$7_1) {
           break block12
          }
          $3_1 = $7_1;
          block13 : {
           if ($11_1 >>> 0 < 2) {
            break block13
           }
           $4_1 = $11_1 - 1 | 0;
           $6_1 = $4_1 & 3;
           if (($11_1 | 0) != 4) {
            $5_1 = $4_1 & -4;
            while (1) {
             HEAP32[$3_1 >> 2] = 0;
             HEAP32[$3_1 + 4 >> 2] = 8;
             $4_1 = $3_1 + 40 | 0;
             HEAP32[$4_1 >> 2] = 8;
             HEAP32[$4_1 + 4 >> 2] = 0;
             $4_1 = $3_1 + 32 | 0;
             HEAP32[$4_1 >> 2] = 0;
             HEAP32[$4_1 + 4 >> 2] = 0;
             $4_1 = $3_1 + 24 | 0;
             HEAP32[$4_1 >> 2] = 0;
             HEAP32[$4_1 + 4 >> 2] = 8;
             $4_1 = $3_1 + 16 | 0;
             HEAP32[$4_1 >> 2] = 8;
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
            if (!$6_1) {
             break block13
            }
           }
           while (1) {
            HEAP32[$3_1 >> 2] = 0;
            HEAP32[$3_1 + 4 >> 2] = 8;
            HEAP32[$3_1 + 8 >> 2] = 0;
            $3_1 = $3_1 + 12 | 0;
            $6_1 = $6_1 - 1 | 0;
            if ($6_1) {
             continue
            }
            break;
           };
          }
          $4_1 = 0;
          HEAP32[$3_1 + 8 >> 2] = 0;
          HEAP32[$3_1 >> 2] = 0;
          HEAP32[$3_1 + 4 >> 2] = 8;
          $3_1 = $14_1;
          while (1) {
           $9_1 = HEAP32[$3_1 + 8 >> 2];
           if ($9_1) {
            $6_1 = HEAP32[$3_1 + 4 >> 2];
            $5_1 = $6_1 + ($9_1 << 4) | 0;
            while (1) {
             $9_1 = HEAP32[$6_1 >> 2];
             if ($9_1 >>> 0 >= $11_1 >>> 0) {
              break block14
             }
             $0_1 = HEAPF64[$6_1 + 8 >> 3];
             $12_1 = Math_imul($9_1, 12) + $7_1 | 0;
             $10_1 = HEAP32[$12_1 + 8 >> 2];
             if (($10_1 | 0) == HEAP32[$12_1 >> 2]) {
              $6($12_1)
             }
             $9_1 = HEAP32[$12_1 + 4 >> 2] + ($10_1 << 4) | 0;
             HEAPF64[$9_1 + 8 >> 3] = $0_1;
             HEAP32[$9_1 >> 2] = $4_1;
             HEAP32[$12_1 + 8 >> 2] = $10_1 + 1;
             $6_1 = $6_1 + 16 | 0;
             if (($5_1 | 0) != ($6_1 | 0)) {
              continue
             }
             break;
            };
           }
           $4_1 = $4_1 + 1 | 0;
           $3_1 = $3_1 + 12 | 0;
           if (($20_1 | 0) != ($3_1 | 0)) {
            continue
           }
           break;
          };
          $4_1 = $11_1;
          $9_1 = $4_1;
         }
         $12_1 = HEAP32[262598];
         block15 : {
          if (($12_1 | 0) == -1) {
           break block15
          }
          $5_1 = HEAP32[262599];
          $6_1 = HEAP32[262600];
          if ($6_1) {
           $3_1 = $5_1;
           while (1) {
            $10_1 = HEAP32[$3_1 >> 2];
            if ($10_1) {
             $4(HEAP32[$3_1 + 4 >> 2], $10_1 << 4)
            }
            $3_1 = $3_1 + 12 | 0;
            $6_1 = $6_1 - 1 | 0;
            if ($6_1) {
             continue
            }
            break;
           };
          }
          if ($12_1) {
           $4($5_1, Math_imul($12_1, 12))
          }
          $5_1 = HEAP32[262602];
          $6_1 = HEAP32[262603];
          if ($6_1) {
           $3_1 = $5_1;
           while (1) {
            $10_1 = HEAP32[$3_1 >> 2];
            if ($10_1) {
             $4(HEAP32[$3_1 + 4 >> 2], $10_1 << 4)
            }
            $3_1 = $3_1 + 12 | 0;
            $6_1 = $6_1 - 1 | 0;
            if ($6_1) {
             continue
            }
            break;
           };
          }
          $3_1 = HEAP32[262601];
          if (!$3_1) {
           break block15
          }
          $4($5_1, Math_imul($3_1, 12));
         }
         HEAP32[262604] = $11_1;
         HEAP32[262603] = $11_1;
         HEAP32[262602] = $7_1;
         HEAP32[262601] = $4_1;
         HEAP32[262600] = $9_1;
         HEAP32[262599] = $14_1;
         HEAP32[262598] = $23_1;
         global$0 = $8_1 + 80 | 0;
         return;
        }
        $3(1049568);
        wasm2js_trap();
       }
       $2(4);
       wasm2js_trap();
      }
      $7($9_1, $11_1, 1050028);
      wasm2js_trap();
     }
     $7($17_1, $15_1, 1049584);
     wasm2js_trap();
    }
    $7($4_1, $15_1, 1049600);
    wasm2js_trap();
   }
   $4_1 = $5_1;
  }
  $7($4_1, $5_1, 1049552);
  wasm2js_trap();
 }
 
 function $6($0_1) {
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
    if ($1_1 >>> 0 > 2147483640) {
     break block
    }
    block1 : {
     if ($4_1) {
      $3_1 = $26(HEAP32[$0_1 + 4 >> 2], $4_1 << 4, $1_1);
      break block1;
     }
     $3_1 = $28($1_1);
    }
    if ($3_1) {
     break block2
    }
    HEAP32[$2_1 + 12 >> 2] = 8;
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
 
 function $7($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 1;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 1;
  $17(1048664, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $8($0_1, $1_1, $2_1, $3_1) {
  $0_1 = Math_fround($0_1);
  $1_1 = Math_fround($1_1);
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  var $4_1 = Math_fround(0), $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = Math_fround(0);
  block : {
   $6_1 = HEAP32[262725];
   $8_1 = Math_imul($6_1, $6_1);
   if ($8_1) {
    if (!$6_1) {
     break block
    }
    $2_1 = Math_fround($2_1 * $2_1);
    $7_1 = HEAP32[262605];
    $9_1 = HEAP32[262724];
    while (1) {
     block1 : {
      $10_1 = ($5_1 >>> 0) / ($6_1 >>> 0) | 0;
      $4_1 = Math_fround(Math_fround($5_1 - Math_imul($10_1, $6_1) >>> 0) - $0_1);
      $11_1 = Math_fround($4_1 * $4_1);
      $4_1 = Math_fround(Math_fround($10_1 >>> 0) - $1_1);
      $4_1 = Math_fround(Math_fround($11_1 + Math_fround($4_1 * $4_1)) / $2_1);
      if (!($4_1 < Math_fround(1.0))) {
       break block1
      }
      if ($5_1 >>> 0 < $9_1 >>> 0) {
       $4_1 = Math_fround(Math_fround(1.0) - $4_1);
       $4_1 = Math_fround(Math_fround($4_1 * Math_fround($3_1 * $4_1)) + HEAPF32[$7_1 >> 2]);
       $4_1 = $4_1 < Math_fround(0.0) ? Math_fround(0.0) : $4_1;
       HEAPF32[$7_1 >> 2] = $4_1 > Math_fround(1.600000023841858) ? Math_fround(1.600000023841858) : $4_1;
       break block1;
      }
      $7($5_1, $9_1, 1049632);
      wasm2js_trap();
     }
     $7_1 = $7_1 + 4 | 0;
     $5_1 = $5_1 + 1 | 0;
     if (($8_1 | 0) != ($5_1 | 0)) {
      continue
     }
     break;
    };
   }
   return;
  }
  $3(1049616);
  wasm2js_trap();
 }
 
 function $9($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0.0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0.0, $30_1 = 0, $31_1 = 0.0;
  $10_1 = global$0 - 32 | 0;
  global$0 = $10_1;
  if (HEAP32[262598] != -1) {
   block : {
    $12_1 = HEAP32[262604];
    if ($12_1 >>> 0 <= $0_1 >>> 0) {
     break block
    }
    if ($1_1 >>> 0 >= $12_1 >>> 0) {
     break block
    }
    $25_1 = $12_1 << 3;
    block1 : {
     if ($12_1 >>> 0 > 536870911) {
      break block1
     }
     if ($25_1 >>> 0 >= 2147483641) {
      break block1
     }
     $18_1 = HEAP32[262725];
     $23_1 = $28($25_1);
     if ($23_1) {
      $2_1 = $23_1;
      block2 : {
       if ($12_1 >>> 0 < 2) {
        break block2
       }
       $6_1 = $12_1 - 1 | 0;
       $3_1 = $6_1 & 7;
       if ($12_1 - 2 >>> 0 >= 7) {
        $4_1 = $6_1 & -8;
        while (1) {
         HEAP32[$2_1 >> 2] = 0;
         HEAP32[$2_1 + 4 >> 2] = 2146435072;
         $6_1 = $2_1 + 56 | 0;
         HEAP32[$6_1 >> 2] = 0;
         HEAP32[$6_1 + 4 >> 2] = 2146435072;
         $6_1 = $2_1 + 48 | 0;
         HEAP32[$6_1 >> 2] = 0;
         HEAP32[$6_1 + 4 >> 2] = 2146435072;
         $6_1 = $2_1 + 40 | 0;
         HEAP32[$6_1 >> 2] = 0;
         HEAP32[$6_1 + 4 >> 2] = 2146435072;
         $6_1 = $2_1 + 32 | 0;
         HEAP32[$6_1 >> 2] = 0;
         HEAP32[$6_1 + 4 >> 2] = 2146435072;
         $6_1 = $2_1 + 24 | 0;
         HEAP32[$6_1 >> 2] = 0;
         HEAP32[$6_1 + 4 >> 2] = 2146435072;
         $6_1 = $2_1 + 16 | 0;
         HEAP32[$6_1 >> 2] = 0;
         HEAP32[$6_1 + 4 >> 2] = 2146435072;
         $6_1 = $2_1 + 8 | 0;
         HEAP32[$6_1 >> 2] = 0;
         HEAP32[$6_1 + 4 >> 2] = 2146435072;
         $2_1 = $2_1 - -64 | 0;
         $4_1 = $4_1 - 8 | 0;
         if ($4_1) {
          continue
         }
         break;
        };
        if (!$3_1) {
         break block2
        }
       }
       while (1) {
        HEAP32[$2_1 >> 2] = 0;
        HEAP32[$2_1 + 4 >> 2] = 2146435072;
        $2_1 = $2_1 + 8 | 0;
        $3_1 = $3_1 - 1 | 0;
        if ($3_1) {
         continue
        }
        break;
       };
      }
      HEAP32[$2_1 >> 2] = 0;
      HEAP32[$2_1 + 4 >> 2] = 2146435072;
      $24_1 = $10($25_1);
      if ($24_1) {
       $2_1 = $23_1 + ($0_1 << 3) | 0;
       HEAP32[$2_1 >> 2] = 0;
       HEAP32[$2_1 + 4 >> 2] = 0;
       if ($18_1) {
        HEAP32[$10_1 + 16 >> 2] = 0;
        HEAP32[$10_1 + 8 >> 2] = 0;
        HEAP32[$10_1 + 12 >> 2] = 8;
        $6($10_1 + 8 | 0);
        $4_1 = HEAP32[$10_1 + 12 >> 2];
        HEAP32[$4_1 + 8 >> 2] = $0_1;
        $3_1 = ($0_1 >>> 0) / ($18_1 >>> 0) | 0;
        $2_1 = $0_1 - Math_imul($3_1, $18_1) | 0;
        $15_1 = ($1_1 >>> 0) / ($18_1 >>> 0) | 0;
        $19_1 = $1_1 - Math_imul($18_1, $15_1) | 0;
        $21_1 = +(($2_1 >>> 0 > $19_1 >>> 0 ? $2_1 - $19_1 | 0 : $19_1 - $2_1 | 0) >>> 0);
        $13_1 = +(($3_1 >>> 0 > $15_1 >>> 0 ? $3_1 - $15_1 | 0 : $15_1 - $3_1 | 0) >>> 0);
        HEAPF64[$4_1 >> 3] = Math_max($21_1, $13_1) + Math_min($13_1, $21_1) * .41421356237309515;
        $11_1 = 1;
        block13 : {
         while (1) {
          $5_1 = $11_1 - 1 | 0;
          HEAP32[$10_1 + 16 >> 2] = $5_1;
          $2_1 = ($5_1 << 4) + $4_1 | 0;
          $20_1 = HEAP32[$2_1 + 8 >> 2];
          $7_1 = HEAP32[$2_1 >> 2];
          $2_1 = HEAP32[$2_1 + 4 >> 2];
          $22_1 = $2_1;
          block3 : {
           if (!$5_1) {
            $6_1 = $7_1;
            $14_1 = $2_1;
            $8_1 = $20_1;
            break block3;
           }
           $8_1 = HEAP32[$4_1 + 8 >> 2];
           HEAP32[$4_1 + 8 >> 2] = $20_1;
           $6_1 = HEAP32[$4_1 >> 2];
           $14_1 = HEAP32[$4_1 + 4 >> 2];
           HEAP32[$4_1 >> 2] = $7_1;
           HEAP32[$4_1 + 4 >> 2] = $22_1;
           $2_1 = 0;
           $3_1 = 1;
           if ($11_1 >>> 0 >= 4) {
            $2_1 = $5_1 - 2 | 0;
            $30_1 = $2_1 >>> 0 <= $5_1 >>> 0 ? $2_1 : 0;
            $2_1 = 0;
            while (1) {
             $26_1 = ($3_1 << 4) + $4_1 | 0;
             $16_1 = $26_1 + 16 | 0;
             $9_1 = HEAP32[$16_1 >> 2];
             $27_1 = HEAP32[$16_1 + 4 >> 2];
             $28_1 = HEAP32[$26_1 + 4 >> 2];
             $5_1 = HEAP32[$26_1 >> 2];
             $17_1 = ($27_1 | 0) == ($28_1 | 0) & $5_1 >>> 0 >= $9_1 >>> 0 | $27_1 >>> 0 < $28_1 >>> 0;
             $16_1 = ($2_1 << 4) + $4_1 | 0;
             $2_1 = (($5_1 | 0) == ($9_1 | 0) & ($27_1 | 0) == ($28_1 | 0) ? HEAPU32[$26_1 + 24 >> 2] <= HEAPU32[$26_1 + 8 >> 2] : $17_1) + $3_1 | 0;
             $5_1 = ($2_1 << 4) + $4_1 | 0;
             $3_1 = HEAP32[$5_1 + 4 >> 2];
             HEAP32[$16_1 >> 2] = HEAP32[$5_1 >> 2];
             HEAP32[$16_1 + 4 >> 2] = $3_1;
             $3_1 = HEAP32[$5_1 + 12 >> 2];
             HEAP32[$16_1 + 8 >> 2] = HEAP32[$5_1 + 8 >> 2];
             HEAP32[$16_1 + 12 >> 2] = $3_1;
             $5_1 = $2_1 << 1;
             $3_1 = $5_1 | 1;
             if ($5_1 >>> 0 < $30_1 >>> 0) {
              continue
             }
             break;
            };
           }
           block6 : {
            block5 : {
             block4 : {
              if (($11_1 - 2 | 0) == ($3_1 | 0)) {
               $5_1 = ($2_1 << 4) + $4_1 | 0;
               $9_1 = ($3_1 << 4) + $4_1 | 0;
               $2_1 = HEAP32[$9_1 + 12 >> 2];
               HEAP32[$5_1 + 8 >> 2] = HEAP32[$9_1 + 8 >> 2];
               HEAP32[$5_1 + 12 >> 2] = $2_1;
               $2_1 = HEAP32[$9_1 + 4 >> 2];
               HEAP32[$5_1 >> 2] = HEAP32[$9_1 >> 2];
               HEAP32[$5_1 + 4 >> 2] = $2_1;
               HEAP32[$9_1 + 8 >> 2] = $20_1;
               HEAP32[$9_1 >> 2] = $7_1;
               HEAP32[$9_1 + 4 >> 2] = $22_1;
               $2_1 = $3_1;
               break block4;
              }
              $3_1 = ($2_1 << 4) + $4_1 | 0;
              HEAP32[$3_1 + 8 >> 2] = $20_1;
              HEAP32[$3_1 >> 2] = $7_1;
              HEAP32[$3_1 + 4 >> 2] = $22_1;
              if (!$2_1) {
               break block5
              }
             }
             while (1) {
              $3_1 = $2_1 - 1 >>> 1 | 0;
              $5_1 = ($3_1 << 4) + $4_1 | 0;
              $11_1 = HEAP32[$5_1 >> 2];
              $9_1 = HEAP32[$5_1 + 4 >> 2];
              if (($7_1 | 0) == ($11_1 | 0) & ($9_1 | 0) == ($22_1 | 0) ? $20_1 >>> 0 >= HEAPU32[$5_1 + 8 >> 2] : ($22_1 | 0) == ($9_1 | 0) & $7_1 >>> 0 >= $11_1 >>> 0 | $9_1 >>> 0 < $22_1 >>> 0) {
               break block6
              }
              $9_1 = ($2_1 << 4) + $4_1 | 0;
              $2_1 = HEAP32[$5_1 + 12 >> 2];
              HEAP32[$9_1 + 8 >> 2] = HEAP32[$5_1 + 8 >> 2];
              HEAP32[$9_1 + 12 >> 2] = $2_1;
              $2_1 = HEAP32[$5_1 + 4 >> 2];
              HEAP32[$9_1 >> 2] = HEAP32[$5_1 >> 2];
              HEAP32[$9_1 + 4 >> 2] = $2_1;
              $2_1 = $3_1;
              if ($2_1) {
               continue
              }
              break;
             };
            }
            $2_1 = 0;
           }
           $2_1 = ($2_1 << 4) + $4_1 | 0;
           HEAP32[$2_1 + 8 >> 2] = $20_1;
           HEAP32[$2_1 >> 2] = $7_1;
           HEAP32[$2_1 + 4 >> 2] = $22_1;
          }
          block7 : {
           if (($1_1 | 0) != ($8_1 | 0)) {
            block8 : {
             if ($8_1 >>> 0 < $12_1 >>> 0) {
              $29_1 = HEAPF64[$23_1 + ($8_1 << 3) >> 3];
              if ($29_1 == Infinity) {
               break block7
              }
              wasm2js_scratch_store_i32(0, $6_1 | 0);
              wasm2js_scratch_store_i32(1, $14_1 | 0);
              $3_1 = ($8_1 >>> 0) / ($18_1 >>> 0) | 0;
              $2_1 = $8_1 - Math_imul($3_1, $18_1) | 0;
              $21_1 = +(($2_1 >>> 0 > $19_1 >>> 0 ? $2_1 - $19_1 | 0 : $19_1 - $2_1 | 0) >>> 0);
              $13_1 = +(($3_1 >>> 0 > $15_1 >>> 0 ? $3_1 - $15_1 | 0 : $15_1 - $3_1 | 0) >>> 0);
              if (!(+wasm2js_scratch_load_f64() > $29_1 + (Math_max($21_1, $13_1) + Math_min($13_1, $21_1) * .41421356237309515))) {
               break block8
              }
              break block7;
             }
             $7($8_1, $12_1, 1048632);
             wasm2js_trap();
            }
            if (HEAPU32[262604] > $8_1 >>> 0) {
             $2_1 = HEAP32[262600];
             if ($2_1 >>> 0 > $8_1 >>> 0) {
              $3_1 = HEAP32[262599] + Math_imul($8_1, 12) | 0;
              $2_1 = HEAP32[$3_1 + 8 >> 2];
              if (!$2_1) {
               break block7
              }
              $5_1 = HEAP32[$3_1 + 4 >> 2];
              $9_1 = $5_1 + ($2_1 << 4) | 0;
              while (1) {
               block9 : {
                $17_1 = HEAP32[$5_1 >> 2];
                if ($17_1 >>> 0 < $12_1 >>> 0) {
                 $13_1 = $29_1 + HEAPF64[$5_1 + 8 >> 3];
                 $3_1 = $17_1 << 3;
                 $2_1 = $3_1 + $23_1 | 0;
                 if (!($13_1 < HEAPF64[$2_1 >> 3])) {
                  break block9
                 }
                 HEAPF64[$2_1 >> 3] = $13_1;
                 $2_1 = $3_1 + $24_1 | 0;
                 HEAP32[$2_1 + 4 >> 2] = $8_1;
                 HEAP32[$2_1 >> 2] = 1;
                 $31_1 = $13_1;
                 $3_1 = ($17_1 >>> 0) / ($18_1 >>> 0) | 0;
                 $2_1 = $17_1 - Math_imul($3_1, $18_1) | 0;
                 $21_1 = +(($2_1 >>> 0 > $19_1 >>> 0 ? $2_1 - $19_1 | 0 : $19_1 - $2_1 | 0) >>> 0);
                 $13_1 = +(($3_1 >>> 0 > $15_1 >>> 0 ? $3_1 - $15_1 | 0 : $15_1 - $3_1 | 0) >>> 0);
                 $13_1 = $31_1 + (Math_max($21_1, $13_1) + Math_min($13_1, $21_1) * .41421356237309515);
                 $3_1 = HEAP32[$10_1 + 16 >> 2];
                 if (($3_1 | 0) == HEAP32[$10_1 + 8 >> 2]) {
                  $6($10_1 + 8 | 0)
                 }
                 $4_1 = HEAP32[$10_1 + 12 >> 2];
                 $2_1 = $4_1 + ($3_1 << 4) | 0;
                 HEAP32[$2_1 + 8 >> 2] = $17_1;
                 HEAPF64[$2_1 >> 3] = $13_1;
                 HEAP32[$10_1 + 16 >> 2] = $3_1 + 1;
                 $11_1 = 0;
                 block10 : {
                  if (!$3_1) {
                   break block10
                  }
                  wasm2js_scratch_store_f64(+$13_1);
                  $2_1 = wasm2js_scratch_load_i32(1) | 0;
                  $16_1 = wasm2js_scratch_load_i32(0) | 0;
                  while (1) {
                   $6_1 = $3_1 - 1 >>> 1 | 0;
                   $7_1 = ($6_1 << 4) + $4_1 | 0;
                   $20_1 = HEAP32[$7_1 >> 2];
                   $14_1 = HEAP32[$7_1 + 4 >> 2];
                   if (($20_1 | 0) == ($16_1 | 0) & ($2_1 | 0) == ($14_1 | 0) ? $17_1 >>> 0 >= HEAPU32[$7_1 + 8 >> 2] : ($2_1 | 0) == ($14_1 | 0) & $20_1 >>> 0 <= $16_1 >>> 0 | $2_1 >>> 0 > $14_1 >>> 0) {
                    $11_1 = $3_1;
                    break block10;
                   }
                   $14_1 = ($3_1 << 4) + $4_1 | 0;
                   $3_1 = HEAP32[$7_1 + 12 >> 2];
                   HEAP32[$14_1 + 8 >> 2] = HEAP32[$7_1 + 8 >> 2];
                   HEAP32[$14_1 + 12 >> 2] = $3_1;
                   $3_1 = HEAP32[$7_1 + 4 >> 2];
                   HEAP32[$14_1 >> 2] = HEAP32[$7_1 >> 2];
                   HEAP32[$14_1 + 4 >> 2] = $3_1;
                   $3_1 = $6_1;
                   if ($3_1) {
                    continue
                   }
                   break;
                  };
                 }
                 $2_1 = ($11_1 << 4) + $4_1 | 0;
                 HEAP32[$2_1 + 8 >> 2] = $17_1;
                 HEAPF64[$2_1 >> 3] = $13_1;
                 break block9;
                }
                $7($17_1, $12_1, 1048648);
                wasm2js_trap();
               }
               $5_1 = $5_1 + 16 | 0;
               if (($9_1 | 0) != ($5_1 | 0)) {
                continue
               }
               break;
              };
              break block7;
             }
             $7($8_1, $2_1, 1049280);
             wasm2js_trap();
            }
            $11(1049236, 28, 1049264);
            wasm2js_trap();
           }
           block11 : {
            $4_1 = $28(4);
            if ($4_1) {
             HEAP32[$4_1 >> 2] = $1_1;
             HEAP32[$10_1 + 28 >> 2] = 1;
             HEAP32[$10_1 + 24 >> 2] = $4_1;
             HEAP32[$10_1 + 20 >> 2] = 1;
             $2_1 = 4;
             $8_1 = 1;
             while (1) {
              if ($1_1 >>> 0 >= $12_1 >>> 0) {
               break block11
              }
              $1_1 = ($1_1 << 3) + $24_1 | 0;
              if (HEAP32[$1_1 >> 2]) {
               $1_1 = HEAP32[$1_1 + 4 >> 2];
               if (HEAP32[$10_1 + 20 >> 2] == ($8_1 | 0)) {
                $12($10_1 + 20 | 0);
                $4_1 = HEAP32[$10_1 + 24 >> 2];
               }
               HEAP32[$2_1 + $4_1 >> 2] = $1_1;
               $8_1 = $8_1 + 1 | 0;
               HEAP32[$10_1 + 28 >> 2] = $8_1;
               $2_1 = $2_1 + 4 | 0;
               if (($0_1 | 0) != ($1_1 | 0)) {
                continue
               }
              }
              break;
             };
             $5_1 = HEAP32[$10_1 + 24 >> 2];
             $0_1 = $8_1 >>> 1 | 0;
             block12 : {
              if (!$0_1) {
               break block12
              }
              $7_1 = ($8_1 << 2) + $5_1 | 0;
              $4_1 = 0;
              if (($0_1 | 0) != 1) {
               $6_1 = $0_1 & 2147483646;
               $3_1 = $7_1 - 4 | 0;
               $2_1 = $5_1;
               while (1) {
                $0_1 = HEAP32[$3_1 >> 2];
                HEAP32[$3_1 >> 2] = HEAP32[$2_1 >> 2];
                HEAP32[$2_1 >> 2] = $0_1;
                $0_1 = $7_1 + (($4_1 ^ 1073741822) << 2) | 0;
                $1_1 = HEAP32[$0_1 >> 2];
                $11_1 = $0_1;
                $0_1 = $2_1 + 4 | 0;
                HEAP32[$11_1 >> 2] = HEAP32[$0_1 >> 2];
                HEAP32[$0_1 >> 2] = $1_1;
                $3_1 = $3_1 - 8 | 0;
                $2_1 = $2_1 + 8 | 0;
                $4_1 = $4_1 + 2 | 0;
                if (($6_1 | 0) != ($4_1 | 0)) {
                 continue
                }
                break;
               };
               if (!($8_1 & 2)) {
                break block12
               }
              }
              $0_1 = ($4_1 << 2) + $5_1 | 0;
              $1_1 = HEAP32[$0_1 >> 2];
              $2_1 = $0_1;
              $0_1 = $7_1 + (($4_1 ^ -1) << 2) | 0;
              HEAP32[$2_1 >> 2] = HEAP32[$0_1 >> 2];
              HEAP32[$0_1 >> 2] = $1_1;
             }
             $6_1 = HEAP32[$10_1 + 20 >> 2];
             break block13;
            }
            $31();
            wasm2js_trap();
           }
           $7($1_1, $12_1, 1050044);
           wasm2js_trap();
          }
          $11_1 = HEAP32[$10_1 + 16 >> 2];
          if ($11_1) {
           continue
          }
          break;
         };
         $5_1 = 4;
         $8_1 = 0;
         $6_1 = 0;
        }
        $0_1 = HEAP32[$10_1 + 8 >> 2];
        if ($0_1) {
         $4(HEAP32[$10_1 + 12 >> 2], $0_1 << 4)
        }
        $4($23_1, $25_1);
        block16 : {
         $7_1 = $28($12_1);
         if ($7_1) {
          $4_1 = $12_1 & 3;
          $0_1 = 0;
          block14 : {
           if ($12_1 >>> 0 >= 4) {
            $1_1 = $12_1 & 536870908;
            $2_1 = $24_1;
            while (1) {
             $3_1 = $0_1 + $7_1 | 0;
             HEAP8[$3_1 | 0] = HEAP32[$2_1 >> 2];
             HEAP8[$3_1 + 1 | 0] = HEAP32[$2_1 + 8 >> 2];
             HEAP8[$3_1 + 2 | 0] = HEAP32[$2_1 + 16 >> 2];
             HEAP8[$3_1 + 3 | 0] = HEAP32[$2_1 + 24 >> 2];
             $2_1 = $2_1 + 32 | 0;
             $0_1 = $0_1 + 4 | 0;
             if (($1_1 | 0) != ($0_1 | 0)) {
              continue
             }
             break;
            };
            if (!$4_1) {
             break block14
            }
           }
           $2_1 = $0_1 + $7_1 | 0;
           $3_1 = ($0_1 << 3) + $24_1 | 0;
           while (1) {
            HEAP8[$2_1 | 0] = HEAP32[$3_1 >> 2];
            $3_1 = $3_1 + 8 | 0;
            $2_1 = $2_1 + 1 | 0;
            $4_1 = $4_1 - 1 | 0;
            if ($4_1) {
             continue
            }
            break;
           };
          }
          $0_1 = HEAP32[262726];
          if ($0_1) {
           $4(HEAP32[262606], $0_1)
          }
          HEAP32[262606] = $7_1;
          HEAP32[262726] = $12_1;
          block15 : {
           if (!$8_1) {
            $11_1 = 4;
            break block15;
           }
           $0_1 = $8_1 << 2;
           $11_1 = $28($0_1);
           if (!$11_1) {
            break block16
           }
           $0_1 = $8_1 & 3;
           $1_1 = 0;
           if ($8_1 >>> 0 >= 4) {
            $3_1 = $8_1 & -4;
            $2_1 = 0;
            while (1) {
             $9_1 = $2_1 + $11_1 | 0;
             $7_1 = $2_1 + $5_1 | 0;
             HEAP32[$9_1 >> 2] = HEAP32[$7_1 >> 2];
             HEAP32[$9_1 + 4 >> 2] = HEAP32[$7_1 + 4 >> 2];
             HEAP32[$9_1 + 8 >> 2] = HEAP32[$7_1 + 8 >> 2];
             HEAP32[$9_1 + 12 >> 2] = HEAP32[$7_1 + 12 >> 2];
             $2_1 = $2_1 + 16 | 0;
             $1_1 = $1_1 + 4 | 0;
             if (($3_1 | 0) != ($1_1 | 0)) {
              continue
             }
             break;
            };
            if (!$0_1) {
             break block15
            }
           }
           $2_1 = $1_1 << 2;
           while (1) {
            HEAP32[$2_1 + $11_1 >> 2] = HEAP32[$2_1 + $5_1 >> 2];
            $2_1 = $2_1 + 4 | 0;
            $0_1 = $0_1 - 1 | 0;
            if ($0_1) {
             continue
            }
            break;
           };
          }
          $0_1 = HEAP32[262727];
          if ($0_1) {
           $4(HEAP32[262607], $0_1 << 2)
          }
          HEAP32[262607] = $11_1;
          HEAP32[262727] = $8_1;
          if ($6_1) {
           $4($5_1, $6_1 << 2)
          }
          $4($24_1, $25_1);
          global$0 = $10_1 + 32 | 0;
          return $8_1 | 0;
         }
         $2(1);
         wasm2js_trap();
        }
        $2(4);
        wasm2js_trap();
       }
       $3(1049220);
       wasm2js_trap();
      }
      $2(4);
      wasm2js_trap();
     }
     $2(8);
     wasm2js_trap();
    }
    $2(0);
    wasm2js_trap();
   }
   $11(1048576, 39, 1048616);
   wasm2js_trap();
  }
  $13();
  wasm2js_trap();
 }
 
 function $10($0_1) {
  var $1_1 = 0;
  $1_1 = $28($0_1);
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
   $52($1_1, $0_1);
  }
  return $1_1;
 }
 
 function $11($0_1, $1_1, $2_1) {
  $17($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $12($0_1) {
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
      $3_1 = $26(HEAP32[$0_1 + 4 >> 2], $4_1 << 2, $1_1);
      break block1;
     }
     $3_1 = $28($1_1);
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
 
 function $13() {
  $11(1049700, 43, 1049648);
  wasm2js_trap();
 }
 
 function $14() {
  return HEAP32[262606];
 }
 
 function $15() {
  return HEAP32[262607];
 }
 
 function $16() {
  $17(1049664, 35, 1049684);
  wasm2js_trap();
 }
 
 function $17($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 16 >> 2] = $1_1;
  HEAP32[$3_1 + 12 >> 2] = $0_1;
  HEAP16[$3_1 + 28 >> 1] = 1;
  HEAP32[$3_1 + 24 >> 2] = $2_1;
  HEAP32[$3_1 + 20 >> 2] = $3_1 + 12;
  $19($3_1 + 20 | 0);
  wasm2js_trap();
 }
 
 function $18($0_1, $1_1) {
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
 
 function $19($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $3_1 = HEAP32[$0_1 >> 2];
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  HEAP32[$1_1 + 4 >> 2] = $3_1;
  HEAP32[$1_1 + 8 >> 2] = $2_1;
  $32($1_1 + 4 | 0);
  wasm2js_trap();
 }
 
 function $20($0_1, $1_1, $2_1, $3_1) {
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
 
 function $21($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0;
  $4_1 = HEAP32[$0_1 + 8 >> 2];
  $3_1 = $4_1 & 2097152;
  $5_1 = ($3_1 >>> 21 | 0) + $2_1 | 0;
  $9_1 = ($4_1 & 8388608) != 0;
  $10_1 = $3_1 ? 43 : -1;
  $7_1 = HEAPU16[$0_1 + 12 >> 1];
  block4 : {
   if ($7_1 >>> 0 > $5_1 >>> 0) {
    block5 : {
     block3 : {
      if (!($4_1 & 16777216)) {
       $5_1 = $7_1 - $5_1 | 0;
       $3_1 = 0;
       block2 : {
        block1 : {
         switch (($4_1 >>> 29 & 3) - 1 | 0) {
         case 0:
         case 2:
          $3_1 = $5_1;
          break block2;
         case 1:
          break block1;
         default:
          break block2;
         };
        }
        $3_1 = ($5_1 & 65534) >>> 1 | 0;
       }
       $8_1 = $4_1 & 2097151;
       $7_1 = HEAP32[$0_1 + 4 >> 2];
       $0_1 = HEAP32[$0_1 >> 2];
       while (1) {
        if (($6_1 & 65535) >>> 0 >= ($3_1 & 65535) >>> 0) {
         break block3
        }
        $4_1 = 1;
        $6_1 = $6_1 + 1 | 0;
        if (!(FUNCTION_TABLE[HEAP32[$7_1 + 16 >> 2]]($0_1, $8_1) | 0)) {
         continue
        }
        break;
       };
       break block4;
      }
      $12_1 = HEAP32[$0_1 + 12 >> 2];
      $3_1 = HEAP32[$0_1 + 8 >> 2];
      HEAP32[$0_1 + 8 >> 2] = $3_1 & -1612709888 | 536870960;
      $4_1 = 1;
      $8_1 = HEAP32[$0_1 >> 2];
      $11_1 = HEAP32[$0_1 + 4 >> 2];
      if ($22($8_1, $11_1, $10_1, $9_1)) {
       break block4
      }
      $5_1 = $7_1 - $5_1 & 65535;
      while (1) {
       if ($5_1 >>> 0 <= ($6_1 & 65535) >>> 0) {
        break block5
       }
       $6_1 = $6_1 + 1 | 0;
       if (!(FUNCTION_TABLE[HEAP32[$11_1 + 16 >> 2]]($8_1, 48) | 0)) {
        continue
       }
       break;
      };
      break block4;
     }
     $4_1 = 1;
     if ($22($0_1, $7_1, $10_1, $9_1)) {
      break block4
     }
     if (FUNCTION_TABLE[HEAP32[$7_1 + 12 >> 2]]($0_1, $1_1, $2_1) | 0) {
      break block4
     }
     $1_1 = $5_1 - $3_1 & 65535;
     $6_1 = 0;
     while (1) {
      if ($1_1 >>> 0 <= ($6_1 & 65535) >>> 0) {
       return 0
      }
      $6_1 = $6_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$7_1 + 16 >> 2]]($0_1, $8_1) | 0)) {
       continue
      }
      break;
     };
     break block4;
    }
    if (FUNCTION_TABLE[HEAP32[$11_1 + 12 >> 2]]($8_1, $1_1, $2_1) | 0) {
     break block4
    }
    HEAP32[$0_1 + 8 >> 2] = $3_1;
    HEAP32[$0_1 + 12 >> 2] = $12_1;
    return 0;
   }
   $4_1 = 1;
   $3_1 = HEAP32[$0_1 >> 2];
   $0_1 = HEAP32[$0_1 + 4 >> 2];
   if ($22($3_1, $0_1, $10_1, $9_1)) {
    break block4
   }
   $4_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($3_1, $1_1, $2_1) | 0;
  }
  return $4_1;
 }
 
 function $22($0_1, $1_1, $2_1, $3_1) {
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
  return FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $3_1, 0) | 0;
 }
 
 function $23($0_1, $1_1) {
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
    $7_1 = HEAPU8[$7_1 + 1049743 | 0] | HEAPU8[$7_1 + 1049744 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1049743 | 0] | HEAPU8[$4_1 + 1049744 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1049743 | 0] | HEAPU8[$2_1 + 1049744 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1049744 | 0];
  }
  $0_1 = $21($1_1, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $24() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 + 4 >> 2] = 28;
  HEAP32[$0_1 >> 2] = 1050316;
  HEAP32[$0_1 + 8 >> 2] = $0_1;
  HEAP32[$0_1 + 12 >> 2] = 2;
  $17(1048717, $0_1 + 8 | 0, 1050344);
  wasm2js_trap();
 }
 
 function $25() {
  $17(1049943, 51, 1050300);
  wasm2js_trap();
 }
 
 function $26($0_1, $1_1, $2_1) {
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
         $11(1050236, 46, 1050284);
         wasm2js_trap();
        }
        $8_1 = HEAP32[262721];
        if ((-48 - $8_1 & -9) - 3 >>> 0 <= $2_1 >>> 0) {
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
             if (($4_1 | 0) == HEAP32[262715]) {
              break block3
             }
             if (($4_1 | 0) == HEAP32[262714]) {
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
             $49($4_1, $6_1);
             $4_1 = $3_1 - $1_1 | 0;
             if ($4_1 >>> 0 < 16) {
              break block6
             }
             HEAP32[$7_1 >> 2] = $1_1 | HEAP32[$7_1 >> 2] & 1 | 2;
             $1_1 = $1_1 + $5_1 | 0;
             HEAP32[$1_1 + 4 >> 2] = $4_1 | 3;
             $3_1 = $3_1 + $5_1 | 0;
             HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] | 1;
             $50($1_1, $4_1);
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
          $3_1 = $3_1 + HEAP32[262712] | 0;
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
          HEAP32[262714] = $1_1;
          HEAP32[262712] = $4_1;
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
         $50($1_1, $3_1);
         break block7;
        }
        $3_1 = $3_1 + HEAP32[262713] | 0;
        if ($3_1 >>> 0 > $1_1 >>> 0) {
         break block9
        }
        break block5;
       }
       $11(1050172, 46, 1050220);
       wasm2js_trap();
      }
      HEAP32[$7_1 >> 2] = $1_1 | $6_1 & 1 | 2;
      $4_1 = $1_1 + $5_1 | 0;
      $1_1 = $3_1 - $1_1 | 0;
      HEAP32[$4_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[262713] = $1_1;
      HEAP32[262715] = $4_1;
     }
     if (!$5_1) {
      break block5
     }
     return $0_1;
    }
    $1_1 = $28($2_1);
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
   $51($1_1, $0_1, $2_1)
  }
  $35($0_1);
  return $1_1;
 }
 
 function $27($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = HEAP32[262732];
  HEAP32[262732] = $4_1 + 1;
  block : {
   if (($4_1 | 0) < 0) {
    break block
   }
   block1 : {
    if (!HEAPU8[1050920]) {
     HEAP8[1050920] = 1;
     HEAP32[262729] = HEAP32[262729] + 1;
     $0_1 = HEAP32[262731];
     if (($0_1 | 0) < 0) {
      break block
     }
     $1_1 = $0_1;
     $0_1 = $0_1 + 1 | 0;
     if (($1_1 | 0) <= ($0_1 | 0)) {
      break block1
     }
     $24();
     wasm2js_trap();
    }
    FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($3_1 + 8 | 0, $0_1);
    break block;
   }
   HEAP32[262731] = $0_1 - 1;
   HEAP8[1050920] = 0;
   if (!$2_1) {
    break block
   }
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $28($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  block14 : {
   block : {
    block1 : {
     block2 : {
      if ($0_1 >>> 0 >= 245) {
       $1_1 = (-48 - HEAP32[262721] & -9) - 3 | 0;
       if (($1_1 >>> 0 >= 4294967232 ? -64 : $1_1) >>> 0 <= $0_1 >>> 0) {
        break block
       }
       $1_1 = $0_1 + 11 | 0;
       $5_1 = $1_1 & -8;
       $8_1 = HEAP32[262711];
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
           $2_1 = HEAP32[262710];
           $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
           $0_1 = $5_1 >>> 3 | 0;
           $1_1 = $2_1 >>> $0_1 | 0;
           if ($1_1 & 3) {
            $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
            $0_1 = $6_1 << 3;
            $4_1 = $0_1 + 1050576 | 0;
            $1_1 = HEAP32[$0_1 + 1050584 >> 2];
            $3_1 = HEAP32[$1_1 + 8 >> 2];
            if (($4_1 | 0) == ($3_1 | 0)) {
             break block3
            }
            HEAP32[$3_1 + 12 >> 2] = $4_1;
            HEAP32[$4_1 + 8 >> 2] = $3_1;
            break block4;
           }
           if (HEAPU32[262712] >= $5_1 >>> 0) {
            break block1
           }
           if (!$1_1) {
            $0_1 = HEAP32[262711];
            if (!$0_1) {
             break block1
            }
            $2_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 1050432 >> 2];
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
            $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1050432 | 0;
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
           $4_1 = $1_1 + 1050576 | 0;
           $0_1 = HEAP32[$1_1 + 1050584 >> 2];
           $3_1 = HEAP32[$0_1 + 8 >> 2];
           block11 : {
            if (($4_1 | 0) != ($3_1 | 0)) {
             HEAP32[$3_1 + 12 >> 2] = $4_1;
             HEAP32[$4_1 + 8 >> 2] = $3_1;
             break block11;
            }
            (wasm2js_i32$0 = 1050840, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $2_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
           }
           HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
           $3_1 = $1_1 - $5_1 | 0;
           HEAP32[$0_1 + $1_1 >> 2] = $3_1;
           $6_1 = $0_1 + $5_1 | 0;
           HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
           $2_1 = HEAP32[262712];
           if (!$2_1) {
            break block12
           }
           $1_1 = HEAP32[262714];
           $4_1 = HEAP32[262710];
           $5_1 = 1 << ($2_1 >>> 3);
           block13 : {
            if (!($4_1 & $5_1)) {
             HEAP32[262710] = $4_1 | $5_1;
             $5_1 = ($2_1 & -8) + 1050576 | 0;
             $4_1 = $5_1;
             break block13;
            }
            $2_1 = $2_1 & -8;
            $4_1 = $2_1 + 1050576 | 0;
            $5_1 = HEAP32[$2_1 + 1050584 >> 2];
           }
           HEAP32[$4_1 + 8 >> 2] = $1_1;
           HEAP32[$5_1 + 12 >> 2] = $1_1;
           HEAP32[$1_1 + 12 >> 2] = $4_1;
           HEAP32[$1_1 + 8 >> 2] = $5_1;
           break block12;
          }
          (wasm2js_i32$0 = 1050840, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $2_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
         }
         HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
         $0_1 = $0_1 + $1_1 | 0;
         HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
         return $1_1 + 8 | 0;
        }
        HEAP32[262714] = $6_1;
        HEAP32[262712] = $3_1;
        break block14;
       }
       (wasm2js_i32$0 = 1050844, wasm2js_i32$1 = HEAP32[262711] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
      }
      block17 : {
       block15 : {
        if ($3_1 >>> 0 >= 16) {
         HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
         $6_1 = $1_1 + $5_1 | 0;
         HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
         HEAP32[$3_1 + $6_1 >> 2] = $3_1;
         $2_1 = HEAP32[262712];
         if (!$2_1) {
          break block15
         }
         $0_1 = HEAP32[262714];
         $4_1 = HEAP32[262710];
         $7_1 = 1 << ($2_1 >>> 3);
         block16 : {
          if (!($4_1 & $7_1)) {
           HEAP32[262710] = $4_1 | $7_1;
           $4_1 = ($2_1 & -8) + 1050576 | 0;
           $2_1 = $4_1;
           break block16;
          }
          $4_1 = $2_1 & -8;
          $2_1 = $4_1 + 1050576 | 0;
          $4_1 = HEAP32[$4_1 + 1050584 >> 2];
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
       HEAP32[262714] = $6_1;
       HEAP32[262712] = $3_1;
      }
      $3_1 = $1_1 + 8 | 0;
      if (!$3_1) {
       break block1
      }
      break block;
     }
     $3_1 = 0 - $5_1 | 0;
     $1_1 = HEAP32[($7_1 << 2) + 1050432 >> 2];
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
        $0_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 1050432 >> 2];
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
     $0_1 = HEAP32[262712];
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
       $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1050432 | 0;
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
      (wasm2js_i32$0 = 1050844, wasm2js_i32$1 = HEAP32[262711] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block27 : {
      if ($3_1 >>> 0 >= 16) {
       HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
       $0_1 = $2_1 + $5_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
       HEAP32[$0_1 + $3_1 >> 2] = $3_1;
       if ($3_1 >>> 0 >= 256) {
        $48($0_1, $3_1);
        break block27;
       }
       $1_1 = HEAP32[262710];
       $4_1 = 1 << ($3_1 >>> 3);
       block28 : {
        if (!($1_1 & $4_1)) {
         HEAP32[262710] = $1_1 | $4_1;
         $3_1 = ($3_1 & 248) + 1050576 | 0;
         $1_1 = $3_1;
         break block28;
        }
        $4_1 = $3_1 & 248;
        $1_1 = $4_1 + 1050576 | 0;
        $3_1 = HEAP32[$4_1 + 1050584 >> 2];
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
      $1_1 = HEAP32[262712];
      if ($1_1 >>> 0 < $5_1 >>> 0) {
       $0_1 = HEAP32[262713];
       if ($0_1 >>> 0 <= $5_1 >>> 0) {
        $3_1 = 0;
        $0_1 = HEAP32[262721];
        $0_1 = ($0_1 + $5_1 | 0) + 47 & 0 - $0_1;
        if (!$0_1) {
         break block29
        }
        $2_1 = HEAPU8[1050912];
        HEAP8[1050912] = 1;
        $1_1 = 1050944;
        if ($0_1 >>> 0 > 63168) {
         break block29
        }
        if ($2_1) {
         break block29
        }
        $2_1 = 63168;
        break block30;
       }
       $1_1 = $0_1 - $5_1 | 0;
       HEAP32[262713] = $1_1;
       $0_1 = HEAP32[262715];
       $2_1 = $0_1 + $5_1 | 0;
       HEAP32[262715] = $2_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $3_1 = $0_1 + 8 | 0;
       break block;
      }
      $0_1 = HEAP32[262714];
      $2_1 = $1_1 - $5_1 | 0;
      block31 : {
       if ($2_1 >>> 0 <= 15) {
        HEAP32[262714] = 0;
        HEAP32[262712] = 0;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
        $1_1 = $0_1 + $1_1 | 0;
        HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
        break block31;
       }
       HEAP32[262712] = $2_1;
       $4_1 = $0_1 + $5_1 | 0;
       HEAP32[262714] = $4_1;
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
    $0_1 = $2_1 + HEAP32[262716] | 0;
    HEAP32[262716] = $0_1;
    $4_1 = HEAP32[262717];
    HEAP32[262717] = $0_1 >>> 0 < $4_1 >>> 0 ? $4_1 : $0_1;
    block44 : {
     block35 : {
      block42 : {
       block34 : {
        block41 : {
         block40 : {
          block36 : {
           block33 : {
            block32 : {
             $4_1 = HEAP32[262715];
             if ($4_1) {
              $0_1 = 1050560;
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
             $0_1 = HEAP32[262719];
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
           $0_1 = HEAP32[262719];
           HEAP32[262719] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
           $3_1 = $1_1 + $2_1 | 0;
           $0_1 = 1050560;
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
             $0_1 = 1050560;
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
            if (HEAP32[262715] == ($2_1 | 0)) {
             break block40
            }
            if (HEAP32[262714] == ($2_1 | 0)) {
             break block41
            }
            $5_1 = HEAP32[$2_1 + 4 >> 2];
            if (($5_1 & 3) == 1) {
             $1_1 = $5_1 & -8;
             $49($2_1, $1_1);
             $2_1 = $1_1 + $2_1 | 0;
             $5_1 = HEAP32[$2_1 + 4 >> 2];
             $3_1 = $1_1 + $3_1 | 0;
            }
            HEAP32[$2_1 + 4 >> 2] = $5_1 & -2;
            HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
            HEAP32[$0_1 + $3_1 >> 2] = $3_1;
            if ($3_1 >>> 0 >= 256) {
             $48($0_1, $3_1);
             break block42;
            }
            $1_1 = HEAP32[262710];
            $2_1 = 1 << ($3_1 >>> 3);
            block43 : {
             if (!($1_1 & $2_1)) {
              HEAP32[262710] = $1_1 | $2_1;
              $3_1 = ($3_1 & 248) + 1050576 | 0;
              $5_1 = $3_1;
              break block43;
             }
             $1_1 = $3_1 & 248;
             $5_1 = $1_1 + 1050576 | 0;
             $3_1 = HEAP32[$1_1 + 1050584 >> 2];
            }
            HEAP32[$5_1 + 8 >> 2] = $0_1;
            HEAP32[$3_1 + 12 >> 2] = $0_1;
            HEAP32[$0_1 + 12 >> 2] = $5_1;
            HEAP32[$0_1 + 8 >> 2] = $3_1;
            break block42;
           }
           $0_1 = $1_1 + 15 & -8;
           $3_1 = $0_1 - 8 | 0;
           HEAP32[262715] = $3_1;
           $9_1 = $1_1 - $0_1 | 0;
           $0_1 = $2_1 - 40 | 0;
           $7_1 = ($9_1 + $0_1 | 0) + 8 | 0;
           HEAP32[262713] = $7_1;
           HEAP32[$3_1 + 4 >> 2] = $7_1 | 1;
           HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
           HEAP32[262718] = 2097152;
           $0_1 = ($6_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $4_1 + 16 >>> 0 ? $4_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $7_1 = HEAP32[262640];
           $8_1 = HEAP32[262641];
           $9_1 = HEAP32[262643];
           $0_1 = $3_1 + 16 | 0;
           HEAP32[$0_1 >> 2] = HEAP32[262642];
           HEAP32[$0_1 + 4 >> 2] = $9_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $7_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[262641] = $2_1;
           HEAP32[262640] = $1_1;
           HEAP32[262642] = $0_1;
           HEAP32[262643] = 0;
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
            $48($4_1, $0_1);
            break block44;
           }
           $1_1 = HEAP32[262710];
           $2_1 = 1 << ($0_1 >>> 3);
           block45 : {
            if (!($1_1 & $2_1)) {
             HEAP32[262710] = $1_1 | $2_1;
             $0_1 = ($0_1 & 248) + 1050576 | 0;
             $2_1 = $0_1;
             break block45;
            }
            $0_1 = $0_1 & 248;
            $2_1 = $0_1 + 1050576 | 0;
            $0_1 = HEAP32[$0_1 + 1050584 >> 2];
           }
           HEAP32[$2_1 + 8 >> 2] = $4_1;
           HEAP32[$0_1 + 12 >> 2] = $4_1;
           HEAP32[$4_1 + 12 >> 2] = $2_1;
           HEAP32[$4_1 + 8 >> 2] = $0_1;
           break block44;
          }
          HEAP32[$0_1 + 4 >> 2] = $2_1 + $6_1;
          $0_1 = HEAP32[262715];
          $1_1 = $0_1 + 15 & -8;
          $4_1 = $1_1 - 8 | 0;
          HEAP32[262715] = $4_1;
          $6_1 = $0_1 - $1_1 | 0;
          $1_1 = $2_1 + HEAP32[262713] | 0;
          $2_1 = ($6_1 + $1_1 | 0) + 8 | 0;
          HEAP32[262713] = $2_1;
          HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
          HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
          HEAP32[262718] = 2097152;
          break block44;
         }
         HEAP32[262715] = $0_1;
         $1_1 = HEAP32[262713] + $3_1 | 0;
         HEAP32[262713] = $1_1;
         HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
         break block42;
        }
        HEAP32[262714] = $0_1;
        $1_1 = HEAP32[262712] + $3_1 | 0;
        HEAP32[262712] = $1_1;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$0_1 + $1_1 >> 2] = $1_1;
        break block42;
       }
       HEAP32[262719] = $1_1;
       break block35;
      }
      return $4_1 + 8 | 0;
     }
     HEAP32[262641] = $2_1;
     HEAP32[262640] = $1_1;
     HEAP32[262647] = 1050576;
     HEAP32[262649] = 1050584;
     HEAP32[262646] = 1050576;
     HEAP32[262651] = 1050592;
     HEAP32[262648] = 1050584;
     HEAP32[262653] = 1050600;
     HEAP32[262650] = 1050592;
     HEAP32[262655] = 1050608;
     HEAP32[262652] = 1050600;
     HEAP32[262657] = 1050616;
     HEAP32[262654] = 1050608;
     HEAP32[262659] = 1050624;
     HEAP32[262656] = 1050616;
     HEAP32[262661] = 1050632;
     HEAP32[262658] = 1050624;
     $0_1 = HEAP32[262722];
     HEAP32[262720] = $0_1 ? $0_1 : -1;
     HEAP32[262643] = 0;
     HEAP32[262663] = 1050640;
     HEAP32[262660] = 1050632;
     HEAP32[262662] = 1050640;
     HEAP32[262665] = 1050648;
     HEAP32[262664] = 1050648;
     HEAP32[262667] = 1050656;
     HEAP32[262666] = 1050656;
     HEAP32[262669] = 1050664;
     HEAP32[262668] = 1050664;
     HEAP32[262671] = 1050672;
     HEAP32[262670] = 1050672;
     HEAP32[262673] = 1050680;
     HEAP32[262672] = 1050680;
     HEAP32[262675] = 1050688;
     HEAP32[262677] = 1050696;
     HEAP32[262674] = 1050688;
     HEAP32[262676] = 1050696;
     HEAP32[262679] = 1050704;
     HEAP32[262681] = 1050712;
     HEAP32[262678] = 1050704;
     HEAP32[262680] = 1050712;
     HEAP32[262683] = 1050720;
     HEAP32[262682] = 1050720;
     HEAP32[262685] = 1050728;
     HEAP32[262684] = 1050728;
     HEAP32[262687] = 1050736;
     HEAP32[262686] = 1050736;
     HEAP32[262689] = 1050744;
     HEAP32[262688] = 1050744;
     HEAP32[262691] = 1050752;
     HEAP32[262690] = 1050752;
     HEAP32[262693] = 1050760;
     HEAP32[262692] = 1050760;
     HEAP32[262695] = 1050768;
     HEAP32[262694] = 1050768;
     HEAP32[262697] = 1050776;
     HEAP32[262699] = 1050784;
     HEAP32[262696] = 1050776;
     HEAP32[262701] = 1050792;
     HEAP32[262698] = 1050784;
     HEAP32[262703] = 1050800;
     HEAP32[262700] = 1050792;
     HEAP32[262705] = 1050808;
     HEAP32[262702] = 1050800;
     HEAP32[262707] = 1050816;
     HEAP32[262704] = 1050808;
     HEAP32[262709] = 1050824;
     HEAP32[262706] = 1050816;
     $0_1 = $1_1 + 15 & -8;
     $4_1 = $0_1 - 8 | 0;
     HEAP32[262715] = $4_1;
     HEAP32[262708] = 1050824;
     $6_1 = $1_1 - $0_1 | 0;
     $0_1 = $2_1 - 40 | 0;
     $2_1 = ($6_1 + $0_1 | 0) + 8 | 0;
     HEAP32[262713] = $2_1;
     HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
     HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
     HEAP32[262718] = 2097152;
    }
    $3_1 = 0;
    $0_1 = HEAP32[262713];
    if ($0_1 >>> 0 <= $5_1 >>> 0) {
     break block
    }
    $1_1 = $0_1 - $5_1 | 0;
    HEAP32[262713] = $1_1;
    $0_1 = HEAP32[262715];
    $2_1 = $5_1 + $0_1 | 0;
    HEAP32[262715] = $2_1;
    HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
    HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
    break block14;
   }
   return $3_1;
  }
  return $0_1 + 8 | 0;
 }
 
 function $29($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $30($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[262538];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[262537];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[262536];
  HEAP32[$0_1 >> 2] = HEAP32[262535];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $31() {
  HEAP8[1050932] = 1;
  wasm2js_trap();
 }
 
 function $32($0_1) {
  $33($0_1);
  wasm2js_trap();
 }
 
 function $33($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $3_1 = HEAP32[$2_1 + 4 >> 2];
  if ($3_1 & 1) {
   $2_1 = HEAP32[$2_1 >> 2];
   HEAP32[$1_1 + 4 >> 2] = $3_1 >>> 1;
   HEAP32[$1_1 >> 2] = $2_1;
   $27($1_1, 1050084, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
   wasm2js_trap();
  }
  HEAP32[$1_1 >> 2] = -1;
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  $27($1_1, 1050112, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
  wasm2js_trap();
 }
 
 function $34($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_trap();
 }
 
 function $35($0_1) {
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
    if (($1_1 | 0) == HEAP32[262714]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[262712] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $49($1_1, $3_1);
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
           if (($2_1 | 0) == HEAP32[262715]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[262714]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $49($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[262714] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[262712] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $48($1_1, $0_1);
         $1_1 = 0;
         $0_1 = HEAP32[262720] - 1 | 0;
         HEAP32[262720] = $0_1;
         if (!$0_1) {
          break block6
         }
         break block1;
        }
        HEAP32[262715] = $1_1;
        $0_1 = HEAP32[262713] + $0_1 | 0;
        HEAP32[262713] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[262714] == ($1_1 | 0)) {
         HEAP32[262712] = 0;
         HEAP32[262714] = 0;
        }
        $3_1 = HEAP32[262718];
        if ($3_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $1_1 = HEAP32[262721];
        if ((-48 - $1_1 & -9) == 3) {
         break block1
        }
        $2_1 = HEAP32[262715];
        if (!$2_1) {
         break block1
        }
        $0_1 = 0;
        $4_1 = HEAP32[262713];
        if ($4_1 >>> 0 < 41) {
         break block7
        }
        if (!$1_1) {
         break block8
        }
        $1_1 = 1050560;
        while (1) {
         $5_1 = HEAP32[$1_1 >> 2];
         if ($2_1 >>> 0 >= $5_1 >>> 0 & $2_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $5_1 >>> 0) {
          break block7
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       $2_1 = HEAP32[262710];
       $3_1 = 1 << ($0_1 >>> 3);
       block9 : {
        if (!($2_1 & $3_1)) {
         HEAP32[262710] = $2_1 | $3_1;
         $0_1 = ($0_1 & 248) + 1050576 | 0;
         $2_1 = $0_1;
         break block9;
        }
        $0_1 = $0_1 & 248;
        $2_1 = $0_1 + 1050576 | 0;
        $0_1 = HEAP32[$0_1 + 1050584 >> 2];
       }
       HEAP32[$2_1 + 8 >> 2] = $1_1;
       HEAP32[$0_1 + 12 >> 2] = $1_1;
       HEAP32[$1_1 + 12 >> 2] = $2_1;
       HEAP32[$1_1 + 8 >> 2] = $0_1;
       return;
      }
      $0_1 = HEAP32[262642];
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
      $0_1 = HEAP32[262722];
      HEAP32[262720] = $0_1 ? ($0_1 >>> 0 < $1_1 >>> 0 ? $1_1 : $0_1) : -1;
      return;
     }
     HEAP32[262714] = $1_1;
     $0_1 = HEAP32[262712] + $0_1 | 0;
     HEAP32[262712] = $0_1;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $0_1;
     return;
    }
    $25();
    wasm2js_trap();
   }
   $1_1 = HEAP32[262642];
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
   $1_1 = HEAP32[262722];
   HEAP32[262720] = $1_1 ? ($0_1 >>> 0 > $1_1 >>> 0 ? $0_1 : $1_1) : -1;
   if ($3_1 >>> 0 >= $4_1 >>> 0) {
    break block1
   }
   HEAP32[262718] = -1;
  }
 }
 
 function $36($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $20(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $37($0_1, $1_1) {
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
   $20($2_1 + 16 | 0, 1050060, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $28(12);
  if (!$1_1) {
   $31();
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $3_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1050376;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $38($0_1, $1_1) {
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
   $20($2_1 + 20 | 0, 1050060, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1050376;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $39($0_1, $1_1, $2_1) {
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
      $1_1 = $26(HEAP32[$0_1 + 4 >> 2], $4_1, $2_1);
      break block;
     }
     $1_1 = $28($2_1);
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
 
 function $40($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[262542];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[262541];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[262540];
  HEAP32[$0_1 >> 2] = HEAP32[262539];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $41($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $39($0_1, $3_1, $2_1);
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block;
    }
    if (!$2_1) {
     break block1
    }
   }
   $51(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $42($0_1, $1_1) {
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
   $39($0_1, $5_1, $3_1)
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
 
 function $43($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $20($0_1, 1050060, $1_1, $2_1) | 0;
 }
 
 function $44($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $45($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $28(8);
  if (!$1_1) {
   $31();
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1050360;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $46($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1050360;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $47($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $2_1;
 }
 
 function $48($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = 31;
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  if ($1_1 >>> 0 < 16777216) {
   $3_1 = Math_clz32($1_1 >>> 8 | 0);
   $2_1 = ($1_1 >>> 38 - $3_1 & 1 | $3_1 << 1) ^ 62;
  }
  HEAP32[$0_1 + 28 >> 2] = $2_1;
  $4_1 = ($2_1 << 2) + 1050432 | 0;
  $3_1 = 1 << $2_1;
  if (!($3_1 & HEAP32[262711])) {
   HEAP32[$4_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $4_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[262711] = $3_1 | HEAP32[262711];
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
 
 function $49($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1050432 | 0;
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
     (wasm2js_i32$0 = 1050840, wasm2js_i32$1 = HEAP32[262710] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 1050844, wasm2js_i32$1 = HEAP32[262711] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $50($0_1, $1_1) {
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
     if (($0_1 | 0) == HEAP32[262714]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[262712] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $49($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[262715]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[262714]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $49($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[262714] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[262712] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $48($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[262710];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[262710] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1050576 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1050576 | 0;
      $1_1 = HEAP32[$1_1 + 1050584 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[262715] = $0_1;
    $1_1 = HEAP32[262713] + $1_1 | 0;
    HEAP32[262713] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[262714] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[262712] = 0;
    HEAP32[262714] = 0;
   }
   return;
  }
  HEAP32[262714] = $0_1;
  $1_1 = HEAP32[262712] + $1_1 | 0;
  HEAP32[262712] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $51($0_1, $1_1, $2_1) {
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
 
 function $52($0_1, $1_1) {
  if ($0_1 + $1_1 >>> 0 > __wasm_memory_size() << 16 >>> 0) {
   wasm2js_trap()
  }
  while (1) {
   if ($1_1) {
    $1_1 = $1_1 - 1 | 0;
    HEAP8[$1_1 + $0_1 | 0] = 0;
    continue;
   }
   break;
  };
 }
 
 function __wasm_ctz_i32($0_1) {
  if ($0_1) {
   return 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
  }
  return 32;
 }
 
 function __wasm_rotl_i32($0_1) {
  var $1_1 = 0;
  $1_1 = $0_1 & 31;
  $0_1 = 0 - $0_1 & 31;
  return (-1 >>> $1_1 & -2) << $1_1 | (-1 << $0_1 & -2) >>> $0_1;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 var FUNCTION_TABLE = [null, $23, $18, $34, $41, $42, $43, $44, $45, $46, $47, $34, $36, $37, $38, $29, $30, $40];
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
  "heights": $0, 
  "land": $1, 
  "link": $5, 
  "raise": $8, 
  "route": $9, 
  "seen": $14, 
  "steps": $15
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var heights = retasmFunc.heights;
export var land = retasmFunc.land;
export var link = retasmFunc.link;
export var raise = retasmFunc.raise;
export var route = retasmFunc.route;
export var seen = retasmFunc.seen;
export var steps = retasmFunc.steps;
