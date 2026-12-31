/* A phone's Share button sends the page's "canonical" address, not the one in the address bar. These courses
   move between pages with the part after "#", so keep that part on the canonical address. Otherwise a shared
   topic link arrives as the course's front page. */
(function(){
 "use strict";
 var link=document.querySelector('link[rel="canonical"]');
 if(!link)return;
 var base=link.href.split("#")[0];
 function update(){link.href=base+(location.hash.length>1?location.hash:"");}
 addEventListener("hashchange",update);
 addEventListener("popstate",update);
 // Some screens change the address without firing either event.
 ["pushState","replaceState"].forEach(function(name){
  var original=history[name];
  history[name]=function(){var result=original.apply(this,arguments);update();return result;};
 });
 update();
})();
