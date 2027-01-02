/* Home page: types each role under the name, clears it, then types the next one. */
(function(){
var el=document.querySelector(".roles .now");if(!el)return;
var box=el.parentNode,roles=box.getAttribute("data-roles").split("|");
if(matchMedia("(prefers-reduced-motion: reduce)").matches){el.textContent=roles.join(", ");return;}
var n=0,i=roles[0].length,clearing=true;
box.classList.add("typing");
function step(){
 var w=roles[n],wait;
 if(clearing){i--;wait=28;if(i<=0){i=0;clearing=false;n=(n+1)%roles.length;wait=350;}}
 else{i++;wait=65;if(i>=w.length){clearing=true;wait=2200;}}
 el.textContent=(i===0?"":w.slice(0,i));
 setTimeout(step,wait);
}
setTimeout(step,2200);
})();
