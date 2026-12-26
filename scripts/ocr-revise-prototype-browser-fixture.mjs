// Serves the experimental shell only to the test browser. The banks include
// unconfirmed material and must never be copied to the public site as-is.
export async function servePrototype(page,fixture,{questionHook=false}={}) {
 await page.route('**/ocr-biology-a/engine-prototype/**',async route=>{
  const path=new URL(route.request().url()).pathname;
  if(path.endsWith('/questions.js'))return route.fulfill({contentType:'text/javascript',body:fixture.questions});
  if(path.endsWith('/photos.js'))return route.fulfill({contentType:'text/javascript',body:fixture.photoScript});
  let html=fixture.html;
  if(questionHook){
   const marker='if(window.name==="kstest")window.__k={';
   if(!html.includes(marker))throw Error('Missing original test hook');
   const hook='ocrStart:function(id,i){var c=DATA.a2.byId[id];if(!c||!c.qs[i])return false;startLesson("a2",c,c.qs[i],true);return true;},';
   html=html.replace(marker,marker+hook);
  }
  return route.fulfill({contentType:'text/html',body:html});
 });
}
