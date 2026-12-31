// The A-level questions are kept by topic in public/alevel/questions/. This puts them back into the text of
// public/alevel/index.html, lesson by lesson, so that a check can read a lesson and its questions in one place.
import {readFileSync} from 'node:fs';

const root=new URL('../public/alevel/',import.meta.url);
export const QUESTION_TOPICS=['a1','a2','a3','a4','a5','a6','a7','a8','p3s','p3e','p3w'];

/* {lesson id: [question lines]} for one topic, in file order. */
export function questionLines(topic){
 const sets={};let id='';
 for(const line of readFileSync(new URL(`questions/${topic}.js`,root),'utf8').split('\n')){
  const open=/^ ([a-z0-9]+):\[$/.exec(line);
  if(open){id=open[1];if(sets[id])throw Error(`${topic}.js lists ${id} twice`);sets[id]=[];}
  else if(line===' ],')id='';
  else if(id)sets[id].push(line);
 }
 return sets;
}
export function alevelSource(){
 const out=[];let topic='',id='',sets=null;const used=new Set();
 for(const line of readFileSync(new URL('index.html',root),'utf8').split('\n')){
  const start=/^DATA\.(\w+)=\{/.exec(line);if(start){topic=start[1];sets=questionLines(topic);}
  const lesson=/^ \{id:"([a-z0-9]+)"/.exec(line);if(lesson)id=lesson[1];
  const slot=topic&&/^  qs:\[(\]\}.*)$/.exec(line);
  if(slot){
   if(!sets[id])throw Error(`questions/${topic}.js has no questions for ${id}`);
   out.push('  qs:[',...sets[id],'  '+slot[1]);used.add(topic+'-'+id);
  }else out.push(line);
 }
 for(const t of QUESTION_TOPICS)for(const lesson of Object.keys(questionLines(t)))if(!used.has(t+'-'+lesson))throw Error(`questions/${t}.js has questions for ${lesson}, which is not a lesson in index.html`);
 return out.join('\n');
}
