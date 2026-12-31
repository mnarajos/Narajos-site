/* Shared navigation behaviour for the public Narajos pages.
 * Keep the native <details> control accessible for touch, pointer and keyboard.
 */
(function(){
 "use strict";
 var header=document.querySelector(".topbar .topbar-inner");
 if(!header)return;
 // Key Stage 3 pages carry a slim course bar like the other courses: home, course name and
 // dictionary. The Learning Tools and Teaching Tools menus stay on the site's own pages.
 // The Years 7 to 11 lesson pages and the year lists (Science by year) carry the same bar.
 // The keystone logo and course name lead to the course front, as in the GCSE, A-level and
 // Human Biology apps.
 var onKs3=location.pathname.indexOf("/ks3/")===0;
 // So does every other page inside a course (Independent Practice, Challenge and so on),
 // marked by the course link in its header.
 var link=header.querySelector("a.narajos-course");
 var names={"/alevel/":"AQA A-level Biology","/gcse/":"GCSE Science","/human-biology/":"Human Biology","/ocr-biology-a/":"OCR A-level Biology A"};
 var own=link&&names[link.getAttribute("href")]?[names[link.getAttribute("href")],link.getAttribute("href")]:null;
 var courseBar=onKs3||location.pathname.indexOf("/science-catch-up/")===0||!!own;
 var keystone='<svg class="course-brand-logo" viewBox="4 12 92 60" aria-hidden="true" focusable="false"><path class="lg-arch" stroke-width="2.6" stroke-linejoin="round" d="M6 70 A44 44 0 0 1 7.7 57.9 L28 65.1 A22.5 22.5 0 0 0 27.5 70 ZM92.3 57.9 A44 44 0 0 1 94 70 L72.5 70 A22.5 22.5 0 0 0 72 65.1 ZM9.5 52.8 A44 44 0 0 1 14.4 44.1 L31.1 57.9 A22.5 22.5 0 0 0 29.9 60 ZM85.6 44.1 A44 44 0 0 1 90.5 52.8 L70.2 60 A22.5 22.5 0 0 0 69 57.9 ZM17.8 40 A44 44 0 0 1 25.1 33.8 L36.2 52.2 A22.5 22.5 0 0 0 34.5 53.7 ZM74.9 33.8 A44 44 0 0 1 82.2 40 L65.5 53.7 A22.5 22.5 0 0 0 63.8 52.2 Z"/><path fill="#F97316" stroke="#F97316" stroke-width="2.6" stroke-linejoin="round" d="M26.6 21 Q50 13 73.4 21 L61.6 48 L38.4 48 Z"/><circle cx="42.4" cy="38.6" r="5.2" fill="none" stroke="#fff" stroke-width="3.9"/><path d="M46.3 35.1 L58 24.6" stroke="#fff" stroke-width="3.9" stroke-linecap="round"/><path d="M53.2 28.8 l2.9 3.3" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M56.7 25.8 l2.9 3.3" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>';
 function showCourse(){
  var year=Number(document.documentElement.dataset.catchupYear||new URLSearchParams(location.search).get("year"));
  var course=own?own:onKs3||(year&&year<=8)?["KS3 Science","/ks3/"]:year||location.pathname.indexOf("/science-catch-up/lesson/")===0||new URLSearchParams(location.search).has("topic")?["GCSE Science","/gcse/"]:["Science by year","/science-catch-up/"];
  var start=header.querySelector(".narajos-header-start");
  var home=header.querySelector("a.narajos-home");
  if(!start){start=document.createElement("div");start.className="narajos-header-start";header.prepend(start);}
  var brand=start.querySelector("a.course-brand");
  if(!brand){
   var old=start.querySelector("a.narajos-course");
   if(old)old.remove();
   brand=document.createElement("a");
   brand.className="course-brand";
   brand.innerHTML=keystone+'<span class="course-brand-text"><span class="eyebrow">Narajos Keystone</span><span data-course-name></span></span>';
   start.prepend(brand);
   if(home)start.after(home);
   header.classList.add("course-bar");
  }
  brand.href=course[1];
  brand.querySelector("[data-course-name]").textContent=course[0];
  if(location.pathname===course[1]&&!location.search)brand.setAttribute("aria-current","page");else brand.removeAttribute("aria-current");
 }
 if(courseBar){showCourse();document.addEventListener("narajos:catchup-year",showCourse);}
 if(onKs3&&!header.querySelector(".header-dictionary")){
  var dict=document.createElement("a");
  dict.className="header-dictionary";
  dict.href="/dictionary/?course=ks3";
  dict.setAttribute("aria-label","Science Dictionary");
  dict.title="Science Dictionary";
  dict.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V5.5"/><path d="M8.5 7h7M8.5 10h4"/><circle cx="14" cy="14.2" r="2.6"/><path d="M16 16.2l2.2 2.2"/></svg>';
  header.append(dict);
 }
 if(courseBar)return;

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
   <div class="site-dropdown"><a href="/teacher/">Retrieval questions</a><a href="/teaching/focused-writing/">Science writing practice</a></div></details>`;
 header.append(nav);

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
