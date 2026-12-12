/* Numbered (Vancouver-style) citations. Tapping, hovering over or focusing a number shows the author and year;
   tapping that box opens the reference list entry. Without scripts the number is a plain link to the entry. */
(function(){
  "use strict";
  var triggers=[].slice.call(document.querySelectorAll(".cite>sup>a"));
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
  var pop=document.createElement("span");
  pop.id="cite-pop";pop.className="cite-pop";pop.hidden=true;
  pop.innerHTML='<span class="cite-box"><a class="cite-go" href="#"><span class="cite-name"></span><span class="cite-hint"></span></a></span>';
  document.body.appendChild(pop);
  var goLink=pop.querySelector("a"),nameEl=pop.querySelector(".cite-name"),hintEl=pop.querySelector(".cite-hint");
  var cur=null,mode=null,timer=null,quiet=false;
  function wrapOf(a){return a.closest(".cite");}
  function openAncestors(el){for(var d=el.closest("details");d;d=d.parentElement&&d.parentElement.closest("details"))d.open=true;}
  function scrollTo(el){el.scrollIntoView({block:"center",behavior:reduce?"auto":"smooth"});}
  function focusQuietly(el){quiet=true;try{el.focus({preventScroll:true});}catch(_){}quiet=false;}
  function place(a){
    var w=wrapOf(a);
    pop.classList.remove("above");pop.style.left="0px";
    var r=w.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;
    var vw=document.documentElement.clientWidth,vh=Math.min(window.innerHeight,document.documentElement.clientHeight);
    var left=Math.max(8,Math.min(r.left+r.width/2-pw/2,vw-pw-8));
    pop.style.left=(left-r.left)+"px";
    if(r.bottom+ph+12>vh&&r.top>ph+12)pop.classList.add("above");
  }
  function open(a,m){
    clearTimeout(timer);
    if(cur&&cur!==a)cur.setAttribute("aria-expanded","false");
    cur=a;mode=m;
    wrapOf(a).appendChild(pop);
    nameEl.textContent=a.getAttribute("data-label");
    hintEl.textContent="Go to reference "+a.textContent+" ↓";
    goLink.setAttribute("href",a.getAttribute("href"));
    pop.hidden=false;
    a.setAttribute("aria-expanded","true");
    place(a);
  }
  function close(){
    clearTimeout(timer);
    if(cur)cur.setAttribute("aria-expanded","false");
    pop.hidden=true;cur=null;mode=null;
    if(pop.parentNode!==document.body)document.body.appendChild(pop);
  }
  function jump(id,from){
    var li=document.getElementById(id);if(!li)return;
    openAncestors(li);
    var back=li.querySelector(".back");
    if(back&&from){back.setAttribute("href","#"+from.id);li.__from=from;}
    scrollTo(li);
    li.classList.add("flash");clearTimeout(li.__t);
    li.__t=setTimeout(function(){li.classList.remove("flash");},2600);
    li.setAttribute("tabindex","-1");focusQuietly(li);
  }
  triggers.forEach(function(a){
    var w=wrapOf(a);
    a.setAttribute("role","button");a.setAttribute("aria-haspopup","true");
    a.setAttribute("aria-expanded","false");a.setAttribute("aria-controls","cite-pop");
    a.addEventListener("click",function(e){
      e.preventDefault();
      if(cur===a&&mode==="pinned")close();else open(a,"pinned");
    });
    a.addEventListener("keydown",function(e){if(e.key===" "){e.preventDefault();a.click();}});
    w.addEventListener("pointerenter",function(e){
      if(e.pointerType!=="mouse")return;
      clearTimeout(timer);
      if(cur===a&&mode==="pinned")return;
      open(a,"hover");
    });
    w.addEventListener("pointerleave",function(e){
      if(e.pointerType!=="mouse")return;
      if(cur===a&&mode==="hover")timer=setTimeout(close,160);
    });
    a.addEventListener("focus",function(){
      if(quiet)return;
      var kb=false;try{kb=a.matches(":focus-visible");}catch(_){}
      if(kb&&!(cur===a&&mode==="pinned"))open(a,"focus");
    });
    w.addEventListener("focusout",function(e){
      if(mode==="focus"&&cur===a&&!w.contains(e.relatedTarget))close();
    });
  });
  goLink.addEventListener("click",function(e){
    e.preventDefault();
    var a=cur;if(!a)return;
    var id=a.getAttribute("href").slice(1);
    close();jump(id,a);
  });
  [].forEach.call(document.querySelectorAll(".article-references .back"),function(b){
    b.addEventListener("click",function(e){
      e.preventDefault();
      var li=b.closest("li");
      var a=li.__from||document.getElementById(b.getAttribute("href").slice(1));
      if(!a)return;
      scrollTo(a);focusQuietly(a);
    });
  });
  document.addEventListener("click",function(e){
    if(cur&&!wrapOf(cur).contains(e.target))close();
  });
  document.addEventListener("keydown",function(e){
    if(e.key!=="Escape"||!cur)return;
    var a=cur,inside=wrapOf(a).contains(document.activeElement);
    close();
    if(inside)focusQuietly(a);
  });
  window.addEventListener("resize",close);
  /* Links to a section or reference inside a closed disclosure open it first. */
  function fromHash(){
    var id=decodeURIComponent(location.hash.slice(1));
    var el=id&&document.getElementById(id);
    if(el&&el.closest("details")){openAncestors(el);scrollTo(el);}
  }
  window.addEventListener("hashchange",fromHash);fromHash();
  document.addEventListener("click",function(e){
    var link=e.target.closest&&e.target.closest('a.glance-link, .glance a');
    if(!link)return;
    var el=document.getElementById(link.getAttribute("href").slice(1));
    if(el){e.preventDefault();openAncestors(el);scrollTo(el);}
  });
  window.addEventListener("beforeprint",function(){
    [].forEach.call(document.querySelectorAll("#principles,#references"),function(d){d.open=true;});
  });
})();
