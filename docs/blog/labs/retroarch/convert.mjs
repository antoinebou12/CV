// Turns the official RetroArch web build (WebAssembly) into one plain JavaScript file.
// usage: node convert.mjs <gearboy_libretro.js> <gearboy_libretro.wasm converted by "wasm2js -O2 --all-features"> <out.js>
import { readFileSync, writeFileSync } from 'node:fs';
const [, , gluePath, corePath, out] = process.argv;
let glue = readFileSync(gluePath, 'utf8'), core = readFileSync(corePath, 'utf8');

const swap = (from, to) => { if (glue.split(from).length !== 2) throw new Error('expected once: ' + from); glue = glue.replace(from, () => to); };
// Keyboard events come from an object the page controls, and the canvas is passed in.
swap('[0,typeof document!=="undefined"?document:0,typeof window!=="undefined"?window:0]', '[0,Module.keys,Module.keys]');
swap('document.querySelector(__maybeCStringToJsString(target))', 'Module.canvas');
// The page supplies the audio clock and the frame clock.
swap('RA.context=new ac;', 'RA.context=Module.audio;');
swap('requestAnimationFrame:function(func){', 'requestAnimationFrame:function(func){return Module.nextFrame(func);');

core = core.replace(/^import .*$/gm, '').replace(/\nvar memasmFunc[\s\S]*$/, '');
writeFileSync(out, `window.startRetroArch=function(Module){
var WebAssembly={RuntimeError:Error,
Memory:function(o){this.buffer=new ArrayBuffer(o.initial*65536)},
Table:function(o){var t=new Array(o.initial).fill(null);t.get=function(i){return t[i]};t.set=function(i,f){t[i]=f};return t}};
Module.instantiateWasm=function(imports,done){setTimeout(function(){done({exports:makeCore(imports)})});return {}};
var makeCore=function(){${core}
return asmFunc}();
${glue}
Module.FS=FS;return Module};
`);
