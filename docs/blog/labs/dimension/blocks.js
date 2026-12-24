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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "FnNsaWNlIGluZGV4IHN0YXJ0cyBhdCDADSBidXQgZW5kcyBhdCDAABVieXRlIHJhbmdlIHN0YXJ0cyBhdCDADSBidXQgZW5kcyBhdCDAACBpbmRleCBvdXQgb2YgYm91bmRzOiB0aGUgbGVuIGlzIMASIGJ1dCB0aGUgaW5kZXggaXMgwAARc3RhcnQgYnl0ZSBpbmRleCDAJyBpcyBvdXQgb2YgYm91bmRzIGZvciBzdHJpbmcgb2YgbGVuZ3RoIMAAD2VuZCBieXRlIGluZGV4IMAnIGlzIG91dCBvZiBib3VuZHMgZm9yIHN0cmluZyBvZiBsZW5ndGggwAAScmFuZ2Ugc3RhcnQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAQcmFuZ2UgZW5kIGluZGV4IMAiIG91dCBvZiByYW5nZSBmb3Igc2xpY2Ugb2YgbGVuZ3RoIMAAJG1pbiA+IG1heCwgb3IgZWl0aGVyIHdhcyBOYU4uIG1pbiA9IMAILCBtYXggPSDAABBhc3NlcnRpb24gYGxlZnQgwBcgcmlnaHRgIGZhaWxlZAogIGxlZnQ6IMAJCiByaWdodDogwADAAjogwAAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9zdHJhdGVneS9ncmlzdS5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL3NsaWNlL3NvcnQvc2hhcmVkL3NtYWxsc29ydC5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL3NsaWNlL3NvcnQvc3RhYmxlL3F1aWNrc29ydC5ycwBDOlxVc2Vyc1xhbnRvaVxBcHBEYXRhXExvY2FsXFRlbXBcY2xhdWRlXHNcMDc2MTU1NDQwMjQ2XHNjcmF0Y2hwYWRcdjJcbGFic1xkaW1lbnNpb25cc3JjXHBoeXNpY3Ncc3JjXGJvZHlfY29uc3RyYWludC5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2FsbG9jL3NyYy9mbXQucnMAL3J1c3RjLzIwZGRkMDE3MTZhODdjMGZjZjA2YWU0NzUyZDg1YTRhYmMxNWJjZGYvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2RpeV9mbG9hdC5ycwBzcmNcYmxvY2tzLnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvc3RkL3NyYy9zeXMvc3luYy9yd2xvY2svbm9fdGhyZWFkcy5ycwBDOlxVc2Vyc1xhbnRvaVxBcHBEYXRhXExvY2FsXFRlbXBcY2xhdWRlXHNcMDc2MTU1NDQwMjQ2XHNjcmF0Y2hwYWRcdjJcbGFic1xkaW1lbnNpb25cc3JjXHBoeXNpY3Ncc3JjXHNvbHZlci5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9zdHJhdGVneS9kcmFnb24ucnMAQzpcVXNlcnNcYW50b2lcQXBwRGF0YVxMb2NhbFxUZW1wXGNsYXVkZVxzXDA3NjE1NTQ0MDI0NlxzY3JhdGNocGFkXHYyXGxhYnNcZGltZW5zaW9uXHNyY1xwaHlzaWNzXHNyY1xuZW9ob29rZWFuLnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9iaWdudW0ucnMAQzpcVXNlcnNcYW50b2lcQXBwRGF0YVxMb2NhbFxUZW1wXGNsYXVkZVxzXDA3NjE1NTQ0MDI0NlxzY3JhdGNocGFkXHYyXGxhYnNcZGltZW5zaW9uXHNyY1xnZW9tZXRyeVxzcmNcdm94ZWwucnMAQzpcVXNlcnNcYW50b2lcQXBwRGF0YVxMb2NhbFxUZW1wXGNsYXVkZVxzXDA3NjE1NTQ0MDI0NlxzY3JhdGNocGFkXHYyXGxhYnNcZGltZW5zaW9uXHNyY1xjb2xsaXNpb25cc3JjXGJ2aC5ycwBDOlxVc2Vyc1xhbnRvaVxBcHBEYXRhXExvY2FsXFRlbXBcY2xhdWRlXHNcMDc2MTU1NDQwMjQ2XHNjcmF0Y2hwYWRcdjJcbGFic1xkaW1lbnNpb25cc3JjXHBoeXNpY3Ncc3JjXHNjaHVyX2NnLnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvY29yZS9zcmMvZm10L21vZC5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL3N0ci9tb2QucnMAL3J1c3RjLzIwZGRkMDE3MTZhODdjMGZjZjA2YWU0NzUyZDg1YTRhYmMxNWJjZGYvbGlicmFyeS9hbGxvYy9zcmMvcmF3X3ZlYy9tb2QucnMAL3J1c3RjLzIwZGRkMDE3MTZhODdjMGZjZjA2YWU0NzUyZDg1YTRhYmMxNWJjZGYvbGlicmFyeS9hbGxvYy9zcmMvdmVjL21vZC5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9tb2QucnMAL2NhcmdvL3JlZ2lzdHJ5LzI1Y2RkNTdmYWU5ZjA0NjIvZGxtYWxsb2MtMC4yLjE0L3NyYy9kbG1hbGxvYy5ycwAvcnVzdGMvMjBkZGQwMTcxNmE4N2MwZmNmMDZhZTQ3NTJkODVhNGFiYzE1YmNkZi9saWJyYXJ5L2NvcmUvc3JjL251bS9mMzIucnMAEXN0YXJ0IGJ5dGUgaW5kZXggwCYgaXMgbm90IGEgY2hhciBib3VuZGFyeTsgaXQgaXMgaW5zaWRlIMAIIChieXRlcyDACyBvZiBzdHJpbmcpAA9lbmQgYnl0ZSBpbmRleCDAJiBpcyBub3QgYSBjaGFyIGJvdW5kYXJ5OyBpdCBpcyBpbnNpZGUgwAggKGJ5dGVzIMALIG9mIHN0cmluZykAFWluZGV4IG91dCBvZiBib3VuZHM6IMAMIChtYXggaW5kZXggwAEpAAAAUggQAEwAAACuCwAAJAAAABYEEAANAAAAJQAAAD8AAAAWBBAADQAAACUAAABFAAAAFgQQAA0AAAAmAAAANQAAABYEEAANAAAAJgAAAEIAAAAJAAAAEAAAAAQAAAAKAAAAY2FsbGVkIGBSZXN1bHQ6OnVud3JhcCgpYCBvbiBhbiBgRXJyYCB2YWx1ZQAWBBAADQAAABQAAAAZAAAAFgQQAA0AAABsAAAAFAAAABYEEAANAAAAbAAAABwAAABEZWdlbmVyYXRlTWVzaEVtcHR5SW5wdXROb25NYW5pZm9sZEludmFsaWRUb3BvbG9neVZveGVsR3JpZFRvb0xhcmdlcmVxdWVzdGVkbWF4VGV0UXVhbGl0eUZhaWxlZG1pbl9hbmdsZRYEEAANAAAAJAAAABcAAAAWBBAADQAAADMAAABIAAAAFgQQAA0AAAA0AAAAOwAAABYEEAANAAAAzwAAACMAAAAWBBAADQAAAIkAAAAZAAAAY2FwYWNpdHkgb3ZlcmZsb3cAAAABCBAAUAAAAB0AAAAFAAAACwAAAAwAAAAEAAAADAAAAA0AAAAO");
  base64DecodeToExistingUint8Array(bufferView, 1051656, "AQAAAA8AAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAAdwMQAEgAAACRAgAADgAAAEVycm9yAAIGBAcBAQEUAQABJgE4ATkGGwQGCwABPAJlDjsCMQIPARwCAQELBSIF7QEIAgICFgEHAQEDBAIJAgICBAgBBAIBBQIZAgMBBgQCAhYBBwECAQIBAgIBAQUEAgIDAwEHBAEBBxEKAwEJAQMBFgEHAQIBBQIKAQMBAwIBDwQCDAcHAQMBCAICAhYBBwECAQUCCQICAgMFBQQCAQUCEgoCAQYDAwEEAwIBAQECAwIDAwMMBAUDAwEEAgEGAQ4VBQ0BAwEXARACCQEDAQQHAgEDAQICBAIKBxYBAwEXAQoBBQIJAQMBBAcCBQMBBAIKAQMMDQEDATMBAwEGBBACGgEDARIDGAEJAQECBwMBBAYBAQEIBgoCAww6BB0lAgEBAQUBGAEBARcCBQEBAQcBCgIEIEgBJAQnASQBDwENJcYBAQUBAgABBAIHAQEBBAIpAQQCIQEEAgcBAQEEAg8BOQEEAkMCIAMaBlYCBgIAA1kHFgkYCRQMDQEDAQIMXgIKBgoGGgZZBysFRgofAQwEDAQBAyoCBQssBBoGCwM+AkEBHQILBgoGDgJBD00Bpgg8Aw8DPgUrAgsIKwUAAgYCJgIGAggBAQEBAQEBHwI1AQ8BDgIGARMCAwEJAWUBDAJRCyEPjAQAFgsVAAIABS0BAQUBAjgHAg4YCQcBBwEHAQcBBwEHAQcBBwF+AgQcGgFZDNYaUAFWAmcFKwFeAVYJMAEAAzcJABS4CN4EAQ48AwoGOAhGCAwGdAseA04BCwQhATcJDgIKAmcYHAoGAgYCBgkHAQcBPgJ+AgoGAAwXBDEEAAJqJgcMBQUaAQUBAQECAQIBACAqBjMBEwEEBAUBhwIBAb4DBgIGAgYCAwMHAQcKBQIMARoBEwECAQ8CDiJ7BQMELQNYAQ0DAS8ugh0DMQ8cBCQJHgUrBR4BJQQOKp4CCgYkBCQEKAg0CwwBDwEHAQIBCwEPAQcBAgM0DAAJFgoIGAYBKgEOQAYCAQEsAQIDAQIXAUgICTATAQIFIQMbBRsmOAQUAjIBAgUIAQMBHQIDBAoHCQdAICcEDAk2Ax0CGwUaBwQMB1BJNzMNMwcuCAoGJgMdCALQHwEqAQMCAhAGASYBOAgqFhomHBQXCU4EJAlECgECGQcKBjUBEggnCWABFAsSAS8+BwEBAQQBDwELBjsFCgYEAQgCAgIWAQcBAgEFAQoCAgIDAgEGAQUHAgcDBQsKAQECAQEmAQoBAQIBAQQBCgECCAIdXAEFHkgICqY2AiYiRQsKBg0TOgYKBhQcGwIPBBe5PGRTDAgCAQIIAQIBHgECAgwJCkYIAi4CCxtICFMNSQcLVQhYIg4KBgkBLQEOCh0DIAIWAQ5JBwECASwDAQECAQkICgYGAQIBJQECAQYHCgYsBAoGAu4ZBxEBKQMdVQEPMg0AZgAMAABjDQAKAAUAADoAAAcfAQoEUQEKBh4CBgpGCgoBBwEVBRMAOsZbBRkCGSxLBDkHEUAFCwcJACQiX3MNAA4zAAQBBwECAQAJAR0DAgEOBQcAAGsFDQMJBwoCCAD9AwAGFwEDCCECLgIXCXQ89goACjI+FAwUDFcJGYdVAUcBAgIBAgICBAEMAQEBBwFBAQQCCAEHARwBBAEFAQEDBwEAAQACAA8FAQ9QHQCCDgc2OgERAgcBAgEFBT4hAXAtAw4CCgQCAB8ROgUBACrWKwQBwB8BFggC4AcBBAECAQ8BxQIQKUwECgQCAERMPcIEARsBAgEBAgEBCgEEAQEBAQYBBAEBAQEBAQMBAgEBAgEBAQEBAQEBAQECAQECBAEHAQQBBAEBAQoBEQUDAQUBETQCACwEZAwPAg8BDwElCq83HQ0sBAkHAg4GmgACEQMNA9wEDAQcBDgICgYoCB4CDAQCDgknAAgOAg0DRwEBAxIBDQMMBZMBZwAAIAABAAIADwAAAAAABQAAAAAAAHAABwAtAQEBAgECAQNGCzAVEAFlBwIGAgIBBCMBHhtbCzoJCQEYBAEJAQMBBSsDOwkqGAEgNwEBAQQIBAEDBwoCHQE6AQEBAgQIAQkBCgIaAQICOQEEAgQCAgMDAR4CAwELAjkBBAUBAgQBFAIWBgEBOgEBAgEECAEFBQoCHgE7AQEBDAEJASgBAwE3AQEDBQMBBAcCCwIdAToBAgIBAQMDAQQHAgsCHAI5AgEBAgQIAQkBCgIdAUgBBAECAwEBCAFRAQIHDAhiAQIJCwdJAhsBAQEBATcOAQUBAgULASQJAWYEAQYBAgICGQIEAxAEDQECAgYBDwEAAwAEHAMdAh4CQAIBBwgBAgsJAS0DAQF1AiIBdgMEAgkBBgPbAgIBOgEBBwEBAQECCAYKAgEwQQ8EMAoEAyYJDAIgBAIGOAEBAgMBAQU4CAICmAMBDQEHBAEGAQMCxkAAAcMhAAONAWAgAAZpAgAEAQogAlACAAEDAQQBGQIFAZcCGhINASYIGQsBASwDMAECBAICAgEkAUMGAgICAgwBCAEvATMBAQMCAgUCAQEqAggB7gECAQQBAAEAEBAQAAIAAeIBlQUAAwECBQQoAwQBpQIABEEFAAIeBSAQRgsxBHsBNg8pAQICCgMxBAICBwE9AyQFAQg+AQwCNAkBAQgEAgFfAwIEBgECAZ0BAwgVAjkCAQEBAQwBCQEOBwMFQwECBgEBAgEBAwQDAQEOAlUIAgMBARcBUQECBgEBAgEBAgEC6wECBAYCAQIbAlUIAgEBAmoBAQECCGUBAQECBAEFAAkBAvUBCgQEAZAEAgIEASAKKAYCBAgBCQYCAy4NAQLGAQEDAQHJBwEGAQFSFgIHAQIBAnoGAwEBAgEHAQFIAgMBAQFYAQACCwI0BQUDFwEAAQYPAAwDAwAFOwcAAT8EUQELAgACAC4CFwACPAUDBggIAgceBJQDCwMIAgIBIAIANwQyCAEOARYFAQ8ABwERAgcBAgEFZAGgBwABPQQABP4C8wECAQcCBQEAB20HAGCA8ACtAQABAAEAAgACVQUABRoFMRAAAQAQ7wGgAU8JAAQACAAAAK0BAAYWAcABMQEAAlABAAEABRoFMQUBCgAB+QMAAQ8BABAABAAIAAEeYAAwMTIzNDU2Nzg5YWJjZGVmAAAAAAAEAAAABAAAABAAAAAtK05hTmluZjAwLjBlMGFzc2VydGlvbiBmYWlsZWQ6IGJ1Zi5sZW4oKSA+PSBtYXhsZW4AnwgQAFcAAACLAgAADQAAAH0geyAsIDogIHsKLAopKCgKCl0AwAMQAFUAAAAuAAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IG90aGVyID4gMGFzc2VydGlvbiBmYWlsZWQ6IG5vYm9ycm93IH0AyAUQAFIAAACGAQAAAQAAAGFzc2VydGlvbiBmYWlsZWQ6IGRpZ2l0cyA8IDQwAAAAAAAAAAwAAAAEAAAAEQAAABIAAAATAAAAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMLUHEABLAAAA5gEAABQAAABjYWxsZWQgYE9wdGlvbjo6dW53cmFwKClgIG9uIGEgYE5vbmVgIHZhbHVlPT0wMDAxMDIwMzA0MDUwNjA3MDgwOTEwMTExMjEzMTQxNTE2MTcxODE5MjAyMTIyMjMyNDI1MjYyNzI4MjkzMDMxMzIzMzM0MzUzNjM3MzgzOTQwNDE0MjQzNDQ0NTQ2NDc0ODQ5NTA1MTUyNTM1NDU1NTY1NzU4NTk2MDYxNjI2MzY0NjU2NjY3Njg2OTcwNzE3MjczNzQ3NTc2Nzc3ODc5ODA4MTgyODM4NDg1ODY4Nzg4ODk5MDkxOTI5Mzk0OTU5Njk3OTg5OS5bYXR0ZW1wdCB0byBkaXZpZGUgYnkgemVyb2F0dGVtcHQgdG8gY2FsY3VsYXRlIHRoZSByZW1haW5kZXIgd2l0aCBhIGRpdmlzb3Igb2YgemVyb2Fzc2VydGlvbiBmYWlsZWQ6ICFidWYuaXNfZW1wdHkoKQAAnwgQAFcAAAC3AAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGJ1ZlswXSA+IGInMCcAnwgQAFcAAAC4AAAABQAAAJ8IEABXAAAACQEAAAUAAACfCBAAVwAAAAoBAAAFAAAAZWUtAHgDAAAwBSAADgdgAUkS4AKdFmAoFh9gLSokIDd0K2A89CzgPI2kID0spuBDpNdgRG76IEvQ/eBLNwchTpojYVtEJSGFhyZhhZAvoYVWNMGF+0MhhkdGYYYAYaGGAGjBhjlqAYdAbSGH24wBipKRYYzwryGNKbGBjfyyYY4AvKGPAMzBj7TOAZFG0mGRp9Zhk8zXYZmM2qGZAN/hmZDiwZrQ5AGecezBngDwgaLa9oGrWPqhrgAA4rHgpkK0H7hitK7OorTh6+K0Xu4itQD4YrUe+oK1AACjtUsTw7V6NOO1ANAjtkD8Q7b+/2O2/v+UtgADAACDBCAAkQVgAF0ToAASFyAfDCBgH+8sICsqMKArb6ZgLAKo4Cwe++AtAP4gNp7/YDb9AeE2AQohNyQN4TerDmE5LxjhOfMeIUtANOFTHmEhVfBqoVVPbyFWnbyhVgDPoVcn0eFXANphWADgIVuu4qFc7ORhXtDo4V4gAG5g8AH/YE8DAAAcBmAAXxGgALQX4AALICABZDGgAQD+YAKgvKECc9GhAwAA7gMAEC4EABBfBAAGAACQCGAADhhgAQsg4AH//iACvRAhAzA0oQOgvCEEc9FhBAEArgSAAP8EdXNlci1wcm92aWRlZCBjb21wYXJpc29uIGZ1bmN0aW9uIGRvZXMgbm90IGNvcnJlY3RseSBpbXBsZW1lbnQgYSB0b3RhbCBvcmRlcj8CEABfAAAAVgMAAAUAAADfRRo9A88a5sH7zP4AAAAAysaaxxf+cKvc+9T+AAAAAE/cvL78sXf/9vvc/gAAAAAM1mtB75FWvhH85P4AAAAAPPx/kK0f0I0s/Oz+AAAAAIOaVTEoXFHTRvz0/gAAAAC1yaatj6xxnWH8/P4AAAAAy4vuI3cinOp7/AT/AAAAAG1TeECRScyulvwM/wAAAABXzrZdeRI8grH8FP8AAAAAN1b7TTaUEMLL/Bz/AAAAAE+YSDhv6paQ5vwk/wAAAADHOoIly4V01wD9LP8AAAAA9Je/l83PhqAb/TT/AAAAAOWsKheYCjTvNf08/wAAAACOsjUq+2c4slD9RP8AAAAAOz/G0t/UyIRr/Uz/AAAAALrN0xonRN3Fhf1U/wAAAACWySW7zp9rk6D9XP8AAAAAhKVifSRsrNu6/WT/AAAAAPbaXw1YZquj1f1s/wAAAAAm8cPek/ji8+/9dP8AAAAAuID/qqittbUK/nz/AAAAAItKfGwFX2KHJf6E/wAAAABTMME0YP+8yT/+jP8AAAAAVSa6kYyFTpZa/pT/AAAAAL1+KXAkd/nfdP6c/wAAAACPuOW4n73fpo/+pP8AAAAAlH10iM9fqfip/qz/AAAAAM+bqI+TcES5xP60/wAAAABrFQ+/+PAIit/+vP8AAAAAtjExZVUlsM35/sT/AAAAAKx/e9DG4j+ZFP/M/wAAAAAGOysqxBBc5C7/1P8AAAAA05JzaZkkJKpJ/9z/AAAAAA7KAIPytYf9Y//k/wAAAADrGhGSZAjlvH7/7P8AAAAAzIhQbwnMvIyZ//T/AAAAACxlGeJYF7fRs//8/w==");
  base64DecodeToExistingUint8Array(bufferView, 1056086, "QJzO/wQ=");
  base64DecodeToExistingUint8Array(bufferView, 1056100, "EKXU6Oj/DAAAAAAAAABirMXreK0DABQAAAAAAIQJlPh4OT+BHgAcAAAAAACzFQfJe86XwDgAJAAAAAAAcFzqe84yfo9TACwAAAAAAGiA6aukONLVbQA0AAAAAABFIpoXJidPn4gAPAAAAAAAJ/vE1DGiY+2iAEQAAAAAAKityIw4Zd6wvQBMAAAAAADbZasajgjHg9gAVAAAAAAAmh1xQvkdXcTyAFwAAAAAAFjnG6YsaU2SDQFkAAAAAADqjXAaZO4B2icBbAAAAAAASnfvmpmjbaJCAXQAAAAAAIVrfbR7eAnyXAF8AAAAAAB3GN15oeRUtHcBhAAAAAAAwsWbW5KGW4aSAYwAAAAAAD1dlsjFUzXIrAGUAAAAAACzoJf6XLQqlccBnAAAAAAA41+gmb2fRt7hAaQAAAAAACWMOds0wpul/AGsAAAAAABcn5ijcprG9hYCtAAAAAAAzr7pVFO/3LcxArwAAAAAAOJBIvIX8/yITALEAAAAAACleFzTm84gzGYCzAAAAAAA31Mhe/NaFpiBAtQAAAAAADowH5fctaDimwLcAAAAAACWs+NcU9HZqLYC5AAAAAAAPESnpNl8m/vQAuwAAAAAABBEpKdMTHa76wL0AAAAAAAanEC2746riwYD/AAAAAAALIRXphDvH9AgAwQBAAAAACkxkenlpBCbOwMMAQAAAACdDJyh+5sQ51UDFAEAAAAAKfQ7YtkgKKxwAxwBAAAAAIXPp3peS0SAiwMkAQAAAAAt3awDQOQhv6UDLAEAAAAAj/9EXi+cZ47AAzQBAAAAAEG4jJydFzPU2gM8AQAAAACpG+O0ktsZnvUDRAEAAAAA2Xffum6/lusPBEwBAAAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCA+IDDcARAAYgAAAN4BAAAFAAAA3AEQAGIAAAB/AAAAFQAAANwBEABiAAAANQIAABEAAADcARAAYgAAAG4CAAAJAAAA3AEQAGIAAACrAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWludXMgPiAwAAAA3AEQAGIAAACsAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQucGx1cyA+IDDcARAAYgAAAK0AAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50ICsgZC5wbHVzIDwgKDEgPDwgNjEpAAAA3AEQAGIAAACxAAAABQAAANwBEABiAAAADAEAABEAAADcARAAYgAAAEIBAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50LmNoZWNrZWRfc3ViKGQubWludXMpLmlzX3NvbWUoKQDcARAAYgAAAK8AAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50LmNoZWNrZWRfYWRkKGQucGx1cykuaXNfc29tZSgpAADcARAAYgAAAK4AAAAFAAAA8QQQAGMAAACUAQAAJAAAAPEEEABjAAAAmQEAAC8AAADxBBAAYwAAAKYBAAASAAAA8QQQAGMAAACIAQAADQAAAPEEEABjAAAAbgEAACIAAADxBBAAYwAAAJgAAAAFAAAA8QQQAGMAAACZAAAABQAAAPEEEABjAAAAmgAAAAUAAADxBBAAYwAAAOQAAAAJAAAA8QQQAGMAAAAdAQAADQAAAPEEEABjAAAAJAEAABIAAADxBBAAYwAAAJwAAAAFAAAA8QQQAGMAAACbAAAABQAAAAEAAAAKAAAAZAAAAOgDAAAQJwAAoIYBAEBCDwCAlpgAAOH1BQDKmjvBb/KGIwAAAIHvrIVbQW0t7gQAAAEfar9k7Thu7Zen2vT5P+kDTxgAAT6VLgmZ3wP9OBUPL+R0I+z1z9MI3ATE2rDNvBl/M6YDJh/pTgIAAAF8Lphbh9O+cp/Z2IcvFRLGUN5rcG5Kzw/YldVucbImsGbGrSQ2FR1a00I8DlT/Y8BzVcwX7/ll8ii8VffH3IDc7W70zu/cX/dTBQDcARAAYgAAAPECAAAmAAAA3AEQAGIAAADlAgAAJgAAANwBEABiAAAAzgIAACYAAAAuLiAgICAweDAxMjM0NTY3ODlBQkNERUZpBxAASwAAAIQLAAAmAAAAaQcQAEsAAACNCwAAGgAAABsGEABuAAAAWAAAABMAAAAbBhAAbgAAAFEAAAATAAAAGwYQAG4AAACrAAAAEQAAABsGEABuAAAAwQAAAB8AAAAbBhAAbgAAAMEAAAAxAAAAGwYQAG4AAACHAAAAIAAAABsGEABuAAAAiAAAACAAAAAbBhAAbgAAAIkAAAAgAAAAggQQAG4AAAA4AQAAEAAAAIIEEABuAAAAOwEAABAAAACfAhAAXwAAAE0AAAAfAAAAnwIQAF8AAABHAAAAFwAAAIoGEABtAAAAeAAAABcAAACCBBAAbgAAALQAAAAWAAAAggQQAG4AAAC6AAAAFgAAAP8CEAB3AAAASAAAACMAAAD/AhAAdwAAAEkAAAATAAAA/wIQAHcAAABFAAAAIwAAAP8CEAB3AAAARgAAACkAAAD/AhAAdwAAAFsAAAAeAAAA/wIQAHcAAABcAAAAHgAAADgJEABLAAAAgQYAAAkAAABtaWQgPiBsZW4AAAD/AhAAdwAAAOYAAAAjAAAA/wIQAHcAAADnAAAAEwAAAP8CEAB3AAAA4wAAACMAAAD/AhAAdwAAAOQAAAApAAAA/wIQAHcAAAD5AAAAHgAAAP8CEAB3AAAA+gAAAB4AAAAAAIA/");
  base64DecodeToExistingUint8Array(bufferView, 1058176, "VQUQAHIAAAC6AAAAEQAAAFUFEAByAAAApAAAABEAAABVBRAAcgAAACYAAAAOAAAAVQUQAHIAAAAnAAAADgAAAFUFEAByAAAAKAAAAA4AAABVBRAAcgAAACkAAAAOAAAAVQUQAHIAAAD8AAAAJwAAAFUFEAByAAAA7gAAACcAAACCBBAAbgAAAI4BAAAaAAAAggQQAG4AAACUAQAAGAAAAIIEEABuAAAAmAEAABsAAACCBBAAbgAAAKgBAAAZAAAAggQQAG4AAABVAQAAGgAAAIIEEABuAAAAWwEAABgAAACCBBAAbgAAAF8BAAAbAAAAAACAPw==");
  base64DecodeToExistingUint8Array(bufferView, 1058434, "gD8=");
  base64DecodeToExistingUint8Array(bufferView, 1058450, "gD+CBBAAbgAAAG4BAAAZAAAAggQQAG4AAAD6AAAALwAAAIIEEABuAAAA3wAAADEAAACCBBAAbgAAAOYAAAA1AAAAggQQAG4AAADmAAAAPQAAAIIEEABuAAAA6wAAACgAAACCBBAAbgAAAO4AAAAtAAAAggQQAG4AAACrAAAAIgAAAIIEEABuAAAAogAAACoAAACCBBAAbgAAAKIAAAAeAAAA+AYQAHAAAAB3AAAAJQAAAPgGEABwAAAAeAAAACUAAAD4BhAAcAAAAHkAAAAXAAAA+AYQAHAAAAB6AAAAFwAAAPgGEABwAAAAlwAAABcAAAD4BhAAcAAAAJcAAAAiAAAA+AYQAHAAAACXAAAAMQAAAPgGEABwAAAAjQAAADAAAAD4BhAAcAAAAI0AAAARAAAA+AYQAHAAAABcAAAADgAAAPgGEABwAAAAXQAAAA4AAAD4BhAAcAAAAC0AAAAKAAAA+AYQAHAAAADlAAAALAAAAPgGEABwAAAA6gAAABYAAAD4BhAAcAAAAOsAAAA6AAAA+AYQAHAAAADKAAAAFAAAAPgGEABwAAAAzQAAACMAAAD4BhAAcAAAAM4AAAAjAAAA+AYQAHAAAADQAAAAFwAAAPgGEABwAAAA1AAAABgAAAD4BhAAcAAAANgAAAAXAAAA+AYQAHAAAADcAAAAGAAAAAICAgICAgICAgIC");
  base64DecodeToExistingUint8Array(bufferView, 1059004, "AgIAAAAAAAI=");
  base64DecodeToExistingUint8Array(bufferView, 1059059, "Ag==");
  base64DecodeToExistingUint8Array(bufferView, 1059097, "AQ==");
  base64DecodeToExistingUint8Array(bufferView, 1059124, "AQ==");
  base64DecodeToExistingUint8Array(bufferView, 1059220, "CwAAAAwAAAAEAAAAFAAAABUAAAAWAAAAAAAAAAgAAAAEAAAAFwAAABgAAAAZAAAAGgAAABsAAAAQAAAABAAAABwAAAAdAAAAHgAAAB8AAABc9ulf3AL2ufHBcGzyYcEkpNg9qolFp1ruao8mJMuItWFzc2VydGlvbiBmYWlsZWQ6IHBzaXplID49IHNpemUgKyBtaW5fb3ZlcmhlYWQAAPcIEABAAAAA6QQAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBwc2l6ZSA8PSBzaXplICsgbWF4X292ZXJoZWFkAAD3CBAAQAAAAO8EAAANAAAA9wgQAEAAAABNBQAAHgAAAHJ3bG9jayBvdmVyZmxvd2VkIHJlYWQgbG9ja3MkBBAAXQAAABgAAAAsAAAAAAAAAAgAAAAEAAAAIAAAAAsAAAAMAAAABAAAACE=");
  base64DecodeToExistingUint8Array(bufferView, 1059552, "/////w==");
  base64DecodeToExistingUint8Array(bufferView, 1059776, "BA==");
  base64DecodeToExistingUint8Array(bufferView, 1060238, "AQD/Dw==");
}

  var scratchBuffer = new ArrayBuffer(16);
  var i32ScratchView = new Int32Array(scratchBuffer);
  var f32ScratchView = new Float32Array(scratchBuffer);
  var f64ScratchView = new Float64Array(scratchBuffer);
  function wasm2js_trap() { throw new Error('abort'); }

  function wasm2js_scratch_store_f32(value) {
    f32ScratchView[2] = value;
  }
      
  function wasm2js_scratch_load_i32(index) {
    return i32ScratchView[index];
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
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $0_1 = HEAP32[$0_1 >> 2];
  $1_1 = $0_1 + 4 | 0;
  $3_1 = HEAP32[$0_1 >> 2];
  block1 : {
   if (($3_1 | 0) != -1) {
    block : {
     if (!$3_1) {
      $1_1 = 0;
      $3_1 = $2_1 + 12 | 0;
      break block;
     }
     $4_1 = HEAP32[$1_1 >> 2];
     HEAP32[$2_1 + 12 >> 2] = 4;
     $1_1 = Math_imul($3_1, 28);
     $3_1 = $2_1 + 8 | 0;
    }
    HEAP32[$3_1 >> 2] = $1_1;
    if (!HEAP32[$2_1 + 12 >> 2]) {
     break block1
    }
    $1_1 = HEAP32[$2_1 + 8 >> 2];
    if (!$1_1) {
     break block1
    }
    $1($4_1, $1_1);
    break block1;
   }
   $0($1_1);
   $0($0_1 + 8 | 0);
  }
  $1($0_1, 36);
  global$0 = $2_1 + 16 | 0;
 }
 
 function $1($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block : {
   $2_1 = HEAP32[$0_1 - 4 >> 2];
   $3_1 = $2_1 & -8;
   $2_1 = $2_1 & 3;
   if ($3_1 >>> 0 >= ($2_1 ? 4 : 8) + $1_1 >>> 0) {
    if ($1_1 + 39 >>> 0 < $3_1 >>> 0 ? $2_1 : 0) {
     break block
    }
    $59($0_1);
    return;
   }
   $60(1059332, 46, 1059380);
   wasm2js_trap();
  }
  $60(1059396, 46, 1059444);
  wasm2js_trap();
 }
 
 function $2($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $2_1 = HEAP32[$0_1 >> 2];
  block : {
   if ($2_1 >>> 0 > 3) {
    break block
   }
   if (($2_1 | 0) == 1) {
    break block
   }
   $2_1 = HEAP32[$0_1 + 4 >> 2];
   block1 : {
    if (!$2_1) {
     $2_1 = 0;
     $0_1 = $1_1 + 12 | 0;
     break block1;
    }
    $3_1 = HEAP32[$0_1 + 8 >> 2];
    HEAP32[$1_1 + 12 >> 2] = 1;
    $0_1 = $1_1 + 8 | 0;
   }
   HEAP32[$0_1 >> 2] = $2_1;
   if (!HEAP32[$1_1 + 12 >> 2]) {
    break block
   }
   $0_1 = HEAP32[$1_1 + 8 >> 2];
   if (!$0_1) {
    break block
   }
   $1($3_1, $0_1);
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $3() {
  var $0_1 = 0, $1_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $4($0_1 + 8 | 0, 1059716, HEAP32[264929], 1, 84);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) != -1) {
   $5($1_1);
   wasm2js_trap();
  }
  global$0 = $0_1 + 16 | 0;
 }
 
 function $4($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  $2_1 = $2_1 + $3_1 | 0;
  $5_1 = 0;
  block : {
   if ($3_1 >>> 0 > $2_1 >>> 0) {
    break block
   }
   $3_1 = $6_1 + 4 | 0;
   $8_1 = HEAP32[$1_1 >> 2];
   $5_1 = $8_1 << 1;
   $2_1 = $2_1 >>> 0 < $5_1 >>> 0 ? $5_1 : $2_1;
   $2_1 = $2_1 >>> 0 <= 4 ? 4 : $2_1;
   $5_1 = __wasm_i64_mul($4_1, 0, $2_1, 0);
   block4 : {
    block1 : {
     if (i64toi32_i32$HIGH_BITS) {
      break block1
     }
     if ($5_1 >>> 0 > 2147483644) {
      break block1
     }
     block2 : {
      if (!$8_1) {
       $7_1 = $6_1 + 12 | 0;
       $4_1 = 0;
       break block2;
      }
      $3_1 = HEAP32[$1_1 + 4 >> 2];
      HEAP32[$6_1 + 12 >> 2] = 4;
      $7_1 = $6_1 + 8 | 0;
      $4_1 = Math_imul($4_1, $8_1);
     }
     HEAP32[$7_1 >> 2] = $4_1;
     block3 : {
      if (HEAP32[$6_1 + 12 >> 2]) {
       $4_1 = HEAP32[$6_1 + 8 >> 2];
       if (!$4_1) {
        $4_1 = 4;
        if (!$5_1) {
         break block3
        }
        $4_1 = $55($5_1);
        break block3;
       }
       $4_1 = $54($3_1, $4_1, $5_1);
       break block3;
      }
      if (!$5_1) {
       $4_1 = 4;
       break block4;
      }
      $4_1 = $55($5_1);
     }
     if ($4_1) {
      break block4
     }
     HEAP32[$6_1 + 4 >> 2] = 4;
     $3_1 = $6_1;
     $7_1 = $5_1;
    }
    HEAP32[$3_1 >> 2] = $7_1;
    $2_1 = HEAP32[$6_1 >> 2];
    $5_1 = HEAP32[$6_1 + 4 >> 2];
    break block;
   }
   HEAP32[$1_1 >> 2] = $2_1;
   HEAP32[$1_1 + 4 >> 2] = $4_1;
   $5_1 = -1;
  }
  HEAP32[$0_1 + 4 >> 2] = $2_1;
  HEAP32[$0_1 >> 2] = $5_1;
  global$0 = $6_1 + 16 | 0;
 }
 
 function $5($0_1) {
  if ($0_1) {
   $124();
   wasm2js_trap();
  }
  $52();
  wasm2js_trap();
 }
 
 function $6($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $4($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $5($0_1);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $7($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $4($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 28);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $5($0_1);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $8() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = Math_fround(0), $20_1 = 0, $21_1 = 0, $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = 0, $26_1 = Math_fround(0), $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = Math_fround(0), $31_1 = 0, $32_1 = 0, $33_1 = Math_fround(0), $34_1 = Math_fround(0);
  $0_1 = global$0 - 112 | 0;
  global$0 = $0_1;
  block5 : {
   block4 : {
    if (HEAP32[264888] != -1) {
     HEAP32[264938] = 0;
     $7_1 = HEAPF32[264897];
     HEAP32[$0_1 + 20 >> 2] = 0;
     HEAP32[$0_1 + 12 >> 2] = 0;
     HEAP32[$0_1 + 16 >> 2] = 4;
     $25_1 = HEAP32[264893];
     if ($25_1) {
      $26_1 = Math_fround($7_1 * Math_fround(.5));
      $20_1 = $0_1 + 60 | 0;
      $27_1 = 4;
      $8_1 = HEAP32[264892];
      $2_1 = $8_1;
      while (1) {
       $12_1 = $17_1;
       $17_1 = $12_1 + 1 | 0;
       $28_1 = $2_1;
       block : {
        if (!$2_1) {
         $2_1 = 0;
         break block;
        }
        $29_1 = $12_1 - 1 | 0;
        $13_1 = 0;
        $30_1 = Math_fround($12_1 >>> 0);
        $18_1 = HEAP32[264891];
        $1_1 = $18_1;
        while (1) {
         $9_1 = $13_1;
         $13_1 = $9_1 + 1 | 0;
         $11_1 = $1_1;
         block1 : {
          if (!$1_1) {
           $1_1 = 0;
           break block1;
          }
          $31_1 = $9_1 - 1 | 0;
          $32_1 = !$9_1 | !$12_1;
          $14_1 = 0;
          $4_1 = HEAP32[264890];
          $33_1 = Math_fround($9_1 >>> 0);
          $2_1 = $8_1;
          $1_1 = $18_1;
          while (1) {
           block2 : {
            block6 : {
             $6_1 = $14_1;
             $21_1 = Math_imul($2_1, $12_1);
             $3_1 = Math_imul($21_1 + $9_1 | 0, $1_1);
             $15_1 = $6_1 + $3_1 | 0;
             if ($15_1 >>> 0 < $4_1 >>> 0) {
              $14_1 = $6_1 + 1 | 0;
              $10_1 = HEAP32[264889];
              if (!HEAPU8[$15_1 + $10_1 | 0]) {
               break block2
              }
              block3 : {
               if (!$6_1 | $32_1) {
                break block3
               }
               if (($1_1 | 0) == ($14_1 | 0)) {
                break block3
               }
               if (($2_1 | 0) == ($13_1 | 0)) {
                break block3
               }
               if (HEAP32[264893] == ($17_1 | 0)) {
                break block3
               }
               $5_1 = $15_1 - 1 | 0;
               if ($5_1 >>> 0 >= $4_1 >>> 0) {
                break block4
               }
               if (HEAPU8[$10_1 + $5_1 | 0] != 1) {
                break block3
               }
               $5_1 = $3_1 + $14_1 | 0;
               if ($5_1 >>> 0 >= $4_1 >>> 0) {
                break block4
               }
               if (HEAPU8[$10_1 + $5_1 | 0] != 1) {
                break block3
               }
               $5_1 = Math_imul($21_1 + $31_1 | 0, $1_1) + $6_1 | 0;
               if ($5_1 >>> 0 >= $4_1 >>> 0) {
                break block4
               }
               if (HEAPU8[$10_1 + $5_1 | 0] != 1) {
                break block3
               }
               $3_1 = Math_imul($13_1 + $21_1 | 0, $1_1) + $6_1 | 0;
               if ($3_1 >>> 0 >= $4_1 >>> 0) {
                break block5
               }
               if (HEAPU8[$3_1 + $10_1 | 0] != 1) {
                break block3
               }
               $3_1 = Math_imul(Math_imul($2_1, $29_1) + $9_1 | 0, $1_1) + $6_1 | 0;
               if ($3_1 >>> 0 >= $4_1 >>> 0) {
                break block5
               }
               if (HEAPU8[$3_1 + $10_1 | 0] != 1) {
                break block3
               }
               $3_1 = Math_imul(Math_imul($2_1, $17_1) + $9_1 | 0, $1_1) + $6_1 | 0;
               if ($3_1 >>> 0 >= $4_1 >>> 0) {
                break block5
               }
               if (HEAPU8[$3_1 + $10_1 | 0]) {
                break block2
               }
              }
              $1_1 = 0;
              $34_1 = HEAPF32[264894];
              $7_1 = HEAPF32[264895];
              $19_1 = HEAPF32[264897];
              $22_1 = Math_fround($19_1 * Math_fround(.5));
              $23_1 = Math_fround($22_1 + Math_fround(Math_fround($19_1 * $30_1) + HEAPF32[264896]));
              HEAPF32[$0_1 + 108 >> 2] = $23_1;
              $24_1 = Math_fround($22_1 + Math_fround($7_1 + Math_fround($19_1 * $33_1)));
              HEAPF32[$0_1 + 104 >> 2] = $24_1;
              $7_1 = Math_fround($22_1 + Math_fround($34_1 + Math_fround($19_1 * Math_fround($6_1 >>> 0))));
              HEAPF32[$0_1 + 100 >> 2] = $7_1;
              while (1) {
               HEAPF32[($0_1 + 24 | 0) + $1_1 >> 2] = HEAPF32[($0_1 + 100 | 0) + $1_1 >> 2] - $26_1;
               $1_1 = $1_1 + 4 | 0;
               if (($1_1 | 0) != 12) {
                continue
               }
               break;
              };
              HEAP32[$0_1 + 80 >> 2] = HEAP32[$0_1 + 32 >> 2];
              $2_1 = HEAP32[$0_1 + 28 >> 2];
              HEAP32[$0_1 + 72 >> 2] = HEAP32[$0_1 + 24 >> 2];
              HEAP32[$0_1 + 76 >> 2] = $2_1;
              HEAPF32[$0_1 + 96 >> 2] = $23_1;
              HEAPF32[$0_1 + 92 >> 2] = $24_1;
              HEAPF32[$0_1 + 88 >> 2] = $7_1;
              $1_1 = 0;
              while (1) {
               HEAPF32[($0_1 + 100 | 0) + $1_1 >> 2] = $26_1 + HEAPF32[($0_1 + 88 | 0) + $1_1 >> 2];
               $1_1 = $1_1 + 4 | 0;
               if (($1_1 | 0) != 12) {
                continue
               }
               break;
              };
              $2_1 = HEAP32[$0_1 + 104 >> 2];
              HEAP32[$20_1 >> 2] = HEAP32[$0_1 + 100 >> 2];
              HEAP32[$20_1 + 4 >> 2] = $2_1;
              HEAP32[$20_1 + 8 >> 2] = HEAP32[$0_1 + 108 >> 2];
              HEAP32[$0_1 + 56 >> 2] = HEAP32[$0_1 + 80 >> 2];
              $2_1 = HEAP32[$0_1 + 76 >> 2];
              HEAP32[$0_1 + 24 >> 2] = HEAP32[$0_1 + 72 >> 2];
              HEAP32[$0_1 + 28 >> 2] = $2_1;
              $2_1 = HEAP32[$0_1 + 60 >> 2];
              HEAP32[$0_1 + 32 >> 2] = HEAP32[$0_1 + 56 >> 2];
              HEAP32[$0_1 + 36 >> 2] = $2_1;
              $2_1 = HEAP32[$0_1 + 68 >> 2];
              HEAP32[$0_1 + 40 >> 2] = HEAP32[$0_1 + 64 >> 2];
              HEAP32[$0_1 + 44 >> 2] = $2_1;
              if (HEAP32[$0_1 + 12 >> 2] == ($16_1 | 0)) {
               $7($0_1 + 12 | 0);
               $27_1 = HEAP32[$0_1 + 16 >> 2];
              }
              $1_1 = Math_imul($16_1, 28) + $27_1 | 0;
              HEAP32[$1_1 >> 2] = $15_1;
              $2_1 = HEAP32[$0_1 + 28 >> 2];
              HEAP32[$1_1 + 4 >> 2] = HEAP32[$0_1 + 24 >> 2];
              HEAP32[$1_1 + 8 >> 2] = $2_1;
              $2_1 = HEAP32[$0_1 + 44 >> 2];
              HEAP32[$1_1 + 20 >> 2] = HEAP32[$0_1 + 40 >> 2];
              HEAP32[$1_1 + 24 >> 2] = $2_1;
              $2_1 = HEAP32[$0_1 + 36 >> 2];
              HEAP32[$1_1 + 12 >> 2] = HEAP32[$0_1 + 32 >> 2];
              HEAP32[$1_1 + 16 >> 2] = $2_1;
              $16_1 = $16_1 + 1 | 0;
              HEAP32[$0_1 + 20 >> 2] = $16_1;
              $1_1 = HEAP32[264938];
              if (HEAP32[264936] - $1_1 >>> 0 <= 2) {
               $4($0_1, 1059744, $1_1, 3, 4);
               $2_1 = HEAP32[$0_1 >> 2];
               if (($2_1 | 0) != -1) {
                break block6
               }
               $1_1 = HEAP32[264938];
              }
              $2_1 = HEAP32[264937] + ($1_1 << 2) | 0;
              HEAPF32[$2_1 + 8 >> 2] = $23_1;
              HEAPF32[$2_1 + 4 >> 2] = $24_1;
              HEAPF32[$2_1 >> 2] = $7_1;
              HEAP32[264938] = $1_1 + 3;
              $4_1 = HEAP32[264890];
              $8_1 = HEAP32[264892];
              $2_1 = $8_1;
              $18_1 = HEAP32[264891];
              $1_1 = $18_1;
              break block2;
             }
             $9($15_1, $4_1, 1057700);
             wasm2js_trap();
            }
            $5($2_1);
            wasm2js_trap();
           }
           if (($11_1 | 0) != ($14_1 | 0)) {
            continue
           }
           break;
          };
         }
         if (($13_1 | 0) != ($28_1 | 0)) {
          continue
         }
         break;
        };
       }
       if (($17_1 | 0) != ($25_1 | 0)) {
        continue
       }
       break;
      };
      $2_1 = HEAP32[$0_1 + 16 >> 2];
     } else {
      $2_1 = 4
     }
     $1_1 = 0;
     $11_1 = $10($2_1, $16_1);
     if (HEAP32[264942]) {
      $0(1059768)
     }
     HEAP32[264942] = $11_1;
     $11_1 = HEAP32[$0_1 + 12 >> 2];
     if ($11_1) {
      HEAP32[$0_1 + 48 >> 2] = 4;
      $1_1 = Math_imul($11_1, 28);
      $8_1 = $0_1 + 24 | 0;
     } else {
      $8_1 = $0_1 + 48 | 0
     }
     HEAP32[$8_1 >> 2] = $1_1;
     block7 : {
      if (!HEAP32[$0_1 + 48 >> 2]) {
       break block7
      }
      $1_1 = HEAP32[$0_1 + 24 >> 2];
      if (!$1_1) {
       break block7
      }
      $1($2_1, $1_1);
     }
     global$0 = $0_1 + 112 | 0;
     return;
    }
    $11(1051356);
    wasm2js_trap();
   }
   $9($5_1, $4_1, 1057700);
   wasm2js_trap();
  }
  $9($3_1, $4_1, 1057700);
  wasm2js_trap();
 }
 
 function $9($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 1;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 1;
  $21(1048655, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $10($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0), $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $2_1 = global$0 - 80 | 0;
  global$0 = $2_1;
  block : {
   if ($1_1) {
    while (1) {
     HEAP32[($2_1 + 68 | 0) + $3_1 >> 2] = 2139095040;
     $3_1 = $3_1 + 4 | 0;
     if (($3_1 | 0) != 12) {
      continue
     }
     break;
    };
    $3_1 = 0;
    while (1) {
     HEAP32[($2_1 + 32 | 0) + $3_1 >> 2] = -8388608;
     $3_1 = $3_1 + 4 | 0;
     if (($3_1 | 0) != 12) {
      continue
     }
     break;
    };
    $9_1 = Math_imul($1_1, 28) + $0_1 | 0;
    $6_1 = $0_1;
    while (1) {
     $3_1 = 0;
     while (1) {
      $7_1 = $3_1 + $6_1 | 0;
      $4_1 = HEAPF32[$7_1 + 4 >> 2];
      $8_1 = ($2_1 + 68 | 0) + $3_1 | 0;
      $5_1 = HEAPF32[$8_1 >> 2];
      $5_1 = $5_1 != $5_1 ? $4_1 : $5_1;
      $4_1 = $4_1 != $4_1 ? $5_1 : $4_1;
      HEAPF32[$8_1 >> 2] = $4_1 > $5_1 ? $5_1 : $4_1;
      $4_1 = HEAPF32[$7_1 + 16 >> 2];
      $7_1 = $2_1 + 32 | 0;
      $8_1 = $7_1 + $3_1 | 0;
      $5_1 = HEAPF32[$8_1 >> 2];
      $5_1 = $5_1 != $5_1 ? $4_1 : $5_1;
      $4_1 = $4_1 != $4_1 ? $5_1 : $4_1;
      HEAPF32[$8_1 >> 2] = $4_1 < $5_1 ? $5_1 : $4_1;
      $3_1 = $3_1 + 4 | 0;
      if (($3_1 | 0) != 12) {
       continue
      }
      break;
     };
     $6_1 = $6_1 + 28 | 0;
     if (($9_1 | 0) != ($6_1 | 0)) {
      continue
     }
     break;
    };
    HEAP32[$2_1 + 16 >> 2] = HEAP32[$2_1 + 76 >> 2];
    $6_1 = HEAP32[$2_1 + 72 >> 2];
    HEAP32[$2_1 + 8 >> 2] = HEAP32[$2_1 + 68 >> 2];
    HEAP32[$2_1 + 12 >> 2] = $6_1;
    $6_1 = HEAP32[$2_1 + 36 >> 2];
    HEAP32[$2_1 + 20 >> 2] = HEAP32[$2_1 + 32 >> 2];
    HEAP32[$2_1 + 24 >> 2] = $6_1;
    HEAP32[$2_1 + 28 >> 2] = HEAP32[$2_1 + 40 >> 2];
    $117($7_1, $0_1, $1_1, $2_1 + 8 | 0);
    $3_1 = $55(36);
    if (!$3_1) {
     break block
    }
    $144($3_1, $7_1, 36);
   }
   global$0 = $2_1 + 80 | 0;
   return $3_1;
  }
  $124();
  wasm2js_trap();
 }
 
 function $11($0_1) {
  $60(1054436, 43, $0_1);
  wasm2js_trap();
 }
 
 function $12($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  block6 : {
   block4 : {
    switch (HEAP32[$0_1 >> 2] - 1 | 0) {
    default:
     HEAP32[$2_1 + 12 >> 2] = $0_1 + 4;
     $0_1 = $13($1_1, 1051404, 14, $2_1 + 12 | 0);
     break block6;
    case 0:
     $0_1 = $14($1_1);
     break block6;
    case 1:
     HEAP32[$2_1 + 12 >> 2] = $0_1 + 4;
     $0_1 = $13($1_1, 1051428, 11, $2_1 + 12 | 0);
     break block6;
    case 2:
     HEAP32[$2_1 + 12 >> 2] = $0_1 + 4;
     $0_1 = $13($1_1, 1051439, 15, $2_1 + 12 | 0);
     break block6;
    case 3:
     HEAP32[$2_1 + 12 >> 2] = $0_1 + 8;
     $0_1 = $15($1_1, $0_1 + 4 | 0, $2_1 + 12 | 0);
     break block6;
    case 4:
     break block4;
    };
   }
   HEAP32[$2_1 + 12 >> 2] = $0_1 + 4;
   $0_1 = $16($1_1, $2_1 + 12 | 0);
  }
  global$0 = $2_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $13($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $6_1 = 1;
  $5_1 = HEAP32[$0_1 >> 2];
  $7_1 = $1_1;
  $8_1 = $2_1;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $1_1 = HEAP32[$2_1 + 12 >> 2];
  block : {
   if (FUNCTION_TABLE[$1_1 | 0]($5_1, $7_1, $8_1) | 0) {
    break block
   }
   block1 : {
    if (!(HEAPU8[$0_1 + 10 | 0] & 128)) {
     if (FUNCTION_TABLE[$1_1 | 0]($5_1, 1054206, 1) | 0) {
      break block
     }
     $0_1 = HEAP32[$3_1 >> 2];
     if (!$68(HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2], $5_1, $2_1)) {
      break block1
     }
     break block;
    }
    if (FUNCTION_TABLE[$1_1 | 0]($5_1, 1054207, 2) | 0) {
     break block
    }
    HEAP32[$4_1 + 4 >> 2] = $2_1;
    HEAP32[$4_1 >> 2] = $5_1;
    HEAP8[$4_1 + 15 | 0] = 1;
    HEAP32[$4_1 + 8 >> 2] = $4_1 + 15;
    $0_1 = HEAP32[$3_1 >> 2];
    if ($68(HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2], $4_1, 1054332)) {
     break block
    }
    if ($69($4_1, 1054203, 2)) {
     break block
    }
   }
   $6_1 = FUNCTION_TABLE[$1_1 | 0]($5_1, 1054205, 1) | 0;
  }
  global$0 = $4_1 + 16 | 0;
  return $6_1;
 }
 
 function $14($0_1) {
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], 1051418, 10) | 0;
 }
 
 function $15($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $3_1 = global$0 - 48 | 0;
  global$0 = $3_1;
  $4_1 = HEAP32[$0_1 >> 2];
  $6_1 = HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2];
  $7_1 = FUNCTION_TABLE[$6_1 | 0]($4_1, 1051454, 17) | 0;
  HEAP32[$3_1 >> 2] = $0_1;
  $5_1 = 1;
  block : {
   if ($7_1) {
    break block
   }
   block1 : {
    if (!(HEAPU8[$0_1 + 10 | 0] & 128)) {
     if (FUNCTION_TABLE[$6_1 | 0]($4_1, 1054193, 3) | 0) {
      break block
     }
     if (FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], 1051471, 9) | 0) {
      break block
     }
     if (FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], 1054198, 2) | 0) {
      break block
     }
     $5_1 = HEAP32[$0_1 + 8 >> 2];
     if ($5_1 & 33554432) {
      break block1
     }
     if (!($5_1 & 67108864)) {
      $5_1 = $22($1_1, $0_1);
      break block;
     }
     $5_1 = $85($1_1, $0_1);
     break block;
    }
    if (FUNCTION_TABLE[$6_1 | 0]($4_1, 1054200, 3) | 0) {
     break block
    }
    $4_1 = HEAP32[$0_1 + 4 >> 2];
    $6_1 = HEAP32[$0_1 >> 2];
    HEAP8[$3_1 + 23 | 0] = 1;
    HEAP32[$3_1 + 8 >> 2] = $6_1;
    HEAP32[$3_1 + 12 >> 2] = $4_1;
    HEAP32[$3_1 + 28 >> 2] = 1054332;
    $4_1 = HEAP32[$0_1 + 12 >> 2];
    $0_1 = HEAP32[$0_1 + 8 >> 2];
    HEAP32[$3_1 + 32 >> 2] = $0_1;
    HEAP32[$3_1 + 36 >> 2] = $4_1;
    HEAP32[$3_1 + 16 >> 2] = $3_1 + 23;
    $4_1 = $3_1 + 8 | 0;
    HEAP32[$3_1 + 24 >> 2] = $4_1;
    if ($69($4_1, 1051471, 9)) {
     break block
    }
    if ($69($4_1, 1054198, 2)) {
     break block
    }
    block3 : {
     block2 : {
      if (!($0_1 & 33554432)) {
       if ($0_1 & 67108864) {
        break block2
       }
       if (!$22($1_1, $3_1 + 24 | 0)) {
        break block3
       }
       break block;
      }
      $1_1 = HEAP32[$1_1 >> 2];
      $0_1 = 9;
      while (1) {
       HEAP8[($0_1 + $3_1 | 0) + 38 | 0] = HEAPU8[($1_1 & 15) + 1054091 | 0];
       $0_1 = $0_1 - 1 | 0;
       $1_1 = $1_1 >>> 4 | 0;
       if ($1_1) {
        continue
       }
       break;
      };
      if (!$70($3_1 + 24 | 0, 1057650, 2, ($0_1 + $3_1 | 0) + 39 | 0, 9 - $0_1 | 0)) {
       break block3
      }
      break block;
     }
     if ($85($1_1, $3_1 + 24 | 0)) {
      break block
     }
    }
    $5_1 = FUNCTION_TABLE[HEAP32[HEAP32[$3_1 + 28 >> 2] + 12 >> 2]](HEAP32[$3_1 + 24 >> 2], 1054203, 2) | 0;
    break block;
   }
   $5_1 = $86($1_1, $0_1);
  }
  HEAP8[$3_1 + 4 | 0] = $5_1;
  HEAP8[$3_1 + 5 | 0] = 1;
  $1_1 = $76($3_1, $2_1);
  $2_1 = HEAPU8[$3_1 + 5 | 0];
  $5_1 = HEAPU8[$3_1 + 4 | 0];
  $0_1 = $2_1 | $5_1;
  block4 : {
   if (($2_1 | 0) != 1) {
    break block4
   }
   if ($5_1 & 1) {
    break block4
   }
   $0_1 = HEAP32[$1_1 >> 2];
   if (!(HEAPU8[$0_1 + 10 | 0] & 128)) {
    $0_1 = FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], 1054281, 2) | 0;
    break block4;
   }
   $0_1 = FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], 1054192, 1) | 0;
  }
  global$0 = $3_1 + 48 | 0;
  return $0_1 & 1;
 }
 
 function $16($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0), $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  $8_1 = 1;
  $3_1 = HEAP32[$0_1 >> 2];
  $9_1 = HEAP32[$0_1 + 4 >> 2];
  $5_1 = HEAP32[$9_1 + 12 >> 2];
  block : {
   if (FUNCTION_TABLE[$5_1 | 0]($3_1, 1051483, 16) | 0) {
    break block
   }
   block3 : {
    block1 : {
     $6_1 = HEAP32[$0_1 + 8 >> 2];
     if (!($6_1 & 8388608)) {
      if (FUNCTION_TABLE[$5_1 | 0]($3_1, 1054193, 3) | 0) {
       break block
      }
      if (FUNCTION_TABLE[$5_1 | 0]($3_1, 1051499, 9) | 0) {
       break block
      }
      if (FUNCTION_TABLE[$5_1 | 0]($3_1, 1054198, 2) | 0) {
       break block
      }
      $3_1 = $6_1 & 2097152;
      $4_1 = HEAPF32[HEAP32[$1_1 >> 2] >> 2];
      if ($6_1 & 268435456) {
       break block1
      }
      block2 : {
       $7_1 = Math_fround(Math_abs($4_1));
       if ($7_1 >= Math_fround(10000000272564224.0)) {
        break block2
       }
       if ($4_1 != Math_fround(0.0) & $7_1 < Math_fround(9.999999747378752e-05)) {
        break block2
       }
       if (!$82($0_1, $4_1, ($3_1 | 0) != 0)) {
        break block3
       }
       break block;
      }
      if (!$83($0_1, $4_1, ($3_1 | 0) != 0)) {
       break block3
      }
      break block;
     }
     if (FUNCTION_TABLE[$5_1 | 0]($3_1, 1054200, 3) | 0) {
      break block
     }
     HEAP8[$2_1 + 15 | 0] = 1;
     HEAP32[$2_1 + 4 >> 2] = $9_1;
     HEAP32[$2_1 >> 2] = $3_1;
     HEAP32[$2_1 + 20 >> 2] = 1054332;
     $5_1 = HEAP32[$0_1 + 12 >> 2];
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     HEAP32[$2_1 + 24 >> 2] = $3_1;
     HEAP32[$2_1 + 28 >> 2] = $5_1;
     HEAP32[$2_1 + 8 >> 2] = $2_1 + 15;
     HEAP32[$2_1 + 16 >> 2] = $2_1;
     if ($69($2_1, 1051499, 9)) {
      break block
     }
     if ($69($2_1, 1054198, 2)) {
      break block
     }
     $6_1 = $3_1 & 2097152;
     $4_1 = HEAPF32[HEAP32[$1_1 >> 2] >> 2];
     block5 : {
      if (!($3_1 & 268435456)) {
       block4 : {
        $7_1 = Math_fround(Math_abs($4_1));
        if (!($7_1 >= Math_fround(10000000272564224.0))) {
         if (!($4_1 != Math_fround(0.0) & $7_1 < Math_fround(9.999999747378752e-05))) {
          break block4
         }
        }
        if (!$83($2_1 + 16 | 0, $4_1, ($6_1 | 0) != 0)) {
         break block5
        }
        break block;
       }
       if (!$82($2_1 + 16 | 0, $4_1, ($6_1 | 0) != 0)) {
        break block5
       }
       break block;
      }
      if ($84($2_1 + 16 | 0, $4_1, ($6_1 | 0) != 0, $5_1 >>> 16 | 0)) {
       break block
      }
     }
     if (FUNCTION_TABLE[HEAP32[HEAP32[$2_1 + 20 >> 2] + 12 >> 2]](HEAP32[$2_1 + 16 >> 2], 1054203, 2) | 0) {
      break block
     }
     break block3;
    }
    if ($84($0_1, $4_1, ($3_1 | 0) != 0, HEAPU16[$0_1 + 14 >> 1])) {
     break block
    }
   }
   if (!(HEAPU8[$0_1 + 10 | 0] & 128)) {
    $8_1 = FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], 1054281, 2) | 0;
    break block;
   }
   $8_1 = FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], 1054192, 1) | 0;
  }
  global$0 = $2_1 + 32 | 0;
  return $8_1;
 }
 
 function $17($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $8_1 = $1_1 + 24 | 0;
  $9_1 = $1_1 + 12 | 0;
  while (1) {
   block : {
    block2 : {
     $3_1 = HEAP32[$1_1 + 36 >> 2];
     block1 : {
      if ($3_1) {
       $6_1 = HEAP32[$1_1 + 40 >> 2];
       while (1) {
        $2_1 = $3_1;
        if (($6_1 | 0) == ($2_1 | 0)) {
         break block
        }
        $3_1 = $2_1 + 28 | 0;
        HEAP32[$1_1 + 36 >> 2] = $3_1;
        $18($4_1 + 8 | 0, $9_1, $8_1, $2_1 + 4 | 0);
        if (!HEAP32[$4_1 + 8 >> 2]) {
         continue
        }
        break;
       };
       $2_1 = HEAP32[$2_1 >> 2];
       $1_1 = 1;
       break block1;
      }
      $5_1 = HEAP32[$1_1 + 8 >> 2];
      if ($5_1) {
       break block2
      }
      $1_1 = 0;
     }
     HEAP32[$0_1 + 4 >> 2] = $2_1;
     HEAP32[$0_1 >> 2] = $1_1;
     global$0 = $4_1 + 16 | 0;
     return;
    }
    $3_1 = $5_1 - 1 | 0;
    HEAP32[$1_1 + 8 >> 2] = $3_1;
    $6_1 = HEAP32[$1_1 >> 2];
    $7_1 = HEAP32[$1_1 + 4 >> 2];
    $3_1 = $7_1 + ($3_1 << 2) | 0;
    $2_1 = HEAP32[$3_1 >> 2];
    $18($4_1, $9_1, $8_1, $2_1 + 12 | 0);
    $10_1 = HEAP32[$4_1 >> 2];
    if (HEAP32[$2_1 >> 2] == -1) {
     if (!$10_1) {
      continue
     }
     HEAP32[$3_1 >> 2] = HEAP32[$2_1 + 8 >> 2];
     HEAP32[$1_1 + 8 >> 2] = $5_1;
     $2_1 = HEAP32[$2_1 + 4 >> 2];
     if (($5_1 | 0) == ($6_1 | 0)) {
      $6($1_1);
      $7_1 = HEAP32[$1_1 + 4 >> 2];
     }
     HEAP32[$1_1 + 8 >> 2] = $5_1 + 1;
     HEAP32[($5_1 << 2) + $7_1 >> 2] = $2_1;
     continue;
    }
    if (!$10_1) {
     continue
    }
    $3_1 = HEAP32[$2_1 + 4 >> 2];
    HEAP32[$1_1 + 36 >> 2] = $3_1;
    HEAP32[$1_1 + 40 >> 2] = $3_1 + Math_imul(HEAP32[$2_1 + 8 >> 2], 28);
    continue;
   }
   HEAP32[$1_1 + 36 >> 2] = 0;
   continue;
  };
 }
 
 function $18($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = Math_fround(0), $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = 0;
  $6_1 = HEAPF32[$3_1 >> 2];
  $4_1 = HEAPF32[$2_1 >> 2];
  block1 : {
   block : {
    if (!(Math_fround(Math_abs($4_1)) < Math_fround(9.99999993922529e-09))) {
     $4_1 = Math_fround(Math_fround(1.0) / $4_1);
     $5_1 = HEAPF32[$1_1 >> 2];
     $7_1 = Math_fround($4_1 * Math_fround(HEAPF32[$3_1 + 12 >> 2] - $5_1));
     $4_1 = Math_fround($4_1 * Math_fround($6_1 - $5_1));
     $4_1 = $4_1 != $4_1 ? $7_1 : $4_1;
     $7_1 = $7_1 != $7_1 ? $4_1 : $7_1;
     $9_1 = $4_1 > $7_1 ? $4_1 : $7_1;
     $5_1 = $4_1 < $7_1 ? $4_1 : $7_1;
     break block;
    }
    $4_1 = HEAPF32[$1_1 >> 2];
    if ($4_1 < $6_1) {
     break block1
    }
    if ($4_1 > HEAPF32[$3_1 + 12 >> 2]) {
     break block1
    }
    $9_1 = Math_fround(Infinity);
    $5_1 = Math_fround(-Infinity);
   }
   $7_1 = $5_1;
   $6_1 = HEAPF32[$2_1 + 4 >> 2];
   block2 : {
    if (!(Math_fround(Math_abs($6_1)) < Math_fround(9.99999993922529e-09))) {
     $4_1 = Math_fround(Math_fround(1.0) / $6_1);
     $6_1 = HEAPF32[$1_1 + 4 >> 2];
     $5_1 = Math_fround($4_1 * Math_fround(HEAPF32[$3_1 + 16 >> 2] - $6_1));
     $4_1 = Math_fround($4_1 * Math_fround(HEAPF32[$3_1 + 4 >> 2] - $6_1));
     $4_1 = $4_1 != $4_1 ? $5_1 : $4_1;
     $5_1 = $5_1 != $5_1 ? $4_1 : $5_1;
     $8_1 = $4_1 > $5_1 ? $4_1 : $5_1;
     $4_1 = $4_1 < $5_1 ? $4_1 : $5_1;
     break block2;
    }
    $4_1 = HEAPF32[$1_1 + 4 >> 2];
    if ($4_1 < HEAPF32[$3_1 + 4 >> 2]) {
     break block1
    }
    if ($4_1 > HEAPF32[$3_1 + 16 >> 2]) {
     break block1
    }
    $8_1 = Math_fround(Infinity);
    $4_1 = Math_fround(-Infinity);
   }
   $6_1 = HEAPF32[$2_1 + 8 >> 2];
   block3 : {
    if (!(Math_fround(Math_abs($6_1)) < Math_fround(9.99999993922529e-09))) {
     $5_1 = Math_fround(Math_fround(1.0) / $6_1);
     $10_1 = HEAPF32[$1_1 + 8 >> 2];
     $6_1 = Math_fround($5_1 * Math_fround(HEAPF32[$3_1 + 20 >> 2] - $10_1));
     $5_1 = Math_fround($5_1 * Math_fround(HEAPF32[$3_1 + 8 >> 2] - $10_1));
     $5_1 = $5_1 != $5_1 ? $6_1 : $5_1;
     $10_1 = $6_1 != $6_1 ? $5_1 : $6_1;
     $6_1 = $5_1 > $10_1 ? $5_1 : $10_1;
     $5_1 = $5_1 < $10_1 ? $5_1 : $10_1;
     break block3;
    }
    $5_1 = HEAPF32[$1_1 + 8 >> 2];
    if ($5_1 < HEAPF32[$3_1 + 8 >> 2]) {
     break block1
    }
    if ($5_1 > HEAPF32[$3_1 + 20 >> 2]) {
     break block1
    }
    $6_1 = Math_fround(Infinity);
    $5_1 = Math_fround(-Infinity);
   }
   $9_1 = $9_1 != $9_1 ? $8_1 : $9_1;
   $8_1 = $8_1 != $8_1 ? $9_1 : $8_1;
   $8_1 = $8_1 > $9_1 ? $9_1 : $8_1;
   $8_1 = $8_1 != $8_1 ? $6_1 : $8_1;
   $6_1 = $6_1 != $6_1 ? $8_1 : $6_1;
   $8_1 = $6_1 > $8_1 ? $8_1 : $6_1;
   if (!($8_1 >= Math_fround(0.0))) {
    break block1
   }
   $7_1 = $7_1 != $7_1 ? $4_1 : $7_1;
   $9_1 = $4_1 != $4_1 ? $7_1 : $4_1;
   $4_1 = $5_1;
   $7_1 = $7_1 > $9_1 ? $7_1 : $9_1;
   $7_1 = $7_1 != $7_1 ? $4_1 : $7_1;
   $4_1 = $4_1 != $4_1 ? $7_1 : $4_1;
   $4_1 = $4_1 < $7_1 ? $7_1 : $4_1;
   if (!($4_1 <= $8_1)) {
    break block1
   }
   $6_1 = $4_1 >= Math_fround(0.0) ? $4_1 : $8_1;
   $11_1 = 1;
  }
  HEAPF32[$0_1 + 4 >> 2] = $6_1;
  HEAP32[$0_1 >> 2] = $11_1;
 }
 
 function $19($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = Math_fround(0), $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = 0, $14_1 = 0, $15_1 = Math_fround(0), $16_1 = 0, $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = 0, $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = 0, $28_1 = 0, $29_1 = Math_fround(0), $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = Math_fround(0), $34_1 = 0, $35_1 = 0, $36_1 = Math_fround(0), $37_1 = 0, $38_1 = Math_fround(0), $39_1 = Math_fround(0), $40_1 = Math_fround(0), $41_1 = Math_fround(0), $42_1 = Math_fround(0), $43_1 = Math_fround(0), $44_1 = Math_fround(0), $45_1 = Math_fround(0), $46_1 = Math_fround(0), $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = Math_fround(0), $51_1 = Math_fround(0), $52_1 = Math_fround(0), $53_1 = 0, $54_1 = 0, $55_1 = Math_fround(0), $56_1 = Math_fround(0), $57_1 = 0, $58_1 = Math_fround(0), $59_1 = Math_fround(0), $60_1 = Math_fround(0), $61_1 = 0, $62_1 = 0, $63_1 = 0, $64_1 = Math_fround(0), $65_1 = 0, $66_1 = 0, $67_1 = 0, $68_1 = Math_fround(0), $69_1 = 0;
  $3_1 = global$0 - 224 | 0;
  global$0 = $3_1;
  block12 : {
   $13_1 = HEAP32[264945];
   $14_1 = Math_imul($0_1, 3);
   if ($13_1 >>> 0 >= $14_1 >>> 0) {
    $19_1 = HEAP32[264944];
    block4 : {
     block5 : {
      block : {
       if (!$0_1) {
        HEAP32[$3_1 + 148 >> 2] = 0;
        HEAP32[$3_1 + 140 >> 2] = 0;
        HEAP32[$3_1 + 144 >> 2] = 4;
        $23_1 = 4;
        $0_1 = 0;
        break block;
       }
       $0_1 = (($14_1 >>> 0) / 3 | 0) + ((($14_1 >>> 0) % 3 | 0) != 0) | 0;
       $7_1 = Math_imul($0_1, 12);
       block3 : {
        block2 : {
         block1 : {
          if ($0_1 >>> 0 > 178956970) {
           break block1
          }
          if (!$7_1) {
           break block2
          }
          $5_1 = 4;
          $23_1 = $55($7_1);
          if (!$23_1) {
           break block1
          }
          HEAP32[$3_1 + 148 >> 2] = 0;
          HEAP32[$3_1 + 144 >> 2] = $23_1;
          HEAP32[$3_1 + 140 >> 2] = $0_1;
          break block3;
         }
         $5($5_1);
         wasm2js_trap();
        }
        $0_1 = 0;
        HEAP32[$3_1 + 148 >> 2] = 0;
        HEAP32[$3_1 + 140 >> 2] = 0;
        HEAP32[$3_1 + 144 >> 2] = 4;
        $23_1 = 4;
       }
       $5_1 = $0_1;
       $0_1 = ($14_1 >>> 0) / 3 | 0;
       $0_1 = (($14_1 | 0) != (Math_imul($0_1, 3) | 0)) + $0_1 | 0;
       if ($5_1 >>> 0 < $0_1 >>> 0) {
        $20($3_1 + 140 | 0, 0, $0_1, 12);
        $16_1 = HEAP32[$3_1 + 148 >> 2];
        $23_1 = HEAP32[$3_1 + 144 >> 2];
       }
       $7_1 = Math_imul($16_1, 12) + $23_1 | 0;
       $0_1 = $14_1;
       $5_1 = $19_1;
       while (1) {
        if (($0_1 | 0) == 1) {
         break block4
        }
        if ($0_1 >>> 0 <= 2) {
         break block5
        }
        HEAPF32[$7_1 >> 2] = HEAPF32[$5_1 >> 2];
        $31_1 = HEAP32[$5_1 + 8 >> 2];
        $22_1 = $7_1 + 4 | 0;
        HEAP32[$22_1 >> 2] = HEAP32[$5_1 + 4 >> 2];
        HEAP32[$22_1 + 4 >> 2] = $31_1;
        $7_1 = $7_1 + 12 | 0;
        $16_1 = $16_1 + 1 | 0;
        $5_1 = $5_1 + 12 | 0;
        $0_1 = $0_1 - 3 | 0;
        if ($0_1) {
         continue
        }
        break;
       };
       $0_1 = HEAP32[$3_1 + 140 >> 2];
      }
      $31_1 = $0_1;
      block10 : {
       block11 : {
        $0_1 = $13_1 - $14_1 | 0;
        block6 : {
         if (!$0_1) {
          HEAP32[$3_1 + 148 >> 2] = 0;
          HEAP32[$3_1 + 140 >> 2] = 0;
          HEAP32[$3_1 + 144 >> 2] = 4;
          $13_1 = 4;
          $14_1 = 0;
          break block6;
         }
         $7_1 = (($0_1 >>> 0) / 3 | 0) + ((($0_1 >>> 0) % 3 | 0) != 0) | 0;
         $5_1 = Math_imul($7_1, 12);
         block9 : {
          block8 : {
           block7 : {
            if ($7_1 >>> 0 > 178956970) {
             break block7
            }
            if (!$5_1) {
             break block8
            }
            $8_1 = 4;
            $13_1 = $55($5_1);
            if (!$13_1) {
             break block7
            }
            HEAP32[$3_1 + 148 >> 2] = 0;
            HEAP32[$3_1 + 144 >> 2] = $13_1;
            HEAP32[$3_1 + 140 >> 2] = $7_1;
            break block9;
           }
           $5($8_1);
           wasm2js_trap();
          }
          $7_1 = 0;
          HEAP32[$3_1 + 148 >> 2] = 0;
          HEAP32[$3_1 + 140 >> 2] = 0;
          HEAP32[$3_1 + 144 >> 2] = 4;
          $13_1 = 4;
         }
         $5_1 = ($0_1 >>> 0) / 3 | 0;
         $5_1 = ((Math_imul($5_1, 3) | 0) != ($0_1 | 0)) + $5_1 | 0;
         if ($5_1 >>> 0 > $7_1 >>> 0) {
          $20($3_1 + 140 | 0, 0, $5_1, 12);
          $24_1 = HEAP32[$3_1 + 148 >> 2];
          $13_1 = HEAP32[$3_1 + 144 >> 2];
         }
         $7_1 = $19_1 + ($14_1 << 2) | 0;
         $5_1 = Math_imul($24_1, 12) + $13_1 | 0;
         while (1) {
          if (($0_1 | 0) == 1) {
           break block10
          }
          if ($0_1 >>> 0 <= 2) {
           break block11
          }
          $6_1 = HEAPF32[$7_1 >> 2];
          if ($6_1 < Math_fround(4294967296.0) & $6_1 >= Math_fround(0.0)) {
           $14_1 = ~~$6_1 >>> 0
          } else {
           $14_1 = 0
          }
          HEAP32[$5_1 >> 2] = $14_1;
          $14_1 = $5_1 + 8 | 0;
          $6_1 = HEAPF32[$7_1 + 8 >> 2];
          if ($6_1 < Math_fround(4294967296.0) & $6_1 >= Math_fround(0.0)) {
           $8_1 = ~~$6_1 >>> 0
          } else {
           $8_1 = 0
          }
          HEAP32[$14_1 >> 2] = $8_1;
          $14_1 = $5_1 + 4 | 0;
          $6_1 = HEAPF32[$7_1 + 4 >> 2];
          if ($6_1 < Math_fround(4294967296.0) & $6_1 >= Math_fround(0.0)) {
           $8_1 = ~~$6_1 >>> 0
          } else {
           $8_1 = 0
          }
          HEAP32[$14_1 >> 2] = $8_1;
          $5_1 = $5_1 + 12 | 0;
          $24_1 = $24_1 + 1 | 0;
          $7_1 = $7_1 + 12 | 0;
          $0_1 = $0_1 - 3 | 0;
          if ($0_1) {
           continue
          }
          break;
         };
         $14_1 = HEAP32[$3_1 + 140 >> 2];
        }
        HEAP32[$3_1 >> 2] = 0;
        HEAP32[$3_1 + 4 >> 2] = 0;
        $8_1 = 0;
        HEAP32[$3_1 + 8 >> 2] = 0;
        $19_1 = Math_imul($16_1, 12);
        $5_1 = $23_1;
        while (1) {
         $37_1 = ($8_1 << 2) + $3_1 | 0;
         if ($16_1) {
          $6_1 = Math_fround(3402823466385288598117041.0e14);
          $4_1 = Math_fround(-3402823466385288598117041.0e14);
          $0_1 = $5_1;
          $7_1 = $19_1;
          while (1) {
           $9_1 = HEAPF32[$0_1 >> 2];
           $4_1 = $4_1 != $4_1 ? $9_1 : $4_1;
           $32_1 = $9_1 != $9_1;
           $11_1 = $32_1 ? $4_1 : $9_1;
           $4_1 = $4_1 > $11_1 ? $4_1 : $11_1;
           $6_1 = $6_1 != $6_1 ? $9_1 : $6_1;
           $9_1 = $32_1 ? $6_1 : $9_1;
           $6_1 = $6_1 < $9_1 ? $6_1 : $9_1;
           $0_1 = $0_1 + 12 | 0;
           $7_1 = $7_1 - 12 | 0;
           if ($7_1) {
            continue
           }
           break;
          };
          $43_1 = Math_fround($4_1 - $6_1);
         } else {
          $43_1 = Math_fround(-Infinity)
         }
         HEAPF32[$37_1 >> 2] = $43_1;
         $5_1 = $5_1 + 4 | 0;
         $0_1 = $8_1 + 1 | 0;
         $8_1 = $0_1;
         if (($0_1 | 0) != 3) {
          continue
         }
         break;
        };
        break block12;
       }
       $9(2, 2, 1051280);
       wasm2js_trap();
      }
      $9(1, 1, 1051264);
      wasm2js_trap();
     }
     $9(2, 2, 1051248);
     wasm2js_trap();
    }
    $9(1, 1, 1051232);
    wasm2js_trap();
   }
   $21(1058052, 19, 1051508);
   wasm2js_trap();
  }
  $6_1 = HEAPF32[$3_1 + 4 >> 2];
  $4_1 = HEAPF32[$3_1 >> 2];
  $4_1 = $4_1 != $4_1 ? $6_1 : $4_1;
  $9_1 = $6_1 != $6_1 ? $4_1 : $6_1;
  $6_1 = HEAPF32[$3_1 + 8 >> 2];
  $4_1 = $4_1 > $9_1 ? $4_1 : $9_1;
  $4_1 = $4_1 != $4_1 ? $6_1 : $4_1;
  $6_1 = $6_1 != $6_1 ? $4_1 : $6_1;
  $4_1 = Math_fround(($6_1 < $4_1 ? $4_1 : $6_1) / Math_fround($1_1 >>> 0));
  $0_1 = 0;
  while (1) {
   $1_1 = ($3_1 + 140 | 0) + $0_1 | 0;
   $6_1 = Math_fround(Math_ceil(Math_fround(HEAPF32[$0_1 + $3_1 >> 2] / $4_1)));
   if ($6_1 < Math_fround(4294967296.0) & $6_1 >= Math_fround(0.0)) {
    $5_1 = ~~$6_1 >>> 0
   } else {
    $5_1 = 0
   }
   HEAP32[$1_1 >> 2] = $5_1 + 4;
   $0_1 = $0_1 + 4 | 0;
   if (($0_1 | 0) != 12) {
    continue
   }
   break;
  };
  $34_1 = HEAP32[$3_1 + 148 >> 2];
  $27_1 = HEAP32[$3_1 + 144 >> 2];
  $28_1 = HEAP32[$3_1 + 140 >> 2];
  block15 : {
   block16 : {
    block13 : {
     if ($16_1) {
      if (!$24_1) {
       break block13
      }
      $7_1 = Math_imul($24_1, 12) + $13_1 | 0;
      $0_1 = $13_1;
      block14 : {
       while (1) {
        HEAP32[$3_1 + 116 >> 2] = $0_1;
        if (HEAPU32[$0_1 >> 2] >= $16_1 >>> 0) {
         break block14
        }
        if (HEAPU32[$0_1 + 4 >> 2] >= $16_1 >>> 0) {
         break block14
        }
        if (HEAPU32[$0_1 + 8 >> 2] >= $16_1 >>> 0) {
         break block14
        }
        $0_1 = $0_1 + 12 | 0;
        if (($7_1 | 0) != ($0_1 | 0)) {
         continue
        }
        break;
       };
       HEAP32[$3_1 + 164 >> 2] = -1;
       HEAP32[$3_1 + 160 >> 2] = $24_1;
       HEAP32[$3_1 + 156 >> 2] = $13_1;
       HEAP32[$3_1 + 152 >> 2] = $14_1;
       HEAP32[$3_1 + 148 >> 2] = $16_1;
       HEAP32[$3_1 + 144 >> 2] = $23_1;
       HEAP32[$3_1 + 140 >> 2] = $31_1;
       break block15;
      }
      HEAP32[$3_1 + 220 >> 2] = $16_1 - 1;
      HEAP32[$3_1 + 132 >> 2] = 1;
      HEAP32[$3_1 + 124 >> 2] = 3;
      HEAP32[$3_1 + 128 >> 2] = $3_1 + 220;
      HEAP32[$3_1 + 120 >> 2] = $3_1 + 116;
      $24($3_1 + 148 | 0, $3_1 + 120 | 0);
      HEAP32[$3_1 + 140 >> 2] = -1;
      HEAP32[$3_1 + 144 >> 2] = 3;
      break block16;
     }
     HEAP32[$3_1 + 140 >> 2] = -1;
     HEAP32[$3_1 + 144 >> 2] = 1;
     break block16;
    }
    HEAP32[$3_1 + 140 >> 2] = -1;
    HEAP32[$3_1 + 144 >> 2] = 1;
   }
   block17 : {
    if (!$14_1) {
     $7_1 = $3_1 + 120 | 0;
     $0_1 = 0;
     break block17;
    }
    HEAP32[$3_1 + 120 >> 2] = 4;
    $7_1 = $3_1 + 220 | 0;
    $0_1 = Math_imul($14_1, 12);
   }
   HEAP32[$7_1 >> 2] = $0_1;
   block18 : {
    if (!HEAP32[$3_1 + 120 >> 2]) {
     break block18
    }
    $0_1 = HEAP32[$3_1 + 220 >> 2];
    if (!$0_1) {
     break block18
    }
    $1($13_1, $0_1);
   }
   block19 : {
    if (!$31_1) {
     $7_1 = $3_1 + 120 | 0;
     $0_1 = 0;
     break block19;
    }
    HEAP32[$3_1 + 120 >> 2] = 4;
    $7_1 = $3_1 + 220 | 0;
    $0_1 = Math_imul($31_1, 12);
   }
   HEAP32[$7_1 >> 2] = $0_1;
   block20 : {
    if (!HEAP32[$3_1 + 120 >> 2]) {
     break block20
    }
    $7_1 = HEAP32[$3_1 + 220 >> 2];
    if (!$7_1) {
     break block20
    }
    $1($23_1, $7_1);
   }
   $31_1 = HEAP32[$3_1 + 140 >> 2];
  }
  block21 : {
   if (($31_1 | 0) != -1) {
    $5_1 = HEAP32[$3_1 + 160 >> 2];
    if (!$5_1) {
     $0_1 = 1;
     break block21;
    }
    $61_1 = HEAP32[$3_1 + 168 >> 2];
    $53_1 = HEAP32[$3_1 + 164 >> 2];
    $54_1 = HEAP32[$3_1 + 156 >> 2];
    $57_1 = HEAP32[$3_1 + 152 >> 2];
    $30_1 = HEAP32[$3_1 + 148 >> 2];
    $32_1 = HEAP32[$3_1 + 144 >> 2];
    $0_1 = 0;
    while (1) {
     HEAP32[($3_1 + 120 | 0) + $0_1 >> 2] = 2139095040;
     $0_1 = $0_1 + 4 | 0;
     if (($0_1 | 0) != 12) {
      continue
     }
     break;
    };
    $0_1 = 0;
    while (1) {
     HEAP32[($3_1 + 140 | 0) + $0_1 >> 2] = -8388608;
     $0_1 = $0_1 + 4 | 0;
     if (($0_1 | 0) != 12) {
      continue
     }
     break;
    };
    if ($30_1) {
     $1_1 = Math_imul($30_1, 12) + $32_1 | 0;
     $8_1 = $32_1;
     while (1) {
      $0_1 = 0;
      while (1) {
       $6_1 = HEAPF32[$0_1 + $8_1 >> 2];
       $7_1 = ($3_1 + 120 | 0) + $0_1 | 0;
       $9_1 = HEAPF32[$7_1 >> 2];
       $9_1 = $9_1 != $9_1 ? $6_1 : $9_1;
       $14_1 = $7_1;
       $7_1 = $6_1 != $6_1;
       $11_1 = $7_1 ? $9_1 : $6_1;
       HEAPF32[$14_1 >> 2] = $9_1 < $11_1 ? $9_1 : $11_1;
       $23_1 = ($3_1 + 140 | 0) + $0_1 | 0;
       $9_1 = HEAPF32[$23_1 >> 2];
       $9_1 = $9_1 != $9_1 ? $6_1 : $9_1;
       $6_1 = $7_1 ? $9_1 : $6_1;
       HEAPF32[$23_1 >> 2] = $6_1 < $9_1 ? $9_1 : $6_1;
       $0_1 = $0_1 + 4 | 0;
       if (($0_1 | 0) != 12) {
        continue
       }
       break;
      };
      $8_1 = $8_1 + 12 | 0;
      if (($1_1 | 0) != ($8_1 | 0)) {
       continue
      }
      break;
     };
    }
    $0_1 = 4;
    $1_1 = __wasm_i64_mul($28_1, 0, $27_1, 0);
    if (i64toi32_i32$HIGH_BITS) {
     $7_1 = 16777217;
     break block21;
    }
    $14_1 = __wasm_i64_mul($1_1, 0, $34_1, 0);
    $7_1 = i64toi32_i32$HIGH_BITS ? 16777217 : $14_1;
    if ($7_1 >>> 0 > 16777216) {
     break block21
    }
    $37_1 = $1_1;
    if (($14_1 | 0) >= 0) {
     $6_1 = Math_fround($4_1 + $4_1);
     $4_1 = HEAPF32[$3_1 + 124 >> 2];
     $15_1 = HEAPF32[$3_1 + 144 >> 2];
     $9_1 = HEAPF32[$3_1 + 120 >> 2];
     $18_1 = HEAPF32[$3_1 + 140 >> 2];
     $11_1 = HEAPF32[$3_1 + 128 >> 2];
     $17_1 = HEAPF32[$3_1 + 148 >> 2];
     $23_1 = 1;
     block22 : {
      if ($14_1) {
       $23_1 = $25($14_1);
       if (!$23_1) {
        break block22
       }
      }
      $44_1 = Math_fround($11_1 - $6_1);
      $45_1 = Math_fround($4_1 - $6_1);
      $46_1 = Math_fround($9_1 - $6_1);
      $62_1 = Math_imul($27_1, $28_1);
      $47_1 = $34_1 - (($34_1 | 0) != 0) | 0;
      $48_1 = $27_1 - (($27_1 | 0) != 0) | 0;
      $49_1 = $28_1 - (($28_1 | 0) != 0) | 0;
      $63_1 = Math_imul($5_1, 12) + $54_1 | 0;
      $10_1 = Math_fround($6_1 + $6_1);
      $6_1 = Math_fround($10_1 + Math_fround($17_1 - $11_1));
      $6_1 = $6_1 != $6_1 ? Math_fround(9.999999974752427e-07) : $6_1;
      $38_1 = Math_fround($34_1 >>> 0);
      $6_1 = Math_fround(($6_1 > Math_fround(9.999999974752427e-07) ? $6_1 : Math_fround(9.999999974752427e-07)) / $38_1);
      $4_1 = Math_fround($10_1 + Math_fround($15_1 - $4_1));
      $4_1 = $4_1 != $4_1 ? Math_fround(9.999999974752427e-07) : $4_1;
      $39_1 = Math_fround($27_1 >>> 0);
      $4_1 = Math_fround(($4_1 > Math_fround(9.999999974752427e-07) ? $4_1 : Math_fround(9.999999974752427e-07)) / $39_1);
      $9_1 = Math_fround($10_1 + Math_fround($18_1 - $9_1));
      $9_1 = $9_1 != $9_1 ? Math_fround(9.999999974752427e-07) : $9_1;
      $40_1 = Math_fround($28_1 >>> 0);
      $9_1 = Math_fround(($9_1 > Math_fround(9.999999974752427e-07) ? $9_1 : Math_fround(9.999999974752427e-07)) / $40_1);
      $9_1 = $9_1 != $9_1 ? $4_1 : $9_1;
      $4_1 = $4_1 != $4_1 ? $9_1 : $4_1;
      $4_1 = $4_1 < $9_1 ? $9_1 : $4_1;
      $4_1 = $4_1 != $4_1 ? $6_1 : $4_1;
      $6_1 = $6_1 != $6_1 ? $4_1 : $6_1;
      $6_1 = $6_1 < $4_1 ? $4_1 : $6_1;
      $41_1 = Math_fround($6_1 * Math_fround(.5));
      $64_1 = Math_fround(Math_fround($41_1 * $41_1) * Math_fround(3.0));
      $7_1 = $54_1;
      while (1) {
       block23 : {
        $0_1 = HEAP32[$7_1 >> 2];
        if ($0_1 >>> 0 < $30_1 >>> 0) {
         $1_1 = HEAP32[$7_1 + 4 >> 2];
         if ($1_1 >>> 0 < $30_1 >>> 0) {
          $5_1 = HEAP32[$7_1 + 8 >> 2];
          if ($5_1 >>> 0 < $30_1 >>> 0) {
           $22_1 = Math_imul($1_1, 12) + $32_1 | 0;
           $25_1 = HEAPF32[$22_1 + 8 >> 2];
           $24_1 = Math_imul($0_1, 12) + $32_1 | 0;
           $9_1 = HEAPF32[$24_1 + 8 >> 2];
           $11_1 = $9_1 != $9_1 ? $25_1 : $9_1;
           $10_1 = $25_1 != $25_1 ? $11_1 : $25_1;
           $5_1 = Math_imul($5_1, 12) + $32_1 | 0;
           $4_1 = HEAPF32[$5_1 + 8 >> 2];
           $15_1 = $10_1 < $11_1 ? $11_1 : $10_1;
           $15_1 = $15_1 != $15_1 ? $4_1 : $15_1;
           $0_1 = $4_1 != $4_1;
           $18_1 = $0_1 ? $15_1 : $4_1;
           $15_1 = Math_fround(Math_ceil(Math_fround(Math_fround(($15_1 > $18_1 ? $15_1 : $18_1) - $44_1) / $6_1)));
           $15_1 = $15_1 != $15_1 ? $38_1 : $15_1;
           $18_1 = $38_1 != $38_1 ? $15_1 : $38_1;
           $15_1 = $15_1 < $18_1 ? $15_1 : $18_1;
           if ($15_1 < Math_fround(4294967296.0) & $15_1 >= Math_fround(0.0)) {
            $16_1 = ~~$15_1 >>> 0
           } else {
            $16_1 = 0
           }
           $1_1 = $16_1;
           $11_1 = $10_1 > $11_1 ? $11_1 : $10_1;
           $11_1 = $11_1 != $11_1 ? $4_1 : $11_1;
           $10_1 = $0_1 ? $11_1 : $4_1;
           $11_1 = Math_fround(Math_floor(Math_fround(Math_fround(($10_1 > $11_1 ? $11_1 : $10_1) - $44_1) / $6_1)));
           $11_1 = $11_1 != $11_1 ? Math_fround(0.0) : $11_1;
           $11_1 = $11_1 > Math_fround(0.0) ? $11_1 : Math_fround(0.0);
           if ($11_1 < Math_fround(4294967296.0) & $11_1 >= Math_fround(0.0)) {
            $0_1 = ~~$11_1 >>> 0
           } else {
            $0_1 = 0
           }
           $8_1 = $0_1 >>> 0 < $47_1 >>> 0 ? $0_1 : $47_1;
           if ($1_1 >>> 0 < $8_1 >>> 0) {
            break block23
           }
           $26_1 = HEAPF32[$22_1 + 4 >> 2];
           $11_1 = HEAPF32[$24_1 + 4 >> 2];
           $10_1 = $11_1 != $11_1 ? $26_1 : $11_1;
           $18_1 = $26_1 != $26_1 ? $10_1 : $26_1;
           $15_1 = HEAPF32[$5_1 + 4 >> 2];
           $17_1 = $10_1 > $18_1 ? $10_1 : $18_1;
           $17_1 = $17_1 != $17_1 ? $15_1 : $17_1;
           $1_1 = $15_1 != $15_1;
           $12_1 = $1_1 ? $17_1 : $15_1;
           $17_1 = Math_fround(Math_ceil(Math_fround(Math_fround(($12_1 < $17_1 ? $17_1 : $12_1) - $45_1) / $6_1)));
           $17_1 = $17_1 != $17_1 ? $39_1 : $17_1;
           $12_1 = $39_1 != $39_1 ? $17_1 : $39_1;
           $10_1 = $10_1 < $18_1 ? $10_1 : $18_1;
           $10_1 = $10_1 != $10_1 ? $15_1 : $10_1;
           $18_1 = $1_1 ? $10_1 : $15_1;
           $17_1 = $12_1 > $17_1 ? $17_1 : $12_1;
           if ($17_1 < Math_fround(4294967296.0) & $17_1 >= Math_fround(0.0)) {
            $0_1 = ~~$17_1 >>> 0
           } else {
            $0_1 = 0
           }
           $10_1 = Math_fround(Math_floor(Math_fround(Math_fround(($10_1 < $18_1 ? $10_1 : $18_1) - $45_1) / $6_1)));
           $10_1 = $10_1 != $10_1 ? Math_fround(0.0) : $10_1;
           $10_1 = $10_1 > Math_fround(0.0) ? $10_1 : Math_fround(0.0);
           if ($10_1 < Math_fround(4294967296.0) & $10_1 >= Math_fround(0.0)) {
            $1_1 = ~~$10_1 >>> 0
           } else {
            $1_1 = 0
           }
           $13_1 = $1_1 >>> 0 < $48_1 >>> 0 ? $1_1 : $48_1;
           if ($0_1 >>> 0 < $13_1 >>> 0) {
            break block23
           }
           $17_1 = HEAPF32[$22_1 >> 2];
           $10_1 = HEAPF32[$24_1 >> 2];
           $12_1 = $10_1 != $10_1 ? $17_1 : $10_1;
           $20_1 = $17_1 != $17_1 ? $12_1 : $17_1;
           $18_1 = HEAPF32[$5_1 >> 2];
           $21_1 = $12_1 > $20_1 ? $12_1 : $20_1;
           $21_1 = $21_1 != $21_1 ? $18_1 : $21_1;
           $19_1 = $18_1 != $18_1;
           $33_1 = $19_1 ? $21_1 : $18_1;
           $21_1 = Math_fround(Math_ceil(Math_fround(Math_fround(($21_1 > $33_1 ? $21_1 : $33_1) - $46_1) / $6_1)));
           $21_1 = $21_1 != $21_1 ? $40_1 : $21_1;
           $33_1 = $40_1 != $40_1 ? $21_1 : $40_1;
           $21_1 = $21_1 < $33_1 ? $21_1 : $33_1;
           if ($21_1 < Math_fround(4294967296.0) & $21_1 >= Math_fround(0.0)) {
            $1_1 = ~~$21_1 >>> 0
           } else {
            $1_1 = 0
           }
           $12_1 = $12_1 < $20_1 ? $12_1 : $20_1;
           $12_1 = $12_1 != $12_1 ? $18_1 : $12_1;
           $20_1 = $19_1 ? $12_1 : $18_1;
           $12_1 = Math_fround(Math_floor(Math_fround(Math_fround(($12_1 < $20_1 ? $12_1 : $20_1) - $46_1) / $6_1)));
           $12_1 = $12_1 != $12_1 ? Math_fround(0.0) : $12_1;
           $12_1 = $12_1 > Math_fround(0.0) ? $12_1 : Math_fround(0.0);
           if ($12_1 < Math_fround(4294967296.0) & $12_1 >= Math_fround(0.0)) {
            $19_1 = ~~$12_1 >>> 0
           } else {
            $19_1 = 0
           }
           $19_1 = $19_1 >>> 0 < $49_1 >>> 0 ? $19_1 : $49_1;
           if ($1_1 >>> 0 < $19_1 >>> 0) {
            break block23
           }
           $17_1 = Math_fround($17_1 - $10_1);
           $26_1 = Math_fround($26_1 - $11_1);
           $25_1 = Math_fround($25_1 - $9_1);
           $58_1 = Math_fround(Math_fround(Math_fround($17_1 * $17_1) + Math_fround($26_1 * $26_1)) + Math_fround($25_1 * $25_1));
           $18_1 = Math_fround($18_1 - $10_1);
           $15_1 = Math_fround($15_1 - $11_1);
           $12_1 = Math_fround($4_1 - $9_1);
           $59_1 = Math_fround(Math_fround(Math_fround($18_1 * $18_1) + Math_fround($15_1 * $15_1)) + Math_fround($12_1 * $12_1));
           $21_1 = Math_fround(Math_fround(Math_fround($17_1 * $18_1) + Math_fround($26_1 * $15_1)) + Math_fround($25_1 * $12_1));
           $33_1 = Math_fround(Math_fround($58_1 * $59_1) - Math_fround($21_1 * $21_1));
           $50_1 = Math_fround(Math_fround($17_1 * $15_1) - Math_fround($26_1 * $18_1));
           $51_1 = Math_fround(Math_fround($26_1 * $12_1) - Math_fround($25_1 * $15_1));
           $52_1 = Math_fround(Math_fround($25_1 * $18_1) - Math_fround($17_1 * $12_1));
           $60_1 = Math_fround(Math_fround($50_1 * $50_1) + Math_fround(Math_fround($51_1 * $51_1) + Math_fround($52_1 * $52_1)));
           $0_1 = $0_1 >>> 0 < $48_1 >>> 0 ? $0_1 : $48_1;
           $65_1 = $0_1 >>> 0 < $13_1 >>> 0 ? $13_1 : $0_1;
           $0_1 = $1_1 >>> 0 < $49_1 >>> 0 ? $1_1 : $49_1;
           $1_1 = $0_1 - $19_1 | 0;
           $66_1 = ($0_1 >>> 0 >= $1_1 >>> 0 ? $1_1 : 0) + 1 | 0;
           $0_1 = $16_1 >>> 0 < $47_1 >>> 0 ? $16_1 : $47_1;
           $67_1 = $0_1 >>> 0 < $8_1 >>> 0 ? $8_1 : $0_1;
           $22_1 = Math_imul($13_1 + Math_imul($8_1, $27_1) | 0, $28_1) + $19_1 | 0;
           while (1) {
            $24_1 = $8_1;
            $8_1 = $8_1 + 1 | 0;
            $55_1 = Math_fround($41_1 + Math_fround($44_1 + Math_fround($6_1 * Math_fround($24_1 >>> 0))));
            $68_1 = Math_fround($50_1 * Math_fround($55_1 - $9_1));
            $5_1 = $22_1;
            $1_1 = $13_1;
            while (1) {
             $69_1 = $5_1 + $23_1 | 0;
             $35_1 = $1_1;
             $1_1 = $1_1 + 1 | 0;
             $56_1 = Math_fround($41_1 + Math_fround($45_1 + Math_fround($6_1 * Math_fround($35_1 >>> 0))));
             $43_1 = Math_fround($52_1 * Math_fround($56_1 - $11_1));
             $0_1 = 0;
             while (1) {
              block24 : {
               if (!($60_1 < Math_fround(1.000000045813705e-18))) {
                $36_1 = Math_fround($41_1 + Math_fround($46_1 + Math_fround($6_1 * Math_fround($0_1 + $19_1 >>> 0))));
                $20_1 = Math_fround(0.0);
                $4_1 = Math_fround(0.0);
                if (!($33_1 < Math_fround(1.000000045813705e-18))) {
                 $4_1 = Math_fround(Math_fround($68_1 + Math_fround($43_1 + Math_fround($51_1 * Math_fround($36_1 - $10_1)))) / $60_1);
                 $20_1 = Math_fround(Math_fround($55_1 - Math_fround($50_1 * $4_1)) - $9_1);
                 $29_1 = Math_fround(Math_fround($36_1 - Math_fround($51_1 * $4_1)) - $10_1);
                 $4_1 = Math_fround(Math_fround($56_1 - Math_fround($52_1 * $4_1)) - $11_1);
                 $42_1 = Math_fround(Math_fround($12_1 * $20_1) + Math_fround(Math_fround($18_1 * $29_1) + Math_fround($15_1 * $4_1)));
                 $20_1 = Math_fround(Math_fround($25_1 * $20_1) + Math_fround(Math_fround($17_1 * $29_1) + Math_fround($26_1 * $4_1)));
                 $4_1 = Math_fround(Math_fround(Math_fround($58_1 * $42_1) - Math_fround($21_1 * $20_1)) / $33_1);
                 $4_1 = $4_1 < Math_fround(0.0) ? Math_fround(0.0) : $4_1;
                 $4_1 = $4_1 > Math_fround(1.0) ? Math_fround(1.0) : $4_1;
                 $20_1 = Math_fround(Math_fround(Math_fround($59_1 * $20_1) - Math_fround($21_1 * $42_1)) / $33_1);
                 $20_1 = $20_1 < Math_fround(0.0) ? Math_fround(0.0) : $20_1;
                 $20_1 = $20_1 > Math_fround(1.0) ? Math_fround(1.0) : $20_1;
                }
                $42_1 = Math_fround(Math_fround(1.0) - $20_1);
                $29_1 = Math_fround($42_1 - $4_1);
                $29_1 = $29_1 < Math_fround(0.0) ? Math_fround(0.0) : $29_1;
                $4_1 = ($29_1 > Math_fround(1.0) ? Math_fround(1.0) : $29_1) <= Math_fround(0.0) ? $42_1 : $4_1;
                $29_1 = Math_fround($55_1 - Math_fround(Math_fround($9_1 + Math_fround($25_1 * $20_1)) + Math_fround($12_1 * $4_1)));
                $36_1 = Math_fround($36_1 - Math_fround(Math_fround($10_1 + Math_fround($17_1 * $20_1)) + Math_fround($18_1 * $4_1)));
                $4_1 = Math_fround($56_1 - Math_fround(Math_fround($11_1 + Math_fround($26_1 * $20_1)) + Math_fround($15_1 * $4_1)));
                if (!(Math_fround(Math_fround($29_1 * $29_1) + Math_fround(Math_fround($36_1 * $36_1) + Math_fround($4_1 * $4_1))) <= $64_1)) {
                 break block24
                }
               }
               $16_1 = $0_1 + $5_1 | 0;
               if ($14_1 >>> 0 > $16_1 >>> 0) {
                HEAP8[$0_1 + $69_1 | 0] = 1;
                break block24;
               }
               $9($16_1, $14_1, 1057716);
               wasm2js_trap();
              }
              $0_1 = $0_1 + 1 | 0;
              if (($66_1 | 0) != ($0_1 | 0)) {
               continue
              }
              break;
             };
             $5_1 = $5_1 + $28_1 | 0;
             if (($35_1 | 0) != ($65_1 | 0)) {
              continue
             }
             break;
            };
            $22_1 = $22_1 + $62_1 | 0;
            if (($24_1 | 0) != ($67_1 | 0)) {
             continue
            }
            break;
           };
           break block23;
          }
          $9($5_1, $30_1, 1057812);
          wasm2js_trap();
         }
         $9($1_1, $30_1, 1057796);
         wasm2js_trap();
        }
        $9($0_1, $30_1, 1057780);
        wasm2js_trap();
       }
       $7_1 = $7_1 + 12 | 0;
       if (($63_1 | 0) != ($7_1 | 0)) {
        continue
       }
       break;
      };
      block26 : {
       block28 : {
        block29 : {
         block30 : {
          block25 : {
           if (($2_1 | 0) != 1) {
            break block25
           }
           if (!$28_1) {
            break block25
           }
           if (!$27_1) {
            break block25
           }
           if (!$34_1) {
            break block25
           }
           $8_1 = Math_imul($34_1, $37_1);
           if (($8_1 | 0) < 0) {
            break block26
           }
           block27 : {
            if (!$8_1) {
             $1_1 = 1;
             break block27;
            }
            $1_1 = $25($8_1);
            if (!$1_1) {
             break block28
            }
           }
           HEAP32[$3_1 + 120 >> 2] = 0;
           HEAP32[$3_1 + 124 >> 2] = 4;
           HEAP32[$3_1 + 128 >> 2] = 0;
           HEAP32[$3_1 + 132 >> 2] = 0;
           if (!$14_1) {
            break block29
           }
           $22_1 = 0;
           block34 : {
            block31 : {
             if (!HEAPU8[$23_1 | 0]) {
              $26($3_1 + 120 | 0);
              $24_1 = HEAP32[$3_1 + 124 >> 2];
              $0_1 = HEAP32[$3_1 + 128 >> 2];
              $5_1 = HEAP32[$3_1 + 132 >> 2];
              $2_1 = $0_1 + $5_1 | 0;
              $22_1 = HEAP32[$3_1 + 120 >> 2];
              $2_1 = $24_1 + Math_imul($2_1 - ($2_1 >>> 0 >= $22_1 >>> 0 ? $22_1 : 0) | 0, 12) | 0;
              HEAP32[$2_1 + 8 >> 2] = 0;
              HEAP32[$2_1 >> 2] = 0;
              HEAP32[$2_1 + 4 >> 2] = 0;
              if (!$8_1) {
               break block30
              }
              HEAP8[$1_1 | 0] = 1;
              $13_1 = $5_1 + 1 | 0;
              if (!$13_1) {
               break block31
              }
              while (1) {
               $13_1 = $13_1 - 1 | 0;
               HEAP32[$3_1 + 132 >> 2] = $13_1;
               $2_1 = $0_1 + 1 | 0;
               $2_1 = $2_1 - ($2_1 >>> 0 >= $22_1 >>> 0 ? $22_1 : 0) | 0;
               HEAP32[$3_1 + 128 >> 2] = $2_1;
               $0_1 = Math_imul($0_1, 12) + $24_1 | 0;
               $37_1 = HEAP32[$0_1 >> 2];
               $19_1 = HEAP32[$0_1 + 4 >> 2];
               $30_1 = HEAP32[$0_1 + 8 >> 2];
               HEAP32[$3_1 + 212 >> 2] = 0;
               HEAP32[$3_1 + 216 >> 2] = -1;
               HEAP32[$3_1 + 204 >> 2] = 1;
               HEAP32[$3_1 + 208 >> 2] = 0;
               HEAP32[$3_1 + 196 >> 2] = 0;
               HEAP32[$3_1 + 200 >> 2] = 0;
               HEAP32[$3_1 + 188 >> 2] = -1;
               HEAP32[$3_1 + 192 >> 2] = 0;
               HEAP32[$3_1 + 180 >> 2] = 0;
               HEAP32[$3_1 + 184 >> 2] = 0;
               HEAP32[$3_1 + 172 >> 2] = 0;
               HEAP32[$3_1 + 176 >> 2] = 1;
               HEAP32[$3_1 + 164 >> 2] = 0;
               HEAP32[$3_1 + 168 >> 2] = 0;
               HEAP32[$3_1 + 156 >> 2] = 0;
               HEAP32[$3_1 + 160 >> 2] = -1;
               HEAP32[$3_1 + 148 >> 2] = 1;
               HEAP32[$3_1 + 152 >> 2] = 0;
               $0_1 = 0;
               while (1) {
                block32 : {
                 $5_1 = ($3_1 + 140 | 0) + $0_1 | 0;
                 $35_1 = $37_1 + HEAP32[$5_1 + 8 >> 2] | 0;
                 if (($35_1 | 0) < 0) {
                  break block32
                 }
                 if ($28_1 >>> 0 <= $35_1 >>> 0) {
                  break block32
                 }
                 $16_1 = HEAP32[$5_1 + 12 >> 2] + $19_1 | 0;
                 if (($16_1 | 0) < 0) {
                  break block32
                 }
                 if ($16_1 >>> 0 >= $27_1 >>> 0) {
                  break block32
                 }
                 $5_1 = $30_1 + HEAP32[$5_1 + 16 >> 2] | 0;
                 if (($5_1 | 0) < 0) {
                  break block32
                 }
                 if ($5_1 >>> 0 >= $34_1 >>> 0) {
                  break block32
                 }
                 block33 : {
                  $7_1 = $35_1 + Math_imul(Math_imul($5_1, $27_1) + $16_1 | 0, $28_1) | 0;
                  if ($7_1 >>> 0 < $14_1 >>> 0) {
                   if (HEAPU8[$7_1 + $23_1 | 0]) {
                    break block32
                   }
                   if ($7_1 >>> 0 >= $8_1 >>> 0) {
                    break block33
                   }
                   $7_1 = $1_1 + $7_1 | 0;
                   if (HEAPU8[$7_1 | 0]) {
                    break block32
                   }
                   HEAP8[$7_1 | 0] = 1;
                   if (($13_1 | 0) == ($22_1 | 0)) {
                    $26($3_1 + 120 | 0);
                    $24_1 = HEAP32[$3_1 + 124 >> 2];
                    $22_1 = HEAP32[$3_1 + 120 >> 2];
                    $13_1 = HEAP32[$3_1 + 132 >> 2];
                    $2_1 = HEAP32[$3_1 + 128 >> 2];
                   }
                   $7_1 = $13_1 + 1 | 0;
                   HEAP32[$3_1 + 132 >> 2] = $7_1;
                   $13_1 = $2_1 + $13_1 | 0;
                   $13_1 = Math_imul($13_1 - ($13_1 >>> 0 >= $22_1 >>> 0 ? $22_1 : 0) | 0, 12) + $24_1 | 0;
                   HEAP32[$13_1 + 8 >> 2] = $5_1;
                   HEAP32[$13_1 + 4 >> 2] = $16_1;
                   HEAP32[$13_1 >> 2] = $35_1;
                   $13_1 = $7_1;
                   break block32;
                  }
                  $9($7_1, $14_1, 1057748);
                  wasm2js_trap();
                 }
                 $9($7_1, $8_1, 1057764);
                 wasm2js_trap();
                }
                $0_1 = $0_1 + 12 | 0;
                if (($0_1 | 0) != 72) {
                 continue
                }
                break;
               };
               $0_1 = $2_1;
               if ($13_1) {
                continue
               }
               break;
              };
             }
             if (!$8_1) {
              break block34
             }
            }
            $5_1 = $14_1;
            $0_1 = $1_1;
            $7_1 = $23_1;
            while (1) {
             HEAP8[$7_1 | 0] = HEAPU8[$0_1 | 0] ^ 1;
             $0_1 = $0_1 + 1 | 0;
             $7_1 = $7_1 + 1 | 0;
             $5_1 = $5_1 - 1 | 0;
             if ($5_1) {
              continue
             }
             break;
            };
           }
           block35 : {
            if (!$22_1) {
             $7_1 = $3_1 + 140 | 0;
             $0_1 = 0;
             break block35;
            }
            $5_1 = HEAP32[$3_1 + 124 >> 2];
            HEAP32[$3_1 + 140 >> 2] = 4;
            $7_1 = $3_1 + 220 | 0;
            $0_1 = Math_imul($22_1, 12);
           }
           HEAP32[$7_1 >> 2] = $0_1;
           block36 : {
            if (!HEAP32[$3_1 + 140 >> 2]) {
             break block36
            }
            $0_1 = HEAP32[$3_1 + 220 >> 2];
            if (!$0_1) {
             break block36
            }
            $1($5_1, $0_1);
           }
           block37 : {
            if (!$8_1) {
             $8_1 = 0;
             $0_1 = $3_1 + 140 | 0;
             break block37;
            }
            HEAP32[$3_1 + 140 >> 2] = 1;
            $0_1 = $3_1 + 120 | 0;
           }
           HEAP32[$0_1 >> 2] = $8_1;
           if (!HEAP32[$3_1 + 140 >> 2]) {
            break block25
           }
           $0_1 = HEAP32[$3_1 + 120 >> 2];
           if (!$0_1) {
            break block25
           }
           $1($1_1, $0_1);
          }
          HEAP8[$3_1 + 112 | 0] = 0;
          HEAP32[$3_1 + 104 >> 2] = 730643660;
          HEAP32[$3_1 + 108 >> 2] = 1050253722;
          HEAP32[$3_1 + 100 >> 2] = 50;
          HEAP32[$3_1 + 92 >> 2] = 1036831949;
          HEAP32[$3_1 + 96 >> 2] = 1017370378;
          HEAP32[$3_1 + 84 >> 2] = 0;
          HEAP32[$3_1 + 88 >> 2] = 1056964608;
          HEAP32[$3_1 + 76 >> 2] = 0;
          HEAP32[$3_1 + 80 >> 2] = -1055066685;
          HEAP32[$3_1 + 68 >> 2] = 1067030938;
          HEAP32[$3_1 + 72 >> 2] = 897988541;
          HEAP32[$3_1 + 64 >> 2] = 1;
          HEAP32[$3_1 + 48 >> 2] = 0;
          HEAP32[$3_1 + 52 >> 2] = 1015580809;
          HEAP32[$3_1 + 40 >> 2] = 0;
          HEAP32[$3_1 + 44 >> 2] = 4;
          HEAP32[$3_1 + 32 >> 2] = 4;
          HEAP32[$3_1 + 36 >> 2] = 0;
          HEAP32[$3_1 + 24 >> 2] = 0;
          HEAP32[$3_1 + 28 >> 2] = 0;
          HEAP32[$3_1 + 16 >> 2] = 0;
          HEAP32[$3_1 + 20 >> 2] = 4;
          HEAP32[$3_1 + 56 >> 2] = 2;
          HEAP32[$3_1 + 60 >> 2] = 3;
          $27($3_1 + 28 | 0);
          $1_1 = HEAP32[$3_1 + 32 >> 2];
          HEAP32[$1_1 + 16 >> 2] = 0;
          HEAP32[$1_1 + 20 >> 2] = 0;
          HEAP32[$1_1 + 8 >> 2] = 1028443341;
          HEAP32[$1_1 + 12 >> 2] = 1091567616;
          HEAP32[$1_1 >> 2] = 1;
          HEAP32[$1_1 + 4 >> 2] = 1091567616;
          HEAP32[$1_1 + 24 >> 2] = 0;
          HEAP32[$1_1 + 28 >> 2] = 0;
          HEAP32[$1_1 + 32 >> 2] = 0;
          HEAP32[$1_1 + 36 >> 2] = 0;
          HEAP32[$1_1 + 40 >> 2] = 0;
          $2_1 = HEAP32[264541];
          $0_1 = HEAP32[264540];
          HEAP32[$1_1 + 44 >> 2] = $0_1;
          HEAP32[$1_1 + 48 >> 2] = $2_1;
          $8_1 = HEAP32[264543];
          $5_1 = HEAP32[264542];
          HEAP32[$1_1 + 52 >> 2] = $5_1;
          HEAP32[$1_1 + 56 >> 2] = $8_1;
          $145($1_1 + 60 | 0, 0, 64);
          HEAP8[$1_1 + 140 | 0] = 0;
          HEAP32[$1_1 + 132 >> 2] = $5_1;
          HEAP32[$1_1 + 136 >> 2] = $8_1;
          HEAP32[$1_1 + 124 >> 2] = $0_1;
          HEAP32[$1_1 + 128 >> 2] = $2_1;
          HEAP32[$3_1 + 36 >> 2] = 1;
          $7_1 = 0;
          if ($14_1) {
           $0_1 = $23_1;
           $5_1 = $14_1;
           while (1) {
            $7_1 = HEAPU8[$0_1 | 0] + $7_1 | 0;
            $0_1 = $0_1 + 1 | 0;
            $5_1 = $5_1 - 1 | 0;
            if ($5_1) {
             continue
            }
            break;
           };
          }
          $0_1 = HEAP32[264888];
          block38 : {
           if (($0_1 | 0) == -1) {
            break block38
           }
           $5_1 = 0;
           if ($0_1) {
            $16_1 = HEAP32[264889];
            HEAP32[$3_1 + 140 >> 2] = 1;
            $5_1 = $0_1;
            $8_1 = $3_1 + 120 | 0;
           } else {
            $8_1 = $3_1 + 140 | 0
           }
           HEAP32[$8_1 >> 2] = $5_1;
           block39 : {
            if (!HEAP32[$3_1 + 140 >> 2]) {
             break block39
            }
            $0_1 = HEAP32[$3_1 + 120 >> 2];
            if (!$0_1) {
             break block39
            }
            $1($16_1, $0_1);
           }
           $0_1 = 0;
           if (HEAP32[264942]) {
            $0(1059768)
           }
           $1_1 = HEAP32[264898];
           if ($1_1) {
            $8_1 = HEAP32[264899];
            HEAP32[$3_1 + 140 >> 2] = 4;
            $0_1 = Math_imul($1_1, 36);
            $1_1 = $3_1 + 120 | 0;
           } else {
            $1_1 = $3_1 + 140 | 0
           }
           HEAP32[$1_1 >> 2] = $0_1;
           block40 : {
            if (!HEAP32[$3_1 + 140 >> 2]) {
             break block40
            }
            $0_1 = HEAP32[$3_1 + 120 >> 2];
            if (!$0_1) {
             break block40
            }
            $1($8_1, $0_1);
           }
           $0_1 = 0;
           $1_1 = HEAP32[264901];
           if ($1_1) {
            $8_1 = HEAP32[264902];
            HEAP32[$3_1 + 140 >> 2] = 4;
            $0_1 = Math_imul($1_1, 144);
            $1_1 = $3_1 + 120 | 0;
           } else {
            $1_1 = $3_1 + 140 | 0
           }
           HEAP32[$1_1 >> 2] = $0_1;
           block41 : {
            if (!HEAP32[$3_1 + 140 >> 2]) {
             break block41
            }
            $0_1 = HEAP32[$3_1 + 120 >> 2];
            if (!$0_1) {
             break block41
            }
            $1($8_1, $0_1);
           }
           $24_1 = 0;
           $0_1 = HEAP32[264905];
           $5_1 = HEAP32[264906];
           if ($5_1) {
            while (1) {
             $1_1 = HEAP32[$0_1 >> 2];
             block42 : {
              if (!$1_1) {
               $16_1 = $3_1 + 140 | 0;
               $1_1 = 0;
               break block42;
              }
              $19_1 = HEAP32[$0_1 + 4 >> 2];
              HEAP32[$3_1 + 140 >> 2] = 4;
              $16_1 = $3_1 + 120 | 0;
              $1_1 = $1_1 << 4;
             }
             HEAP32[$16_1 >> 2] = $1_1;
             block43 : {
              if (!HEAP32[$3_1 + 140 >> 2]) {
               break block43
              }
              $1_1 = HEAP32[$3_1 + 120 >> 2];
              if (!$1_1) {
               break block43
              }
              $1($19_1, $1_1);
             }
             $1_1 = HEAP32[$0_1 + 12 >> 2];
             block44 : {
              if (!$1_1) {
               $16_1 = $3_1 + 140 | 0;
               $1_1 = 0;
               break block44;
              }
              $19_1 = HEAP32[$0_1 + 16 >> 2];
              HEAP32[$3_1 + 140 >> 2] = 4;
              $16_1 = $3_1 + 120 | 0;
              $1_1 = Math_imul($1_1, 36);
             }
             HEAP32[$16_1 >> 2] = $1_1;
             block45 : {
              if (!HEAP32[$3_1 + 140 >> 2]) {
               break block45
              }
              $1_1 = HEAP32[$3_1 + 120 >> 2];
              if (!$1_1) {
               break block45
              }
              $1($19_1, $1_1);
             }
             $1_1 = HEAP32[$0_1 + 24 >> 2];
             block46 : {
              if (!$1_1) {
               $16_1 = $3_1 + 140 | 0;
               $1_1 = 0;
               break block46;
              }
              $19_1 = HEAP32[$0_1 + 28 >> 2];
              HEAP32[$3_1 + 140 >> 2] = 4;
              $16_1 = $3_1 + 120 | 0;
              $1_1 = $1_1 << 2;
             }
             HEAP32[$16_1 >> 2] = $1_1;
             block47 : {
              if (!HEAP32[$3_1 + 140 >> 2]) {
               break block47
              }
              $1_1 = HEAP32[$3_1 + 120 >> 2];
              if (!$1_1) {
               break block47
              }
              $1($19_1, $1_1);
             }
             $0_1 = $0_1 + 56 | 0;
             $5_1 = $5_1 - 1 | 0;
             if ($5_1) {
              continue
             }
             break;
            };
            $0_1 = HEAP32[264905];
           }
           $1_1 = HEAP32[264904];
           if ($1_1) {
            HEAP32[$3_1 + 140 >> 2] = 4;
            $24_1 = Math_imul($1_1, 56);
            $1_1 = $3_1 + 120 | 0;
           } else {
            $1_1 = $3_1 + 140 | 0
           }
           HEAP32[$1_1 >> 2] = $24_1;
           block48 : {
            if (!HEAP32[$3_1 + 140 >> 2]) {
             break block48
            }
            $1_1 = HEAP32[$3_1 + 120 >> 2];
            if (!$1_1) {
             break block48
            }
            $1($0_1, $1_1);
           }
           $19_1 = 0;
           $0_1 = HEAP32[264924];
           $8_1 = HEAP32[264925];
           if ($8_1) {
            while (1) {
             $1_1 = HEAP32[$0_1 + 4 >> 2];
             $2_1 = HEAP32[$1_1 >> 2];
             if ($2_1) {
              FUNCTION_TABLE[$2_1 | 0](HEAP32[$0_1 >> 2])
             }
             $1_1 = HEAP32[$1_1 + 4 >> 2];
             if ($1_1) {
              $1(HEAP32[$0_1 >> 2], $1_1)
             }
             $0_1 = $0_1 + 8 | 0;
             $8_1 = $8_1 - 1 | 0;
             if ($8_1) {
              continue
             }
             break;
            };
            $0_1 = HEAP32[264924];
           }
           $1_1 = HEAP32[264923];
           if ($1_1) {
            HEAP32[$3_1 + 140 >> 2] = 4;
            $19_1 = $1_1 << 3;
            $1_1 = $3_1 + 120 | 0;
           } else {
            $1_1 = $3_1 + 140 | 0
           }
           HEAP32[$1_1 >> 2] = $19_1;
           block49 : {
            if (!HEAP32[$3_1 + 140 >> 2]) {
             break block49
            }
            $8_1 = HEAP32[$3_1 + 120 >> 2];
            if (!$8_1) {
             break block49
            }
            $1($0_1, $8_1);
           }
           $0_1 = 0;
           $1_1 = HEAP32[264926];
           if ($1_1) {
            $8_1 = HEAP32[264927];
            HEAP32[$3_1 + 140 >> 2] = 4;
            $0_1 = Math_imul($1_1, 48);
            $1_1 = $3_1 + 120 | 0;
           } else {
            $1_1 = $3_1 + 140 | 0
           }
           HEAP32[$1_1 >> 2] = $0_1;
           block50 : {
            if (!HEAP32[$3_1 + 140 >> 2]) {
             break block50
            }
            $0_1 = HEAP32[$3_1 + 120 >> 2];
            if (!$0_1) {
             break block50
            }
            $1($8_1, $0_1);
           }
           $0_1 = 0;
           $1_1 = HEAP32[264929];
           if ($1_1) {
            $8_1 = HEAP32[264930];
            HEAP32[$3_1 + 140 >> 2] = 4;
            $0_1 = Math_imul($1_1, 84);
            $1_1 = $3_1 + 120 | 0;
           } else {
            $1_1 = $3_1 + 140 | 0
           }
           HEAP32[$1_1 >> 2] = $0_1;
           block51 : {
            if (!HEAP32[$3_1 + 140 >> 2]) {
             break block51
            }
            $0_1 = HEAP32[$3_1 + 120 >> 2];
            if (!$0_1) {
             break block51
            }
            $1($8_1, $0_1);
           }
           $0_1 = HEAP32[264932];
           block52 : {
            if (!$0_1) {
             break block52
            }
            $1_1 = HEAP32[264933];
            $2_1 = HEAP32[$1_1 >> 2];
            if ($2_1) {
             FUNCTION_TABLE[$2_1 | 0]($0_1)
            }
            $8_1 = HEAP32[$1_1 + 4 >> 2];
            if (!$8_1) {
             break block52
            }
            $1($0_1, $8_1);
           }
           $0_1 = HEAP32[264934];
           block53 : {
            if (!$0_1) {
             break block53
            }
            $1_1 = HEAP32[264935];
            $2_1 = HEAP32[$1_1 >> 2];
            if ($2_1) {
             FUNCTION_TABLE[$2_1 | 0]($0_1)
            }
            $8_1 = HEAP32[$1_1 + 4 >> 2];
            if (!$8_1) {
             break block53
            }
            $1($0_1, $8_1);
           }
           $0_1 = 0;
           $1_1 = HEAP32[264936];
           if ($1_1) {
            $8_1 = HEAP32[264937];
            HEAP32[$3_1 + 140 >> 2] = 4;
            $0_1 = $1_1 << 2;
            $1_1 = $3_1 + 120 | 0;
           } else {
            $1_1 = $3_1 + 140 | 0
           }
           HEAP32[$1_1 >> 2] = $0_1;
           block54 : {
            if (!HEAP32[$3_1 + 140 >> 2]) {
             break block54
            }
            $0_1 = HEAP32[$3_1 + 120 >> 2];
            if (!$0_1) {
             break block54
            }
            $1($8_1, $0_1);
           }
           $0_1 = 0;
           $1_1 = HEAP32[264939];
           if ($1_1) {
            $8_1 = HEAP32[264940];
            HEAP32[$3_1 + 140 >> 2] = 4;
            $0_1 = $1_1 << 2;
            $1_1 = $3_1 + 120 | 0;
           } else {
            $1_1 = $3_1 + 140 | 0
           }
           HEAP32[$1_1 >> 2] = $0_1;
           if (!HEAP32[$3_1 + 140 >> 2]) {
            break block38
           }
           $0_1 = HEAP32[$3_1 + 120 >> 2];
           if (!$0_1) {
            break block38
           }
           $1($8_1, $0_1);
          }
          $0_1 = 0;
          HEAPF32[264897] = $6_1;
          HEAPF32[264896] = $44_1;
          HEAPF32[264895] = $45_1;
          HEAPF32[264894] = $46_1;
          HEAP32[264893] = $34_1;
          HEAP32[264892] = $27_1;
          HEAP32[264891] = $28_1;
          HEAP32[264890] = $14_1;
          HEAP32[264889] = $23_1;
          HEAP32[264888] = $14_1;
          $144(1059592, $3_1 + 16 | 0, 100);
          HEAP32[264940] = 4;
          HEAP32[264941] = 0;
          HEAP32[264938] = 0;
          HEAP32[264939] = 0;
          HEAP32[264936] = 0;
          HEAP32[264937] = 4;
          HEAP32[264931] = 0;
          HEAP32[264932] = 0;
          HEAP32[264929] = 0;
          HEAP32[264930] = 4;
          HEAP32[264927] = 4;
          HEAP32[264928] = 0;
          HEAP32[264925] = 0;
          HEAP32[264926] = 0;
          HEAP32[264923] = 0;
          HEAP32[264924] = 4;
          HEAP32[264942] = 0;
          HEAP32[264934] = 0;
          $8();
          if ($31_1) {
           HEAP32[$3_1 + 140 >> 2] = 4;
           $0_1 = Math_imul($31_1, 12);
           $1_1 = $3_1 + 120 | 0;
          } else {
           $1_1 = $3_1 + 140 | 0
          }
          HEAP32[$1_1 >> 2] = $0_1;
          block55 : {
           if (!HEAP32[$3_1 + 140 >> 2]) {
            break block55
           }
           $0_1 = HEAP32[$3_1 + 120 >> 2];
           if (!$0_1) {
            break block55
           }
           $1($32_1, $0_1);
          }
          block56 : {
           if (!$57_1) {
            $5_1 = $3_1 + 140 | 0;
            $0_1 = 0;
            break block56;
           }
           HEAP32[$3_1 + 140 >> 2] = 4;
           $5_1 = $3_1 + 120 | 0;
           $0_1 = Math_imul($57_1, 12);
          }
          HEAP32[$5_1 >> 2] = $0_1;
          block57 : {
           if (!HEAP32[$3_1 + 140 >> 2]) {
            break block57
           }
           $0_1 = HEAP32[$3_1 + 120 >> 2];
           if (!$0_1) {
            break block57
           }
           $1($54_1, $0_1);
          }
          block58 : {
           if (($53_1 | 0) == -1) {
            break block58
           }
           block59 : {
            if (!$53_1) {
             $5_1 = $3_1 + 140 | 0;
             $0_1 = 0;
             break block59;
            }
            HEAP32[$3_1 + 140 >> 2] = 4;
            $5_1 = $3_1 + 120 | 0;
            $0_1 = Math_imul($53_1, 12);
           }
           HEAP32[$5_1 >> 2] = $0_1;
           if (!HEAP32[$3_1 + 140 >> 2]) {
            break block58
           }
           $0_1 = HEAP32[$3_1 + 120 >> 2];
           if (!$0_1) {
            break block58
           }
           $1($61_1, $0_1);
          }
          global$0 = $3_1 + 224 | 0;
          return $7_1 | 0;
         }
         $9(0, 0, 1057732);
         wasm2js_trap();
        }
        $9(0, 0, 1057700);
        wasm2js_trap();
       }
       $5(1);
       wasm2js_trap();
      }
      $5(0);
      wasm2js_trap();
     }
     $5(1);
     wasm2js_trap();
    }
    $5(0);
    wasm2js_trap();
   }
   $0_1 = HEAP32[$3_1 + 156 >> 2];
   HEAP32[$3_1 + 128 >> 2] = HEAP32[$3_1 + 152 >> 2];
   HEAP32[$3_1 + 132 >> 2] = $0_1;
   $0_1 = HEAP32[$3_1 + 148 >> 2];
   HEAP32[$3_1 + 120 >> 2] = HEAP32[$3_1 + 144 >> 2];
   HEAP32[$3_1 + 124 >> 2] = $0_1;
   $28(1051312, 43, $3_1 + 120 | 0, 1051296, 1051524);
   wasm2js_trap();
  }
  HEAP32[$3_1 + 152 >> 2] = $27_1;
  HEAP32[$3_1 + 148 >> 2] = 16777216;
  HEAP32[$3_1 + 144 >> 2] = $7_1;
  HEAP32[$3_1 + 140 >> 2] = $0_1;
  $28(1051312, 43, $3_1 + 140 | 0, 1051296, 1051540);
  wasm2js_trap();
 }
 
 function $20($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $4($4_1 + 8 | 0, $0_1, $1_1, $2_1, $3_1);
  $0_1 = HEAP32[$4_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $5($0_1);
   wasm2js_trap();
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $21($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 16 >> 2] = $1_1;
  HEAP32[$3_1 + 12 >> 2] = $0_1;
  HEAP16[$3_1 + 28 >> 1] = 1;
  HEAP32[$3_1 + 24 >> 2] = $2_1;
  HEAP32[$3_1 + 20 >> 2] = $3_1 + 12;
  $67($3_1 + 20 | 0);
  wasm2js_trap();
 }
 
 function $22($0_1, $1_1) {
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
    $7_1 = HEAPU8[$7_1 + 1054481 | 0] | HEAPU8[$7_1 + 1054482 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1054481 | 0] | HEAPU8[$4_1 + 1054482 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1054481 | 0] | HEAPU8[$2_1 + 1054482 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1054482 | 0];
  }
  $0_1 = $70($1_1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $23($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $3_1 = HEAP32[$0_1 >> 2];
  $81($2_1 + 4 | 0, $1_1);
  $0_1 = 0;
  while (1) {
   HEAP32[$2_1 + 12 >> 2] = $0_1 + $3_1;
   $1_1 = $79($2_1 + 4 | 0, $2_1 + 12 | 0);
   $0_1 = $0_1 + 4 | 0;
   if (($0_1 | 0) != 12) {
    continue
   }
   break;
  };
  $0_1 = $80($1_1);
  global$0 = $2_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $24($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  block1 : {
   if (!($1_1 & 1)) {
    $2_1 = 21;
    $3_1 = 1051174;
    while (1) {
     $3_1 = $3_1 + 1 | 0;
     block : {
      if ($2_1 << 24 >> 24 < 0) {
       if (($2_1 & 255) == 128) {
        $2_1 = HEAPU8[$3_1 | 0] | HEAPU8[$3_1 + 1 | 0] << 8;
        $5_1 = $2_1 + $5_1 | 0;
        $3_1 = ($2_1 + $3_1 | 0) + 2 | 0;
        break block;
       }
       $6_1 = __wasm_rotr_i32($2_1 & 3);
       $3_1 = (($3_1 + (($6_1 << 5 & 1073741824 | $6_1 << 7) >>> 29 | 0) | 0) + ($2_1 >>> 1 & 2) | 0) + ($2_1 >>> 2 & 2) | 0;
       $7_1 = !$5_1 | $7_1;
       break block;
      }
      $2_1 = $2_1 & 255;
      $3_1 = $2_1 + $3_1 | 0;
      $5_1 = $2_1 + $5_1 | 0;
     }
     $2_1 = HEAPU8[$3_1 | 0];
     if ($2_1) {
      continue
     }
     break;
    };
    $2_1 = 0;
    if ($5_1 >>> 0 < 16 & $7_1) {
     break block1
    }
    $2_1 = $5_1 << 1;
    if (($2_1 | 0) >= 0) {
     break block1
    }
    $52();
    wasm2js_trap();
   }
   $2_1 = $1_1 >>> 1 | 0;
  }
  block4 : {
   block3 : {
    block2 : {
     if (!$2_1) {
      $3_1 = 1;
      $2_1 = 0;
      break block2;
     }
     $3_1 = $55($2_1);
     if (!$3_1) {
      break block3
     }
    }
    HEAP32[$4_1 + 8 >> 2] = 0;
    HEAP32[$4_1 + 4 >> 2] = $3_1;
    HEAP32[$4_1 >> 2] = $2_1;
    if (!$56($4_1, 1051624, 1051174, $1_1)) {
     break block4
    }
    $28(1051664, 86, $4_1 + 15 | 0, 1051648, 1051752);
    wasm2js_trap();
   }
   $5(1);
   wasm2js_trap();
  }
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$4_1 + 8 >> 2];
  $1_1 = HEAP32[$4_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$4_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $4_1 + 16 | 0;
 }
 
 function $25($0_1) {
  var $1_1 = 0;
  $1_1 = $55($0_1);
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
   $145($1_1, 0, $0_1);
  }
  return $1_1;
 }
 
 function $26($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = HEAP32[$0_1 >> 2];
  $42($0_1);
  $5_1 = HEAP32[$0_1 + 8 >> 2];
  $1_1 = HEAP32[$0_1 + 12 >> 2];
  block : {
   if ($5_1 >>> 0 <= $2_1 - $1_1 >>> 0) {
    break block
   }
   $4_1 = $1_1;
   $1_1 = $2_1 - $5_1 | 0;
   $3_1 = $4_1 - $1_1 | 0;
   $4_1 = HEAP32[$0_1 >> 2];
   if (!($3_1 >>> 0 <= $4_1 - $2_1 >>> 0 & $1_1 >>> 0 > $3_1 >>> 0)) {
    $2_1 = $4_1 - $1_1 | 0;
    $1_1 = Math_imul($1_1, 12);
    if ($1_1) {
     $3_1 = HEAP32[$0_1 + 4 >> 2];
     $144($3_1 + Math_imul($2_1, 12) | 0, $3_1 + Math_imul($5_1, 12) | 0, $1_1);
    }
    HEAP32[$0_1 + 8 >> 2] = $2_1;
    return;
   }
   $1_1 = Math_imul($3_1, 12);
   if (!$1_1) {
    break block
   }
   $0_1 = HEAP32[$0_1 + 4 >> 2];
   $144($0_1 + Math_imul($2_1, 12) | 0, $0_1, $1_1);
  }
 }
 
 function $27($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $4($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 144);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $5($0_1);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $28($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 + 4 >> 2] = $1_1;
  HEAP32[$5_1 >> 2] = $0_1;
  HEAP32[$5_1 + 12 >> 2] = $3_1;
  HEAP32[$5_1 + 8 >> 2] = $2_1;
  HEAP32[$5_1 + 24 >> 2] = $5_1 + 8;
  HEAP32[$5_1 + 28 >> 2] = 4;
  HEAP32[$5_1 + 16 >> 2] = $5_1;
  HEAP32[$5_1 + 20 >> 2] = 5;
  $21(1049046, $5_1 + 16 | 0, $4_1);
  wasm2js_trap();
 }
 
 function $29() {
  if (HEAP32[264888] == -1) {
   $11(1051356);
   wasm2js_trap();
  }
  return HEAPU32[264938] / 3 | 0;
 }
 
 function $30() {
  if (HEAP32[264888] == -1) {
   $11(1051356);
   wasm2js_trap();
  }
  return Math_fround(HEAPF32[264897]);
 }
 
 function $31() {
  if (HEAP32[264888] == -1) {
   $11(1051356);
   wasm2js_trap();
  }
  return HEAP32[264937];
 }
 
 function $32() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  block : {
   if (HEAP32[264888] != -1) {
    HEAP32[264941] = 0;
    $0_1 = HEAP32[264903];
    if (!$0_1) {
     break block
    }
    $0_1 = Math_imul($0_1, 144);
    if (($0_1 | 0) != 144) {
     $5_1 = $0_1 - 144 | 0;
     $4_1 = HEAP32[264902] + 160 | 0;
     $0_1 = 0;
     while (1) {
      HEAP32[$1_1 + 8 >> 2] = HEAP32[$4_1 + 8 >> 2];
      $2_1 = HEAP32[$4_1 + 4 >> 2];
      HEAP32[$1_1 >> 2] = HEAP32[$4_1 >> 2];
      HEAP32[$1_1 + 4 >> 2] = $2_1;
      if (HEAP32[264939] - $0_1 >>> 0 <= 2) {
       $20(1059756, $0_1, 3, 4);
       $0_1 = HEAP32[264941];
      }
      $2_1 = HEAP32[264940] + ($0_1 << 2) | 0;
      HEAP32[$2_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
      $3_1 = HEAP32[$1_1 + 4 >> 2];
      HEAP32[$2_1 >> 2] = HEAP32[$1_1 >> 2];
      HEAP32[$2_1 + 4 >> 2] = $3_1;
      $0_1 = $0_1 + 3 | 0;
      HEAP32[264941] = $0_1;
      $2_1 = $4_1 + 36 | 0;
      $3_1 = HEAP32[$2_1 + 4 >> 2];
      HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 >> 2];
      HEAP32[$1_1 + 12 >> 2] = $3_1;
      $2_1 = $4_1 + 28 | 0;
      $3_1 = HEAP32[$2_1 + 4 >> 2];
      HEAP32[$1_1 >> 2] = HEAP32[$2_1 >> 2];
      HEAP32[$1_1 + 4 >> 2] = $3_1;
      if (HEAP32[264939] - $0_1 >>> 0 <= 3) {
       $20(1059756, $0_1, 4, 4);
       $0_1 = HEAP32[264941];
      }
      $3_1 = HEAP32[$1_1 + 12 >> 2];
      $2_1 = HEAP32[264940] + ($0_1 << 2) | 0;
      HEAP32[$2_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
      HEAP32[$2_1 + 12 >> 2] = $3_1;
      $3_1 = HEAP32[$1_1 + 4 >> 2];
      HEAP32[$2_1 >> 2] = HEAP32[$1_1 >> 2];
      HEAP32[$2_1 + 4 >> 2] = $3_1;
      $0_1 = $0_1 + 4 | 0;
      HEAP32[264941] = $0_1;
      $4_1 = $4_1 + 144 | 0;
      $5_1 = $5_1 - 144 | 0;
      if ($5_1) {
       continue
      }
      break;
     };
    }
    global$0 = $1_1 + 16 | 0;
    return HEAP32[264940];
   }
   $11(1051356);
   wasm2js_trap();
  }
  $33(1, 0, 0, 1051556);
  wasm2js_trap();
 }
 
 function $33($0_1, $1_1, $2_1, $3_1) {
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
    $21(1048576, $4_1 + 16 | 0, $3_1);
    wasm2js_trap();
   }
   HEAP32[$4_1 + 8 >> 2] = $0_1;
   HEAP32[$4_1 + 12 >> 2] = $2_1;
   HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
   HEAP32[$4_1 + 28 >> 2] = 1;
   HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
   HEAP32[$4_1 + 20 >> 2] = 1;
   $21(1048830, $4_1 + 16 | 0, $3_1);
   wasm2js_trap();
  }
  HEAP32[$4_1 + 8 >> 2] = $1_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
  HEAP32[$4_1 + 28 >> 2] = 1;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = 1;
  $21(1048887, $4_1 + 16 | 0, $3_1);
  wasm2js_trap();
 }
 
 function $34() {
  if (HEAP32[264888] == -1) {
   $11(1051356);
   wasm2js_trap();
  }
  return HEAP32[264903] - 1 | 0;
 }
 
 function $35($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  block : {
   block2 : {
    block3 : {
     block1 : {
      if (HEAP32[264888] != -1) {
       $3_1 = 1;
       $1_1 = $0_1 + 1 | 0;
       $4_1 = HEAP32[264903];
       if ($1_1 >>> 0 > $4_1 >>> 0) {
        $3_1 = 0;
        $5_1 = $1_1;
        break block;
       }
       $5_1 = 1;
       if (!$1_1) {
        break block
       }
       HEAP32[264903] = 1;
       $3_1 = $4_1 - $1_1 | 0;
       if (!$0_1) {
        break block1
       }
       if (($1_1 | 0) == ($4_1 | 0)) {
        break block2
       }
       $5_1 = Math_imul($3_1, 144);
       if (!$5_1) {
        break block3
       }
       $0_1 = HEAP32[264902];
       $144($0_1 + 144 | 0, $0_1 + Math_imul($1_1, 144) | 0, $5_1);
       break block3;
      }
      $11(1051356);
      wasm2js_trap();
     }
     if (($1_1 | 0) == ($4_1 | 0)) {
      break block2
     }
    }
    HEAP32[264903] = $3_1 + 1;
   }
   global$0 = $2_1 + 16 | 0;
   return;
  }
  HEAP32[$2_1 + 12 >> 2] = 0;
  HEAP32[$2_1 + 8 >> 2] = $5_1;
  HEAP32[$2_1 + 4 >> 2] = $3_1;
  $36($2_1 + 4 | 0, $4_1);
  wasm2js_trap();
 }
 
 function $36($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  if (HEAP32[$0_1 >> 2] == 1) {
   $33($2_1, HEAP32[$0_1 + 8 >> 2], $1_1, 1051216);
   wasm2js_trap();
  }
  $33(0, $2_1, $1_1, 1051216);
  wasm2js_trap();
 }
 
 function $37($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1) {
  $0_1 = Math_fround($0_1);
  $1_1 = Math_fround($1_1);
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  $4_1 = Math_fround($4_1);
  $5_1 = Math_fround($5_1);
  $6_1 = Math_fround($6_1);
  var $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = Math_fround(0), $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = 0, $16_1 = 0, $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = 0, $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = Math_fround(0), $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = Math_fround(0), $32_1 = Math_fround(0);
  $15_1 = global$0 - 16 | 0;
  global$0 = $15_1;
  block4 : {
   block3 : {
    block1 : {
     if (HEAP32[264888] != -1) {
      $28_1 = Math_imul(HEAP32[264893], Math_imul(HEAP32[264892], HEAP32[264891]));
      block : {
       if (!$28_1) {
        break block
       }
       $31_1 = Math_fround(HEAPF32[264897] * Math_fround(.5));
       $22_1 = Math_fround(Math_fround(1.600000023841858) / Math_fround($3_1 + Math_fround(.009999999776482582)));
       while (1) {
        $8_1 = HEAP32[264890];
        if ($8_1 >>> 0 <= $10_1 >>> 0) {
         break block1
        }
        $7_1 = HEAP32[264889] + $10_1 | 0;
        block2 : {
         if (!HEAPU8[$7_1 | 0]) {
          break block2
         }
         $8_1 = HEAP32[264891];
         if (!$8_1) {
          break block3
         }
         $16_1 = HEAP32[264892];
         if (!$16_1) {
          break block4
         }
         $11_1 = HEAPF32[264897];
         $14_1 = Math_fround($11_1 * Math_fround(.5));
         $12_1 = $8_1;
         $8_1 = ($10_1 >>> 0) / ($8_1 >>> 0) | 0;
         $23_1 = Math_fround($14_1 + Math_fround(HEAPF32[264894] + Math_fround($11_1 * Math_fround($10_1 - Math_imul($12_1, $8_1) >>> 0))));
         $24_1 = Math_fround($23_1 - $0_1);
         $12_1 = $8_1;
         $8_1 = ($8_1 >>> 0) / ($16_1 >>> 0) | 0;
         $25_1 = Math_fround($14_1 + Math_fround(Math_fround($11_1 * Math_fround($12_1 - Math_imul($8_1, $16_1) >>> 0)) + HEAPF32[264895]));
         $26_1 = Math_fround($25_1 - $1_1);
         $11_1 = Math_fround($14_1 + Math_fround(Math_fround($11_1 * Math_fround($8_1 >>> 0)) + HEAPF32[264896]));
         $14_1 = Math_fround($11_1 - $2_1);
         if (Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($24_1 * $24_1) + Math_fround($26_1 * $26_1)) + Math_fround($14_1 * $14_1)))) > $3_1) {
          break block2
         }
         HEAP8[$7_1 | 0] = 0;
         $20_1 = $20_1 + 1 | 0;
         $12_1 = HEAP32[264903];
         if ($12_1 >>> 0 > 420) {
          break block2
         }
         $8_1 = 0;
         while (1) {
          HEAPF32[($15_1 + 4 | 0) + $8_1 >> 2] = $31_1;
          $8_1 = $8_1 + 4 | 0;
          if (($8_1 | 0) != 12) {
           continue
          }
          break;
         };
         $27_1 = HEAPF32[$15_1 + 4 >> 2];
         $17_1 = Math_fround($27_1 + $27_1);
         $18_1 = Math_fround($17_1 * $17_1);
         $17_1 = HEAPF32[$15_1 + 8 >> 2];
         $9_1 = Math_fround($17_1 + $17_1);
         $9_1 = Math_fround($9_1 * $9_1);
         $21_1 = Math_fround(Math_fround($18_1 + $9_1) * Math_fround(.0833333358168602));
         $21_1 = $21_1 > Math_fround(0.0) ? Math_fround(Math_fround(1.0) / $21_1) : Math_fround(0.0);
         $19_1 = $18_1;
         $18_1 = HEAPF32[$15_1 + 12 >> 2];
         $13_1 = Math_fround($18_1 + $18_1);
         $13_1 = Math_fround($13_1 * $13_1);
         $19_1 = Math_fround(Math_fround($19_1 + $13_1) * Math_fround(.0833333358168602));
         $19_1 = $19_1 > Math_fround(0.0) ? Math_fround(Math_fround(1.0) / $19_1) : Math_fround(0.0);
         $9_1 = Math_fround(Math_fround($9_1 + $13_1) * Math_fround(.0833333358168602));
         $9_1 = $9_1 > Math_fround(0.0) ? Math_fround(Math_fround(1.0) / $9_1) : Math_fround(0.0);
         $13_1 = Math_fround((($10_1 >>> 0) % 17 | 0) - 8 | 0);
         $32_1 = Math_fround($13_1 * Math_fround(-.5));
         if (($12_1 | 0) == HEAP32[264901]) {
          $27(1059604)
         }
         $7_1 = HEAP32[264902] + Math_imul($12_1, 144) | 0;
         HEAP32[$7_1 + 40 >> 2] = 1065353216;
         HEAPF32[$7_1 + 36 >> 2] = $6_1 + Math_fround($22_1 * $14_1);
         HEAPF32[$7_1 + 32 >> 2] = Math_fround($5_1 + Math_fround($22_1 * $26_1)) + Math_fround(1.399999976158142);
         HEAPF32[$7_1 + 28 >> 2] = $4_1 + Math_fround($22_1 * $24_1);
         HEAPF32[$7_1 + 24 >> 2] = $11_1;
         HEAPF32[$7_1 + 20 >> 2] = $25_1;
         HEAPF32[$7_1 + 16 >> 2] = $23_1;
         HEAPF32[$7_1 + 12 >> 2] = $18_1;
         HEAPF32[$7_1 + 8 >> 2] = $17_1;
         HEAPF32[$7_1 + 4 >> 2] = $27_1;
         HEAP32[$7_1 >> 2] = 1;
         $29_1 = HEAP32[264541];
         $8_1 = HEAP32[264540];
         HEAP32[$7_1 + 44 >> 2] = $8_1;
         HEAP32[$7_1 + 48 >> 2] = $29_1;
         $30_1 = HEAP32[264543];
         $16_1 = HEAP32[264542];
         HEAP32[$7_1 + 52 >> 2] = $16_1;
         HEAP32[$7_1 + 56 >> 2] = $30_1;
         HEAPF32[$7_1 + 72 >> 2] = $9_1;
         HEAPF32[$7_1 + 68 >> 2] = $32_1;
         HEAPF32[$7_1 + 64 >> 2] = (($10_1 >>> 0) % 11 | 0) - 5 | 0;
         HEAPF32[$7_1 + 60 >> 2] = $13_1 * Math_fround(.699999988079071);
         HEAP32[$7_1 + 84 >> 2] = 0;
         HEAP32[$7_1 + 76 >> 2] = 0;
         HEAP32[$7_1 + 80 >> 2] = 0;
         HEAP32[$7_1 + 92 >> 2] = 0;
         HEAP32[$7_1 + 96 >> 2] = 0;
         HEAP32[$7_1 + 100 >> 2] = 0;
         HEAP32[$7_1 + 124 >> 2] = $8_1;
         HEAP32[$7_1 + 128 >> 2] = $29_1;
         HEAP32[$7_1 + 132 >> 2] = $16_1;
         HEAP32[$7_1 + 136 >> 2] = $30_1;
         HEAPF32[$7_1 + 88 >> 2] = $19_1;
         HEAPF32[$7_1 + 104 >> 2] = $21_1;
         HEAP32[$7_1 + 108 >> 2] = 0;
         HEAPF32[$7_1 + 112 >> 2] = $23_1;
         HEAPF32[$7_1 + 116 >> 2] = $25_1;
         HEAPF32[$7_1 + 120 >> 2] = $11_1;
         HEAP8[$7_1 + 140 | 0] = 0;
         HEAP32[264903] = $12_1 + 1;
        }
        $10_1 = $10_1 + 1 | 0;
        if (($28_1 | 0) != ($10_1 | 0)) {
         continue
        }
        break;
       };
       if (!$20_1) {
        $20_1 = 0;
        break block;
       }
       $8();
      }
      global$0 = $15_1 + 16 | 0;
      return $20_1 | 0;
     }
     $11(1051356);
     wasm2js_trap();
    }
    $9($10_1, $8_1, 1051572);
    wasm2js_trap();
   }
   $38(1051372);
   wasm2js_trap();
  }
  $38(1051388);
  wasm2js_trap();
 }
 
 function $38($0_1) {
  $21(1054708, 115, $0_1);
  wasm2js_trap();
 }
 
 function $39($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $0_1 = $0_1 + $1_1 | 0;
  $1_1 = Math_imul($0_1, 12);
  block : {
   $0_1 = Math_imul($0_1, 3);
   if ($0_1 >>> 0 > 1073741823) {
    break block
   }
   if ($1_1 >>> 0 > 2147483644) {
    break block
   }
   block1 : {
    if (!$1_1) {
     $3_1 = 4;
     break block1;
    }
    $4_1 = 4;
    $5_1 = $0_1;
    $3_1 = $25($1_1);
    if (!$3_1) {
     break block
    }
   }
   $1_1 = HEAP32[264943];
   if ($1_1) {
    $4_1 = HEAP32[264944];
    HEAP32[$2_1 + 12 >> 2] = 4;
    $6_1 = $1_1 << 2;
    $1_1 = $2_1 + 8 | 0;
   } else {
    $1_1 = $2_1 + 12 | 0
   }
   HEAP32[$1_1 >> 2] = $6_1;
   block2 : {
    if (!HEAP32[$2_1 + 12 >> 2]) {
     break block2
    }
    $1_1 = HEAP32[$2_1 + 8 >> 2];
    if (!$1_1) {
     break block2
    }
    $1($4_1, $1_1);
   }
   HEAP32[264945] = $0_1;
   HEAP32[264944] = $3_1;
   HEAP32[264943] = $5_1;
   global$0 = $2_1 + 16 | 0;
   return $3_1 | 0;
  }
  $5($4_1);
  wasm2js_trap();
 }
 
 function $40($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  $0_1 = Math_fround($0_1);
  $1_1 = Math_fround($1_1);
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  $4_1 = Math_fround($4_1);
  $5_1 = Math_fround($5_1);
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = Math_fround(0);
  $6_1 = global$0 - 208 | 0;
  global$0 = $6_1;
  block4 : {
   block3 : {
    block : {
     if (HEAP32[264888] != -1) {
      $13_1 = HEAPF32[264897];
      HEAPF32[$6_1 + 36 >> 2] = $2_1;
      HEAPF32[$6_1 + 32 >> 2] = $1_1;
      HEAPF32[$6_1 + 28 >> 2] = $0_1;
      HEAPF32[$6_1 + 48 >> 2] = $5_1;
      HEAPF32[$6_1 + 44 >> 2] = $4_1;
      HEAPF32[$6_1 + 40 >> 2] = $3_1;
      HEAP32[$6_1 + 168 >> 2] = 0;
      HEAP32[$6_1 + 160 >> 2] = 0;
      HEAP32[$6_1 + 164 >> 2] = 4;
      $7_1 = HEAP32[264942];
      if ($7_1) {
       $6($6_1 + 160 | 0);
       HEAP32[HEAP32[$6_1 + 164 >> 2] >> 2] = $7_1;
       HEAP32[$6_1 + 168 >> 2] = 1;
      }
      HEAP32[$6_1 + 72 >> 2] = HEAP32[$6_1 + 168 >> 2];
      $7_1 = HEAP32[$6_1 + 164 >> 2];
      HEAP32[$6_1 + 64 >> 2] = HEAP32[$6_1 + 160 >> 2];
      HEAP32[$6_1 + 68 >> 2] = $7_1;
      $7_1 = HEAP32[$6_1 + 32 >> 2];
      HEAP32[$6_1 + 76 >> 2] = HEAP32[$6_1 + 28 >> 2];
      HEAP32[$6_1 + 80 >> 2] = $7_1;
      HEAP32[$6_1 + 84 >> 2] = HEAP32[$6_1 + 36 >> 2];
      $7_1 = HEAP32[$6_1 + 44 >> 2];
      HEAP32[$6_1 + 88 >> 2] = HEAP32[$6_1 + 40 >> 2];
      HEAP32[$6_1 + 92 >> 2] = $7_1;
      HEAP32[$6_1 + 96 >> 2] = HEAP32[$6_1 + 48 >> 2];
      $8_1 = $6_1 + 100 | 0;
      $144($8_1, $6_1 - -64 | 0, 36);
      $7_1 = 0;
      HEAP32[$6_1 + 136 >> 2] = 0;
      $17($6_1 + 16 | 0, $8_1);
      block6 : {
       block5 : {
        if (HEAP32[$6_1 + 16 >> 2] == 1) {
         $7_1 = HEAP32[$6_1 + 20 >> 2];
         $10_1 = $55(16);
         if (!$10_1) {
          break block
         }
         $4_1 = Math_fround($13_1 * Math_fround(.5));
         HEAP32[$10_1 >> 2] = $7_1;
         HEAP32[$6_1 + 152 >> 2] = 1;
         HEAP32[$6_1 + 148 >> 2] = $10_1;
         HEAP32[$6_1 + 144 >> 2] = 4;
         $144($6_1 + 160 | 0, $8_1, 44);
         $9_1 = 4;
         $7_1 = 1;
         while (1) {
          $17($6_1 + 8 | 0, $6_1 + 160 | 0);
          if (HEAP32[$6_1 + 8 >> 2] == 1) {
           $8_1 = HEAP32[$6_1 + 12 >> 2];
           if (HEAP32[$6_1 + 144 >> 2] == ($7_1 | 0)) {
            $20($6_1 + 144 | 0, $7_1, 1, 4);
            $10_1 = HEAP32[$6_1 + 148 >> 2];
           }
           HEAP32[$9_1 + $10_1 >> 2] = $8_1;
           $7_1 = $7_1 + 1 | 0;
           HEAP32[$6_1 + 152 >> 2] = $7_1;
           $9_1 = $9_1 + 4 | 0;
           continue;
          }
          break;
         };
         $8_1 = HEAP32[$6_1 + 160 >> 2];
         block1 : {
          if (!$8_1) {
           $8_1 = 0;
           $9_1 = $6_1 + 52 | 0;
           break block1;
          }
          $12_1 = HEAP32[$6_1 + 164 >> 2];
          HEAP32[$6_1 + 52 >> 2] = 4;
          $8_1 = $8_1 << 2;
          $9_1 = $6_1 + 204 | 0;
         }
         HEAP32[$9_1 >> 2] = $8_1;
         block2 : {
          if (!HEAP32[$6_1 + 52 >> 2]) {
           break block2
          }
          $9_1 = HEAP32[$6_1 + 204 >> 2];
          if (!$9_1) {
           break block2
          }
          $1($12_1, $9_1);
         }
         $0_1 = HEAPF32[264897];
         $1_1 = Math_fround($0_1 * Math_fround(.5));
         $16_1 = ($7_1 << 2) + $10_1 | 0;
         $15_1 = HEAP32[$6_1 + 144 >> 2];
         $5_1 = HEAPF32[264896];
         $13_1 = HEAPF32[264895];
         $17_1 = HEAPF32[264894];
         $8_1 = HEAP32[264892];
         $12_1 = HEAP32[264891];
         $14_1 = $6_1 + 172 | 0;
         $2_1 = Math_fround(3402823466385288598117041.0e14);
         $7_1 = $10_1;
         while (1) {
          if (!$12_1) {
           break block3
          }
          if (!$8_1) {
           break block4
          }
          $9_1 = $7_1 + 4 | 0;
          $11_1 = HEAP32[$7_1 >> 2];
          $7_1 = ($11_1 >>> 0) / ($12_1 >>> 0) | 0;
          HEAPF32[$6_1 + 52 >> 2] = $1_1 + Math_fround($17_1 + Math_fround($0_1 * Math_fround($11_1 - Math_imul($7_1, $12_1) >>> 0)));
          $11_1 = $7_1;
          $7_1 = ($7_1 >>> 0) / ($8_1 >>> 0) | 0;
          HEAPF32[$6_1 + 56 >> 2] = $1_1 + Math_fround(Math_fround($0_1 * Math_fround($11_1 - Math_imul($7_1, $8_1) >>> 0)) + $13_1);
          $3_1 = Math_fround($1_1 + Math_fround(Math_fround($0_1 * Math_fround($7_1 >>> 0)) + $5_1));
          HEAPF32[$6_1 + 60 >> 2] = $3_1;
          HEAPF32[$6_1 + 72 >> 2] = $3_1;
          $7_1 = HEAP32[$6_1 + 56 >> 2];
          HEAP32[$6_1 + 64 >> 2] = HEAP32[$6_1 + 52 >> 2];
          HEAP32[$6_1 + 68 >> 2] = $7_1;
          $7_1 = 0;
          while (1) {
           HEAPF32[($6_1 + 100 | 0) + $7_1 >> 2] = HEAPF32[($6_1 - -64 | 0) + $7_1 >> 2] - $4_1;
           $7_1 = $7_1 + 4 | 0;
           if (($7_1 | 0) != 12) {
            continue
           }
           break;
          };
          HEAP32[$6_1 + 152 >> 2] = HEAP32[$6_1 + 108 >> 2];
          $7_1 = HEAP32[$6_1 + 104 >> 2];
          HEAP32[$6_1 + 144 >> 2] = HEAP32[$6_1 + 100 >> 2];
          HEAP32[$6_1 + 148 >> 2] = $7_1;
          $7_1 = 0;
          while (1) {
           HEAPF32[($6_1 + 100 | 0) + $7_1 >> 2] = $4_1 + HEAPF32[($6_1 + 52 | 0) + $7_1 >> 2];
           $7_1 = $7_1 + 4 | 0;
           if (($7_1 | 0) != 12) {
            continue
           }
           break;
          };
          HEAP32[$14_1 + 8 >> 2] = HEAP32[$6_1 + 108 >> 2];
          $7_1 = HEAP32[$6_1 + 104 >> 2];
          HEAP32[$14_1 >> 2] = HEAP32[$6_1 + 100 >> 2];
          HEAP32[$14_1 + 4 >> 2] = $7_1;
          $7_1 = HEAP32[$6_1 + 148 >> 2];
          HEAP32[$6_1 + 160 >> 2] = HEAP32[$6_1 + 144 >> 2];
          HEAP32[$6_1 + 164 >> 2] = $7_1;
          HEAP32[$6_1 + 168 >> 2] = HEAP32[$6_1 + 152 >> 2];
          $18($6_1, $6_1 + 28 | 0, $6_1 + 40 | 0, $6_1 + 160 | 0);
          if (HEAP32[$6_1 >> 2] & 1) {
           $3_1 = HEAPF32[$6_1 + 4 >> 2];
           $2_1 = $2_1 != $2_1 ? $3_1 : $2_1;
           $3_1 = $3_1 != $3_1 ? $2_1 : $3_1;
           $2_1 = $2_1 < $3_1 ? $2_1 : $3_1;
          }
          $7_1 = $9_1;
          if (($16_1 | 0) != ($7_1 | 0)) {
           continue
          }
          break;
         };
         if ($15_1) {
          break block5
         }
         $9_1 = $6_1 + 160 | 0;
         $7_1 = 0;
         break block6;
        }
        $8_1 = HEAP32[$6_1 + 100 >> 2];
        if ($8_1) {
         $9_1 = HEAP32[$6_1 + 104 >> 2];
         HEAP32[$6_1 + 160 >> 2] = 4;
         $7_1 = $8_1 << 2;
         $11_1 = $6_1 + 144 | 0;
        } else {
         $11_1 = $6_1 + 160 | 0
        }
        HEAP32[$11_1 >> 2] = $7_1;
        block7 : {
         if (!HEAP32[$6_1 + 160 >> 2]) {
          break block7
         }
         $7_1 = HEAP32[$6_1 + 144 >> 2];
         if (!$7_1) {
          break block7
         }
         $1($9_1, $7_1);
        }
        $9_1 = $6_1 + 160 | 0;
        $2_1 = Math_fround(3402823466385288598117041.0e14);
        $7_1 = 0;
        break block6;
       }
       HEAP32[$6_1 + 160 >> 2] = 4;
       $9_1 = $6_1 + 100 | 0;
       $7_1 = $15_1 << 2;
      }
      HEAP32[$9_1 >> 2] = $7_1;
      block8 : {
       if (!HEAP32[$6_1 + 160 >> 2]) {
        break block8
       }
       $7_1 = HEAP32[$6_1 + 100 >> 2];
       if (!$7_1) {
        break block8
       }
       $1($10_1, $7_1);
      }
      global$0 = $6_1 + 208 | 0;
      return Math_fround($2_1 == Math_fround(3402823466385288598117041.0e14) ? Math_fround(-1.0) : $2_1);
     }
     $11(1051356);
     wasm2js_trap();
    }
    $5(4);
    wasm2js_trap();
   }
   $38(1051372);
   wasm2js_trap();
  }
  $38(1051388);
  wasm2js_trap();
 }
 
 function $41($0_1, $1_1) {
  $0_1 = Math_fround($0_1);
  $1_1 = Math_fround($1_1);
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = 0, $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = 0, $26_1 = Math_fround(0), $27_1 = 0, $28_1 = Math_fround(0), $29_1 = 0, $30_1 = Math_fround(0), $31_1 = 0, $32_1 = Math_fround(0), $33_1 = Math_fround(0), $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = 0, $37_1 = Math_fround(0), $38_1 = Math_fround(0), $39_1 = 0, $40_1 = 0, $41_1 = Math_fround(0), $42_1 = Math_fround(0), $43_1 = Math_fround(0), $44_1 = Math_fround(0), $45_1 = Math_fround(0), $46_1 = 0, $47_1 = 0, $48_1 = Math_fround(0), $49_1 = 0, $50_1 = Math_fround(0), $51_1 = Math_fround(0), $52_1 = 0, $53_1 = Math_fround(0), $54_1 = Math_fround(0), $55_1 = 0, $56_1 = Math_fround(0), $57_1 = Math_fround(0), $58_1 = Math_fround(0), $59_1 = Math_fround(0), $60_1 = Math_fround(0), $61_1 = Math_fround(0), $62_1 = Math_fround(0), $63_1 = Math_fround(0), $64_1 = Math_fround(0), $65_1 = Math_fround(0), $66_1 = Math_fround(0), $67_1 = Math_fround(0), $68_1 = Math_fround(0), $69_1 = Math_fround(0), $70_1 = Math_fround(0), $71_1 = Math_fround(0), $72_1 = Math_fround(0), $73_1 = Math_fround(0), $74_1 = Math_fround(0), $75_1 = Math_fround(0), $76_1 = 0, $77_1 = Math_fround(0), $78_1 = 0, $79_1 = 0, $80_1 = 0, $81_1 = Math_fround(0), $82_1 = Math_fround(0), $83_1 = Math_fround(0), $84_1 = Math_fround(0), $85_1 = Math_fround(0), $86_1 = Math_fround(0), $87_1 = 0, $88_1 = Math_fround(0), $89_1 = 0, $90_1 = 0, $91_1 = 0, $92_1 = 0, $93_1 = 0, $94_1 = 0, $95_1 = 0, $96_1 = 0, $97_1 = 0, $98_1 = 0, $99_1 = 0, $100_1 = 0, $101_1 = 0, $102_1 = 0, $103_1 = Math_fround(0), $104_1 = Math_fround(0), $105_1 = Math_fround(0), $106_1 = 0, $107_1 = Math_fround(0), $108_1 = 0, $109_1 = Math_fround(0), $110_1 = 0, $111_1 = Math_fround(0), $112_1 = 0, $113_1 = 0, $114_1 = 0, $115_1 = 0, $116_1 = 0, $117_1 = 0, $118_1 = 0, $119_1 = 0, $120_1 = 0, $121_1 = 0, $122_1 = 0, $123_1 = 0, $124_1 = 0, $125_1 = 0, $126_1 = Math_fround(0), $127_1 = 0, $128_1 = Math_fround(0), $129_1 = 0, $130_1 = Math_fround(0), $131_1 = 0, $132_1 = 0, $133_1 = Math_fround(0);
  $3_1 = global$0 - 160 | 0;
  global$0 = $3_1;
  block1 : {
   if (HEAP32[264888] != -1) {
    HEAP32[264931] = 0;
    $22_1 = Math_fround(HEAPF32[264897] * Math_fround(.5));
    $4_1 = HEAP32[264902];
    $15_1 = $4_1 + Math_imul(HEAP32[264903], 144) | 0;
    $19_1 = 1;
    while (1) {
     block : {
      if ($6_1 & 1) {
       $2_1 = $4_1;
       $46_1 = $9_1;
       if (($15_1 | 0) != ($2_1 | 0)) {
        break block
       }
       break block1;
      }
      if (($15_1 - $4_1 >>> 0) / 144 >>> 0 <= $19_1 >>> 0) {
       break block1
      }
      $2_1 = Math_imul($19_1, 144) + $4_1 | 0;
      $46_1 = $9_1 + $19_1 | 0;
     }
     $6_1 = 1;
     $9_1 = $46_1 + 1 | 0;
     $4_1 = $2_1 + 144 | 0;
     $19_1 = 0;
     $20_1 = Math_fround($22_1 - Math_fround(HEAPF32[$2_1 + 20 >> 2] - $1_1));
     if (!($20_1 > Math_fround(0.0))) {
      continue
     }
     $30_1 = HEAPF32[$2_1 + 44 >> 2];
     $16_1 = HEAPF32[$2_1 + 48 >> 2];
     $17_1 = HEAPF32[$2_1 + 52 >> 2];
     $7_1 = Math_fround($17_1 * Math_fround(-0.0));
     $5_1 = Math_fround(Math_fround($22_1 * $16_1) - $7_1);
     $21_1 = Math_fround($5_1 + $5_1);
     $10_1 = HEAPF32[$2_1 + 56 >> 2];
     $5_1 = Math_fround($7_1 - Math_fround($22_1 * $10_1));
     $26_1 = Math_fround($5_1 + $5_1);
     $5_1 = Math_fround(Math_fround($10_1 * Math_fround(-0.0)) + Math_fround($16_1 * Math_fround(0.0)));
     $23_1 = Math_fround($5_1 + $5_1);
     $24_1 = Math_fround(Math_fround(Math_fround($30_1 * $21_1) + Math_fround(0.0)) + Math_fround(Math_fround($17_1 * $26_1) - Math_fround($16_1 * $23_1)));
     $7_1 = HEAPF32[$2_1 + 24 >> 2];
     $5_1 = HEAPF32[$2_1 + 16 >> 2];
     if (HEAP32[264929] == ($47_1 | 0)) {
      $3()
     }
     $2_1 = HEAP32[264930] + Math_imul($47_1, 84) | 0;
     HEAP32[$2_1 + 72 >> 2] = 0;
     HEAP32[$2_1 + 76 >> 2] = 0;
     HEAPF32[$2_1 + 68 >> 2] = $20_1;
     HEAP32[$2_1 + 64 >> 2] = 0;
     HEAP32[$2_1 + 56 >> 2] = -1082130432;
     HEAP32[$2_1 + 60 >> 2] = 0;
     HEAP32[$2_1 + 48 >> 2] = 0;
     HEAP32[$2_1 + 52 >> 2] = -1082130432;
     HEAP32[$2_1 + 40 >> 2] = 0;
     HEAP32[$2_1 + 44 >> 2] = 0;
     HEAP32[$2_1 + 32 >> 2] = 0;
     HEAP32[$2_1 + 36 >> 2] = 1065353216;
     HEAPF32[$2_1 + 28 >> 2] = $7_1;
     HEAPF32[$2_1 + 24 >> 2] = $1_1;
     HEAPF32[$2_1 + 20 >> 2] = $5_1;
     HEAPF32[$2_1 + 16 >> 2] = $24_1;
     HEAPF32[$2_1 + 12 >> 2] = Math_fround(Math_fround($30_1 * $23_1) - $22_1) + Math_fround(Math_fround($16_1 * $21_1) - Math_fround($10_1 * $26_1));
     HEAPF32[$2_1 + 8 >> 2] = Math_fround(Math_fround($30_1 * $26_1) + Math_fround(0.0)) + Math_fround(Math_fround($10_1 * $23_1) - Math_fround($17_1 * $21_1));
     HEAP32[$2_1 + 4 >> 2] = 0;
     HEAP32[$2_1 >> 2] = $46_1;
     HEAP32[$2_1 + 80 >> 2] = 0;
     $47_1 = $47_1 + 1 | 0;
     HEAP32[264931] = $47_1;
     $96_1 = $96_1 + 84 | 0;
     continue;
    };
   }
   $11(1051356);
   wasm2js_trap();
  }
  $2_1 = HEAP32[264909];
  $114_1 = $2_1 >>> 0 <= 1 ? 1 : $2_1;
  $39_1 = HEAP32[264900];
  $97_1 = Math_imul($39_1, 12);
  $79_1 = HEAP32[264899];
  $115_1 = $79_1 + 24 | 0;
  $15_1 = HEAP32[264903];
  $116_1 = $15_1 - 1 | 0;
  $89_1 = HEAP32[264905];
  $117_1 = $89_1 + 8 | 0;
  $40_1 = HEAP32[264902];
  $118_1 = $40_1 + 124 | 0;
  $76_1 = HEAP32[264930];
  $119_1 = $76_1 + 72 | 0;
  $55_1 = HEAP32[264927];
  $120_1 = $55_1 + 36 | 0;
  $90_1 = $39_1 << 2;
  $46_1 = HEAP32[264906];
  $98_1 = Math_imul($46_1, 12);
  $80_1 = Math_imul($15_1, 36);
  $121_1 = Math_imul($47_1, 84) + $76_1 | 0;
  $91_1 = Math_imul($15_1, 144);
  $122_1 = Math_imul($39_1, 36);
  $99_1 = HEAP32[264924];
  $100_1 = HEAP32[264925];
  $123_1 = $99_1 + ($100_1 << 3) | 0;
  $124_1 = Math_imul($46_1, 56) + $89_1 | 0;
  $49_1 = HEAP32[264928];
  $92_1 = HEAPU8[1059688] & ($49_1 | 0) != 0;
  $101_1 = Math_imul($49_1, 48);
  $125_1 = $101_1 + $55_1 | 0;
  $2_1 = HEAP32[264908];
  $102_1 = $2_1 >>> 0 <= 1 ? 1 : $2_1;
  $33_1 = Math_fround($0_1 / Math_fround($102_1 >>> 0));
  $77_1 = Math_fround(Math_fround(1.0) / $33_1);
  $86_1 = Math_fround($33_1 * Math_fround(.5));
  $103_1 = Math_fround($33_1 * HEAPF32[264915]);
  $104_1 = Math_fround($33_1 * HEAPF32[264914]);
  $105_1 = Math_fround($33_1 * HEAPF32[264913]);
  $126_1 = Math_fround($33_1 * $33_1);
  $127_1 = HEAP32[264935];
  $106_1 = HEAP32[264934];
  $128_1 = HEAPF32[264916];
  $107_1 = HEAPF32[264920];
  $108_1 = HEAP32[264919];
  $109_1 = HEAPF32[264921];
  $129_1 = HEAP32[264933];
  $110_1 = HEAP32[264932];
  $130_1 = HEAPF32[264911];
  $0_1 = HEAPF32[264912];
  $111_1 = Math_fround($0_1 * $0_1);
  $131_1 = $15_1 >>> 0 > 59652323;
  $132_1 = $46_1 >>> 0 > 178956970;
  while (1) {
   $93_1 = $112_1;
   if ($110_1) {
    FUNCTION_TABLE[HEAP32[$129_1 + 16 >> 2]]($110_1, $93_1, $33_1)
   }
   block3 : {
    if ($39_1) {
     $8_1 = $55($97_1);
     if ($8_1) {
      $6_1 = 0;
      HEAP32[$3_1 + 20 >> 2] = 0;
      HEAP32[$3_1 + 16 >> 2] = $8_1;
      HEAP32[$3_1 + 12 >> 2] = $39_1;
      $4_1 = 1;
      $9_1 = 8;
      while (1) {
       $19_1 = $6_1 + $79_1 | 0;
       $2_1 = $19_1 + 12 | 0;
       $0_1 = HEAPF32[$2_1 >> 2];
       block2 : {
        if (!(HEAPF32[$19_1 + 24 >> 2] > Math_fround(0.0))) {
         $1_1 = HEAPF32[$19_1 + 20 >> 2];
         $18_1 = HEAPF32[$19_1 + 16 >> 2];
         break block2;
        }
        $0_1 = Math_fround($105_1 + $0_1);
        HEAPF32[$2_1 >> 2] = $0_1;
        $2_1 = $19_1 + 16 | 0;
        $18_1 = Math_fround($104_1 + HEAPF32[$2_1 >> 2]);
        HEAPF32[$2_1 >> 2] = $18_1;
        $2_1 = $19_1 + 20 | 0;
        $1_1 = Math_fround($103_1 + HEAPF32[$2_1 >> 2]);
        HEAPF32[$2_1 >> 2] = $1_1;
       }
       $5_1 = Math_fround(HEAPF32[$19_1 + 8 >> 2] + Math_fround($33_1 * $1_1));
       $1_1 = Math_fround(HEAPF32[$19_1 + 4 >> 2] + Math_fround($33_1 * $18_1));
       $0_1 = Math_fround(HEAPF32[$19_1 >> 2] + Math_fround($33_1 * $0_1));
       if (HEAP32[$3_1 + 12 >> 2] == ($4_1 - 1 | 0)) {
        $42($3_1 + 12 | 0);
        $8_1 = HEAP32[$3_1 + 16 >> 2];
       }
       $2_1 = $8_1 + $9_1 | 0;
       HEAPF32[$2_1 >> 2] = $5_1;
       HEAPF32[$2_1 - 4 >> 2] = $1_1;
       HEAPF32[$2_1 - 8 >> 2] = $0_1;
       $9_1 = $9_1 + 12 | 0;
       HEAP32[$3_1 + 20 >> 2] = $4_1;
       $4_1 = $4_1 + 1 | 0;
       $6_1 = $6_1 + 36 | 0;
       if (($122_1 | 0) != ($6_1 | 0)) {
        continue
       }
       break;
      };
      break block3;
     }
     $5(4);
     wasm2js_trap();
    }
    HEAP32[$3_1 + 20 >> 2] = 0;
    HEAP32[$3_1 + 12 >> 2] = 0;
    HEAP32[$3_1 + 16 >> 2] = 4;
   }
   if ($15_1) {
    $4_1 = 0;
    while (1) {
     $13_1 = $4_1 + $40_1 | 0;
     block4 : {
      if (!(HEAPF32[$13_1 + 40 >> 2] > Math_fround(0.0))) {
       HEAP32[$13_1 + 120 >> 2] = HEAP32[$13_1 + 24 >> 2];
       $19_1 = $13_1 + 16 | 0;
       $2_1 = HEAP32[$19_1 + 4 >> 2];
       $36_1 = $13_1 + 112 | 0;
       HEAP32[$36_1 >> 2] = HEAP32[$19_1 >> 2];
       HEAP32[$36_1 + 4 >> 2] = $2_1;
       $19_1 = $13_1 + 44 | 0;
       $2_1 = HEAP32[$19_1 + 4 >> 2];
       $36_1 = $13_1 + 124 | 0;
       HEAP32[$36_1 >> 2] = HEAP32[$19_1 >> 2];
       HEAP32[$36_1 + 4 >> 2] = $2_1;
       $19_1 = $13_1 + 52 | 0;
       $2_1 = HEAP32[$19_1 + 4 >> 2];
       $36_1 = $13_1 + 132 | 0;
       HEAP32[$36_1 >> 2] = HEAP32[$19_1 >> 2];
       HEAP32[$36_1 + 4 >> 2] = $2_1;
       break block4;
      }
      $2_1 = $13_1 + 28 | 0;
      $5_1 = Math_fround($105_1 + HEAPF32[$2_1 >> 2]);
      HEAPF32[$2_1 >> 2] = $5_1;
      $2_1 = $13_1 + 32 | 0;
      $1_1 = Math_fround($104_1 + HEAPF32[$2_1 >> 2]);
      HEAPF32[$2_1 >> 2] = $1_1;
      $6_1 = $13_1 + 36 | 0;
      $0_1 = Math_fround($103_1 + HEAPF32[$6_1 >> 2]);
      HEAPF32[$6_1 >> 2] = $0_1;
      HEAPF32[$13_1 + 120 >> 2] = Math_fround($33_1 * $0_1) + HEAPF32[$13_1 + 24 >> 2];
      HEAPF32[$13_1 + 116 >> 2] = Math_fround($33_1 * $1_1) + HEAPF32[$13_1 + 20 >> 2];
      HEAPF32[$13_1 + 112 >> 2] = Math_fround($33_1 * $5_1) + HEAPF32[$13_1 + 16 >> 2];
      $26_1 = Math_fround(0.0);
      $1_1 = Math_fround(1.0);
      $18_1 = Math_fround(0.0);
      $0_1 = Math_fround(0.0);
      $16_1 = HEAPF32[$13_1 + 44 >> 2];
      $21_1 = HEAPF32[$13_1 + 60 >> 2];
      $10_1 = HEAPF32[$13_1 + 48 >> 2];
      $7_1 = HEAPF32[$13_1 - -64 >> 2];
      $30_1 = HEAPF32[$13_1 + 52 >> 2];
      $5_1 = HEAPF32[$13_1 + 68 >> 2];
      $17_1 = HEAPF32[$13_1 + 56 >> 2];
      $23_1 = Math_fround($16_1 + Math_fround($86_1 * Math_fround(Math_fround(Math_fround(Math_fround($16_1 * Math_fround(0.0)) - Math_fround($21_1 * $10_1)) - Math_fround($7_1 * $30_1)) - Math_fround($5_1 * $17_1))));
      $20_1 = Math_fround($10_1 + Math_fround($86_1 * Math_fround(Math_fround(Math_fround(Math_fround($21_1 * $16_1) + Math_fround($10_1 * Math_fround(0.0))) + Math_fround($7_1 * $17_1)) - Math_fround($5_1 * $30_1))));
      $24_1 = Math_fround($30_1 + Math_fround($86_1 * Math_fround(Math_fround($5_1 * $10_1) + Math_fround(Math_fround($7_1 * $16_1) + Math_fround(Math_fround($30_1 * Math_fround(0.0)) - Math_fround($21_1 * $17_1))))));
      $7_1 = Math_fround($17_1 + Math_fround($86_1 * Math_fround(Math_fround($5_1 * $16_1) + Math_fround(Math_fround(Math_fround($21_1 * $30_1) + Math_fround($17_1 * Math_fround(0.0))) - Math_fround($7_1 * $10_1)))));
      $5_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($23_1 * $23_1) + Math_fround($20_1 * $20_1)) + Math_fround($24_1 * $24_1)) + Math_fround($7_1 * $7_1))));
      if (!($5_1 < Math_fround(9.999999960041972e-13))) {
       $5_1 = Math_fround(Math_fround(1.0) / $5_1);
       $0_1 = Math_fround($7_1 * $5_1);
       $26_1 = Math_fround($20_1 * $5_1);
       $18_1 = Math_fround($24_1 * $5_1);
       $1_1 = Math_fround($23_1 * $5_1);
      }
      HEAPF32[$13_1 + 136 >> 2] = $0_1;
      HEAPF32[$13_1 + 132 >> 2] = $18_1;
      HEAPF32[$13_1 + 128 >> 2] = $26_1;
      HEAPF32[$13_1 + 124 >> 2] = $1_1;
     }
     $4_1 = $4_1 + 144 | 0;
     if (($91_1 | 0) != ($4_1 | 0)) {
      continue
     }
     break;
    };
   }
   if ($49_1) {
    $4_1 = $101_1;
    $2_1 = $120_1;
    while (1) {
     HEAP32[$2_1 + 8 >> 2] = 0;
     HEAP32[$2_1 >> 2] = 0;
     HEAP32[$2_1 + 4 >> 2] = 0;
     $2_1 = $2_1 + 48 | 0;
     $4_1 = $4_1 - 48 | 0;
     if ($4_1) {
      continue
     }
     break;
    };
   }
   if ($47_1) {
    $4_1 = $96_1;
    $2_1 = $119_1;
    while (1) {
     HEAP32[$2_1 + 8 >> 2] = 0;
     HEAP32[$2_1 >> 2] = 0;
     HEAP32[$2_1 + 4 >> 2] = 0;
     $2_1 = $2_1 + 84 | 0;
     $4_1 = $4_1 - 84 | 0;
     if ($4_1) {
      continue
     }
     break;
    };
   }
   block5 : {
    if (!$92_1) {
     break block5
    }
    $2_1 = 0;
    block6 : {
     block7 : {
      if (!$131_1) {
       if (!$80_1) {
        $9_1 = 4;
        $19_1 = 0;
        break block6;
       }
       $2_1 = 4;
       $9_1 = $55($80_1);
       if ($9_1) {
        break block7
       }
      }
      $5($2_1);
      wasm2js_trap();
     }
     $19_1 = $15_1;
    }
    block8 : {
     if ($15_1) {
      $2_1 = $118_1;
      $4_1 = $9_1;
      $6_1 = $15_1;
      while (1) {
       $36_1 = $3_1 + 96 | 0;
       $43($36_1, $2_1 - 52 | 0, $2_1);
       $144($4_1, $36_1, 36);
       $2_1 = $2_1 + 144 | 0;
       $4_1 = $4_1 + 36 | 0;
       $6_1 = $6_1 - 1 | 0;
       if ($6_1) {
        continue
       }
       break;
      };
      $44($55_1, $49_1, $40_1, $15_1, $9_1, $15_1, $33_1, $109_1, $108_1, $107_1);
      break block8;
     }
     $44($55_1, $49_1, $40_1, 0, $9_1, 0, $33_1, $109_1, $108_1, $107_1);
    }
    block9 : {
     if (!$19_1) {
      $4_1 = $3_1 + 96 | 0;
      $2_1 = 0;
      break block9;
     }
     HEAP32[$3_1 + 96 >> 2] = 4;
     $4_1 = $3_1 + 144 | 0;
     $2_1 = Math_imul($19_1, 36);
    }
    HEAP32[$4_1 >> 2] = $2_1;
    if (!HEAP32[$3_1 + 96 >> 2]) {
     break block5
    }
    $2_1 = HEAP32[$3_1 + 144 >> 2];
    if (!$2_1) {
     break block5
    }
    $1($9_1, $2_1);
   }
   $2_1 = 0;
   block19 : {
    block17 : {
     block20 : {
      block18 : {
       block15 : {
        block13 : {
         block10 : {
          if ($132_1) {
           break block10
          }
          $87_1 = 0;
          block11 : {
           if (!$98_1) {
            $36_1 = 4;
            $94_1 = 0;
            break block11;
           }
           $2_1 = 4;
           $94_1 = $46_1;
           $36_1 = $55($98_1);
           if (!$36_1) {
            break block10
           }
          }
          if ($46_1) {
           $2_1 = $36_1;
           $9_1 = $46_1;
           $6_1 = $117_1;
           while (1) {
            $4_1 = HEAP32[$6_1 >> 2];
            block12 : {
             if (!$4_1) {
              $8_1 = 4;
              $19_1 = 0;
              break block12;
             }
             $19_1 = $4_1;
             $13_1 = $4_1 << 3;
             $8_1 = $25($13_1);
             if (!$8_1) {
              break block13
             }
            }
            HEAP32[$2_1 >> 2] = $19_1;
            HEAP32[$2_1 + 8 >> 2] = $4_1;
            HEAP32[$2_1 + 4 >> 2] = $8_1;
            $2_1 = $2_1 + 12 | 0;
            $6_1 = $6_1 + 56 | 0;
            $9_1 = $9_1 - 1 | 0;
            if ($9_1) {
             continue
            }
            break;
           };
           $87_1 = $46_1;
          }
          $2_1 = 0;
          HEAP32[$3_1 + 104 >> 2] = 0;
          HEAP32[$3_1 + 96 >> 2] = 0;
          HEAP32[$3_1 + 100 >> 2] = 0;
          $45($3_1 + 24 | 0, $3_1 + 96 | 0, $39_1);
          block14 : {
           if (!$39_1) {
            $78_1 = 4;
            $4_1 = 0;
            break block14;
           }
           $78_1 = $25($90_1);
           if (!$78_1) {
            break block15
           }
           $4_1 = $39_1;
          }
          $113_1 = $4_1;
          $112_1 = $93_1 + 1 | 0;
          $145($3_1 + 96 | 0, 0, 36);
          block16 : {
           while (1) {
            if (($2_1 | 0) == 36) {
             break block16
            }
            $4_1 = ($3_1 + 96 | 0) + $2_1 | 0;
            $2_1 = $2_1 + 4 | 0;
            if (!HEAP32[$4_1 >> 2]) {
             continue
            }
            break;
           };
           if (!$15_1) {
            break block17
           }
           $13_1 = $55($80_1);
           if (!$13_1) {
            break block18
           }
           $2_1 = $13_1;
           if ($15_1 >>> 0 >= 2) {
            $4_1 = $116_1;
            while (1) {
             $145($2_1, 0, 36);
             $2_1 = $2_1 + 36 | 0;
             $4_1 = $4_1 - 1 | 0;
             if ($4_1) {
              continue
             }
             break;
            };
           }
           $145($2_1, 0, 36);
           $19_1 = $15_1;
           break block19;
          }
          if (!$15_1) {
           break block17
          }
          $19_1 = $15_1;
          $13_1 = $25($80_1);
          if (!$13_1) {
           break block20
          }
          break block19;
         }
         $5($2_1);
         wasm2js_trap();
        }
        $5(4);
        wasm2js_trap();
       }
       $5(4);
       wasm2js_trap();
      }
      $5(4);
      wasm2js_trap();
     }
     $5(4);
     wasm2js_trap();
    }
    $13_1 = 4;
    $19_1 = 0;
   }
   $95_1 = 0;
   while (1) {
    $14_1 = HEAP32[$3_1 + 28 >> 2];
    $8_1 = HEAP32[$3_1 + 32 >> 2];
    if ($8_1) {
     $4_1 = Math_imul($8_1, 12);
     $2_1 = $14_1;
     while (1) {
      HEAP32[$2_1 + 8 >> 2] = 0;
      HEAP32[$2_1 >> 2] = 0;
      HEAP32[$2_1 + 4 >> 2] = 0;
      $2_1 = $2_1 + 12 | 0;
      $4_1 = $4_1 - 12 | 0;
      if ($4_1) {
       continue
      }
      break;
     };
    }
    block21 : {
     if (!$39_1) {
      break block21
     }
     if (!$90_1) {
      break block21
     }
     $145($78_1, 0, $90_1);
    }
    if ($100_1) {
     $4_1 = HEAP32[$3_1 + 20 >> 2];
     $6_1 = HEAP32[$3_1 + 16 >> 2];
     $2_1 = $99_1;
     while (1) {
      FUNCTION_TABLE[HEAP32[HEAP32[$2_1 + 4 >> 2] + 20 >> 2]](HEAP32[$2_1 >> 2], $79_1, $39_1, $6_1, $4_1, $14_1, $8_1, $78_1, $39_1);
      $2_1 = $2_1 + 8 | 0;
      if (($123_1 | 0) != ($2_1 | 0)) {
       continue
      }
      break;
     };
    }
    if ($39_1) {
     $9_1 = 0;
     $25_1 = HEAP32[$3_1 + 16 >> 2];
     $29_1 = HEAP32[$3_1 + 20 >> 2];
     $2_1 = $78_1;
     $6_1 = $115_1;
     $4_1 = 0;
     while (1) {
      block22 : {
       $27_1 = HEAP32[$2_1 >> 2];
       if (!$27_1) {
        break block22
       }
       if (!(HEAPF32[$6_1 >> 2] > Math_fround(0.0))) {
        break block22
       }
       block23 : {
        if ($4_1 >>> 0 < $8_1 >>> 0) {
         if ($4_1 >>> 0 >= $29_1 >>> 0) {
          break block23
         }
         $12_1 = $9_1 + $25_1 | 0;
         $0_1 = Math_fround($130_1 / Math_fround($27_1 >>> 0));
         $52_1 = $9_1 + $14_1 | 0;
         HEAPF32[$12_1 >> 2] = Math_fround($0_1 * HEAPF32[$52_1 >> 2]) + HEAPF32[$12_1 >> 2];
         $27_1 = $12_1 + 4 | 0;
         HEAPF32[$27_1 >> 2] = Math_fround($0_1 * HEAPF32[$52_1 + 4 >> 2]) + HEAPF32[$27_1 >> 2];
         $27_1 = $12_1 + 8 | 0;
         HEAPF32[$27_1 >> 2] = Math_fround($0_1 * HEAPF32[$52_1 + 8 >> 2]) + HEAPF32[$27_1 >> 2];
         break block22;
        }
        $9($4_1, $8_1, 1058580);
        wasm2js_trap();
       }
       $9($4_1, $29_1, 1058596);
       wasm2js_trap();
      }
      $4_1 = $4_1 + 1 | 0;
      $2_1 = $2_1 + 4 | 0;
      $6_1 = $6_1 + 36 | 0;
      $9_1 = $9_1 + 12 | 0;
      if (($97_1 | 0) != ($9_1 | 0)) {
       continue
      }
      break;
     };
    }
    block26 : {
     block24 : {
      block25 : {
       if ($15_1) {
        $6_1 = -1;
        $2_1 = 0;
        $4_1 = $13_1;
        while (1) {
         $14_1 = $3_1 + 96 | 0;
         $9_1 = $2_1 + $40_1 | 0;
         $43($14_1, $9_1 + 72 | 0, $9_1 + 124 | 0);
         $6_1 = $6_1 + 1 | 0;
         if (($15_1 | 0) == ($6_1 | 0)) {
          break block24
         }
         $144($4_1, $14_1, 36);
         $4_1 = $4_1 + 36 | 0;
         $2_1 = $2_1 + 144 | 0;
         if (($91_1 | 0) != ($2_1 | 0)) {
          continue
         }
         break;
        };
        $46($3_1 + 36 | 0, $15_1, $49_1, $55_1, $49_1);
        $47($3_1 + 48 | 0, $15_1, $47_1, $76_1, $47_1);
        $48($3_1 + 60 | 0, $55_1, $49_1, $40_1, $15_1, $13_1, $15_1, HEAP32[$3_1 + 40 >> 2], HEAP32[$3_1 + 44 >> 2]);
        $49($3_1 + 72 | 0, $76_1, $47_1, $40_1, $15_1, $13_1, $15_1, HEAP32[$3_1 + 52 >> 2], HEAP32[$3_1 + 56 >> 2]);
        break block25;
       }
       $46($3_1 + 36 | 0, 0, $49_1, $55_1, $49_1);
       $47($3_1 + 48 | 0, 0, $47_1, $76_1, $47_1);
       $48($3_1 + 60 | 0, $55_1, $49_1, $40_1, 0, $13_1, 0, HEAP32[$3_1 + 40 >> 2], HEAP32[$3_1 + 44 >> 2]);
       $49($3_1 + 72 | 0, $76_1, $47_1, $40_1, 0, $13_1, 0, HEAP32[$3_1 + 52 >> 2], HEAP32[$3_1 + 56 >> 2]);
      }
      if ($92_1) {
       break block26
      }
      $14_1 = HEAP32[$3_1 + 64 >> 2];
      $52_1 = HEAP32[$3_1 + 60 >> 2];
      block34 : {
       block33 : {
        block27 : {
         if (!$49_1) {
          break block27
         }
         $25_1 = $14_1 + Math_imul(HEAP32[$3_1 + 68 >> 2], 12) | 0;
         $27_1 = $14_1;
         $2_1 = $55_1;
         while (1) {
          if (($25_1 | 0) == ($27_1 | 0)) {
           break block27
          }
          HEAP32[$3_1 + 152 >> 2] = HEAP32[$27_1 + 8 >> 2];
          $4_1 = HEAP32[$27_1 + 4 >> 2];
          HEAP32[$3_1 + 144 >> 2] = HEAP32[$27_1 >> 2];
          HEAP32[$3_1 + 148 >> 2] = $4_1;
          block28 : {
           block31 : {
            block32 : {
             block30 : {
              block29 : {
               $6_1 = HEAP32[$2_1 + 4 >> 2];
               $4_1 = HEAP32[$2_1 >> 2];
               if ($6_1 >>> 0 <= $4_1 >>> 0) {
                if ($4_1 >>> 0 <= $6_1 >>> 0) {
                 break block28
                }
                if ($4_1 >>> 0 > $15_1 >>> 0) {
                 break block29
                }
                if (($4_1 | 0) == ($15_1 | 0)) {
                 break block30
                }
                break block31;
               }
               if ($6_1 >>> 0 > $15_1 >>> 0) {
                break block32
               }
               if (($6_1 | 0) != ($15_1 | 0)) {
                break block31
               }
               $9(0, 0, 1057988);
               wasm2js_trap();
              }
              $21(1058052, 19, 1057940);
              wasm2js_trap();
             }
             $9(0, 0, 1057956);
             wasm2js_trap();
            }
            $21(1058052, 19, 1057972);
            wasm2js_trap();
           }
           $11_1 = Math_imul($4_1, 144) + $40_1 | 0;
           $24_1 = HEAPF32[$11_1 + 120 >> 2];
           $12_1 = Math_imul($6_1, 144) + $40_1 | 0;
           $7_1 = HEAPF32[$12_1 + 120 >> 2];
           $5_1 = HEAPF32[$11_1 + 112 >> 2];
           $1_1 = HEAPF32[$12_1 + 112 >> 2];
           $28_1 = HEAPF32[$11_1 + 136 >> 2];
           $16_1 = HEAPF32[$2_1 + 8 >> 2];
           $65_1 = HEAPF32[$11_1 + 128 >> 2];
           $10_1 = HEAPF32[$2_1 + 16 >> 2];
           $0_1 = Math_fround(Math_fround($28_1 * $16_1) - Math_fround($65_1 * $10_1));
           $41_1 = Math_fround($0_1 + $0_1);
           $56_1 = HEAPF32[$11_1 + 132 >> 2];
           $23_1 = HEAPF32[$2_1 + 12 >> 2];
           $0_1 = Math_fround(Math_fround($56_1 * $10_1) - Math_fround($28_1 * $23_1));
           $66_1 = Math_fround($0_1 + $0_1);
           $57_1 = HEAPF32[$12_1 + 136 >> 2];
           $30_1 = HEAPF32[$2_1 + 20 >> 2];
           $42_1 = HEAPF32[$12_1 + 128 >> 2];
           $17_1 = HEAPF32[$2_1 + 28 >> 2];
           $0_1 = Math_fround(Math_fround($57_1 * $30_1) - Math_fround($42_1 * $17_1));
           $48_1 = Math_fround($0_1 + $0_1);
           $34_1 = HEAPF32[$12_1 + 132 >> 2];
           $20_1 = HEAPF32[$2_1 + 24 >> 2];
           $0_1 = Math_fround(Math_fround($34_1 * $17_1) - Math_fround($57_1 * $20_1));
           $22_1 = Math_fround($0_1 + $0_1);
           $21_1 = HEAPF32[$11_1 + 124 >> 2];
           $0_1 = Math_fround(Math_fround($65_1 * $23_1) - Math_fround($56_1 * $16_1));
           $26_1 = Math_fround($0_1 + $0_1);
           $67_1 = Math_fround(Math_fround($23_1 + Math_fround($21_1 * $41_1)) + Math_fround(Math_fround($28_1 * $66_1) - Math_fround($65_1 * $26_1)));
           $23_1 = HEAPF32[$12_1 + 124 >> 2];
           $0_1 = Math_fround(Math_fround($42_1 * $20_1) - Math_fround($34_1 * $30_1));
           $0_1 = Math_fround($0_1 + $0_1);
           $68_1 = Math_fround(Math_fround($20_1 + Math_fround($23_1 * $48_1)) + Math_fround(Math_fround($57_1 * $22_1) - Math_fround($42_1 * $0_1)));
           $20_1 = Math_fround(Math_fround($67_1 + HEAPF32[$11_1 + 116 >> 2]) - Math_fround($68_1 + HEAPF32[$12_1 + 116 >> 2]));
           HEAPF32[$3_1 + 100 >> 2] = $20_1;
           $69_1 = Math_fround(Math_fround($16_1 + Math_fround($21_1 * $66_1)) + Math_fround(Math_fround($56_1 * $26_1) - Math_fround($28_1 * $41_1)));
           $70_1 = Math_fround(Math_fround($30_1 + Math_fround($23_1 * $22_1)) + Math_fround(Math_fround($34_1 * $0_1) - Math_fround($57_1 * $48_1)));
           $1_1 = Math_fround(Math_fround($5_1 + $69_1) - Math_fround($1_1 + $70_1));
           HEAPF32[$3_1 + 96 >> 2] = $1_1;
           $71_1 = Math_fround(Math_fround($10_1 + Math_fround($21_1 * $26_1)) + Math_fround(Math_fround($65_1 * $41_1) - Math_fround($56_1 * $66_1)));
           $72_1 = Math_fround(Math_fround($17_1 + Math_fround($23_1 * $0_1)) + Math_fround(Math_fround($42_1 * $48_1) - Math_fround($34_1 * $22_1)));
           $0_1 = Math_fround(Math_fround($24_1 + $71_1) - Math_fround($7_1 + $72_1));
           HEAPF32[$3_1 + 104 >> 2] = $0_1;
           if (Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($1_1 * $1_1) + Math_fround($20_1 * $20_1)) + Math_fround($0_1 * $0_1)))) < Math_fround(1.000000013351432e-10)) {
            break block28
           }
           if ($4_1 >>> 0 >= $15_1 >>> 0) {
            break block33
           }
           if ($6_1 >>> 0 >= $15_1 >>> 0) {
            break block34
           }
           $8_1 = Math_imul($6_1, 36) + $13_1 | 0;
           $65_1 = HEAPF32[$8_1 + 32 >> 2];
           $41_1 = HEAPF32[$8_1 + 28 >> 2];
           $56_1 = HEAPF32[$8_1 + 24 >> 2];
           $66_1 = HEAPF32[$8_1 + 20 >> 2];
           $57_1 = HEAPF32[$8_1 + 16 >> 2];
           $42_1 = HEAPF32[$8_1 + 12 >> 2];
           $48_1 = HEAPF32[$8_1 + 8 >> 2];
           $34_1 = HEAPF32[$8_1 + 4 >> 2];
           $22_1 = HEAPF32[$8_1 >> 2];
           $29_1 = Math_imul($4_1, 36) + $13_1 | 0;
           $16_1 = HEAPF32[$29_1 + 32 >> 2];
           $10_1 = HEAPF32[$29_1 + 28 >> 2];
           $30_1 = HEAPF32[$29_1 + 24 >> 2];
           $17_1 = HEAPF32[$29_1 + 20 >> 2];
           $21_1 = HEAPF32[$29_1 + 16 >> 2];
           $26_1 = HEAPF32[$29_1 + 12 >> 2];
           $23_1 = HEAPF32[$29_1 + 8 >> 2];
           $20_1 = HEAPF32[$29_1 + 4 >> 2];
           $24_1 = HEAPF32[$29_1 >> 2];
           $58_1 = HEAPF32[$2_1 + 32 >> 2];
           $6_1 = 0;
           $9_1 = 0;
           while (1) {
            $0_1 = Math_fround(1.0);
            $1_1 = Math_fround(0.0);
            $18_1 = Math_fround(0.0);
            block37 : {
             block38 : {
              block36 : {
               switch ($9_1 | 0) {
               case 0:
                $1_1 = Math_fround(1.0);
                break block38;
               case 1:
                break block36;
               default:
                break block37;
               };
              }
              $18_1 = Math_fround(1.0);
              $1_1 = Math_fround(0.0);
             }
             $0_1 = Math_fround(0.0);
            }
            $32_1 = HEAPF32[$11_1 + 40 >> 2];
            $28_1 = Math_fround(Math_fround($67_1 * $0_1) - Math_fround($71_1 * $18_1));
            $7_1 = Math_fround(Math_fround($71_1 * $1_1) - Math_fround($0_1 * $69_1));
            $5_1 = Math_fround(Math_fround($18_1 * $69_1) - Math_fround($67_1 * $1_1));
            $35_1 = Math_fround($32_1 + Math_fround(Math_fround(Math_fround($28_1 * Math_fround(Math_fround(Math_fround($28_1 * $24_1) + Math_fround($20_1 * $7_1)) + Math_fround($5_1 * $23_1))) + Math_fround($7_1 * Math_fround(Math_fround(Math_fround($28_1 * $26_1) + Math_fround($7_1 * $21_1)) + Math_fround($5_1 * $17_1)))) + Math_fround($5_1 * Math_fround(Math_fround(Math_fround($28_1 * $30_1) + Math_fround($7_1 * $10_1)) + Math_fround($5_1 * $16_1)))));
            $73_1 = HEAPF32[$12_1 + 40 >> 2];
            $28_1 = Math_fround(Math_fround($68_1 * $0_1) - Math_fround($72_1 * $18_1));
            $7_1 = Math_fround(Math_fround($72_1 * $1_1) - Math_fround($0_1 * $70_1));
            $5_1 = Math_fround(Math_fround($18_1 * $70_1) - Math_fround($68_1 * $1_1));
            $7_1 = Math_fround($35_1 + Math_fround($73_1 + Math_fround(Math_fround(Math_fround($28_1 * Math_fround(Math_fround(Math_fround($28_1 * $22_1) + Math_fround($34_1 * $7_1)) + Math_fround($5_1 * $48_1))) + Math_fround($7_1 * Math_fround(Math_fround(Math_fround($28_1 * $42_1) + Math_fround($7_1 * $57_1)) + Math_fround($5_1 * $66_1)))) + Math_fround($5_1 * Math_fround(Math_fround(Math_fround($28_1 * $56_1) + Math_fround($7_1 * $41_1)) + Math_fround($5_1 * $65_1))))));
            block39 : {
             if ($7_1 < Math_fround(9.999999682655225e-21)) {
              break block39
             }
             $4_1 = ($2_1 + $6_1 | 0) + 36 | 0;
             $5_1 = HEAPF32[$4_1 >> 2];
             $7_1 = Math_fround(Math_fround(Math_fround(Math_fround(-HEAPF32[($3_1 + 96 | 0) + $6_1 >> 2]) - Math_fround($58_1 * $5_1)) - HEAPF32[($3_1 + 144 | 0) + $6_1 >> 2]) / Math_fround($7_1 + $58_1));
             HEAPF32[$4_1 >> 2] = $5_1 + $7_1;
             $35_1 = Math_fround($0_1 * $7_1);
             $37_1 = Math_fround($18_1 * $7_1);
             $38_1 = Math_fround($1_1 * $7_1);
             if ($32_1 > Math_fround(0.0)) {
              HEAPF32[$11_1 + 120 >> 2] = Math_fround($32_1 * $35_1) + HEAPF32[$11_1 + 120 >> 2];
              HEAPF32[$11_1 + 116 >> 2] = Math_fround($32_1 * $37_1) + HEAPF32[$11_1 + 116 >> 2];
              HEAPF32[$11_1 + 112 >> 2] = Math_fround($32_1 * $38_1) + HEAPF32[$11_1 + 112 >> 2];
              $18_1 = Math_fround(0.0);
              $74_1 = Math_fround(1.0);
              $75_1 = Math_fround(0.0);
              $0_1 = Math_fround(0.0);
              $43_1 = HEAPF32[$11_1 + 124 >> 2];
              $7_1 = Math_fround(Math_fround($67_1 * $35_1) - Math_fround($71_1 * $37_1));
              $5_1 = Math_fround(Math_fround($71_1 * $38_1) - Math_fround($69_1 * $35_1));
              $1_1 = Math_fround(Math_fround($69_1 * $37_1) - Math_fround($67_1 * $38_1));
              $50_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 * HEAPF32[$29_1 >> 2]) + Math_fround($5_1 * HEAPF32[$29_1 + 4 >> 2])) + Math_fround($1_1 * HEAPF32[$29_1 + 8 >> 2])) * Math_fround(.5));
              $44_1 = HEAPF32[$11_1 + 128 >> 2];
              $51_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 * HEAPF32[$29_1 + 12 >> 2]) + Math_fround($5_1 * HEAPF32[$29_1 + 16 >> 2])) + Math_fround($1_1 * HEAPF32[$29_1 + 20 >> 2])) * Math_fround(.5));
              $45_1 = HEAPF32[$11_1 + 132 >> 2];
              $1_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 * HEAPF32[$29_1 + 24 >> 2]) + Math_fround($5_1 * HEAPF32[$29_1 + 28 >> 2])) + Math_fround($1_1 * HEAPF32[$29_1 + 32 >> 2])) * Math_fround(.5));
              $5_1 = HEAPF32[$11_1 + 136 >> 2];
              $32_1 = Math_fround($43_1 + Math_fround(Math_fround(Math_fround(Math_fround($43_1 * Math_fround(0.0)) - Math_fround($50_1 * $44_1)) - Math_fround($51_1 * $45_1)) - Math_fround($1_1 * $5_1)));
              $28_1 = Math_fround($44_1 + Math_fround(Math_fround(Math_fround(Math_fround($50_1 * $43_1) + Math_fround($44_1 * Math_fround(0.0))) + Math_fround($51_1 * $5_1)) - Math_fround($1_1 * $45_1)));
              $7_1 = Math_fround($45_1 + Math_fround(Math_fround($1_1 * $44_1) + Math_fround(Math_fround($51_1 * $43_1) + Math_fround(Math_fround($45_1 * Math_fround(0.0)) - Math_fround($50_1 * $5_1)))));
              $5_1 = Math_fround($5_1 + Math_fround(Math_fround($43_1 * $1_1) + Math_fround(Math_fround(Math_fround($50_1 * $45_1) + Math_fround($5_1 * Math_fround(0.0))) - Math_fround($51_1 * $44_1))));
              $1_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($32_1 * $32_1) + Math_fround($28_1 * $28_1)) + Math_fround($7_1 * $7_1)) + Math_fround($5_1 * $5_1))));
              if (!($1_1 < Math_fround(9.999999960041972e-13))) {
               $1_1 = Math_fround(Math_fround(1.0) / $1_1);
               $0_1 = Math_fround($5_1 * $1_1);
               $18_1 = Math_fround($28_1 * $1_1);
               $74_1 = Math_fround($32_1 * $1_1);
               $75_1 = Math_fround($7_1 * $1_1);
              }
              HEAPF32[$11_1 + 136 >> 2] = $0_1;
              HEAPF32[$11_1 + 132 >> 2] = $75_1;
              HEAPF32[$11_1 + 128 >> 2] = $18_1;
              HEAPF32[$11_1 + 124 >> 2] = $74_1;
             }
             if (!($73_1 > Math_fround(0.0))) {
              break block39
             }
             HEAPF32[$12_1 + 120 >> 2] = HEAPF32[$12_1 + 120 >> 2] - Math_fround($35_1 * $73_1);
             HEAPF32[$12_1 + 116 >> 2] = HEAPF32[$12_1 + 116 >> 2] - Math_fround($37_1 * $73_1);
             HEAPF32[$12_1 + 112 >> 2] = HEAPF32[$12_1 + 112 >> 2] - Math_fround($38_1 * $73_1);
             $18_1 = Math_fround(0.0);
             $74_1 = Math_fround(1.0);
             $75_1 = Math_fround(0.0);
             $0_1 = Math_fround(0.0);
             $43_1 = HEAPF32[$12_1 + 124 >> 2];
             $7_1 = Math_fround(Math_fround($68_1 * $35_1) - Math_fround($72_1 * $37_1));
             $5_1 = Math_fround(Math_fround($72_1 * $38_1) - Math_fround($70_1 * $35_1));
             $1_1 = Math_fround(Math_fround($70_1 * $37_1) - Math_fround($68_1 * $38_1));
             $50_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 * HEAPF32[$8_1 >> 2]) + Math_fround($5_1 * HEAPF32[$8_1 + 4 >> 2])) + Math_fround($1_1 * HEAPF32[$8_1 + 8 >> 2])) * Math_fround(-.5));
             $44_1 = HEAPF32[$12_1 + 128 >> 2];
             $51_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 * HEAPF32[$8_1 + 12 >> 2]) + Math_fround($5_1 * HEAPF32[$8_1 + 16 >> 2])) + Math_fround($1_1 * HEAPF32[$8_1 + 20 >> 2])) * Math_fround(-.5));
             $45_1 = HEAPF32[$12_1 + 132 >> 2];
             $1_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 * HEAPF32[$8_1 + 24 >> 2]) + Math_fround($5_1 * HEAPF32[$8_1 + 28 >> 2])) + Math_fround($1_1 * HEAPF32[$8_1 + 32 >> 2])) * Math_fround(-.5));
             $5_1 = HEAPF32[$12_1 + 136 >> 2];
             $32_1 = Math_fround($43_1 + Math_fround(Math_fround(Math_fround(Math_fround($43_1 * Math_fround(0.0)) - Math_fround($50_1 * $44_1)) - Math_fround($51_1 * $45_1)) - Math_fround($1_1 * $5_1)));
             $28_1 = Math_fround($44_1 + Math_fround(Math_fround(Math_fround(Math_fround($50_1 * $43_1) + Math_fround($44_1 * Math_fround(0.0))) + Math_fround($51_1 * $5_1)) - Math_fround($1_1 * $45_1)));
             $7_1 = Math_fround($45_1 + Math_fround(Math_fround($1_1 * $44_1) + Math_fround(Math_fround($51_1 * $43_1) + Math_fround(Math_fround($45_1 * Math_fround(0.0)) - Math_fround($50_1 * $5_1)))));
             $5_1 = Math_fround($5_1 + Math_fround(Math_fround($43_1 * $1_1) + Math_fround(Math_fround(Math_fround($50_1 * $45_1) + Math_fround($5_1 * Math_fround(0.0))) - Math_fround($51_1 * $44_1))));
             $1_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($32_1 * $32_1) + Math_fround($28_1 * $28_1)) + Math_fround($7_1 * $7_1)) + Math_fround($5_1 * $5_1))));
             if (!($1_1 < Math_fround(9.999999960041972e-13))) {
              $1_1 = Math_fround(Math_fround(1.0) / $1_1);
              $0_1 = Math_fround($5_1 * $1_1);
              $74_1 = Math_fround($32_1 * $1_1);
              $18_1 = Math_fround($28_1 * $1_1);
              $75_1 = Math_fround($7_1 * $1_1);
             }
             HEAPF32[$12_1 + 136 >> 2] = $0_1;
             HEAPF32[$12_1 + 132 >> 2] = $75_1;
             HEAPF32[$12_1 + 128 >> 2] = $18_1;
             HEAPF32[$12_1 + 124 >> 2] = $74_1;
            }
            $6_1 = $6_1 + 4 | 0;
            $9_1 = $9_1 + 1 | 0;
            if (($9_1 | 0) != 3) {
             continue
            }
            break;
           };
          }
          $27_1 = $27_1 + 12 | 0;
          $2_1 = $2_1 + 48 | 0;
          if (($125_1 | 0) != ($2_1 | 0)) {
           continue
          }
          break;
         };
        }
        block40 : {
         if (!$52_1) {
          $4_1 = $3_1 + 96 | 0;
          $2_1 = 0;
          break block40;
         }
         HEAP32[$3_1 + 96 >> 2] = 4;
         $4_1 = $3_1 + 144 | 0;
         $2_1 = Math_imul($52_1, 12);
        }
        HEAP32[$4_1 >> 2] = $2_1;
        if (!HEAP32[$3_1 + 96 >> 2]) {
         break block26
        }
        $2_1 = HEAP32[$3_1 + 144 >> 2];
        if (!$2_1) {
         break block26
        }
        $1($14_1, $2_1);
        break block26;
       }
       $9($4_1, $15_1, 1058004);
       wasm2js_trap();
      }
      $9($6_1, $15_1, 1058020);
      wasm2js_trap();
     }
     $9($15_1, $15_1, 1058564);
     wasm2js_trap();
    }
    $27_1 = HEAP32[$3_1 + 76 >> 2];
    $52_1 = HEAP32[$3_1 + 72 >> 2];
    block57 : {
     block47 : {
      block48 : {
       block49 : {
        block41 : {
         if (!$47_1) {
          break block41
         }
         $25_1 = $27_1 + Math_imul(HEAP32[$3_1 + 80 >> 2], 12) | 0;
         $4_1 = $27_1;
         $8_1 = $76_1;
         while (1) {
          if (($4_1 | 0) == ($25_1 | 0)) {
           break block41
          }
          $65_1 = HEAPF32[$4_1 + 8 >> 2];
          $41_1 = HEAPF32[$4_1 + 4 >> 2];
          $30_1 = HEAPF32[$4_1 >> 2];
          block42 : {
           block45 : {
            block46 : {
             block44 : {
              block43 : {
               $6_1 = HEAP32[$8_1 + 4 >> 2];
               $2_1 = HEAP32[$8_1 >> 2];
               if ($6_1 >>> 0 <= $2_1 >>> 0) {
                if ($2_1 >>> 0 <= $6_1 >>> 0) {
                 break block42
                }
                if ($2_1 >>> 0 > $15_1 >>> 0) {
                 break block43
                }
                if (($2_1 | 0) == ($15_1 | 0)) {
                 break block44
                }
                break block45;
               }
               if ($6_1 >>> 0 > $15_1 >>> 0) {
                break block46
               }
               if (($6_1 | 0) != ($15_1 | 0)) {
                break block45
               }
               $9(0, 0, 1058112);
               wasm2js_trap();
              }
              $21(1058052, 19, 1058064);
              wasm2js_trap();
             }
             $9(0, 0, 1058080);
             wasm2js_trap();
            }
            $21(1058052, 19, 1058096);
            wasm2js_trap();
           }
           $11_1 = Math_imul($2_1, 144) + $40_1 | 0;
           $58_1 = HEAPF32[$11_1 + 124 >> 2];
           $32_1 = HEAPF32[$11_1 + 132 >> 2];
           $23_1 = HEAPF32[$8_1 + 16 >> 2];
           $42_1 = HEAPF32[$11_1 + 136 >> 2];
           $20_1 = HEAPF32[$8_1 + 12 >> 2];
           $0_1 = Math_fround(Math_fround($32_1 * $23_1) - Math_fround($42_1 * $20_1));
           $28_1 = Math_fround($0_1 + $0_1);
           $48_1 = HEAPF32[$11_1 + 128 >> 2];
           $1_1 = HEAPF32[$8_1 + 8 >> 2];
           $0_1 = Math_fround(Math_fround($48_1 * $20_1) - Math_fround($32_1 * $1_1));
           $34_1 = Math_fround($0_1 + $0_1);
           $31_1 = Math_imul($6_1, 144) + $40_1 | 0;
           $22_1 = HEAPF32[$31_1 + 124 >> 2];
           $16_1 = HEAPF32[$31_1 + 132 >> 2];
           $24_1 = HEAPF32[$8_1 + 28 >> 2];
           $10_1 = HEAPF32[$31_1 + 136 >> 2];
           $7_1 = HEAPF32[$8_1 + 24 >> 2];
           $0_1 = Math_fround(Math_fround($16_1 * $24_1) - Math_fround($10_1 * $7_1));
           $17_1 = Math_fround($0_1 + $0_1);
           $21_1 = HEAPF32[$31_1 + 128 >> 2];
           $5_1 = HEAPF32[$8_1 + 20 >> 2];
           $0_1 = Math_fround(Math_fround($21_1 * $7_1) - Math_fround($16_1 * $5_1));
           $26_1 = Math_fround($0_1 + $0_1);
           $18_1 = Math_fround($1_1 + Math_fround($58_1 * $28_1));
           $0_1 = Math_fround(Math_fround($42_1 * $1_1) - Math_fround($48_1 * $23_1));
           $1_1 = Math_fround($0_1 + $0_1);
           $59_1 = Math_fround($18_1 + Math_fround(Math_fround($32_1 * $34_1) - Math_fround($42_1 * $1_1)));
           $56_1 = HEAPF32[$11_1 + 112 >> 2];
           $0_1 = Math_fround(Math_fround($10_1 * $5_1) - Math_fround($21_1 * $24_1));
           $0_1 = Math_fround($0_1 + $0_1);
           $60_1 = Math_fround(Math_fround($5_1 + Math_fround($22_1 * $17_1)) + Math_fround(Math_fround($16_1 * $26_1) - Math_fround($10_1 * $0_1)));
           $66_1 = HEAPF32[$8_1 + 32 >> 2];
           $61_1 = Math_fround(Math_fround($20_1 + Math_fround($58_1 * $1_1)) + Math_fround(Math_fround($42_1 * $28_1) - Math_fround($48_1 * $34_1)));
           $57_1 = HEAPF32[$11_1 + 116 >> 2];
           $62_1 = Math_fround(Math_fround($7_1 + Math_fround($22_1 * $0_1)) + Math_fround(Math_fround($10_1 * $17_1) - Math_fround($21_1 * $26_1)));
           $42_1 = HEAPF32[$8_1 + 36 >> 2];
           $63_1 = Math_fround(Math_fround($23_1 + Math_fround($58_1 * $34_1)) + Math_fround(Math_fround($48_1 * $1_1) - Math_fround($32_1 * $28_1)));
           $48_1 = HEAPF32[$11_1 + 120 >> 2];
           $64_1 = Math_fround(Math_fround($24_1 + Math_fround($22_1 * $26_1)) + Math_fround(Math_fround($21_1 * $0_1) - Math_fround($16_1 * $17_1)));
           $34_1 = HEAPF32[$8_1 + 40 >> 2];
           $17_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($59_1 + $56_1) - Math_fround($60_1 + HEAPF32[$31_1 + 112 >> 2])) * $66_1) + Math_fround(Math_fround(Math_fround($61_1 + $57_1) - Math_fround($62_1 + HEAPF32[$31_1 + 116 >> 2])) * $42_1)) + Math_fround(Math_fround(Math_fround($63_1 + $48_1) - Math_fround($64_1 + HEAPF32[$31_1 + 120 >> 2])) * $34_1));
           if ($17_1 >= Math_fround(0.0)) {
            break block42
           }
           if ($2_1 >>> 0 >= $15_1 >>> 0) {
            break block47
           }
           if ($6_1 >>> 0 >= $15_1 >>> 0) {
            break block48
           }
           $12_1 = Math_imul($2_1, 36) + $13_1 | 0;
           HEAP32[$3_1 + 84 >> 2] = $8_1 + 32;
           HEAP32[$3_1 + 92 >> 2] = $8_1 + 56;
           HEAP32[$3_1 + 88 >> 2] = $8_1 + 44;
           $2_1 = 0;
           while (1) {
            $14_1 = $3_1 + 96 | 0;
            $9_1 = $14_1 + $2_1 | 0;
            HEAP32[$9_1 + 8 >> 2] = 0;
            HEAP32[$9_1 >> 2] = 0;
            HEAP32[$9_1 + 4 >> 2] = 0;
            $2_1 = $2_1 + 12 | 0;
            if (($2_1 | 0) != 36) {
             continue
            }
            break;
           };
           $29_1 = Math_imul($6_1, 36) + $13_1 | 0;
           $74_1 = HEAPF32[$29_1 + 32 >> 2];
           $75_1 = HEAPF32[$29_1 + 28 >> 2];
           $67_1 = HEAPF32[$29_1 + 24 >> 2];
           $68_1 = HEAPF32[$29_1 + 20 >> 2];
           $69_1 = HEAPF32[$29_1 + 16 >> 2];
           $70_1 = HEAPF32[$29_1 + 12 >> 2];
           $71_1 = HEAPF32[$29_1 + 8 >> 2];
           $72_1 = HEAPF32[$29_1 + 4 >> 2];
           $21_1 = HEAPF32[$29_1 >> 2];
           $81_1 = HEAPF32[$31_1 + 40 >> 2];
           $73_1 = HEAPF32[$12_1 + 32 >> 2];
           $43_1 = HEAPF32[$12_1 + 28 >> 2];
           $44_1 = HEAPF32[$12_1 + 24 >> 2];
           $45_1 = HEAPF32[$12_1 + 20 >> 2];
           $50_1 = HEAPF32[$12_1 + 16 >> 2];
           $51_1 = HEAPF32[$12_1 + 12 >> 2];
           $58_1 = HEAPF32[$12_1 + 8 >> 2];
           $32_1 = HEAPF32[$12_1 + 4 >> 2];
           $26_1 = HEAPF32[$12_1 >> 2];
           $82_1 = HEAPF32[$11_1 + 40 >> 2];
           $9_1 = 0;
           $6_1 = $14_1;
           while (1) {
            $2_1 = HEAP32[($3_1 + 84 | 0) + ($9_1 << 2) >> 2];
            $54_1 = HEAPF32[$2_1 + 4 >> 2];
            $35_1 = HEAPF32[$2_1 >> 2];
            $23_1 = Math_fround(Math_fround($54_1 * $60_1) - Math_fround($62_1 * $35_1));
            $37_1 = HEAPF32[$2_1 + 8 >> 2];
            $20_1 = Math_fround(Math_fround($64_1 * $35_1) - Math_fround($37_1 * $60_1));
            $24_1 = Math_fround(Math_fround($62_1 * $37_1) - Math_fround($64_1 * $54_1));
            $7_1 = Math_fround(Math_fround($54_1 * $59_1) - Math_fround($61_1 * $35_1));
            $5_1 = Math_fround(Math_fround($63_1 * $35_1) - Math_fround($37_1 * $59_1));
            $1_1 = Math_fround(Math_fround($61_1 * $37_1) - Math_fround($63_1 * $54_1));
            $2_1 = 0;
            while (1) {
             $14_1 = HEAP32[($3_1 + 84 | 0) + $2_1 >> 2];
             $38_1 = HEAPF32[$14_1 + 8 >> 2];
             $18_1 = HEAPF32[$14_1 + 4 >> 2];
             $28_1 = HEAPF32[$14_1 >> 2];
             $0_1 = Math_fround(Math_fround($37_1 * $38_1) + Math_fround(Math_fround($54_1 * $18_1) + Math_fround($35_1 * $28_1)));
             $22_1 = Math_fround(Math_fround($61_1 * $38_1) - Math_fround($63_1 * $18_1));
             $16_1 = Math_fround(Math_fround($63_1 * $28_1) - Math_fround($59_1 * $38_1));
             $10_1 = Math_fround(Math_fround($59_1 * $18_1) - Math_fround($61_1 * $28_1));
             $22_1 = Math_fround(Math_fround($82_1 * $0_1) + Math_fround(Math_fround(Math_fround($1_1 * Math_fround(Math_fround(Math_fround($26_1 * $22_1) + Math_fround($32_1 * $16_1)) + Math_fround($10_1 * $58_1))) + Math_fround($5_1 * Math_fround(Math_fround(Math_fround($22_1 * $51_1) + Math_fround($16_1 * $50_1)) + Math_fround($10_1 * $45_1)))) + Math_fround($7_1 * Math_fround(Math_fround(Math_fround($22_1 * $44_1) + Math_fround($16_1 * $43_1)) + Math_fround($10_1 * $73_1)))));
             $53_1 = Math_fround($81_1 * $0_1);
             $16_1 = Math_fround(Math_fround($62_1 * $38_1) - Math_fround($64_1 * $18_1));
             $10_1 = Math_fround(Math_fround($64_1 * $28_1) - Math_fround($60_1 * $38_1));
             $0_1 = Math_fround(Math_fround($60_1 * $18_1) - Math_fround($62_1 * $28_1));
             HEAPF32[$2_1 + $6_1 >> 2] = $22_1 + Math_fround($53_1 + Math_fround(Math_fround(Math_fround($24_1 * Math_fround(Math_fround(Math_fround($21_1 * $16_1) + Math_fround($72_1 * $10_1)) + Math_fround($0_1 * $71_1))) + Math_fround($20_1 * Math_fround(Math_fround(Math_fround($16_1 * $70_1) + Math_fround($10_1 * $69_1)) + Math_fround($0_1 * $68_1)))) + Math_fround($23_1 * Math_fround(Math_fround(Math_fround($16_1 * $67_1) + Math_fround($10_1 * $75_1)) + Math_fround($0_1 * $74_1)))));
             $2_1 = $2_1 + 4 | 0;
             if (($2_1 | 0) != 12) {
              continue
             }
             break;
            };
            $6_1 = $6_1 + 12 | 0;
            $9_1 = $9_1 + 1 | 0;
            if (($9_1 | 0) != 3) {
             continue
            }
            break;
           };
           $83_1 = HEAPF32[$3_1 + 104 >> 2];
           $88_1 = HEAPF32[$3_1 + 124 >> 2];
           $54_1 = HEAPF32[$3_1 + 108 >> 2];
           $35_1 = Math_fround(HEAPF32[$3_1 + 112 >> 2] + Math_fround(9.999999974752427e-07));
           $37_1 = HEAPF32[$3_1 + 120 >> 2];
           $1_1 = Math_fround(Math_fround($88_1 * $54_1) - Math_fround($35_1 * $37_1));
           $84_1 = Math_fround(HEAPF32[$3_1 + 96 >> 2] + Math_fround(9.999999974752427e-07));
           $38_1 = Math_fround(HEAPF32[$3_1 + 128 >> 2] + Math_fround(9.999999974752427e-07));
           $18_1 = HEAPF32[$3_1 + 116 >> 2];
           $22_1 = Math_fround(Math_fround($35_1 * $38_1) - Math_fround($18_1 * $88_1));
           $85_1 = HEAPF32[$3_1 + 100 >> 2];
           $16_1 = Math_fround($38_1 * $54_1);
           $10_1 = Math_fround($18_1 * $37_1);
           $0_1 = Math_fround(Math_fround($83_1 * $1_1) + Math_fround(Math_fround($84_1 * $22_1) - Math_fround($85_1 * Math_fround($16_1 - $10_1))));
           if (Math_fround(Math_abs($0_1)) < Math_fround(9.999999960041972e-13)) {
            break block42
           }
           $28_1 = Math_fround(Math_fround(-$17_1) - $30_1);
           $53_1 = Math_fround(Math_fround(1.0) / $0_1);
           $133_1 = Math_fround($28_1 * Math_fround($1_1 * $53_1));
           $20_1 = HEAPF32[$11_1 + 64 >> 2];
           $1_1 = HEAPF32[$11_1 + 68 >> 2];
           $24_1 = HEAPF32[$31_1 + 64 >> 2];
           $0_1 = HEAPF32[$31_1 + 68 >> 2];
           $7_1 = Math_fround(Math_fround(HEAPF32[$11_1 + 28 >> 2] + Math_fround(Math_fround($63_1 * $20_1) - Math_fround($61_1 * $1_1))) - Math_fround(HEAPF32[$31_1 + 28 >> 2] + Math_fround(Math_fround($64_1 * $24_1) - Math_fround($62_1 * $0_1))));
           $30_1 = HEAPF32[$8_1 + 44 >> 2];
           $5_1 = HEAPF32[$11_1 + 60 >> 2];
           $17_1 = Math_fround($60_1 * $0_1);
           $0_1 = HEAPF32[$31_1 + 60 >> 2];
           $1_1 = Math_fround(Math_fround(HEAPF32[$11_1 + 32 >> 2] + Math_fround(Math_fround($59_1 * $1_1) - Math_fround($63_1 * $5_1))) - Math_fround(HEAPF32[$31_1 + 32 >> 2] + Math_fround($17_1 - Math_fround($64_1 * $0_1))));
           $17_1 = HEAPF32[$8_1 + 48 >> 2];
           $0_1 = Math_fround(Math_fround(Math_fround(Math_fround($61_1 * $5_1) - Math_fround($59_1 * $20_1)) + HEAPF32[$11_1 + 36 >> 2]) - Math_fround(Math_fround(Math_fround($62_1 * $0_1) - Math_fround($60_1 * $24_1)) + HEAPF32[$31_1 + 36 >> 2]));
           $21_1 = HEAPF32[$8_1 + 52 >> 2];
           $5_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 * $30_1) + Math_fround($1_1 * $17_1)) + Math_fround($0_1 * $21_1)) - $41_1);
           $26_1 = HEAPF32[$8_1 + 56 >> 2];
           $23_1 = HEAPF32[$8_1 + 60 >> 2];
           $20_1 = HEAPF32[$8_1 + 64 >> 2];
           $1_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 * $26_1) + Math_fround($1_1 * $23_1)) + Math_fround($0_1 * $20_1)) - $65_1);
           $24_1 = HEAPF32[$8_1 + 80 >> 2];
           $0_1 = Math_fround(Math_fround(Math_fround($133_1 + Math_fround($5_1 * Math_fround(Math_fround(Math_fround($85_1 * $37_1) - Math_fround($84_1 * $88_1)) * $53_1))) + Math_fround($1_1 * Math_fround(Math_fround(Math_fround($84_1 * $35_1) - Math_fround($85_1 * $54_1)) * $53_1))) + $24_1);
           HEAPF32[$8_1 + 80 >> 2] = $0_1;
           $7_1 = HEAPF32[$8_1 + 76 >> 2];
           $10_1 = Math_fround(Math_fround(Math_fround(Math_fround($28_1 * Math_fround(Math_fround($10_1 - $16_1) * $53_1)) + Math_fround($5_1 * Math_fround(Math_fround(Math_fround($84_1 * $38_1) - Math_fround($37_1 * $83_1)) * $53_1))) + Math_fround($1_1 * Math_fround(Math_fround(Math_fround($54_1 * $83_1) - Math_fround($84_1 * $18_1)) * $53_1))) + $7_1);
           HEAPF32[$8_1 + 76 >> 2] = $10_1;
           $1_1 = Math_fround(Math_fround(Math_fround($28_1 * Math_fround($22_1 * $53_1)) + Math_fround($5_1 * Math_fround(Math_fround(Math_fround($88_1 * $83_1) - Math_fround($38_1 * $85_1)) * $53_1))) + Math_fround($1_1 * Math_fround(Math_fround(Math_fround($18_1 * $85_1) - Math_fround($35_1 * $83_1)) * $53_1)));
           $5_1 = HEAPF32[$8_1 + 72 >> 2];
           $18_1 = Math_fround($1_1 + $5_1);
           HEAPF32[$8_1 + 72 >> 2] = $18_1;
           if ($18_1 < Math_fround(0.0)) {
            HEAP32[$8_1 + 72 >> 2] = 0;
            $18_1 = Math_fround(0.0);
           }
           $22_1 = Math_fround($128_1 * $18_1);
           $16_1 = Math_fround(-$22_1);
           if (!($22_1 >= Math_fround(0.0))) {
            break block49
           }
           $0_1 = $0_1 < $16_1 ? $16_1 : $0_1;
           $1_1 = $0_1 > $22_1 ? $22_1 : $0_1;
           HEAPF32[$8_1 + 80 >> 2] = $1_1;
           $0_1 = $10_1 < $16_1 ? $16_1 : $10_1;
           $0_1 = $0_1 > $22_1 ? $22_1 : $0_1;
           HEAPF32[$8_1 + 76 >> 2] = $0_1;
           $10_1 = Math_fround($18_1 - $5_1);
           $5_1 = Math_fround($0_1 - $7_1);
           $0_1 = Math_fround($1_1 - $24_1);
           $41_1 = Math_fround(Math_fround($10_1 * $34_1) + Math_fround(Math_fround($5_1 * $21_1) + Math_fround($0_1 * $20_1)));
           $34_1 = Math_fround(Math_fround($10_1 * $42_1) + Math_fround(Math_fround($5_1 * $17_1) + Math_fround($0_1 * $23_1)));
           $22_1 = Math_fround(Math_fround($10_1 * $66_1) + Math_fround(Math_fround($5_1 * $30_1) + Math_fround($0_1 * $26_1)));
           if ($82_1 > Math_fround(0.0)) {
            HEAPF32[$11_1 + 120 >> 2] = Math_fround($82_1 * $41_1) + $48_1;
            HEAPF32[$11_1 + 116 >> 2] = Math_fround($82_1 * $34_1) + $57_1;
            HEAPF32[$11_1 + 112 >> 2] = Math_fround($82_1 * $22_1) + $56_1;
            $16_1 = Math_fround(0.0);
            $1_1 = Math_fround(1.0);
            $18_1 = Math_fround(0.0);
            $23_1 = Math_fround(0.0);
            $10_1 = HEAPF32[$11_1 + 124 >> 2];
            $7_1 = Math_fround(Math_fround($61_1 * $41_1) - Math_fround($63_1 * $34_1));
            $5_1 = Math_fround(Math_fround($63_1 * $22_1) - Math_fround($59_1 * $41_1));
            $0_1 = Math_fround(Math_fround($59_1 * $34_1) - Math_fround($61_1 * $22_1));
            $21_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 * HEAPF32[$12_1 >> 2]) + Math_fround($5_1 * $32_1)) + Math_fround($0_1 * $58_1)) * Math_fround(.5));
            $30_1 = HEAPF32[$11_1 + 128 >> 2];
            $26_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 * $51_1) + Math_fround($5_1 * $50_1)) + Math_fround($0_1 * $45_1)) * Math_fround(.5));
            $17_1 = HEAPF32[$11_1 + 132 >> 2];
            $0_1 = Math_fround(Math_fround(Math_fround(Math_fround($7_1 * $44_1) + Math_fround($5_1 * $43_1)) + Math_fround($0_1 * $73_1)) * Math_fround(.5));
            $5_1 = HEAPF32[$11_1 + 136 >> 2];
            $20_1 = Math_fround($10_1 + Math_fround(Math_fround(Math_fround(Math_fround($10_1 * Math_fround(0.0)) - Math_fround($21_1 * $30_1)) - Math_fround($26_1 * $17_1)) - Math_fround($0_1 * $5_1)));
            $24_1 = Math_fround($30_1 + Math_fround(Math_fround(Math_fround(Math_fround($21_1 * $10_1) + Math_fround($30_1 * Math_fround(0.0))) + Math_fround($26_1 * $5_1)) - Math_fround($0_1 * $17_1)));
            $7_1 = Math_fround($17_1 + Math_fround(Math_fround($0_1 * $30_1) + Math_fround(Math_fround($26_1 * $10_1) + Math_fround(Math_fround($17_1 * Math_fround(0.0)) - Math_fround($21_1 * $5_1)))));
            $5_1 = Math_fround($5_1 + Math_fround(Math_fround($10_1 * $0_1) + Math_fround(Math_fround(Math_fround($21_1 * $17_1) + Math_fround($5_1 * Math_fround(0.0))) - Math_fround($26_1 * $30_1))));
            $0_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($20_1 * $20_1) + Math_fround($24_1 * $24_1)) + Math_fround($7_1 * $7_1)) + Math_fround($5_1 * $5_1))));
            if (!($0_1 < Math_fround(9.999999960041972e-13))) {
             $0_1 = Math_fround(Math_fround(1.0) / $0_1);
             $23_1 = Math_fround($5_1 * $0_1);
             $16_1 = Math_fround($24_1 * $0_1);
             $18_1 = Math_fround($7_1 * $0_1);
             $1_1 = Math_fround($20_1 * $0_1);
            }
            HEAPF32[$11_1 + 136 >> 2] = $23_1;
            HEAPF32[$11_1 + 132 >> 2] = $18_1;
            HEAPF32[$11_1 + 128 >> 2] = $16_1;
            HEAPF32[$11_1 + 124 >> 2] = $1_1;
           }
           if (!($81_1 > Math_fround(0.0))) {
            break block42
           }
           HEAPF32[$31_1 + 120 >> 2] = HEAPF32[$31_1 + 120 >> 2] - Math_fround($41_1 * $81_1);
           HEAPF32[$31_1 + 116 >> 2] = HEAPF32[$31_1 + 116 >> 2] - Math_fround($34_1 * $81_1);
           HEAPF32[$31_1 + 112 >> 2] = HEAPF32[$31_1 + 112 >> 2] - Math_fround($22_1 * $81_1);
           $0_1 = Math_fround(0.0);
           $1_1 = Math_fround(1.0);
           $18_1 = Math_fround(0.0);
           $16_1 = Math_fround(0.0);
           $10_1 = HEAPF32[$31_1 + 124 >> 2];
           $24_1 = Math_fround(Math_fround($62_1 * $41_1) - Math_fround($64_1 * $34_1));
           $7_1 = Math_fround(Math_fround($64_1 * $22_1) - Math_fround($60_1 * $41_1));
           $5_1 = Math_fround(Math_fround($60_1 * $34_1) - Math_fround($62_1 * $22_1));
           $21_1 = Math_fround(Math_fround(Math_fround(Math_fround($24_1 * HEAPF32[$29_1 >> 2]) + Math_fround($7_1 * $72_1)) + Math_fround($5_1 * $71_1)) * Math_fround(-.5));
           $30_1 = HEAPF32[$31_1 + 128 >> 2];
           $26_1 = Math_fround(Math_fround(Math_fround(Math_fround($24_1 * $70_1) + Math_fround($7_1 * $69_1)) + Math_fround($5_1 * $68_1)) * Math_fround(-.5));
           $17_1 = HEAPF32[$31_1 + 132 >> 2];
           $5_1 = Math_fround(Math_fround(Math_fround(Math_fround($24_1 * $67_1) + Math_fround($7_1 * $75_1)) + Math_fround($5_1 * $74_1)) * Math_fround(-.5));
           $7_1 = HEAPF32[$31_1 + 136 >> 2];
           $23_1 = Math_fround($10_1 + Math_fround(Math_fround(Math_fround(Math_fround($10_1 * Math_fround(0.0)) - Math_fround($21_1 * $30_1)) - Math_fround($26_1 * $17_1)) - Math_fround($5_1 * $7_1)));
           $20_1 = Math_fround($30_1 + Math_fround(Math_fround(Math_fround(Math_fround($21_1 * $10_1) + Math_fround($30_1 * Math_fround(0.0))) + Math_fround($26_1 * $7_1)) - Math_fround($5_1 * $17_1)));
           $24_1 = Math_fround($17_1 + Math_fround(Math_fround($5_1 * $30_1) + Math_fround(Math_fround($26_1 * $10_1) + Math_fround(Math_fround($17_1 * Math_fround(0.0)) - Math_fround($21_1 * $7_1)))));
           $7_1 = Math_fround($7_1 + Math_fround(Math_fround($10_1 * $5_1) + Math_fround(Math_fround(Math_fround($21_1 * $17_1) + Math_fround($7_1 * Math_fround(0.0))) - Math_fround($26_1 * $30_1))));
           $5_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($23_1 * $23_1) + Math_fround($20_1 * $20_1)) + Math_fround($24_1 * $24_1)) + Math_fround($7_1 * $7_1))));
           if (!($5_1 < Math_fround(9.999999960041972e-13))) {
            $0_1 = Math_fround(Math_fround(1.0) / $5_1);
            $16_1 = Math_fround($7_1 * $0_1);
            $18_1 = Math_fround($24_1 * $0_1);
            $1_1 = Math_fround($23_1 * $0_1);
            $0_1 = Math_fround($20_1 * $0_1);
           }
           HEAPF32[$31_1 + 136 >> 2] = $16_1;
           HEAPF32[$31_1 + 132 >> 2] = $18_1;
           HEAPF32[$31_1 + 128 >> 2] = $0_1;
           HEAPF32[$31_1 + 124 >> 2] = $1_1;
          }
          $4_1 = $4_1 + 12 | 0;
          $8_1 = $8_1 + 84 | 0;
          if (($121_1 | 0) != ($8_1 | 0)) {
           continue
          }
          break;
         };
        }
        block50 : {
         if (!$52_1) {
          $4_1 = $3_1 + 96 | 0;
          $2_1 = 0;
          break block50;
         }
         HEAP32[$3_1 + 96 >> 2] = 4;
         $4_1 = $3_1 + 144 | 0;
         $2_1 = Math_imul($52_1, 12);
        }
        HEAP32[$4_1 >> 2] = $2_1;
        block51 : {
         if (!HEAP32[$3_1 + 96 >> 2]) {
          break block51
         }
         $2_1 = HEAP32[$3_1 + 144 >> 2];
         if (!$2_1) {
          break block51
         }
         $1($27_1, $2_1);
        }
        if ($46_1) {
         $27_1 = 0;
         $29_1 = HEAP32[$3_1 + 20 >> 2];
         $52_1 = HEAP32[$3_1 + 16 >> 2];
         $4_1 = $89_1;
         while (1) {
          block52 : {
           $25_1 = HEAP32[$4_1 + 8 >> 2];
           if (!$25_1) {
            break block52
           }
           $8_1 = Math_imul($27_1, 12) + $36_1 | 0;
           $2_1 = 0;
           block56 : {
            block55 : {
             block54 : {
              block53 : {
               while (1) {
                $6_1 = HEAP32[$4_1 + 8 >> 2];
                if ($6_1 >>> 0 > $2_1 >>> 0) {
                 $12_1 = HEAP32[$4_1 + 4 >> 2] + ($2_1 << 4) | 0;
                 $14_1 = HEAP32[$12_1 >> 2];
                 $9_1 = HEAP32[$12_1 + 4 >> 2];
                 $6_1 = HEAP32[$12_1 + 8 >> 2];
                 $11_1 = HEAP32[$12_1 + 12 >> 2];
                 $12_1 = HEAP32[$4_1 + 36 >> 2];
                 HEAP32[$3_1 + 108 >> 2] = $11_1 + $12_1;
                 HEAP32[$3_1 + 104 >> 2] = $6_1 + $12_1;
                 HEAP32[$3_1 + 100 >> 2] = $9_1 + $12_1;
                 HEAP32[$3_1 + 96 >> 2] = $12_1 + $14_1;
                 if ($27_1 >>> 0 >= $87_1 >>> 0) {
                  break block53
                 }
                 $6_1 = HEAP32[$8_1 + 8 >> 2];
                 if ($6_1 >>> 0 <= $2_1 >>> 0) {
                  break block54
                 }
                 $6_1 = HEAP32[$4_1 + 20 >> 2];
                 if ($6_1 >>> 0 <= $2_1 >>> 0) {
                  break block55
                 }
                 $6_1 = HEAP32[$4_1 + 32 >> 2];
                 if ($6_1 >>> 0 <= $2_1 >>> 0) {
                  break block56
                 }
                 $6_1 = HEAP32[$8_1 + 4 >> 2] + ($2_1 << 3) | 0;
                 $50($79_1, $39_1, $52_1, $29_1, $3_1 + 96 | 0, HEAP32[$4_1 + 16 >> 2] + Math_imul($2_1, 36) | 0, HEAPF32[$4_1 + 44 >> 2], HEAPF32[$4_1 + 48 >> 2], HEAPF32[HEAP32[$4_1 + 28 >> 2] + ($2_1 << 2) >> 2], $126_1, $6_1, $6_1 + 4 | 0);
                 $6_1 = $2_1 + 1 | 0;
                 $2_1 = $6_1;
                 if (($25_1 | 0) != ($2_1 | 0)) {
                  continue
                 }
                 break block52;
                }
                break;
               };
               $9($2_1, $6_1, 1058484);
               wasm2js_trap();
              }
              $9($27_1, $87_1, 1058500);
              wasm2js_trap();
             }
             $9($2_1, $6_1, 1058516);
             wasm2js_trap();
            }
            $9($2_1, $6_1, 1058532);
            wasm2js_trap();
           }
           $9($2_1, $6_1, 1058548);
           wasm2js_trap();
          }
          $27_1 = $27_1 + 1 | 0;
          $4_1 = $4_1 + 56 | 0;
          if (($124_1 | 0) != ($4_1 | 0)) {
           continue
          }
          break;
         };
        }
        if (!$92_1) {
         break block57
        }
        $2_1 = HEAP32[$3_1 + 60 >> 2];
        block58 : {
         if (!$2_1) {
          $4_1 = $3_1 + 96 | 0;
          $2_1 = 0;
          break block58;
         }
         $6_1 = HEAP32[$3_1 + 64 >> 2];
         HEAP32[$3_1 + 96 >> 2] = 4;
         $4_1 = $3_1 + 144 | 0;
         $2_1 = Math_imul($2_1, 12);
        }
        HEAP32[$4_1 >> 2] = $2_1;
        if (!HEAP32[$3_1 + 96 >> 2]) {
         break block57
        }
        $2_1 = HEAP32[$3_1 + 144 >> 2];
        if (!$2_1) {
         break block57
        }
        $1($6_1, $2_1);
        break block57;
       }
       HEAPF32[$3_1 + 136 >> 2] = $16_1;
       HEAPF32[$3_1 + 140 >> 2] = $22_1;
       HEAP32[$3_1 + 152 >> 2] = $3_1 + 140;
       HEAP32[$3_1 + 156 >> 2] = 6;
       HEAP32[$3_1 + 144 >> 2] = $3_1 + 136;
       HEAP32[$3_1 + 148 >> 2] = 6;
       $21(1048942, $3_1 + 144 | 0, 1058036);
       wasm2js_trap();
      }
      $9($6_1, $15_1, 1058144);
      wasm2js_trap();
     }
     $9($2_1, $15_1, 1058128);
     wasm2js_trap();
    }
    $9_1 = HEAP32[$3_1 + 52 >> 2];
    $4_1 = HEAP32[$3_1 + 56 >> 2];
    if ($4_1) {
     $2_1 = $9_1;
     while (1) {
      $6_1 = HEAP32[$2_1 >> 2];
      block59 : {
       if (!$6_1) {
        $14_1 = $3_1 + 96 | 0;
        $6_1 = 0;
        break block59;
       }
       $8_1 = HEAP32[$2_1 + 4 >> 2];
       HEAP32[$3_1 + 96 >> 2] = 4;
       $14_1 = $3_1 + 144 | 0;
       $6_1 = $6_1 << 2;
      }
      HEAP32[$14_1 >> 2] = $6_1;
      $6_1 = HEAP32[$3_1 + 96 >> 2];
      block60 : {
       if (!$6_1) {
        break block60
       }
       $14_1 = HEAP32[$3_1 + 144 >> 2];
       if (!$14_1) {
        break block60
       }
       $1($8_1, $14_1);
      }
      $2_1 = $2_1 + 12 | 0;
      $4_1 = $4_1 - 1 | 0;
      if ($4_1) {
       continue
      }
      break;
     };
    }
    $2_1 = HEAP32[$3_1 + 48 >> 2];
    block61 : {
     if (!$2_1) {
      $4_1 = $3_1 + 96 | 0;
      $2_1 = 0;
      break block61;
     }
     HEAP32[$3_1 + 96 >> 2] = 4;
     $4_1 = $3_1 + 144 | 0;
     $2_1 = Math_imul($2_1, 12);
    }
    HEAP32[$4_1 >> 2] = $2_1;
    block62 : {
     if (!HEAP32[$3_1 + 96 >> 2]) {
      break block62
     }
     $2_1 = HEAP32[$3_1 + 144 >> 2];
     if (!$2_1) {
      break block62
     }
     $1($9_1, $2_1);
    }
    $9_1 = HEAP32[$3_1 + 40 >> 2];
    $4_1 = HEAP32[$3_1 + 44 >> 2];
    if ($4_1) {
     $2_1 = $9_1;
     while (1) {
      $6_1 = HEAP32[$2_1 >> 2];
      block63 : {
       if (!$6_1) {
        $14_1 = $3_1 + 96 | 0;
        $6_1 = 0;
        break block63;
       }
       $8_1 = HEAP32[$2_1 + 4 >> 2];
       HEAP32[$3_1 + 96 >> 2] = 4;
       $14_1 = $3_1 + 144 | 0;
       $6_1 = $6_1 << 2;
      }
      HEAP32[$14_1 >> 2] = $6_1;
      $6_1 = HEAP32[$3_1 + 96 >> 2];
      block64 : {
       if (!$6_1) {
        break block64
       }
       $14_1 = HEAP32[$3_1 + 144 >> 2];
       if (!$14_1) {
        break block64
       }
       $1($8_1, $14_1);
      }
      $2_1 = $2_1 + 12 | 0;
      $4_1 = $4_1 - 1 | 0;
      if ($4_1) {
       continue
      }
      break;
     };
    }
    $2_1 = HEAP32[$3_1 + 36 >> 2];
    block65 : {
     if (!$2_1) {
      $4_1 = $3_1 + 96 | 0;
      $2_1 = 0;
      break block65;
     }
     HEAP32[$3_1 + 96 >> 2] = 4;
     $4_1 = $3_1 + 144 | 0;
     $2_1 = Math_imul($2_1, 12);
    }
    HEAP32[$4_1 >> 2] = $2_1;
    block66 : {
     if (!HEAP32[$3_1 + 96 >> 2]) {
      break block66
     }
     $2_1 = HEAP32[$3_1 + 144 >> 2];
     if (!$2_1) {
      break block66
     }
     $1($9_1, $2_1);
    }
    $95_1 = $95_1 + 1 | 0;
    if (($114_1 | 0) != ($95_1 | 0)) {
     continue
    }
    break;
   };
   if ($39_1) {
    $6_1 = 0;
    $4_1 = HEAP32[$3_1 + 16 >> 2];
    $27_1 = HEAP32[$3_1 + 20 >> 2];
    $2_1 = $79_1;
    while (1) {
     block67 : {
      if (!(HEAPF32[$2_1 + 24 >> 2] > Math_fround(0.0))) {
       break block67
      }
      if ($6_1 >>> 0 < $27_1 >>> 0) {
       $5_1 = Math_fround(HEAPF32[$4_1 >> 2] - HEAPF32[$2_1 >> 2]);
       $1_1 = Math_fround(HEAPF32[$4_1 + 4 >> 2] - HEAPF32[$2_1 + 4 >> 2]);
       $0_1 = Math_fround(HEAPF32[$4_1 + 8 >> 2] - HEAPF32[$2_1 + 8 >> 2]);
       block68 : {
        if (!(Math_fround(Math_fround(Math_fround($5_1 * $5_1) + Math_fround($1_1 * $1_1)) + Math_fround($0_1 * $0_1)) < $111_1)) {
         HEAPF32[$2_1 + 20 >> 2] = $77_1 * $0_1;
         HEAPF32[$2_1 + 16 >> 2] = $77_1 * $1_1;
         HEAPF32[$2_1 + 12 >> 2] = $77_1 * $5_1;
         break block68;
        }
        $14_1 = HEAP32[$2_1 + 4 >> 2];
        $9_1 = HEAP32[$2_1 >> 2];
        HEAP32[$4_1 + 8 >> 2] = HEAP32[$2_1 + 8 >> 2];
        HEAP32[$4_1 >> 2] = $9_1;
        HEAP32[$4_1 + 4 >> 2] = $14_1;
       }
       $14_1 = HEAP32[$4_1 + 4 >> 2];
       $9_1 = HEAP32[$4_1 >> 2];
       HEAP32[$2_1 + 8 >> 2] = HEAP32[$4_1 + 8 >> 2];
       HEAP32[$2_1 >> 2] = $9_1;
       HEAP32[$2_1 + 4 >> 2] = $14_1;
       break block67;
      }
      $9($6_1, $27_1, 1058468);
      wasm2js_trap();
     }
     $2_1 = $2_1 + 36 | 0;
     $4_1 = $4_1 + 12 | 0;
     $6_1 = $6_1 + 1 | 0;
     if (($39_1 | 0) != ($6_1 | 0)) {
      continue
     }
     break;
    };
   }
   if ($15_1) {
    $4_1 = 0;
    while (1) {
     $25_1 = $4_1 + $40_1 | 0;
     if (HEAPF32[$25_1 + 40 >> 2] > Math_fround(0.0)) {
      $6_1 = $25_1 + 112 | 0;
      $27_1 = $25_1 + 16 | 0;
      $5_1 = Math_fround(HEAPF32[$6_1 >> 2] - HEAPF32[$27_1 >> 2]);
      $1_1 = Math_fround(HEAPF32[$25_1 + 116 >> 2] - HEAPF32[$25_1 + 20 >> 2]);
      $0_1 = Math_fround(HEAPF32[$25_1 + 120 >> 2] - HEAPF32[$25_1 + 24 >> 2]);
      block69 : {
       if (!(Math_fround(Math_fround(Math_fround($5_1 * $5_1) + Math_fround($1_1 * $1_1)) + Math_fround($0_1 * $0_1)) < $111_1)) {
        HEAPF32[$25_1 + 36 >> 2] = $77_1 * $0_1;
        HEAPF32[$25_1 + 32 >> 2] = $77_1 * $1_1;
        HEAPF32[$25_1 + 28 >> 2] = $77_1 * $5_1;
        $17_1 = HEAPF32[$25_1 + 44 >> 2];
        $21_1 = HEAPF32[$25_1 + 136 >> 2];
        $26_1 = HEAPF32[$25_1 + 124 >> 2];
        $23_1 = HEAPF32[$25_1 + 56 >> 2];
        $20_1 = HEAPF32[$25_1 + 52 >> 2];
        $24_1 = HEAPF32[$25_1 + 128 >> 2];
        $7_1 = HEAPF32[$25_1 + 48 >> 2];
        $5_1 = HEAPF32[$25_1 + 132 >> 2];
        $0_1 = Math_fround(Math_fround($17_1 * $21_1) + Math_fround(Math_fround(Math_fround($26_1 * Math_fround(-$23_1)) - Math_fround($20_1 * $24_1)) + Math_fround($7_1 * $5_1)));
        $1_1 = Math_fround(Math_fround(Math_fround(Math_fround($17_1 * $26_1) + Math_fround($7_1 * $24_1)) + Math_fround($20_1 * $5_1)) + Math_fround($23_1 * $21_1)) < Math_fround(0.0) ? Math_fround(-1.0) : Math_fround(1.0);
        HEAPF32[$25_1 + 68 >> 2] = Math_fround(Math_fround($0_1 + $0_1) * $1_1) / $33_1;
        $0_1 = Math_fround(Math_fround(Math_fround($17_1 * $5_1) + Math_fround(Math_fround($23_1 * $24_1) - Math_fround($20_1 * $26_1))) - Math_fround($7_1 * $21_1));
        HEAPF32[$25_1 - -64 >> 2] = Math_fround(Math_fround($0_1 + $0_1) * $1_1) / $33_1;
        $0_1 = Math_fround(Math_fround(Math_fround(Math_fround($17_1 * $24_1) - Math_fround($7_1 * $26_1)) - Math_fround($23_1 * $5_1)) + Math_fround($20_1 * $21_1));
        HEAPF32[$25_1 + 60 >> 2] = Math_fround(Math_fround($0_1 + $0_1) * $1_1) / $33_1;
        break block69;
       }
       HEAP32[$6_1 + 8 >> 2] = HEAP32[$27_1 + 8 >> 2];
       $2_1 = HEAP32[$27_1 + 4 >> 2];
       HEAP32[$6_1 >> 2] = HEAP32[$27_1 >> 2];
       HEAP32[$6_1 + 4 >> 2] = $2_1;
       $9_1 = $25_1 + 44 | 0;
       $2_1 = HEAP32[$9_1 + 4 >> 2];
       $14_1 = $25_1 + 124 | 0;
       HEAP32[$14_1 >> 2] = HEAP32[$9_1 >> 2];
       HEAP32[$14_1 + 4 >> 2] = $2_1;
       $9_1 = $25_1 + 52 | 0;
       $2_1 = HEAP32[$9_1 + 4 >> 2];
       $14_1 = $25_1 + 132 | 0;
       HEAP32[$14_1 >> 2] = HEAP32[$9_1 >> 2];
       HEAP32[$14_1 + 4 >> 2] = $2_1;
      }
      HEAP32[$27_1 + 8 >> 2] = HEAP32[$6_1 + 8 >> 2];
      $2_1 = HEAP32[$6_1 + 4 >> 2];
      HEAP32[$27_1 >> 2] = HEAP32[$6_1 >> 2];
      HEAP32[$27_1 + 4 >> 2] = $2_1;
      $9_1 = $25_1 + 124 | 0;
      $2_1 = HEAP32[$9_1 + 4 >> 2];
      $14_1 = $25_1 + 44 | 0;
      HEAP32[$14_1 >> 2] = HEAP32[$9_1 >> 2];
      HEAP32[$14_1 + 4 >> 2] = $2_1;
      $9_1 = $25_1 + 132 | 0;
      $2_1 = HEAP32[$9_1 + 4 >> 2];
      $14_1 = $25_1 + 52 | 0;
      HEAP32[$14_1 >> 2] = HEAP32[$9_1 >> 2];
      HEAP32[$14_1 + 4 >> 2] = $2_1;
     }
     $4_1 = $4_1 + 144 | 0;
     if (($91_1 | 0) != ($4_1 | 0)) {
      continue
     }
     break;
    };
   }
   if ($106_1) {
    FUNCTION_TABLE[HEAP32[$127_1 + 16 >> 2]]($106_1, $93_1, $33_1)
   }
   block70 : {
    if (!$19_1) {
     $4_1 = $3_1 + 96 | 0;
     $2_1 = 0;
     break block70;
    }
    HEAP32[$3_1 + 96 >> 2] = 4;
    $4_1 = $3_1 + 144 | 0;
    $2_1 = Math_imul($19_1, 36);
   }
   HEAP32[$4_1 >> 2] = $2_1;
   block71 : {
    if (!HEAP32[$3_1 + 96 >> 2]) {
     break block71
    }
    $2_1 = HEAP32[$3_1 + 144 >> 2];
    if (!$2_1) {
     break block71
    }
    $1($13_1, $2_1);
   }
   block72 : {
    if (!$113_1) {
     $4_1 = $3_1 + 96 | 0;
     $2_1 = 0;
     break block72;
    }
    HEAP32[$3_1 + 96 >> 2] = 4;
    $4_1 = $3_1 + 144 | 0;
    $2_1 = $113_1 << 2;
   }
   HEAP32[$4_1 >> 2] = $2_1;
   block73 : {
    if (!HEAP32[$3_1 + 96 >> 2]) {
     break block73
    }
    $2_1 = HEAP32[$3_1 + 144 >> 2];
    if (!$2_1) {
     break block73
    }
    $1($78_1, $2_1);
   }
   $2_1 = HEAP32[$3_1 + 24 >> 2];
   block74 : {
    if (!$2_1) {
     $4_1 = $3_1 + 96 | 0;
     $2_1 = 0;
     break block74;
    }
    $6_1 = HEAP32[$3_1 + 28 >> 2];
    HEAP32[$3_1 + 96 >> 2] = 4;
    $4_1 = $3_1 + 144 | 0;
    $2_1 = Math_imul($2_1, 12);
   }
   HEAP32[$4_1 >> 2] = $2_1;
   block75 : {
    if (!HEAP32[$3_1 + 96 >> 2]) {
     break block75
    }
    $2_1 = HEAP32[$3_1 + 144 >> 2];
    if (!$2_1) {
     break block75
    }
    $1($6_1, $2_1);
   }
   if ($87_1) {
    $2_1 = $36_1;
    $4_1 = $46_1;
    while (1) {
     $6_1 = HEAP32[$2_1 >> 2];
     block76 : {
      if (!$6_1) {
       $19_1 = $3_1 + 96 | 0;
       $6_1 = 0;
       break block76;
      }
      $8_1 = HEAP32[$2_1 + 4 >> 2];
      HEAP32[$3_1 + 96 >> 2] = 4;
      $19_1 = $3_1 + 144 | 0;
      $6_1 = $6_1 << 3;
     }
     HEAP32[$19_1 >> 2] = $6_1;
     $6_1 = HEAP32[$3_1 + 96 >> 2];
     block77 : {
      if (!$6_1) {
       break block77
      }
      $19_1 = HEAP32[$3_1 + 144 >> 2];
      if (!$19_1) {
       break block77
      }
      $1($8_1, $19_1);
     }
     $2_1 = $2_1 + 12 | 0;
     $4_1 = $4_1 - 1 | 0;
     if ($4_1) {
      continue
     }
     break;
    };
   }
   block78 : {
    if (!$94_1) {
     $4_1 = $3_1 + 96 | 0;
     $2_1 = 0;
     break block78;
    }
    HEAP32[$3_1 + 96 >> 2] = 4;
    $4_1 = $3_1 + 144 | 0;
    $2_1 = Math_imul($94_1, 12);
   }
   HEAP32[$4_1 >> 2] = $2_1;
   block79 : {
    if (!HEAP32[$3_1 + 96 >> 2]) {
     break block79
    }
    $2_1 = HEAP32[$3_1 + 144 >> 2];
    if (!$2_1) {
     break block79
    }
    $1($36_1, $2_1);
   }
   $2_1 = HEAP32[$3_1 + 12 >> 2];
   block80 : {
    if (!$2_1) {
     $4_1 = $3_1 + 96 | 0;
     $2_1 = 0;
     break block80;
    }
    $6_1 = HEAP32[$3_1 + 16 >> 2];
    HEAP32[$3_1 + 96 >> 2] = 4;
    $4_1 = $3_1 + 144 | 0;
    $2_1 = Math_imul($2_1, 12);
   }
   HEAP32[$4_1 >> 2] = $2_1;
   block81 : {
    if (!HEAP32[$3_1 + 96 >> 2]) {
     break block81
    }
    $2_1 = HEAP32[$3_1 + 144 >> 2];
    if (!$2_1) {
     break block81
    }
    $1($6_1, $2_1);
   }
   if (($112_1 | 0) != ($102_1 | 0)) {
    continue
   }
   break;
  };
  global$0 = $3_1 + 160 | 0;
 }
 
 function $42($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $4($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 12);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $5($0_1);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $43($0_1, $1_1, $2_1) {
  var $3_1 = Math_fround(0), $4_1 = Math_fround(0), $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = Math_fround(0), $28_1 = Math_fround(0), $29_1 = Math_fround(0);
  $7_1 = HEAPF32[$2_1 + 4 >> 2];
  $10_1 = HEAPF32[$2_1 + 12 >> 2];
  $8_1 = Math_fround($10_1 + $10_1);
  $14_1 = Math_fround($7_1 * $8_1);
  $4_1 = HEAPF32[$2_1 >> 2];
  $3_1 = HEAPF32[$2_1 + 8 >> 2];
  $5_1 = Math_fround($3_1 + $3_1);
  $24_1 = Math_fround($4_1 * $5_1);
  $11_1 = Math_fround($14_1 - $24_1);
  $15_1 = HEAPF32[$1_1 + 24 >> 2];
  $6_1 = Math_fround($7_1 + $7_1);
  $25_1 = Math_fround($7_1 * $6_1);
  $26_1 = Math_fround($3_1 * $5_1);
  $12_1 = Math_fround(Math_fround(1.0) - Math_fround($25_1 + $26_1));
  $16_1 = HEAPF32[$1_1 >> 2];
  $17_1 = HEAPF32[$1_1 + 12 >> 2];
  $27_1 = Math_fround($4_1 * $6_1);
  $28_1 = Math_fround($3_1 * $8_1);
  $3_1 = Math_fround($27_1 + $28_1);
  $6_1 = Math_fround(Math_fround($15_1 * $12_1) + Math_fround(Math_fround($11_1 * $16_1) + Math_fround($17_1 * $3_1)));
  $18_1 = HEAPF32[$1_1 + 4 >> 2];
  $19_1 = HEAPF32[$1_1 + 16 >> 2];
  $20_1 = HEAPF32[$1_1 + 28 >> 2];
  $9_1 = Math_fround(Math_fround(Math_fround($11_1 * $18_1) + Math_fround($3_1 * $19_1)) + Math_fround($12_1 * $20_1));
  $21_1 = HEAPF32[$1_1 + 8 >> 2];
  $22_1 = HEAPF32[$1_1 + 20 >> 2];
  $23_1 = HEAPF32[$1_1 + 32 >> 2];
  $13_1 = Math_fround(Math_fround(Math_fround($11_1 * $21_1) + Math_fround($3_1 * $22_1)) + Math_fround($12_1 * $23_1));
  HEAPF32[$0_1 + 32 >> 2] = Math_fround(Math_fround($11_1 * $6_1) + Math_fround($3_1 * $9_1)) + Math_fround($12_1 * $13_1);
  $5_1 = Math_fround($7_1 * $5_1);
  $29_1 = Math_fround($4_1 * $8_1);
  $7_1 = Math_fround($5_1 + $29_1);
  $4_1 = Math_fround($10_1 * $8_1);
  $8_1 = Math_fround(Math_fround(1.0) - Math_fround($25_1 + $4_1));
  $10_1 = Math_fround($28_1 - $27_1);
  HEAPF32[$0_1 + 28 >> 2] = Math_fround(Math_fround($7_1 * $6_1) + Math_fround($8_1 * $9_1)) + Math_fround($10_1 * $13_1);
  $4_1 = Math_fround(Math_fround(1.0) - Math_fround($26_1 + $4_1));
  $5_1 = Math_fround($5_1 - $29_1);
  $9_1 = Math_fround(Math_fround($4_1 * $6_1) + Math_fround($5_1 * $9_1));
  $6_1 = Math_fround($24_1 + $14_1);
  HEAPF32[$0_1 + 24 >> 2] = $9_1 + Math_fround($6_1 * $13_1);
  $9_1 = Math_fround(Math_fround($15_1 * $10_1) + Math_fround(Math_fround($16_1 * $7_1) + Math_fround($17_1 * $8_1)));
  $13_1 = Math_fround(Math_fround(Math_fround($7_1 * $18_1) + Math_fround($8_1 * $19_1)) + Math_fround($10_1 * $20_1));
  $14_1 = Math_fround(Math_fround(Math_fround($7_1 * $21_1) + Math_fround($8_1 * $22_1)) + Math_fround($10_1 * $23_1));
  HEAPF32[$0_1 + 20 >> 2] = Math_fround(Math_fround($11_1 * $9_1) + Math_fround($3_1 * $13_1)) + Math_fround($12_1 * $14_1);
  HEAPF32[$0_1 + 16 >> 2] = Math_fround(Math_fround($7_1 * $9_1) + Math_fround($8_1 * $13_1)) + Math_fround($10_1 * $14_1);
  HEAPF32[$0_1 + 12 >> 2] = Math_fround(Math_fround($4_1 * $9_1) + Math_fround($5_1 * $13_1)) + Math_fround($6_1 * $14_1);
  $9_1 = $11_1;
  $11_1 = Math_fround(Math_fround($6_1 * $15_1) + Math_fround(Math_fround($17_1 * $5_1) + Math_fround($16_1 * $4_1)));
  $13_1 = $3_1;
  $3_1 = Math_fround(Math_fround(Math_fround($4_1 * $18_1) + Math_fround($5_1 * $19_1)) + Math_fround($6_1 * $20_1));
  $14_1 = $12_1;
  $12_1 = Math_fround(Math_fround(Math_fround($4_1 * $21_1) + Math_fround($5_1 * $22_1)) + Math_fround($6_1 * $23_1));
  HEAPF32[$0_1 + 8 >> 2] = Math_fround(Math_fround($9_1 * $11_1) + Math_fround($13_1 * $3_1)) + Math_fround($14_1 * $12_1);
  HEAPF32[$0_1 + 4 >> 2] = Math_fround(Math_fround($7_1 * $11_1) + Math_fround($8_1 * $3_1)) + Math_fround($10_1 * $12_1);
  HEAPF32[$0_1 >> 2] = Math_fround(Math_fround($4_1 * $11_1) + Math_fround($5_1 * $3_1)) + Math_fround($6_1 * $12_1);
 }
 
 function $44($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1) {
  var $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = 0, $16_1 = Math_fround(0), $17_1 = 0, $18_1 = Math_fround(0), $19_1 = 0, $20_1 = 0, $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = 0, $24_1 = Math_fround(0), $25_1 = 0, $26_1 = Math_fround(0), $27_1 = Math_fround(0), $28_1 = Math_fround(0), $29_1 = Math_fround(0), $30_1 = 0, $31_1 = Math_fround(0), $32_1 = 0, $33_1 = 0, $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = Math_fround(0), $37_1 = Math_fround(0), $38_1 = Math_fround(0), $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = Math_fround(0), $43_1 = Math_fround(0), $44_1 = 0, $45_1 = Math_fround(0), $46_1 = Math_fround(0), $47_1 = 0, $48_1 = 0, $49_1 = Math_fround(0), $50_1 = Math_fround(0), $51_1 = Math_fround(0), $52_1 = Math_fround(0), $53_1 = Math_fround(0), $54_1 = Math_fround(0), $55_1 = Math_fround(0), $56_1 = Math_fround(0), $57_1 = 0;
  $15_1 = global$0 + -64 | 0;
  global$0 = $15_1;
  block3 : {
   block4 : {
    block2 : {
     block1 : {
      block : {
       $25_1 = Math_imul($1_1, 12);
       $44_1 = $25($25_1);
       if ($44_1) {
        $13_1 = $6_1 != $6_1 ? Math_fround(1.000000013351432e-10) : $6_1;
        $7_1 = Math_fround(Math_fround(Math_fround(-1.0) / ($13_1 > Math_fround(1.000000013351432e-10) ? $13_1 : Math_fround(1.000000013351432e-10))) * $7_1);
        $19_1 = Math_imul($1_1, 3);
        $39_1 = $19_1 + 3 | 0;
        $47_1 = Math_imul($1_1, 48) + $0_1 | 0;
        $20_1 = $44_1;
        $11_1 = $0_1;
        while (1) {
         $17_1 = HEAP32[$11_1 >> 2];
         if ($17_1 >>> 0 >= $3_1 >>> 0) {
          break block
         }
         $33_1 = HEAP32[$11_1 + 4 >> 2];
         if ($33_1 >>> 0 >= $3_1 >>> 0) {
          break block1
         }
         $32_1 = $10_1 + 3 | 0;
         if (($32_1 | 0) == ($39_1 | 0)) {
          break block2
         }
         $10_1 = Math_imul($33_1, 144) + $2_1 | 0;
         $49_1 = HEAPF32[$10_1 + 112 >> 2];
         $50_1 = HEAPF32[$10_1 + 28 >> 2];
         $51_1 = HEAPF32[$10_1 + 116 >> 2];
         $52_1 = HEAPF32[$10_1 + 32 >> 2];
         $26_1 = HEAPF32[$10_1 + 68 >> 2];
         $17_1 = Math_imul($17_1, 144) + $2_1 | 0;
         $53_1 = HEAPF32[$17_1 + 112 >> 2];
         $54_1 = HEAPF32[$17_1 + 28 >> 2];
         $55_1 = HEAPF32[$17_1 + 116 >> 2];
         $56_1 = HEAPF32[$17_1 + 32 >> 2];
         $35_1 = HEAPF32[$17_1 + 68 >> 2];
         $13_1 = HEAPF32[$17_1 + 128 >> 2];
         $28_1 = HEAPF32[$11_1 + 12 >> 2];
         $12_1 = HEAPF32[$17_1 + 132 >> 2];
         $38_1 = HEAPF32[$11_1 + 8 >> 2];
         $14_1 = Math_fround(Math_fround($13_1 * $28_1) - Math_fround($12_1 * $38_1));
         $14_1 = Math_fround($14_1 + $14_1);
         $16_1 = HEAPF32[$17_1 + 136 >> 2];
         $29_1 = HEAPF32[$11_1 + 16 >> 2];
         $22_1 = Math_fround(Math_fround($16_1 * $38_1) - Math_fround($13_1 * $29_1));
         $22_1 = Math_fround($22_1 + $22_1);
         $21_1 = HEAPF32[$10_1 + 128 >> 2];
         $36_1 = HEAPF32[$11_1 + 24 >> 2];
         $24_1 = HEAPF32[$10_1 + 132 >> 2];
         $37_1 = HEAPF32[$11_1 + 20 >> 2];
         $18_1 = Math_fround(Math_fround($21_1 * $36_1) - Math_fround($24_1 * $37_1));
         $18_1 = Math_fround($18_1 + $18_1);
         $34_1 = HEAPF32[$10_1 + 136 >> 2];
         $27_1 = HEAPF32[$11_1 + 28 >> 2];
         $31_1 = Math_fround(Math_fround($34_1 * $37_1) - Math_fround($21_1 * $27_1));
         $31_1 = Math_fround($31_1 + $31_1);
         $45_1 = HEAPF32[$17_1 + 124 >> 2];
         $42_1 = Math_fround($29_1 + Math_fround($45_1 * $14_1));
         $29_1 = Math_fround(Math_fround($12_1 * $29_1) - Math_fround($16_1 * $28_1));
         $29_1 = Math_fround($29_1 + $29_1);
         $42_1 = Math_fround($42_1 + Math_fround(Math_fround($13_1 * $22_1) - Math_fround($12_1 * $29_1)));
         $46_1 = HEAPF32[$10_1 + 124 >> 2];
         $43_1 = Math_fround($27_1 + Math_fround($46_1 * $18_1));
         $27_1 = Math_fround(Math_fround($24_1 * $27_1) - Math_fround($34_1 * $36_1));
         $27_1 = Math_fround($27_1 + $27_1);
         $43_1 = Math_fround($43_1 + Math_fround(Math_fround($21_1 * $31_1) - Math_fround($24_1 * $27_1)));
         $13_1 = Math_fround(Math_fround($28_1 + Math_fround($45_1 * $22_1)) + Math_fround(Math_fround($16_1 * $29_1) - Math_fround($13_1 * $14_1)));
         $28_1 = HEAPF32[$17_1 + 60 >> 2];
         $12_1 = Math_fround(Math_fround($38_1 + Math_fround($45_1 * $29_1)) + Math_fround(Math_fround($12_1 * $14_1) - Math_fround($16_1 * $22_1)));
         $22_1 = HEAPF32[$17_1 + 64 >> 2];
         $14_1 = Math_fround(Math_fround($36_1 + Math_fround($46_1 * $31_1)) + Math_fround(Math_fround($34_1 * $27_1) - Math_fround($21_1 * $18_1)));
         $21_1 = HEAPF32[$10_1 + 60 >> 2];
         $16_1 = Math_fround(Math_fround($37_1 + Math_fround($46_1 * $27_1)) + Math_fround(Math_fround($24_1 * $18_1) - Math_fround($34_1 * $31_1)));
         $24_1 = HEAPF32[$10_1 + 64 >> 2];
         HEAPF32[$20_1 + 8 >> 2] = Math_fround($7_1 * Math_fround(Math_fround($42_1 + HEAPF32[$17_1 + 120 >> 2]) - Math_fround(HEAPF32[$10_1 + 120 >> 2] + $43_1))) - Math_fround(Math_fround(Math_fround(Math_fround($13_1 * $28_1) - Math_fround($12_1 * $22_1)) + HEAPF32[$17_1 + 36 >> 2]) - Math_fround(Math_fround(Math_fround($14_1 * $21_1) - Math_fround($16_1 * $24_1)) + HEAPF32[$10_1 + 36 >> 2]));
         HEAPF32[$20_1 + 4 >> 2] = Math_fround($7_1 * Math_fround(Math_fround($13_1 + $55_1) - Math_fround($51_1 + $14_1))) - Math_fround(Math_fround($56_1 + Math_fround(Math_fround($12_1 * $35_1) - Math_fround($42_1 * $28_1))) - Math_fround($52_1 + Math_fround(Math_fround($16_1 * $26_1) - Math_fround($43_1 * $21_1))));
         HEAPF32[$20_1 >> 2] = Math_fround($7_1 * Math_fround(Math_fround($12_1 + $53_1) - Math_fround($49_1 + $16_1))) - Math_fround(Math_fround($54_1 + Math_fround(Math_fround($42_1 * $22_1) - Math_fround($13_1 * $35_1))) - Math_fround($50_1 + Math_fround(Math_fround($43_1 * $24_1) - Math_fround($14_1 * $26_1))));
         $20_1 = $20_1 + 12 | 0;
         $10_1 = $32_1;
         $11_1 = $11_1 + 48 | 0;
         if (($47_1 | 0) != ($11_1 | 0)) {
          continue
         }
         break;
        };
        $39_1 = $25($25_1);
        if (!$39_1) {
         break block3
        }
        $17_1 = $55($25_1);
        if (!$17_1) {
         break block3
        }
        $10_1 = !$25_1;
        if (!$10_1) {
         $144($17_1, $44_1, $25_1)
        }
        $32_1 = $55($25_1);
        if (!$32_1) {
         break block3
        }
        if (!$10_1) {
         $144($32_1, $17_1, $25_1)
        }
        $11_1 = Math_imul($1_1, 12);
        $13_1 = Math_fround(-0.0);
        $10_1 = 0;
        while (1) {
         $7_1 = HEAPF32[$10_1 + $17_1 >> 2];
         $13_1 = Math_fround($13_1 + Math_fround($7_1 * $7_1));
         $10_1 = $10_1 + 4 | 0;
         if (($11_1 | 0) != ($10_1 | 0)) {
          continue
         }
         break;
        };
        $33_1 = $25($25_1);
        if (!$33_1) {
         break block3
        }
        $120($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $32_1, $19_1, $33_1, $19_1);
        $11_1 = Math_imul($1_1, 12);
        $7_1 = Math_fround(-0.0);
        $10_1 = 0;
        while (1) {
         $7_1 = Math_fround($7_1 + Math_fround(HEAPF32[$10_1 + $32_1 >> 2] * HEAPF32[$10_1 + $33_1 >> 2]));
         $10_1 = $10_1 + 4 | 0;
         if (($11_1 | 0) != ($10_1 | 0)) {
          continue
         }
         break;
        };
        if (!($9_1 < $13_1)) {
         break block4
        }
        if (!$8_1) {
         break block4
        }
        if (!($7_1 > Math_fround(9.999999682655225e-21))) {
         break block4
        }
        $25_1 = Math_imul($1_1, 12);
        while (1) {
         $7_1 = Math_fround($13_1 / $7_1);
         $10_1 = 0;
         while (1) {
          $11_1 = $10_1 + $39_1 | 0;
          HEAPF32[$11_1 >> 2] = Math_fround($7_1 * HEAPF32[$10_1 + $32_1 >> 2]) + HEAPF32[$11_1 >> 2];
          $11_1 = $10_1 + $17_1 | 0;
          HEAPF32[$11_1 >> 2] = HEAPF32[$11_1 >> 2] - Math_fround($7_1 * HEAPF32[$10_1 + $33_1 >> 2]);
          $10_1 = $10_1 + 4 | 0;
          if (($25_1 | 0) != ($10_1 | 0)) {
           continue
          }
          break;
         };
         $12_1 = Math_fround(-0.0);
         $11_1 = $19_1;
         $10_1 = $17_1;
         while (1) {
          $7_1 = HEAPF32[$10_1 >> 2];
          $12_1 = Math_fround($12_1 + Math_fround($7_1 * $7_1));
          $10_1 = $10_1 + 4 | 0;
          $11_1 = $11_1 - 1 | 0;
          if ($11_1) {
           continue
          }
          break;
         };
         $7_1 = Math_fround($12_1 / $13_1);
         $10_1 = 0;
         while (1) {
          $11_1 = $10_1 + $32_1 | 0;
          HEAPF32[$11_1 >> 2] = HEAPF32[$10_1 + $17_1 >> 2] + Math_fround($7_1 * HEAPF32[$11_1 >> 2]);
          $10_1 = $10_1 + 4 | 0;
          if (($25_1 | 0) != ($10_1 | 0)) {
           continue
          }
          break;
         };
         $120($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $32_1, $19_1, $33_1, $19_1);
         $7_1 = Math_fround(-0.0);
         $20_1 = $19_1;
         $10_1 = $33_1;
         $11_1 = $32_1;
         while (1) {
          $7_1 = Math_fround($7_1 + Math_fround(HEAPF32[$11_1 >> 2] * HEAPF32[$10_1 >> 2]));
          $10_1 = $10_1 + 4 | 0;
          $11_1 = $11_1 + 4 | 0;
          $20_1 = $20_1 - 1 | 0;
          if ($20_1) {
           continue
          }
          break;
         };
         if (!($9_1 < $12_1)) {
          break block4
         }
         $30_1 = $30_1 + 1 | 0;
         if ($30_1 >>> 0 >= $8_1 >>> 0) {
          break block4
         }
         $13_1 = $12_1;
         if ($7_1 > Math_fround(9.999999682655225e-21)) {
          continue
         }
         break;
        };
        break block4;
       }
       break block3;
      }
      $9($17_1, $3_1, 1058756);
      wasm2js_trap();
     }
     $9($33_1, $3_1, 1058772);
     wasm2js_trap();
    }
    $9($10_1, $19_1, 1058788);
    wasm2js_trap();
   }
   HEAP32[$15_1 + 24 >> 2] = 0;
   HEAP32[$15_1 + 28 >> 2] = 0;
   $10_1 = 0;
   HEAP32[$15_1 + 32 >> 2] = 0;
   HEAP32[$15_1 + 48 >> 2] = 0;
   HEAP32[$15_1 + 40 >> 2] = 0;
   HEAP32[$15_1 + 44 >> 2] = 0;
   $8_1 = $15_1 + 40 | 0;
   $45($15_1 + 12 | 0, $8_1, $3_1);
   $45($8_1, $15_1 + 24 | 0, $3_1);
   $57_1 = Math_imul($1_1, 3) + 3 | 0;
   $20_1 = HEAP32[$15_1 + 44 >> 2];
   $40_1 = HEAP32[$15_1 + 48 >> 2];
   $11_1 = HEAP32[$15_1 + 16 >> 2];
   $41_1 = HEAP32[$15_1 + 20 >> 2];
   $8_1 = $39_1;
   block10 : {
    block9 : {
     block8 : {
      block7 : {
       block6 : {
        block5 : {
         while (1) {
          $25_1 = $10_1 + 3 | 0;
          if (($25_1 | 0) == ($57_1 | 0)) {
           $9($10_1, $19_1, 1058852);
           wasm2js_trap();
          }
          $10_1 = HEAP32[$0_1 >> 2];
          if ($10_1 >>> 0 >= $3_1 >>> 0) {
           break block5
          }
          $30_1 = HEAP32[$0_1 + 4 >> 2];
          if ($30_1 >>> 0 < $3_1 >>> 0) {
           if ($10_1 >>> 0 >= $41_1 >>> 0) {
            break block6
           }
           $7_1 = HEAPF32[$8_1 + 8 >> 2];
           $9_1 = HEAPF32[$8_1 + 4 >> 2];
           $18_1 = HEAPF32[$0_1 + 12 >> 2];
           $23_1 = Math_imul($10_1, 144) + $2_1 | 0;
           $12_1 = HEAPF32[$23_1 + 136 >> 2];
           $34_1 = HEAPF32[$0_1 + 16 >> 2];
           $14_1 = HEAPF32[$23_1 + 132 >> 2];
           $16_1 = HEAPF32[$23_1 + 128 >> 2];
           $31_1 = HEAPF32[$0_1 + 8 >> 2];
           $26_1 = HEAPF32[$23_1 + 124 >> 2];
           $35_1 = HEAPF32[$0_1 + 24 >> 2];
           $23_1 = Math_imul($30_1, 144) + $2_1 | 0;
           $22_1 = HEAPF32[$23_1 + 136 >> 2];
           $28_1 = HEAPF32[$0_1 + 28 >> 2];
           $21_1 = HEAPF32[$23_1 + 132 >> 2];
           $24_1 = HEAPF32[$23_1 + 128 >> 2];
           $38_1 = HEAPF32[$0_1 + 20 >> 2];
           $29_1 = HEAPF32[$23_1 + 124 >> 2];
           $48_1 = Math_imul($10_1, 12);
           $23_1 = $48_1 + $11_1 | 0;
           $13_1 = HEAPF32[$8_1 >> 2];
           HEAPF32[$23_1 >> 2] = $13_1 + HEAPF32[$23_1 >> 2];
           HEAPF32[$23_1 + 4 >> 2] = $9_1 + HEAPF32[$23_1 + 4 >> 2];
           HEAPF32[$23_1 + 8 >> 2] = $7_1 + HEAPF32[$23_1 + 8 >> 2];
           if ($10_1 >>> 0 >= $40_1 >>> 0) {
            break block7
           }
           $10_1 = $20_1 + $48_1 | 0;
           $36_1 = Math_fround(Math_fround($12_1 * $31_1) - Math_fround($16_1 * $34_1));
           $36_1 = Math_fround($36_1 + $36_1);
           $27_1 = Math_fround($18_1 + Math_fround($26_1 * $36_1));
           $37_1 = Math_fround(Math_fround($14_1 * $34_1) - Math_fround($12_1 * $18_1));
           $37_1 = Math_fround($37_1 + $37_1);
           $18_1 = Math_fround(Math_fround($16_1 * $18_1) - Math_fround($14_1 * $31_1));
           $18_1 = Math_fround($18_1 + $18_1);
           $27_1 = Math_fround($27_1 + Math_fround(Math_fround($12_1 * $37_1) - Math_fround($16_1 * $18_1)));
           $16_1 = Math_fround(Math_fround($34_1 + Math_fround($26_1 * $18_1)) + Math_fround(Math_fround($16_1 * $36_1) - Math_fround($14_1 * $37_1)));
           HEAPF32[$10_1 >> 2] = Math_fround(Math_fround($7_1 * $27_1) - Math_fround($9_1 * $16_1)) + HEAPF32[$10_1 >> 2];
           $12_1 = Math_fround(Math_fround($31_1 + Math_fround($26_1 * $37_1)) + Math_fround(Math_fround($14_1 * $18_1) - Math_fround($12_1 * $36_1)));
           HEAPF32[$10_1 + 4 >> 2] = Math_fround(Math_fround($13_1 * $16_1) - Math_fround($7_1 * $12_1)) + HEAPF32[$10_1 + 4 >> 2];
           HEAPF32[$10_1 + 8 >> 2] = Math_fround(Math_fround($9_1 * $12_1) - Math_fround($13_1 * $27_1)) + HEAPF32[$10_1 + 8 >> 2];
           if ($30_1 >>> 0 >= $41_1 >>> 0) {
            break block8
           }
           $23_1 = Math_imul($30_1, 12);
           $10_1 = $23_1 + $11_1 | 0;
           HEAPF32[$10_1 >> 2] = HEAPF32[$10_1 >> 2] - $13_1;
           HEAPF32[$10_1 + 4 >> 2] = HEAPF32[$10_1 + 4 >> 2] - $9_1;
           HEAPF32[$10_1 + 8 >> 2] = HEAPF32[$10_1 + 8 >> 2] - $7_1;
           if ($30_1 >>> 0 >= $40_1 >>> 0) {
            break block9
           }
           $8_1 = $8_1 + 12 | 0;
           $10_1 = $20_1 + $23_1 | 0;
           $12_1 = Math_fround(Math_fround($22_1 * $38_1) - Math_fround($24_1 * $28_1));
           $12_1 = Math_fround($12_1 + $12_1);
           $14_1 = Math_fround(Math_fround($21_1 * $28_1) - Math_fround($22_1 * $35_1));
           $14_1 = Math_fround($14_1 + $14_1);
           $16_1 = Math_fround(Math_fround($24_1 * $35_1) - Math_fround($21_1 * $38_1));
           $16_1 = Math_fround($16_1 + $16_1);
           $18_1 = Math_fround(Math_fround($35_1 + Math_fround($29_1 * $12_1)) + Math_fround(Math_fround($22_1 * $14_1) - Math_fround($24_1 * $16_1)));
           $24_1 = Math_fround(Math_fround($28_1 + Math_fround($29_1 * $16_1)) + Math_fround(Math_fround($24_1 * $12_1) - Math_fround($21_1 * $14_1)));
           HEAPF32[$10_1 >> 2] = HEAPF32[$10_1 >> 2] - Math_fround(Math_fround($7_1 * $18_1) - Math_fround($9_1 * $24_1));
           $26_1 = $7_1;
           $7_1 = Math_fround(Math_fround($38_1 + Math_fround($29_1 * $14_1)) + Math_fround(Math_fround($21_1 * $16_1) - Math_fround($22_1 * $12_1)));
           HEAPF32[$10_1 + 4 >> 2] = HEAPF32[$10_1 + 4 >> 2] - Math_fround(Math_fround($13_1 * $24_1) - Math_fround($26_1 * $7_1));
           HEAPF32[$10_1 + 8 >> 2] = HEAPF32[$10_1 + 8 >> 2] - Math_fround(Math_fround($9_1 * $7_1) - Math_fround($13_1 * $18_1));
           $10_1 = $25_1;
           $0_1 = $0_1 + 48 | 0;
           if (($47_1 | 0) == ($0_1 | 0)) {
            break block10
           }
           continue;
          }
          break;
         };
         $9($30_1, $3_1, 1058884);
         wasm2js_trap();
        }
        $9($10_1, $3_1, 1058868);
        wasm2js_trap();
       }
       $9($10_1, $41_1, 1058900);
       wasm2js_trap();
      }
      $9($10_1, $40_1, 1058916);
      wasm2js_trap();
     }
     $9($30_1, $41_1, 1058932);
     wasm2js_trap();
    }
    $9($30_1, $40_1, 1058948);
    wasm2js_trap();
   }
   $7_1 = Math_fround($6_1 * Math_fround(.5));
   $10_1 = Math_imul($3_1, 144);
   $0_1 = 0;
   $8_1 = 0;
   block13 : {
    block11 : {
     block15 : {
      block14 : {
       block12 : {
        while (1) {
         $3_1 = $0_1 + $2_1 | 0;
         $9_1 = HEAPF32[$3_1 + 40 >> 2];
         if (!($9_1 <= Math_fround(0.0))) {
          if ($8_1 >>> 0 >= $41_1 >>> 0) {
           break block11
          }
          $13_1 = HEAPF32[$11_1 + 8 >> 2];
          $12_1 = HEAPF32[$11_1 + 4 >> 2];
          $19_1 = $3_1 + 112 | 0;
          HEAPF32[$19_1 >> 2] = Math_fround($6_1 * Math_fround($9_1 * HEAPF32[$11_1 >> 2])) + HEAPF32[$19_1 >> 2];
          $19_1 = $3_1 + 116 | 0;
          HEAPF32[$19_1 >> 2] = Math_fround($6_1 * Math_fround($9_1 * $12_1)) + HEAPF32[$19_1 >> 2];
          $19_1 = $3_1 + 120 | 0;
          HEAPF32[$19_1 >> 2] = Math_fround($6_1 * Math_fround($9_1 * $13_1)) + HEAPF32[$19_1 >> 2];
          if ($5_1 >>> 0 <= $8_1 >>> 0) {
           break block12
          }
          if ($8_1 >>> 0 >= $40_1 >>> 0) {
           break block13
          }
          $24_1 = Math_fround(0.0);
          $18_1 = Math_fround(1.0);
          $34_1 = Math_fround(0.0);
          $31_1 = Math_fround(0.0);
          $19_1 = $3_1 + 124 | 0;
          $9_1 = HEAPF32[$19_1 >> 2];
          $14_1 = HEAPF32[$20_1 >> 2];
          $21_1 = HEAPF32[$20_1 + 4 >> 2];
          $26_1 = HEAPF32[$20_1 + 8 >> 2];
          $16_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$4_1 >> 2] * $14_1) + Math_fround(HEAPF32[$4_1 + 4 >> 2] * $21_1)) + Math_fround(HEAPF32[$4_1 + 8 >> 2] * $26_1));
          $25_1 = $3_1 + 128 | 0;
          $13_1 = HEAPF32[$25_1 >> 2];
          $22_1 = Math_fround(Math_fround(Math_fround($14_1 * HEAPF32[$4_1 + 12 >> 2]) + Math_fround($21_1 * HEAPF32[$4_1 + 16 >> 2])) + Math_fround($26_1 * HEAPF32[$4_1 + 20 >> 2]));
          $30_1 = $3_1 + 132 | 0;
          $12_1 = HEAPF32[$30_1 >> 2];
          $21_1 = Math_fround(Math_fround(Math_fround($14_1 * HEAPF32[$4_1 + 24 >> 2]) + Math_fround($21_1 * HEAPF32[$4_1 + 28 >> 2])) + Math_fround($26_1 * HEAPF32[$4_1 + 32 >> 2]));
          $3_1 = $3_1 + 136 | 0;
          $14_1 = HEAPF32[$3_1 >> 2];
          $26_1 = Math_fround($9_1 + Math_fround($7_1 * Math_fround(Math_fround(Math_fround(Math_fround($9_1 * Math_fround(0.0)) - Math_fround($16_1 * $13_1)) - Math_fround($22_1 * $12_1)) - Math_fround($21_1 * $14_1))));
          $35_1 = Math_fround($13_1 + Math_fround($7_1 * Math_fround(Math_fround(Math_fround(Math_fround($16_1 * $9_1) + Math_fround($13_1 * Math_fround(0.0))) + Math_fround($22_1 * $14_1)) - Math_fround($21_1 * $12_1))));
          $28_1 = Math_fround($12_1 + Math_fround($7_1 * Math_fround(Math_fround($13_1 * $21_1) + Math_fround(Math_fround($22_1 * $9_1) + Math_fround(Math_fround($12_1 * Math_fround(0.0)) - Math_fround($16_1 * $14_1))))));
          $9_1 = Math_fround($14_1 + Math_fround($7_1 * Math_fround(Math_fround($9_1 * $21_1) + Math_fround(Math_fround(Math_fround($16_1 * $12_1) + Math_fround($14_1 * Math_fround(0.0))) - Math_fround($22_1 * $13_1)))));
          $13_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($26_1 * $26_1) + Math_fround($35_1 * $35_1)) + Math_fround($28_1 * $28_1)) + Math_fround($9_1 * $9_1))));
          if (!($13_1 < Math_fround(9.999999960041972e-13))) {
           $12_1 = $9_1;
           $9_1 = Math_fround(Math_fround(1.0) / $13_1);
           $31_1 = Math_fround($12_1 * $9_1);
           $34_1 = Math_fround($28_1 * $9_1);
           $18_1 = Math_fround($26_1 * $9_1);
           $24_1 = Math_fround($35_1 * $9_1);
          }
          HEAPF32[$19_1 >> 2] = $18_1;
          HEAPF32[$3_1 >> 2] = $31_1;
          HEAPF32[$30_1 >> 2] = $34_1;
          HEAPF32[$25_1 >> 2] = $24_1;
         }
         $8_1 = $8_1 + 1 | 0;
         $11_1 = $11_1 + 12 | 0;
         $20_1 = $20_1 + 12 | 0;
         $4_1 = $4_1 + 36 | 0;
         $0_1 = $0_1 + 144 | 0;
         if (($10_1 | 0) != ($0_1 | 0)) {
          continue
         }
         break;
        };
        $0_1 = HEAP32[$15_1 + 40 >> 2];
        if ($0_1) {
         break block14
        }
        $11_1 = $15_1 + 60 | 0;
        $0_1 = 0;
        break block15;
       }
       $9($8_1, $5_1, 1058820);
       wasm2js_trap();
      }
      $20_1 = HEAP32[$15_1 + 44 >> 2];
      HEAP32[$15_1 + 60 >> 2] = 4;
      $11_1 = $15_1 + 56 | 0;
      $0_1 = Math_imul($0_1, 12);
     }
     HEAP32[$11_1 >> 2] = $0_1;
     block16 : {
      if (!HEAP32[$15_1 + 60 >> 2]) {
       break block16
      }
      $0_1 = HEAP32[$15_1 + 56 >> 2];
      if (!$0_1) {
       break block16
      }
      $1($20_1, $0_1);
     }
     $0_1 = HEAP32[$15_1 + 12 >> 2];
     block17 : {
      if (!$0_1) {
       $11_1 = $15_1 + 40 | 0;
       $0_1 = 0;
       break block17;
      }
      $20_1 = HEAP32[$15_1 + 16 >> 2];
      HEAP32[$15_1 + 40 >> 2] = 4;
      $11_1 = $15_1 + 60 | 0;
      $0_1 = Math_imul($0_1, 12);
     }
     HEAP32[$11_1 >> 2] = $0_1;
     block18 : {
      if (!HEAP32[$15_1 + 40 >> 2]) {
       break block18
      }
      $0_1 = HEAP32[$15_1 + 60 >> 2];
      if (!$0_1) {
       break block18
      }
      $1($20_1, $0_1);
     }
     $0_1 = Math_imul($1_1, 12);
     $1($33_1, $0_1);
     $1($32_1, $0_1);
     $1($17_1, $0_1);
     $1($39_1, $0_1);
     $1($44_1, $0_1);
     global$0 = $15_1 - -64 | 0;
     return;
    }
    $9($8_1, $41_1, 1058804);
    wasm2js_trap();
   }
   $9($8_1, $40_1, 1058836);
   wasm2js_trap();
  }
  $5(4);
  wasm2js_trap();
 }
 
 function $45($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  block3 : {
   block1 : {
    block4 : {
     block2 : {
      block : {
       while (1) {
        if (($3_1 | 0) == 12) {
         break block
        }
        $4_1 = $1_1 + $3_1 | 0;
        $3_1 = $3_1 + 4 | 0;
        if (!HEAP32[$4_1 >> 2]) {
         continue
        }
        break;
       };
       if (!$2_1) {
        break block1
       }
       $3_1 = Math_imul($2_1, 12);
       $4_1 = $55($3_1);
       if (!$4_1) {
        break block2
       }
       $3_1 = $4_1;
       if (($2_1 | 0) != 1) {
        $5_1 = $2_1 - 1 | 0;
        while (1) {
         HEAP32[$3_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
         $6_1 = HEAP32[$1_1 + 4 >> 2];
         HEAP32[$3_1 >> 2] = HEAP32[$1_1 >> 2];
         HEAP32[$3_1 + 4 >> 2] = $6_1;
         $3_1 = $3_1 + 12 | 0;
         $5_1 = $5_1 - 1 | 0;
         if ($5_1) {
          continue
         }
         break;
        };
       }
       HEAP32[$3_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
       $5_1 = HEAP32[$1_1 + 4 >> 2];
       HEAP32[$3_1 >> 2] = HEAP32[$1_1 >> 2];
       HEAP32[$3_1 + 4 >> 2] = $5_1;
       $3_1 = $2_1;
       break block3;
      }
      if (!$2_1) {
       break block1
      }
      $3_1 = $2_1;
      $1_1 = Math_imul($3_1, 12);
      $4_1 = $25($1_1);
      if (!$4_1) {
       break block4
      }
      break block3;
     }
     $5(4);
     wasm2js_trap();
    }
    $5(4);
    wasm2js_trap();
   }
   $4_1 = 4;
   $3_1 = 0;
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 >> 2] = $3_1;
 }
 
 function $46($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 + 16 >> 2] = 0;
  HEAP32[$5_1 + 8 >> 2] = 0;
  HEAP32[$5_1 + 12 >> 2] = 4;
  block1 : {
   block : {
    if (!$1_1) {
     $7_1 = 4;
     break block;
    }
    $9_1 = $1_1;
    $6_1 = Math_imul($9_1, 12);
    $7_1 = $55($6_1);
    if (!$7_1) {
     break block1
    }
   }
   HEAP32[$5_1 + 28 >> 2] = 0;
   HEAP32[$5_1 + 24 >> 2] = $7_1;
   HEAP32[$5_1 + 20 >> 2] = $9_1;
   $110($5_1 + 20 | 0, $1_1, $5_1 + 8 | 0);
   $9_1 = HEAP32[$5_1 + 28 >> 2];
   $11_1 = HEAP32[$5_1 + 24 >> 2];
   $13_1 = HEAP32[$5_1 + 20 >> 2];
   if ($2_1) {
    $7_1 = 0;
    while (1) {
     block2 : {
      block3 : {
       if (($4_1 | 0) != ($7_1 | 0)) {
        $6_1 = HEAP32[$3_1 + 4 >> 2];
        $8_1 = HEAP32[$3_1 >> 2];
        if ($8_1 >>> 0 >= $1_1 >>> 0) {
         break block2
        }
        if ($8_1 >>> 0 >= $9_1 >>> 0) {
         break block3
        }
        $10_1 = Math_imul($8_1, 12) + $11_1 | 0;
        $12_1 = HEAP32[$10_1 + 8 >> 2];
        if (($12_1 | 0) == HEAP32[$10_1 >> 2]) {
         $6($10_1)
        }
        HEAP32[HEAP32[$10_1 + 4 >> 2] + ($12_1 << 2) >> 2] = $7_1;
        HEAP32[$10_1 + 8 >> 2] = $12_1 + 1;
        break block2;
       }
       $9($4_1, $4_1, 1057908);
       wasm2js_trap();
      }
      $9($8_1, $9_1, 1057828);
      wasm2js_trap();
     }
     block4 : {
      if ($1_1 >>> 0 <= $6_1 >>> 0) {
       break block4
      }
      if (($6_1 | 0) == ($8_1 | 0)) {
       break block4
      }
      if ($6_1 >>> 0 < $9_1 >>> 0) {
       $6_1 = Math_imul($6_1, 12) + $11_1 | 0;
       $8_1 = HEAP32[$6_1 + 8 >> 2];
       if (($8_1 | 0) == HEAP32[$6_1 >> 2]) {
        $6($6_1)
       }
       HEAP32[HEAP32[$6_1 + 4 >> 2] + ($8_1 << 2) >> 2] = $7_1;
       HEAP32[$6_1 + 8 >> 2] = $8_1 + 1;
       break block4;
      }
      $9($6_1, $9_1, 1057844);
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
   HEAP32[$0_1 + 8 >> 2] = $9_1;
   HEAP32[$0_1 + 4 >> 2] = $11_1;
   HEAP32[$0_1 >> 2] = $13_1;
   global$0 = $5_1 + 32 | 0;
   return;
  }
  $5(4);
  wasm2js_trap();
 }
 
 function $47($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 + 16 >> 2] = 0;
  HEAP32[$5_1 + 8 >> 2] = 0;
  HEAP32[$5_1 + 12 >> 2] = 4;
  block1 : {
   block : {
    if (!$1_1) {
     $7_1 = 4;
     break block;
    }
    $9_1 = $1_1;
    $6_1 = Math_imul($9_1, 12);
    $7_1 = $55($6_1);
    if (!$7_1) {
     break block1
    }
   }
   HEAP32[$5_1 + 28 >> 2] = 0;
   HEAP32[$5_1 + 24 >> 2] = $7_1;
   HEAP32[$5_1 + 20 >> 2] = $9_1;
   $110($5_1 + 20 | 0, $1_1, $5_1 + 8 | 0);
   $9_1 = HEAP32[$5_1 + 28 >> 2];
   $11_1 = HEAP32[$5_1 + 24 >> 2];
   $13_1 = HEAP32[$5_1 + 20 >> 2];
   if ($2_1) {
    $7_1 = 0;
    while (1) {
     block2 : {
      block3 : {
       if (($4_1 | 0) != ($7_1 | 0)) {
        $6_1 = HEAP32[$3_1 + 4 >> 2];
        $8_1 = HEAP32[$3_1 >> 2];
        if ($8_1 >>> 0 >= $1_1 >>> 0) {
         break block2
        }
        if ($8_1 >>> 0 >= $9_1 >>> 0) {
         break block3
        }
        $10_1 = Math_imul($8_1, 12) + $11_1 | 0;
        $12_1 = HEAP32[$10_1 + 8 >> 2];
        if (($12_1 | 0) == HEAP32[$10_1 >> 2]) {
         $6($10_1)
        }
        HEAP32[HEAP32[$10_1 + 4 >> 2] + ($12_1 << 2) >> 2] = $7_1;
        HEAP32[$10_1 + 8 >> 2] = $12_1 + 1;
        break block2;
       }
       $9($4_1, $4_1, 1057924);
       wasm2js_trap();
      }
      $9($8_1, $9_1, 1057828);
      wasm2js_trap();
     }
     block4 : {
      if ($1_1 >>> 0 <= $6_1 >>> 0) {
       break block4
      }
      if (($6_1 | 0) == ($8_1 | 0)) {
       break block4
      }
      if ($6_1 >>> 0 < $9_1 >>> 0) {
       $6_1 = Math_imul($6_1, 12) + $11_1 | 0;
       $8_1 = HEAP32[$6_1 + 8 >> 2];
       if (($8_1 | 0) == HEAP32[$6_1 >> 2]) {
        $6($6_1)
       }
       HEAP32[HEAP32[$6_1 + 4 >> 2] + ($8_1 << 2) >> 2] = $7_1;
       HEAP32[$6_1 + 8 >> 2] = $8_1 + 1;
       break block4;
      }
      $9($6_1, $9_1, 1057844);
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
   HEAP32[$0_1 + 8 >> 2] = $9_1;
   HEAP32[$0_1 + 4 >> 2] = $11_1;
   HEAP32[$0_1 >> 2] = $13_1;
   global$0 = $5_1 + 32 | 0;
   return;
  }
  $5(4);
  wasm2js_trap();
 }
 
 function $48($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1) {
  var $9_1 = 0, $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = 0, $20_1 = Math_fround(0), $21_1 = 0, $22_1 = Math_fround(0), $23_1 = 0, $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = 0, $27_1 = Math_fround(0), $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = Math_fround(0), $37_1 = Math_fround(0), $38_1 = 0, $39_1 = 0, $40_1 = Math_fround(0), $41_1 = Math_fround(0), $42_1 = 0, $43_1 = 0, $44_1 = Math_fround(0), $45_1 = 0, $46_1 = Math_fround(0), $47_1 = Math_fround(0), $48_1 = Math_fround(0), $49_1 = Math_fround(0), $50_1 = Math_fround(0), $51_1 = Math_fround(0), $52_1 = Math_fround(0), $53_1 = Math_fround(0), $54_1 = Math_fround(0), $55_1 = Math_fround(0), $56_1 = Math_fround(0), $57_1 = Math_fround(0), $58_1 = Math_fround(0);
  $9_1 = global$0 + -64 | 0;
  global$0 = $9_1;
  HEAP32[$9_1 + 32 >> 2] = 0;
  HEAP32[$9_1 + 24 >> 2] = 0;
  HEAP32[$9_1 + 28 >> 2] = 0;
  $45($9_1 + 4 | 0, $9_1 + 24 | 0, $2_1);
  if ($2_1) {
   $42_1 = HEAP32[$9_1 + 8 >> 2];
   $38_1 = HEAP32[$9_1 + 12 >> 2];
   while (1) {
    $26_1 = Math_imul($28_1, 48) + $1_1 | 0;
    HEAP32[$9_1 + 20 >> 2] = HEAP32[$26_1 + 4 >> 2];
    $39_1 = HEAP32[$26_1 >> 2];
    HEAP32[$9_1 + 16 >> 2] = $39_1;
    $43_1 = $28_1 + 1 | 0;
    $30_1 = Math_imul($28_1, 12) + $42_1 | 0;
    $33_1 = 0;
    while (1) {
     block : {
      $19_1 = HEAP32[($9_1 + 16 | 0) + $33_1 >> 2];
      if ($19_1 >>> 0 >= $4_1 >>> 0) {
       break block
      }
      if ($6_1 >>> 0 > $19_1 >>> 0) {
       $12_1 = Math_imul($19_1, 144) + $3_1 | 0;
       block1 : {
        if (($19_1 | 0) != ($39_1 | 0)) {
         $18_1 = HEAPF32[$12_1 + 128 >> 2];
         $27_1 = HEAPF32[$26_1 + 24 >> 2];
         $20_1 = HEAPF32[$12_1 + 132 >> 2];
         $22_1 = HEAPF32[$26_1 + 20 >> 2];
         $13_1 = Math_fround(Math_fround($18_1 * $27_1) - Math_fround($20_1 * $22_1));
         $14_1 = Math_fround($13_1 + $13_1);
         $13_1 = HEAPF32[$12_1 + 136 >> 2];
         $10_1 = HEAPF32[$26_1 + 28 >> 2];
         $16_1 = Math_fround(Math_fround($13_1 * $22_1) - Math_fround($18_1 * $10_1));
         $11_1 = Math_fround($16_1 + $16_1);
         break block1;
        }
        $18_1 = HEAPF32[$12_1 + 128 >> 2];
        $27_1 = HEAPF32[$26_1 + 12 >> 2];
        $20_1 = HEAPF32[$12_1 + 132 >> 2];
        $22_1 = HEAPF32[$26_1 + 8 >> 2];
        $13_1 = Math_fround(Math_fround($18_1 * $27_1) - Math_fround($20_1 * $22_1));
        $14_1 = Math_fround($13_1 + $13_1);
        $13_1 = HEAPF32[$12_1 + 136 >> 2];
        $10_1 = HEAPF32[$26_1 + 16 >> 2];
        $16_1 = Math_fround(Math_fround($13_1 * $22_1) - Math_fround($18_1 * $10_1));
        $11_1 = Math_fround($16_1 + $16_1);
       }
       $16_1 = HEAPF32[$12_1 + 124 >> 2];
       $17_1 = Math_fround($10_1 + Math_fround($16_1 * $14_1));
       $10_1 = Math_fround(Math_fround($20_1 * $10_1) - Math_fround($13_1 * $27_1));
       $10_1 = Math_fround($10_1 + $10_1);
       $40_1 = Math_fround($17_1 + Math_fround(Math_fround($18_1 * $11_1) - Math_fround($20_1 * $10_1)));
       $22_1 = Math_fround(Math_fround($22_1 + Math_fround($16_1 * $10_1)) + Math_fround(Math_fround($20_1 * $14_1) - Math_fround($13_1 * $11_1)));
       $27_1 = Math_fround(Math_fround($27_1 + Math_fround($16_1 * $11_1)) + Math_fround(Math_fround($13_1 * $10_1) - Math_fround($18_1 * $14_1)));
       if ($8_1 >>> 0 > $19_1 >>> 0) {
        $21_1 = Math_imul($19_1, 12) + $7_1 | 0;
        $15_1 = HEAP32[$21_1 + 8 >> 2];
        if (!$15_1) {
         break block
        }
        $44_1 = HEAPF32[$12_1 + 40 >> 2];
        $23_1 = Math_imul($19_1, 36) + $5_1 | 0;
        $32_1 = HEAP32[$21_1 + 4 >> 2];
        $45_1 = $32_1 + ($15_1 << 2) | 0;
        block2 : {
         while (1) {
          block3 : {
           $12_1 = HEAP32[$32_1 >> 2];
           if (($12_1 | 0) != ($28_1 | 0)) {
            if ($2_1 >>> 0 <= $12_1 >>> 0) {
             break block2
            }
            $29_1 = Math_imul($12_1, 48) + $1_1 | 0;
            $12_1 = HEAP32[$29_1 >> 2] == ($19_1 | 0);
            $11_1 = HEAPF32[($12_1 ? 16 : 28) + $29_1 >> 2];
            $10_1 = HEAPF32[($12_1 ? 12 : 24) + $29_1 >> 2];
            $24_1 = Math_fround(Math_fround($20_1 * $11_1) - Math_fround($13_1 * $10_1));
            $14_1 = HEAPF32[($12_1 ? 8 : 20) + $29_1 >> 2];
            $15_1 = 0;
            while (1) {
             $12_1 = $9_1 + 24 | 0;
             $21_1 = $12_1 + $15_1 | 0;
             HEAP32[$21_1 + 8 >> 2] = 0;
             HEAP32[$21_1 >> 2] = 0;
             HEAP32[$21_1 + 4 >> 2] = 0;
             $15_1 = $15_1 + 12 | 0;
             if (($15_1 | 0) != 36) {
              continue
             }
             break;
            };
            $17_1 = Math_fround(Math_fround($18_1 * $10_1) - Math_fround($20_1 * $14_1));
            $17_1 = Math_fround($17_1 + $17_1);
            $25_1 = Math_fround($11_1 + Math_fround($16_1 * $17_1));
            $11_1 = Math_fround(Math_fround($13_1 * $14_1) - Math_fround($18_1 * $11_1));
            $11_1 = Math_fround($11_1 + $11_1);
            $24_1 = Math_fround($24_1 + $24_1);
            $41_1 = Math_fround($25_1 + Math_fround(Math_fround($18_1 * $11_1) - Math_fround($20_1 * $24_1)));
            $10_1 = Math_fround(Math_fround($10_1 + Math_fround($16_1 * $11_1)) + Math_fround(Math_fround($13_1 * $24_1) - Math_fround($18_1 * $17_1)));
            $24_1 = Math_fround(Math_fround($14_1 + Math_fround($16_1 * $24_1)) + Math_fround(Math_fround($20_1 * $17_1) - Math_fround($13_1 * $11_1)));
            $46_1 = HEAPF32[$23_1 + 32 >> 2];
            $47_1 = HEAPF32[$23_1 + 28 >> 2];
            $48_1 = HEAPF32[$23_1 + 24 >> 2];
            $49_1 = HEAPF32[$23_1 + 20 >> 2];
            $50_1 = HEAPF32[$23_1 + 16 >> 2];
            $51_1 = HEAPF32[$23_1 + 12 >> 2];
            $52_1 = HEAPF32[$23_1 + 8 >> 2];
            $53_1 = HEAPF32[$23_1 + 4 >> 2];
            $54_1 = HEAPF32[$23_1 >> 2];
            $31_1 = 0;
            while (1) {
             $17_1 = HEAPF32[$31_1 + 1058420 >> 2];
             $34_1 = HEAPF32[$31_1 + 1058416 >> 2];
             $55_1 = Math_fround(Math_fround($17_1 * $22_1) - Math_fround($27_1 * $34_1));
             $35_1 = HEAPF32[$31_1 + 1058424 >> 2];
             $56_1 = Math_fround(Math_fround($40_1 * $34_1) - Math_fround($35_1 * $22_1));
             $57_1 = Math_fround(Math_fround($27_1 * $35_1) - Math_fround($40_1 * $17_1));
             $15_1 = -36;
             $21_1 = $12_1;
             while (1) {
              $25_1 = HEAPF32[$15_1 + 1058460 >> 2];
              $36_1 = HEAPF32[$15_1 + 1058456 >> 2];
              $14_1 = Math_fround(Math_fround($10_1 * $25_1) - Math_fround($41_1 * $36_1));
              $37_1 = HEAPF32[$15_1 + 1058452 >> 2];
              $11_1 = Math_fround(Math_fround($41_1 * $37_1) - Math_fround($25_1 * $24_1));
              $58_1 = Math_fround($44_1 * Math_fround(Math_fround($35_1 * $25_1) + Math_fround(Math_fround($17_1 * $36_1) + Math_fround($34_1 * $37_1))));
              $25_1 = Math_fround(Math_fround($36_1 * $24_1) - Math_fround($10_1 * $37_1));
              HEAPF32[$21_1 >> 2] = $58_1 + Math_fround(Math_fround(Math_fround($57_1 * Math_fround(Math_fround(Math_fround($14_1 * $54_1) + Math_fround($53_1 * $11_1)) + Math_fround($25_1 * $52_1))) + Math_fround($56_1 * Math_fround(Math_fround(Math_fround($14_1 * $51_1) + Math_fround($11_1 * $50_1)) + Math_fround($25_1 * $49_1)))) + Math_fround($55_1 * Math_fround(Math_fround(Math_fround($14_1 * $48_1) + Math_fround($11_1 * $47_1)) + Math_fround($25_1 * $46_1))));
              $21_1 = $21_1 + 4 | 0;
              $15_1 = $15_1 + 12 | 0;
              if ($15_1) {
               continue
              }
              break;
             };
             $12_1 = $12_1 + 12 | 0;
             $31_1 = $31_1 + 12 | 0;
             if (($31_1 | 0) != 36) {
              continue
             }
             break;
            };
            if ($28_1 >>> 0 >= $38_1 >>> 0) {
             break block3
            }
            $14_1 = HEAPF32[$29_1 + 36 >> 2];
            $11_1 = HEAPF32[$29_1 + 40 >> 2];
            $10_1 = HEAPF32[$29_1 + 44 >> 2];
            HEAPF32[$30_1 >> 2] = Math_fround(Math_fround(Math_fround(HEAPF32[$9_1 + 24 >> 2] * $14_1) + Math_fround(HEAPF32[$9_1 + 28 >> 2] * $11_1)) + Math_fround(HEAPF32[$9_1 + 32 >> 2] * $10_1)) + HEAPF32[$30_1 >> 2];
            HEAPF32[$30_1 + 4 >> 2] = HEAPF32[$30_1 + 4 >> 2] + Math_fround(Math_fround(Math_fround($14_1 * HEAPF32[$9_1 + 36 >> 2]) + Math_fround($11_1 * HEAPF32[$9_1 + 40 >> 2])) + Math_fround($10_1 * HEAPF32[$9_1 + 44 >> 2]));
            HEAPF32[$30_1 + 8 >> 2] = HEAPF32[$30_1 + 8 >> 2] + Math_fround(Math_fround(Math_fround($14_1 * HEAPF32[$9_1 + 48 >> 2]) + Math_fround($11_1 * HEAPF32[$9_1 + 52 >> 2])) + Math_fround($10_1 * HEAPF32[$9_1 + 56 >> 2]));
           }
           $32_1 = $32_1 + 4 | 0;
           if (($45_1 | 0) != ($32_1 | 0)) {
            continue
           }
           break block;
          }
          break;
         };
         $9($28_1, $38_1, 1058452);
         wasm2js_trap();
        }
        $9($12_1, $2_1, 1058400);
        wasm2js_trap();
       }
       $9($19_1, $8_1, 1058384);
       wasm2js_trap();
      }
      $9($19_1, $6_1, 1058368);
      wasm2js_trap();
     }
     $33_1 = $33_1 + 4 | 0;
     if (($33_1 | 0) != 8) {
      continue
     }
     break;
    };
    $28_1 = $43_1;
    if (($28_1 | 0) != ($2_1 | 0)) {
     continue
    }
    break;
   };
  }
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$9_1 + 12 >> 2];
  $1_1 = HEAP32[$9_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$9_1 + 4 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $9_1 - -64 | 0;
 }
 
 function $49($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1) {
  var $9_1 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = 0, $21_1 = Math_fround(0), $22_1 = 0, $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = Math_fround(0), $34_1 = Math_fround(0), $35_1 = 0, $36_1 = Math_fround(0), $37_1 = Math_fround(0), $38_1 = 0, $39_1 = 0, $40_1 = Math_fround(0), $41_1 = Math_fround(0), $42_1 = 0, $43_1 = 0, $44_1 = Math_fround(0), $45_1 = 0, $46_1 = Math_fround(0), $47_1 = Math_fround(0), $48_1 = Math_fround(0), $49_1 = Math_fround(0), $50_1 = Math_fround(0), $51_1 = Math_fround(0), $52_1 = Math_fround(0), $53_1 = Math_fround(0), $54_1 = Math_fround(0), $55_1 = Math_fround(0), $56_1 = Math_fround(0), $57_1 = Math_fround(0), $58_1 = Math_fround(0);
  $9_1 = global$0 - 96 | 0;
  global$0 = $9_1;
  HEAP32[$9_1 + 64 >> 2] = 0;
  HEAP32[$9_1 + 56 >> 2] = 0;
  HEAP32[$9_1 + 60 >> 2] = 0;
  $45($9_1 + 12 | 0, $9_1 + 56 | 0, $2_1);
  if ($2_1) {
   $42_1 = HEAP32[$9_1 + 16 >> 2];
   $38_1 = HEAP32[$9_1 + 20 >> 2];
   while (1) {
    $20_1 = Math_imul($28_1, 84) + $1_1 | 0;
    HEAP32[$9_1 + 32 >> 2] = $20_1 + 56;
    HEAP32[$9_1 + 28 >> 2] = $20_1 + 44;
    HEAP32[$9_1 + 24 >> 2] = $20_1 + 32;
    HEAP32[$9_1 + 40 >> 2] = HEAP32[$20_1 + 4 >> 2];
    $39_1 = HEAP32[$20_1 >> 2];
    HEAP32[$9_1 + 36 >> 2] = $39_1;
    $43_1 = $28_1 + 1 | 0;
    $29_1 = Math_imul($28_1, 12) + $42_1 | 0;
    $31_1 = 0;
    while (1) {
     block : {
      $22_1 = HEAP32[($9_1 + 36 | 0) + $31_1 >> 2];
      if ($22_1 >>> 0 >= $4_1 >>> 0) {
       break block
      }
      if ($6_1 >>> 0 > $22_1 >>> 0) {
       $12_1 = Math_imul($22_1, 144) + $3_1 | 0;
       block1 : {
        if (($22_1 | 0) != ($39_1 | 0)) {
         $21_1 = HEAPF32[$12_1 + 128 >> 2];
         $14_1 = HEAPF32[$20_1 + 24 >> 2];
         $23_1 = HEAPF32[$12_1 + 132 >> 2];
         $24_1 = HEAPF32[$20_1 + 20 >> 2];
         $15_1 = Math_fround(Math_fround($21_1 * $14_1) - Math_fround($23_1 * $24_1));
         $16_1 = Math_fround($15_1 + $15_1);
         $15_1 = HEAPF32[$12_1 + 136 >> 2];
         $17_1 = HEAPF32[$20_1 + 28 >> 2];
         $18_1 = Math_fround(Math_fround($15_1 * $24_1) - Math_fround($21_1 * $17_1));
         $10_1 = Math_fround($18_1 + $18_1);
         break block1;
        }
        $21_1 = HEAPF32[$12_1 + 128 >> 2];
        $14_1 = HEAPF32[$20_1 + 12 >> 2];
        $23_1 = HEAPF32[$12_1 + 132 >> 2];
        $24_1 = HEAPF32[$20_1 + 8 >> 2];
        $15_1 = Math_fround(Math_fround($21_1 * $14_1) - Math_fround($23_1 * $24_1));
        $16_1 = Math_fround($15_1 + $15_1);
        $15_1 = HEAPF32[$12_1 + 136 >> 2];
        $17_1 = HEAPF32[$20_1 + 16 >> 2];
        $18_1 = Math_fround(Math_fround($15_1 * $24_1) - Math_fround($21_1 * $17_1));
        $10_1 = Math_fround($18_1 + $18_1);
       }
       $18_1 = HEAPF32[$12_1 + 124 >> 2];
       $19_1 = Math_fround($17_1 + Math_fround($18_1 * $16_1));
       $17_1 = Math_fround(Math_fround($23_1 * $17_1) - Math_fround($15_1 * $14_1));
       $17_1 = Math_fround($17_1 + $17_1);
       $40_1 = Math_fround($19_1 + Math_fround(Math_fround($21_1 * $10_1) - Math_fround($23_1 * $17_1)));
       $24_1 = Math_fround(Math_fround($24_1 + Math_fround($18_1 * $17_1)) + Math_fround(Math_fround($23_1 * $16_1) - Math_fround($15_1 * $10_1)));
       $17_1 = Math_fround(Math_fround($14_1 + Math_fround($18_1 * $10_1)) + Math_fround(Math_fround($15_1 * $17_1) - Math_fround($21_1 * $16_1)));
       if ($8_1 >>> 0 > $22_1 >>> 0) {
        $13_1 = Math_imul($22_1, 12) + $7_1 | 0;
        $11_1 = HEAP32[$13_1 + 8 >> 2];
        if (!$11_1) {
         break block
        }
        $44_1 = HEAPF32[$12_1 + 40 >> 2];
        $12_1 = Math_imul($22_1, 36) + $5_1 | 0;
        $30_1 = HEAP32[$13_1 + 4 >> 2];
        $45_1 = $30_1 + ($11_1 << 2) | 0;
        block2 : {
         while (1) {
          block3 : {
           $13_1 = HEAP32[$30_1 >> 2];
           if (($13_1 | 0) != ($28_1 | 0)) {
            if ($2_1 >>> 0 <= $13_1 >>> 0) {
             break block2
            }
            $13_1 = Math_imul($13_1, 84) + $1_1 | 0;
            $11_1 = HEAP32[$13_1 >> 2] == ($22_1 | 0);
            $16_1 = HEAPF32[($11_1 ? 8 : 20) + $13_1 >> 2];
            $10_1 = HEAPF32[$13_1 + ($11_1 ? 16 : 28) >> 2];
            $14_1 = HEAPF32[$13_1 + ($11_1 ? 12 : 24) >> 2];
            HEAP32[$9_1 + 52 >> 2] = $13_1 + 56;
            HEAP32[$9_1 + 48 >> 2] = $13_1 + 44;
            HEAP32[$9_1 + 44 >> 2] = $13_1 + 32;
            $25_1 = Math_fround(Math_fround($23_1 * $10_1) - Math_fround($15_1 * $14_1));
            $11_1 = 0;
            while (1) {
             $32_1 = $9_1 + 56 | 0;
             $27_1 = $32_1 + $11_1 | 0;
             HEAP32[$27_1 + 8 >> 2] = 0;
             HEAP32[$27_1 >> 2] = 0;
             HEAP32[$27_1 + 4 >> 2] = 0;
             $11_1 = $11_1 + 12 | 0;
             if (($11_1 | 0) != 36) {
              continue
             }
             break;
            };
            $19_1 = Math_fround(Math_fround($21_1 * $14_1) - Math_fround($23_1 * $16_1));
            $19_1 = Math_fround($19_1 + $19_1);
            $26_1 = Math_fround($10_1 + Math_fround($18_1 * $19_1));
            $10_1 = Math_fround(Math_fround($15_1 * $16_1) - Math_fround($21_1 * $10_1));
            $10_1 = Math_fround($10_1 + $10_1);
            $25_1 = Math_fround($25_1 + $25_1);
            $41_1 = Math_fround($26_1 + Math_fround(Math_fround($21_1 * $10_1) - Math_fround($23_1 * $25_1)));
            $14_1 = Math_fround(Math_fround($14_1 + Math_fround($18_1 * $10_1)) + Math_fround(Math_fround($15_1 * $25_1) - Math_fround($21_1 * $19_1)));
            $25_1 = Math_fround(Math_fround($16_1 + Math_fround($18_1 * $25_1)) + Math_fround(Math_fround($23_1 * $19_1) - Math_fround($15_1 * $10_1)));
            $46_1 = HEAPF32[$12_1 + 32 >> 2];
            $47_1 = HEAPF32[$12_1 + 28 >> 2];
            $48_1 = HEAPF32[$12_1 + 24 >> 2];
            $49_1 = HEAPF32[$12_1 + 20 >> 2];
            $50_1 = HEAPF32[$12_1 + 16 >> 2];
            $51_1 = HEAPF32[$12_1 + 12 >> 2];
            $52_1 = HEAPF32[$12_1 + 8 >> 2];
            $53_1 = HEAPF32[$12_1 + 4 >> 2];
            $54_1 = HEAPF32[$12_1 >> 2];
            $27_1 = 0;
            while (1) {
             $11_1 = HEAP32[($9_1 + 24 | 0) + ($27_1 << 2) >> 2];
             $19_1 = HEAPF32[$11_1 + 4 >> 2];
             $33_1 = HEAPF32[$11_1 >> 2];
             $55_1 = Math_fround(Math_fround($19_1 * $24_1) - Math_fround($17_1 * $33_1));
             $34_1 = HEAPF32[$11_1 + 8 >> 2];
             $56_1 = Math_fround(Math_fround($40_1 * $33_1) - Math_fround($34_1 * $24_1));
             $57_1 = Math_fround(Math_fround($17_1 * $34_1) - Math_fround($40_1 * $19_1));
             $11_1 = 0;
             while (1) {
              $35_1 = HEAP32[($9_1 + 44 | 0) + $11_1 >> 2];
              $26_1 = HEAPF32[$35_1 + 8 >> 2];
              $36_1 = HEAPF32[$35_1 + 4 >> 2];
              $16_1 = Math_fround(Math_fround($14_1 * $26_1) - Math_fround($41_1 * $36_1));
              $37_1 = HEAPF32[$35_1 >> 2];
              $10_1 = Math_fround(Math_fround($41_1 * $37_1) - Math_fround($26_1 * $25_1));
              $58_1 = Math_fround($44_1 * Math_fround(Math_fround($34_1 * $26_1) + Math_fround(Math_fround($19_1 * $36_1) + Math_fround($33_1 * $37_1))));
              $26_1 = Math_fround(Math_fround($36_1 * $25_1) - Math_fround($14_1 * $37_1));
              HEAPF32[$11_1 + $32_1 >> 2] = $58_1 + Math_fround(Math_fround(Math_fround($57_1 * Math_fround(Math_fround(Math_fround($16_1 * $54_1) + Math_fround($53_1 * $10_1)) + Math_fround($26_1 * $52_1))) + Math_fround($56_1 * Math_fround(Math_fround(Math_fround($16_1 * $51_1) + Math_fround($10_1 * $50_1)) + Math_fround($26_1 * $49_1)))) + Math_fround($55_1 * Math_fround(Math_fround(Math_fround($16_1 * $48_1) + Math_fround($10_1 * $47_1)) + Math_fround($26_1 * $46_1))));
              $11_1 = $11_1 + 4 | 0;
              if (($11_1 | 0) != 12) {
               continue
              }
              break;
             };
             $32_1 = $32_1 + 12 | 0;
             $27_1 = $27_1 + 1 | 0;
             if (($27_1 | 0) != 3) {
              continue
             }
             break;
            };
            if ($28_1 >>> 0 >= $38_1 >>> 0) {
             break block3
            }
            $16_1 = HEAPF32[$13_1 + 72 >> 2];
            $10_1 = HEAPF32[$13_1 + 76 >> 2];
            $14_1 = HEAPF32[$13_1 + 80 >> 2];
            HEAPF32[$29_1 >> 2] = Math_fround(Math_fround(Math_fround(HEAPF32[$9_1 + 56 >> 2] * $16_1) + Math_fround(HEAPF32[$9_1 + 60 >> 2] * $10_1)) + Math_fround(HEAPF32[$9_1 + 64 >> 2] * $14_1)) + HEAPF32[$29_1 >> 2];
            HEAPF32[$29_1 + 4 >> 2] = HEAPF32[$29_1 + 4 >> 2] + Math_fround(Math_fround(Math_fround($16_1 * HEAPF32[$9_1 + 68 >> 2]) + Math_fround($10_1 * HEAPF32[$9_1 + 72 >> 2])) + Math_fround($14_1 * HEAPF32[$9_1 + 76 >> 2]));
            HEAPF32[$29_1 + 8 >> 2] = HEAPF32[$29_1 + 8 >> 2] + Math_fround(Math_fround(Math_fround($16_1 * HEAPF32[$9_1 + 80 >> 2]) + Math_fround($10_1 * HEAPF32[$9_1 + 84 >> 2])) + Math_fround($14_1 * HEAPF32[$9_1 + 88 >> 2]));
           }
           $30_1 = $30_1 + 4 | 0;
           if (($45_1 | 0) != ($30_1 | 0)) {
            continue
           }
           break block;
          }
          break;
         };
         $9($28_1, $38_1, 1058352);
         wasm2js_trap();
        }
        $9($13_1, $2_1, 1058336);
        wasm2js_trap();
       }
       $9($22_1, $8_1, 1058320);
       wasm2js_trap();
      }
      $9($22_1, $6_1, 1058304);
      wasm2js_trap();
     }
     $31_1 = $31_1 + 4 | 0;
     if (($31_1 | 0) != 8) {
      continue
     }
     break;
    };
    $28_1 = $43_1;
    if (($28_1 | 0) != ($2_1 | 0)) {
     continue
    }
    break;
   };
  }
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$9_1 + 20 >> 2];
  $1_1 = HEAP32[$9_1 + 16 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$9_1 + 12 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $9_1 + 96 | 0;
 }
 
 function $50($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
  var $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = 0, $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = Math_fround(0), $28_1 = Math_fround(0), $29_1 = Math_fround(0), $30_1 = Math_fround(0), $31_1 = Math_fround(0), $32_1 = Math_fround(0), $33_1 = Math_fround(0), $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = Math_fround(0), $37_1 = Math_fround(0);
  $12_1 = global$0 - 192 | 0;
  global$0 = $12_1;
  $118($12_1 + 60 | 0, $2_1, $3_1, $4_1, $5_1);
  while (1) {
   $26_1 = $13_1;
   $13_1 = HEAPF32[($12_1 + 60 | 0) + $16_1 >> 2];
   $13_1 = Math_fround($26_1 + Math_fround($13_1 * $13_1));
   $16_1 = $16_1 + 4 | 0;
   if (($16_1 | 0) != 36) {
    continue
   }
   break;
  };
  $27_1 = HEAPF32[$5_1 + 8 >> 2];
  $28_1 = HEAPF32[$5_1 >> 2];
  $29_1 = HEAPF32[$5_1 + 4 >> 2];
  $22_1 = HEAPF32[$5_1 + 32 >> 2];
  $30_1 = HEAPF32[$5_1 + 24 >> 2];
  $31_1 = HEAPF32[$5_1 + 28 >> 2];
  $18_1 = HEAPF32[$12_1 + 68 >> 2];
  $23_1 = HEAPF32[$12_1 + 60 >> 2];
  $19_1 = HEAPF32[$12_1 + 64 >> 2];
  $20_1 = HEAPF32[$12_1 + 80 >> 2];
  $32_1 = HEAPF32[$12_1 + 72 >> 2];
  $37_1 = HEAPF32[$12_1 + 76 >> 2];
  $13_1 = Math_fround(Math_sqrt($13_1));
  $13_1 = $13_1 != $13_1 ? Math_fround(9.99999993922529e-09) : $13_1;
  $13_1 = $13_1 > Math_fround(9.99999993922529e-09) ? $13_1 : Math_fround(9.99999993922529e-09);
  $15_1 = Math_fround(HEAPF32[$12_1 + 84 >> 2] / $13_1);
  $24_1 = HEAPF32[$5_1 + 12 >> 2];
  $14_1 = Math_fround(HEAPF32[$12_1 + 88 >> 2] / $13_1);
  $33_1 = HEAPF32[$5_1 + 16 >> 2];
  $17_1 = Math_fround(HEAPF32[$12_1 + 92 >> 2] / $13_1);
  $34_1 = HEAPF32[$5_1 + 20 >> 2];
  $36_1 = Math_fround(Math_fround(Math_fround($15_1 * $24_1) + Math_fround($14_1 * $33_1)) + Math_fround($17_1 * $34_1));
  HEAPF32[$12_1 + 176 >> 2] = $36_1;
  $25_1 = Math_fround(Math_fround(Math_fround($15_1 * $30_1) + Math_fround($14_1 * $31_1)) + Math_fround($17_1 * $22_1));
  HEAPF32[$12_1 + 188 >> 2] = $25_1;
  $15_1 = Math_fround(Math_fround(Math_fround($15_1 * $28_1) + Math_fround($14_1 * $29_1)) + Math_fround($17_1 * $27_1));
  HEAPF32[$12_1 + 164 >> 2] = $15_1;
  HEAPF32[$12_1 + 152 >> 2] = -Math_fround($15_1 + Math_fround($36_1 + $25_1));
  $15_1 = Math_fround($32_1 / $13_1);
  $14_1 = Math_fround($37_1 / $13_1);
  $17_1 = Math_fround($20_1 / $13_1);
  $20_1 = Math_fround(Math_fround(Math_fround($24_1 * $15_1) + Math_fround($33_1 * $14_1)) + Math_fround($34_1 * $17_1));
  HEAPF32[$12_1 + 172 >> 2] = $20_1;
  $32_1 = Math_fround(Math_fround(Math_fround($15_1 * $30_1) + Math_fround($14_1 * $31_1)) + Math_fround($17_1 * $22_1));
  HEAPF32[$12_1 + 184 >> 2] = $32_1;
  $15_1 = Math_fround(Math_fround(Math_fround($15_1 * $28_1) + Math_fround($14_1 * $29_1)) + Math_fround($17_1 * $27_1));
  HEAPF32[$12_1 + 160 >> 2] = $15_1;
  HEAPF32[$12_1 + 148 >> 2] = -Math_fround($15_1 + Math_fround($20_1 + $32_1));
  $15_1 = Math_fround($23_1 / $13_1);
  $14_1 = Math_fround($19_1 / $13_1);
  $17_1 = Math_fround($18_1 / $13_1);
  $18_1 = Math_fround(Math_fround(Math_fround($24_1 * $15_1) + Math_fround($33_1 * $14_1)) + Math_fround($34_1 * $17_1));
  HEAPF32[$12_1 + 168 >> 2] = $18_1;
  $23_1 = Math_fround(Math_fround(Math_fround($15_1 * $30_1) + Math_fround($14_1 * $31_1)) + Math_fround($17_1 * $22_1));
  HEAPF32[$12_1 + 180 >> 2] = $23_1;
  $15_1 = Math_fround(Math_fround(Math_fround($15_1 * $28_1) + Math_fround($14_1 * $29_1)) + Math_fround($17_1 * $27_1));
  HEAPF32[$12_1 + 156 >> 2] = $15_1;
  HEAPF32[$12_1 + 144 >> 2] = -Math_fround($15_1 + Math_fround($18_1 + $23_1));
  $16_1 = $12_1 + 12 | 0;
  $26_1 = $13_1;
  $13_1 = Math_fround(Math_fround($6_1 * $8_1) * $9_1);
  $119($16_1, $0_1, $1_1, $4_1, $12_1 + 144 | 0, $26_1, $13_1 > Math_fround(9.999999682655225e-21) ? Math_fround(Math_fround(1.0) / $13_1) : Math_fround(0.0), $10_1);
  $8_1 = Math_fround(Math_fround($7_1 * $8_1) * $9_1);
  $32_1 = $8_1 > Math_fround(9.999999682655225e-21) ? Math_fround(Math_fround(1.0) / $8_1) : Math_fround(0.0);
  $37_1 = Math_fround($6_1 / $7_1);
  $36_1 = Math_fround(Math_abs($7_1));
  $10_1 = $16_1;
  $16_1 = 0;
  block : {
   while (1) {
    $21_1 = HEAP32[$4_1 + $16_1 >> 2];
    if ($21_1 >>> 0 >= $3_1 >>> 0) {
     break block
    }
    $21_1 = Math_imul($21_1, 12) + $2_1 | 0;
    HEAPF32[$21_1 + 8 >> 2] = HEAPF32[$21_1 + 8 >> 2] + HEAPF32[$10_1 + 8 >> 2];
    HEAPF32[$21_1 + 4 >> 2] = HEAPF32[$21_1 + 4 >> 2] + HEAPF32[$10_1 + 4 >> 2];
    HEAPF32[$21_1 >> 2] = HEAPF32[$21_1 >> 2] + HEAPF32[$10_1 >> 2];
    $10_1 = $10_1 + 12 | 0;
    $16_1 = $16_1 + 4 | 0;
    if (($16_1 | 0) != 16) {
     continue
    }
    break;
   };
   $118($12_1 + 108 | 0, $2_1, $3_1, $4_1, $5_1);
   $7_1 = HEAPF32[$12_1 + 128 >> 2];
   $8_1 = HEAPF32[$12_1 + 140 >> 2];
   $6_1 = HEAPF32[$12_1 + 116 >> 2];
   $15_1 = HEAPF32[$12_1 + 136 >> 2];
   $14_1 = HEAPF32[$12_1 + 120 >> 2];
   $17_1 = HEAPF32[$12_1 + 124 >> 2];
   $18_1 = HEAPF32[$12_1 + 132 >> 2];
   $23_1 = Math_fround(Math_fround($15_1 * $14_1) - Math_fround($17_1 * $18_1));
   $9_1 = HEAPF32[$12_1 + 112 >> 2];
   $13_1 = HEAPF32[$12_1 + 108 >> 2];
   $19_1 = Math_fround(Math_fround($9_1 * $18_1) - Math_fround($13_1 * $15_1));
   $20_1 = Math_fround(Math_fround($13_1 * $17_1) - Math_fround($9_1 * $14_1));
   $25_1 = Math_fround(Math_fround(Math_fround($23_1 * $24_1) + Math_fround($19_1 * $33_1)) + Math_fround($20_1 * $34_1));
   HEAPF32[$12_1 + 176 >> 2] = $25_1;
   $35_1 = Math_fround(Math_fround(Math_fround($23_1 * $30_1) + Math_fround($19_1 * $31_1)) + Math_fround($20_1 * $22_1));
   HEAPF32[$12_1 + 188 >> 2] = $35_1;
   $19_1 = Math_fround(Math_fround(Math_fround($28_1 * $23_1) + Math_fround($19_1 * $29_1)) + Math_fround($20_1 * $27_1));
   HEAPF32[$12_1 + 164 >> 2] = $19_1;
   HEAPF32[$12_1 + 152 >> 2] = -Math_fround($19_1 + Math_fround($25_1 + $35_1));
   $20_1 = Math_fround($7_1 * $18_1);
   $25_1 = Math_fround($8_1 * $14_1);
   $19_1 = Math_fround($20_1 - $25_1);
   $18_1 = Math_fround(Math_fround($13_1 * $8_1) - Math_fround($18_1 * $6_1));
   $14_1 = Math_fround(Math_fround($14_1 * $6_1) - Math_fround($13_1 * $7_1));
   $35_1 = Math_fround(Math_fround(Math_fround($19_1 * $24_1) + Math_fround($18_1 * $33_1)) + Math_fround($14_1 * $34_1));
   HEAPF32[$12_1 + 172 >> 2] = $35_1;
   $26_1 = Math_fround(Math_fround(Math_fround($19_1 * $30_1) + Math_fround($18_1 * $31_1)) + Math_fround($14_1 * $22_1));
   HEAPF32[$12_1 + 184 >> 2] = $26_1;
   $14_1 = Math_fround(Math_fround(Math_fround($28_1 * $19_1) + Math_fround($29_1 * $18_1)) + Math_fround($14_1 * $27_1));
   HEAPF32[$12_1 + 160 >> 2] = $14_1;
   HEAPF32[$12_1 + 148 >> 2] = -Math_fround($14_1 + Math_fround($35_1 + $26_1));
   $14_1 = Math_fround(Math_fround($17_1 * $8_1) - Math_fround($7_1 * $15_1));
   $8_1 = Math_fround(Math_fround($15_1 * $6_1) - Math_fround($8_1 * $9_1));
   $7_1 = Math_fround(Math_fround($7_1 * $9_1) - Math_fround($17_1 * $6_1));
   $24_1 = Math_fround(Math_fround(Math_fround($14_1 * $24_1) + Math_fround($8_1 * $33_1)) + Math_fround($7_1 * $34_1));
   HEAPF32[$12_1 + 168 >> 2] = $24_1;
   $22_1 = Math_fround(Math_fround(Math_fround($14_1 * $30_1) + Math_fround($8_1 * $31_1)) + Math_fround($7_1 * $22_1));
   HEAPF32[$12_1 + 180 >> 2] = $22_1;
   $7_1 = Math_fround(Math_fround(Math_fround($14_1 * $28_1) + Math_fround($8_1 * $29_1)) + Math_fround($7_1 * $27_1));
   HEAPF32[$12_1 + 156 >> 2] = $7_1;
   HEAPF32[$12_1 + 144 >> 2] = -Math_fround($7_1 + Math_fround($24_1 + $22_1));
   $10_1 = $12_1 + 60 | 0;
   $6_1 = Math_fround(Math_fround($6_1 * $23_1) + Math_fround(Math_fround($13_1 * $14_1) - Math_fround($9_1 * Math_fround($25_1 - $20_1))));
   $6_1 = $6_1 != $6_1 ? Math_fround(9.999999974752427e-07) : $6_1;
   $119($10_1, $0_1, $1_1, $4_1, $12_1 + 144 | 0, Math_fround(($6_1 > Math_fround(9.999999974752427e-07) ? $6_1 : Math_fround(9.999999974752427e-07)) - ($36_1 > Math_fround(9.999999960041972e-13) ? Math_fround($37_1 + Math_fround(1.0)) : Math_fround(1.0))), $32_1, $11_1);
   $16_1 = 0;
   block1 : {
    while (1) {
     $0_1 = HEAP32[$4_1 + $16_1 >> 2];
     if ($0_1 >>> 0 >= $3_1 >>> 0) {
      break block1
     }
     $0_1 = Math_imul($0_1, 12) + $2_1 | 0;
     HEAPF32[$0_1 + 8 >> 2] = HEAPF32[$0_1 + 8 >> 2] + HEAPF32[$10_1 + 8 >> 2];
     HEAPF32[$0_1 + 4 >> 2] = HEAPF32[$0_1 + 4 >> 2] + HEAPF32[$10_1 + 4 >> 2];
     HEAPF32[$0_1 >> 2] = HEAPF32[$0_1 >> 2] + HEAPF32[$10_1 >> 2];
     $10_1 = $10_1 + 12 | 0;
     $16_1 = $16_1 + 4 | 0;
     if (($16_1 | 0) != 16) {
      continue
     }
     break;
    };
    global$0 = $12_1 + 192 | 0;
    return;
   }
   $9($0_1, $3_1, 1058272);
   wasm2js_trap();
  }
  $9($21_1, $3_1, 1058288);
  wasm2js_trap();
 }
 
 function $51($0_1, $1_1) {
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
    return $82($1_1, $2_1, ($3_1 | 0) != 0) | 0;
   }
   return $83($1_1, $2_1, ($3_1 | 0) != 0) | 0;
  }
  return $84($1_1, $2_1, ($3_1 | 0) != 0, HEAPU16[$1_1 + 14 >> 1]) | 0;
 }
 
 function $52() {
  $21(1051588, 35, 1051608);
  wasm2js_trap();
 }
 
 function $53($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $5(0);
   wasm2js_trap();
  }
  $1_1 = 0;
  block1 : {
   $4_1 = HEAP32[$0_1 >> 2];
   $5_1 = $4_1 << 1;
   $2_1 = $2_1 >>> 0 < $5_1 >>> 0 ? $5_1 : $2_1;
   $2_1 = $2_1 >>> 0 <= 8 ? 8 : $2_1;
   if (($2_1 | 0) < 0) {
    $0_1 = $3_1 + 12 | 0
   } else {
    block : {
     if ($4_1) {
      $1_1 = $54(HEAP32[$0_1 + 4 >> 2], $4_1, $2_1);
      break block;
     }
     $1_1 = $55($2_1);
    }
    if ($1_1) {
     break block1
    }
    HEAP32[$3_1 + 12 >> 2] = 1;
    $1_1 = $2_1;
    $0_1 = $3_1 + 8 | 0;
   }
   HEAP32[$0_1 >> 2] = $1_1;
   $5(HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $54($0_1, $1_1, $2_1) {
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
         $60(1059396, 46, 1059444);
         wasm2js_trap();
        }
        $8_1 = HEAP32[265059];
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
             if (($4_1 | 0) == HEAP32[265053]) {
              break block3
             }
             if (($4_1 | 0) == HEAP32[265052]) {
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
             $141($4_1, $6_1);
             $4_1 = $3_1 - $1_1 | 0;
             if ($4_1 >>> 0 < 16) {
              break block6
             }
             HEAP32[$7_1 >> 2] = $1_1 | HEAP32[$7_1 >> 2] & 1 | 2;
             $1_1 = $1_1 + $5_1 | 0;
             HEAP32[$1_1 + 4 >> 2] = $4_1 | 3;
             $3_1 = $3_1 + $5_1 | 0;
             HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] | 1;
             $142($1_1, $4_1);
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
          $3_1 = $3_1 + HEAP32[265050] | 0;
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
          HEAP32[265052] = $1_1;
          HEAP32[265050] = $4_1;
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
         $142($1_1, $3_1);
         break block7;
        }
        $3_1 = $3_1 + HEAP32[265051] | 0;
        if ($3_1 >>> 0 > $1_1 >>> 0) {
         break block9
        }
        break block5;
       }
       $60(1059332, 46, 1059380);
       wasm2js_trap();
      }
      HEAP32[$7_1 >> 2] = $1_1 | $6_1 & 1 | 2;
      $4_1 = $1_1 + $5_1 | 0;
      $1_1 = $3_1 - $1_1 | 0;
      HEAP32[$4_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[265051] = $1_1;
      HEAP32[265053] = $4_1;
     }
     if (!$5_1) {
      break block5
     }
     return $0_1;
    }
    $1_1 = $55($2_1);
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
   $144($1_1, $0_1, $2_1)
  }
  $59($0_1);
  return $1_1;
 }
 
 function $55($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  block14 : {
   block : {
    block1 : {
     block2 : {
      if ($0_1 >>> 0 >= 245) {
       if ((-48 - HEAP32[265059] & -9) - 3 >>> 0 <= $0_1 >>> 0) {
        break block
       }
       $1_1 = $0_1 + 11 | 0;
       $5_1 = $1_1 & -8;
       $8_1 = HEAP32[265049];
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
           $2_1 = HEAP32[265048];
           $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
           $0_1 = $5_1 >>> 3 | 0;
           $1_1 = $2_1 >>> $0_1 | 0;
           if ($1_1 & 3) {
            $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
            $0_1 = $6_1 << 3;
            $4_1 = $0_1 + 1059928 | 0;
            $1_1 = HEAP32[$0_1 + 1059936 >> 2];
            $3_1 = HEAP32[$1_1 + 8 >> 2];
            if (($4_1 | 0) == ($3_1 | 0)) {
             break block3
            }
            HEAP32[$3_1 + 12 >> 2] = $4_1;
            HEAP32[$4_1 + 8 >> 2] = $3_1;
            break block4;
           }
           if (HEAPU32[265050] >= $5_1 >>> 0) {
            break block1
           }
           if (!$1_1) {
            $0_1 = HEAP32[265049];
            if (!$0_1) {
             break block1
            }
            $2_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 1059784 >> 2];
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
            $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1059784 | 0;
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
           $4_1 = $1_1 + 1059928 | 0;
           $0_1 = HEAP32[$1_1 + 1059936 >> 2];
           $3_1 = HEAP32[$0_1 + 8 >> 2];
           block11 : {
            if (($4_1 | 0) != ($3_1 | 0)) {
             HEAP32[$3_1 + 12 >> 2] = $4_1;
             HEAP32[$4_1 + 8 >> 2] = $3_1;
             break block11;
            }
            (wasm2js_i32$0 = 1060192, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $2_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
           }
           HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
           $3_1 = $1_1 - $5_1 | 0;
           HEAP32[$0_1 + $1_1 >> 2] = $3_1;
           $6_1 = $0_1 + $5_1 | 0;
           HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
           $2_1 = HEAP32[265050];
           if (!$2_1) {
            break block12
           }
           $1_1 = HEAP32[265052];
           $4_1 = HEAP32[265048];
           $5_1 = 1 << ($2_1 >>> 3);
           block13 : {
            if (!($4_1 & $5_1)) {
             HEAP32[265048] = $4_1 | $5_1;
             $5_1 = ($2_1 & -8) + 1059928 | 0;
             $4_1 = $5_1;
             break block13;
            }
            $2_1 = $2_1 & -8;
            $4_1 = $2_1 + 1059928 | 0;
            $5_1 = HEAP32[$2_1 + 1059936 >> 2];
           }
           HEAP32[$4_1 + 8 >> 2] = $1_1;
           HEAP32[$5_1 + 12 >> 2] = $1_1;
           HEAP32[$1_1 + 12 >> 2] = $4_1;
           HEAP32[$1_1 + 8 >> 2] = $5_1;
           break block12;
          }
          (wasm2js_i32$0 = 1060192, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $2_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
         }
         HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
         $0_1 = $0_1 + $1_1 | 0;
         HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
         return $1_1 + 8 | 0;
        }
        HEAP32[265052] = $6_1;
        HEAP32[265050] = $3_1;
        break block14;
       }
       (wasm2js_i32$0 = 1060196, wasm2js_i32$1 = HEAP32[265049] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
      }
      block17 : {
       block15 : {
        if ($3_1 >>> 0 >= 16) {
         HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
         $6_1 = $1_1 + $5_1 | 0;
         HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
         HEAP32[$3_1 + $6_1 >> 2] = $3_1;
         $2_1 = HEAP32[265050];
         if (!$2_1) {
          break block15
         }
         $0_1 = HEAP32[265052];
         $4_1 = HEAP32[265048];
         $7_1 = 1 << ($2_1 >>> 3);
         block16 : {
          if (!($4_1 & $7_1)) {
           HEAP32[265048] = $4_1 | $7_1;
           $4_1 = ($2_1 & -8) + 1059928 | 0;
           $2_1 = $4_1;
           break block16;
          }
          $4_1 = $2_1 & -8;
          $2_1 = $4_1 + 1059928 | 0;
          $4_1 = HEAP32[$4_1 + 1059936 >> 2];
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
       HEAP32[265052] = $6_1;
       HEAP32[265050] = $3_1;
      }
      $3_1 = $1_1 + 8 | 0;
      if (!$3_1) {
       break block1
      }
      break block;
     }
     $3_1 = 0 - $5_1 | 0;
     $1_1 = HEAP32[($7_1 << 2) + 1059784 >> 2];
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
        $0_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 1059784 >> 2];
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
     $0_1 = HEAP32[265050];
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
       $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1059784 | 0;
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
      (wasm2js_i32$0 = 1060196, wasm2js_i32$1 = HEAP32[265049] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block27 : {
      if ($3_1 >>> 0 >= 16) {
       HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
       $0_1 = $2_1 + $5_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
       HEAP32[$0_1 + $3_1 >> 2] = $3_1;
       if ($3_1 >>> 0 >= 256) {
        $140($0_1, $3_1);
        break block27;
       }
       $1_1 = HEAP32[265048];
       $4_1 = 1 << ($3_1 >>> 3);
       block28 : {
        if (!($1_1 & $4_1)) {
         HEAP32[265048] = $1_1 | $4_1;
         $3_1 = ($3_1 & 248) + 1059928 | 0;
         $1_1 = $3_1;
         break block28;
        }
        $4_1 = $3_1 & 248;
        $1_1 = $4_1 + 1059928 | 0;
        $3_1 = HEAP32[$4_1 + 1059936 >> 2];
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
      $1_1 = HEAP32[265050];
      if ($1_1 >>> 0 < $5_1 >>> 0) {
       $0_1 = HEAP32[265051];
       if ($0_1 >>> 0 <= $5_1 >>> 0) {
        $3_1 = 0;
        $0_1 = HEAP32[265059];
        $0_1 = ($0_1 + $5_1 | 0) + 47 & 0 - $0_1;
        if (!$0_1) {
         break block29
        }
        $2_1 = HEAPU8[1060244];
        HEAP8[1060244] = 1;
        $1_1 = 1060272;
        if ($0_1 >>> 0 > 53840) {
         break block29
        }
        if ($2_1) {
         break block29
        }
        $2_1 = 53840;
        break block30;
       }
       $1_1 = $0_1 - $5_1 | 0;
       HEAP32[265051] = $1_1;
       $0_1 = HEAP32[265053];
       $2_1 = $0_1 + $5_1 | 0;
       HEAP32[265053] = $2_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $3_1 = $0_1 + 8 | 0;
       break block;
      }
      $0_1 = HEAP32[265052];
      $2_1 = $1_1 - $5_1 | 0;
      block31 : {
       if ($2_1 >>> 0 <= 15) {
        HEAP32[265052] = 0;
        HEAP32[265050] = 0;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
        $1_1 = $0_1 + $1_1 | 0;
        HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
        break block31;
       }
       HEAP32[265050] = $2_1;
       $4_1 = $0_1 + $5_1 | 0;
       HEAP32[265052] = $4_1;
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
    $0_1 = $2_1 + HEAP32[265054] | 0;
    HEAP32[265054] = $0_1;
    $4_1 = HEAP32[265055];
    HEAP32[265055] = $0_1 >>> 0 < $4_1 >>> 0 ? $4_1 : $0_1;
    block44 : {
     block35 : {
      block42 : {
       block34 : {
        block41 : {
         block40 : {
          block36 : {
           block33 : {
            block32 : {
             $4_1 = HEAP32[265053];
             if ($4_1) {
              $0_1 = 1059912;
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
             $0_1 = HEAP32[265057];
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
           $0_1 = HEAP32[265057];
           HEAP32[265057] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
           $3_1 = $1_1 + $2_1 | 0;
           $0_1 = 1059912;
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
             $0_1 = 1059912;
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
            if (HEAP32[265053] == ($2_1 | 0)) {
             break block40
            }
            if (HEAP32[265052] == ($2_1 | 0)) {
             break block41
            }
            $5_1 = HEAP32[$2_1 + 4 >> 2];
            if (($5_1 & 3) == 1) {
             $1_1 = $5_1 & -8;
             $141($2_1, $1_1);
             $2_1 = $1_1 + $2_1 | 0;
             $5_1 = HEAP32[$2_1 + 4 >> 2];
             $3_1 = $1_1 + $3_1 | 0;
            }
            HEAP32[$2_1 + 4 >> 2] = $5_1 & -2;
            HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
            HEAP32[$0_1 + $3_1 >> 2] = $3_1;
            if ($3_1 >>> 0 >= 256) {
             $140($0_1, $3_1);
             break block42;
            }
            $1_1 = HEAP32[265048];
            $2_1 = 1 << ($3_1 >>> 3);
            block43 : {
             if (!($1_1 & $2_1)) {
              HEAP32[265048] = $1_1 | $2_1;
              $3_1 = ($3_1 & 248) + 1059928 | 0;
              $5_1 = $3_1;
              break block43;
             }
             $1_1 = $3_1 & 248;
             $5_1 = $1_1 + 1059928 | 0;
             $3_1 = HEAP32[$1_1 + 1059936 >> 2];
            }
            HEAP32[$5_1 + 8 >> 2] = $0_1;
            HEAP32[$3_1 + 12 >> 2] = $0_1;
            HEAP32[$0_1 + 12 >> 2] = $5_1;
            HEAP32[$0_1 + 8 >> 2] = $3_1;
            break block42;
           }
           $0_1 = $1_1 + 15 & -8;
           $3_1 = $0_1 - 8 | 0;
           HEAP32[265053] = $3_1;
           $9_1 = $1_1 - $0_1 | 0;
           $0_1 = $2_1 - 40 | 0;
           $7_1 = ($9_1 + $0_1 | 0) + 8 | 0;
           HEAP32[265051] = $7_1;
           HEAP32[$3_1 + 4 >> 2] = $7_1 | 1;
           HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
           HEAP32[265056] = 2097152;
           $0_1 = ($6_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $4_1 + 16 >>> 0 ? $4_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $7_1 = HEAP32[264978];
           $8_1 = HEAP32[264979];
           $9_1 = HEAP32[264981];
           $0_1 = $3_1 + 16 | 0;
           HEAP32[$0_1 >> 2] = HEAP32[264980];
           HEAP32[$0_1 + 4 >> 2] = $9_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $7_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[264979] = $2_1;
           HEAP32[264978] = $1_1;
           HEAP32[264980] = $0_1;
           HEAP32[264981] = 0;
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
            $140($4_1, $0_1);
            break block44;
           }
           $1_1 = HEAP32[265048];
           $2_1 = 1 << ($0_1 >>> 3);
           block45 : {
            if (!($1_1 & $2_1)) {
             HEAP32[265048] = $1_1 | $2_1;
             $0_1 = ($0_1 & 248) + 1059928 | 0;
             $2_1 = $0_1;
             break block45;
            }
            $0_1 = $0_1 & 248;
            $2_1 = $0_1 + 1059928 | 0;
            $0_1 = HEAP32[$0_1 + 1059936 >> 2];
           }
           HEAP32[$2_1 + 8 >> 2] = $4_1;
           HEAP32[$0_1 + 12 >> 2] = $4_1;
           HEAP32[$4_1 + 12 >> 2] = $2_1;
           HEAP32[$4_1 + 8 >> 2] = $0_1;
           break block44;
          }
          HEAP32[$0_1 + 4 >> 2] = $2_1 + $6_1;
          $0_1 = HEAP32[265053];
          $1_1 = $0_1 + 15 & -8;
          $4_1 = $1_1 - 8 | 0;
          HEAP32[265053] = $4_1;
          $6_1 = $0_1 - $1_1 | 0;
          $1_1 = $2_1 + HEAP32[265051] | 0;
          $2_1 = ($6_1 + $1_1 | 0) + 8 | 0;
          HEAP32[265051] = $2_1;
          HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
          HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
          HEAP32[265056] = 2097152;
          break block44;
         }
         HEAP32[265053] = $0_1;
         $1_1 = HEAP32[265051] + $3_1 | 0;
         HEAP32[265051] = $1_1;
         HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
         break block42;
        }
        HEAP32[265052] = $0_1;
        $1_1 = HEAP32[265050] + $3_1 | 0;
        HEAP32[265050] = $1_1;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$0_1 + $1_1 >> 2] = $1_1;
        break block42;
       }
       HEAP32[265057] = $1_1;
       break block35;
      }
      return $4_1 + 8 | 0;
     }
     HEAP32[264979] = $2_1;
     HEAP32[264978] = $1_1;
     HEAP32[264985] = 1059928;
     HEAP32[264987] = 1059936;
     HEAP32[264984] = 1059928;
     HEAP32[264989] = 1059944;
     HEAP32[264986] = 1059936;
     HEAP32[264991] = 1059952;
     HEAP32[264988] = 1059944;
     HEAP32[264993] = 1059960;
     HEAP32[264990] = 1059952;
     HEAP32[264995] = 1059968;
     HEAP32[264992] = 1059960;
     HEAP32[264997] = 1059976;
     HEAP32[264994] = 1059968;
     HEAP32[264999] = 1059984;
     HEAP32[264996] = 1059976;
     $0_1 = HEAP32[265060];
     HEAP32[265058] = $0_1 ? $0_1 : -1;
     HEAP32[264981] = 0;
     HEAP32[265001] = 1059992;
     HEAP32[264998] = 1059984;
     HEAP32[265e3] = 1059992;
     HEAP32[265003] = 106e4;
     HEAP32[265002] = 106e4;
     HEAP32[265005] = 1060008;
     HEAP32[265004] = 1060008;
     HEAP32[265007] = 1060016;
     HEAP32[265006] = 1060016;
     HEAP32[265009] = 1060024;
     HEAP32[265008] = 1060024;
     HEAP32[265011] = 1060032;
     HEAP32[265010] = 1060032;
     HEAP32[265013] = 1060040;
     HEAP32[265015] = 1060048;
     HEAP32[265012] = 1060040;
     HEAP32[265014] = 1060048;
     HEAP32[265017] = 1060056;
     HEAP32[265019] = 1060064;
     HEAP32[265016] = 1060056;
     HEAP32[265018] = 1060064;
     HEAP32[265021] = 1060072;
     HEAP32[265020] = 1060072;
     HEAP32[265023] = 1060080;
     HEAP32[265022] = 1060080;
     HEAP32[265025] = 1060088;
     HEAP32[265024] = 1060088;
     HEAP32[265027] = 1060096;
     HEAP32[265026] = 1060096;
     HEAP32[265029] = 1060104;
     HEAP32[265028] = 1060104;
     HEAP32[265031] = 1060112;
     HEAP32[265030] = 1060112;
     HEAP32[265033] = 1060120;
     HEAP32[265032] = 1060120;
     HEAP32[265035] = 1060128;
     HEAP32[265037] = 1060136;
     HEAP32[265034] = 1060128;
     HEAP32[265039] = 1060144;
     HEAP32[265036] = 1060136;
     HEAP32[265041] = 1060152;
     HEAP32[265038] = 1060144;
     HEAP32[265043] = 1060160;
     HEAP32[265040] = 1060152;
     HEAP32[265045] = 1060168;
     HEAP32[265042] = 1060160;
     HEAP32[265047] = 1060176;
     HEAP32[265044] = 1060168;
     $0_1 = $1_1 + 15 & -8;
     $4_1 = $0_1 - 8 | 0;
     HEAP32[265053] = $4_1;
     HEAP32[265046] = 1060176;
     $6_1 = $1_1 - $0_1 | 0;
     $0_1 = $2_1 - 40 | 0;
     $2_1 = ($6_1 + $0_1 | 0) + 8 | 0;
     HEAP32[265051] = $2_1;
     HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
     HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
     HEAP32[265056] = 2097152;
    }
    $3_1 = 0;
    $0_1 = HEAP32[265051];
    if ($0_1 >>> 0 <= $5_1 >>> 0) {
     break block
    }
    $1_1 = $0_1 - $5_1 | 0;
    HEAP32[265051] = $1_1;
    $0_1 = HEAP32[265053];
    $2_1 = $5_1 + $0_1 | 0;
    HEAP32[265053] = $2_1;
    HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
    HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
    break block14;
   }
   return $3_1;
  }
  return $0_1 + 8 | 0;
 }
 
 function $56($0_1, $1_1, $2_1, $3_1) {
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
 
 function $57($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1051768, 5) | 0;
 }
 
 function $58($0_1) {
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
     $59($0_1);
    }
    return;
   }
   $60(1059332, 46, 1059380);
   wasm2js_trap();
  }
  $60(1059396, 46, 1059444);
  wasm2js_trap();
 }
 
 function $59($0_1) {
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
    if (($1_1 | 0) == HEAP32[265052]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[265050] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $141($1_1, $3_1);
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
           if (($2_1 | 0) == HEAP32[265053]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[265052]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $141($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[265052] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[265050] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $140($1_1, $0_1);
         $1_1 = 0;
         $0_1 = HEAP32[265058] - 1 | 0;
         HEAP32[265058] = $0_1;
         if (!$0_1) {
          break block6
         }
         break block1;
        }
        HEAP32[265053] = $1_1;
        $0_1 = HEAP32[265051] + $0_1 | 0;
        HEAP32[265051] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[265052] == ($1_1 | 0)) {
         HEAP32[265050] = 0;
         HEAP32[265052] = 0;
        }
        $3_1 = HEAP32[265056];
        if ($3_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $1_1 = HEAP32[265059];
        if ((-48 - $1_1 & -9) == 3) {
         break block1
        }
        $2_1 = HEAP32[265053];
        if (!$2_1) {
         break block1
        }
        $0_1 = 0;
        $4_1 = HEAP32[265051];
        if ($4_1 >>> 0 < 41) {
         break block7
        }
        if (!$1_1) {
         break block8
        }
        $1_1 = 1059912;
        while (1) {
         $5_1 = HEAP32[$1_1 >> 2];
         if ($2_1 >>> 0 >= $5_1 >>> 0 & $2_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $5_1 >>> 0) {
          break block7
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       $2_1 = HEAP32[265048];
       $3_1 = 1 << ($0_1 >>> 3);
       block9 : {
        if (!($2_1 & $3_1)) {
         HEAP32[265048] = $2_1 | $3_1;
         $0_1 = ($0_1 & 248) + 1059928 | 0;
         $2_1 = $0_1;
         break block9;
        }
        $0_1 = $0_1 & 248;
        $2_1 = $0_1 + 1059928 | 0;
        $0_1 = HEAP32[$0_1 + 1059936 >> 2];
       }
       HEAP32[$2_1 + 8 >> 2] = $1_1;
       HEAP32[$0_1 + 12 >> 2] = $1_1;
       HEAP32[$1_1 + 12 >> 2] = $2_1;
       HEAP32[$1_1 + 8 >> 2] = $0_1;
       return;
      }
      $0_1 = HEAP32[264980];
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
      $0_1 = HEAP32[265060];
      HEAP32[265058] = $0_1 ? ($0_1 >>> 0 < $1_1 >>> 0 ? $1_1 : $0_1) : -1;
      return;
     }
     HEAP32[265052] = $1_1;
     $0_1 = HEAP32[265050] + $0_1 | 0;
     HEAP32[265050] = $0_1;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $0_1;
     return;
    }
    $100(1059460);
    wasm2js_trap();
   }
   $1_1 = HEAP32[264980];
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
   $1_1 = HEAP32[265060];
   HEAP32[265058] = $1_1 ? ($0_1 >>> 0 > $1_1 >>> 0 ? $0_1 : $1_1) : -1;
   if ($3_1 >>> 0 >= $4_1 >>> 0) {
    break block1
   }
   HEAP32[265056] = -1;
  }
 }
 
 function $60($0_1, $1_1, $2_1) {
  $21($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $61($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $53($0_1, $3_1, $2_1);
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block;
    }
    if (!$2_1) {
     break block1
    }
   }
   $144(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $62($0_1, $1_1) {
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
   $53($0_1, $5_1, $3_1)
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
 
 function $63($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $56($0_1, 1051624, $1_1, $2_1) | 0;
 }
 
 function $64($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 48 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 4 >> 2] = 1054108;
  HEAP32[$2_1 >> 2] = $0_1;
  HEAP32[$2_1 + 12 >> 2] = 1054108;
  HEAP32[$2_1 + 8 >> 2] = $1_1;
  HEAP32[$2_1 + 20 >> 2] = 2;
  HEAP32[$2_1 + 16 >> 2] = 1054479;
  HEAP32[$2_1 + 40 >> 2] = $2_1 + 8;
  HEAP32[$2_1 + 44 >> 2] = 4;
  HEAP32[$2_1 + 32 >> 2] = $2_1;
  HEAP32[$2_1 + 36 >> 2] = 4;
  HEAP32[$2_1 + 24 >> 2] = $2_1 + 16;
  HEAP32[$2_1 + 28 >> 2] = 5;
  $21(1048991, $2_1 + 24 | 0, 1054212);
  wasm2js_trap();
 }
 
 function $65($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $66($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $7_1 = HEAP32[$0_1 + 4 >> 2];
  $9_1 = HEAP32[$0_1 >> 2];
  block5 : {
   $11_1 = HEAP32[$1_1 + 8 >> 2];
   if ($11_1 & 402653184) {
    block : {
     if (!($11_1 & 268435456)) {
      if ($7_1 >>> 0 >= 16) {
       $8_1 = $9_1 + 3 & -4;
       $4_1 = $9_1 - $8_1 | 0;
       $5_1 = $7_1 + $4_1 | 0;
       $3_1 = $5_1 & 3;
       if (($9_1 | 0) != ($8_1 | 0)) {
        $0_1 = $9_1;
        while (1) {
         $6_1 = (HEAP8[$0_1 | 0] > -65) + $6_1 | 0;
         $0_1 = $0_1 + 1 | 0;
         $4_1 = $4_1 + 1 | 0;
         if ($4_1) {
          continue
         }
         break;
        };
       }
       if ($3_1) {
        $0_1 = ($5_1 & 2147483644) + $8_1 | 0;
        while (1) {
         $2_1 = (HEAP8[$0_1 | 0] > -65) + $2_1 | 0;
         $0_1 = $0_1 + 1 | 0;
         $3_1 = $3_1 - 1 | 0;
         if ($3_1) {
          continue
         }
         break;
        };
       }
       $4_1 = $5_1 >>> 2 | 0;
       $6_1 = $2_1 + $6_1 | 0;
       while (1) {
        $5_1 = $8_1;
        if (!$4_1) {
         break block
        }
        $12_1 = $4_1 >>> 0 >= 192 ? 192 : $4_1;
        $3_1 = $12_1 & 3;
        $8_1 = $12_1 << 2;
        $0_1 = $8_1 & 1008;
        block1 : {
         if (!$0_1) {
          $2_1 = 0;
          break block1;
         }
         $13_1 = $0_1 + $5_1 | 0;
         $2_1 = 0;
         $0_1 = $5_1;
         while (1) {
          $10_1 = $2_1;
          $2_1 = HEAP32[$0_1 >> 2];
          $10_1 = $10_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
          $2_1 = HEAP32[$0_1 + 4 >> 2];
          $10_1 = $10_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
          $2_1 = HEAP32[$0_1 + 8 >> 2];
          $10_1 = $10_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
          $2_1 = HEAP32[$0_1 + 12 >> 2];
          $2_1 = $10_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
          $0_1 = $0_1 + 16 | 0;
          if (($13_1 | 0) != ($0_1 | 0)) {
           continue
          }
          break;
         };
        }
        $4_1 = $4_1 - $12_1 | 0;
        $8_1 = $5_1 + $8_1 | 0;
        $6_1 = (Math_imul(($2_1 >>> 8 & 16711935) + ($2_1 & 16711935) | 0, 65537) >>> 16 | 0) + $6_1 | 0;
        if (!$3_1) {
         continue
        }
        break;
       };
       $3_1 = $3_1 << 2;
       $0_1 = $5_1 + (($12_1 & 252) << 2) | 0;
       $2_1 = 0;
       while (1) {
        $5_1 = $2_1;
        $2_1 = HEAP32[$0_1 >> 2];
        $2_1 = $5_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
        $0_1 = $0_1 + 4 | 0;
        $3_1 = $3_1 - 4 | 0;
        if ($3_1) {
         continue
        }
        break;
       };
       $6_1 = (Math_imul(($2_1 >>> 8 & 16711935) + ($2_1 & 16711935) | 0, 65537) >>> 16 | 0) + $6_1 | 0;
       break block;
      }
      if (!$7_1) {
       break block
      }
      $0_1 = $9_1;
      $2_1 = $7_1;
      while (1) {
       $6_1 = (HEAP8[$0_1 | 0] > -65) + $6_1 | 0;
       $0_1 = $0_1 + 1 | 0;
       $2_1 = $2_1 - 1 | 0;
       if ($2_1) {
        continue
       }
       break;
      };
      break block;
     }
     $0_1 = HEAPU16[$1_1 + 14 >> 1];
     block3 : {
      block2 : {
       if (!$0_1) {
        $7_1 = 0;
        break block2;
       }
       $8_1 = $7_1 + $9_1 | 0;
       $7_1 = 0;
       $2_1 = $9_1;
       $3_1 = $0_1;
       while (1) {
        if (($2_1 | 0) == ($8_1 | 0)) {
         break block3
        }
        $5_1 = $2_1;
        $2_1 = $2_1 + 1 | 0;
        $4_1 = HEAP8[$5_1 | 0];
        block4 : {
         if (($4_1 | 0) >= 0) {
          break block4
         }
         $2_1 = $5_1 + 2 | 0;
         if ($4_1 >>> 0 < 4294967264) {
          break block4
         }
         $2_1 = $5_1 + ($4_1 >>> 0 > 4294967279 ? 4 : 3) | 0;
        }
        $7_1 = ($2_1 - $5_1 | 0) + $7_1 | 0;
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
     break block5
    }
   }
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], $9_1, $7_1) | 0;
  }
  $2_1 = $0_1 - $6_1 | 0;
  $0_1 = 0;
  $4_1 = 0;
  block8 : {
   block7 : {
    switch (($11_1 >>> 29 & 3) - 1 | 0) {
    case 0:
     $4_1 = $2_1;
     break block8;
    case 1:
     break block7;
    default:
     break block8;
    };
   }
   $4_1 = ($2_1 & 65534) >>> 1 | 0;
  }
  $3_1 = $11_1 & 2097151;
  $5_1 = HEAP32[$1_1 + 4 >> 2];
  $1_1 = HEAP32[$1_1 >> 2];
  block9 : {
   while (1) {
    if (($0_1 & 65535) >>> 0 < ($4_1 & 65535) >>> 0) {
     $0_1 = $0_1 + 1 | 0;
     if (!(FUNCTION_TABLE[HEAP32[$5_1 + 16 >> 2]]($1_1, $3_1) | 0)) {
      continue
     }
     break block9;
    }
    break;
   };
   if (FUNCTION_TABLE[HEAP32[$5_1 + 12 >> 2]]($1_1, $9_1, $7_1) | 0) {
    break block9
   }
   $2_1 = $2_1 - $4_1 & 65535;
   $0_1 = 0;
   while (1) {
    if ($2_1 >>> 0 <= ($0_1 & 65535) >>> 0) {
     return 0
    }
    $0_1 = $0_1 + 1 | 0;
    if (!(FUNCTION_TABLE[HEAP32[$5_1 + 16 >> 2]]($1_1, $3_1) | 0)) {
     continue
    }
    break;
   };
  }
  return 1;
 }
 
 function $67($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $3_1 = HEAP32[$0_1 >> 2];
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  HEAP32[$1_1 + 4 >> 2] = $3_1;
  HEAP32[$1_1 + 8 >> 2] = $2_1;
  $125($1_1 + 4 | 0);
  wasm2js_trap();
 }
 
 function $68($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0;
  $11_1 = global$0 - 16 | 0;
  global$0 = $11_1;
  $13_1 = 1;
  $12_1 = HEAP32[$3_1 + 16 >> 2];
  block : {
   if (FUNCTION_TABLE[$12_1 | 0]($2_1, 34) | 0) {
    break block
   }
   block9 : {
    block12 : {
     block1 : {
      if (!$1_1) {
       break block1
      }
      $5_1 = $1_1;
      $8_1 = $0_1;
      while (1) {
       $10_1 = 0;
       $14_1 = $5_1 + $8_1 | 0;
       block3 : {
        block2 : {
         while (1) {
          $7_1 = $8_1 + $10_1 | 0;
          $9_1 = HEAPU8[$7_1 | 0];
          if (($9_1 - 127 & 255) >>> 0 < 161) {
           break block2
          }
          if (($9_1 | 0) == 34) {
           break block2
          }
          if (($9_1 | 0) == 92) {
           break block2
          }
          $10_1 = $10_1 + 1 | 0;
          if (($10_1 | 0) != ($5_1 | 0)) {
           continue
          }
          break;
         };
         $4_1 = $4_1 + $5_1 | 0;
         break block3;
        }
        $8_1 = HEAP8[$7_1 | 0];
        block4 : {
         if (($8_1 | 0) >= 0) {
          $5_1 = $8_1 & 255;
          $8_1 = $7_1 + 1 | 0;
          break block4;
         }
         $9_1 = HEAPU8[$7_1 + 1 | 0] & 63;
         $5_1 = $8_1 & 31;
         if ($8_1 >>> 0 <= 4294967263) {
          $5_1 = $9_1 | $5_1 << 6;
          $8_1 = $7_1 + 2 | 0;
          break block4;
         }
         $9_1 = HEAPU8[$7_1 + 2 | 0] & 63 | $9_1 << 6;
         if ($8_1 >>> 0 < 4294967280) {
          $5_1 = $9_1 | $5_1 << 12;
          $8_1 = $7_1 + 3 | 0;
          break block4;
         }
         $5_1 = $5_1 << 18 & 1835008 | (HEAPU8[$7_1 + 3 | 0] & 63 | $9_1 << 6);
         $8_1 = $7_1 + 4 | 0;
        }
        $4_1 = $4_1 + $10_1 | 0;
        $92($11_1, $5_1, 0, 1);
        $7_1 = HEAPU8[$11_1 + 13 | 0];
        $10_1 = HEAPU8[$11_1 + 12 | 0];
        $9_1 = $7_1 - $10_1 | 0;
        block5 : {
         if (($9_1 & 255) == 1) {
          break block5
         }
         block8 : {
          block6 : {
           if ($4_1 >>> 0 < $6_1 >>> 0) {
            break block6
           }
           if ($1_1 >>> 0 < $4_1 >>> 0) {
            break block6
           }
           block7 : {
            if (($1_1 | 0) == ($6_1 | 0)) {
             break block7
            }
            if (HEAP8[$0_1 + $6_1 | 0] <= -65 ? $6_1 : 0) {
             break block6
            }
            if (($1_1 | 0) == ($4_1 | 0)) {
             break block7
            }
            if (HEAP8[$0_1 + $4_1 | 0] <= -65) {
             break block6
            }
           }
           $15_1 = $0_1 + $6_1 | 0;
           $16_1 = $4_1 - $6_1 | 0;
           $6_1 = HEAP32[$3_1 + 12 >> 2];
           if (!(FUNCTION_TABLE[$6_1 | 0]($2_1, $15_1, $16_1) | 0)) {
            break block8
           }
           break block9;
          }
          $88($0_1, $1_1, $6_1, $4_1, 1057668);
          wasm2js_trap();
         }
         block10 : {
          if ($7_1 >>> 0 >= 129) {
           if (FUNCTION_TABLE[$12_1 | 0]($2_1, HEAP32[$11_1 >> 2]) | 0) {
            break block9
           }
           break block10;
          }
          if (FUNCTION_TABLE[$6_1 | 0]($2_1, $11_1 + $10_1 | 0, $9_1) | 0) {
           break block9
          }
         }
         if ($5_1 >>> 0 < 128) {
          $6_1 = $4_1 + 1 | 0;
          break block5;
         }
         if ($5_1 >>> 0 < 2048) {
          $6_1 = $4_1 + 2 | 0;
          break block5;
         }
         $6_1 = $4_1 + ($5_1 >>> 0 < 65536 ? 3 : 4) | 0;
        }
        $7_1 = 1;
        block11 : {
         if ($5_1 >>> 0 < 128) {
          break block11
         }
         $7_1 = 2;
         if ($5_1 >>> 0 < 2048) {
          break block11
         }
         $7_1 = $5_1 >>> 0 < 65536 ? 3 : 4;
        }
        $4_1 = $7_1 + $4_1 | 0;
        $5_1 = $14_1 - $8_1 | 0;
        if ($5_1) {
         continue
        }
       }
       break;
      };
      if ($4_1 >>> 0 < $6_1 >>> 0) {
       break block12
      }
      if ($1_1 >>> 0 < $4_1 >>> 0) {
       break block12
      }
      if (($1_1 | 0) == ($6_1 | 0)) {
       $6_1 = $1_1;
       break block1;
      }
      if (HEAP8[$0_1 + $6_1 | 0] <= -65 ? $6_1 : 0) {
       break block12
      }
      if (($1_1 | 0) == ($4_1 | 0)) {
       $4_1 = $1_1;
       break block1;
      }
      if (HEAP8[$0_1 + $4_1 | 0] < -64) {
       break block12
      }
     }
     if (FUNCTION_TABLE[HEAP32[$3_1 + 12 >> 2]]($2_1, $0_1 + $6_1 | 0, $4_1 - $6_1 | 0) | 0) {
      break block
     }
     $13_1 = FUNCTION_TABLE[$12_1 | 0]($2_1, 34) | 0;
     break block;
    }
    $88($0_1, $1_1, $6_1, $4_1, 1057684);
    wasm2js_trap();
   }
  }
  global$0 = $11_1 + 16 | 0;
  return $13_1;
 }
 
 function $69($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $9_1 = HEAP32[$0_1 + 4 >> 2];
  $10_1 = HEAP32[$0_1 >> 2];
  $11_1 = HEAP32[$0_1 + 8 >> 2];
  block : {
   while (1) {
    if ($6_1) {
     break block
    }
    block9 : {
     block1 : {
      if ($2_1 >>> 0 < $5_1 >>> 0) {
       break block1
      }
      while (1) {
       $4_1 = $1_1 + $5_1 | 0;
       block4 : {
        block5 : {
         block6 : {
          block3 : {
           block2 : {
            $6_1 = $2_1 - $5_1 | 0;
            if ($6_1 >>> 0 <= 7) {
             if (($2_1 | 0) != ($5_1 | 0)) {
              break block2
             }
             $5_1 = $2_1;
             break block1;
            }
            $0_1 = $4_1 + 3 & -4;
            if (($0_1 | 0) == ($4_1 | 0)) {
             break block3
            }
            $3_1 = $0_1 - $4_1 | 0;
            $0_1 = 0;
            while (1) {
             if (HEAPU8[$0_1 + $4_1 | 0] == 10) {
              break block4
             }
             $0_1 = $0_1 + 1 | 0;
             if (($3_1 | 0) != ($0_1 | 0)) {
              continue
             }
             break;
            };
            $0_1 = $6_1 - 8 | 0;
            if ($3_1 >>> 0 > $0_1 >>> 0) {
             break block5
            }
            break block6;
           }
           $0_1 = 0;
           while (1) {
            if (HEAPU8[$0_1 + $4_1 | 0] == 10) {
             break block4
            }
            $0_1 = $0_1 + 1 | 0;
            if (($6_1 | 0) != ($0_1 | 0)) {
             continue
            }
            break;
           };
           $5_1 = $2_1;
           break block1;
          }
          $0_1 = $6_1 - 8 | 0;
          $3_1 = 0;
         }
         while (1) {
          $7_1 = $3_1 + $4_1 | 0;
          $12_1 = HEAP32[$7_1 >> 2];
          $7_1 = HEAP32[$7_1 + 4 >> 2];
          if ((($12_1 | 16843008 - ($12_1 ^ 168430090)) & (16843008 - ($7_1 ^ 168430090) | $7_1) & -2139062144) != -2139062144) {
           break block5
          }
          $3_1 = $3_1 + 8 | 0;
          if ($3_1 >>> 0 <= $0_1 >>> 0) {
           continue
          }
          break;
         };
        }
        if (($3_1 | 0) == ($6_1 | 0)) {
         $5_1 = $2_1;
         break block1;
        }
        $6_1 = $3_1 + $4_1 | 0;
        $7_1 = ($2_1 - $3_1 | 0) - $5_1 | 0;
        $0_1 = 0;
        block7 : {
         while (1) {
          if (HEAPU8[$0_1 + $6_1 | 0] == 10) {
           break block7
          }
          $0_1 = $0_1 + 1 | 0;
          if (($7_1 | 0) != ($0_1 | 0)) {
           continue
          }
          break;
         };
         $5_1 = $2_1;
         break block1;
        }
        $0_1 = $0_1 + $3_1 | 0;
       }
       $3_1 = $0_1 + $5_1 | 0;
       $5_1 = $3_1 + 1 | 0;
       block8 : {
        if ($2_1 >>> 0 <= $3_1 >>> 0) {
         break block8
        }
        if (HEAPU8[$0_1 + $4_1 | 0] != 10) {
         break block8
        }
        $6_1 = 0;
        $0_1 = $5_1;
        $4_1 = $0_1;
        break block9;
       }
       if ($2_1 >>> 0 >= $5_1 >>> 0) {
        continue
       }
       break;
      };
     }
     if (($2_1 | 0) == ($8_1 | 0)) {
      break block
     }
     $6_1 = 1;
     $0_1 = $8_1;
     $4_1 = $2_1;
    }
    block10 : {
     if (HEAPU8[$11_1 | 0]) {
      if (FUNCTION_TABLE[HEAP32[$9_1 + 12 >> 2]]($10_1, 1057646, 4) | 0) {
       break block10
      }
     }
     $3_1 = 0;
     if (($4_1 | 0) != ($8_1 | 0)) {
      $3_1 = HEAPU8[($1_1 + $4_1 | 0) - 1 | 0] == 10
     }
     $4_1 = $4_1 - $8_1 | 0;
     $7_1 = $1_1 + $8_1 | 0;
     HEAP8[$11_1 | 0] = $3_1;
     $8_1 = $0_1;
     if (!(FUNCTION_TABLE[HEAP32[$9_1 + 12 >> 2]]($10_1, $7_1, $4_1) | 0)) {
      continue
     }
    }
    break;
   };
   $13_1 = 1;
  }
  return $13_1 | 0;
 }
 
 function $70($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $6_1 = HEAP32[$0_1 + 8 >> 2];
  $10_1 = $6_1 & 2097152;
  $8_1 = ($10_1 >>> 21 | 0) + $4_1 | 0;
  block : {
   if (!($6_1 & 8388608)) {
    $1_1 = 0;
    break block;
   }
   if ($2_1) {
    $5_1 = $1_1;
    $7_1 = $2_1;
    while (1) {
     $9_1 = (HEAP8[$5_1 | 0] > -65) + $9_1 | 0;
     $5_1 = $5_1 + 1 | 0;
     $7_1 = $7_1 - 1 | 0;
     if ($7_1) {
      continue
     }
     break;
    };
   }
   $8_1 = $8_1 + $9_1 | 0;
  }
  $10_1 = $10_1 ? 43 : -1;
  $11_1 = HEAPU16[$0_1 + 12 >> 1];
  block5 : {
   if ($11_1 >>> 0 > $8_1 >>> 0) {
    block6 : {
     block4 : {
      if (!($6_1 & 16777216)) {
       $8_1 = $11_1 - $8_1 | 0;
       $5_1 = 0;
       $7_1 = 0;
       block3 : {
        block2 : {
         switch (($6_1 >>> 29 & 3) - 1 | 0) {
         case 0:
         case 2:
          $7_1 = $8_1;
          break block3;
         case 1:
          break block2;
         default:
          break block3;
         };
        }
        $7_1 = ($8_1 & 65534) >>> 1 | 0;
       }
       $11_1 = $6_1 & 2097151;
       $6_1 = HEAP32[$0_1 + 4 >> 2];
       $0_1 = HEAP32[$0_1 >> 2];
       while (1) {
        if (($5_1 & 65535) >>> 0 >= ($7_1 & 65535) >>> 0) {
         break block4
        }
        $9_1 = 1;
        $5_1 = $5_1 + 1 | 0;
        if (!(FUNCTION_TABLE[HEAP32[$6_1 + 16 >> 2]]($0_1, $11_1) | 0)) {
         continue
        }
        break;
       };
       break block5;
      }
      $13_1 = HEAP32[$0_1 + 12 >> 2];
      $7_1 = HEAP32[$0_1 + 8 >> 2];
      HEAP32[$0_1 + 8 >> 2] = $7_1 & -1612709888 | 536870960;
      $9_1 = 1;
      $6_1 = HEAP32[$0_1 >> 2];
      $12_1 = HEAP32[$0_1 + 4 >> 2];
      if ($71($6_1, $12_1, $10_1, $1_1, $2_1)) {
       break block5
      }
      $5_1 = 0;
      $1_1 = $11_1 - $8_1 & 65535;
      while (1) {
       if ($1_1 >>> 0 <= ($5_1 & 65535) >>> 0) {
        break block6
       }
       $5_1 = $5_1 + 1 | 0;
       if (!(FUNCTION_TABLE[HEAP32[$12_1 + 16 >> 2]]($6_1, 48) | 0)) {
        continue
       }
       break;
      };
      break block5;
     }
     $9_1 = 1;
     if ($71($0_1, $6_1, $10_1, $1_1, $2_1)) {
      break block5
     }
     if (FUNCTION_TABLE[HEAP32[$6_1 + 12 >> 2]]($0_1, $3_1, $4_1) | 0) {
      break block5
     }
     $1_1 = $8_1 - $7_1 & 65535;
     $5_1 = 0;
     while (1) {
      if ($1_1 >>> 0 <= ($5_1 & 65535) >>> 0) {
       return 0
      }
      $5_1 = $5_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$6_1 + 16 >> 2]]($0_1, $11_1) | 0)) {
       continue
      }
      break;
     };
     break block5;
    }
    if (FUNCTION_TABLE[HEAP32[$12_1 + 12 >> 2]]($6_1, $3_1, $4_1) | 0) {
     break block5
    }
    HEAP32[$0_1 + 8 >> 2] = $7_1;
    HEAP32[$0_1 + 12 >> 2] = $13_1;
    return 0;
   }
   $9_1 = 1;
   $7_1 = HEAP32[$0_1 >> 2];
   $0_1 = HEAP32[$0_1 + 4 >> 2];
   if ($71($7_1, $0_1, $10_1, $1_1, $2_1)) {
    break block5
   }
   $9_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($7_1, $3_1, $4_1) | 0;
  }
  return $9_1;
 }
 
 function $71($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $72($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $3_1 = HEAP32[$0_1 >> 2];
  block : {
   $0_1 = HEAP32[$0_1 + 8 >> 2];
   if (!HEAPU8[$0_1 | 0]) {
    break block
   }
   if (!(FUNCTION_TABLE[HEAP32[$2_1 + 12 >> 2]]($3_1, 1057646, 4) | 0)) {
    break block
   }
   return 1;
  }
  HEAP8[$0_1 | 0] = ($1_1 | 0) == 10;
  return FUNCTION_TABLE[HEAP32[$2_1 + 16 >> 2]]($3_1, $1_1) | 0;
 }
 
 function $73($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $56($0_1, 1054332, $1_1, $2_1) | 0;
 }
 
 function $74($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $64($2_1 + 8 | 0, $2_1 + 12 | 0);
  wasm2js_trap();
 }
 
 function $75($0_1, $1_1) {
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
       $5_1 = HEAPU8[$5_1 + 1054481 | 0] | HEAPU8[$5_1 + 1054482 | 0] << 8;
       HEAP8[$7_1 | 0] = $5_1;
       HEAP8[$7_1 + 1 | 0] = $5_1 >>> 8;
       $7_1 = $9_1 - 2 | 0;
       $5_1 = ($11_1 - Math_imul($12_1, 100) & 65535) << 1;
       $5_1 = HEAPU8[$5_1 + 1054481 | 0] | HEAPU8[$5_1 + 1054482 | 0] << 8;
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
      $2_1 = HEAPU8[$2_1 + 1054481 | 0] | HEAPU8[$2_1 + 1054482 | 0] << 8;
      HEAP8[$4_1 | 0] = $2_1;
      HEAP8[$4_1 + 1 | 0] = $2_1 >>> 8;
      $2_1 = 0;
     }
     if (!(!($2_1 | $3_1) & ($13_1 | $8_1) != 0)) {
      $0_1 = $0_1 - 1 | 0;
      HEAP8[$0_1 + ($6_1 + 12 | 0) | 0] = HEAPU8[($3_1 << 1) + 1054482 | 0];
     }
     $0_1 = $70($1_1, 1, 0, ($6_1 + 12 | 0) + $0_1 | 0, 20 - $0_1 | 0);
     break block1;
    }
    $3_1 = HEAP32[$4_1 >> 2];
    $2_1 = HEAP32[$4_1 + 4 >> 2];
    $0_1 = 17;
    while (1) {
     HEAP8[($0_1 + $6_1 | 0) + 10 | 0] = HEAPU8[($3_1 & 15) + 1054091 | 0];
     $0_1 = $0_1 - 1 | 0;
     $4_1 = $2_1;
     $2_1 = $2_1 >>> 4 | 0;
     $3_1 = ($4_1 & 15) << 28 | $3_1 >>> 4;
     if ($2_1 | $3_1) {
      continue
     }
     break;
    };
    $0_1 = $70($1_1, 1057650, 2, ($0_1 + $6_1 | 0) + 11 | 0, 17 - $0_1 | 0);
    break block1;
   }
   $3_1 = HEAP32[$4_1 >> 2];
   $2_1 = HEAP32[$4_1 + 4 >> 2];
   $0_1 = 17;
   while (1) {
    HEAP8[($0_1 + $6_1 | 0) + 10 | 0] = HEAPU8[($3_1 & 15) + 1057652 | 0];
    $0_1 = $0_1 - 1 | 0;
    $4_1 = $2_1;
    $2_1 = $2_1 >>> 4 | 0;
    $3_1 = ($4_1 & 15) << 28 | $3_1 >>> 4;
    if ($2_1 | $3_1) {
     continue
    }
    break;
   };
   $0_1 = $70($1_1, 1057650, 2, ($0_1 + $6_1 | 0) + 11 | 0, 17 - $0_1 | 0);
  }
  global$0 = $6_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $76($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  $5_1 = 1;
  block : {
   if (HEAPU8[$0_1 + 4 | 0]) {
    break block
   }
   $4_1 = HEAPU8[$0_1 + 5 | 0];
   $3_1 = HEAP32[$0_1 >> 2];
   if (!(HEAPU8[$3_1 + 10 | 0] & 128)) {
    $4_1 = $4_1 & 1;
    if (FUNCTION_TABLE[HEAP32[HEAP32[$3_1 + 4 >> 2] + 12 >> 2]](HEAP32[$3_1 >> 2], $4_1 ? 1054196 : 1054193, $4_1 ? 2 : 3) | 0) {
     break block
    }
    if (FUNCTION_TABLE[HEAP32[HEAP32[$3_1 + 4 >> 2] + 12 >> 2]](HEAP32[$3_1 >> 2], 1051480, 3) | 0) {
     break block
    }
    if (FUNCTION_TABLE[HEAP32[HEAP32[$3_1 + 4 >> 2] + 12 >> 2]](HEAP32[$3_1 >> 2], 1054198, 2) | 0) {
     break block
    }
    $5_1 = $87($1_1, $3_1);
    break block;
   }
   if (!($4_1 & 1)) {
    if (FUNCTION_TABLE[HEAP32[HEAP32[$3_1 + 4 >> 2] + 12 >> 2]](HEAP32[$3_1 >> 2], 1054200, 3) | 0) {
     break block
    }
   }
   HEAP8[$2_1 + 15 | 0] = 1;
   HEAP32[$2_1 + 20 >> 2] = 1054332;
   $4_1 = HEAP32[$3_1 + 4 >> 2];
   HEAP32[$2_1 >> 2] = HEAP32[$3_1 >> 2];
   HEAP32[$2_1 + 4 >> 2] = $4_1;
   $4_1 = HEAP32[$3_1 + 12 >> 2];
   HEAP32[$2_1 + 24 >> 2] = HEAP32[$3_1 + 8 >> 2];
   HEAP32[$2_1 + 28 >> 2] = $4_1;
   HEAP32[$2_1 + 8 >> 2] = $2_1 + 15;
   HEAP32[$2_1 + 16 >> 2] = $2_1;
   if ($69($2_1, 1051480, 3)) {
    break block
   }
   if ($69($2_1, 1054198, 2)) {
    break block
   }
   if ($87($1_1, $2_1 + 16 | 0)) {
    break block
   }
   $5_1 = FUNCTION_TABLE[HEAP32[HEAP32[$2_1 + 20 >> 2] + 12 >> 2]](HEAP32[$2_1 + 16 >> 2], 1054203, 2) | 0;
  }
  HEAP8[$0_1 + 5 | 0] = 1;
  HEAP8[$0_1 + 4 | 0] = $5_1;
  global$0 = $2_1 + 32 | 0;
  return $0_1;
 }
 
 function $77($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $9_1 = global$0 - 160 | 0;
  global$0 = $9_1;
  $145($9_1, 0, 160);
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
      $9($1_1, 40, 1054284);
      wasm2js_trap();
     }
     $9($1_1, 40, 1054284);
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
     $9($3_1, 40, 1054284);
     wasm2js_trap();
    }
    $9($3_1, 40, 1054284);
    wasm2js_trap();
   }
   $144($0_1, $9_1, 160);
   HEAP32[$0_1 + 160 >> 2] = $13_1;
   global$0 = $9_1 + 160 | 0;
   return;
  }
  $33(0, $5_1, 40, 1054284);
  wasm2js_trap();
 }
 
 function $78($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  block4 : {
   block3 : {
    if ($1_1 >>> 0 < 1280) {
     $5_1 = $1_1 >>> 5 | 0;
     block1 : {
      block : {
       $4_1 = HEAP32[$0_1 + 160 >> 2];
       if ($4_1) {
        $3_1 = $4_1 - 1 | 0;
        $2_1 = (($4_1 << 2) + $0_1 | 0) - 4 | 0;
        $6_1 = (($4_1 + $5_1 << 2) + $0_1 | 0) - 4 | 0;
        $4_1 = $4_1 >>> 0 < 41;
        while (1) {
         if (!$4_1) {
          break block
         }
         $7_1 = $3_1 + $5_1 | 0;
         if ($7_1 >>> 0 >= 40) {
          break block1
         }
         HEAP32[$6_1 >> 2] = HEAP32[$2_1 >> 2];
         $6_1 = $6_1 - 4 | 0;
         $2_1 = $2_1 - 4 | 0;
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
        $145($0_1, 0, $1_1);
       }
       $2_1 = HEAP32[$0_1 + 160 >> 2] + $5_1 | 0;
       if (!$4_1) {
        HEAP32[$0_1 + 160 >> 2] = $2_1;
        return $0_1;
       }
       $3_1 = $2_1 - 1 | 0;
       if ($3_1 >>> 0 > 39) {
        break block3
       }
       $1_1 = $2_1;
       $6_1 = 32 - $4_1 | 0;
       $3_1 = HEAP32[($3_1 << 2) + $0_1 >> 2] >>> $6_1 | 0;
       if (!$3_1) {
        break block4
       }
       if ($2_1 >>> 0 <= 39) {
        HEAP32[($2_1 << 2) + $0_1 >> 2] = $3_1;
        $1_1 = $2_1 + 1 | 0;
        break block4;
       }
       $9($2_1, 40, 1054284);
       wasm2js_trap();
      }
      $9($3_1, 40, 1054284);
      wasm2js_trap();
     }
     $9($7_1, 40, 1054284);
     wasm2js_trap();
    }
    $60(1054300, 29, 1054284);
    wasm2js_trap();
   }
   $9($3_1, 40, 1054284);
   wasm2js_trap();
  }
  $7_1 = $5_1 + 1 | 0;
  if ($7_1 >>> 0 < $2_1 >>> 0) {
   $3_1 = (($2_1 << 2) + $0_1 | 0) - 8 | 0;
   while (1) {
    $8_1 = $3_1 + 4 | 0;
    HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] << $4_1 | HEAP32[$3_1 >> 2] >>> $6_1;
    $3_1 = $3_1 - 4 | 0;
    $2_1 = $2_1 - 1 | 0;
    if ($7_1 >>> 0 < $2_1 >>> 0) {
     continue
    }
    break;
   };
  }
  $2_1 = ($5_1 << 2) + $0_1 | 0;
  HEAP32[$2_1 >> 2] = HEAP32[$2_1 >> 2] << $4_1;
  HEAP32[$0_1 + 160 >> 2] = $1_1;
  return $0_1;
 }
 
 function $79($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 48 | 0;
  global$0 = $3_1;
  $2_1 = 1;
  block : {
   if (HEAPU8[$0_1 + 4 | 0]) {
    break block
   }
   $6_1 = HEAPU8[$0_1 + 5 | 0];
   block1 : {
    $4_1 = HEAP32[$0_1 >> 2];
    $5_1 = HEAP32[$4_1 + 8 >> 2];
    if (!($5_1 & 8388608)) {
     if (!($6_1 & 1)) {
      break block1
     }
     if (FUNCTION_TABLE[HEAP32[HEAP32[$4_1 + 4 >> 2] + 12 >> 2]](HEAP32[$4_1 >> 2], 1054196, 2) | 0) {
      break block
     }
     $5_1 = HEAP32[$4_1 + 8 >> 2];
     break block1;
    }
    if (!($6_1 & 1)) {
     if (FUNCTION_TABLE[HEAP32[HEAP32[$4_1 + 4 >> 2] + 12 >> 2]](HEAP32[$4_1 >> 2], 1054209, 1) | 0) {
      break block
     }
    }
    HEAP8[$3_1 + 23 | 0] = 1;
    HEAP32[$3_1 + 28 >> 2] = 1054332;
    $2_1 = HEAP32[$4_1 + 4 >> 2];
    HEAP32[$3_1 + 8 >> 2] = HEAP32[$4_1 >> 2];
    HEAP32[$3_1 + 12 >> 2] = $2_1;
    $5_1 = HEAP32[$4_1 + 12 >> 2];
    $2_1 = HEAP32[$4_1 + 8 >> 2];
    HEAP32[$3_1 + 32 >> 2] = $2_1;
    HEAP32[$3_1 + 36 >> 2] = $5_1;
    HEAP32[$3_1 + 16 >> 2] = $3_1 + 23;
    HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
    $1_1 = HEAP32[$1_1 >> 2];
    block3 : {
     block4 : {
      block2 : {
       if (!($2_1 & 33554432)) {
        if ($2_1 & 67108864) {
         break block2
        }
        if (!$22($1_1, $3_1 + 24 | 0)) {
         break block3
        }
        break block4;
       }
       $1_1 = HEAP32[$1_1 >> 2];
       $2_1 = 9;
       while (1) {
        HEAP8[($2_1 + $3_1 | 0) + 38 | 0] = HEAPU8[($1_1 & 15) + 1054091 | 0];
        $2_1 = $2_1 - 1 | 0;
        $1_1 = $1_1 >>> 4 | 0;
        if ($1_1) {
         continue
        }
        break;
       };
       if ($70($3_1 + 24 | 0, 1057650, 2, ($2_1 + $3_1 | 0) + 39 | 0, 9 - $2_1 | 0)) {
        break block4
       }
       break block3;
      }
      $1_1 = HEAP32[$1_1 >> 2];
      $2_1 = 9;
      while (1) {
       HEAP8[($2_1 + $3_1 | 0) + 38 | 0] = HEAPU8[($1_1 & 15) + 1057652 | 0];
       $2_1 = $2_1 - 1 | 0;
       $1_1 = $1_1 >>> 4 | 0;
       if ($1_1) {
        continue
       }
       break;
      };
      if (!$70($3_1 + 24 | 0, 1057650, 2, ($2_1 + $3_1 | 0) + 39 | 0, 9 - $2_1 | 0)) {
       break block3
      }
     }
     $2_1 = 1;
     break block;
    }
    $2_1 = FUNCTION_TABLE[HEAP32[HEAP32[$3_1 + 28 >> 2] + 12 >> 2]](HEAP32[$3_1 + 24 >> 2], 1054203, 2) | 0;
    break block;
   }
   $1_1 = HEAP32[$1_1 >> 2];
   block5 : {
    if (!($5_1 & 33554432)) {
     if ($5_1 & 67108864) {
      break block5
     }
     $2_1 = $22($1_1, $4_1);
     break block;
    }
    $1_1 = HEAP32[$1_1 >> 2];
    $2_1 = 9;
    while (1) {
     HEAP8[($2_1 + $3_1 | 0) + 22 | 0] = HEAPU8[($1_1 & 15) + 1054091 | 0];
     $2_1 = $2_1 - 1 | 0;
     $1_1 = $1_1 >>> 4 | 0;
     if ($1_1) {
      continue
     }
     break;
    };
    $2_1 = $70($4_1, 1057650, 2, ($2_1 + $3_1 | 0) + 23 | 0, 9 - $2_1 | 0);
    break block;
   }
   $1_1 = HEAP32[$1_1 >> 2];
   $2_1 = 9;
   while (1) {
    HEAP8[($2_1 + $3_1 | 0) + 22 | 0] = HEAPU8[($1_1 & 15) + 1057652 | 0];
    $2_1 = $2_1 - 1 | 0;
    $1_1 = $1_1 >>> 4 | 0;
    if ($1_1) {
     continue
    }
    break;
   };
   $2_1 = $70($4_1, 1057650, 2, ($2_1 + $3_1 | 0) + 23 | 0, 9 - $2_1 | 0);
  }
  HEAP8[$0_1 + 5 | 0] = 1;
  HEAP8[$0_1 + 4 | 0] = $2_1;
  global$0 = $3_1 + 48 | 0;
  return $0_1;
 }
 
 function $80($0_1) {
  var $1_1 = 0;
  $1_1 = 1;
  if (!HEAPU8[$0_1 + 4 | 0]) {
   $1_1 = HEAP32[$0_1 >> 2];
   $1_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1054210, 1) | 0;
  }
  HEAP8[$0_1 + 4 | 0] = $1_1;
  return $1_1;
 }
 
 function $81($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1054682, 1) | 0;
  HEAP8[$0_1 + 5 | 0] = 0;
  HEAP8[$0_1 + 4 | 0] = $2_1;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $82($0_1, $1_1, $2_1) {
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
        $7_1 = $4_1 ? 1054124 : 1;
        $4_1 = $4_1 ? 1054124 : 1054125;
        $5_1 = $8_1 >>> 31 | 0;
        $106($3_1 + 32 | 0, $3_1 + 96 | 0, $3_1 + 15 | 0);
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
       $7_1 = $2_1 ? ($7_1 ? 1054124 : 1054125) : $7_1 ? 1054124 : 1;
       $2_1 = $2_1 ? 1 : $8_1 >>> 31 | 0;
       HEAP16[$3_1 + 32 >> 1] = 2;
       if (($4_1 | 0) == 2) {
        break block8
       }
       HEAP32[$3_1 + 40 >> 2] = 3;
       HEAP32[$3_1 + 36 >> 2] = 1054129;
       $4_1 = $3_1 + 32 | 0;
       break block9;
      }
      $107($3_1 + 80 | 0, $3_1 + 96 | 0, $3_1 + 15 | 0);
     }
     $7_1 = $2_1 ? $4_1 : $7_1;
     $2_1 = $2_1 ? 1 : $5_1;
     $101($3_1, HEAP32[$3_1 + 80 >> 2], HEAP32[$3_1 + 84 >> 2], HEAPU16[$3_1 + 88 >> 1], 1, $3_1 + 32 | 0);
     $5_1 = HEAP32[$3_1 + 4 >> 2];
     $4_1 = HEAP32[$3_1 >> 2];
     break block9;
    }
    HEAP32[$3_1 + 40 >> 2] = 3;
    HEAP32[$3_1 + 36 >> 2] = 1054126;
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
   HEAP32[$3_1 + 36 >> 2] = 1054133;
   $5_1 = 2;
   $4_1 = $3_1 + 32 | 0;
  }
  HEAP32[$3_1 + 92 >> 2] = $5_1;
  HEAP32[$3_1 + 88 >> 2] = $4_1;
  HEAP32[$3_1 + 84 >> 2] = $2_1;
  HEAP32[$3_1 + 80 >> 2] = $7_1;
  $0_1 = $108($0_1, $3_1 + 80 | 0);
  global$0 = $3_1 + 128 | 0;
  return $0_1;
 }
 
 function $83($0_1, $1_1, $2_1) {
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
           $106($3_1 + 96 | 0, $3_1 + 112 | 0, $3_1 + 7 | 0);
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
          $8_1 = $2_1 ? ($8_1 ? 1054124 : 1054125) : $8_1 ? 1054124 : 1;
          $7_1 = $2_1 ? 1 : $6_1 >>> 31 | 0;
          HEAP16[$3_1 + 24 >> 1] = 2;
          if (($4_1 | 0) == 2) {
           break block8
          }
          HEAP32[$3_1 + 32 >> 2] = 3;
          HEAP32[$3_1 + 28 >> 2] = 1054129;
          break block9;
         }
         $107($3_1 + 144 | 0, $3_1 + 112 | 0, $3_1 + 7 | 0);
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
        $7_1 = $5_1 ? 1054124 : 1;
        $9_1 = $5_1 ? 1054124 : 1054125;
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
        HEAP32[$3_1 + 40 >> 2] = 1054681;
        HEAP16[$3_1 + 36 >> 1] = 2;
        HEAP32[$3_1 + 44 >> 2] = 1;
        HEAP32[$3_1 + 52 >> 2] = $8_1 + 1;
        $5_1 = 5;
        break block12;
       }
       HEAP32[$3_1 + 32 >> 2] = 3;
       HEAP32[$3_1 + 28 >> 2] = 1054126;
       HEAP16[$3_1 + 24 >> 1] = 2;
       $8_1 = 1;
       $7_1 = 0;
       $5_1 = 1;
       break block9;
      }
      HEAP32[$3_1 + 32 >> 2] = 3;
      HEAP32[$3_1 + 28 >> 2] = 1054135;
      break block9;
     }
     $60(1054765, 33, 1054864);
     wasm2js_trap();
    }
    $60(1054816, 31, 1054880);
    wasm2js_trap();
   }
   $8_1 = $2_1 ? $9_1 : $7_1;
   $7_1 = $2_1 ? 1 : $10_1;
   HEAP16[$4_1 + 12 >> 1] = 1;
   HEAP16[$4_1 >> 1] = 2;
   $2_1 = ($6_1 | 0) <= 0;
   HEAP32[$4_1 + 8 >> 2] = $2_1 ? 2 : 1;
   HEAP32[$4_1 + 4 >> 2] = $2_1 ? 1054897 : 1054896;
   $6_1 = $6_1 - 1 | 0;
   $2_1 = $6_1 >> 31;
   HEAP16[$4_1 + 14 >> 1] = ($2_1 ^ $6_1) - $2_1;
  }
  HEAP32[$3_1 + 108 >> 2] = $5_1;
  HEAP32[$3_1 + 100 >> 2] = $7_1;
  HEAP32[$3_1 + 96 >> 2] = $8_1;
  HEAP32[$3_1 + 104 >> 2] = $3_1 + 24;
  $0_1 = $108($0_1, $3_1 + 96 | 0);
  global$0 = $3_1 + 160 | 0;
  return $0_1;
 }
 
 function $84($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0;
  $7_1 = global$0 - 1904 | 0;
  global$0 = $7_1;
  $26_1 = (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2));
  $5_1 = $26_1 & 8388607;
  $13_1 = $26_1 >>> 23 & 255;
  $4_1 = $13_1 ? $5_1 | 8388608 : $26_1 << 1 & 16777214;
  $10_1 = $4_1 & 1;
  $12_1 = 2;
  $31_1 = $3_1 & 65535;
  block41 : {
   block38 : {
    block36 : {
     block31 : {
      block25 : {
       block10 : {
        block7 : {
         block6 : {
          block5 : {
           block2 : {
            block4 : {
             block : {
              block3 : {
               block1 : {
                $8_1 = !$5_1;
                $6_1 = $5_1 ? 3 : 2;
                $5_1 = $26_1 & 2139095040;
                switch ((($5_1 | 0) == 2139095040 ? $8_1 : $5_1 ? 4 : $6_1) - 1 | 0) {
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
               $12_1 = 4;
               break block4;
              }
              $5_1 = $4_1 >>> 31 | 0;
              $8_1 = ($4_1 | 0) == 8388608;
              $4_1 = $8_1 ? 33554432 : $4_1 << 1;
              $9_1 = $8_1 ? 0 : $5_1;
              $6_1 = !$10_1;
              $20_1 = $13_1 + ($8_1 ? -152 : -151) | 0;
              break block5;
             }
             $12_1 = 3;
            }
            $4_1 = $12_1 - 2 | 0;
            break block6;
           }
           $6_1 = !$10_1;
           $20_1 = $13_1 - 150 | 0;
          }
          if (($6_1 & 255) >>> 0 <= 1) {
           break block7
          }
          $4_1 = $6_1 - 2 | 0;
         }
         $5_1 = $26_1 >>> 31 | 0;
         block9 : {
          block8 : {
           $4_1 = $4_1 & 255;
           if ($4_1) {
            $6_1 = 1;
            $12_1 = $2_1 ? ($5_1 ? 1054124 : 1054125) : $5_1 ? 1054124 : 1;
            $8_1 = $2_1 ? 1 : $5_1;
            if (($4_1 | 0) != 2) {
             break block8
            }
            HEAP16[$7_1 + 1740 >> 1] = 2;
            if ($3_1 & 65535) {
             break block9
            }
            HEAP32[$7_1 + 1748 >> 2] = 1;
            HEAP32[$7_1 + 1744 >> 2] = 1054132;
            $2_1 = $7_1 + 1740 | 0;
            break block10;
           }
           HEAP32[$7_1 + 1748 >> 2] = 3;
           HEAP32[$7_1 + 1744 >> 2] = 1054126;
           HEAP16[$7_1 + 1740 >> 1] = 2;
           $12_1 = 1;
           $8_1 = 0;
           $6_1 = 1;
           $2_1 = $7_1 + 1740 | 0;
           break block10;
          }
          HEAP32[$7_1 + 1748 >> 2] = 3;
          HEAP32[$7_1 + 1744 >> 2] = 1054129;
          HEAP16[$7_1 + 1740 >> 1] = 2;
          $2_1 = $7_1 + 1740 | 0;
          break block10;
         }
         HEAP32[$7_1 + 1756 >> 2] = $31_1;
         HEAP16[$7_1 + 1752 >> 1] = 0;
         $6_1 = 2;
         HEAP32[$7_1 + 1748 >> 2] = 2;
         HEAP32[$7_1 + 1744 >> 2] = 1054133;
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
                   $10_1 = Math_imul($20_1, ($20_1 | 0) < 0 ? -12 : 5);
                   if ($10_1 >>> 0 < 16064) {
                    if (!($4_1 | $9_1)) {
                     break block11
                    }
                    $5_1 = Math_clz32($9_1);
                    $13_1 = ($5_1 | 0) == 32 ? Math_clz32($4_1) + 32 | 0 : $5_1;
                    $8_1 = $20_1 - $13_1 | 0;
                    $5_1 = (Math_imul($8_1, -80) + 79280 | 0) / 2126 | 0;
                    if ($5_1 >>> 0 > 80) {
                     break block12
                    }
                    $27_1 = $10_1 >>> 4 | 0;
                    $16_1 = $27_1 + 21 | 0;
                    $25_1 = ($3_1 << 16 >> 16 < 0 ? -32768 : 0 - $3_1 | 0) << 16 >> 16;
                    $18_1 = $9_1;
                    $9_1 = $13_1 & 31;
                    $10_1 = $7_1 + 16 | 0;
                    $6_1 = $5_1 << 4;
                    $5_1 = $6_1;
                    $23_1 = HEAP32[$5_1 + 1055456 >> 2];
                    $11_1 = HEAP32[$5_1 + 1055460 >> 2];
                    if (($13_1 & 63) >>> 0 >= 32) {
                     $5_1 = $4_1 << $9_1;
                     $9_1 = 0;
                    } else {
                     $5_1 = (1 << $9_1) - 1 & $4_1 >>> 32 - $9_1 | $18_1 << $9_1;
                     $9_1 = $4_1 << $9_1;
                    }
                    $143($10_1, $23_1, $11_1, $9_1, $5_1);
                    $24_1 = -64 - ($8_1 + HEAPU16[$6_1 + 1055464 >> 1] | 0) | 0;
                    $5_1 = $24_1 & 31;
                    if (($24_1 & 63) >>> 0 >= 32) {
                     $5_1 = 1 << $5_1;
                     $8_1 = 0;
                    } else {
                     $8_1 = 1 << $5_1;
                     $5_1 = $8_1 - 1 & 1 >>> 32 - $5_1;
                    }
                    $15_1 = $8_1;
                    $10_1 = $15_1 - 1 | 0;
                    $13_1 = $5_1;
                    $5_1 = $5_1 - !$15_1 | 0;
                    $30_1 = $5_1;
                    $8_1 = HEAP32[$7_1 + 20 >> 2] >>> 31 | 0;
                    $9_1 = $8_1 + HEAP32[$7_1 + 24 >> 2] | 0;
                    $5_1 = HEAP32[$7_1 + 28 >> 2];
                    $11_1 = $8_1 >>> 0 > $9_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
                    $5_1 = $30_1 & $11_1;
                    $19_1 = $5_1;
                    $17_1 = $9_1 & $10_1;
                    if (!($5_1 | $17_1)) {
                     break block13
                    }
                    $14_1 = HEAPU16[$6_1 + 1055466 >> 1];
                    $5_1 = $24_1 & 63;
                    $21_1 = $5_1;
                    $8_1 = $24_1 & 31;
                    if ($5_1 >>> 0 >= 32) {
                     $8_1 = $11_1 >>> $8_1 | 0
                    } else {
                     $8_1 = ((1 << $8_1) - 1 & $11_1) << 32 - $8_1 | $9_1 >>> $8_1
                    }
                    if ($8_1 >>> 0 >= 1e4) {
                     if ($8_1 >>> 0 < 1e6) {
                      break block14
                     }
                     if ($8_1 >>> 0 >= 1e8) {
                      $6_1 = $8_1 >>> 0 < 1e9;
                      $5_1 = $6_1 ? 8 : 9;
                      $6_1 = $6_1 ? 1e8 : 1e9;
                      break block15;
                     }
                     $6_1 = $8_1 >>> 0 < 1e7;
                     $5_1 = $6_1 ? 6 : 7;
                     $6_1 = $6_1 ? 1e6 : 1e7;
                     break block15;
                    }
                    if ($8_1 >>> 0 >= 100) {
                     $6_1 = $8_1 >>> 0 < 1e3;
                     $5_1 = $6_1 ? 2 : 3;
                     $6_1 = $6_1 ? 100 : 1e3;
                     break block15;
                    }
                    $5_1 = $8_1 >>> 0 > 9;
                    $6_1 = $5_1 ? 10 : 1;
                    break block15;
                   }
                   $60(1054138, 37, 1054176);
                   wasm2js_trap();
                  }
                  $60(1056752, 28, 1056780);
                  wasm2js_trap();
                 }
                 $9($5_1, 81, 1056796);
                 wasm2js_trap();
                }
                $6_1 = $8_1 >>> 0 < 1e5;
                $5_1 = $6_1 ? 4 : 5;
                $6_1 = $6_1 ? 1e4 : 1e5;
               }
               $23_1 = ($5_1 - $14_1 | 0) + 1 << 16 >> 16;
               if (($23_1 | 0) <= ($25_1 | 0)) {
                break block16
               }
               $11_1 = $24_1 & 65535;
               $9_1 = $23_1 - $25_1 | 0;
               $28_1 = $9_1 >>> 0 < $16_1 >>> 0 ? $9_1 << 16 >> 16 : $16_1;
               $14_1 = $28_1 - 1 | 0;
               $12_1 = 0;
               block18 : {
                while (1) {
                 $9_1 = ($8_1 >>> 0) / ($6_1 >>> 0) | 0;
                 HEAP8[($7_1 + 44 | 0) + $12_1 | 0] = $9_1 + 48;
                 $8_1 = $8_1 - Math_imul($6_1, $9_1) | 0;
                 if (($12_1 | 0) == ($14_1 | 0)) {
                  break block17
                 }
                 if (($5_1 | 0) == ($12_1 | 0)) {
                  break block18
                 }
                 $12_1 = $12_1 + 1 | 0;
                 $9_1 = $6_1 >>> 0 < 10;
                 $6_1 = ($6_1 >>> 0) / 10 | 0;
                 if (!$9_1) {
                  continue
                 }
                 break;
                };
                $100(1056812);
                wasm2js_trap();
               }
               $6_1 = $12_1 + 1 | 0;
               $27_1 = -20 - $27_1 | 0;
               $24_1 = $11_1 - 1 & 63;
               $8_1 = 1;
               $5_1 = 0;
               while (1) {
                $14_1 = $24_1 & 31;
                if ($24_1 >>> 0 >= 32) {
                 $9_1 = 0;
                 $11_1 = $5_1 >>> $14_1 | 0;
                } else {
                 $9_1 = $5_1 >>> $14_1 | 0;
                 $11_1 = ((1 << $14_1) - 1 & $5_1) << 32 - $14_1 | $8_1 >>> $14_1;
                }
                if ($11_1 | $9_1) {
                 break block13
                }
                if (($6_1 + $27_1 | 0) == 1) {
                 break block19
                }
                $9_1 = __wasm_i64_mul($17_1, $19_1, 10, 0);
                $11_1 = i64toi32_i32$HIGH_BITS;
                $19_1 = $21_1 & 31;
                $14_1 = $7_1 + 44 | 0;
                $22_1 = $14_1 + $6_1 | 0;
                if ($21_1 >>> 0 >= 32) {
                 $19_1 = $11_1 >>> $19_1 | 0
                } else {
                 $19_1 = ((1 << $19_1) - 1 & $11_1) << 32 - $19_1 | $9_1 >>> $19_1
                }
                HEAP8[$22_1 | 0] = $19_1 + 48;
                $8_1 = __wasm_i64_mul($8_1, $5_1, 10, 0);
                $5_1 = i64toi32_i32$HIGH_BITS;
                $17_1 = $9_1 & $10_1;
                $19_1 = $11_1 & $30_1;
                $6_1 = $6_1 + 1 | 0;
                if (($28_1 | 0) != ($6_1 | 0)) {
                 continue
                }
                break;
               };
               $105($7_1 + 1068 | 0, $14_1, $16_1, $28_1, $23_1, $25_1, $17_1, $19_1, $15_1, $13_1, $8_1, $5_1);
               break block20;
              }
              HEAP32[$7_1 + 1068 >> 2] = 0;
              break block21;
             }
             $5_1 = $21_1 & 31;
             $10_1 = $7_1 + 1068 | 0;
             $11_1 = $7_1 + 44 | 0;
             if ($21_1 >>> 0 >= 32) {
              $9_1 = $8_1 << $5_1;
              $5_1 = 0;
             } else {
              $9_1 = (1 << $5_1) - 1 & $8_1 >>> 32 - $5_1;
              $5_1 = $8_1 << $5_1;
             }
             $8_1 = $5_1 + $17_1 | 0;
             $5_1 = $9_1 + $19_1 | 0;
             $14_1 = $8_1 >>> 0 < $17_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
             $5_1 = $21_1 & 31;
             if ($21_1 >>> 0 >= 32) {
              $9_1 = $6_1 << $5_1;
              $5_1 = 0;
             } else {
              $9_1 = (1 << $5_1) - 1 & $6_1 >>> 32 - $5_1;
              $5_1 = $6_1 << $5_1;
             }
             $105($10_1, $11_1, $16_1, $28_1, $23_1, $25_1, $8_1, $14_1, $5_1, $9_1, $15_1, $13_1);
             break block20;
            }
            $9($6_1, $16_1, 1056828);
            wasm2js_trap();
           }
           $5_1 = $21_1 & 31;
           $8_1 = $7_1 + 1068 | 0;
           $10_1 = $7_1 + 44 | 0;
           $11_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($9_1, $11_1, 10);
           $14_1 = i64toi32_i32$HIGH_BITS;
           if ($21_1 >>> 0 >= 32) {
            $9_1 = $6_1 << $5_1;
            $5_1 = 0;
           } else {
            $9_1 = (1 << $5_1) - 1 & $6_1 >>> 32 - $5_1;
            $5_1 = $6_1 << $5_1;
           }
           $105($8_1, $10_1, $16_1, 0, $23_1, $25_1, $11_1, $14_1, $5_1, $9_1, $15_1, $13_1);
          }
          $11_1 = HEAP32[$7_1 + 1068 >> 2];
          if (!$11_1) {
           break block21
          }
          $17_1 = HEAPU16[$7_1 + 1076 >> 1];
          $10_1 = HEAP32[$7_1 + 1072 >> 2];
          break block22;
         }
         HEAP32[$7_1 + 1240 >> 2] = 1;
         HEAP32[$7_1 + 1080 >> 2] = $4_1;
         HEAP32[$7_1 + 1084 >> 2] = $18_1;
         $145($7_1 + 1088 | 0, 0, 152);
         $145($7_1 + 1252 | 0, 0, 156);
         HEAP32[$7_1 + 1248 >> 2] = 1;
         HEAP32[$7_1 + 1408 >> 2] = 1;
         $5_1 = Math_clz32($4_1 - 1 | 0) + 32 | 0;
         $4_1 = Math_clz32($18_1 - !$4_1 | 0);
         $4_1 = ($4_1 | 0) == 32 ? $5_1 : $4_1;
         $5_1 = __wasm_i64_mul($20_1 - $4_1 | 0, ($20_1 >> 31) - ($4_1 >>> 0 > $20_1 >>> 0) | 0, 1292913986, 0);
         $4_1 = i64toi32_i32$HIGH_BITS + 19 | 0;
         $4_1 = $5_1 + 1142116480 >>> 0 < 1142116480 ? $4_1 + 1 | 0 : $4_1;
         $17_1 = $4_1 << 16 >> 16;
         block23 : {
          if (($20_1 | 0) >= 0) {
           $78($7_1 + 1080 | 0, $20_1);
           break block23;
          }
          $78($7_1 + 1248 | 0, 0 - $20_1 & 65535);
         }
         block24 : {
          if (($17_1 | 0) < 0) {
           $104($7_1 + 1080 | 0, 0 - $17_1 & 65535);
           break block24;
          }
          $104($7_1 + 1248 | 0, $4_1 & 32767);
         }
         $144($7_1 + 1740 | 0, $7_1 + 1248 | 0, 164);
         $8_1 = $7_1 + 1736 | 0;
         $11_1 = $16_1;
         while (1) {
          $4_1 = HEAP32[$7_1 + 1900 >> 2];
          if ($4_1 >>> 0 > 40) {
           break block25
          }
          if ($4_1) {
           $6_1 = $4_1 << 2;
           $4_1 = 0;
           while (1) {
            $5_1 = $6_1 + $8_1 | 0;
            $9_1 = $5_1;
            $5_1 = HEAP32[$5_1 >> 2];
            $4_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($5_1, $4_1, 1e9);
            HEAP32[$9_1 >> 2] = $4_1;
            $4_1 = $5_1 - __wasm_i64_mul($4_1, i64toi32_i32$HIGH_BITS, 1e9, 0) | 0;
            $6_1 = $6_1 - 4 | 0;
            if ($6_1) {
             continue
            }
            break;
           };
          }
          $11_1 = $11_1 - 9 | 0;
          if ($11_1 >>> 0 > 9) {
           continue
          }
          break;
         };
         block52 : {
          block35 : {
           block51 : {
            block44 : {
             $5_1 = HEAP32[($11_1 << 2) + 1057400 >> 2] << 1;
             if ($5_1) {
              block30 : {
               block29 : {
                block28 : {
                 block27 : {
                  $4_1 = HEAP32[$7_1 + 1900 >> 2];
                  if ($4_1 >>> 0 <= 40) {
                   if ($4_1) {
                    break block27
                   }
                   $4_1 = 0;
                   break block28;
                  }
                  break block25;
                 }
                 $6_1 = $4_1 << 2;
                 $10_1 = $7_1 + 1736 | 0;
                 $8_1 = 0;
                 while (1) {
                  $4_1 = $6_1 + $10_1 | 0;
                  $13_1 = $4_1;
                  $9_1 = HEAP32[$4_1 >> 2];
                  $4_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($9_1, $8_1, $5_1);
                  HEAP32[$13_1 >> 2] = $4_1;
                  $8_1 = $9_1 - __wasm_i64_mul($5_1, 0, $4_1, i64toi32_i32$HIGH_BITS) | 0;
                  $6_1 = $6_1 - 4 | 0;
                  if ($6_1) {
                   continue
                  }
                  break;
                 };
                 $4_1 = HEAP32[$7_1 + 1900 >> 2];
                }
                $8_1 = HEAP32[$7_1 + 1240 >> 2];
                $10_1 = $4_1 >>> 0 > $8_1 >>> 0 ? $4_1 : $8_1;
                if ($10_1 >>> 0 <= 40) {
                 if ($10_1) {
                  break block29
                 }
                 $10_1 = 0;
                 break block30;
                }
                $33(0, $10_1, 40, 1054284);
                wasm2js_trap();
               }
               $11_1 = 0;
               $12_1 = $7_1 + 1080 | 0;
               $6_1 = $7_1 + 1740 | 0;
               $4_1 = $10_1;
               while (1) {
                $9_1 = HEAP32[$12_1 >> 2];
                $13_1 = $9_1 + HEAP32[$6_1 >> 2] | 0;
                $5_1 = $13_1 + ($11_1 & 1) | 0;
                HEAP32[$6_1 >> 2] = $5_1;
                $11_1 = $5_1 >>> 0 < $13_1 >>> 0 | $9_1 >>> 0 > $13_1 >>> 0;
                $6_1 = $6_1 + 4 | 0;
                $12_1 = $12_1 + 4 | 0;
                $4_1 = $4_1 - 1 | 0;
                if ($4_1) {
                 continue
                }
                break;
               };
               if (!$11_1) {
                break block30
               }
               if (($10_1 | 0) == 40) {
                break block31
               }
               HEAP32[($7_1 + 1740 | 0) + ($10_1 << 2) >> 2] = 1;
               $10_1 = $10_1 + 1 | 0;
              }
              HEAP32[$7_1 + 1900 >> 2] = $10_1;
              $14_1 = HEAP32[$7_1 + 1408 >> 2];
              $4_1 = $10_1 >>> 0 > $14_1 >>> 0 ? $10_1 : $14_1;
              if ($4_1 >>> 0 >= 41) {
               break block25
              }
              $6_1 = $4_1 << 2;
              $9_1 = $7_1 + 1736 | 0;
              block33 : {
               block32 : {
                while (1) {
                 if (!$6_1) {
                  break block32
                 }
                 $5_1 = HEAP32[$6_1 + $9_1 >> 2];
                 $6_1 = $6_1 - 4 | 0;
                 $4_1 = HEAP32[$6_1 + ($7_1 + 1248 | 0) >> 2];
                 if (($5_1 | 0) == ($4_1 | 0)) {
                  continue
                 }
                 break;
                };
                if ($4_1 >>> 0 <= $5_1 >>> 0) {
                 break block32
                }
                if (!$8_1) {
                 $8_1 = 0;
                 HEAP32[$7_1 + 1240 >> 2] = 0;
                 break block33;
                }
                $6_1 = $7_1 + 1080 | 0;
                $12_1 = $8_1 << 2;
                $10_1 = $6_1 + $12_1 | 0;
                $4_1 = 0;
                while (1) {
                 $9_1 = __wasm_i64_mul(HEAP32[$6_1 >> 2], 0, 10, 0);
                 $5_1 = i64toi32_i32$HIGH_BITS;
                 $18_1 = $5_1 + 1 | 0;
                 $13_1 = $5_1;
                 $5_1 = $4_1 + $9_1 | 0;
                 $4_1 = $4_1 >>> 0 > $5_1 >>> 0 ? $18_1 : $13_1;
                 HEAP32[$6_1 >> 2] = $5_1;
                 $6_1 = $6_1 + 4 | 0;
                 $12_1 = $12_1 - 4 | 0;
                 if ($12_1) {
                  continue
                 }
                 break;
                };
                if ($4_1) {
                 if (($8_1 | 0) == 40) {
                  break block31
                 }
                 HEAP32[$10_1 >> 2] = $4_1;
                 $8_1 = $8_1 + 1 | 0;
                }
                HEAP32[$7_1 + 1240 >> 2] = $8_1;
                break block33;
               }
               $17_1 = $17_1 + 1 | 0;
              }
              $13_1 = 0;
              $5_1 = 1;
              block34 : {
               $4_1 = $17_1 << 16 >> 16;
               $23_1 = ($4_1 | 0) < ($25_1 | 0);
               if (!$23_1) {
                $10_1 = $4_1 - $25_1 >>> 0 < $16_1 >>> 0 ? $17_1 - $25_1 << 16 >> 16 : $16_1;
                if ($10_1) {
                 break block34
                }
               }
               $10_1 = 0;
               break block35;
              }
              $4_1 = $7_1 + 1412 | 0;
              $6_1 = $7_1 + 1248 | 0;
              $144($4_1, $6_1, 164);
              $9_1 = $78($4_1, 1);
              $4_1 = $7_1 + 1576 | 0;
              $144($4_1, $6_1, 164);
              $5_1 = $78($4_1, 2);
              $4_1 = $7_1 + 1740 | 0;
              $144($4_1, $6_1, 164);
              $19_1 = $7_1 + 1076 | 0;
              $28_1 = $7_1 + 1244 | 0;
              $24_1 = $7_1 + 1408 | 0;
              $30_1 = $7_1 + 1572 | 0;
              $27_1 = $7_1 + 1736 | 0;
              $4_1 = $78($4_1, 3);
              $32_1 = HEAP32[$9_1 + 160 >> 2];
              $20_1 = HEAP32[$5_1 + 160 >> 2];
              $21_1 = HEAP32[$4_1 + 160 >> 2];
              block37 : {
               block49 : {
                while (1) {
                 $18_1 = $29_1;
                 if ($8_1 >>> 0 >= 41) {
                  break block36
                 }
                 $29_1 = $18_1 + 1 | 0;
                 $5_1 = $8_1 << 2;
                 $6_1 = 0;
                 while (1) {
                  if (($6_1 | 0) == ($5_1 | 0)) {
                   break block37
                  }
                  $4_1 = ($7_1 + 1080 | 0) + $6_1 | 0;
                  $6_1 = $6_1 + 4 | 0;
                  if (!HEAP32[$4_1 >> 2]) {
                   continue
                  }
                  break;
                 };
                 $5_1 = $8_1 >>> 0 > $21_1 >>> 0 ? $8_1 : $21_1;
                 if ($5_1 >>> 0 >= 41) {
                  break block38
                 }
                 $6_1 = $5_1 << 2;
                 block40 : {
                  block39 : {
                   while (1) {
                    if (!$6_1) {
                     break block39
                    }
                    $4_1 = $6_1 + $27_1 | 0;
                    $6_1 = $6_1 - 4 | 0;
                    $9_1 = HEAP32[$6_1 + ($7_1 + 1080 | 0) >> 2];
                    $4_1 = HEAP32[$4_1 >> 2];
                    if (($9_1 | 0) == ($4_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   $22_1 = 0;
                   if ($4_1 >>> 0 > $9_1 >>> 0) {
                    break block40
                   }
                  }
                  $11_1 = 1;
                  $12_1 = $7_1 + 1740 | 0;
                  $6_1 = $7_1 + 1080 | 0;
                  $4_1 = $5_1;
                  while (1) {
                   $9_1 = HEAP32[$6_1 >> 2];
                   $15_1 = $9_1 + (HEAP32[$12_1 >> 2] ^ -1) | 0;
                   $8_1 = $15_1 + ($11_1 & 1) | 0;
                   HEAP32[$6_1 >> 2] = $8_1;
                   $11_1 = $8_1 >>> 0 < $15_1 >>> 0 | $9_1 >>> 0 > $15_1 >>> 0;
                   $6_1 = $6_1 + 4 | 0;
                   $12_1 = $12_1 + 4 | 0;
                   $4_1 = $4_1 - 1 | 0;
                   if ($4_1) {
                    continue
                   }
                   break;
                  };
                  if (!$11_1) {
                   break block41
                  }
                  HEAP32[$7_1 + 1240 >> 2] = $5_1;
                  $8_1 = $5_1;
                  $22_1 = 8;
                 }
                 $5_1 = $8_1 >>> 0 > $20_1 >>> 0 ? $8_1 : $20_1;
                 if ($5_1 >>> 0 >= 41) {
                  break block38
                 }
                 $6_1 = $5_1 << 2;
                 block43 : {
                  block42 : {
                   while (1) {
                    if (!$6_1) {
                     break block42
                    }
                    $4_1 = $6_1 + $30_1 | 0;
                    $6_1 = $6_1 - 4 | 0;
                    $9_1 = HEAP32[$6_1 + ($7_1 + 1080 | 0) >> 2];
                    $4_1 = HEAP32[$4_1 >> 2];
                    if (($9_1 | 0) == ($4_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   if ($4_1 >>> 0 <= $9_1 >>> 0) {
                    break block42
                   }
                   $5_1 = $8_1;
                   break block43;
                  }
                  if ($5_1) {
                   $11_1 = 1;
                   $12_1 = $7_1 + 1576 | 0;
                   $6_1 = $7_1 + 1080 | 0;
                   $4_1 = $5_1;
                   while (1) {
                    $9_1 = HEAP32[$6_1 >> 2];
                    $15_1 = $9_1 + (HEAP32[$12_1 >> 2] ^ -1) | 0;
                    $8_1 = $15_1 + ($11_1 & 1) | 0;
                    HEAP32[$6_1 >> 2] = $8_1;
                    $11_1 = $8_1 >>> 0 < $15_1 >>> 0 | $9_1 >>> 0 > $15_1 >>> 0;
                    $6_1 = $6_1 + 4 | 0;
                    $12_1 = $12_1 + 4 | 0;
                    $4_1 = $4_1 - 1 | 0;
                    if ($4_1) {
                     continue
                    }
                    break;
                   };
                   if (!$11_1) {
                    break block41
                   }
                  }
                  HEAP32[$7_1 + 1240 >> 2] = $5_1;
                  $22_1 = $22_1 | 4;
                 }
                 $9_1 = $5_1 >>> 0 > $32_1 >>> 0 ? $5_1 : $32_1;
                 if ($9_1 >>> 0 >= 41) {
                  break block44
                 }
                 $6_1 = $9_1 << 2;
                 block46 : {
                  block45 : {
                   while (1) {
                    if (!$6_1) {
                     break block45
                    }
                    $4_1 = $6_1 + $24_1 | 0;
                    $6_1 = $6_1 - 4 | 0;
                    $8_1 = HEAP32[$6_1 + ($7_1 + 1080 | 0) >> 2];
                    $4_1 = HEAP32[$4_1 >> 2];
                    if (($8_1 | 0) == ($4_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   if ($4_1 >>> 0 <= $8_1 >>> 0) {
                    break block45
                   }
                   $9_1 = $5_1;
                   break block46;
                  }
                  if ($9_1) {
                   $11_1 = 1;
                   $12_1 = $7_1 + 1412 | 0;
                   $6_1 = $7_1 + 1080 | 0;
                   $4_1 = $9_1;
                   while (1) {
                    $8_1 = HEAP32[$6_1 >> 2];
                    $15_1 = $8_1 + (HEAP32[$12_1 >> 2] ^ -1) | 0;
                    $5_1 = $15_1 + ($11_1 & 1) | 0;
                    HEAP32[$6_1 >> 2] = $5_1;
                    $11_1 = $5_1 >>> 0 < $15_1 >>> 0 | $8_1 >>> 0 > $15_1 >>> 0;
                    $6_1 = $6_1 + 4 | 0;
                    $12_1 = $12_1 + 4 | 0;
                    $4_1 = $4_1 - 1 | 0;
                    if ($4_1) {
                     continue
                    }
                    break;
                   };
                   if (!$11_1) {
                    break block41
                   }
                  }
                  HEAP32[$7_1 + 1240 >> 2] = $9_1;
                  $22_1 = $22_1 + 2 | 0;
                 }
                 $8_1 = $9_1 >>> 0 > $14_1 >>> 0 ? $9_1 : $14_1;
                 if ($8_1 >>> 0 >= 41) {
                  break block36
                 }
                 $6_1 = $8_1 << 2;
                 block48 : {
                  block47 : {
                   while (1) {
                    if (!$6_1) {
                     break block47
                    }
                    $11_1 = $6_1 + $28_1 | 0;
                    $4_1 = $6_1 + $19_1 | 0;
                    $6_1 = $6_1 - 4 | 0;
                    $5_1 = HEAP32[$4_1 >> 2];
                    $4_1 = HEAP32[$11_1 >> 2];
                    if (($5_1 | 0) == ($4_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   if ($4_1 >>> 0 <= $5_1 >>> 0) {
                    break block47
                   }
                   $8_1 = $9_1;
                   break block48;
                  }
                  if ($8_1) {
                   $11_1 = 1;
                   $12_1 = $7_1 + 1248 | 0;
                   $6_1 = $7_1 + 1080 | 0;
                   $4_1 = $8_1;
                   while (1) {
                    $9_1 = HEAP32[$6_1 >> 2];
                    $15_1 = $9_1 + (HEAP32[$12_1 >> 2] ^ -1) | 0;
                    $5_1 = $15_1 + ($11_1 & 1) | 0;
                    HEAP32[$6_1 >> 2] = $5_1;
                    $11_1 = $5_1 >>> 0 < $15_1 >>> 0 | $9_1 >>> 0 > $15_1 >>> 0;
                    $6_1 = $6_1 + 4 | 0;
                    $12_1 = $12_1 + 4 | 0;
                    $4_1 = $4_1 - 1 | 0;
                    if ($4_1) {
                     continue
                    }
                    break;
                   };
                   if (!$11_1) {
                    break block41
                   }
                  }
                  HEAP32[$7_1 + 1240 >> 2] = $8_1;
                  $22_1 = $22_1 + 1 | 0;
                 }
                 if (($16_1 | 0) == ($18_1 | 0)) {
                  break block49
                 }
                 HEAP8[$18_1 + ($7_1 + 44 | 0) | 0] = $22_1 + 48;
                 block50 : {
                  if (!$8_1) {
                   $8_1 = 0;
                   break block50;
                  }
                  $6_1 = $7_1 + 1080 | 0;
                  $12_1 = $8_1 << 2;
                  $18_1 = $6_1 + $12_1 | 0;
                  $4_1 = 0;
                  while (1) {
                   $9_1 = __wasm_i64_mul(HEAP32[$6_1 >> 2], 0, 10, 0);
                   $5_1 = i64toi32_i32$HIGH_BITS;
                   $15_1 = $5_1 + 1 | 0;
                   $11_1 = $5_1;
                   $5_1 = $4_1 + $9_1 | 0;
                   $4_1 = $4_1 >>> 0 > $5_1 >>> 0 ? $15_1 : $11_1;
                   HEAP32[$6_1 >> 2] = $5_1;
                   $6_1 = $6_1 + 4 | 0;
                   $12_1 = $12_1 - 4 | 0;
                   if ($12_1) {
                    continue
                   }
                   break;
                  };
                  if (!$4_1) {
                   break block50
                  }
                  if (($8_1 | 0) == 40) {
                   break block31
                  }
                  HEAP32[$18_1 >> 2] = $4_1;
                  $8_1 = $8_1 + 1 | 0;
                 }
                 HEAP32[$7_1 + 1240 >> 2] = $8_1;
                 if (($10_1 | 0) != ($29_1 | 0)) {
                  continue
                 }
                 break;
                };
                $5_1 = 0;
                break block35;
               }
               $9($16_1, $16_1, 1057240);
               wasm2js_trap();
              }
              if ($10_1 >>> 0 > $16_1 >>> 0) {
               break block51
              }
              if (($10_1 | 0) == ($18_1 | 0)) {
               break block52
              }
              $4_1 = $10_1 - $18_1 | 0;
              if (!$4_1) {
               break block52
              }
              $145($18_1 + ($7_1 + 44 | 0) | 0, 48, $4_1);
              break block52;
             }
             $60(1054228, 27, 1054284);
             wasm2js_trap();
            }
            $33(0, $9_1, 40, 1054284);
            wasm2js_trap();
           }
           $33($18_1, $10_1, $16_1, 1057256);
           wasm2js_trap();
          }
          block53 : {
           if (!$14_1) {
            break block53
           }
           $6_1 = $7_1 + 1248 | 0;
           $12_1 = $14_1 << 2;
           $13_1 = $6_1 + $12_1 | 0;
           $4_1 = 0;
           while (1) {
            $29_1 = __wasm_i64_mul(HEAP32[$6_1 >> 2], 0, 5, 0);
            $9_1 = i64toi32_i32$HIGH_BITS;
            $11_1 = $9_1 + 1 | 0;
            $18_1 = $9_1;
            $9_1 = $4_1 + $29_1 | 0;
            $4_1 = $4_1 >>> 0 > $9_1 >>> 0 ? $11_1 : $18_1;
            HEAP32[$6_1 >> 2] = $9_1;
            $6_1 = $6_1 + 4 | 0;
            $12_1 = $12_1 - 4 | 0;
            if ($12_1) {
             continue
            }
            break;
           };
           if (!$4_1) {
            $13_1 = $14_1;
            break block53;
           }
           if (($14_1 | 0) == 40) {
            break block31
           }
           HEAP32[$13_1 >> 2] = $4_1;
           $13_1 = $14_1 + 1 | 0;
          }
          HEAP32[$7_1 + 1408 >> 2] = $13_1;
          $4_1 = $8_1 >>> 0 > $13_1 >>> 0 ? $8_1 : $13_1;
          if ($4_1 >>> 0 >= 41) {
           break block25
          }
          $6_1 = $4_1 << 2;
          $29_1 = $7_1 + 1076 | 0;
          $9_1 = $7_1 + 1244 | 0;
          block56 : {
           block58 : {
            block57 : {
             block55 : {
              block54 : {
               while (1) {
                if (!$6_1) {
                 break block54
                }
                $8_1 = $6_1 + $9_1 | 0;
                $4_1 = $6_1 + $29_1 | 0;
                $6_1 = $6_1 - 4 | 0;
                $13_1 = HEAP32[$4_1 >> 2];
                $4_1 = HEAP32[$8_1 >> 2];
                if (($13_1 | 0) == ($4_1 | 0)) {
                 continue
                }
                break;
               };
               switch (($4_1 >>> 0 < $13_1 >>> 0) - ($4_1 >>> 0 > $13_1 >>> 0) & 255) {
               case 0:
                break block54;
               case 1:
                break block55;
               default:
                break block56;
               };
              }
              if ($5_1) {
               $10_1 = 0;
               break block52;
              }
              $4_1 = $10_1 - 1 | 0;
              if ($4_1 >>> 0 >= $16_1 >>> 0) {
               break block57
              }
              if (!(HEAP8[$4_1 + ($7_1 + 44 | 0) | 0] & 1)) {
               break block56
              }
             }
             if ($10_1 >>> 0 > $16_1 >>> 0) {
              break block58
             }
             $8_1 = ($7_1 + 44 | 0) + $10_1 | 0;
             $6_1 = $10_1;
             block59 : {
              while (1) {
               $4_1 = $6_1;
               if (!$4_1) {
                break block59
               }
               $6_1 = $4_1 - 1 | 0;
               $9_1 = $7_1 + 44 | 0;
               if (HEAPU8[$6_1 + $9_1 | 0] == 57) {
                continue
               }
               break;
              };
              $5_1 = $6_1 + $9_1 | 0;
              HEAP8[$5_1 | 0] = HEAPU8[$5_1 | 0] + 1;
              $5_1 = $10_1 - $4_1 | 0;
              if (!$5_1) {
               break block56
              }
              $145($4_1 + $9_1 | 0, 48, $5_1);
              break block56;
             }
             $6_1 = 49;
             block60 : {
              if ($5_1) {
               break block60
              }
              HEAP8[$7_1 + 44 | 0] = 49;
              $6_1 = 48;
              $4_1 = $10_1 - 1 | 0;
              if (!$4_1) {
               break block60
              }
              $145($7_1 + 45 | 0, 48, $4_1);
             }
             $17_1 = $17_1 + 1 | 0;
             if ($23_1) {
              break block56
             }
             if ($10_1 >>> 0 >= $16_1 >>> 0) {
              break block56
             }
             HEAP8[$8_1 | 0] = $6_1;
             $10_1 = $10_1 + 1 | 0;
             break block56;
            }
            $9($4_1, $16_1, 1057192);
            wasm2js_trap();
           }
           $33(0, $10_1, $16_1, 1057208);
           wasm2js_trap();
          }
          if ($10_1 >>> 0 <= $16_1 >>> 0) {
           break block52
          }
          $33(0, $10_1, $16_1, 1057224);
          wasm2js_trap();
         }
         $11_1 = $7_1 + 44 | 0;
        }
        $4_1 = ($26_1 | 0) < 0;
        $12_1 = $2_1 ? ($4_1 ? 1054124 : 1054125) : $4_1 ? 1054124 : 1;
        $8_1 = $2_1 ? 1 : $26_1 >>> 31 | 0;
        if ($17_1 << 16 >> 16 > ($25_1 | 0)) {
         $101($7_1 + 8 | 0, $11_1, $10_1, $17_1, $31_1, $7_1 + 1740 | 0);
         $6_1 = HEAP32[$7_1 + 12 >> 2];
         $2_1 = HEAP32[$7_1 + 8 >> 2];
         break block10;
        }
        $6_1 = 2;
        HEAP16[$7_1 + 1740 >> 1] = 2;
        if (!($3_1 & 65535)) {
         $6_1 = 1;
         HEAP32[$7_1 + 1748 >> 2] = 1;
         HEAP32[$7_1 + 1744 >> 2] = 1054132;
         $2_1 = $7_1 + 1740 | 0;
         break block10;
        }
        HEAP32[$7_1 + 1756 >> 2] = $31_1;
        HEAP16[$7_1 + 1752 >> 1] = 0;
        HEAP32[$7_1 + 1748 >> 2] = 2;
        HEAP32[$7_1 + 1744 >> 2] = 1054133;
        $2_1 = $7_1 + 1740 | 0;
       }
       HEAP32[$7_1 + 1588 >> 2] = $6_1;
       HEAP32[$7_1 + 1584 >> 2] = $2_1;
       HEAP32[$7_1 + 1580 >> 2] = $8_1;
       HEAP32[$7_1 + 1576 >> 2] = $12_1;
       $0_1 = $108($0_1, $7_1 + 1576 | 0);
       global$0 = $7_1 + 1904 | 0;
       return $0_1;
      }
      $33(0, $4_1, 40, 1054284);
      wasm2js_trap();
     }
     $9(40, 40, 1054284);
     wasm2js_trap();
    }
    $33(0, $8_1, 40, 1054284);
    wasm2js_trap();
   }
   $33(0, $5_1, 40, 1054284);
   wasm2js_trap();
  }
  $60(1054255, 26, 1054284);
  wasm2js_trap();
 }
 
 function $85($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $3_1 = HEAP32[$0_1 >> 2];
  $0_1 = 9;
  while (1) {
   HEAP8[($0_1 + $2_1 | 0) + 6 | 0] = HEAPU8[($3_1 & 15) + 1057652 | 0];
   $0_1 = $0_1 - 1 | 0;
   $3_1 = $3_1 >>> 4 | 0;
   if ($3_1) {
    continue
   }
   break;
  };
  $0_1 = $70($1_1, 1057650, 2, ($0_1 + $2_1 | 0) + 7 | 0, 9 - $0_1 | 0);
  global$0 = $2_1 + 16 | 0;
  return $0_1;
 }
 
 function $86($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $3_1 = HEAP32[$0_1 >> 2];
  $0_1 = 9;
  while (1) {
   HEAP8[($0_1 + $2_1 | 0) + 6 | 0] = HEAPU8[($3_1 & 15) + 1054091 | 0];
   $0_1 = $0_1 - 1 | 0;
   $3_1 = $3_1 >>> 4 | 0;
   if ($3_1) {
    continue
   }
   break;
  };
  $0_1 = $70($1_1, 1057650, 2, ($0_1 + $2_1 | 0) + 7 | 0, 9 - $0_1 | 0);
  global$0 = $2_1 + 16 | 0;
  return $0_1;
 }
 
 function $87($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $0_1 = HEAP32[$0_1 >> 2];
  $2_1 = HEAP32[$1_1 + 8 >> 2];
  if (!($2_1 & 33554432)) {
   if (!($2_1 & 67108864)) {
    return $22($0_1, $1_1) | 0
   }
   return $85($0_1, $1_1) | 0;
  }
  return $86($0_1, $1_1) | 0;
 }
 
 function $88($0_1, $1_1, $2_1, $3_1, $4_1) {
  $89($0_1, $1_1, $2_1, $3_1, $4_1);
  wasm2js_trap();
 }
 
 function $89($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0;
  $5_1 = global$0 - 48 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 + 4 >> 2] = $3_1;
  HEAP32[$5_1 >> 2] = $2_1;
  HEAP32[$5_1 + 8 >> 2] = $1_1;
  block : {
   block11 : {
    block7 : {
     block2 : {
      block4 : {
       block1 : {
        if ($1_1 >>> 0 >= $2_1 >>> 0) {
         if ($1_1 >>> 0 < $3_1 >>> 0) {
          break block
         }
         if ($2_1 >>> 0 > $3_1 >>> 0) {
          break block1
         }
         if (!$2_1) {
          break block2
         }
         if ($1_1 >>> 0 <= $2_1 >>> 0) {
          break block2
         }
         if (HEAP8[$0_1 + $2_1 | 0] > -65) {
          break block2
         }
         $3_1 = $2_1 - 1 | 0;
         if (HEAP8[$3_1 + $0_1 | 0] <= -65) {
          $3_1 = $2_1 - 2 | 0;
          $3_1 = HEAP8[$0_1 + $3_1 | 0] > -65 ? $3_1 : $2_1 - 3 | 0;
         }
         while (1) {
          if (HEAP8[$0_1 + $2_1 | 0] > -65) {
           break block4
          }
          $2_1 = $2_1 + 1 | 0;
          if ($2_1 >>> 0 < $1_1 >>> 0) {
           continue
          }
          break;
         };
         $2_1 = $1_1;
         break block4;
        }
        HEAP32[$5_1 + 32 >> 2] = $5_1 + 8;
        HEAP32[$5_1 + 36 >> 2] = 1;
        HEAP32[$5_1 + 24 >> 2] = $5_1;
        HEAP32[$5_1 + 28 >> 2] = 1;
        $21(1048710, $5_1 + 24 | 0, $4_1);
        wasm2js_trap();
       }
       HEAP32[$5_1 + 32 >> 2] = $5_1 + 4;
       HEAP32[$5_1 + 36 >> 2] = 1;
       HEAP32[$5_1 + 24 >> 2] = $5_1;
       HEAP32[$5_1 + 28 >> 2] = 1;
       $21(1048616, $5_1 + 24 | 0, $4_1);
       wasm2js_trap();
      }
      HEAP32[$5_1 + 12 >> 2] = $3_1;
      HEAP32[$5_1 + 16 >> 2] = $2_1;
      block5 : {
       if ($2_1 >>> 0 < $3_1 >>> 0) {
        break block5
       }
       block6 : {
        if (($1_1 | 0) == ($3_1 | 0)) {
         break block6
        }
        if (HEAP8[$0_1 + $3_1 | 0] <= -65 ? $3_1 : 0) {
         break block5
        }
        if (($1_1 | 0) == ($2_1 | 0)) {
         break block6
        }
        if (HEAP8[$0_1 + $2_1 | 0] <= -65) {
         break block5
        }
       }
       if (($2_1 | 0) == ($3_1 | 0)) {
        break block7
       }
       $2_1 = $0_1 + $3_1 | 0;
       $0_1 = HEAP8[$2_1 | 0];
       block8 : {
        if (($0_1 | 0) >= 0) {
         $6_1 = $0_1 & 255;
         break block8;
        }
        $1_1 = HEAPU8[$2_1 + 1 | 0] & 63;
        $3_1 = $0_1 & 31;
        $6_1 = $1_1 | $3_1 << 6;
        if ($0_1 >>> 0 <= 4294967263) {
         break block8
        }
        $1_1 = HEAPU8[$2_1 + 2 | 0] & 63 | $1_1 << 6;
        $6_1 = $1_1 | $3_1 << 12;
        if ($0_1 >>> 0 < 4294967280) {
         break block8
        }
        $6_1 = $3_1 << 18 & 1835008 | (HEAPU8[$2_1 + 3 | 0] & 63 | $1_1 << 6);
       }
       HEAP32[$5_1 + 20 >> 2] = $6_1;
       HEAP32[$5_1 + 40 >> 2] = $5_1 + 12;
       HEAP32[$5_1 + 44 >> 2] = 7;
       HEAP32[$5_1 + 32 >> 2] = $5_1 + 20;
       HEAP32[$5_1 + 36 >> 2] = 8;
       HEAP32[$5_1 + 24 >> 2] = $5_1;
       HEAP32[$5_1 + 28 >> 2] = 1;
       $21(1051012, $5_1 + 24 | 0, $4_1);
       wasm2js_trap();
      }
      $88($0_1, $1_1, $3_1, $2_1, $4_1);
      wasm2js_trap();
     }
     if (!$3_1) {
      break block
     }
     if ($1_1 >>> 0 <= $3_1 >>> 0) {
      break block
     }
     if (HEAP8[$0_1 + $3_1 | 0] > -65) {
      break block
     }
     $2_1 = $3_1 - 1 | 0;
     if (HEAP8[$2_1 + $0_1 | 0] <= -65) {
      $2_1 = $3_1 - 2 | 0;
      $2_1 = HEAP8[$0_1 + $2_1 | 0] > -65 ? $2_1 : $3_1 - 3 | 0;
     }
     block10 : {
      while (1) {
       if (HEAP8[$0_1 + $3_1 | 0] > -65) {
        break block10
       }
       $3_1 = $3_1 + 1 | 0;
       if ($3_1 >>> 0 < $1_1 >>> 0) {
        continue
       }
       break;
      };
      $3_1 = $1_1;
     }
     HEAP32[$5_1 + 12 >> 2] = $2_1;
     HEAP32[$5_1 + 16 >> 2] = $3_1;
     if ($2_1 >>> 0 > $3_1 >>> 0) {
      break block11
     }
     block12 : {
      if (($1_1 | 0) == ($2_1 | 0)) {
       break block12
      }
      if (HEAP8[$0_1 + $2_1 | 0] <= -65 ? $2_1 : 0) {
       break block11
      }
      if (($1_1 | 0) == ($3_1 | 0)) {
       break block12
      }
      if (HEAP8[$0_1 + $3_1 | 0] <= -65) {
       break block11
      }
     }
     if (($2_1 | 0) == ($3_1 | 0)) {
      break block7
     }
     $2_1 = $0_1 + $2_1 | 0;
     $0_1 = HEAP8[$2_1 | 0];
     block13 : {
      if (($0_1 | 0) >= 0) {
       $6_1 = $0_1 & 255;
       break block13;
      }
      $1_1 = HEAPU8[$2_1 + 1 | 0] & 63;
      $3_1 = $0_1 & 31;
      $6_1 = $1_1 | $3_1 << 6;
      if ($0_1 >>> 0 <= 4294967263) {
       break block13
      }
      $1_1 = HEAPU8[$2_1 + 2 | 0] & 63 | $1_1 << 6;
      $6_1 = $1_1 | $3_1 << 12;
      if ($0_1 >>> 0 < 4294967280) {
       break block13
      }
      $6_1 = $3_1 << 18 & 1835008 | (HEAPU8[$2_1 + 3 | 0] & 63 | $1_1 << 6);
     }
     HEAP32[$5_1 + 20 >> 2] = $6_1;
     HEAP32[$5_1 + 40 >> 2] = $5_1 + 12;
     HEAP32[$5_1 + 44 >> 2] = 7;
     HEAP32[$5_1 + 32 >> 2] = $5_1 + 20;
     HEAP32[$5_1 + 36 >> 2] = 8;
     HEAP32[$5_1 + 24 >> 2] = $5_1 + 4;
     HEAP32[$5_1 + 28 >> 2] = 1;
     $21(1051094, $5_1 + 24 | 0, $4_1);
     wasm2js_trap();
    }
    $11($4_1);
    wasm2js_trap();
   }
   $88($0_1, $1_1, $2_1, $3_1, $4_1);
   wasm2js_trap();
  }
  HEAP32[$5_1 + 32 >> 2] = $5_1 + 8;
  HEAP32[$5_1 + 36 >> 2] = 1;
  HEAP32[$5_1 + 24 >> 2] = $5_1 + 4;
  HEAP32[$5_1 + 28 >> 2] = 1;
  $21(1048771, $5_1 + 24 | 0, $4_1);
  wasm2js_trap();
 }
 
 function $90($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  block2 : {
   block1 : {
    block : {
     $2_1 = HEAP32[$1_1 + 8 >> 2];
     if (!($2_1 & 33554432)) {
      if ($2_1 & 67108864) {
       break block
      }
      if (!$22($0_1, $1_1)) {
       break block1
      }
      $2_1 = 1;
      break block2;
     }
     $3_1 = HEAP32[$0_1 >> 2];
     $2_1 = 9;
     while (1) {
      HEAP8[($2_1 + $4_1 | 0) + 6 | 0] = HEAPU8[($3_1 & 15) + 1054091 | 0];
      $2_1 = $2_1 - 1 | 0;
      $3_1 = $3_1 >>> 4 | 0;
      if ($3_1) {
       continue
      }
      break;
     };
     if (!$70($1_1, 1057650, 2, ($2_1 + $4_1 | 0) + 7 | 0, 9 - $2_1 | 0)) {
      break block1
     }
     $2_1 = 1;
     break block2;
    }
    $3_1 = HEAP32[$0_1 >> 2];
    $2_1 = 9;
    while (1) {
     HEAP8[($2_1 + $4_1 | 0) + 6 | 0] = HEAPU8[($3_1 & 15) + 1057652 | 0];
     $2_1 = $2_1 - 1 | 0;
     $3_1 = $3_1 >>> 4 | 0;
     if ($3_1) {
      continue
     }
     break;
    };
    if (!$70($1_1, 1057650, 2, ($2_1 + $4_1 | 0) + 7 | 0, 9 - $2_1 | 0)) {
     break block1
    }
    $2_1 = 1;
    break block2;
   }
   $2_1 = 1;
   if (FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1057644, 2) | 0) {
    break block2
   }
   $0_1 = $0_1 + 4 | 0;
   block3 : {
    $2_1 = HEAP32[$1_1 + 8 >> 2];
    if (!($2_1 & 33554432)) {
     if ($2_1 & 67108864) {
      break block3
     }
     $2_1 = $22($0_1, $1_1);
     break block2;
    }
    $3_1 = HEAP32[$0_1 >> 2];
    $2_1 = 9;
    while (1) {
     HEAP8[($2_1 + $4_1 | 0) + 6 | 0] = HEAPU8[($3_1 & 15) + 1054091 | 0];
     $2_1 = $2_1 - 1 | 0;
     $3_1 = $3_1 >>> 4 | 0;
     if ($3_1) {
      continue
     }
     break;
    };
    $2_1 = $70($1_1, 1057650, 2, ($2_1 + $4_1 | 0) + 7 | 0, 9 - $2_1 | 0);
    break block2;
   }
   $3_1 = HEAP32[$0_1 >> 2];
   $2_1 = 9;
   while (1) {
    HEAP8[($2_1 + $4_1 | 0) + 6 | 0] = HEAPU8[($3_1 & 15) + 1057652 | 0];
    $2_1 = $2_1 - 1 | 0;
    $3_1 = $3_1 >>> 4 | 0;
    if ($3_1) {
     continue
    }
    break;
   };
   $2_1 = $70($1_1, 1057650, 2, ($2_1 + $4_1 | 0) + 7 | 0, 9 - $2_1 | 0);
  }
  global$0 = $4_1 + 16 | 0;
  return $2_1 | 0;
 }
 
 function $91($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $4_1 = 1;
  $3_1 = HEAP32[$1_1 >> 2];
  $5_1 = HEAP32[$1_1 + 4 >> 2];
  $1_1 = HEAP32[$5_1 + 16 >> 2];
  block : {
   if (FUNCTION_TABLE[$1_1 | 0]($3_1, 39) | 0) {
    break block
   }
   $92($2_1, HEAP32[$0_1 >> 2], 1, 0);
   $0_1 = HEAPU8[$2_1 + 13 | 0];
   block1 : {
    if ($0_1 >>> 0 >= 129) {
     if (!(FUNCTION_TABLE[$1_1 | 0]($3_1, HEAP32[$2_1 >> 2]) | 0)) {
      break block1
     }
     break block;
    }
    $6_1 = HEAPU8[$2_1 + 12 | 0];
    if (FUNCTION_TABLE[HEAP32[$5_1 + 12 >> 2]]($3_1, $6_1 + $2_1 | 0, $0_1 - $6_1 | 0) | 0) {
     break block
    }
   }
   $4_1 = FUNCTION_TABLE[$1_1 | 0]($3_1, 39) | 0;
  }
  global$0 = $2_1 + 16 | 0;
  return $4_1 | 0;
 }
 
 function $92($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  block16 : {
   block14 : {
    block15 : {
     block9 : {
      block10 : {
       block11 : {
        block13 : {
         block12 : {
          block5 : {
           block6 : {
            block : {
             block4 : {
              block2 : {
               block3 : {
                block8 : {
                 block1 : {
                  switch ($1_1 | 0) {
                  default:
                   if (($1_1 | 0) == 92) {
                    break block8
                   }
                   break;
                  case 0:
                   break block;
                  case 1:
                  case 2:
                  case 3:
                  case 4:
                  case 5:
                  case 6:
                  case 7:
                  case 8:
                  case 11:
                  case 12:
                  case 14:
                  case 15:
                  case 16:
                  case 17:
                  case 18:
                  case 19:
                  case 20:
                  case 21:
                  case 22:
                  case 23:
                  case 24:
                  case 25:
                  case 26:
                  case 27:
                  case 28:
                  case 29:
                  case 30:
                  case 31:
                  case 32:
                  case 33:
                  case 35:
                  case 36:
                  case 37:
                  case 38:
                   break block1;
                  case 9:
                   break block2;
                  case 10:
                   break block3;
                  case 13:
                   break block4;
                  case 34:
                   break block5;
                  case 39:
                   break block6;
                  };
                 }
                 if ($1_1 - 32 >>> 0 < 95) {
                  break block9
                 }
                 if (($1_1 & 2097150) == 65438) {
                  break block9
                 }
                 if ($1_1 >>> 0 < 32) {
                  break block10
                 }
                 if ($1_1 - 127 >>> 0 < 33) {
                  break block10
                 }
                 if ($1_1 - 57344 >>> 0 < 6400) {
                  break block10
                 }
                 if ($1_1 - 983040 >>> 0 < 65534) {
                  break block10
                 }
                 if (($1_1 | 0) == 32) {
                  break block10
                 }
                 if ($1_1 + -1048576 >>> 0 < 65534) {
                  break block10
                 }
                 if ($1_1 >>> 0 < 133) {
                  break block11
                 }
                 if ($93($1_1)) {
                  break block10
                 }
                 if ($1_1 >>> 0 < 768) {
                  break block12
                 }
                 if (!$94($1_1)) {
                  break block13
                 }
                 break block10;
                }
                HEAP16[$0_1 + 2 >> 1] = 0;
                HEAP16[$0_1 + 4 >> 1] = 0;
                HEAP16[$0_1 + 6 >> 1] = 0;
                HEAP16[$0_1 + 8 >> 1] = 0;
                HEAP16[$0_1 >> 1] = 23644;
                break block14;
               }
               HEAP16[$0_1 + 2 >> 1] = 0;
               HEAP16[$0_1 + 4 >> 1] = 0;
               HEAP16[$0_1 + 6 >> 1] = 0;
               HEAP16[$0_1 + 8 >> 1] = 0;
               HEAP16[$0_1 >> 1] = 28252;
               break block14;
              }
              HEAP16[$0_1 + 2 >> 1] = 0;
              HEAP16[$0_1 + 4 >> 1] = 0;
              HEAP16[$0_1 + 6 >> 1] = 0;
              HEAP16[$0_1 + 8 >> 1] = 0;
              HEAP16[$0_1 >> 1] = 29788;
              break block14;
             }
             HEAP16[$0_1 + 2 >> 1] = 0;
             HEAP16[$0_1 + 4 >> 1] = 0;
             HEAP16[$0_1 + 6 >> 1] = 0;
             HEAP16[$0_1 + 8 >> 1] = 0;
             HEAP16[$0_1 >> 1] = 29276;
             break block14;
            }
            HEAP16[$0_1 + 2 >> 1] = 0;
            HEAP16[$0_1 + 4 >> 1] = 0;
            HEAP16[$0_1 + 6 >> 1] = 0;
            HEAP16[$0_1 + 8 >> 1] = 0;
            HEAP16[$0_1 >> 1] = 12380;
            break block14;
           }
           if (!$2_1) {
            break block9
           }
           HEAP16[$0_1 + 2 >> 1] = 0;
           HEAP16[$0_1 + 4 >> 1] = 0;
           HEAP16[$0_1 + 6 >> 1] = 0;
           HEAP16[$0_1 + 8 >> 1] = 0;
           HEAP16[$0_1 >> 1] = 10076;
           break block14;
          }
          if ($3_1) {
           break block15
          }
          break block9;
         }
         if ($1_1 >>> 0 < 173) {
          break block11
         }
        }
        if ($95($1_1)) {
         break block10
        }
        if ($96($1_1)) {
         break block10
        }
       }
       if ($97($1_1)) {
        break block9
       }
      }
      HEAP8[$4_1 + 8 | 0] = 0;
      HEAP16[$4_1 + 6 >> 1] = 0;
      HEAP8[$4_1 + 9 | 0] = HEAPU8[($1_1 >>> 20 | 0) + 1054091 | 0];
      HEAP8[$4_1 + 13 | 0] = HEAPU8[($1_1 >>> 4 & 15) + 1054091 | 0];
      HEAP8[$4_1 + 12 | 0] = HEAPU8[($1_1 >>> 8 & 15) + 1054091 | 0];
      HEAP8[$4_1 + 11 | 0] = HEAPU8[($1_1 >>> 12 & 15) + 1054091 | 0];
      HEAP8[$4_1 + 10 | 0] = HEAPU8[($1_1 >>> 16 & 15) + 1054091 | 0];
      $2_1 = $4_1 + 6 | 0;
      $3_1 = Math_clz32($1_1 | 1) >>> 2 | 0;
      $5_1 = $2_1 + $3_1 | 0;
      HEAP8[$5_1 | 0] = 123;
      HEAP8[$5_1 - 1 | 0] = 117;
      $3_1 = $3_1 - 2 | 0;
      HEAP8[$2_1 + $3_1 | 0] = 92;
      $2_1 = HEAPU16[$4_1 + 10 >> 1] | HEAPU16[$4_1 + 12 >> 1] << 16;
      HEAP32[$0_1 >> 2] = HEAPU16[$4_1 + 6 >> 1] | HEAPU16[$4_1 + 8 >> 1] << 16;
      HEAP32[$0_1 + 4 >> 2] = $2_1;
      HEAP8[$4_1 + 15 | 0] = 125;
      HEAP8[$4_1 + 14 | 0] = HEAPU8[($1_1 & 15) + 1054091 | 0];
      HEAP16[$0_1 + 8 >> 1] = HEAPU16[$4_1 + 14 >> 1];
      $1_1 = 10;
      break block16;
     }
     HEAP32[$0_1 >> 2] = $1_1;
     $3_1 = 128;
     $1_1 = 129;
     break block16;
    }
    HEAP16[$0_1 + 2 >> 1] = 0;
    HEAP16[$0_1 + 4 >> 1] = 0;
    HEAP16[$0_1 + 6 >> 1] = 0;
    HEAP16[$0_1 + 8 >> 1] = 0;
    HEAP16[$0_1 >> 1] = 8796;
   }
   $3_1 = 0;
   $1_1 = 2;
  }
  HEAP8[$0_1 + 13 | 0] = $1_1;
  HEAP8[$0_1 + 12 | 0] = $3_1;
  global$0 = $4_1 + 16 | 0;
 }
 
 function $93($0_1) {
  var $1_1 = 0, $2_1 = 0;
  block1 : {
   block2 : {
    block4 : {
     block3 : {
      block : {
       $2_1 = $0_1 >>> 8 | 0;
       switch ($2_1 - 22 | 0) {
       case 0:
        break block;
       case 1:
       case 2:
       case 3:
       case 4:
       case 5:
       case 6:
       case 7:
       case 8:
       case 9:
       case 11:
       case 12:
       case 13:
       case 14:
       case 15:
       case 16:
       case 17:
       case 18:
       case 19:
       case 20:
       case 21:
       case 22:
       case 23:
       case 24:
       case 25:
        break block1;
       case 10:
        break block2;
       case 26:
        break block3;
       default:
        break block4;
       };
      }
      $1_1 = ($0_1 | 0) == 5760;
      break block1;
     }
     $1_1 = ($0_1 | 0) == 12288;
     break block1;
    }
    if ($2_1) {
     break block1
    }
    $1_1 = HEAPU8[($0_1 & 255) + 1058964 | 0];
    break block1;
   }
   $1_1 = (HEAPU8[($0_1 & 255) + 1058964 | 0] & 2) >>> 1 | 0;
  }
  return $1_1 & 1;
 }
 
 function $94($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = $0_1 >>> 0 >= 69291 ? 16 : 0;
  $1_1 = $2_1 | 8;
  $2_1 = (HEAP32[($1_1 << 2) + 1055140 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 | 4;
  $2_1 = (HEAP32[($1_1 << 2) + 1055140 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 | 2;
  $2_1 = (HEAP32[($1_1 << 2) + 1055140 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 + 1 | 0;
  $2_1 = (HEAP32[($1_1 << 2) + 1055140 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 + 1 | 0;
  $1_1 = (HEAP32[($1_1 << 2) + 1055140 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $2_1 = HEAP32[($1_1 << 2) + 1055140 >> 2] << 11;
  $3_1 = $0_1 << 11;
  $3_1 = ((($2_1 | 0) == ($3_1 | 0)) + ($2_1 >>> 0 < $3_1 >>> 0) | 0) + $1_1 | 0;
  $1_1 = $3_1 << 2;
  $4_1 = $1_1 + 1055140 | 0;
  $1_1 = HEAP32[$1_1 + 1055140 >> 2] >>> 21 | 0;
  $2_1 = 779;
  block : {
   if ($3_1 >>> 0 <= 31) {
    $2_1 = HEAP32[$4_1 + 4 >> 2] >>> 21 | 0;
    if (!$3_1) {
     break block
    }
   }
   $5_1 = HEAP32[$4_1 - 4 >> 2] & 2097151;
  }
  block1 : {
   if (!(($1_1 ^ -1) + $2_1 | 0)) {
    break block1
   }
   $3_1 = $0_1 - $5_1 | 0;
   $2_1 = $2_1 - 1 | 0;
   $0_1 = 0;
   while (1) {
    $0_1 = HEAPU8[$1_1 + 1053234 | 0] + $0_1 | 0;
    if ($3_1 >>> 0 < $0_1 >>> 0) {
     break block1
    }
    $1_1 = $1_1 + 1 | 0;
    if (($2_1 | 0) != ($1_1 | 0)) {
     continue
    }
    break;
   };
  }
  return $1_1 & 1;
 }
 
 function $95($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = $0_1 >>> 0 >= 65024 ? 6 : 0;
  $1_1 = $2_1 + 3 | 0;
  $2_1 = (HEAP32[($1_1 << 2) + 1055272 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 + 1 | 0;
  $2_1 = (HEAP32[($1_1 << 2) + 1055272 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 + 1 | 0;
  $1_1 = (HEAP32[($1_1 << 2) + 1055272 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $2_1 = HEAP32[($1_1 << 2) + 1055272 >> 2] << 11;
  $3_1 = $0_1 << 11;
  $3_1 = ((($2_1 | 0) == ($3_1 | 0)) + ($2_1 >>> 0 < $3_1 >>> 0) | 0) + $1_1 | 0;
  $1_1 = $3_1 << 2;
  $4_1 = $1_1 + 1055272 | 0;
  $1_1 = HEAP32[$1_1 + 1055272 >> 2] >>> 21 | 0;
  $2_1 = 35;
  block : {
   if ($3_1 >>> 0 <= 10) {
    $2_1 = HEAP32[$4_1 + 4 >> 2] >>> 21 | 0;
    if (!$3_1) {
     break block
    }
   }
   $5_1 = HEAP32[$4_1 - 4 >> 2] & 2097151;
  }
  block1 : {
   if (!(($1_1 ^ -1) + $2_1 | 0)) {
    break block1
   }
   $3_1 = $0_1 - $5_1 | 0;
   $2_1 = $2_1 - 1 | 0;
   $0_1 = 0;
   while (1) {
    $0_1 = HEAPU8[$1_1 + 1054013 | 0] + $0_1 | 0;
    if ($3_1 >>> 0 < $0_1 >>> 0) {
     break block1
    }
    $1_1 = $1_1 + 1 | 0;
    if (($2_1 | 0) != ($1_1 | 0)) {
     continue
    }
    break;
   };
  }
  return $1_1 & 1;
 }
 
 function $96($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = $0_1 >>> 0 >= 69821 ? 5 : 0;
  $1_1 = $2_1 + 3 | 0;
  $2_1 = (HEAP32[($1_1 << 2) + 1055320 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 + 1 | 0;
  $2_1 = (HEAP32[($1_1 << 2) + 1055320 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 + 1 | 0;
  $1_1 = (HEAP32[($1_1 << 2) + 1055320 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $2_1 = HEAP32[($1_1 << 2) + 1055320 >> 2] << 11;
  $3_1 = $0_1 << 11;
  $3_1 = ((($2_1 | 0) == ($3_1 | 0)) + ($2_1 >>> 0 < $3_1 >>> 0) | 0) + $1_1 | 0;
  $1_1 = $3_1 << 2;
  $4_1 = $1_1 + 1055320 | 0;
  $1_1 = HEAP32[$1_1 + 1055320 >> 2] >>> 21 | 0;
  $2_1 = 43;
  block : {
   if ($3_1 >>> 0 <= 9) {
    $2_1 = HEAP32[$4_1 + 4 >> 2] >>> 21 | 0;
    if (!$3_1) {
     break block
    }
   }
   $5_1 = HEAP32[$4_1 - 4 >> 2] & 2097151;
  }
  block1 : {
   if (!(($1_1 ^ -1) + $2_1 | 0)) {
    break block1
   }
   $3_1 = $0_1 - $5_1 | 0;
   $2_1 = $2_1 - 1 | 0;
   $0_1 = 0;
   while (1) {
    $0_1 = HEAPU8[$1_1 + 1054048 | 0] + $0_1 | 0;
    if ($3_1 >>> 0 < $0_1 >>> 0) {
     break block1
    }
    $1_1 = $1_1 + 1 | 0;
    if (($2_1 | 0) != ($1_1 | 0)) {
     continue
    }
    break;
   };
  }
  return $1_1 & 1;
 }
 
 function $97($0_1) {
  var $1_1 = 0;
  $1_1 = 1;
  block1 : {
   block : {
    if ($0_1 >>> 0 < 888) {
     break block
    }
    if ($0_1 >>> 0 < 262142) {
     break block1
    }
    if (($0_1 | 0) == 917505) {
     break block
    }
    if ($0_1 - 917536 >>> 0 < 96) {
     break block
    }
    if ($0_1 - 917760 >>> 0 < 240) {
     break block
    }
    if ($0_1 - 983040 >>> 0 < 65534) {
     break block
    }
    $1_1 = $0_1 + -1048576 >>> 0 < 65534;
   }
   return $1_1;
  }
  return $98($0_1) ^ 1;
 }
 
 function $98($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = $0_1 >>> 0 >= 111356 ? 30 : 0;
  $1_1 = $2_1 + 15 | 0;
  $2_1 = (HEAP32[($1_1 << 2) + 1054900 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 + 7 | 0;
  $2_1 = (HEAP32[($1_1 << 2) + 1054900 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 + 4 | 0;
  $2_1 = (HEAP32[($1_1 << 2) + 1054900 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 + 2 | 0;
  $2_1 = (HEAP32[($1_1 << 2) + 1054900 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $1_1 = $2_1 + 1 | 0;
  $1_1 = (HEAP32[($1_1 << 2) + 1054900 >> 2] & 2097151) >>> 0 > $0_1 >>> 0 ? $2_1 : $1_1;
  $2_1 = HEAP32[($1_1 << 2) + 1054900 >> 2] << 11;
  $3_1 = $0_1 << 11;
  $3_1 = ((($2_1 | 0) == ($3_1 | 0)) + ($2_1 >>> 0 < $3_1 >>> 0) | 0) + $1_1 | 0;
  $1_1 = $3_1 << 2;
  $4_1 = $1_1 + 1054900 | 0;
  $1_1 = HEAP32[$1_1 + 1054900 >> 2] >>> 21 | 0;
  $2_1 = 1461;
  block : {
   if ($3_1 >>> 0 <= 58) {
    $2_1 = HEAP32[$4_1 + 4 >> 2] >>> 21 | 0;
    if (!$3_1) {
     break block
    }
   }
   $5_1 = HEAP32[$4_1 - 4 >> 2] & 2097151;
  }
  block1 : {
   if (!(($1_1 ^ -1) + $2_1 | 0)) {
    break block1
   }
   $3_1 = $0_1 - $5_1 | 0;
   $2_1 = $2_1 - 1 | 0;
   $0_1 = 0;
   while (1) {
    $0_1 = HEAPU8[$1_1 + 1051773 | 0] + $0_1 | 0;
    if ($3_1 >>> 0 < $0_1 >>> 0) {
     break block1
    }
    $1_1 = $1_1 + 1 | 0;
    if (($2_1 | 0) != ($1_1 | 0)) {
     continue
    }
    break;
   };
  }
  return $1_1 & 1;
 }
 
 function $99() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 + 4 >> 2] = 28;
  HEAP32[$0_1 >> 2] = 1059476;
  HEAP32[$0_1 + 8 >> 2] = $0_1;
  HEAP32[$0_1 + 12 >> 2] = 5;
  $21(1049050, $0_1 + 8 | 0, 1059504);
  wasm2js_trap();
 }
 
 function $100($0_1) {
  $21(1054683, 51, $0_1);
  wasm2js_trap();
 }
 
 function $101($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
        HEAP32[$5_1 + 4 >> 2] = 1054133;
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
       HEAP32[$5_1 + 28 >> 2] = 1054681;
       HEAP16[$5_1 + 24 >> 1] = 2;
       break block4;
      }
      HEAP16[$5_1 + 24 >> 1] = 2;
      HEAP32[$5_1 + 20 >> 2] = 1;
      HEAP32[$5_1 + 16 >> 2] = 1054681;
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
   $60(1054765, 33, 1054800);
   wasm2js_trap();
  }
  $60(1054816, 31, 1054848);
  wasm2js_trap();
 }
 
 function $102() {
  $21(1055364, 153, 1055440);
  wasm2js_trap();
 }
 
 function $103($0_1) {
  var $1_1 = 0;
  $1_1 = Math_clz32($0_1 | 1) ^ 31;
  $1_1 = $1_1 - ($1_1 >>> 1 | 0) | 0;
  return (1 << $1_1) + ($0_1 >>> $1_1 | 0) >>> 1 | 0;
 }
 
 function $104($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  block3 : {
   block2 : {
    block : {
     if ($1_1 >>> 0 >= 8) {
      $3_1 = $1_1 & 7;
      if (!$3_1) {
       break block
      }
      block1 : {
       $2_1 = HEAP32[$0_1 + 160 >> 2];
       if ($2_1 >>> 0 <= 40) {
        if ($2_1) {
         break block1
        }
        HEAP32[$0_1 + 160 >> 2] = 0;
        break block;
       }
       break block2;
      }
      $5_1 = $2_1 << 2;
      $6_1 = $5_1 + $0_1 | 0;
      $8_1 = HEAP32[($3_1 << 2) + 1057400 >> 2] >>> $3_1 | 0;
      $3_1 = $0_1;
      while (1) {
       $9_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, $8_1, 0);
       $10_1 = i64toi32_i32$HIGH_BITS;
       $7_1 = $4_1 + $9_1 | 0;
       $10_1 = $7_1 >>> 0 < $4_1 >>> 0 ? $10_1 + 1 | 0 : $10_1;
       HEAP32[$3_1 >> 2] = $7_1;
       $3_1 = $3_1 + 4 | 0;
       $4_1 = $10_1;
       $5_1 = $5_1 - 4 | 0;
       if ($5_1) {
        continue
       }
       break;
      };
      if ($4_1) {
       if (($2_1 | 0) == 40) {
        break block3
       }
       HEAP32[$6_1 >> 2] = $4_1;
       $2_1 = $2_1 + 1 | 0;
      }
      HEAP32[$0_1 + 160 >> 2] = $2_1;
      break block;
     }
     block4 : {
      $2_1 = HEAP32[$0_1 + 160 >> 2];
      if ($2_1 >>> 0 <= 40) {
       if ($2_1) {
        break block4
       }
       HEAP32[$0_1 + 160 >> 2] = 0;
       return;
      }
      break block2;
     }
     $1_1 = HEAP32[($1_1 << 2) + 1057400 >> 2];
     $5_1 = $2_1 << 2;
     $9_1 = $5_1 + $0_1 | 0;
     $3_1 = $0_1;
     while (1) {
      $8_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, $1_1, 0);
      $6_1 = i64toi32_i32$HIGH_BITS;
      $7_1 = $4_1 + $8_1 | 0;
      $6_1 = $7_1 >>> 0 < $4_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
      HEAP32[$3_1 >> 2] = $7_1;
      $3_1 = $3_1 + 4 | 0;
      $4_1 = $6_1;
      $5_1 = $5_1 - 4 | 0;
      if ($5_1) {
       continue
      }
      break;
     };
     if ($4_1) {
      if (($2_1 | 0) == 40) {
       break block3
      }
      HEAP32[$9_1 >> 2] = $4_1;
      $2_1 = $2_1 + 1 | 0;
     }
     HEAP32[$0_1 + 160 >> 2] = $2_1;
     return;
    }
    block7 : {
     if ($1_1 & 8) {
      block6 : {
       block5 : {
        $2_1 = HEAP32[$0_1 + 160 >> 2];
        if ($2_1 >>> 0 <= 40) {
         if ($2_1) {
          break block5
         }
         $2_1 = 0;
         break block6;
        }
        break block2;
       }
       $5_1 = $2_1 << 2;
       $9_1 = $5_1 + $0_1 | 0;
       $4_1 = 0;
       $3_1 = $0_1;
       while (1) {
        $8_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 390625, 0);
        $6_1 = i64toi32_i32$HIGH_BITS;
        $7_1 = $4_1 + $8_1 | 0;
        $6_1 = $7_1 >>> 0 < $4_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
        HEAP32[$3_1 >> 2] = $7_1;
        $3_1 = $3_1 + 4 | 0;
        $4_1 = $6_1;
        $5_1 = $5_1 - 4 | 0;
        if ($5_1) {
         continue
        }
        break;
       };
       if (!$4_1) {
        break block6
       }
       if (($2_1 | 0) == 40) {
        break block7
       }
       HEAP32[$9_1 >> 2] = $4_1;
       $2_1 = $2_1 + 1 | 0;
      }
      HEAP32[$0_1 + 160 >> 2] = $2_1;
     }
     if ($1_1 & 16) {
      $77($0_1, 1057440, 2)
     }
     if ($1_1 & 32) {
      $77($0_1, 1057448, 3)
     }
     if ($1_1 & 64) {
      $77($0_1, 1057460, 5)
     }
     if ($1_1 & 128) {
      $77($0_1, 1057480, 10)
     }
     if ($1_1 & 256) {
      $77($0_1, 1057520, 19)
     }
     $78($0_1, $1_1);
     return;
    }
    break block3;
   }
   $33(0, $2_1, 40, 1054284);
   wasm2js_trap();
  }
  $9(40, 40, 1054284);
  wasm2js_trap();
 }
 
 function $105($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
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
          $145($1_1 + $7_1 | 0, 48, $5_1);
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
         $145($1_1 + 1 | 0, 48, $7_1);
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
       $33(0, $3_1, $2_1, 1057596);
       wasm2js_trap();
      }
      if ($2_1 >>> 0 >= $3_1 >>> 0) {
       break block7
      }
      $33(0, $3_1, $2_1, 1057628);
      wasm2js_trap();
     }
     HEAP32[$0_1 >> 2] = 0;
     return;
    }
    $33(0, $3_1, $2_1, 1057612);
    wasm2js_trap();
   }
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP32[$0_1 + 4 >> 2] = $3_1;
   HEAP32[$0_1 >> 2] = $1_1;
   return;
  }
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $106($0_1, $1_1, $2_1) {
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
            $1_1 = HEAP32[$3_1 + 1055456 >> 2];
            $3_1 = HEAP32[$3_1 + 1055460 >> 2];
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
            $143($15_1, $1_1, $19_1, $4_1, $3_1);
            $143($16_1 + 16 | 0, $1_1, $19_1, $12_1, $7_1);
            $143($16_1, $1_1, $19_1, $17_1, $8_1);
            $4_1 = 0 - ($10_1 + HEAPU16[$14_1 + 1055464 >> 1] | 0) | 0;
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
            $6_1 = HEAPU16[$14_1 + 1055466 >> 1];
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
           $60(1056752, 28, 1056844);
           wasm2js_trap();
          }
          $60(1056860, 29, 1056892);
          wasm2js_trap();
         }
         $60(1056908, 28, 1056936);
         wasm2js_trap();
        }
        $60(1057120, 54, 1057176);
        wasm2js_trap();
       }
       $60(1057048, 55, 1057104);
       wasm2js_trap();
      }
      $60(1056952, 45, 1057e3);
      wasm2js_trap();
     }
     $1_1 = $10_1 >>> 0 < 1e5;
     $22_1 = $1_1 ? 4 : 5;
     $13_1 = $1_1 ? 1e4 : 1e5;
     break block8;
    }
    $9($1_1, 81, 1056796);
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
            $100(1057016);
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
         $9(17, 17, 1057032);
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
  $74($16_1 + 72 | 0, $16_1 + 56 | 0);
  wasm2js_trap();
 }
 
 function $107($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0;
  $5_1 = global$0 - 1328 | 0;
  global$0 = $5_1;
  $3_1 = HEAP32[$1_1 + 4 >> 2];
  $13_1 = $3_1;
  block19 : {
   block10 : {
    block9 : {
     block20 : {
      block8 : {
       block40 : {
        block37 : {
         block39 : {
          block27 : {
           block14 : {
            block3 : {
             block2 : {
              block1 : {
               block : {
                $4_1 = HEAP32[$1_1 >> 2];
                if ($3_1 | $4_1) {
                 $3_1 = HEAP32[$1_1 + 12 >> 2];
                 $12_1 = $3_1;
                 $8_1 = HEAP32[$1_1 + 8 >> 2];
                 if (!($3_1 | $8_1)) {
                  break block
                 }
                 $6_1 = HEAP32[$1_1 + 20 >> 2];
                 $11_1 = $6_1;
                 $3_1 = HEAP32[$1_1 + 16 >> 2];
                 if (!($6_1 | $3_1)) {
                  break block1
                 }
                 $6_1 = $6_1 + $13_1 | 0;
                 $14_1 = $3_1 + $4_1 | 0;
                 $6_1 = $14_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                 if (($11_1 | 0) == ($6_1 | 0) & $3_1 >>> 0 > $14_1 >>> 0 | $6_1 >>> 0 < $11_1 >>> 0) {
                  break block2
                 }
                 if (($13_1 | 0) == ($12_1 | 0) & $4_1 >>> 0 < $8_1 >>> 0 | $13_1 >>> 0 < $12_1 >>> 0) {
                  break block3
                 }
                 $17_1 = HEAP8[$1_1 + 26 | 0];
                 $1_1 = HEAP16[$1_1 + 24 >> 1];
                 HEAP32[$5_1 + 8 >> 2] = $4_1;
                 HEAP32[$5_1 + 12 >> 2] = $13_1;
                 HEAP32[$5_1 + 168 >> 2] = $13_1 ? 2 : 1;
                 $145($5_1 + 16 | 0, 0, 152);
                 HEAP32[$5_1 + 176 >> 2] = $8_1;
                 HEAP32[$5_1 + 180 >> 2] = $12_1;
                 HEAP32[$5_1 + 336 >> 2] = $12_1 ? 2 : 1;
                 $145($5_1 + 184 | 0, 0, 152);
                 HEAP32[$5_1 + 344 >> 2] = $3_1;
                 HEAP32[$5_1 + 348 >> 2] = $11_1;
                 HEAP32[$5_1 + 504 >> 2] = $11_1 ? 2 : 1;
                 $145($5_1 + 352 | 0, 0, 152);
                 $145($5_1 + 512 | 0, 0, 156);
                 HEAP32[$5_1 + 508 >> 2] = 1;
                 HEAP32[$5_1 + 668 >> 2] = 1;
                 $3_1 = Math_clz32($6_1 - !$14_1 | 0);
                 $3_1 = ($3_1 | 0) == 32 ? Math_clz32($14_1 - 1 | 0) + 32 | 0 : $3_1;
                 $3_1 = __wasm_i64_mul($1_1 - $3_1 | 0, ($1_1 >> 31) - ($1_1 >>> 0 < $3_1 >>> 0) | 0, 1292913986, 0);
                 $6_1 = i64toi32_i32$HIGH_BITS + 19 | 0;
                 $6_1 = $3_1 + 1142116480 >>> 0 < 1142116480 ? $6_1 + 1 | 0 : $6_1;
                 $16_1 = $6_1 << 16 >> 16;
                 block4 : {
                  if (($1_1 | 0) >= 0) {
                   $78($5_1 + 8 | 0, $1_1);
                   $78($5_1 + 176 | 0, $1_1);
                   $78($5_1 + 344 | 0, $1_1);
                   break block4;
                  }
                  $78($5_1 + 508 | 0, 0 - $1_1 << 16 >> 16);
                 }
                 block5 : {
                  if (($16_1 | 0) < 0) {
                   $1_1 = 0 - $16_1 & 65535;
                   $104($5_1 + 8 | 0, $1_1);
                   $104($5_1 + 176 | 0, $1_1);
                   $104($5_1 + 344 | 0, $1_1);
                   break block5;
                  }
                  $104($5_1 + 508 | 0, $6_1 & 32767);
                 }
                 $144($5_1 + 1164 | 0, $5_1 + 8 | 0, 164);
                 block7 : {
                  block6 : {
                   $1_1 = HEAP32[$5_1 + 1324 >> 2];
                   $11_1 = HEAP32[$5_1 + 504 >> 2];
                   $8_1 = $1_1 >>> 0 > $11_1 >>> 0 ? $1_1 : $11_1;
                   if ($8_1 >>> 0 <= 40) {
                    if ($8_1) {
                     break block6
                    }
                    $8_1 = 0;
                    break block7;
                   }
                   break block8;
                  }
                  $9_1 = $5_1 + 344 | 0;
                  $1_1 = $5_1 + 1164 | 0;
                  $4_1 = $8_1;
                  while (1) {
                   $6_1 = HEAP32[$9_1 >> 2];
                   $3_1 = $6_1 + HEAP32[$1_1 >> 2] | 0;
                   $7_1 = $3_1 + ($7_1 & 1) | 0;
                   HEAP32[$1_1 >> 2] = $7_1;
                   $7_1 = $6_1 >>> 0 > $3_1 >>> 0 | $3_1 >>> 0 > $7_1 >>> 0;
                   $1_1 = $1_1 + 4 | 0;
                   $9_1 = $9_1 + 4 | 0;
                   $4_1 = $4_1 - 1 | 0;
                   if ($4_1) {
                    continue
                   }
                   break;
                  };
                  if (!$7_1) {
                   break block7
                  }
                  if (($8_1 | 0) == 40) {
                   break block9
                  }
                  HEAP32[($5_1 + 1164 | 0) + ($8_1 << 2) >> 2] = 1;
                  $8_1 = $8_1 + 1 | 0;
                 }
                 HEAP32[$5_1 + 1324 >> 2] = $8_1;
                 $15_1 = HEAP32[$5_1 + 668 >> 2];
                 $1_1 = $8_1 >>> 0 < $15_1 >>> 0 ? $15_1 : $8_1;
                 if ($1_1 >>> 0 >= 41) {
                  break block10
                 }
                 $1_1 = $1_1 << 2;
                 $8_1 = $5_1 + 1160 | 0;
                 block11 : {
                  while (1) {
                   $3_1 = 0;
                   if (!$1_1) {
                    break block11
                   }
                   $4_1 = $1_1 + $8_1 | 0;
                   $1_1 = $1_1 - 4 | 0;
                   $3_1 = HEAP32[$1_1 + ($5_1 + 508 | 0) >> 2];
                   $4_1 = HEAP32[$4_1 >> 2];
                   if (($3_1 | 0) == ($4_1 | 0)) {
                    continue
                   }
                   break;
                  };
                  $3_1 = ($3_1 >>> 0 > $4_1 >>> 0) - ($3_1 >>> 0 < $4_1 >>> 0) | 0;
                 }
                 block16 : {
                  if (($3_1 | 0) >= ($17_1 | 0)) {
                   block13 : {
                    block12 : {
                     $7_1 = HEAP32[$5_1 + 168 >> 2];
                     if ($7_1 >>> 0 <= 40) {
                      if ($7_1) {
                       break block12
                      }
                      $7_1 = 0;
                      break block13;
                     }
                     $33(0, $7_1, 40, 1054284);
                     wasm2js_trap();
                    }
                    $1_1 = $5_1 + 8 | 0;
                    $9_1 = $7_1 << 2;
                    $4_1 = $1_1 + $9_1 | 0;
                    while (1) {
                     $8_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $8_1 = $8_1 + $10_1 | 0;
                     $3_1 = $8_1 >>> 0 < $10_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$1_1 >> 2] = $8_1;
                     $1_1 = $1_1 + 4 | 0;
                     $10_1 = $3_1;
                     $9_1 = $9_1 - 4 | 0;
                     if ($9_1) {
                      continue
                     }
                     break;
                    };
                    if (!$3_1) {
                     break block13
                    }
                    if (($7_1 | 0) == 40) {
                     break block9
                    }
                    HEAP32[$4_1 >> 2] = $3_1;
                    $7_1 = $7_1 + 1 | 0;
                   }
                   HEAP32[$5_1 + 168 >> 2] = $7_1;
                   $4_1 = HEAP32[$5_1 + 336 >> 2];
                   if ($4_1 >>> 0 > 40) {
                    break block14
                   }
                   $13_1 = 0;
                   $1_1 = 0;
                   block15 : {
                    if (!$4_1) {
                     break block15
                    }
                    $1_1 = $5_1 + 176 | 0;
                    $9_1 = $4_1 << 2;
                    $8_1 = $1_1 + $9_1 | 0;
                    $10_1 = 0;
                    while (1) {
                     $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $3_1 = $3_1 + $10_1 | 0;
                     $6_1 = $3_1 >>> 0 < $10_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$1_1 >> 2] = $3_1;
                     $1_1 = $1_1 + 4 | 0;
                     $10_1 = $6_1;
                     $9_1 = $9_1 - 4 | 0;
                     if ($9_1) {
                      continue
                     }
                     break;
                    };
                    $1_1 = $4_1;
                    if (!$10_1) {
                     break block15
                    }
                    if (($1_1 | 0) == 40) {
                     break block9
                    }
                    HEAP32[$8_1 >> 2] = $10_1;
                    $1_1 = $1_1 + 1 | 0;
                   }
                   HEAP32[$5_1 + 336 >> 2] = $1_1;
                   if ($11_1) {
                    $1_1 = $5_1 + 344 | 0;
                    $9_1 = $11_1 << 2;
                    $3_1 = $1_1 + $9_1 | 0;
                    $10_1 = 0;
                    while (1) {
                     $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $14_1 = i64toi32_i32$HIGH_BITS;
                     $4_1 = $4_1 + $10_1 | 0;
                     $14_1 = $4_1 >>> 0 < $10_1 >>> 0 ? $14_1 + 1 | 0 : $14_1;
                     HEAP32[$1_1 >> 2] = $4_1;
                     $1_1 = $1_1 + 4 | 0;
                     $10_1 = $14_1;
                     $9_1 = $9_1 - 4 | 0;
                     if ($9_1) {
                      continue
                     }
                     break;
                    };
                    if (!$10_1) {
                     $13_1 = $11_1;
                     HEAP32[$5_1 + 504 >> 2] = $11_1;
                     break block16;
                    }
                    if (($11_1 | 0) == 40) {
                     break block9
                    }
                    HEAP32[$3_1 >> 2] = $10_1;
                    $13_1 = $11_1 + 1 | 0;
                   }
                   HEAP32[$5_1 + 504 >> 2] = $13_1;
                   break block16;
                  }
                  $16_1 = $16_1 + 1 | 0;
                  $7_1 = HEAP32[$5_1 + 168 >> 2];
                  $13_1 = $11_1;
                 }
                 $3_1 = $5_1 + 672 | 0;
                 $1_1 = $5_1 + 508 | 0;
                 $144($3_1, $1_1, 164);
                 $4_1 = $78($3_1, 1);
                 $3_1 = $5_1 + 836 | 0;
                 $144($3_1, $1_1, 164);
                 $8_1 = $78($3_1, 2);
                 $3_1 = $5_1 + 1e3 | 0;
                 $144($3_1, $1_1, 164);
                 block33 : {
                  block32 : {
                   $18_1 = HEAP32[$78($3_1, 3) + 160 >> 2];
                   $3_1 = $7_1 >>> 0 > $18_1 >>> 0 ? $7_1 : $18_1;
                   if ($3_1 >>> 0 <= 40) {
                    $22_1 = $5_1 + 504 | 0;
                    $23_1 = $5_1 + 1160 | 0;
                    $24_1 = $5_1 + 172 | 0;
                    $25_1 = $5_1 + 668 | 0;
                    $26_1 = $5_1 + 832 | 0;
                    $27_1 = $5_1 + 996 | 0;
                    $19_1 = HEAP32[$4_1 + 160 >> 2];
                    $20_1 = HEAP32[$8_1 + 160 >> 2];
                    $8_1 = 0;
                    while (1) {
                     $11_1 = $8_1;
                     $1_1 = $3_1 << 2;
                     block18 : {
                      block17 : {
                       while (1) {
                        if (!$1_1) {
                         break block17
                        }
                        $4_1 = $1_1 + $27_1 | 0;
                        $1_1 = $1_1 - 4 | 0;
                        $8_1 = HEAP32[$1_1 + ($5_1 + 8 | 0) >> 2];
                        $4_1 = HEAP32[$4_1 >> 2];
                        if (($8_1 | 0) == ($4_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       $6_1 = 0;
                       if ($4_1 >>> 0 > $8_1 >>> 0) {
                        break block18
                       }
                      }
                      if ($3_1) {
                       $7_1 = 1;
                       $9_1 = $5_1 + 1e3 | 0;
                       $1_1 = $5_1 + 8 | 0;
                       $4_1 = $3_1;
                       while (1) {
                        $6_1 = HEAP32[$1_1 >> 2];
                        $8_1 = $6_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                        $7_1 = $8_1 + ($7_1 & 1) | 0;
                        HEAP32[$1_1 >> 2] = $7_1;
                        $7_1 = $7_1 >>> 0 < $8_1 >>> 0 | $6_1 >>> 0 > $8_1 >>> 0;
                        $1_1 = $1_1 + 4 | 0;
                        $9_1 = $9_1 + 4 | 0;
                        $4_1 = $4_1 - 1 | 0;
                        if ($4_1) {
                         continue
                        }
                        break;
                       };
                       if (!$7_1) {
                        break block19
                       }
                      }
                      HEAP32[$5_1 + 168 >> 2] = $3_1;
                      $7_1 = $3_1;
                      $6_1 = 8;
                     }
                     $3_1 = $7_1 >>> 0 > $20_1 >>> 0 ? $7_1 : $20_1;
                     if ($3_1 >>> 0 >= 41) {
                      break block20
                     }
                     $1_1 = $3_1 << 2;
                     block22 : {
                      block21 : {
                       while (1) {
                        if (!$1_1) {
                         break block21
                        }
                        $4_1 = $1_1 + $26_1 | 0;
                        $1_1 = $1_1 - 4 | 0;
                        $8_1 = HEAP32[$1_1 + ($5_1 + 8 | 0) >> 2];
                        $4_1 = HEAP32[$4_1 >> 2];
                        if (($8_1 | 0) == ($4_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       if ($4_1 >>> 0 <= $8_1 >>> 0) {
                        break block21
                       }
                       $3_1 = $7_1;
                       break block22;
                      }
                      if ($3_1) {
                       $7_1 = 1;
                       $9_1 = $5_1 + 836 | 0;
                       $1_1 = $5_1 + 8 | 0;
                       $4_1 = $3_1;
                       while (1) {
                        $10_1 = $7_1 & 1;
                        $7_1 = HEAP32[$1_1 >> 2];
                        $8_1 = $7_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                        $12_1 = $10_1 + $8_1 | 0;
                        HEAP32[$1_1 >> 2] = $12_1;
                        $7_1 = $8_1 >>> 0 > $12_1 >>> 0 | $7_1 >>> 0 > $8_1 >>> 0;
                        $1_1 = $1_1 + 4 | 0;
                        $9_1 = $9_1 + 4 | 0;
                        $4_1 = $4_1 - 1 | 0;
                        if ($4_1) {
                         continue
                        }
                        break;
                       };
                       if (!$7_1) {
                        break block19
                       }
                      }
                      HEAP32[$5_1 + 168 >> 2] = $3_1;
                      $6_1 = $6_1 | 4;
                     }
                     $8_1 = $3_1 >>> 0 > $19_1 >>> 0 ? $3_1 : $19_1;
                     if ($8_1 >>> 0 >= 41) {
                      break block8
                     }
                     $1_1 = $8_1 << 2;
                     block24 : {
                      block23 : {
                       while (1) {
                        if (!$1_1) {
                         break block23
                        }
                        $4_1 = $1_1 + $25_1 | 0;
                        $1_1 = $1_1 - 4 | 0;
                        $7_1 = HEAP32[$1_1 + ($5_1 + 8 | 0) >> 2];
                        $4_1 = HEAP32[$4_1 >> 2];
                        if (($7_1 | 0) == ($4_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       if ($4_1 >>> 0 <= $7_1 >>> 0) {
                        break block23
                       }
                       $8_1 = $3_1;
                       break block24;
                      }
                      if ($8_1) {
                       $7_1 = 1;
                       $9_1 = $5_1 + 672 | 0;
                       $1_1 = $5_1 + 8 | 0;
                       $4_1 = $8_1;
                       while (1) {
                        $10_1 = $7_1 & 1;
                        $7_1 = HEAP32[$1_1 >> 2];
                        $3_1 = $7_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                        $12_1 = $10_1 + $3_1 | 0;
                        HEAP32[$1_1 >> 2] = $12_1;
                        $7_1 = $3_1 >>> 0 < $7_1 >>> 0 | $3_1 >>> 0 > $12_1 >>> 0;
                        $1_1 = $1_1 + 4 | 0;
                        $9_1 = $9_1 + 4 | 0;
                        $4_1 = $4_1 - 1 | 0;
                        if ($4_1) {
                         continue
                        }
                        break;
                       };
                       if (!$7_1) {
                        break block19
                       }
                      }
                      HEAP32[$5_1 + 168 >> 2] = $8_1;
                      $6_1 = $6_1 + 2 | 0;
                     }
                     $3_1 = $8_1 >>> 0 > $15_1 >>> 0 ? $8_1 : $15_1;
                     if ($3_1 >>> 0 >= 41) {
                      break block20
                     }
                     $1_1 = $3_1 << 2;
                     block26 : {
                      block25 : {
                       while (1) {
                        if (!$1_1) {
                         break block25
                        }
                        $1_1 = $1_1 - 4 | 0;
                        $4_1 = HEAP32[$1_1 + ($5_1 + 8 | 0) >> 2];
                        $7_1 = HEAP32[($5_1 + 508 | 0) + $1_1 >> 2];
                        if (($4_1 | 0) == ($7_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       if ($4_1 >>> 0 >= $7_1 >>> 0) {
                        break block25
                       }
                       $3_1 = $8_1;
                       break block26;
                      }
                      if ($3_1) {
                       $7_1 = 1;
                       $9_1 = $5_1 + 508 | 0;
                       $1_1 = $5_1 + 8 | 0;
                       $4_1 = $3_1;
                       while (1) {
                        $10_1 = $7_1 & 1;
                        $7_1 = HEAP32[$1_1 >> 2];
                        $8_1 = $7_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                        $12_1 = $10_1 + $8_1 | 0;
                        HEAP32[$1_1 >> 2] = $12_1;
                        $7_1 = $8_1 >>> 0 > $12_1 >>> 0 | $7_1 >>> 0 > $8_1 >>> 0;
                        $1_1 = $1_1 + 4 | 0;
                        $9_1 = $9_1 + 4 | 0;
                        $4_1 = $4_1 - 1 | 0;
                        if ($4_1) {
                         continue
                        }
                        break;
                       };
                       if (!$7_1) {
                        break block19
                       }
                      }
                      HEAP32[$5_1 + 168 >> 2] = $3_1;
                      $6_1 = $6_1 + 1 | 0;
                     }
                     if (($11_1 | 0) == 17) {
                      break block27
                     }
                     HEAP8[$2_1 + $11_1 | 0] = $6_1 + 48;
                     $12_1 = HEAP32[$5_1 + 336 >> 2];
                     $1_1 = $3_1 >>> 0 > $12_1 >>> 0 ? $3_1 : $12_1;
                     if ($1_1 >>> 0 >= 41) {
                      break block10
                     }
                     $8_1 = $11_1 + 1 | 0;
                     $1_1 = $1_1 << 2;
                     block28 : {
                      while (1) {
                       $14_1 = 0;
                       if (!$1_1) {
                        break block28
                       }
                       $6_1 = $1_1 + $24_1 | 0;
                       $1_1 = $1_1 - 4 | 0;
                       $4_1 = HEAP32[$1_1 + ($5_1 + 8 | 0) >> 2];
                       $6_1 = HEAP32[$6_1 >> 2];
                       if (($4_1 | 0) == ($6_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      $14_1 = ($6_1 >>> 0 < $4_1 >>> 0) - ($6_1 >>> 0 > $4_1 >>> 0) | 0;
                     }
                     $144($5_1 + 1164 | 0, $5_1 + 8 | 0, 164);
                     block30 : {
                      block29 : {
                       $1_1 = HEAP32[$5_1 + 1324 >> 2];
                       $6_1 = $1_1 >>> 0 > $13_1 >>> 0 ? $1_1 : $13_1;
                       if ($6_1 >>> 0 <= 40) {
                        if ($6_1) {
                         break block29
                        }
                        $6_1 = 0;
                        break block30;
                       }
                       $33(0, $6_1, 40, 1054284);
                       wasm2js_trap();
                      }
                      $7_1 = 0;
                      $9_1 = $5_1 + 344 | 0;
                      $1_1 = $5_1 + 1164 | 0;
                      $4_1 = $6_1;
                      while (1) {
                       $21_1 = HEAP32[$9_1 >> 2];
                       $10_1 = $21_1 + HEAP32[$1_1 >> 2] | 0;
                       $7_1 = $10_1 + ($7_1 & 1) | 0;
                       HEAP32[$1_1 >> 2] = $7_1;
                       $7_1 = $7_1 >>> 0 < $10_1 >>> 0 | $10_1 >>> 0 < $21_1 >>> 0;
                       $1_1 = $1_1 + 4 | 0;
                       $9_1 = $9_1 + 4 | 0;
                       $4_1 = $4_1 - 1 | 0;
                       if ($4_1) {
                        continue
                       }
                       break;
                      };
                      if (!$7_1) {
                       break block30
                      }
                      if (($6_1 | 0) == 40) {
                       break block9
                      }
                      HEAP32[($5_1 + 1164 | 0) + ($6_1 << 2) >> 2] = 1;
                      $6_1 = $6_1 + 1 | 0;
                     }
                     HEAP32[$5_1 + 1324 >> 2] = $6_1;
                     $1_1 = $6_1 >>> 0 < $15_1 >>> 0 ? $15_1 : $6_1;
                     if ($1_1 >>> 0 >= 41) {
                      break block10
                     }
                     $1_1 = $1_1 << 2;
                     block31 : {
                      while (1) {
                       $4_1 = 0;
                       if (!$1_1) {
                        break block31
                       }
                       $6_1 = $1_1 + $23_1 | 0;
                       $4_1 = $1_1 + $22_1 | 0;
                       $1_1 = $1_1 - 4 | 0;
                       $4_1 = HEAP32[$4_1 >> 2];
                       $6_1 = HEAP32[$6_1 >> 2];
                       if (($4_1 | 0) == ($6_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      $4_1 = ($6_1 >>> 0 < $4_1 >>> 0) - ($6_1 >>> 0 > $4_1 >>> 0) | 0;
                     }
                     if (($14_1 | 0) < ($17_1 | 0)) {
                      break block32
                     }
                     if (($4_1 | 0) < ($17_1 | 0)) {
                      break block33
                     }
                     $4_1 = 0;
                     $7_1 = 0;
                     block34 : {
                      if (!$3_1) {
                       break block34
                      }
                      $1_1 = $5_1 + 8 | 0;
                      $9_1 = $3_1 << 2;
                      $11_1 = $1_1 + $9_1 | 0;
                      $10_1 = 0;
                      while (1) {
                       $7_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $6_1 = i64toi32_i32$HIGH_BITS;
                       $7_1 = $7_1 + $10_1 | 0;
                       $6_1 = $7_1 >>> 0 < $10_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                       HEAP32[$1_1 >> 2] = $7_1;
                       $1_1 = $1_1 + 4 | 0;
                       $10_1 = $6_1;
                       $9_1 = $9_1 - 4 | 0;
                       if ($9_1) {
                        continue
                       }
                       break;
                      };
                      $7_1 = $3_1;
                      if (!$10_1) {
                       break block34
                      }
                      if (($3_1 | 0) == 40) {
                       break block9
                      }
                      HEAP32[$11_1 >> 2] = $10_1;
                      $7_1 = $3_1 + 1 | 0;
                     }
                     HEAP32[$5_1 + 168 >> 2] = $7_1;
                     block35 : {
                      if (!$12_1) {
                       break block35
                      }
                      $1_1 = $5_1 + 176 | 0;
                      $9_1 = $12_1 << 2;
                      $4_1 = $1_1 + $9_1 | 0;
                      $10_1 = 0;
                      while (1) {
                       $11_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $3_1 = i64toi32_i32$HIGH_BITS;
                       $6_1 = $10_1 + $11_1 | 0;
                       $3_1 = $6_1 >>> 0 < $10_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                       HEAP32[$1_1 >> 2] = $6_1;
                       $1_1 = $1_1 + 4 | 0;
                       $10_1 = $3_1;
                       $9_1 = $9_1 - 4 | 0;
                       if ($9_1) {
                        continue
                       }
                       break;
                      };
                      if (!$3_1) {
                       $4_1 = $12_1;
                       break block35;
                      }
                      if (($12_1 | 0) == 40) {
                       break block9
                      }
                      HEAP32[$4_1 >> 2] = $10_1;
                      $4_1 = $12_1 + 1 | 0;
                     }
                     HEAP32[$5_1 + 336 >> 2] = $4_1;
                     block36 : {
                      if (!$13_1) {
                       $13_1 = 0;
                       break block36;
                      }
                      $1_1 = $5_1 + 344 | 0;
                      $9_1 = $13_1 << 2;
                      $4_1 = $1_1 + $9_1 | 0;
                      $10_1 = 0;
                      while (1) {
                       $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $6_1 = i64toi32_i32$HIGH_BITS;
                       $3_1 = $3_1 + $10_1 | 0;
                       $6_1 = $3_1 >>> 0 < $10_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                       HEAP32[$1_1 >> 2] = $3_1;
                       $1_1 = $1_1 + 4 | 0;
                       $10_1 = $6_1;
                       $9_1 = $9_1 - 4 | 0;
                       if ($9_1) {
                        continue
                       }
                       break;
                      };
                      if (!$10_1) {
                       break block36
                      }
                      if (($13_1 | 0) == 40) {
                       break block9
                      }
                      HEAP32[$4_1 >> 2] = $10_1;
                      $13_1 = $13_1 + 1 | 0;
                     }
                     HEAP32[$5_1 + 504 >> 2] = $13_1;
                     $3_1 = $7_1 >>> 0 > $18_1 >>> 0 ? $7_1 : $18_1;
                     if ($3_1 >>> 0 < 41) {
                      continue
                     }
                     break;
                    };
                   }
                   break block20;
                  }
                  if (($4_1 | 0) >= ($17_1 | 0)) {
                   break block37
                  }
                  $78($5_1 + 8 | 0, 1);
                  $1_1 = HEAP32[$5_1 + 168 >> 2];
                  $1_1 = $1_1 >>> 0 > $15_1 >>> 0 ? $1_1 : $15_1;
                  if ($1_1 >>> 0 >= 41) {
                   break block10
                  }
                  $1_1 = $1_1 << 2;
                  $3_1 = $5_1 + 4 | 0;
                  $4_1 = $5_1 + 504 | 0;
                  while (1) {
                   if (!$1_1) {
                    break block33
                   }
                   $6_1 = $1_1 + $4_1 | 0;
                   $7_1 = $1_1 + $3_1 | 0;
                   $1_1 = $1_1 - 4 | 0;
                   $7_1 = HEAP32[$7_1 >> 2];
                   $6_1 = HEAP32[$6_1 >> 2];
                   if (($7_1 | 0) == ($6_1 | 0)) {
                    continue
                   }
                   break;
                  };
                  if ($6_1 >>> 0 > $7_1 >>> 0) {
                   break block37
                  }
                 }
                 $6_1 = $2_1 + $8_1 | 0;
                 $1_1 = $8_1;
                 block38 : {
                  while (1) {
                   $3_1 = $1_1;
                   if (!$1_1) {
                    break block38
                   }
                   $1_1 = $1_1 - 1 | 0;
                   $4_1 = $2_1 + $1_1 | 0;
                   if (HEAPU8[$4_1 | 0] == 57) {
                    continue
                   }
                   break;
                  };
                  HEAP8[$4_1 | 0] = HEAPU8[$4_1 | 0] + 1;
                  $1_1 = $8_1 - $3_1 | 0;
                  if (!$1_1) {
                   break block37
                  }
                  $145($2_1 + $3_1 | 0, 48, $1_1);
                  break block37;
                 }
                 HEAP8[$2_1 | 0] = 49;
                 if ($11_1) {
                  $145($2_1 + 1 | 0, 48, $11_1)
                 }
                 if ($11_1 >>> 0 > 15) {
                  break block39
                 }
                 HEAP8[$6_1 | 0] = 48;
                 $16_1 = $16_1 + 1 | 0;
                 $8_1 = $11_1 + 2 | 0;
                 break block40;
                }
                $60(1056752, 28, 1057272);
                wasm2js_trap();
               }
               $60(1056860, 29, 1057288);
               wasm2js_trap();
              }
              $60(1056908, 28, 1057304);
              wasm2js_trap();
             }
             $60(1057120, 54, 1057384);
             wasm2js_trap();
            }
            $60(1057048, 55, 1057368);
            wasm2js_trap();
           }
           $33(0, $4_1, 40, 1054284);
           wasm2js_trap();
          }
          $9(17, 17, 1057320);
          wasm2js_trap();
         }
         $9($8_1, 17, 1057336);
         wasm2js_trap();
        }
        if ($11_1 >>> 0 <= 16) {
         break block40
        }
        $33(0, $8_1, 17, 1057352);
        wasm2js_trap();
       }
       HEAP16[$0_1 + 8 >> 1] = $16_1;
       HEAP32[$0_1 + 4 >> 2] = $8_1;
       HEAP32[$0_1 >> 2] = $2_1;
       global$0 = $5_1 + 1328 | 0;
       return;
      }
      $33(0, $8_1, 40, 1054284);
      wasm2js_trap();
     }
     $33(0, $3_1, 40, 1054284);
     wasm2js_trap();
    }
    $9(40, 40, 1054284);
    wasm2js_trap();
   }
   $33(0, $1_1, 40, 1054284);
   wasm2js_trap();
  }
  $60(1054255, 26, 1054284);
  wasm2js_trap();
 }
 
 function $108($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  $4_1 = HEAPU16[$0_1 + 12 >> 1];
  block : {
   if (!$4_1) {
    $3_1 = $109(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $1_1);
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
      $3_1 = $109(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $6_1);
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
     if ($109($2_1, $7_1, $6_1)) {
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
 
 function $109($0_1, $1_1, $2_1) {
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
    $3_1 = 1;
    break block1;
   }
   $3_1 = HEAP32[$2_1 + 12 >> 2];
   if ($3_1) {
    $4_1 = HEAP32[$2_1 + 8 >> 2];
    $8_1 = $4_1 + Math_imul($3_1, 12) | 0;
    while (1) {
     block6 : {
      block2 : {
       switch (HEAPU16[$4_1 >> 1] - 1 | 0) {
       default:
        $2_1 = HEAP32[$4_1 + 4 >> 2];
        block5 : {
         if ($2_1 >>> 0 >= 65) {
          $5_1 = HEAP32[$1_1 + 12 >> 2];
          while (1) {
           $3_1 = 1;
           if (FUNCTION_TABLE[$5_1 | 0]($0_1, 1054356, 64) | 0) {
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
         $5_1 = HEAP32[$1_1 + 12 >> 2];
        }
        if (!(FUNCTION_TABLE[$5_1 | 0]($0_1, 1054356, $2_1) | 0)) {
         break block6
        }
        $3_1 = 1;
        break block1;
       case 1:
        if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, HEAP32[$4_1 + 4 >> 2], HEAP32[$4_1 + 8 >> 2]) | 0)) {
         break block6
        }
        $3_1 = 1;
        break block1;
       case 0:
        break block2;
       };
      }
      $2_1 = HEAPU16[$4_1 + 2 >> 1];
      HEAP8[$6_1 + 12 | 0] = 0;
      HEAP32[$6_1 + 8 >> 2] = 0;
      if ($2_1) {
       $3_1 = (($2_1 + 393206 & $2_1 + 524188 ^ $2_1 + 916504 & $2_1 + 514288) >>> 17 | 0) + 1 | 0
      } else {
       $3_1 = 1
      }
      $5_1 = $3_1;
      while (1) {
       $5_1 = $5_1 - 1 | 0;
       $7_1 = $6_1 + 8 | 0;
       $9_1 = $2_1;
       $2_1 = (($2_1 & 65535) >>> 0) / 10 | 0;
       HEAP8[$5_1 + $7_1 | 0] = $9_1 - Math_imul($2_1, 10) | 48;
       if ($5_1) {
        continue
       }
       break;
      };
      if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $7_1, $3_1) | 0)) {
       break block6
      }
      $3_1 = 1;
      break block1;
     }
     $4_1 = $4_1 + 12 | 0;
     if (($8_1 | 0) != ($4_1 | 0)) {
      continue
     }
     break;
    };
   }
   $3_1 = 0;
  }
  global$0 = $6_1 + 16 | 0;
  return $3_1;
 }
 
 function $110($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $5_1 = HEAP32[$0_1 + 8 >> 2];
  if (HEAP32[$0_1 >> 2] - $5_1 >>> 0 < $1_1 >>> 0) {
   $20($0_1, $5_1, $1_1, 12);
   $5_1 = HEAP32[$0_1 + 8 >> 2];
  }
  $3_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($5_1, 12) | 0;
  block5 : {
   block4 : {
    block : {
     block3 : {
      if ($1_1 >>> 0 >= 2) {
       $6_1 = HEAP32[$2_1 + 8 >> 2];
       $7_1 = $6_1 << 2;
       $11_1 = $6_1 >>> 0 > 1073741823 | $7_1 >>> 0 > 2147483644;
       $8_1 = $1_1 - 1 | 0;
       $5_1 = $8_1 + $5_1 | 0;
       $12_1 = HEAP32[$2_1 + 4 >> 2];
       while (1) {
        $1_1 = 0;
        if ($11_1) {
         break block
        }
        block1 : {
         if (!$7_1) {
          $10_1 = 0;
          $9_1 = 4;
          break block1;
         }
         $1_1 = 4;
         $10_1 = $6_1;
         $9_1 = $55($7_1);
         if (!$9_1) {
          break block
         }
        }
        block2 : {
         if (!$6_1) {
          break block2
         }
         if (!$7_1) {
          break block2
         }
         $144($9_1, $12_1, $7_1);
        }
        HEAP32[$3_1 >> 2] = $10_1;
        HEAP32[$3_1 + 8 >> 2] = $6_1;
        HEAP32[$3_1 + 4 >> 2] = $9_1;
        $3_1 = $3_1 + 12 | 0;
        $8_1 = $8_1 - 1 | 0;
        if ($8_1) {
         continue
        }
        break;
       };
       break block3;
      }
      if (!$1_1) {
       break block4
      }
     }
     HEAP32[$3_1 + 8 >> 2] = HEAP32[$2_1 + 8 >> 2];
     $1_1 = HEAP32[$2_1 + 4 >> 2];
     HEAP32[$3_1 >> 2] = HEAP32[$2_1 >> 2];
     HEAP32[$3_1 + 4 >> 2] = $1_1;
     HEAP32[$0_1 + 8 >> 2] = $5_1 + 1;
     break block5;
    }
    $5($1_1);
    wasm2js_trap();
   }
   $0_1 = HEAP32[$2_1 >> 2];
   block6 : {
    if (!$0_1) {
     $3_1 = $4_1 + 12 | 0;
     $0_1 = 0;
     break block6;
    }
    $1_1 = HEAP32[$2_1 + 4 >> 2];
    HEAP32[$4_1 + 12 >> 2] = 4;
    $3_1 = $4_1 + 8 | 0;
    $0_1 = $0_1 << 2;
   }
   HEAP32[$3_1 >> 2] = $0_1;
   if (!HEAP32[$4_1 + 12 >> 2]) {
    break block5
   }
   $0_1 = HEAP32[$4_1 + 8 >> 2];
   if (!$0_1) {
    break block5
   }
   $1($1_1, $0_1);
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $111($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 4096 | 0;
  global$0 = $5_1;
  block : {
   $3_1 = $1_1 - ($1_1 >>> 1 | 0) | 0;
   $4_1 = $1_1 >>> 0 >= 285714 ? 285714 : $1_1;
   $4_1 = $3_1 >>> 0 > $4_1 >>> 0 ? $3_1 : $4_1;
   block2 : {
    if ($4_1 >>> 0 >= 147) {
     $6_1 = Math_imul($4_1, 28);
     if ($3_1 >>> 0 > 76695844) {
      break block
     }
     block1 : {
      if (!$6_1) {
       $4_1 = 0;
       $3_1 = 4;
       break block1;
      }
      $7_1 = 4;
      $3_1 = $55($6_1);
      if (!$3_1) {
       break block
      }
     }
     $112($0_1, $1_1, $3_1, $4_1, $1_1 >>> 0 < 65, $2_1);
     $1($3_1, Math_imul($4_1, 28));
     break block2;
    }
    $112($0_1, $1_1, $5_1, 146, $1_1 >>> 0 < 65, $2_1);
   }
   global$0 = $5_1 + 4096 | 0;
   return;
  }
  $5($7_1);
  wasm2js_trap();
 }
 
 function $112($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = Math_fround(0), $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = Math_fround(0), $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0;
  $20_1 = global$0 - 336 | 0;
  global$0 = $20_1;
  $12_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E(0, 1073741824, $1_1);
  $9_1 = i64toi32_i32$HIGH_BITS;
  $7_1 = (__wasm_i64_mul($12_1, $9_1, $1_1, 0) | 0) != 0 | (i64toi32_i32$HIGH_BITS | 0) != 1073741824;
  block : {
   if ($1_1 >>> 0 >= 4097) {
    $22_1 = $103($1_1);
    break block;
   }
   $6_1 = $1_1 - ($1_1 >>> 1 | 0) | 0;
   $22_1 = $6_1 >>> 0 >= 64 ? 64 : $6_1;
  }
  $23_1 = $7_1 + $12_1 | 0;
  $26_1 = $23_1 >>> 0 < $12_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
  $27_1 = $0_1 - 28 | 0;
  $28_1 = $0_1 + 72 | 0;
  $9_1 = 1;
  while (1) {
   $24_1 = 0;
   $12_1 = 1;
   $29_1 = $1_1 >>> 0 > $16_1 >>> 0;
   if ($29_1) {
    $11_1 = Math_imul($16_1, 28);
    $12_1 = $11_1 + $0_1 | 0;
    $21_1 = $16_1 << 1;
    block6 : {
     block1 : {
      $7_1 = $1_1 - $16_1 | 0;
      if ($7_1 >>> 0 < $22_1 >>> 0) {
       break block1
      }
      block2 : {
       if ($7_1 >>> 0 < 2) {
        $6_1 = $7_1;
        break block2;
       }
       $8_1 = HEAP32[HEAP32[HEAP32[$5_1 >> 2] >> 2] >> 2];
       if ($8_1 >>> 0 < 3) {
        $17_1 = $8_1 << 2;
        $6_1 = $17_1 + $12_1 | 0;
        $15_1 = HEAPF32[$6_1 + 32 >> 2];
        $19_1 = HEAPF32[$6_1 + 44 >> 2];
        $14_1 = Math_fround(Math_fround($15_1 + $19_1) * Math_fround(.5)) < Math_fround(Math_fround(HEAPF32[$6_1 + 4 >> 2] + HEAPF32[$6_1 + 16 >> 2]) * Math_fround(.5));
        block5 : {
         block3 : {
          block4 : {
           if (!$14_1) {
            $6_1 = 2;
            if (($7_1 | 0) == 2) {
             break block2
            }
            $8_1 = ($11_1 + $17_1 | 0) + $28_1 | 0;
            while (1) {
             $25_1 = Math_fround($15_1 + $19_1);
             $15_1 = HEAPF32[$8_1 - 12 >> 2];
             $19_1 = HEAPF32[$8_1 >> 2];
             if (Math_fround(Math_fround($15_1 + $19_1) * Math_fround(.5)) < Math_fround($25_1 * Math_fround(.5))) {
              break block3
             }
             $8_1 = $8_1 + 28 | 0;
             $6_1 = $6_1 + 1 | 0;
             if (($7_1 | 0) != ($6_1 | 0)) {
              continue
             }
             break;
            };
            break block4;
           }
           $6_1 = 2;
           $13_1 = 1;
           if (($7_1 | 0) == 2) {
            break block5
           }
           $8_1 = ($11_1 + ($8_1 << 2) | 0) + $28_1 | 0;
           while (1) {
            $25_1 = Math_fround($15_1 + $19_1);
            $15_1 = HEAPF32[$8_1 - 12 >> 2];
            $19_1 = HEAPF32[$8_1 >> 2];
            if (!(Math_fround(Math_fround($15_1 + $19_1) * Math_fround(.5)) < Math_fround($25_1 * Math_fround(.5)))) {
             break block3
            }
            $8_1 = $8_1 + 28 | 0;
            $6_1 = $6_1 + 1 | 0;
            if (($7_1 | 0) != ($6_1 | 0)) {
             continue
            }
            break;
           };
          }
          $6_1 = $7_1;
         }
         if ($6_1 >>> 0 < $22_1 >>> 0) {
          break block1
         }
         if (!$14_1) {
          break block2
         }
         $13_1 = $6_1 >>> 1 | 0;
         if (!$13_1) {
          break block2
         }
        }
        $8_1 = ($11_1 + Math_imul($6_1, 28) | 0) + $27_1 | 0;
        $11_1 = 0;
        while (1) {
         $7_1 = 0;
         while (1) {
          $14_1 = $7_1 + $12_1 | 0;
          $17_1 = HEAP32[$14_1 >> 2];
          $18_1 = $14_1;
          $14_1 = $7_1 + $8_1 | 0;
          HEAP32[$18_1 >> 2] = HEAP32[$14_1 >> 2];
          HEAP32[$14_1 >> 2] = $17_1;
          $7_1 = $7_1 + 4 | 0;
          if (($7_1 | 0) != 28) {
           continue
          }
          break;
         };
         $12_1 = $12_1 + 28 | 0;
         $8_1 = $8_1 - 28 | 0;
         $11_1 = $11_1 + 1 | 0;
         if (($13_1 | 0) != ($11_1 | 0)) {
          continue
         }
         break;
        };
        break block2;
       }
       $9($8_1, 3, 1057892);
       wasm2js_trap();
      }
      $6_1 = $6_1 << 1 | 1;
      break block6;
     }
     $6_1 = ($7_1 >>> 0 > $22_1 >>> 0 ? $22_1 : $7_1) << 1;
     if (!$4_1) {
      break block6
     }
     $6_1 = $7_1 >>> 0 >= 32 ? 32 : $7_1;
     $113($12_1, $6_1, $2_1, $3_1, 0, 0, $5_1);
     $6_1 = $6_1 << 1 | 1;
    }
    $12_1 = $6_1;
    $17_1 = __wasm_i64_mul($23_1, $26_1, $21_1 + ($12_1 >>> 1 | 0) | 0, 0);
    $14_1 = i64toi32_i32$HIGH_BITS;
    $7_1 = $16_1 + ($16_1 - ($9_1 >>> 1 | 0) | 0) | 0;
    $6_1 = $16_1 >>> 0 > $7_1 >>> 0;
    $7_1 = Math_clz32(__wasm_i64_mul($7_1, $6_1, $23_1, $26_1) ^ $17_1) + 32 | 0;
    $6_1 = Math_clz32(i64toi32_i32$HIGH_BITS ^ $14_1);
    $24_1 = ($6_1 | 0) == 32 ? $7_1 : $6_1;
   }
   block15 : {
    block7 : {
     if ($10_1 >>> 0 < 2) {
      break block7
     }
     $6_1 = Math_imul($16_1, 28);
     $14_1 = $6_1 + $27_1 | 0;
     $30_1 = $0_1 + $6_1 | 0;
     while (1) {
      $17_1 = $10_1 - 1 | 0;
      if (HEAPU8[$17_1 + ($20_1 + 270 | 0) | 0] < $24_1 >>> 0) {
       break block7
      }
      block10 : {
       block9 : {
        block8 : {
         $6_1 = HEAP32[($20_1 + 4 | 0) + ($17_1 << 2) >> 2];
         $11_1 = $6_1 >>> 1 | 0;
         $8_1 = $9_1 >>> 1 | 0;
         $21_1 = $11_1 + $8_1 | 0;
         if (!($21_1 >>> 0 <= $3_1 >>> 0 & !(($6_1 | $9_1) & 1))) {
          $7_1 = Math_imul($16_1 - $21_1 | 0, 28) + $0_1 | 0;
          if (!($6_1 & 1)) {
           break block8
          }
          break block9;
         }
         $9_1 = $21_1 << 1;
         break block10;
        }
        $113($7_1, $11_1, $2_1, $3_1, Math_clz32($11_1 | 1) << 1 ^ 62, 0, $5_1);
       }
       if (!($9_1 & 1)) {
        $113(Math_imul($11_1, 28) + $7_1 | 0, $8_1, $2_1, $3_1, Math_clz32($8_1 | 1) << 1 ^ 62, 0, $5_1)
       }
       block11 : {
        if (!$11_1) {
         break block11
        }
        if (!$8_1) {
         break block11
        }
        $10_1 = $8_1 >>> 0 > $11_1 >>> 0 ? $11_1 : $8_1;
        if ($10_1 >>> 0 > $3_1 >>> 0) {
         break block11
        }
        $6_1 = HEAP32[$5_1 >> 2];
        $9_1 = $8_1 >>> 0 < $11_1 >>> 0;
        $8_1 = Math_imul($11_1, 28) + $7_1 | 0;
        $10_1 = Math_imul($10_1, 28);
        if ($10_1) {
         $144($2_1, $9_1 ? $8_1 : $7_1, $10_1)
        }
        $10_1 = $2_1 + $10_1 | 0;
        $18_1 = HEAP32[HEAP32[$6_1 >> 2] >> 2];
        block13 : {
         block14 : {
          block12 : {
           if (!$9_1) {
            $6_1 = $2_1;
            while (1) {
             if ($18_1 >>> 0 >= 3) {
              break block12
             }
             $11_1 = $18_1 << 2;
             $9_1 = $11_1 + $8_1 | 0;
             $15_1 = Math_fround(Math_fround(HEAPF32[$9_1 + 4 >> 2] + HEAPF32[$9_1 + 16 >> 2]) * Math_fround(.5));
             $9_1 = $6_1 + $11_1 | 0;
             $11_1 = $15_1 < Math_fround(Math_fround(HEAPF32[$9_1 + 4 >> 2] + HEAPF32[$9_1 + 16 >> 2]) * Math_fround(.5));
             $13_1 = $11_1 ? $8_1 : $6_1;
             $9_1 = HEAP32[$13_1 + 4 >> 2];
             HEAP32[$7_1 >> 2] = HEAP32[$13_1 >> 2];
             HEAP32[$7_1 + 4 >> 2] = $9_1;
             $9_1 = HEAP32[$13_1 + 12 >> 2];
             HEAP32[$7_1 + 8 >> 2] = HEAP32[$13_1 + 8 >> 2];
             HEAP32[$7_1 + 12 >> 2] = $9_1;
             $9_1 = HEAP32[$13_1 + 20 >> 2];
             HEAP32[$7_1 + 16 >> 2] = HEAP32[$13_1 + 16 >> 2];
             HEAP32[$7_1 + 20 >> 2] = $9_1;
             HEAP32[$7_1 + 24 >> 2] = HEAP32[$13_1 + 24 >> 2];
             $7_1 = $7_1 + 28 | 0;
             $6_1 = Math_imul(!$11_1, 28) + $6_1 | 0;
             if (($10_1 | 0) == ($6_1 | 0)) {
              break block13
             }
             $8_1 = Math_imul($11_1, 28) + $8_1 | 0;
             if (($30_1 | 0) != ($8_1 | 0)) {
              continue
             }
             break;
            };
            break block13;
           }
           $6_1 = $14_1;
           while (1) {
            if ($18_1 >>> 0 < 3) {
             $13_1 = $8_1 - 28 | 0;
             $11_1 = $10_1 - 28 | 0;
             $9_1 = $18_1 << 2;
             $10_1 = $10_1 + $9_1 | 0;
             $15_1 = Math_fround(Math_fround(HEAPF32[$10_1 - 24 >> 2] + HEAPF32[$10_1 - 12 >> 2]) * Math_fround(.5));
             $10_1 = $8_1 + $9_1 | 0;
             $9_1 = $15_1 < Math_fround(Math_fround(HEAPF32[$10_1 - 24 >> 2] + HEAPF32[$10_1 - 12 >> 2]) * Math_fround(.5));
             $8_1 = $9_1 ? $13_1 : $11_1;
             $10_1 = HEAP32[$8_1 + 4 >> 2];
             HEAP32[$6_1 >> 2] = HEAP32[$8_1 >> 2];
             HEAP32[$6_1 + 4 >> 2] = $10_1;
             $10_1 = HEAP32[$8_1 + 12 >> 2];
             HEAP32[$6_1 + 8 >> 2] = HEAP32[$8_1 + 8 >> 2];
             HEAP32[$6_1 + 12 >> 2] = $10_1;
             $10_1 = HEAP32[$8_1 + 20 >> 2];
             HEAP32[$6_1 + 16 >> 2] = HEAP32[$8_1 + 16 >> 2];
             HEAP32[$6_1 + 20 >> 2] = $10_1;
             HEAP32[$6_1 + 24 >> 2] = HEAP32[$8_1 + 24 >> 2];
             $10_1 = $11_1 + Math_imul($9_1, 28) | 0;
             $8_1 = $13_1 + Math_imul(!$9_1, 28) | 0;
             if (($8_1 | 0) == ($7_1 | 0)) {
              break block14
             }
             $6_1 = $6_1 - 28 | 0;
             if (($2_1 | 0) != ($10_1 | 0)) {
              continue
             }
             break block14;
            }
            break;
           };
           $9($18_1, 3, 1057892);
           wasm2js_trap();
          }
          $9($18_1, 3, 1057892);
          wasm2js_trap();
         }
         $7_1 = $8_1;
         $6_1 = $2_1;
        }
        $10_1 = $10_1 - $6_1 | 0;
        if (!$10_1) {
         break block11
        }
        $144($7_1, $6_1, $10_1);
       }
       $9_1 = $21_1 << 1 | 1;
      }
      $7_1 = 1;
      $10_1 = $17_1;
      if ($10_1 >>> 0 > 1) {
       continue
      }
      break;
     };
     break block15;
    }
    $7_1 = $10_1;
   }
   HEAP8[($20_1 + 270 | 0) + $7_1 | 0] = $24_1;
   HEAP32[($20_1 + 4 | 0) + ($7_1 << 2) >> 2] = $9_1;
   if ($29_1) {
    $10_1 = $7_1 + 1 | 0;
    $16_1 = ($12_1 >>> 1 | 0) + $16_1 | 0;
    $9_1 = $12_1;
    continue;
   }
   break;
  };
  if (!($9_1 & 1)) {
   $113($0_1, $1_1, $2_1, $3_1, Math_clz32($1_1 | 1) << 1 ^ 62, 0, $5_1)
  }
  global$0 = $20_1 + 336 | 0;
 }
 
 function $113($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1) {
  var $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = Math_fround(0), $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = Math_fround(0), $27_1 = Math_fround(0), $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0;
  $16_1 = global$0 - 32 | 0;
  global$0 = $16_1;
  block1 : {
   block : {
    if ($1_1 >>> 0 < 33) {
     $11_1 = $1_1;
     break block;
    }
    $18_1 = $2_1 - 28 | 0;
    block9 : {
     block6 : {
      block8 : {
       block7 : {
        block4 : {
         block3 : {
          while (1) {
           $22_1 = $5_1 + 16 | 0;
           $24_1 = $5_1 + 4 | 0;
           $25_1 = $0_1 + 16 | 0;
           $23_1 = $0_1 + 4 | 0;
           while (1) {
            if (!$4_1) {
             $112($0_1, $1_1, $2_1, $3_1, 1, $6_1);
             break block1;
            }
            $12_1 = $1_1 >>> 3 | 0;
            $7_1 = Math_imul($12_1, 196) + $0_1 | 0;
            $11_1 = Math_imul($12_1, 112) + $0_1 | 0;
            block2 : {
             if ($1_1 >>> 0 >= 64) {
              $7_1 = $114($0_1, $11_1, $7_1, $12_1, $6_1);
              $8_1 = HEAP32[$6_1 >> 2];
              break block2;
             }
             $8_1 = HEAP32[$6_1 >> 2];
             $12_1 = HEAP32[HEAP32[$8_1 >> 2] >> 2];
             if ($12_1 >>> 0 >= 3) {
              break block3
             }
             $12_1 = $12_1 << 2;
             $27_1 = Math_fround(Math_fround(HEAPF32[$12_1 + $23_1 >> 2] + HEAPF32[$12_1 + $25_1 >> 2]) * Math_fround(.5));
             $9_1 = $11_1 + $12_1 | 0;
             $20_1 = Math_fround(Math_fround(HEAPF32[$9_1 + 4 >> 2] + HEAPF32[$9_1 + 16 >> 2]) * Math_fround(.5));
             $9_1 = $27_1 < $20_1;
             $13_1 = $7_1;
             $26_1 = $20_1;
             $7_1 = $7_1 + $12_1 | 0;
             $20_1 = Math_fround(Math_fround(HEAPF32[$7_1 + 4 >> 2] + HEAPF32[$7_1 + 16 >> 2]) * Math_fround(.5));
             $7_1 = $9_1 ^ $20_1 > $27_1 ? $0_1 : $9_1 ^ $26_1 < $20_1 ? $13_1 : $11_1;
            }
            $4_1 = $4_1 - 1 | 0;
            HEAP32[$16_1 + 24 >> 2] = HEAP32[$7_1 + 24 >> 2];
            $13_1 = $7_1;
            $7_1 = HEAP32[$7_1 + 20 >> 2];
            HEAP32[$16_1 + 16 >> 2] = HEAP32[$13_1 + 16 >> 2];
            HEAP32[$16_1 + 20 >> 2] = $7_1;
            $7_1 = HEAP32[$13_1 + 12 >> 2];
            HEAP32[$16_1 + 8 >> 2] = HEAP32[$13_1 + 8 >> 2];
            HEAP32[$16_1 + 12 >> 2] = $7_1;
            $7_1 = HEAP32[$13_1 + 4 >> 2];
            HEAP32[$16_1 >> 2] = HEAP32[$13_1 >> 2];
            HEAP32[$16_1 + 4 >> 2] = $7_1;
            $12_1 = ($13_1 - $0_1 >>> 0) / 28 | 0;
            block5 : {
             if ($5_1) {
              $7_1 = HEAP32[HEAP32[$8_1 >> 2] >> 2];
              if ($7_1 >>> 0 >= 3) {
               break block4
              }
              $7_1 = $7_1 << 2;
              $11_1 = $7_1 + $13_1 | 0;
              if (!(Math_fround(Math_fround(HEAPF32[$7_1 + $24_1 >> 2] + HEAPF32[$7_1 + $22_1 >> 2]) * Math_fround(.5)) < Math_fround(Math_fround(HEAPF32[$11_1 + 4 >> 2] + HEAPF32[$11_1 + 16 >> 2]) * Math_fround(.5)))) {
               break block5
              }
             }
             if ($1_1 >>> 0 > $3_1 >>> 0) {
              break block6
             }
             $19_1 = $13_1 + 16 | 0;
             $31_1 = $13_1 + 4 | 0;
             $28_1 = Math_imul($1_1, 28);
             $10_1 = $28_1 + $2_1 | 0;
             $11_1 = 0;
             $7_1 = $0_1;
             $9_1 = $12_1;
             while (1) {
              $29_1 = Math_imul($9_1, 28) + $0_1 | 0;
              if ($29_1 >>> 0 > $7_1 >>> 0) {
               $15_1 = HEAP32[HEAP32[$8_1 >> 2] >> 2];
               $17_1 = $15_1 << 2;
               $32_1 = $17_1 + $19_1 | 0;
               $33_1 = $17_1 + $31_1 | 0;
               while (1) {
                if ($15_1 >>> 0 >= 3) {
                 break block7
                }
                $10_1 = $10_1 - 28 | 0;
                $14_1 = $7_1 + $17_1 | 0;
                $30_1 = Math_fround(Math_fround(HEAPF32[$14_1 + 4 >> 2] + HEAPF32[$14_1 + 16 >> 2]) * Math_fround(.5)) < Math_fround(Math_fround(HEAPF32[$33_1 >> 2] + HEAPF32[$32_1 >> 2]) * Math_fround(.5));
                $14_1 = Math_imul($11_1, 28) + ($30_1 ? $2_1 : $10_1) | 0;
                HEAP32[$14_1 + 24 >> 2] = HEAP32[$7_1 + 24 >> 2];
                $21_1 = HEAP32[$7_1 + 20 >> 2];
                HEAP32[$14_1 + 16 >> 2] = HEAP32[$7_1 + 16 >> 2];
                HEAP32[$14_1 + 20 >> 2] = $21_1;
                $21_1 = HEAP32[$7_1 + 12 >> 2];
                HEAP32[$14_1 + 8 >> 2] = HEAP32[$7_1 + 8 >> 2];
                HEAP32[$14_1 + 12 >> 2] = $21_1;
                $21_1 = HEAP32[$7_1 + 4 >> 2];
                HEAP32[$14_1 >> 2] = HEAP32[$7_1 >> 2];
                HEAP32[$14_1 + 4 >> 2] = $21_1;
                $11_1 = $11_1 + $30_1 | 0;
                $7_1 = $7_1 + 28 | 0;
                if ($29_1 >>> 0 > $7_1 >>> 0) {
                 continue
                }
                break;
               };
              }
              if (($1_1 | 0) != ($9_1 | 0)) {
               $10_1 = $10_1 - 28 | 0;
               $9_1 = $10_1 + Math_imul($11_1, 28) | 0;
               HEAP32[$9_1 + 24 >> 2] = HEAP32[$7_1 + 24 >> 2];
               $14_1 = HEAP32[$7_1 + 20 >> 2];
               HEAP32[$9_1 + 16 >> 2] = HEAP32[$7_1 + 16 >> 2];
               HEAP32[$9_1 + 20 >> 2] = $14_1;
               $14_1 = HEAP32[$7_1 + 12 >> 2];
               HEAP32[$9_1 + 8 >> 2] = HEAP32[$7_1 + 8 >> 2];
               HEAP32[$9_1 + 12 >> 2] = $14_1;
               $14_1 = HEAP32[$7_1 + 4 >> 2];
               HEAP32[$9_1 >> 2] = HEAP32[$7_1 >> 2];
               HEAP32[$9_1 + 4 >> 2] = $14_1;
               $7_1 = $7_1 + 28 | 0;
               $9_1 = $1_1;
               continue;
              }
              break;
             };
             $14_1 = Math_imul($11_1, 28);
             if ($14_1) {
              $144($0_1, $2_1, $14_1)
             }
             $9_1 = $1_1 - $11_1 | 0;
             if (($1_1 | 0) != ($11_1 | 0)) {
              $7_1 = $18_1 + $28_1 | 0;
              $8_1 = $0_1 + $14_1 | 0;
              $10_1 = $9_1;
              while (1) {
               HEAP32[$8_1 + 24 >> 2] = HEAP32[$7_1 + 24 >> 2];
               $15_1 = HEAP32[$7_1 + 20 >> 2];
               HEAP32[$8_1 + 16 >> 2] = HEAP32[$7_1 + 16 >> 2];
               HEAP32[$8_1 + 20 >> 2] = $15_1;
               $15_1 = HEAP32[$7_1 + 12 >> 2];
               HEAP32[$8_1 + 8 >> 2] = HEAP32[$7_1 + 8 >> 2];
               HEAP32[$8_1 + 12 >> 2] = $15_1;
               $15_1 = HEAP32[$7_1 + 4 >> 2];
               HEAP32[$8_1 >> 2] = HEAP32[$7_1 >> 2];
               HEAP32[$8_1 + 4 >> 2] = $15_1;
               $7_1 = $7_1 - 28 | 0;
               $8_1 = $8_1 + 28 | 0;
               $10_1 = $10_1 - 1 | 0;
               if ($10_1) {
                continue
               }
               break;
              };
             }
             if (!$11_1) {
              break block5
             }
             if ($1_1 >>> 0 < $11_1 >>> 0) {
              break block8
             }
             $113($0_1 + $14_1 | 0, $9_1, $2_1, $3_1, $4_1, $16_1, $6_1);
             $1_1 = $11_1;
             if ($1_1 >>> 0 < 33) {
              break block
             }
             continue;
            }
            break;
           };
           if ($1_1 >>> 0 > $3_1 >>> 0) {
            break block6
           }
           $8_1 = $13_1 + 16 | 0;
           $14_1 = $13_1 + 4 | 0;
           $15_1 = Math_imul($1_1, 28);
           $11_1 = $15_1 + $2_1 | 0;
           $17_1 = HEAP32[$6_1 >> 2];
           $10_1 = 0;
           $7_1 = $0_1;
           while (1) {
            $22_1 = Math_imul($12_1, 28) + $0_1 | 0;
            if ($22_1 >>> 0 > $7_1 >>> 0) {
             $9_1 = HEAP32[HEAP32[$17_1 >> 2] >> 2];
             $13_1 = $9_1 << 2;
             $24_1 = $13_1 + $8_1 | 0;
             $25_1 = $13_1 + $14_1 | 0;
             while (1) {
              if ($9_1 >>> 0 >= 3) {
               break block9
              }
              $11_1 = $11_1 - 28 | 0;
              $5_1 = $7_1 + $13_1 | 0;
              $23_1 = Math_fround(Math_fround(HEAPF32[$25_1 >> 2] + HEAPF32[$24_1 >> 2]) * Math_fround(.5)) < Math_fround(Math_fround(HEAPF32[$5_1 + 4 >> 2] + HEAPF32[$5_1 + 16 >> 2]) * Math_fround(.5));
              $5_1 = Math_imul($10_1, 28) + ($23_1 ? $11_1 : $2_1) | 0;
              HEAP32[$5_1 + 24 >> 2] = HEAP32[$7_1 + 24 >> 2];
              $19_1 = HEAP32[$7_1 + 20 >> 2];
              HEAP32[$5_1 + 16 >> 2] = HEAP32[$7_1 + 16 >> 2];
              HEAP32[$5_1 + 20 >> 2] = $19_1;
              $19_1 = HEAP32[$7_1 + 12 >> 2];
              HEAP32[$5_1 + 8 >> 2] = HEAP32[$7_1 + 8 >> 2];
              HEAP32[$5_1 + 12 >> 2] = $19_1;
              $19_1 = HEAP32[$7_1 + 4 >> 2];
              HEAP32[$5_1 >> 2] = HEAP32[$7_1 >> 2];
              HEAP32[$5_1 + 4 >> 2] = $19_1;
              $10_1 = !$23_1 + $10_1 | 0;
              $7_1 = $7_1 + 28 | 0;
              if ($22_1 >>> 0 > $7_1 >>> 0) {
               continue
              }
              break;
             };
            }
            if (($1_1 | 0) != ($12_1 | 0)) {
             $5_1 = Math_imul($10_1, 28) + $2_1 | 0;
             HEAP32[$5_1 + 24 >> 2] = HEAP32[$7_1 + 24 >> 2];
             $12_1 = HEAP32[$7_1 + 20 >> 2];
             HEAP32[$5_1 + 16 >> 2] = HEAP32[$7_1 + 16 >> 2];
             HEAP32[$5_1 + 20 >> 2] = $12_1;
             $12_1 = HEAP32[$7_1 + 12 >> 2];
             HEAP32[$5_1 + 8 >> 2] = HEAP32[$7_1 + 8 >> 2];
             HEAP32[$5_1 + 12 >> 2] = $12_1;
             $12_1 = HEAP32[$7_1 + 4 >> 2];
             HEAP32[$5_1 >> 2] = HEAP32[$7_1 >> 2];
             HEAP32[$5_1 + 4 >> 2] = $12_1;
             $7_1 = $7_1 + 28 | 0;
             $10_1 = $10_1 + 1 | 0;
             $11_1 = $11_1 - 28 | 0;
             $12_1 = $1_1;
             continue;
            }
            break;
           };
           $5_1 = Math_imul($10_1, 28);
           if ($5_1) {
            $144($0_1, $2_1, $5_1)
           }
           if (($1_1 | 0) == ($10_1 | 0)) {
            break block1
           }
           $7_1 = $15_1 + $18_1 | 0;
           $8_1 = $0_1 + $5_1 | 0;
           $11_1 = $1_1 - $10_1 | 0;
           $12_1 = $11_1;
           while (1) {
            HEAP32[$8_1 + 24 >> 2] = HEAP32[$7_1 + 24 >> 2];
            $9_1 = HEAP32[$7_1 + 20 >> 2];
            HEAP32[$8_1 + 16 >> 2] = HEAP32[$7_1 + 16 >> 2];
            HEAP32[$8_1 + 20 >> 2] = $9_1;
            $9_1 = HEAP32[$7_1 + 12 >> 2];
            HEAP32[$8_1 + 8 >> 2] = HEAP32[$7_1 + 8 >> 2];
            HEAP32[$8_1 + 12 >> 2] = $9_1;
            $9_1 = HEAP32[$7_1 + 4 >> 2];
            HEAP32[$8_1 >> 2] = HEAP32[$7_1 >> 2];
            HEAP32[$8_1 + 4 >> 2] = $9_1;
            $7_1 = $7_1 - 28 | 0;
            $8_1 = $8_1 + 28 | 0;
            $12_1 = $12_1 - 1 | 0;
            if ($12_1) {
             continue
            }
            break;
           };
           if ($1_1 >>> 0 >= $10_1 >>> 0) {
            $0_1 = $0_1 + $5_1 | 0;
            $5_1 = 0;
            $1_1 = $11_1;
            if ($1_1 >>> 0 < 33) {
             break block
            }
            continue;
           }
           break;
          };
          $33($10_1, $1_1, $1_1, 1057876);
          wasm2js_trap();
         }
         $9($12_1, 3, 1057892);
         wasm2js_trap();
        }
        $9($7_1, 3, 1057892);
        wasm2js_trap();
       }
       $9($15_1, 3, 1057892);
       wasm2js_trap();
      }
      $21(1058052, 19, 1057860);
     }
     wasm2js_trap();
    }
    $9($9_1, 3, 1057892);
    wasm2js_trap();
   }
   if ($11_1 >>> 0 < 2) {
    break block1
   }
   $4_1 = HEAP32[$6_1 >> 2];
   $6_1 = 1;
   $5_1 = $11_1 >>> 1 | 0;
   $1_1 = Math_imul($5_1, 28);
   $3_1 = $1_1 + $2_1 | 0;
   $1_1 = $0_1 + $1_1 | 0;
   block10 : {
    if ($11_1 >>> 0 >= 8) {
     $115($0_1, $2_1, HEAP32[$4_1 >> 2]);
     $115($1_1, $3_1, HEAP32[$4_1 >> 2]);
     $6_1 = 4;
     break block10;
    }
    HEAP32[$2_1 + 24 >> 2] = HEAP32[$0_1 + 24 >> 2];
    $7_1 = HEAP32[$0_1 + 20 >> 2];
    HEAP32[$2_1 + 16 >> 2] = HEAP32[$0_1 + 16 >> 2];
    HEAP32[$2_1 + 20 >> 2] = $7_1;
    $7_1 = HEAP32[$0_1 + 12 >> 2];
    HEAP32[$2_1 + 8 >> 2] = HEAP32[$0_1 + 8 >> 2];
    HEAP32[$2_1 + 12 >> 2] = $7_1;
    $7_1 = HEAP32[$0_1 + 4 >> 2];
    HEAP32[$2_1 >> 2] = HEAP32[$0_1 >> 2];
    HEAP32[$2_1 + 4 >> 2] = $7_1;
    HEAP32[$3_1 + 24 >> 2] = HEAP32[$1_1 + 24 >> 2];
    $7_1 = HEAP32[$1_1 + 20 >> 2];
    HEAP32[$3_1 + 16 >> 2] = HEAP32[$1_1 + 16 >> 2];
    HEAP32[$3_1 + 20 >> 2] = $7_1;
    $7_1 = HEAP32[$1_1 + 12 >> 2];
    HEAP32[$3_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
    HEAP32[$3_1 + 12 >> 2] = $7_1;
    $7_1 = HEAP32[$1_1 + 4 >> 2];
    HEAP32[$3_1 >> 2] = HEAP32[$1_1 >> 2];
    HEAP32[$3_1 + 4 >> 2] = $7_1;
   }
   $7_1 = 0;
   HEAP32[$16_1 + 8 >> 2] = 0;
   $12_1 = 0 - $6_1 | 0;
   $1_1 = Math_imul($6_1, 28);
   $9_1 = $1_1 + $0_1 | 0;
   $13_1 = $1_1 + $2_1 | 0;
   HEAP32[$16_1 + 12 >> 2] = $5_1;
   $14_1 = $11_1 - $5_1 | 0;
   $18_1 = $16_1 + 8 | 0;
   while (1) {
    $1_1 = $7_1;
    $7_1 = HEAP32[$18_1 + ($7_1 << 2) >> 2];
    $10_1 = $7_1 ? $14_1 : $5_1;
    if ($10_1 >>> 0 > $6_1 >>> 0) {
     $7_1 = Math_imul($7_1, 28);
     $15_1 = $7_1 + $2_1 | 0;
     $10_1 = $10_1 + $12_1 | 0;
     $8_1 = $7_1 + $9_1 | 0;
     $7_1 = $7_1 + $13_1 | 0;
     while (1) {
      HEAP32[$7_1 + 24 >> 2] = HEAP32[$8_1 + 24 >> 2];
      $17_1 = HEAP32[$8_1 + 20 >> 2];
      HEAP32[$7_1 + 16 >> 2] = HEAP32[$8_1 + 16 >> 2];
      HEAP32[$7_1 + 20 >> 2] = $17_1;
      $17_1 = HEAP32[$8_1 + 12 >> 2];
      HEAP32[$7_1 + 8 >> 2] = HEAP32[$8_1 + 8 >> 2];
      HEAP32[$7_1 + 12 >> 2] = $17_1;
      $17_1 = HEAP32[$8_1 + 4 >> 2];
      HEAP32[$7_1 >> 2] = HEAP32[$8_1 >> 2];
      HEAP32[$7_1 + 4 >> 2] = $17_1;
      $116($15_1, $7_1, $4_1);
      $8_1 = $8_1 + 28 | 0;
      $7_1 = $7_1 + 28 | 0;
      $10_1 = $10_1 - 1 | 0;
      if ($10_1) {
       continue
      }
      break;
     };
    }
    $7_1 = 1;
    if (!($1_1 & 1)) {
     continue
    }
    break;
   };
   $8_1 = $3_1 - 28 | 0;
   $1_1 = Math_imul($11_1, 28) - 28 | 0;
   $7_1 = $1_1 + $0_1 | 0;
   $10_1 = $1_1 + $2_1 | 0;
   $6_1 = HEAP32[HEAP32[$4_1 >> 2] >> 2];
   $14_1 = $6_1 >>> 0 < 3;
   $12_1 = $6_1 << 2;
   block12 : {
    block11 : {
     while (1) {
      if ($14_1) {
       $1_1 = $3_1 + $12_1 | 0;
       $26_1 = Math_fround(Math_fround(HEAPF32[$1_1 + 4 >> 2] + HEAPF32[$1_1 + 16 >> 2]) * Math_fround(.5));
       $1_1 = $2_1 + $12_1 | 0;
       $9_1 = $26_1 < Math_fround(Math_fround(HEAPF32[$1_1 + 4 >> 2] + HEAPF32[$1_1 + 16 >> 2]) * Math_fround(.5));
       $1_1 = $9_1 ? $3_1 : $2_1;
       HEAP32[$0_1 + 24 >> 2] = HEAP32[$1_1 + 24 >> 2];
       $13_1 = HEAP32[$1_1 + 20 >> 2];
       HEAP32[$0_1 + 16 >> 2] = HEAP32[$1_1 + 16 >> 2];
       HEAP32[$0_1 + 20 >> 2] = $13_1;
       $13_1 = HEAP32[$1_1 + 12 >> 2];
       HEAP32[$0_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
       HEAP32[$0_1 + 12 >> 2] = $13_1;
       $13_1 = HEAP32[$1_1 + 4 >> 2];
       HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
       HEAP32[$0_1 + 4 >> 2] = $13_1;
       $1_1 = HEAP32[HEAP32[$4_1 >> 2] >> 2];
       if ($1_1 >>> 0 >= 3) {
        break block11
       }
       $1_1 = $1_1 << 2;
       $13_1 = $1_1 + $10_1 | 0;
       $1_1 = $1_1 + $8_1 | 0;
       $13_1 = Math_fround(Math_fround(HEAPF32[$13_1 + 4 >> 2] + HEAPF32[$13_1 + 16 >> 2]) * Math_fround(.5)) < Math_fround(Math_fround(HEAPF32[$1_1 + 4 >> 2] + HEAPF32[$1_1 + 16 >> 2]) * Math_fround(.5));
       $1_1 = $13_1 ? $8_1 : $10_1;
       HEAP32[$7_1 + 24 >> 2] = HEAP32[$1_1 + 24 >> 2];
       $18_1 = HEAP32[$1_1 + 20 >> 2];
       HEAP32[$7_1 + 16 >> 2] = HEAP32[$1_1 + 16 >> 2];
       HEAP32[$7_1 + 20 >> 2] = $18_1;
       $18_1 = HEAP32[$1_1 + 12 >> 2];
       HEAP32[$7_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
       HEAP32[$7_1 + 12 >> 2] = $18_1;
       $18_1 = HEAP32[$1_1 + 4 >> 2];
       HEAP32[$7_1 >> 2] = HEAP32[$1_1 >> 2];
       HEAP32[$7_1 + 4 >> 2] = $18_1;
       $8_1 = ($13_1 ? -28 : 0) + $8_1 | 0;
       $10_1 = ($13_1 ? 0 : -28) + $10_1 | 0;
       $7_1 = $7_1 - 28 | 0;
       $0_1 = $0_1 + 28 | 0;
       $3_1 = Math_imul($9_1, 28) + $3_1 | 0;
       $2_1 = Math_imul(!$9_1, 28) + $2_1 | 0;
       $5_1 = $5_1 - 1 | 0;
       if ($5_1) {
        continue
       }
       break block12;
      }
      break;
     };
     $9($6_1, 3, 1057892);
     wasm2js_trap();
    }
    $9($1_1, 3, 1057892);
    wasm2js_trap();
   }
   $4_1 = $8_1 + 28 | 0;
   if ($11_1 & 1) {
    $5_1 = $2_1 >>> 0 < $4_1 >>> 0;
    $1_1 = $5_1 ? $2_1 : $3_1;
    HEAP32[$0_1 + 24 >> 2] = HEAP32[$1_1 + 24 >> 2];
    $6_1 = HEAP32[$1_1 + 20 >> 2];
    HEAP32[$0_1 + 16 >> 2] = HEAP32[$1_1 + 16 >> 2];
    HEAP32[$0_1 + 20 >> 2] = $6_1;
    $6_1 = HEAP32[$1_1 + 12 >> 2];
    HEAP32[$0_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
    HEAP32[$0_1 + 12 >> 2] = $6_1;
    $6_1 = HEAP32[$1_1 + 4 >> 2];
    HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
    HEAP32[$0_1 + 4 >> 2] = $6_1;
    $3_1 = Math_imul($2_1 >>> 0 >= $4_1 >>> 0, 28) + $3_1 | 0;
    $2_1 = Math_imul($5_1, 28) + $2_1 | 0;
   }
   if (($2_1 | 0) == ($4_1 | 0) & ($10_1 + 28 | 0) == ($3_1 | 0)) {
    break block1
   }
   $102();
   wasm2js_trap();
  }
  global$0 = $16_1 + 32 | 0;
 }
 
 function $114($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0);
  if ($3_1 >>> 0 >= 8) {
   $3_1 = $3_1 >>> 3 | 0;
   $7_1 = Math_imul($3_1, 112);
   $5_1 = Math_imul($3_1, 196);
   $0_1 = $114($0_1, $7_1 + $0_1 | 0, $5_1 + $0_1 | 0, $3_1, $4_1);
   $1_1 = $114($1_1, $1_1 + $7_1 | 0, $1_1 + $5_1 | 0, $3_1, $4_1);
   $2_1 = $114($2_1, $2_1 + $7_1 | 0, $2_1 + $5_1 | 0, $3_1, $4_1);
  }
  $3_1 = HEAP32[HEAP32[HEAP32[$4_1 >> 2] >> 2] >> 2];
  if ($3_1 >>> 0 >= 3) {
   $9($3_1, 3, 1057892);
   wasm2js_trap();
  }
  $3_1 = $3_1 << 2;
  $4_1 = $3_1 + $0_1 | 0;
  $8_1 = Math_fround(Math_fround(HEAPF32[$4_1 + 4 >> 2] + HEAPF32[$4_1 + 16 >> 2]) * Math_fround(.5));
  $4_1 = $1_1 + $3_1 | 0;
  $6_1 = Math_fround(Math_fround(HEAPF32[$4_1 + 4 >> 2] + HEAPF32[$4_1 + 16 >> 2]) * Math_fround(.5));
  $4_1 = $8_1 < $6_1;
  $5_1 = $0_1;
  $9_1 = $6_1;
  $0_1 = $2_1 + $3_1 | 0;
  $6_1 = Math_fround(Math_fround(HEAPF32[$0_1 + 4 >> 2] + HEAPF32[$0_1 + 16 >> 2]) * Math_fround(.5));
  return $4_1 ^ $6_1 > $8_1 ? $5_1 : $4_1 ^ $9_1 < $6_1 ? $2_1 : $1_1;
 }
 
 function $115($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0);
  $2_1 = HEAP32[$2_1 >> 2];
  if ($2_1 >>> 0 >= 3) {
   $9($2_1, 3, 1057892);
   wasm2js_trap();
  }
  $3_1 = $2_1 << 2;
  $2_1 = $3_1 + $0_1 | 0;
  $6_1 = Math_fround(Math_fround(HEAPF32[$2_1 + 32 >> 2] + HEAPF32[$2_1 + 44 >> 2]) * Math_fround(.5)) < Math_fround(Math_fround(HEAPF32[$2_1 + 4 >> 2] + HEAPF32[$2_1 + 16 >> 2]) * Math_fround(.5));
  $4_1 = Math_imul($6_1, 28) + $0_1 | 0;
  $5_1 = Math_fround(Math_fround(HEAPF32[$2_1 + 88 >> 2] + HEAPF32[$2_1 + 100 >> 2]) * Math_fround(.5)) < Math_fround(Math_fround(HEAPF32[$2_1 + 60 >> 2] + HEAPF32[$2_1 + 72 >> 2]) * Math_fround(.5));
  $2_1 = ($5_1 ? 84 : 56) + $0_1 | 0;
  $8_1 = ($5_1 ? 56 : 84) + $0_1 | 0;
  $5_1 = $8_1 + $3_1 | 0;
  $6_1 = Math_imul(!$6_1, 28) + $0_1 | 0;
  $0_1 = $6_1 + $3_1 | 0;
  $5_1 = Math_fround(Math_fround(HEAPF32[$5_1 + 4 >> 2] + HEAPF32[$5_1 + 16 >> 2]) * Math_fround(.5)) < Math_fround(Math_fround(HEAPF32[$0_1 + 4 >> 2] + HEAPF32[$0_1 + 16 >> 2]) * Math_fround(.5));
  $0_1 = $2_1 + $3_1 | 0;
  $9_1 = Math_fround(Math_fround(HEAPF32[$0_1 + 4 >> 2] + HEAPF32[$0_1 + 16 >> 2]) * Math_fround(.5));
  $0_1 = $3_1 + $4_1 | 0;
  $0_1 = $9_1 < Math_fround(Math_fround(HEAPF32[$0_1 + 4 >> 2] + HEAPF32[$0_1 + 16 >> 2]) * Math_fround(.5));
  $10_1 = $0_1 ? $4_1 : $5_1 ? $2_1 : $6_1;
  $7_1 = $3_1 + $10_1 | 0;
  $11_1 = HEAPF32[$7_1 + 16 >> 2];
  $12_1 = HEAPF32[$7_1 + 4 >> 2];
  $7_1 = $3_1;
  $3_1 = $5_1 ? $8_1 : $0_1 ? $6_1 : $2_1;
  $7_1 = $7_1 + $3_1 | 0;
  $13_1 = HEAPF32[$7_1 + 16 >> 2];
  $9_1 = HEAPF32[$7_1 + 4 >> 2];
  $0_1 = $0_1 ? $2_1 : $4_1;
  HEAP32[$1_1 + 24 >> 2] = HEAP32[$0_1 + 24 >> 2];
  $2_1 = HEAP32[$0_1 + 20 >> 2];
  HEAP32[$1_1 + 16 >> 2] = HEAP32[$0_1 + 16 >> 2];
  HEAP32[$1_1 + 20 >> 2] = $2_1;
  $2_1 = HEAP32[$0_1 + 12 >> 2];
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$0_1 + 8 >> 2];
  HEAP32[$1_1 + 12 >> 2] = $2_1;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$0_1 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  $2_1 = Math_fround(Math_fround($9_1 + $13_1) * Math_fround(.5)) < Math_fround(Math_fround($12_1 + $11_1) * Math_fround(.5));
  $0_1 = $2_1 ? $3_1 : $10_1;
  HEAP32[$1_1 + 52 >> 2] = HEAP32[$0_1 + 24 >> 2];
  $4_1 = HEAP32[$0_1 + 20 >> 2];
  HEAP32[$1_1 + 44 >> 2] = HEAP32[$0_1 + 16 >> 2];
  HEAP32[$1_1 + 48 >> 2] = $4_1;
  $4_1 = HEAP32[$0_1 + 12 >> 2];
  HEAP32[$1_1 + 36 >> 2] = HEAP32[$0_1 + 8 >> 2];
  HEAP32[$1_1 + 40 >> 2] = $4_1;
  $4_1 = HEAP32[$0_1 + 4 >> 2];
  HEAP32[$1_1 + 28 >> 2] = HEAP32[$0_1 >> 2];
  HEAP32[$1_1 + 32 >> 2] = $4_1;
  $0_1 = $2_1 ? $10_1 : $3_1;
  HEAP32[$1_1 + 80 >> 2] = HEAP32[$0_1 + 24 >> 2];
  $2_1 = HEAP32[$0_1 + 20 >> 2];
  HEAP32[$1_1 + 72 >> 2] = HEAP32[$0_1 + 16 >> 2];
  HEAP32[$1_1 + 76 >> 2] = $2_1;
  $2_1 = HEAP32[$0_1 + 12 >> 2];
  HEAP32[$1_1 + 64 >> 2] = HEAP32[$0_1 + 8 >> 2];
  HEAP32[$1_1 + 68 >> 2] = $2_1;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  HEAP32[$1_1 + 56 >> 2] = HEAP32[$0_1 >> 2];
  HEAP32[$1_1 + 60 >> 2] = $2_1;
  $0_1 = $5_1 ? $6_1 : $8_1;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  HEAP32[$1_1 + 84 >> 2] = HEAP32[$0_1 >> 2];
  HEAP32[$1_1 + 88 >> 2] = $2_1;
  $2_1 = HEAP32[$0_1 + 12 >> 2];
  HEAP32[$1_1 + 92 >> 2] = HEAP32[$0_1 + 8 >> 2];
  HEAP32[$1_1 + 96 >> 2] = $2_1;
  $2_1 = HEAP32[$0_1 + 20 >> 2];
  HEAP32[$1_1 + 100 >> 2] = HEAP32[$0_1 + 16 >> 2];
  HEAP32[$1_1 + 104 >> 2] = $2_1;
  HEAP32[$1_1 + 108 >> 2] = HEAP32[$0_1 + 24 >> 2];
 }
 
 function $116($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  block : {
   block3 : {
    block1 : {
     block2 : {
      $3_1 = HEAP32[HEAP32[$2_1 >> 2] >> 2];
      if ($3_1 >>> 0 < 3) {
       $3_1 = ($3_1 << 2) + $1_1 | 0;
       if (!(Math_fround(Math_fround(HEAPF32[$3_1 + 4 >> 2] + HEAPF32[$3_1 + 16 >> 2]) * Math_fround(.5)) < Math_fround(Math_fround(HEAPF32[$3_1 - 24 >> 2] + HEAPF32[$3_1 - 12 >> 2]) * Math_fround(.5)))) {
        break block
       }
       HEAP32[$4_1 + 24 >> 2] = HEAP32[$1_1 + 24 >> 2];
       $3_1 = HEAP32[$1_1 + 20 >> 2];
       HEAP32[$4_1 + 16 >> 2] = HEAP32[$1_1 + 16 >> 2];
       HEAP32[$4_1 + 20 >> 2] = $3_1;
       $3_1 = HEAP32[$1_1 + 12 >> 2];
       HEAP32[$4_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
       HEAP32[$4_1 + 12 >> 2] = $3_1;
       $3_1 = HEAP32[$1_1 + 4 >> 2];
       HEAP32[$4_1 >> 2] = HEAP32[$1_1 >> 2];
       HEAP32[$4_1 + 4 >> 2] = $3_1;
       $6_1 = $1_1 - 52 | 0;
       $7_1 = $4_1 + 16 | 0;
       $8_1 = $4_1 | 4;
       while (1) {
        $1_1 = $6_1;
        HEAP32[$1_1 + 76 >> 2] = HEAP32[$1_1 + 48 >> 2];
        $6_1 = $1_1 + 40 | 0;
        $5_1 = HEAP32[$6_1 + 4 >> 2];
        $3_1 = $1_1 + 68 | 0;
        HEAP32[$3_1 >> 2] = HEAP32[$6_1 >> 2];
        HEAP32[$3_1 + 4 >> 2] = $5_1;
        $6_1 = $1_1 + 32 | 0;
        $5_1 = HEAP32[$6_1 + 4 >> 2];
        $3_1 = $1_1 + 60 | 0;
        HEAP32[$3_1 >> 2] = HEAP32[$6_1 >> 2];
        HEAP32[$3_1 + 4 >> 2] = $5_1;
        $3_1 = $1_1 + 24 | 0;
        $5_1 = HEAP32[$3_1 + 4 >> 2];
        $6_1 = $1_1 + 52 | 0;
        HEAP32[$6_1 >> 2] = HEAP32[$3_1 >> 2];
        HEAP32[$6_1 + 4 >> 2] = $5_1;
        if (($0_1 | 0) == ($3_1 | 0)) {
         break block1
        }
        $5_1 = HEAP32[HEAP32[$2_1 >> 2] >> 2];
        if ($5_1 >>> 0 >= 3) {
         break block2
        }
        $6_1 = $1_1 - 28 | 0;
        $9_1 = $1_1;
        $1_1 = $5_1 << 2;
        $5_1 = $9_1 + $1_1 | 0;
        if (Math_fround(Math_fround(HEAPF32[$1_1 + $8_1 >> 2] + HEAPF32[$1_1 + $7_1 >> 2]) * Math_fround(.5)) < Math_fround(Math_fround(HEAPF32[$5_1 >> 2] + HEAPF32[$5_1 + 12 >> 2]) * Math_fround(.5))) {
         continue
        }
        break;
       };
       $0_1 = $3_1;
       break block3;
      }
      $9($3_1, 3, 1057892);
      wasm2js_trap();
     }
     $9($5_1, 3, 1057892);
     wasm2js_trap();
    }
    $0_1 = $1_1 + 24 | 0;
   }
   HEAP32[$0_1 + 24 >> 2] = HEAP32[$4_1 + 24 >> 2];
   $1_1 = HEAP32[$4_1 + 20 >> 2];
   HEAP32[$0_1 + 16 >> 2] = HEAP32[$4_1 + 16 >> 2];
   HEAP32[$0_1 + 20 >> 2] = $1_1;
   $1_1 = HEAP32[$4_1 + 12 >> 2];
   HEAP32[$0_1 + 8 >> 2] = HEAP32[$4_1 + 8 >> 2];
   HEAP32[$0_1 + 12 >> 2] = $1_1;
   $1_1 = HEAP32[$4_1 + 4 >> 2];
   HEAP32[$0_1 >> 2] = HEAP32[$4_1 >> 2];
   HEAP32[$0_1 + 4 >> 2] = $1_1;
  }
  global$0 = $4_1 + 32 | 0;
 }
 
 function $117($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = Math_fround(0);
  $4_1 = global$0 - 112 | 0;
  global$0 = $4_1;
  block4 : {
   block2 : {
    if ($2_1 >>> 0 >= 5) {
     $5_1 = Math_fround(HEAPF32[$3_1 + 16 >> 2] - HEAPF32[$3_1 + 4 >> 2]);
     $6_1 = Math_fround(HEAPF32[$3_1 + 20 >> 2] - HEAPF32[$3_1 + 8 >> 2]);
     $7_1 = $5_1 >= $6_1 ? 1 : 2;
     $15_1 = Math_fround(HEAPF32[$3_1 + 12 >> 2] - HEAPF32[$3_1 >> 2]);
     HEAP32[$4_1 + 12 >> 2] = $5_1 <= $15_1 ? ($6_1 <= $15_1 ? 0 : $7_1) : $7_1;
     $11_1 = Math_imul($2_1, 28);
     $8_1 = $55($11_1);
     if ($8_1) {
      if ($11_1) {
       $144($8_1, $1_1, $11_1)
      }
      HEAP32[$4_1 + 40 >> 2] = $4_1 + 12;
      HEAP32[$4_1 + 64 >> 2] = $4_1 + 40;
      block : {
       if ($2_1 >>> 0 >= 21) {
        $111($8_1, $2_1, $4_1 - -64 | 0);
        break block;
       }
       $7_1 = Math_imul($2_1, 28);
       $1_1 = 28;
       while (1) {
        $116($8_1, $1_1 + $8_1 | 0, $4_1 + 40 | 0);
        $1_1 = $1_1 + 28 | 0;
        if (($7_1 | 0) != ($1_1 | 0)) {
         continue
        }
        break;
       };
      }
      $1_1 = 0;
      while (1) {
       HEAP32[($4_1 + 40 | 0) + $1_1 >> 2] = 2139095040;
       $1_1 = $1_1 + 4 | 0;
       if (($1_1 | 0) != 12) {
        continue
       }
       break;
      };
      $1_1 = 0;
      while (1) {
       HEAP32[($4_1 - -64 | 0) + $1_1 >> 2] = -8388608;
       $1_1 = $1_1 + 4 | 0;
       if (($1_1 | 0) != 12) {
        continue
       }
       break;
      };
      $14_1 = $2_1 >>> 1 | 0;
      $12_1 = $8_1 + Math_imul($14_1, 28) | 0;
      $7_1 = $8_1;
      while (1) {
       $1_1 = 0;
       while (1) {
        $9_1 = $1_1 + $7_1 | 0;
        $5_1 = HEAPF32[$9_1 + 4 >> 2];
        $13_1 = ($4_1 + 40 | 0) + $1_1 | 0;
        $6_1 = HEAPF32[$13_1 >> 2];
        $6_1 = $6_1 != $6_1 ? $5_1 : $6_1;
        $5_1 = $5_1 != $5_1 ? $6_1 : $5_1;
        HEAPF32[$13_1 >> 2] = $5_1 > $6_1 ? $6_1 : $5_1;
        $5_1 = HEAPF32[$9_1 + 16 >> 2];
        $9_1 = ($4_1 - -64 | 0) + $1_1 | 0;
        $6_1 = HEAPF32[$9_1 >> 2];
        $6_1 = $6_1 != $6_1 ? $5_1 : $6_1;
        $5_1 = $5_1 != $5_1 ? $6_1 : $5_1;
        HEAPF32[$9_1 >> 2] = $5_1 < $6_1 ? $6_1 : $5_1;
        $1_1 = $1_1 + 4 | 0;
        if (($1_1 | 0) != 12) {
         continue
        }
        break;
       };
       $7_1 = $7_1 + 28 | 0;
       if (($12_1 | 0) != ($7_1 | 0)) {
        continue
       }
       break;
      };
      HEAP32[$4_1 + 24 >> 2] = HEAP32[$4_1 + 48 >> 2];
      $1_1 = HEAP32[$4_1 + 44 >> 2];
      HEAP32[$4_1 + 16 >> 2] = HEAP32[$4_1 + 40 >> 2];
      HEAP32[$4_1 + 20 >> 2] = $1_1;
      $1_1 = HEAP32[$4_1 + 68 >> 2];
      HEAP32[$4_1 + 28 >> 2] = HEAP32[$4_1 + 64 >> 2];
      HEAP32[$4_1 + 32 >> 2] = $1_1;
      HEAP32[$4_1 + 36 >> 2] = HEAP32[$4_1 + 72 >> 2];
      $1_1 = 0;
      while (1) {
       HEAP32[($4_1 + 100 | 0) + $1_1 >> 2] = 2139095040;
       $1_1 = $1_1 + 4 | 0;
       if (($1_1 | 0) != 12) {
        continue
       }
       break;
      };
      $1_1 = 0;
      while (1) {
       HEAP32[($4_1 - -64 | 0) + $1_1 >> 2] = -8388608;
       $1_1 = $1_1 + 4 | 0;
       if (($1_1 | 0) != 12) {
        continue
       }
       break;
      };
      $9_1 = $2_1 - $14_1 | 0;
      $13_1 = Math_imul($9_1, 28) + $12_1 | 0;
      $7_1 = $12_1;
      while (1) {
       $1_1 = 0;
       while (1) {
        $2_1 = $1_1 + $7_1 | 0;
        $5_1 = HEAPF32[$2_1 + 4 >> 2];
        $10_1 = ($4_1 + 100 | 0) + $1_1 | 0;
        $6_1 = HEAPF32[$10_1 >> 2];
        $6_1 = $6_1 != $6_1 ? $5_1 : $6_1;
        $5_1 = $5_1 != $5_1 ? $6_1 : $5_1;
        HEAPF32[$10_1 >> 2] = $5_1 > $6_1 ? $6_1 : $5_1;
        $5_1 = HEAPF32[$2_1 + 16 >> 2];
        $2_1 = $4_1 - -64 | 0;
        $10_1 = $2_1 + $1_1 | 0;
        $6_1 = HEAPF32[$10_1 >> 2];
        $6_1 = $6_1 != $6_1 ? $5_1 : $6_1;
        $5_1 = $5_1 != $5_1 ? $6_1 : $5_1;
        HEAPF32[$10_1 >> 2] = $5_1 < $6_1 ? $6_1 : $5_1;
        $1_1 = $1_1 + 4 | 0;
        if (($1_1 | 0) != 12) {
         continue
        }
        break;
       };
       $7_1 = $7_1 + 28 | 0;
       if (($13_1 | 0) != ($7_1 | 0)) {
        continue
       }
       break;
      };
      HEAP32[$4_1 + 48 >> 2] = HEAP32[$4_1 + 108 >> 2];
      $1_1 = HEAP32[$4_1 + 104 >> 2];
      HEAP32[$4_1 + 40 >> 2] = HEAP32[$4_1 + 100 >> 2];
      HEAP32[$4_1 + 44 >> 2] = $1_1;
      $1_1 = HEAP32[$4_1 + 68 >> 2];
      HEAP32[$4_1 + 52 >> 2] = HEAP32[$4_1 + 64 >> 2];
      HEAP32[$4_1 + 56 >> 2] = $1_1;
      HEAP32[$4_1 + 60 >> 2] = HEAP32[$4_1 + 72 >> 2];
      $117($2_1, $8_1, $14_1, $4_1 + 16 | 0);
      block1 : {
       $1_1 = $55(36);
       if ($1_1) {
        $144($1_1, $2_1, 36);
        $117($2_1, $12_1, $9_1, $4_1 + 40 | 0);
        $7_1 = $55(36);
        if (!$7_1) {
         break block1
        }
        $144($7_1, $2_1, 36);
        HEAP32[$0_1 + 8 >> 2] = $7_1;
        HEAP32[$0_1 + 4 >> 2] = $1_1;
        HEAP32[$0_1 >> 2] = -1;
        $1_1 = HEAP32[$3_1 + 20 >> 2];
        HEAP32[$0_1 + 28 >> 2] = HEAP32[$3_1 + 16 >> 2];
        HEAP32[$0_1 + 32 >> 2] = $1_1;
        $1_1 = HEAP32[$3_1 + 12 >> 2];
        HEAP32[$0_1 + 20 >> 2] = HEAP32[$3_1 + 8 >> 2];
        HEAP32[$0_1 + 24 >> 2] = $1_1;
        $1_1 = HEAP32[$3_1 + 4 >> 2];
        HEAP32[$0_1 + 12 >> 2] = HEAP32[$3_1 >> 2];
        HEAP32[$0_1 + 16 >> 2] = $1_1;
        $1($8_1, $11_1);
        break block2;
       }
       $124();
       wasm2js_trap();
      }
      $124();
      wasm2js_trap();
     }
     $5(4);
     wasm2js_trap();
    }
    block3 : {
     if (!$2_1) {
      $7_1 = 4;
      $1_1 = 0;
      break block3;
     }
     $8_1 = Math_imul($2_1, 28);
     $7_1 = $55($8_1);
     if (!$7_1) {
      break block4
     }
     if ($8_1) {
      $144($7_1, $1_1, $8_1)
     }
     $1_1 = $2_1;
    }
    HEAP32[$0_1 + 8 >> 2] = $2_1;
    HEAP32[$0_1 + 4 >> 2] = $7_1;
    HEAP32[$0_1 >> 2] = $1_1;
    $1_1 = HEAP32[$3_1 + 20 >> 2];
    HEAP32[$0_1 + 28 >> 2] = HEAP32[$3_1 + 16 >> 2];
    HEAP32[$0_1 + 32 >> 2] = $1_1;
    $1_1 = HEAP32[$3_1 + 12 >> 2];
    HEAP32[$0_1 + 20 >> 2] = HEAP32[$3_1 + 8 >> 2];
    HEAP32[$0_1 + 24 >> 2] = $1_1;
    $1_1 = HEAP32[$3_1 + 4 >> 2];
    HEAP32[$0_1 + 12 >> 2] = HEAP32[$3_1 >> 2];
    HEAP32[$0_1 + 16 >> 2] = $1_1;
   }
   global$0 = $4_1 + 112 | 0;
   return;
  }
  $5(4);
  wasm2js_trap();
 }
 
 function $118($0_1, $1_1, $2_1, $3_1, $4_1) {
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
      $9($3_1, $2_1, 1058256);
      wasm2js_trap();
     }
     $9($7_1, $2_1, 1058208);
     wasm2js_trap();
    }
    $9($14_1, $2_1, 1058224);
    wasm2js_trap();
   }
   $9($15_1, $2_1, 1058240);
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
 
 function $119($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  var $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = 0, $14_1 = Math_fround(0), $15_1 = Math_fround(0);
  $10_1 = global$0 - 96 | 0;
  global$0 = $10_1;
  $8_1 = $4_1;
  block4 : {
   block2 : {
    block1 : {
     block : {
      while (1) {
       $13_1 = HEAP32[$3_1 + $11_1 >> 2];
       if ($13_1 >>> 0 >= $2_1 >>> 0) {
        break block
       }
       $12_1 = HEAPF32[(Math_imul($13_1, 36) + $1_1 | 0) + 24 >> 2];
       if ($12_1 > Math_fround(0.0)) {
        $15_1 = $9_1;
        $9_1 = HEAPF32[$8_1 >> 2];
        $14_1 = Math_fround($9_1 * $9_1);
        $9_1 = HEAPF32[$8_1 + 4 >> 2];
        $14_1 = Math_fround($14_1 + Math_fround($9_1 * $9_1));
        $9_1 = HEAPF32[$8_1 + 8 >> 2];
        $9_1 = Math_fround($15_1 + Math_fround($12_1 * Math_fround($14_1 + Math_fround($9_1 * $9_1))));
       }
       $8_1 = $8_1 + 12 | 0;
       $11_1 = $11_1 + 4 | 0;
       if (($11_1 | 0) != 16) {
        continue
       }
       break;
      };
      if ($9_1 < Math_fround(9.999999682655225e-21)) {
       break block1
      }
      $12_1 = HEAPF32[$7_1 >> 2];
      $5_1 = Math_fround(Math_fround(Math_fround(-$5_1) - Math_fround($6_1 * $12_1)) / Math_fround($6_1 + $9_1));
      $5_1 = $5_1 < Math_fround(-1.0e4) ? Math_fround(-1.0e4) : $5_1;
      $5_1 = $5_1 > Math_fround(1.0e4) ? Math_fround(1.0e4) : $5_1;
      if ($5_1 != $5_1) {
       break block2
      }
      HEAPF32[$7_1 >> 2] = $12_1 + $5_1;
      $8_1 = 0;
      while (1) {
       $7_1 = ($10_1 + 48 | 0) + $8_1 | 0;
       HEAP32[$7_1 + 8 >> 2] = 0;
       HEAP32[$7_1 >> 2] = 0;
       HEAP32[$7_1 + 4 >> 2] = 0;
       $8_1 = $8_1 + 12 | 0;
       if (($8_1 | 0) != 48) {
        continue
       }
       break;
      };
      $8_1 = -48;
      while (1) {
       block3 : {
        $7_1 = HEAP32[$3_1 >> 2];
        if ($7_1 >>> 0 < $2_1 >>> 0) {
         $6_1 = HEAPF32[(Math_imul($7_1, 36) + $1_1 | 0) + 24 >> 2];
         if (!($6_1 > Math_fround(0.0))) {
          break block3
         }
         $7_1 = ($10_1 + 48 | 0) + $8_1 | 0;
         $6_1 = Math_fround($5_1 * $6_1);
         $11_1 = $4_1 + $8_1 | 0;
         HEAPF32[$7_1 + 56 >> 2] = $6_1 * HEAPF32[$11_1 + 56 >> 2];
         HEAPF32[$7_1 + 52 >> 2] = $6_1 * HEAPF32[$11_1 + 52 >> 2];
         HEAPF32[$7_1 + 48 >> 2] = $6_1 * HEAPF32[$11_1 + 48 >> 2];
         break block3;
        }
        $9($7_1, $2_1, 1058176);
        wasm2js_trap();
       }
       $3_1 = $3_1 + 4 | 0;
       $8_1 = $8_1 + 12 | 0;
       if ($8_1) {
        continue
       }
       break;
      };
      $144($0_1, $10_1 + 48 | 0, 48);
      break block4;
     }
     $9($13_1, $2_1, 1058192);
     wasm2js_trap();
    }
    $8_1 = 0;
    while (1) {
     $1_1 = $8_1 + $10_1 | 0;
     HEAP32[$1_1 + 8 >> 2] = 0;
     HEAP32[$1_1 >> 2] = 0;
     HEAP32[$1_1 + 4 >> 2] = 0;
     $8_1 = $8_1 + 12 | 0;
     if (($8_1 | 0) != 48) {
      continue
     }
     break;
    };
    $144($0_1, $10_1, 48);
    break block4;
   }
   $8_1 = 0;
   while (1) {
    $1_1 = $8_1 + $10_1 | 0;
    HEAP32[$1_1 + 8 >> 2] = 0;
    HEAP32[$1_1 >> 2] = 0;
    HEAP32[$1_1 + 4 >> 2] = 0;
    $8_1 = $8_1 + 12 | 0;
    if (($8_1 | 0) != 48) {
     continue
    }
    break;
   };
   $144($0_1, $10_1, 48);
  }
  global$0 = $10_1 + 96 | 0;
 }
 
 function $120($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1) {
  var $10_1 = 0, $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = 0, $14_1 = 0, $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = 0, $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = Math_fround(0), $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = Math_fround(0), $28_1 = Math_fround(0), $29_1 = Math_fround(0), $30_1 = Math_fround(0), $31_1 = Math_fround(0), $32_1 = Math_fround(0), $33_1 = Math_fround(0), $34_1 = Math_fround(0), $35_1 = Math_fround(0), $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = Math_fround(0), $40_1 = Math_fround(0), $41_1 = 0, $42_1 = 0, $43_1 = Math_fround(0), $44_1 = Math_fround(0), $45_1 = Math_fround(0), $46_1 = 0, $47_1 = 0, $48_1 = Math_fround(0), $49_1 = Math_fround(0), $50_1 = Math_fround(0), $51_1 = 0, $52_1 = 0, $53_1 = Math_fround(0), $54_1 = Math_fround(0), $55_1 = Math_fround(0), $56_1 = Math_fround(0), $57_1 = Math_fround(0), $58_1 = Math_fround(0), $59_1 = Math_fround(0), $60_1 = Math_fround(0), $61_1 = Math_fround(0), $62_1 = Math_fround(0), $63_1 = Math_fround(0), $64_1 = Math_fround(0), $65_1 = Math_fround(0), $66_1 = Math_fround(0), $67_1 = Math_fround(0), $68_1 = Math_fround(0), $69_1 = Math_fround(0), $70_1 = Math_fround(0), $71_1 = Math_fround(0), $72_1 = Math_fround(0), $73_1 = 0, $74_1 = 0, $75_1 = 0;
  $42_1 = global$0 - 16 | 0;
  global$0 = $42_1;
  $13_1 = $9_1 << 2;
  $10_1 = $8_1;
  while (1) {
   HEAP32[$10_1 >> 2] = 0;
   $10_1 = $10_1 + 4 | 0;
   $13_1 = $13_1 - 4 | 0;
   if ($13_1) {
    continue
   }
   break;
  };
  $74_1 = Math_imul($1_1, 48) + $0_1 | 0;
  $52_1 = $6_1;
  block5 : {
   block : {
    block1 : {
     block2 : {
      block4 : {
       block3 : {
        while (1) {
         $10_1 = Math_imul($46_1, 48) + $0_1 | 0;
         $37_1 = HEAP32[$10_1 >> 2];
         if ($37_1 >>> 0 >= $3_1 >>> 0) {
          break block
         }
         $38_1 = HEAP32[$10_1 + 4 >> 2];
         if ($38_1 >>> 0 >= $3_1 >>> 0) {
          break block1
         }
         if ($5_1 >>> 0 <= $37_1 >>> 0) {
          break block2
         }
         if ($5_1 >>> 0 <= $38_1 >>> 0) {
          break block3
         }
         $47_1 = Math_imul($46_1, 3);
         $75_1 = $46_1 + 1 | 0;
         $13_1 = Math_imul($37_1, 144) + $2_1 | 0;
         $43_1 = HEAPF32[$13_1 + 124 >> 2];
         $39_1 = HEAPF32[$13_1 + 128 >> 2];
         $19_1 = HEAPF32[$10_1 + 12 >> 2];
         $40_1 = HEAPF32[$13_1 + 132 >> 2];
         $11_1 = HEAPF32[$10_1 + 8 >> 2];
         $28_1 = Math_fround(Math_fround($39_1 * $19_1) - Math_fround($40_1 * $11_1));
         $27_1 = Math_fround($28_1 + $28_1);
         $28_1 = HEAPF32[$13_1 + 136 >> 2];
         $22_1 = HEAPF32[$10_1 + 16 >> 2];
         $20_1 = Math_fround(Math_fround($28_1 * $11_1) - Math_fround($39_1 * $22_1));
         $20_1 = Math_fround($20_1 + $20_1);
         $21_1 = Math_fround($22_1 + Math_fround($43_1 * $27_1));
         $22_1 = Math_fround(Math_fround($40_1 * $22_1) - Math_fround($28_1 * $19_1));
         $31_1 = Math_fround($22_1 + $22_1);
         $22_1 = Math_fround($21_1 + Math_fround(Math_fround($39_1 * $20_1) - Math_fround($40_1 * $31_1)));
         $44_1 = Math_fround(Math_fround($19_1 + Math_fround($43_1 * $20_1)) + Math_fround(Math_fround($28_1 * $31_1) - Math_fround($39_1 * $27_1)));
         $31_1 = Math_fround(Math_fround($11_1 + Math_fround($43_1 * $31_1)) + Math_fround(Math_fround($40_1 * $27_1) - Math_fround($28_1 * $20_1)));
         $14_1 = Math_imul($38_1, 144) + $2_1 | 0;
         $45_1 = HEAPF32[$14_1 + 124 >> 2];
         $27_1 = HEAPF32[$14_1 + 128 >> 2];
         $32_1 = HEAPF32[$10_1 + 24 >> 2];
         $20_1 = HEAPF32[$14_1 + 132 >> 2];
         $15_1 = HEAPF32[$10_1 + 20 >> 2];
         $19_1 = Math_fround(Math_fround($27_1 * $32_1) - Math_fround($20_1 * $15_1));
         $11_1 = Math_fround($19_1 + $19_1);
         $19_1 = HEAPF32[$14_1 + 136 >> 2];
         $23_1 = HEAPF32[$10_1 + 28 >> 2];
         $24_1 = Math_fround(Math_fround($19_1 * $15_1) - Math_fround($27_1 * $23_1));
         $24_1 = Math_fround($24_1 + $24_1);
         $21_1 = Math_fround($23_1 + Math_fround($45_1 * $11_1));
         $23_1 = Math_fround(Math_fround($20_1 * $23_1) - Math_fround($19_1 * $32_1));
         $16_1 = Math_fround($23_1 + $23_1);
         $23_1 = Math_fround($21_1 + Math_fround(Math_fround($27_1 * $24_1) - Math_fround($20_1 * $16_1)));
         $32_1 = Math_fround(Math_fround($32_1 + Math_fround($45_1 * $24_1)) + Math_fround(Math_fround($19_1 * $16_1) - Math_fround($27_1 * $11_1)));
         $24_1 = Math_fround(Math_fround($15_1 + Math_fround($45_1 * $16_1)) + Math_fround(Math_fround($20_1 * $11_1) - Math_fround($19_1 * $24_1)));
         $10_1 = Math_imul($38_1, 36) + $4_1 | 0;
         $53_1 = HEAPF32[$10_1 + 32 >> 2];
         $54_1 = HEAPF32[$10_1 + 28 >> 2];
         $55_1 = HEAPF32[$10_1 + 24 >> 2];
         $56_1 = HEAPF32[$10_1 + 20 >> 2];
         $57_1 = HEAPF32[$10_1 + 16 >> 2];
         $58_1 = HEAPF32[$10_1 + 12 >> 2];
         $59_1 = HEAPF32[$10_1 + 8 >> 2];
         $60_1 = HEAPF32[$10_1 + 4 >> 2];
         $61_1 = HEAPF32[$10_1 >> 2];
         $10_1 = Math_imul($37_1, 36) + $4_1 | 0;
         $62_1 = HEAPF32[$10_1 + 32 >> 2];
         $63_1 = HEAPF32[$10_1 + 28 >> 2];
         $64_1 = HEAPF32[$10_1 + 24 >> 2];
         $65_1 = HEAPF32[$10_1 + 20 >> 2];
         $66_1 = HEAPF32[$10_1 + 16 >> 2];
         $67_1 = HEAPF32[$10_1 + 12 >> 2];
         $68_1 = HEAPF32[$10_1 + 8 >> 2];
         $69_1 = HEAPF32[$10_1 + 4 >> 2];
         $70_1 = HEAPF32[$10_1 >> 2];
         $71_1 = HEAPF32[$14_1 + 40 >> 2];
         $72_1 = HEAPF32[$13_1 + 40 >> 2];
         $41_1 = 0;
         $18_1 = 0;
         while (1) {
          $10_1 = $41_1;
          $13_1 = Math_imul($10_1, 12);
          $11_1 = HEAPF32[$13_1 + 1058420 >> 2];
          $15_1 = HEAPF32[$13_1 + 1058416 >> 2];
          $33_1 = Math_fround(Math_fround($11_1 * $24_1) - Math_fround($32_1 * $15_1));
          $16_1 = HEAPF32[$13_1 + 1058424 >> 2];
          $34_1 = Math_fround(Math_fround($23_1 * $15_1) - Math_fround($16_1 * $24_1));
          $35_1 = Math_fround(Math_fround($32_1 * $16_1) - Math_fround($23_1 * $11_1));
          $48_1 = Math_fround(Math_fround($11_1 * $31_1) - Math_fround($44_1 * $15_1));
          $49_1 = Math_fround(Math_fround($22_1 * $15_1) - Math_fround($16_1 * $31_1));
          $50_1 = Math_fround(Math_fround($44_1 * $16_1) - Math_fround($22_1 * $11_1));
          $41_1 = $10_1 + 1 | 0;
          $36_1 = $10_1 + $47_1 | 0;
          $51_1 = ($36_1 << 2) + $8_1 | 0;
          $10_1 = 0;
          $14_1 = $52_1;
          $13_1 = $73_1;
          while (1) {
           if ($7_1 >>> 0 <= $13_1 >>> 0) {
            break block4
           }
           if ($9_1 >>> 0 <= $36_1 >>> 0) {
            break block5
           }
           $17_1 = HEAPF32[$10_1 + 1058424 >> 2];
           $12_1 = HEAPF32[$10_1 + 1058420 >> 2];
           $29_1 = HEAPF32[$10_1 + 1058416 >> 2];
           $21_1 = Math_fround(Math_fround($16_1 * $17_1) + Math_fround(Math_fround($11_1 * $12_1) + Math_fround($15_1 * $29_1)));
           $25_1 = Math_fround(Math_fround($44_1 * $17_1) - Math_fround($22_1 * $12_1));
           $26_1 = Math_fround(Math_fround($22_1 * $29_1) - Math_fround($31_1 * $17_1));
           $30_1 = Math_fround(Math_fround($31_1 * $12_1) - Math_fround($44_1 * $29_1));
           $26_1 = Math_fround(Math_fround($72_1 * $21_1) + Math_fround(Math_fround(Math_fround($50_1 * Math_fround(Math_fround(Math_fround($70_1 * $25_1) + Math_fround($69_1 * $26_1)) + Math_fround($30_1 * $68_1))) + Math_fround($49_1 * Math_fround(Math_fround(Math_fround($25_1 * $67_1) + Math_fround($26_1 * $66_1)) + Math_fround($30_1 * $65_1)))) + Math_fround($48_1 * Math_fround(Math_fround(Math_fround($25_1 * $64_1) + Math_fround($26_1 * $63_1)) + Math_fround($30_1 * $62_1)))));
           $25_1 = Math_fround(Math_fround($32_1 * $17_1) - Math_fround($23_1 * $12_1));
           $17_1 = Math_fround(Math_fround($23_1 * $29_1) - Math_fround($24_1 * $17_1));
           $12_1 = Math_fround(Math_fround($24_1 * $12_1) - Math_fround($32_1 * $29_1));
           HEAPF32[$51_1 >> 2] = HEAPF32[$51_1 >> 2] + Math_fround(Math_fround((($10_1 | 0) == ($18_1 | 0) ? Math_fround(9.999999717180685e-10) : Math_fround(0.0)) + Math_fround($26_1 + Math_fround(Math_fround($71_1 * $21_1) + Math_fround(Math_fround(Math_fround($35_1 * Math_fround(Math_fround(Math_fround($61_1 * $25_1) + Math_fround($60_1 * $17_1)) + Math_fround($12_1 * $59_1))) + Math_fround($34_1 * Math_fround(Math_fround(Math_fround($25_1 * $58_1) + Math_fround($17_1 * $57_1)) + Math_fround($12_1 * $56_1)))) + Math_fround($33_1 * Math_fround(Math_fround(Math_fround($25_1 * $55_1) + Math_fround($17_1 * $54_1)) + Math_fround($12_1 * $53_1))))))) * HEAPF32[$14_1 >> 2]);
           $14_1 = $14_1 + 4 | 0;
           $13_1 = $13_1 + 1 | 0;
           $10_1 = $10_1 + 12 | 0;
           if (($10_1 | 0) != 36) {
            continue
           }
           break;
          };
          $18_1 = $18_1 + 12 | 0;
          if (($41_1 | 0) != 3) {
           continue
          }
          break;
         };
         $47_1 = ($47_1 << 2) + $8_1 | 0;
         $41_1 = 0;
         $18_1 = $0_1;
         while (1) {
          block6 : {
           if (($41_1 | 0) == ($46_1 | 0)) {
            break block6
           }
           block10 : {
            block9 : {
             block7 : {
              $10_1 = Math_imul($41_1, 3);
              if ($10_1 >>> 0 < $7_1 >>> 0) {
               $13_1 = $10_1 + 1 | 0;
               if ($13_1 >>> 0 >= $7_1 >>> 0) {
                break block7
               }
               block8 : {
                $14_1 = $10_1 + 2 | 0;
                if ($14_1 >>> 0 < $7_1 >>> 0) {
                 HEAPF32[$42_1 + 4 >> 2] = HEAPF32[($10_1 << 2) + $6_1 >> 2];
                 HEAPF32[$42_1 + 12 >> 2] = HEAPF32[($14_1 << 2) + $6_1 >> 2];
                 HEAPF32[$42_1 + 8 >> 2] = HEAPF32[($13_1 << 2) + $6_1 >> 2];
                 $36_1 = HEAP32[$18_1 >> 2];
                 if (($36_1 | 0) != ($37_1 | 0)) {
                  break block8
                 }
                 $10_1 = 12;
                 $13_1 = 16;
                 $14_1 = 8;
                 break block9;
                }
                $9($14_1, $7_1, 1058708);
                wasm2js_trap();
               }
               if (HEAP32[$18_1 + 4 >> 2] != ($37_1 | 0)) {
                break block10
               }
               $10_1 = 24;
               $13_1 = 28;
               $14_1 = 20;
               break block9;
              }
              $9($10_1, $7_1, 1058676);
              wasm2js_trap();
             }
             $9($13_1, $7_1, 1058692);
             wasm2js_trap();
            }
            $16_1 = HEAPF32[$10_1 + $18_1 >> 2];
            $17_1 = HEAPF32[$14_1 + $18_1 >> 2];
            $11_1 = Math_fround(Math_fround($39_1 * $16_1) - Math_fround($40_1 * $17_1));
            $11_1 = Math_fround($11_1 + $11_1);
            $12_1 = HEAPF32[$13_1 + $18_1 >> 2];
            $15_1 = Math_fround(Math_fround($28_1 * $17_1) - Math_fround($39_1 * $12_1));
            $15_1 = Math_fround($15_1 + $15_1);
            $21_1 = Math_fround($12_1 + Math_fround($43_1 * $11_1));
            $12_1 = Math_fround(Math_fround($40_1 * $12_1) - Math_fround($28_1 * $16_1));
            $12_1 = Math_fround($12_1 + $12_1);
            $29_1 = Math_fround($21_1 + Math_fround(Math_fround($39_1 * $15_1) - Math_fround($40_1 * $12_1)));
            $25_1 = Math_fround(Math_fround($16_1 + Math_fround($43_1 * $15_1)) + Math_fround(Math_fround($28_1 * $12_1) - Math_fround($39_1 * $11_1)));
            $17_1 = Math_fround(Math_fround($17_1 + Math_fround($43_1 * $12_1)) + Math_fround(Math_fround($40_1 * $11_1) - Math_fround($28_1 * $15_1)));
            $14_1 = 0;
            while (1) {
             $10_1 = Math_imul($14_1, 12);
             $12_1 = HEAPF32[$10_1 + 1058420 >> 2];
             $26_1 = HEAPF32[$10_1 + 1058416 >> 2];
             $48_1 = Math_fround(Math_fround($12_1 * $31_1) - Math_fround($44_1 * $26_1));
             $30_1 = HEAPF32[$10_1 + 1058424 >> 2];
             $49_1 = Math_fround(Math_fround($22_1 * $26_1) - Math_fround($30_1 * $31_1));
             $50_1 = Math_fround(Math_fround($44_1 * $30_1) - Math_fround($22_1 * $12_1));
             $51_1 = $47_1 + ($14_1 << 2) | 0;
             $11_1 = HEAPF32[$51_1 >> 2];
             $13_1 = $42_1 + 4 | 0;
             $10_1 = -36;
             while (1) {
              $33_1 = HEAPF32[$10_1 + 1058460 >> 2];
              $34_1 = HEAPF32[$10_1 + 1058456 >> 2];
              $15_1 = Math_fround(Math_fround($25_1 * $33_1) - Math_fround($29_1 * $34_1));
              $35_1 = HEAPF32[$10_1 + 1058452 >> 2];
              $16_1 = Math_fround(Math_fround($29_1 * $35_1) - Math_fround($33_1 * $17_1));
              $21_1 = $11_1;
              $11_1 = Math_fround(Math_fround($34_1 * $17_1) - Math_fround($25_1 * $35_1));
              $11_1 = Math_fround($21_1 + Math_fround(Math_fround(Math_fround($72_1 * Math_fround(Math_fround($30_1 * $33_1) + Math_fround(Math_fround($12_1 * $34_1) + Math_fround($26_1 * $35_1)))) + Math_fround(Math_fround(Math_fround($50_1 * Math_fround(Math_fround(Math_fround($15_1 * $70_1) + Math_fround($69_1 * $16_1)) + Math_fround($11_1 * $68_1))) + Math_fround($49_1 * Math_fround(Math_fround(Math_fround($15_1 * $67_1) + Math_fround($16_1 * $66_1)) + Math_fround($11_1 * $65_1)))) + Math_fround($48_1 * Math_fround(Math_fround(Math_fround($15_1 * $64_1) + Math_fround($16_1 * $63_1)) + Math_fround($11_1 * $62_1))))) * HEAPF32[$13_1 >> 2]));
              $13_1 = $13_1 + 4 | 0;
              $10_1 = $10_1 + 12 | 0;
              if ($10_1) {
               continue
              }
              break;
             };
             HEAPF32[$51_1 >> 2] = $11_1;
             $14_1 = $14_1 + 1 | 0;
             if (($14_1 | 0) != 3) {
              continue
             }
             break;
            };
           }
           block11 : {
            if (($38_1 | 0) == ($36_1 | 0)) {
             $13_1 = 16;
             $14_1 = 8;
             $10_1 = 12;
             break block11;
            }
            if (HEAP32[$18_1 + 4 >> 2] != ($38_1 | 0)) {
             break block6
            }
            $13_1 = 28;
            $14_1 = 20;
            $10_1 = 24;
           }
           $16_1 = HEAPF32[$10_1 + $18_1 >> 2];
           $17_1 = HEAPF32[$14_1 + $18_1 >> 2];
           $11_1 = Math_fround(Math_fround($27_1 * $16_1) - Math_fround($20_1 * $17_1));
           $11_1 = Math_fround($11_1 + $11_1);
           $12_1 = HEAPF32[$13_1 + $18_1 >> 2];
           $15_1 = Math_fround(Math_fround($19_1 * $17_1) - Math_fround($27_1 * $12_1));
           $15_1 = Math_fround($15_1 + $15_1);
           $21_1 = Math_fround($12_1 + Math_fround($45_1 * $11_1));
           $12_1 = Math_fround(Math_fround($20_1 * $12_1) - Math_fround($19_1 * $16_1));
           $12_1 = Math_fround($12_1 + $12_1);
           $29_1 = Math_fround($21_1 + Math_fround(Math_fround($27_1 * $15_1) - Math_fround($20_1 * $12_1)));
           $25_1 = Math_fround(Math_fround($16_1 + Math_fround($45_1 * $15_1)) + Math_fround(Math_fround($19_1 * $12_1) - Math_fround($27_1 * $11_1)));
           $17_1 = Math_fround(Math_fround($17_1 + Math_fround($45_1 * $12_1)) + Math_fround(Math_fround($20_1 * $11_1) - Math_fround($19_1 * $15_1)));
           $14_1 = 0;
           while (1) {
            $10_1 = Math_imul($14_1, 12);
            $12_1 = HEAPF32[$10_1 + 1058420 >> 2];
            $26_1 = HEAPF32[$10_1 + 1058416 >> 2];
            $48_1 = Math_fround(Math_fround($12_1 * $24_1) - Math_fround($32_1 * $26_1));
            $30_1 = HEAPF32[$10_1 + 1058424 >> 2];
            $49_1 = Math_fround(Math_fround($23_1 * $26_1) - Math_fround($30_1 * $24_1));
            $50_1 = Math_fround(Math_fround($32_1 * $30_1) - Math_fround($23_1 * $12_1));
            $36_1 = $47_1 + ($14_1 << 2) | 0;
            $11_1 = HEAPF32[$36_1 >> 2];
            $13_1 = $42_1 + 4 | 0;
            $10_1 = -36;
            while (1) {
             $33_1 = HEAPF32[$10_1 + 1058460 >> 2];
             $34_1 = HEAPF32[$10_1 + 1058456 >> 2];
             $15_1 = Math_fround(Math_fround($25_1 * $33_1) - Math_fround($29_1 * $34_1));
             $35_1 = HEAPF32[$10_1 + 1058452 >> 2];
             $16_1 = Math_fround(Math_fround($29_1 * $35_1) - Math_fround($33_1 * $17_1));
             $21_1 = $11_1;
             $11_1 = Math_fround(Math_fround($34_1 * $17_1) - Math_fround($25_1 * $35_1));
             $11_1 = Math_fround($21_1 + Math_fround(Math_fround(Math_fround($71_1 * Math_fround(Math_fround($30_1 * $33_1) + Math_fround(Math_fround($12_1 * $34_1) + Math_fround($26_1 * $35_1)))) + Math_fround(Math_fround(Math_fround($50_1 * Math_fround(Math_fround(Math_fround($15_1 * $61_1) + Math_fround($60_1 * $16_1)) + Math_fround($11_1 * $59_1))) + Math_fround($49_1 * Math_fround(Math_fround(Math_fround($15_1 * $58_1) + Math_fround($16_1 * $57_1)) + Math_fround($11_1 * $56_1)))) + Math_fround($48_1 * Math_fround(Math_fround(Math_fround($15_1 * $55_1) + Math_fround($16_1 * $54_1)) + Math_fround($11_1 * $53_1))))) * HEAPF32[$13_1 >> 2]));
             $13_1 = $13_1 + 4 | 0;
             $10_1 = $10_1 + 12 | 0;
             if ($10_1) {
              continue
             }
             break;
            };
            HEAPF32[$36_1 >> 2] = $11_1;
            $14_1 = $14_1 + 1 | 0;
            if (($14_1 | 0) != 3) {
             continue
            }
            break;
           };
          }
          $41_1 = $41_1 + 1 | 0;
          $18_1 = $18_1 + 48 | 0;
          if (($74_1 | 0) != ($18_1 | 0)) {
           continue
          }
          break;
         };
         $52_1 = $52_1 + 12 | 0;
         $73_1 = $73_1 + 3 | 0;
         $46_1 = $75_1;
         if (($46_1 | 0) != ($1_1 | 0)) {
          continue
         }
         break;
        };
        global$0 = $42_1 + 16 | 0;
        return;
       }
       $9($38_1, $5_1, 1058660);
       wasm2js_trap();
      }
      $9($13_1, $7_1, 1058724);
      wasm2js_trap();
     }
     $9($37_1, $5_1, 1058644);
     wasm2js_trap();
    }
    $9($38_1, $3_1, 1058628);
    wasm2js_trap();
   }
   $9($37_1, $3_1, 1058612);
   wasm2js_trap();
  }
  $9($36_1, $9_1, 1058740);
  wasm2js_trap();
 }
 
 function $121($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = HEAP32[265065];
  HEAP32[265065] = $4_1 + 1;
  block : {
   if (($4_1 | 0) < 0) {
    break block
   }
   block1 : {
    if (!HEAPU8[1060252]) {
     HEAP8[1060252] = 1;
     HEAP32[265062] = HEAP32[265062] + 1;
     $0_1 = HEAP32[265064];
     if (($0_1 | 0) < 0) {
      break block
     }
     $1_1 = $0_1;
     $0_1 = $0_1 + 1 | 0;
     if (($1_1 | 0) <= ($0_1 | 0)) {
      break block1
     }
     $99();
     wasm2js_trap();
    }
    FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($3_1 + 8 | 0, $0_1);
    break block;
   }
   HEAP32[265064] = $0_1 - 1;
   HEAP8[1060252] = 0;
   if (!$2_1) {
    break block
   }
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $122($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $123($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[264828];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[264827];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[264826];
  HEAP32[$0_1 >> 2] = HEAP32[264825];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $124() {
  HEAP8[1060264] = 1;
  wasm2js_trap();
 }
 
 function $125($0_1) {
  $126($0_1);
  wasm2js_trap();
 }
 
 function $126($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $3_1 = HEAP32[$2_1 + 4 >> 2];
  if ($3_1 & 1) {
   $2_1 = HEAP32[$2_1 >> 2];
   HEAP32[$1_1 + 4 >> 2] = $3_1 >>> 1;
   HEAP32[$1_1 >> 2] = $2_1;
   $121($1_1, 1059244, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
   wasm2js_trap();
  }
  HEAP32[$1_1 >> 2] = -1;
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  $121($1_1, 1059272, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
  wasm2js_trap();
 }
 
 function $127($0_1) {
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
     $59($0_1);
    }
    return;
   }
   $60(1059332, 46, 1059380);
   wasm2js_trap();
  }
  $60(1059396, 46, 1059444);
  wasm2js_trap();
 }
 
 function $128($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $56(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $129($0_1, $1_1) {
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
   $56($2_1 + 16 | 0, 1059220, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $55(12);
  if (!$1_1) {
   $124();
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $3_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1059536;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $130($0_1, $1_1) {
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
   $56($2_1 + 20 | 0, 1059220, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1059536;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $131($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $5(0);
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
      $1_1 = $54(HEAP32[$0_1 + 4 >> 2], $4_1, $2_1);
      break block;
     }
     $1_1 = $55($2_1);
    }
    if ($1_1) {
     break block1
    }
    HEAP32[$3_1 + 12 >> 2] = 1;
    $5_1 = $3_1 + 8 | 0;
    $1_1 = $2_1;
   }
   HEAP32[$5_1 >> 2] = $1_1;
   $5(HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $132($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[264832];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[264831];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[264830];
  HEAP32[$0_1 >> 2] = HEAP32[264829];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $133($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $131($0_1, $3_1, $2_1);
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block;
    }
    if (!$2_1) {
     break block1
    }
   }
   $144(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $134($0_1, $1_1) {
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
   $131($0_1, $5_1, $3_1)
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
 
 function $135($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $56($0_1, 1059220, $1_1, $2_1) | 0;
 }
 
 function $136($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $137($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $55(8);
  if (!$1_1) {
   $124();
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1059520;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $138($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1059520;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $139($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $2_1;
 }
 
 function $140($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = 31;
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  if ($1_1 >>> 0 < 16777216) {
   $3_1 = Math_clz32($1_1 >>> 8 | 0);
   $2_1 = ($1_1 >>> 38 - $3_1 & 1 | $3_1 << 1) ^ 62;
  }
  HEAP32[$0_1 + 28 >> 2] = $2_1;
  $4_1 = ($2_1 << 2) + 1059784 | 0;
  $3_1 = 1 << $2_1;
  if (!($3_1 & HEAP32[265049])) {
   HEAP32[$4_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $4_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[265049] = $3_1 | HEAP32[265049];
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
 
 function $141($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1059784 | 0;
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
     (wasm2js_i32$0 = 1060192, wasm2js_i32$1 = HEAP32[265048] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 1060196, wasm2js_i32$1 = HEAP32[265049] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $142($0_1, $1_1) {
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
     if (($0_1 | 0) == HEAP32[265052]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[265050] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $141($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[265053]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[265052]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $141($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[265052] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[265050] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $140($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[265048];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[265048] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1059928 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1059928 | 0;
      $1_1 = HEAP32[$1_1 + 1059936 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[265053] = $0_1;
    $1_1 = HEAP32[265051] + $1_1 | 0;
    HEAP32[265051] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[265052] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[265050] = 0;
    HEAP32[265052] = 0;
   }
   return;
  }
  HEAP32[265052] = $0_1;
  $1_1 = HEAP32[265050] + $1_1 | 0;
  HEAP32[265050] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $143($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $144($0_1, $1_1, $2_1) {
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
 
 function $145($0_1, $1_1, $2_1) {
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
 
 function __wasm_rotr_i32($0_1) {
  return ($0_1 & 255) << 24 | ($0_1 & -256) >>> 8;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 var FUNCTION_TABLE = [null, $22, $87, $23, $65, $66, $51, $90, $91, $2, $12, $58, $61, $62, $63, $57, $75, $69, $72, $73, $133, $134, $135, $136, $137, $138, $139, $127, $128, $129, $130, $122, $123, $132];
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
  "build": $19, 
  "cell_count": $29, 
  "cell_size": $30, 
  "cells": $31, 
  "flying": $32, 
  "flying_count": $34, 
  "forget": $35, 
  "hit": $37, 
  "input": $39, 
  "pick": $40, 
  "step": $41
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var build = retasmFunc.build;
export var cell_count = retasmFunc.cell_count;
export var cell_size = retasmFunc.cell_size;
export var cells = retasmFunc.cells;
export var flying = retasmFunc.flying;
export var flying_count = retasmFunc.flying_count;
export var forget = retasmFunc.forget;
export var hit = retasmFunc.hit;
export var input = retasmFunc.input;
export var pick = retasmFunc.pick;
export var step = retasmFunc.step;
