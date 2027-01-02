// Applies the reviewed OCR Reteach explanations on top of the generated lesson copies (issue #1974).
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const overlay=JSON.parse(readFileSync('data/ocr-biology-a/reteach-overlay.json','utf8'));
export function reteach(path,text){
  for(const [before,after] of overlay[path]||[]){
    assert.equal(text.split(before).length,2,`Reteach overlay no longer fits ${path}`);
    text=text.replace(before,()=>after);
  }
  return text;
}
