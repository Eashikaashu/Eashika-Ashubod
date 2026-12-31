/* Light and dark mode. Light is the first look; a visitor's choice is remembered in their browser. */
(function(){
/* The old CV link opens this site through htmlpreview, where the menu links break. Send those visitors to the same page on ashubod.com. */
if(location.hostname==="htmlpreview.github.io"){var page=(location.search.match(/\/Eashika-Ashubod\/blob\/main\/([\w-]+)\.html/)||[])[1]||"";location.replace("https://www.ashubod.com/"+(page==="index"?"":page));return;}
var root=document.documentElement,KEY="theme";
function read(){try{return localStorage.getItem(KEY)==="dark"?"dark":"light";}catch(e){return "light";}}
function paint(mode){root.setAttribute("data-theme",mode);var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=mode==="dark"?"#0b1622":"#ffffff";}
paint(read());
document.addEventListener("DOMContentLoaded",function(){
 var bar=document.querySelector(".top .wrap");if(!bar)return;
 var b=document.createElement("button");b.type="button";b.className="mode";
 b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="moon" d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></g></svg>';
 function label(){var t=root.getAttribute("data-theme")==="dark"?"Switch to light mode":"Switch to dark mode";b.setAttribute("aria-label",t);b.title=t;}
 label();
 b.addEventListener("click",function(){var next=root.getAttribute("data-theme")==="dark"?"light":"dark";paint(next);try{localStorage.setItem(KEY,next);}catch(e){}label();});
 bar.appendChild(b);
 window.addEventListener("storage",function(e){if(e.key===KEY){paint(read());label();}});
 window.addEventListener("pageshow",function(e){if(e.persisted){paint(read());label();}});
});
})();
