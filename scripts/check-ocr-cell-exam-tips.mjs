import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const sources={microscopy:'H420/02, June 2025, Q16',eukaryotic:'H420/01, June 2024, Q21',prokaryotic:'H420/01, June 2025, Q16'};
for(const [slug,source] of Object.entries(sources)){
 const context={window:{}};
 vm.runInNewContext(readFileSync('public/ocr-biology-a/cells/'+slug+'/exam-tips.js','utf8'),context);
 const {OcrExamTraps:data,OcrExamTrapKey:key}=context.window;
 assert(data[key]?.length,slug+': no OCR exam tip');
 for(const q of data[key]){
  assert(q.exam&&q.ask&&q.hint&&q.why&&q.write&&q.from,slug+': missing question or feedback');
  assert.equal(q.opts.length,4,slug+': expected four options');
  assert.equal(q.fb.length,q.opts.length,slug+': feedback count');
  assert(q.a>=0&&q.a<q.opts.length,slug+': answer index');
  assert(q.from.includes(source),slug+': source not identified');
 }
 assert(!/\bAQA\b|\b740[12]\b/i.test(JSON.stringify(data)),slug+': AQA-specific wording');
 console.log(slug+': OCR exam tip answer, feedback and source checked.');
}
