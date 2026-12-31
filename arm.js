const rad=Math.PI/180;
function pose(a,b){
 const t=a*rad,u=(a+b)*rad,c=Math.cos(u),s=Math.sin(u),ex=4*Math.cos(t),ey=4*Math.sin(t);
 const x=ex+3*c,y=ey+3*s;
 return {a,b,ex,ey,x,y,c,s,heading:a+b,matrix:[c,-s,x,s,c,y,0,0,1],distance:Math.hypot(x-2*Math.sqrt(3),y-5)};
}
function fmt(v,n=2){return (Math.abs(v)<0.5*10**-n?0:v).toFixed(n)}
function art(p,hero=false,trail=[],reach=false){
 const X=hero?99:275,Y=hero?349:275,U=hero?49:34,W=hero?500:550,H=hero?414:550;
 const g='#63ebbd',b='#75baff',y='#ffd16b',d='#091c28',sub='#91b4c4';
 const pt=(x,v)=>[X+x*U,Y-v*U],O=pt(0,0),E=pt(p.ex,p.ey),P=pt(p.x,p.y),T=pt(2*Math.sqrt(3),5);
 const line=(o,q,c,w=1,extra='')=>'<line x1="'+o[0]+'" x2="'+q[0]+'" y1="'+o[1]+'" y2="'+q[1]+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+extra+'/>';
 const circle=([cx,cy],r,fill,stroke='none',l=1)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+l+'"/>';
 const label=(x,v,t,c=sub,size=14,anchor='middle')=>'<text x="'+x+'" y="'+v+'" fill="'+c+'" font-size="'+size+'" font-family="Arial,sans-serif" text-anchor="'+anchor+'">'+t+'</text>';
 let s='';
 for(let i=-8;i<=8;i++){
  let [x,v]=pt(i,i);
  if(x>=0&&x<=W)s+=line([x,0],[x,H],i?'#1a3b4c':'#456576',i?1:1.6);
  if(v>=0&&v<=H)s+=line([0,v],[W,v],i?'#1a3b4c':'#456576',i?1:1.6);
  if(!hero&&i&&i%2===0&&Math.abs(i)<8)s+=label(x,Y+18,i)+label(X-14,v+5,i);
 }
 if(reach)s+=circle(O,7*U,'#163a4566',sub,1.5)+circle(O,U,d,sub,1.5);
 if(hero){
  let arc=[];for(let t=0;t<=1.001;t+=.025){const f=pose(30*t,60*t);arc.push(pt(f.x,f.y))}
  s+='<polyline points="'+arc.join(' ')+'" stroke="#ffd16b" fill="none" stroke-width="2" stroke-dasharray="3 8"/>';
  s+=label(25,36,'01   /   TARGET POSE',g,14,'start')+label(471,36,'30°  +  60°',y,15,'end')+label(X,Y+40,'Shoulder')+label(T[0],T[1]-32,'Target',y);
 }else s+=label(535,Y-9,'x')+label(X+14,20,'y')+label(18,27,'cm',sub,14,'start');
 if(trail.length>1)s+='<polyline points="'+trail.map(q=>pt(q.x,q.y)).join(' ')+'" fill="none" stroke="'+y+'" stroke-width="2.6" opacity=".75"/>';
 s+=circle(T,22,'none',p.distance<=.05?g:y,2);
 let star=[];for(let i=0;i<10;i++){let t=(i*36-90)*rad,r=i%2?7:16;star.push([T[0]+r*Math.cos(t),T[1]+r*Math.sin(t)])}
 s+='<polygon points="'+star.join(' ')+'" fill="'+y+'"/>';
 if(!hero)s+=line(E,[E[0]+56*Math.cos(p.a*rad),E[1]-56*Math.sin(p.a*rad)],sub,1.5,'stroke-dasharray="4 5"');
 for(const [o,q,c] of [[O,E,g],[E,P,b]]){
  s+=line(o,q,d,hero?33:22)+line(o,q,c,hero?26:17)+line(o,q,'#153847',hero?6:4);
 }
 for(const [o,c,r] of [[O,g,hero?25:17],[E,b,hero?21:14],[P,y,hero?14:10]])s+=circle(o,r,d,c,hero?5:4)+circle(o,r*.38,c);
 if(hero)s+=label(E[0]+32,E[1]+30,'Elbow',b,15,'start');
 return s;
}
