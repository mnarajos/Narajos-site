/* Shared navigation behaviour for the public Narajos pages.
 * Keep the native <details> control accessible for touch, pointer and keyboard.
 */
(function(){
 "use strict";
 var footer=document.querySelector("footer.footer .footer-inner");
 if(footer){
  var footerLinks=footer.querySelector(".footer-links, .school-footer-links");
  if(!footerLinks){
   footerLinks=document.createElement("nav");
   footerLinks.className="footer-links";
   footerLinks.setAttribute("aria-label","Footer navigation");
   var privacy=footer.querySelector('a[href="/privacy/"]');
   if(privacy)footerLinks.append(privacy);
   footer.append(footerLinks);
  }
  [["/terms/","Terms of Use"],["/about/","About"],["/about/#feedback","Feedback & Suggestions"]].forEach(function(item){
   if(footer.querySelector('a[href="'+item[0]+'"]'))return;
   var link=document.createElement("a");
   link.href=item[0];
   link.textContent=item[1];
   footerLinks.append(link);
  });
 }
 var header=document.querySelector(".topbar .topbar-inner");
 if(!header)return;
 var nav=document.createElement("nav");
 nav.className="site-nav";
 nav.setAttribute("aria-label","Main navigation");
 nav.innerHTML=`
  <details><summary>Learning Tools</summary>
   <div class="site-dropdown">
    <div class="site-dropdown-group" role="group" aria-labelledby="nav-courses">
     <p id="nav-courses">Courses</p>
     <a href="/ks3/">KS3 Science</a><a href="/gcse/">GCSE Science</a><a href="/alevel/">A-level Biology</a><a href="/human-biology/">Human Biology</a>
    </div>
    <div class="site-dropdown-group">
     <a href="/teaching/simulations/">Models and simulations</a>
     <a href="/dictionary/">Science Dictionary</a>
    </div>
    <div class="site-dropdown-group" role="group" aria-labelledby="nav-years">
     <p id="nav-years">Browse by year</p>
     <div class="site-year-links"><a href="/science-catch-up/?year=7">Year 7</a><a href="/science-catch-up/?year=8">Year 8</a><a href="/science-catch-up/?year=9">Year 9</a><a href="/science-catch-up/?year=10">Year 10</a><a href="/science-catch-up/?year=11">Year 11</a></div>
    </div>
   </div>
  </details>
  <details class="teacher-menu"><summary>Teaching Tools</summary>
   <div class="site-dropdown"><a href="/teacher/">Retrieval Questions</a><a href="/teaching/focused-writing/">Science writing practice</a></div></details>`;
 header.append(nav);
 if(location.pathname.indexOf("/ks3/")===0&&!header.querySelector(".header-dictionary")){
  var dict=document.createElement("a");
  dict.className="header-dictionary";
  dict.href="/dictionary/?course=ks3";
  dict.setAttribute("aria-label","Science Dictionary");
  dict.title="Science Dictionary";
  dict.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V5.5"/><path d="M8.5 7h7M8.5 10h4"/><circle cx="14" cy="14.2" r="2.6"/><path d="M16 16.2l2.2 2.2"/></svg>';
  header.append(dict);
 }

 function showCurrentPage(){
  var pathname=location.pathname;
  var section=pathname;
  var params=new URLSearchParams(location.search);
  if(pathname==="/science-catch-up/" && params.has("year")){
   section=pathname+"?year="+params.get("year");
  }else if(pathname.startsWith("/science-catch-up/lesson/") || (pathname==="/science-catch-up/" && params.has("topic"))){
   section="/gcse/";
  }
  nav.querySelectorAll(".site-section-current").forEach(function(menu){menu.classList.remove("site-section-current");});
  nav.querySelectorAll("[aria-current]").forEach(function(link){link.removeAttribute("aria-current");});
  var pageLinks=Array.from(nav.querySelectorAll(".site-dropdown a"));
  var current=pageLinks.find(function(link){return link.pathname+link.search+link.hash===section;});
  if(!current)current=pageLinks.find(function(link){return !link.search&&!link.hash&&section.startsWith(link.pathname);});
  if(!current){
   if(section==="/science-catch-up/")nav.querySelector("details").classList.add("site-section-current");
   return;
  }
  current.closest("details").classList.add("site-section-current");
  current.setAttribute("aria-current",current.pathname+current.search===pathname+location.search?"page":"location");
 }
 showCurrentPage();
 document.addEventListener("narajos:catchup-year",showCurrentPage);
 var menus=Array.from(nav.querySelectorAll("details"));
 if(!menus.length)return;
 function closeOthers(keep){
  menus.forEach(function(menu){if(menu!==keep)menu.open=false;});
 }
 function fitOpenMenu(){
  var open=menus.find(function(menu){return menu.open;});
  if(!open)return;
  var dropdown=open.querySelector(".site-dropdown");
  if(!dropdown)return;
  var viewport=window.visualViewport;
  var bottom=viewport?viewport.offsetTop+viewport.height:window.innerHeight;
  dropdown.style.setProperty("--dropdown-available",Math.max(0,bottom-dropdown.getBoundingClientRect().top-8)+"px");
 }
 menus.forEach(function(menu){
  menu.addEventListener("toggle",function(){if(menu.open){closeOthers(menu);fitOpenMenu();}});
 });
 window.addEventListener("resize",fitOpenMenu);
 window.addEventListener("scroll",fitOpenMenu);
 if(window.visualViewport)window.visualViewport.addEventListener("resize",fitOpenMenu);
 document.addEventListener("pointerdown",function(event){
  if(!event.target.closest(".site-nav details"))closeOthers(null);
 });
 document.addEventListener("focusin",function(event){
  if(!event.target.closest(".site-nav details"))closeOthers(null);
 });
 document.addEventListener("keydown",function(event){
  if(event.key!=="Escape")return;
  var expanded=menus.find(function(menu){return menu.open;});
  if(!expanded)return;
  event.preventDefault();
  closeOthers(null);
  var trigger=expanded.querySelector("summary");
  if(trigger)trigger.focus();
 });
 nav.addEventListener("click",function(event){
  if(event.target.closest(".site-dropdown a"))closeOthers(null);
 });
 window.addEventListener("pageshow",function(){closeOthers(null);});
})();
