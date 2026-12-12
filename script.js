var GREETINGS=[
['English','Hello','Welcome to programming'],['Hindi','Namaste','Programming mein swagat hai'],['Urdu','Assalamu Alaikum','Programming mein khush amdeed'],
['Telugu','Namaskaram','Programming ki swagatam'],['Tamil','Vanakkam','Programming ulagirkku varaverkkirom'],['Spanish','Hola','Bienvenido a la programacion'],
['French','Bonjour','Bienvenue dans la programmation'],['German','Hallo','Willkommen beim Programmieren'],['Italian','Ciao','Benvenuto nella programmazione'],
['Portuguese','Ola','Bem-vindo a programacao'],['Russian','Privet','Dobro pozhalovat v programmirovanie'],['Japanese','Konnichiwa','Puroguramingu e yokoso'],
['Korean','Annyeonghaseyo','Peurogeuraeming e osin geos-eul hwanyeonghamnida'],['Chinese','Ni hao','Huan ying lai dao bian cheng'],
['Arabic','Marhaba','Ahlan bik fi al-barmaja'],['Turkish','Merhaba','Programlamaya hos geldiniz'],['Dutch','Hallo','Welkom bij programmeren'],
['Swedish','Hej','Valkommen till programmering'],['Polish','Czesc','Witamy w programowaniu'],['Greek','Geia sou','Kalos irthes ston programmatismo'],
['Bengali','Nomoskar','Programming e shagotom'],['Marathi','Namaskar','Programming madhe swagat ahe'],['Kannada','Namaskara','Programming ge swagata'],
['Malayalam','Namaskaram','Programming ilekku swagatham']];
var idx=0,timer=null,currentText='';
function $(id){return document.getElementById(id)}
GREETINGS.forEach(function(g,i){
 var o=document.createElement('option');o.value=i;o.textContent=g[0];$('lang').appendChild(o);
 var b=document.createElement('button');b.textContent=g[0];b.onclick=function(){idx=i;$('lang').value=i;say()};b.id='lb'+i;$('langBtns').appendChild(b);
});
function say(){
 var name=$('name').value.trim();
 if(!name){$('msg').textContent='Type a name first — or leave it as World.';name='World';$('name').value='World'}
 else $('msg').textContent='';
 var g=GREETINGS[idx];currentText=g[1]+', '+name+'!';
 $('sub').textContent=g[0]+' · '+g[2]+', '+name+'.';
 GREETINGS.forEach(function(_,i){$('lb'+i).className=i===idx?'on':''});
 clearInterval(timer);var pos=0;$('typed').textContent='';
 timer=setInterval(function(){pos++;$('typed').textContent=currentText.slice(0,pos);if(pos>=currentText.length)clearInterval(timer)},55);
}
$('say').onclick=say;
$('lang').onchange=function(){idx=+$('lang').value;say()};
$('name').addEventListener('keydown',function(e){if(e.key==='Enter')say()});
$('random').onclick=function(){var n;do{n=Math.floor(Math.random()*GREETINGS.length)}while(n===idx);idx=n;$('lang').value=n;say();burst(70)};
$('copy').onclick=function(){
 function done(){$('msg').textContent='Copied: '+currentText}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(currentText).then(done,function(){$('msg').textContent='Copy failed — select the greeting manually.'})}
 else{$('msg').textContent='Clipboard not available in this browser context.'}
};
/* confetti */
var cv=$('confetti'),ctx=cv.getContext('2d'),parts=[],raf=null;
function resize(){cv.width=innerWidth;cv.height=innerHeight}addEventListener('resize',resize);resize();
function burst(n){
 var colors=['#ffd23f','#ef4444','#3b82f6','#22c55e','#f97316'];
 for(var i=0;i<n;i++)parts.push({x:Math.random()*cv.width,y:-10-Math.random()*120,w:6+Math.random()*7,h:8+Math.random()*8,vy:2+Math.random()*3.5,vx:-1.5+Math.random()*3,rot:Math.random()*6.28,vr:-.1+Math.random()*.2,c:colors[i%colors.length]});
 if(!raf)tick();
}
function tick(){
 ctx.clearRect(0,0,cv.width,cv.height);
 parts=parts.filter(function(p){return p.y<cv.height+30});
 parts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.c;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore()});
 raf=parts.length?requestAnimationFrame(tick):(ctx.clearRect(0,0,cv.width,cv.height),null);
}
$('party').onclick=function(){burst(140)};
document.addEventListener('click',function(e){if(e.target.tagName==='BUTTON'||e.target.tagName==='INPUT'||e.target.tagName==='SELECT')return;burst(35)});
function theme(c){document.body.className=c;localStorage.setItem('tousi116theme',c)}
$('tYellow').onclick=function(){theme('')};$('tDark').onclick=function(){theme('dark')};
$('tBlue').onclick=function(){theme('blue')};$('tGreen').onclick=function(){theme('green')};
theme(localStorage.getItem('tousi116theme')||'');
say();
