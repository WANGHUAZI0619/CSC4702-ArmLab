const $=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)];
const meta=[
 ['Junior school · ages 13–15','Follow the joints','Build a paper arm. Predict which joint makes the pen trace a smaller circle.','var(--green)'],
 ['High school / pre-university','Find the coordinates','Use angles, sine and cosine to locate the pen. Check a common mistake at the elbow.','var(--blue)'],
 ['University / professional','Derive the pose','Compose two planar transformations. Read the pen’s position and orientation from the product.','var(--gold)']
];
all('.team').forEach(el=>{
 for(const [name,number] of team){
  const row=document.createElement('span'),student=document.createElement('span'),id=document.createElement('span');
  student.textContent=name;id.textContent=number;
  row.append(student,id);el.append(row);
 }
});
$('cards').innerHTML=meta.map(([level,title,desc,col],k)=>'<a style="--accent:'+col+'" href="#lessons/'+(k+1)+'"><div class="kicker">0'+(k+1)+' &nbsp; '+level+'</div><h3>'+title+'</h3><p>'+desc+'</p><b>Watch &nbsp; 03:12 &nbsp; →</b></a>').join('');
$('level').innerHTML=meta.map((m,k)=>'<button>0'+(k+1)+' &nbsp; '+['Junior','High school','University'][k]+'</button>').join('');
all('#level button').forEach((el,i)=>el.onclick=()=>location.hash='lessons/'+(i+1));
const movie=$('movie'),syn=window.speechSynthesis;
let k=0,spoken=-1,active=-1;
const stamp=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
function stopSpeech(){if(syn&&spoken!==-1)syn.cancel();spoken=-1}
function update(){
 const n=Math.min(23,Math.floor(movie.currentTime/8)||0),j=Math.floor(n/2),cue=lessons[k][j][4+n%2];
 if(n!==active){
  active=n;$('live').textContent=cue;
  all('#chapters button').forEach((el,i)=>el.classList.toggle('active',i===j));
 }
 if(syn&&$('speak').checked&&!movie.paused&&!movie.seeking&&spoken!==n){
  stopSpeech();spoken=n;
  const u=new SpeechSynthesisUtterance(cue);
  const voice=syn.getVoices().filter(v=>v.lang.startsWith('en')).sort((a,b)=>Number(b.localService)-Number(a.localService))[0];
  if(voice)u.voice=voice;u.lang=voice?voice.lang:'en-US';u.rate=Math.min(2,Math.max(1,cue.split(' ').length/18)*movie.playbackRate);
  u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))$('status').textContent='English speech is unavailable on this device. Follow the on-screen captions or open the transcript.'};
  syn.speak(u);
 }
}
function loadLesson(index){
 k=index;stopSpeech();active=-1;movie.pause();
 const url='assets/lesson-'+(k+1)+'.mp4';
 movie.src=url;$('download').href=url;$('download').download='ArmLab-'+(k+1)+'.mp4';
 $('audience').textContent=meta[k][0];$('lessonName').textContent=meta[k][1];$('summary').textContent=meta[k][2];
 all('#level button').forEach((el,i)=>{el.classList.toggle('active',i===k);el.setAttribute('aria-pressed',i===k)});
 $('chapters').innerHTML=lessons[k].map((s,i)=>'<button><span>'+stamp(i*16)+'</span>'+s[0]+'</button>').join('');
 all('#chapters button').forEach((el,i)=>el.onclick=()=>{movie.currentTime=i*16;movie.play().catch(()=>{});update()});
 $('transcript').innerHTML=lessons[k].map((s,i)=>'<b>'+stamp(i*16)+' &nbsp; '+s[0]+'</b><p>'+s[4]+' '+s[5]+'</p>').join('');
 update();
}
if(!syn)$('speakLabel').hidden=true;
$('speak').onchange=()=>{stopSpeech();movie.volume=$('speak').checked?.18:1;update()};
for(const event of ['playing','seeked','timeupdate','loadedmetadata'])movie.addEventListener(event,update);
for(const event of ['pause','seeking','ended'])movie.addEventListener(event,stopSpeech);
movie.onerror=()=>{$('status').textContent='If this device cannot decode VP9 in MP4, open the project in desktop Chrome or Edge. The full lesson is also available in the transcript.'};
let trail=[];
function draw(record=true){
 const p=pose(+$('a').value,+$('b').value);
 if(record&&$('path').checked){trail.push(p);if(trail.length>800)trail.shift()}
 $('plot').innerHTML=art(p,false,$('path').checked?trail:[],$('reach').checked);
 $('plot').setAttribute('aria-label','Tip at '+fmt(p.x)+', '+fmt(p.y)+' centimetres. Heading '+p.heading+' degrees.');
 for(const id of ['a','b'])$(id+'v').textContent=p[id]+'°';
 $('x').textContent=fmt(p.x);$('y').textContent=fmt(p.y);$('phi').textContent=p.heading+'°';
 $('distance').textContent=p.distance<=.05?'★ Target reached! Try another pose.':fmt(p.distance)+' cm from the star';
 $('matrix').innerHTML=p.matrix.map(v=>'<span>'+fmt(v,3)+'</span>').join('');
 $('calc').textContent='The elbow is at ('+fmt(p.ex)+', '+fmt(p.ey)+') cm. The second link adds ('+fmt(3*p.c)+', '+fmt(3*p.s)+') cm. The pen is '+fmt(Math.hypot(p.x,p.y))+' cm from the shoulder.';
}
for(const id of ['a','b'])$(id).oninput=()=>draw();
$('path').onchange=$('erase').onclick=()=>{trail=[];draw()};
$('reach').onchange=()=>draw(false);
all('[data-pose]').forEach(el=>el.onclick=()=>{trail=[];[$('a').value,$('b').value]=el.dataset.pose.split(',');draw()});
all('#answers button').forEach((el,i)=>el.onclick=()=>{$('feedback').textContent=['Try again. The elbow turns clockwise, so the two links do not point in the same direction.','Correct. The first link goes 4 cm up. The second points at 0° and adds 3 cm to the right.','Check which coordinate comes first. The 4 cm link points up, so it contributes to y.'][i]});
let raf;
function replay(){
 cancelAnimationFrame(raf);let t0=performance.now();
 function tick(t){const u=Math.min(1,Math.max(0,(t-t0)/2800)),m=.5-.5*Math.cos(Math.PI*u);$('heroSVG').innerHTML=art(pose(30*m,60*m),true);if(u<1)raf=requestAnimationFrame(tick)}
 tick(t0);
}
$('replay').onclick=replay;
function route(){
 const [hash,num]=location.hash.slice(1).split('/'),id=['lessons','lab','about'].includes(hash)?hash:'home';
 movie.pause();stopSpeech();cancelAnimationFrame(raf);
 all('main section').forEach(el=>el.hidden=el.id!==id);
 all('nav a').forEach(el=>el.classList.toggle('active',el.hash==='#'+id));
 if(id==='lessons')loadLesson(['1','2','3'].includes(num)?Number(num)-1:0);
 if(id==='home'){if(matchMedia('(prefers-reduced-motion: reduce)').matches)$('heroSVG').innerHTML=art(pose(30,60),true);else replay()}
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);draw();route();
