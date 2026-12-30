/* Wind lines behind the opening sentence. Decoration only: this is not weather data. */
(function(){
var box=document.querySelector(".wind");if(!box)return;
var cv=box.querySelector("canvas"),c=cv.getContext("2d"),still=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var W,H,R,P=[],mx=-9999,my=-9999,pull=0,t=0,seen=false,raf=0,BG="6,26,48",COL=["#1c6a86","#2f927f","#7cc3a6","#dff3ea"];
function born(p){p.x=Math.random()*W;p.y=Math.random()*H;p.life=60+Math.random()*140;return p;}
function size(){var w=box.clientWidth,h=box.clientHeight;if(w===W&&Math.abs(h-H)<90)return;W=w;H=h;R=Math.min(window.devicePixelRatio||1,2);cv.width=W*R;cv.height=H*R;c.setTransform(R,0,0,R,0,0);c.fillStyle="rgb("+BG+")";c.fillRect(0,0,W,H);
 var n=Math.round(Math.min(1100,W*H/1100));P=[];for(var i=0;i<n;i++)P.push(born({}));}
function flow(x,y){var u=x/520,v=y/520,a=Math.sin(u*1.7+t*.12)*1.1+Math.cos(v*2.3-t*.09)*1.0+Math.sin((u+v)*1.3+t*.05)*.7-.35;
 var s=1.1+.7*Math.sin(u*2.1-v*1.4+t*.1),vx=Math.cos(a)*s,vy=Math.sin(a)*s;
 if(pull>.01){var dx=x-mx,dy=y-my,d=Math.sqrt(dx*dx+dy*dy)+1,k=pull*Math.exp(-d/150)*4.2;vx+=(-dy/d)*k+dx/d*k*.25;vy+=(dx/d)*k+dy/d*k*.25;}
 return [vx,vy];}
function frame(){t+=.016;c.fillStyle="rgba("+BG+",.045)";c.fillRect(0,0,W,H);c.lineWidth=1.25;c.lineCap="round";
 var L=[[],[],[],[]];
 P.forEach(function(p){var f=flow(p.x,p.y),x=p.x+f[0]*1.5,y=p.y+f[1]*1.5,s=Math.sqrt(f[0]*f[0]+f[1]*f[1]);L[s<.9?0:s<1.45?1:s<2.1?2:3].push(p.x,p.y,x,y);p.x=x;p.y=y;if(--p.life<0||x<-10||y<-10||x>W+10||y>H+10)born(p);});
 L.forEach(function(l,i){c.strokeStyle=COL[i];c.beginPath();for(var j=0;j<l.length;j+=4){c.moveTo(l[j],l[j+1]);c.lineTo(l[j+2],l[j+3]);}c.stroke();});}
function loop(){raf=0;if(!seen||document.hidden)return;frame();raf=requestAnimationFrame(loop);}
function start(){if(!raf&&!still)raf=requestAnimationFrame(loop);}
size();if(still){for(var i=0;i<140;i++)frame();}
window.addEventListener("resize",function(){size();if(still)for(var i=0;i<140;i++)frame();});
document.addEventListener("visibilitychange",start);
new IntersectionObserver(function(e){seen=e[0].isIntersecting;start();}).observe(box);
function at(e){var b=box.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;pull=1;}
box.addEventListener("pointermove",at);box.addEventListener("pointerdown",at);box.addEventListener("pointerleave",function(){pull=0;});
})();
