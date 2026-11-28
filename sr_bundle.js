(function(){let D=window.SRD;
(function(G){
'use strict';
let $A={
_G:'#C8372D',_3:'#8F2A22',$_:'#F6DCD7',INK:'#1D1D1D',$B:'#41413F',_b:'#8D8D8A',_k:'#C9C9C4',
$C:'#F4F4F1',_v:'#FBFBF8',bu:'#EDEDE8',a8:'#2B3A40',_V:.16,_W:.085,
_c:'"Big Shoulders Display","DIN Condensed",sans-serif',_h:'"Space Mono",Menlo,monospace',_w:'"Caveat","Noteworthy",cursive',
aH:[60,220,940,1460],$V:[70,236,440,366],
$D:190,_S:64,_r:[150,620],_f:[806,850],_x:884,_z:[664,935],_l:104,
al:{x:68,y:18,size:16},aI:{x:68,y:80,size:64},am:{x:68,y:106,size:13},$W:'DATA: ESPN',
aa:{size:30,_4:24,a9:12,_B:16},
_j:{w:14,h:14},_s:{w:9,h:8},_i:{w:4,a:.75},_A:{$c:[8,8],w:3},
_y:{w:16,h:14},$d:6,ab:.7,SAMPLES:8,ac:.1,_C:.28,$E:.18,
$s:{a_:8},$F:'always',
$G:{dist:1,pitch:0,_5:390},aJ:{dist:.65,pitch:40,_6:120,row:5.5},an:{dist:1,pitch:0,y:1155,screenY:980},
$H:{dist:.7,pitch:36,_6:110},
a$:{points:{n:1,_X:'THE SCORING RACE',title:'POINTS PER GAME',unit:'PPG'},steals:{n:2,_X:'THE STEALS RACE',title:'STEALS PER GAME',unit:'SPG'},
rebounds:{n:3,_X:'THE REBOUNDING RACE',title:'REBOUNDS PER GAME',unit:'RPG'},assists:{n:4,_X:'THE PASSING RACE',title:'ASSISTS PER GAME',unit:'APG'}},
$t:40,$u:{r:28,$I:6,$J:5,_7:4,$X:8,_t:36,$Y:34,_8:60},aK:{y:158,y2:136,size:40},aL:{points:1,steals:2,rebounds:2,assists:2},ad:1,
bb:{},
ALWAYS:['Luka Don\u010Di\u0107'],
ae:'PER GAME \u00B7 THROUGH {THRU} \u00B7 DATA: ESPN BOX SCORES \u00B7 QUALIFIED: 70% OF TEAM GAMES',aE:{points:'PTS',steals:'STL',rebounds:'REB',assists:'AST'},
OUTSIDE:'OUTSIDE TOP 10',$Z:'WEEK ',$K:['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']
};
let af=(a,b)=>{for(let k in b)a[k]=(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k]&&typeof a[k]==='object')?af(a[k],b[k]):b[k];return a;};
let _g=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),_J=(a,b,t)=>a+(b-a)*t;
let E={io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out:t=>1-Math.pow(1-t,3),bc:t=>-(Math.cos(Math.PI*t)-1)/2,lin:t=>t,
be:t=>{t=_g(t);return t<.75?1.06*E.out(t/.75):1.06-.06*E.bc((t-.75)/.25);}};
let hash=n=>{let s=Math.sin(n*127.1+311.7)*43758.5453;return(s-Math.floor(s))*2-1;};
let sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],ag=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
let aM=a=>{let l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l];};
let W=1080,H=1920,_9=30,$L=(H/2)/Math.tan(20*Math.PI/180),aN=t=>t*t*(3-2*t);
function $l(k){
let p=k.pitch*Math.PI/180,y=(k.yaw||0)*Math.PI/180,h=[Math.sin(y),Math.cos(y)],t=[k.x,k.y,k.z||0];
let pos=[t[0]+k.dist*Math.sin(p)*h[0],t[1]+k.dist*Math.sin(p)*h[1],t[2]+k.dist*Math.cos(p)];
let f=aM(sub(t,pos)),r=aM(ag([-h[0],-h[1],0],f)),u=ag(f,r);
return{pos,f,r,u,foc:(H/2)/Math.tan((k.fov||40)*Math.PI/360)};
}
let aO=['x','y','z','dist','pitch','yaw','roll','fov'];
let $0=(a,b,u)=>{let o={};for(let k of aO)o[k]=_J(a[k]??(k==='fov'?40:0),b[k]??(k==='fov'?40:0),u);return o;};
let __=(cur,tgt,dt,rate=4)=>{let o={},a=1-Math.exp(-rate*dt);for(let k of aO)o[k]=_J(cur[k]??0,tgt[k]??0,a);return o;};
let $1=n=>{let w=n.split(' ').filter(Boolean);while(w.length>1&&/^(jr\.?|sr\.?|ii|iii|iv)$/i.test(w[w.length-1]))w.pop();return w[w.length-1].toUpperCase();};
class aP{
constructor(canvas,data,ao){
this.cv=canvas;this.ap=canvas.getContext('2d');this.cx=this.ap;this.data=data;this.T=af(JSON.parse(JSON.stringify($A)),ao||{});
this.S=canvas.width/W;this.o=[0,0];this.$e={};this.$2=[];this.labels=[];
this.layer=document.createElement('canvas');this.layer.width=canvas.width;this.layer.height=canvas.height;this.lx=this.layer.getContext('2d');
let g=document.createElement('canvas');g.width=g.height=220;let gx=g.getContext('2d'),im=gx.createImageData(220,220);
for(let i=0;i<im.data.length;i+=4){let v=Math.random()<.5?0:255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.random()*9;}gx.putImageData(im,0,0);
this.ah=this.ap.createPattern(g,'repeat');
}
_T(cat,mode='week'){
let key=cat+mode;if(this.$e[key])return this.$e[key];
let T=this.T,c=this.data.cats[cat],_e=c._e||this.data.aQ._e,NN=_e.length,K=T.SAMPLES;
let wk=_e.map(n=>n[1]),$m=i=>i===NN-1||wk[i+1]!==wk[i];
let cols=[];for(let i=0;i<NN;i++)if(mode==='night'||$m(i))cols.push(i);
let _U=[];for(let i=0;i<NN;i++)if($m(i))_U.push(i);
let M=cols.length,xc=i=>_J(T._r[0],T._r[1],M>1?i/(M-1):1),$f=r=>T.$D+(r-1)*T._S,band=(T._f[0]+T._f[1])/2;
let P=c._Y.map((p,pi)=>{
let rkN=[],$3=[],pr=p.r.replace(/~(.)/g,(_,c)=>'0'.repeat(parseInt(c,36)));let k=0;
for(let i=0;i<NN;i++){let ch=pr[i];if(ch==='0'||ch===undefined){rkN.push(0);$3.push(0);}else{rkN.push(ch==='a'?10:+ch);$3.push(parseInt(p.v.substr(k*3,3),36)/100);k++;}}
return{pi,id:p.i,name:p.name,_B:p._B,f:p.f,rkN,$3,rk:cols.map(i=>rkN[i]),val:cols.map(i=>$3[i]),sur:p.s||$1(p.name),bf:(pi*7)%5};
});
let last=M-1,fin=p=>p.rkN[NN-1];
for(let p of P){
let f=fin(p),aq=_U.some(i=>p.rkN[i]===1);
p._a=f===1?'lead':(f>=2&&f<=3)?'top3':((f>=4&&f<=T.$s.a_)||aq)?'ctx':'other';
p.best=Math.min(...p.rkN.filter(Boolean));p.always=T.ALWAYS.includes(p.name)&&f>=1&&f<=10;if(p.always&&p._a==='other')p._a='ctx';
}
for(let i=0;i<M;i++){let by={};for(let p of P)if(p.rk[i])(by[p.rk[i]]=by[p.rk[i]]||[]).push(p);for(let r in by){let g=by[r].sort((a,b)=>a.pi-b.pi);g.forEach((p,j)=>{(p.tie=p.tie||[])[i]=(j-(g.length-1)/2)*2*T.$d;});}}
for(let p of P){
p.ys=p.rk.map((r,i)=>r?$f(r)+((p.tie&&p.tie[i])||0):band+(p.bf-2)*4);
let first=p.rk.findIndex(r=>r>0),s=p._a==='other'?Math.max(0,first-1):0,path=[];
for(let i=s;i<M-1;i++)for(let j=0;j<K;j++){let t=j/K,e=aN(_g((t-(1-T.ab)/2)/T.ab));path.push([_J(xc(i),xc(i+1),t),_J(p.ys[i],p.ys[i+1],e),i+t]);}
path.push([xc(M-1),p.ys[M-1],M-1]);p.s=s;p.path=path;
}
let lead=P.find(p=>p._a==='lead');let _D=null;
if(lead){let i=_U.length-1;while(i>=0&&lead.rkN[_U[i]]===1){_D=wk[_U[i]];i--;}}
let _H=0;if(_D!=null){let c=cols.findIndex(i=>wk[i]>=_D);_H=c<0?0:c;}
let $g=[];for(let p of P){if(p._a==='lead')continue;let w=_U.map((n,i)=>[i,p.rkN[n]]).filter(a=>a[1]===1).map(a=>a[0]);if(w.length)$g.push({pi:p.pi,c0:w[0],c1:w[w.length-1],text:'NO. 1 \u00B7 WK '+(w[0]+1)+(w.length>1?'-'+(w[w.length-1]+1):'')});}
return this.$e[key]={cat,mode,M,NN,_e,cols,P,xc,$f,band,$g,_D,_H,label:c.label,unit:c.unit,lead};
}
org(cat){return this.T.bb[cat]||[0,0];}
$M(m,head){return m.xc(_g(head,0,m.M-1));}
$4(page='A',cat){let T=this.T,o=this.org(cat);if(page==='B'){let c=T.an;return{x:540+o[0],y:c.y-(c.screenY-960)/c.dist+o[1],z:0,dist:c.dist*$L,pitch:c.pitch,yaw:0,roll:0,fov:40};}let c=T.$G;return{x:540+o[0],y:960-c._5+o[1],z:0,dist:c.dist*$L,pitch:c.pitch,yaw:0,roll:0,fov:40};}
$5(cat,head,mode){let m=this._T(cat,mode),c=this.T.aJ,o=this.org(cat);return{x:this.$M(m,head)+c._6+o[0],y:m.$f(c.row)+o[1],z:0,dist:c.dist*$L,pitch:c.pitch,yaw:0,roll:0,fov:40};}
$v(cat,pi,head,mode){let m=this._T(cat,mode),c=this.T.$H,p=m.P[pi],h=_g(head,0,m.M-1),y=this._Z(p,h)[1],o=this.org(cat);return{x:this.$M(m,h)+c._6+o[0],y:Math.min(y,m.band-60)+o[1],z:0,dist:c.dist*$L,pitch:c.pitch,yaw:0,roll:0,fov:40};}
_Z(p,head){let K=this.T.SAMPLES,f=_g((head-p.s)*K,0,p.path.length-1),i=Math.floor(f),a=p.path[i],b=p.path[Math.min(i+1,p.path.length-1)],t=f-i;return[_J(a[0],b[0],t),_J(a[1],b[1],t)];}
bg(cat,head,mode){let m=this._T(cat,mode),i=_g(Math.floor(head+1e-6),0,m.M-1);return m.P.filter(p=>p.rk[i]).sort((a,b)=>a.rk[i]-b.rk[i]||a.pi-b.pi).map(p=>({_L:p.rk[i],name:p.name,_B:p._B,value:p.val[i],pi:p.pi}));}
pj(x,y,z){let C=this.C,d=[x+this.o[0]-C.pos[0],y+this.o[1]-C.pos[1],z-C.pos[2]],cz=dot(d,C.f),s=C.foc/Math.max(cz,1e-3);return[W/2+dot(d,C.r)*s,H/2-dot(d,C.u)*s,cz];}
_m(pts,o={}){
let cx=this.cx,w=o.w||2.3,col=o.col||this.T.INK,a=(o.a??.9)*this.dim,j=o.j??.8,sd=o.seed||0,B=this.$w;
if(pts.length<2||a<=0)return;if(o.$c)cx.setLineDash(o.$c);
for(let k=0;k<(o._u?1:2);k++){cx.beginPath();
pts.forEach((p,i)=>{let jx=hash(sd+i*7.31+k*91+B*13.1)*j,jy=hash(sd+i*3.77+k*57+B*7.7)*j;i?cx.lineTo(p[0]+jx,p[1]+jy):cx.moveTo(p[0]+jx,p[1]+jy);});
cx.strokeStyle=col;cx.globalAlpha=a*(k?.38:1);cx.lineWidth=k?w*.55:w;cx.lineCap=cx.lineJoin='round';cx.stroke();}
cx.globalAlpha=1;cx.setLineDash([]);
}
$6(S,fill,stroke){let cx=this.cx;cx.beginPath();S.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.globalAlpha=this.dim;cx.fillStyle=fill;cx.fill();if(stroke){cx.strokeStyle=fill;cx.lineWidth=1.1;cx.stroke();}cx.globalAlpha=1;}
text(s,x,y,size,font,col,align='left',o={}){
let cx=this.cx;cx.save();cx.translate(x,y);if(o.rot)cx.rotate(o.rot*Math.PI/180);cx.font=`${o.weight || 700} ${size}px ${font}`;cx.textAlign=align;cx.textBaseline=o.base||'alphabetic';cx.globalAlpha=(o.a??1)*this.dim;
if(o.halo){cx.lineWidth=o.halo;cx.strokeStyle=this.T.$C;cx.lineJoin='round';cx.strokeText(s,0,0);}
if(o.outline){cx.lineWidth=o.outline;cx.strokeStyle=col;cx.lineJoin='round';cx.strokeText(s,0,0);}else{cx.fillStyle=col;cx.fillText(s,hash(this.$w+x*.3)*.4,hash(this.$w*2+y*.3)*.4);}
cx.restore();
}
$n(a,b){let C=this.C,o=this.o,f=p=>{let d=[p[0]+o[0]-C.pos[0],p[1]+o[1]-C.pos[1],p[2]-C.pos[2]];return[dot(d,C.r),dot(d,C.u),dot(d,C.f)];},ca=f(a),cb=f(b);
if(ca[2]<_9&&cb[2]<_9)return null;let A=ca,B=cb;
if(ca[2]<_9){let t=(_9-ca[2])/(cb[2]-ca[2]);A=[_J(ca[0],cb[0],t),_J(ca[1],cb[1],t),_9];}else if(cb[2]<_9){let t=(_9-cb[2])/(ca[2]-cb[2]);B=[_J(cb[0],ca[0],t),_J(cb[1],ca[1],t),_9];}
return[[W/2+A[0]*C.foc/A[2],H/2-A[1]*C.foc/A[2]],[W/2+B[0]*C.foc/B[2],H/2-B[1]*C.foc/B[2]]];}
_0(s,col,w,a,$c){let cx=this.cx;cx.beginPath();cx.moveTo(s[0][0],s[0][1]);cx.lineTo(s[1][0],s[1][1]);cx.strokeStyle=col;cx.globalAlpha=a*this.dim;cx.lineWidth=w;cx.setLineDash($c||[]);cx.stroke();cx.setLineDash([]);cx.globalAlpha=1;}
draw(st){
let T=this.T,$N=st.$N||[st],mode=st.mode||'week',mx=this.ap,lx=this.lx;
this.C=$l(st.cam);this.$w=Math.floor((st.t||0)*10);this.dim=1;this.$2=[];this.labels=[];this.o=[0,0];
mx.setTransform(this.S,0,0,this.S,0,0);mx.globalAlpha=1;this.cx=mx;this.$7(st);
lx.setTransform(this.S,0,0,this.S,0,0);lx.globalCompositeOperation='source-over';lx.globalAlpha=1;lx.clearRect(0,0,W,H);this.cx=lx;
if(this.$x)this.$x(st);
for(let pg of $N){
let m=this._T(pg.cat,pg.mode||mode),head=_g(pg.head,0,m.M-1),pod=pg.pod||null,nh=_g(Math.floor(head+1e-6),0,m.M-1),_n=(pod?1-.75*(pod._n??0):1)*(pg.a??1);
this.o=this.org(pg.cat);this.aR(m,head,nh,pg.follow??-1,_n,pg);if(pod&&this.aS)this.aS(m,pod,pg);this.o=[0,0];
}
if(this.$O)this.$O(st);
this.mask(lx);this.cx=mx;mx.setTransform(1,0,0,1,0,0);mx.drawImage(this.layer,0,0);mx.setTransform(this.S,0,0,this.S,0,0);
let act=$N[st.active??0],ma=this._T(act.cat,act.mode||mode),ha=_g(act.head,0,ma.M-1);
if(st.hud!==false)this.hud(ma,ha,_g(Math.floor(ha+1e-6),0,ma.M-1),st);
if(this.T.ad){mx.globalAlpha=this.T.ad;mx.fillStyle=this.ah;mx.fillRect(0,0,W,H);mx.globalAlpha=1;}
}
$7(st){let mx=this.cx;mx.fillStyle=this.T.$C;mx.fillRect(0,0,W,H);this.grid();}
mask(lx){
let[x0,y0,x1,y1]=this.T.aH;lx.globalCompositeOperation='destination-in';let g=lx.createLinearGradient(0,y0,0,y1);
g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(30/(y1-y0),'rgba(0,0,0,1)');g.addColorStop(1-36/(y1-y0),'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');lx.fillStyle=g;lx.fillRect(0,0,W,H);
g=lx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(6/(x1-x0),'rgba(0,0,0,1)');g.addColorStop(1-6/(x1-x0),'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');lx.fillStyle=g;lx.fillRect(0,0,W,H);lx.globalCompositeOperation='source-over';
}
grid(){
let T=this.T;
for(let[step,a,w]of[[40,T._W,1],[200,T._V,1.4]])for(let k=0;k<2;k++){
for(let v=-1400;v<=3000;v+=step){if(step===40&&v%200===0)continue;let s=k?this.$n([-1400,v,0],[3200,v,0]):this.$n([v,-1400,0],[v,3400,0]);if(s)this._0(s,T.a8,w,a);}}
}
aR(m,head,nh,fol,_n,pg){
let T=this.T,cx=this.cx,cat=T.a$[m.cat]||{n:0,_X:'',title:m.label,unit:m.unit},ar=pg.pod?_g(pg.pod._n??0):0,_E=ar>.05,tc=pg.bq||null,k=key=>tc?_g(tc[key]??0):1;
this.dim=_n;let pj=(x,y,z=0)=>this.pj(x,y,z),X=T._r,B=T._f,R=m.$f,sc0=()=>this.C.foc/pj(0,0)[2];
let nOf=T.aT?T.aT.indexOf(m.cat)+1:cat.n;
let $P=Math.acos(_g(-this.C.f[2],-1,1))*180/Math.PI,bi=_g(1-($P-6)/14);this.dim=_n*bi;
this.dim=_n*k('axis');
if(!_E)for(let r=1;r<=10;r++){let y=R(r),s=this.$n([X[0]-24,y,0],[X[1]+10,y,0]);if(s)this._0(s,T._b,1,.3,[4,6]);let q=pj(T._l,y);
this.text(String(r),q[0],q[1],22*this.C.foc/q[2],T._h,r===1?T.INK:T._b,'right',{base:'middle'});}
if(!_E&&k('one')>0){let c=pj(88,R(1)),rr=20*this.C.foc/c[2];cx.beginPath();cx.arc(c[0],c[1],rr,-Math.PI/2,-Math.PI/2+6.2832*k('one')*1.06);cx.strokeStyle=T.INK;cx.globalAlpha=.9*_n;cx.lineWidth=2.2;cx.stroke();cx.globalAlpha=1;}
this.dim=_n*k('band');let fb=[[X[0]-24,B[0]],[X[1]+10,B[0]],[X[1]+10,B[1]],[X[0]-24,B[1]]].map(p=>pj(p[0],p[1]));
this.$6(fb,T._k+'66');for(let i=0;i<28;i++){let x=X[0]-24+i*22,s=this.$n([x,B[0],0],[x-20,B[1],0]);if(s&&x<X[1]+30)this._0(s,T._b,1,.3);}
this._m(fb.concat([fb[0]]),{w:1.8,a:.6,seed:5});
let q=pj(T._z[0],(B[0]+B[1])/2+5);this.text(T.OUTSIDE,q[0],q[1],14*this.C.foc/q[2],T._h,T._b,'left');
this.dim=_n*k('axis');
for(let i=0;i<m.M;i++){let ni=m.cols[i],w=m._e[ni][1],aU=ni===m.NN-1||m._e[ni+1][1]!==w;if(!aU)continue;let dd=m._e[ni][0].split('-'),last=i===m.M-1;
q=pj(m.xc(i),T._x);this.text(last?T.$K[+dd[0]-1]+' '+(+dd[1]):'WK '+w,q[0],q[1],17*this.C.foc/q[2],T._h,last?T.INK:T._b,'center',{base:'middle'});}
this.dim=_n;
let $Q=m.P.filter(p=>p.s<=head),K=T.SAMPLES,ranked=(a,b)=>(b.rk[nh]||99)-(a.rk[nh]||99),red=pg.red??1,gh=k('ghost');
for(let p of m.P){if(p._a==='other')continue;let i0=Math.max(0,Math.floor((head-p.s)*K));if(i0>=p.path.length-1)continue;let pts=p.path.slice(i0);
if(p._a==='lead'&&red>0&&red<1){let xr=X[1]-(X[1]-X[0])*red,a=pts.filter(s=>s[0]<=xr),b=pts.filter(s=>s[0]>=xr-1);this._m(a.map(s=>pj(s[0],s[1],0)),{w:3,col:T._b,a:T.ac*gh,j:.3,seed:p.pi,_u:true});this._m(b.map(s=>pj(s[0],s[1],0)),{w:7,col:T._G,a:.8,j:.3,seed:p.pi,_u:true});}
else{let fl=p._a==='lead'&&red>=1&&tc&&pg.bt;this._m(pts.map(s=>pj(s[0],s[1],0)),{w:fl?7:3,col:fl?T._G:T._b,a:(fl?.8:T.ac*gh)*(fol===p.pi?4:1),j:.3,seed:p.pi,_u:true});}}
for(let _a of['other','ctx','top3','lead']){let g=$Q.filter(p=>p._a===_a).sort(ranked);
if(_a==='top3'||_a==='lead')for(let p of g)this.as(p,head);
for(let p of g){let $h=fol===p.pi,a=fol>=0&&!$h?.45:1;this.dim=_n*a;this.line(m,p,head,$h,_a,red);}}
this.dim=_n;
if(tc&&k('nodes')>0){let n=k('nodes'),col=m.P.filter(p=>p.rk[0]).sort((a,b)=>a.rk[0]-b.rk[0]||a.pi-b.pi);col.forEach((p,i)=>{let f=_g(n*col.length-i);if(f<=0)return;let c=pj(m.xc(0),p.ys[0],0),c2=pj(m.xc(0)+34*f,p.ys[0],0),r=6*this.C.foc/c[2]*f;
this._m([c,c2],{w:3,col:T.INK,a:.8,_u:true,j:.4});cx.beginPath();cx.arc(c[0],c[1],r,0,7);cx.fillStyle=T.INK;cx.globalAlpha=this.dim;cx.fill();cx.globalAlpha=1;});}
this.$i(m,$Q,head,nh,fol,_n,_E,pg);
let ai=(pg.ai||[]).slice();if(pg.au){let d1=this.dim;this.dim=_n;this.aV(m,head);this.dim=d1;}
for(let n of ai){let w=(n.w||(n.text.length*15))*1.0,d0=this.dim;this.dim=d0*(n.a??1);this.aw(n.x,n.y-30,w,44,n.p??1,()=>{let c=pj(n.x,n.y);this.text(n.text,c[0],c[1],(n.size||T.$t)*this.C.foc/c[2],T._w,n.col||T.INK,'left');});this.dim=d0;}
if(pg.loop>0){let p=m.P.find(p=>p.always);if(p&&$Q.includes(p)){let c=pj(m.xc(m.M-1),p.ys[m.M-1],0),r=46*this.C.foc/c[2];cx.beginPath();cx.arc(c[0],c[1],r,-1.2,-1.2+6.6*_g(pg.loop));cx.strokeStyle=T.INK;cx.lineWidth=5*this.C.foc/c[2]+1.5;cx.globalAlpha=_n;cx.lineCap='round';cx.stroke();cx.globalAlpha=1;}}
this.dim=_n;if(!tc||k('labels')>0){this._$(m,head,nh,fol,_n*(tc?k('labels'):1));}
this.dim=1;
}
cut(p,head){let K=this.T.SAMPLES,n=Math.floor((head-p.s)*K+1e-6)+1,pts=p.path.slice(0,Math.max(0,Math.min(n,p.path.length)));if(n<p.path.length&&pts.length&&head>pts[pts.length-1][2]+1e-6){let q=this._Z(p,head);pts.push([q[0],q[1],head]);}return pts;}
bj(pts,ax){let o=[];let cur=null;for(let s of pts){let r=s[1]<ax;if(!cur||cur.r!==r){let aW=cur&&cur.pts[cur.pts.length-1];cur={r,pts:aW?[aW]:[]};o.push(cur);}cur.pts.push(s);}return o.filter(u=>u.pts.length>1);}
as(p,head){let T=this.T,pts=this.cut(p,head).filter(s=>s[1]<T._f[0]-4);if(pts.length<2)return;let cx=this.cx,S=pts.map(q=>this.pj(q[0]+5,q[1]+8,0)),sc=this.C.foc/S[S.length>>1][2],w=(p._a==='lead'?T._j.w:T._s.w)*sc;
cx.beginPath();S.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.strokeStyle='#000';cx.lineCap=cx.lineJoin='round';for(let[k,a]of[[2.2,.3],[1.6,.4],[1.1,.5]]){cx.lineWidth=w*k;cx.globalAlpha=T.$E*a*this.dim;cx.stroke();}cx.globalAlpha=1;}
line(m,p,head,$h,_a,red=1){
let T=this.T,pts=this.cut(p,head);if(pts.length<2)return;let ax=T._f[0]-6,rs=this.bj(pts,ax),$8=_a==='ctx'||_a==='other';
for(let u of rs){
if(!u.r){this._m(u.pts.map(s=>this.pj(s[0],s[1],0)),{w:T._A.w,col:_a==='lead'?T._b:T._k,a:_a==='other'?.22:.9,$c:T._A.$c,seed:p.pi,_u:true,j:.4});continue;}
if($8&&!$h)this._m(u.pts.map(s=>this.pj(s[0],s[1],0)),{w:T._i.w,col:T._b,a:_a==='other'?T._C:T._i.a,seed:p.pi,j:.5});
else this.ay(m,p,u.pts,$h,_a,red);
}
this.$2.push({pi:p.pi,pts:pts.map(s=>{let q=this.pj(s[0],s[1],0);return[q[0],q[1]];})});
}
ay(m,p,pts,$h,_a,red=1){
let T=this.T,n=pts.length,aX=$h?T._y:_a==='lead'?T._j:_a==='top3'?T._s:{w:8,h:8},hw=aX.w/2,C=this.C,tl=[],tr=[],bl=[],br=[],vis=[],yb=T._f[0],cx=this.cx;
for(let i=0;i<n;i++){let a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],tx=b[0]-a[0],ty=b[1]-a[1],l=Math.hypot(tx,ty)||1,nx=-ty/l,ny=tx/l,x=pts[i][0],y=pts[i][1],h=aX.h*_g((yb-y)/40);
tl.push(this.pj(x+nx*hw,y+ny*hw,h));tr.push(this.pj(x-nx*hw,y-ny*hw,h));bl.push(this.pj(x+nx*hw,y+ny*hw,0));br.push(this.pj(x-nx*hw,y-ny*hw,0));vis.push(nx*(C.pos[0]-x)+ny*(C.pos[1]-y)>0?1:-1);}
let _M=_a==='lead',top=_M?T._G:T.INK,aY=_M?T._3:T.$B;
this.$6([tl[n-1],tr[n-1],br[n-1],bl[n-1]],aY,true);
let hat=[],low=[];
for(let i=0;i<n-1;i++){let s=vis[i],A=s>0?tl:tr,Bv=s>0?bl:br;if(vis[i+1]!==s)continue;this.$6([A[i],A[i+1],Bv[i+1],Bv[i]],aY,true);if(i%2===0)hat.push([A[i],Bv[i+1]]);low.push([Bv[i],Bv[i+1]]);}
cx.beginPath();for(let[a,b]of hat){cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);}cx.strokeStyle=T.INK;cx.globalAlpha=.35*this.dim;cx.lineWidth=1;cx.stroke();cx.globalAlpha=1;
let xr=T._r[1]-(T._r[1]-T._r[0])*red,aZ=i=>_M&&(red>=1||pts[i][0]>=xr)&&!(T.$F==='since'&&pts[i][2]<m._H);
for(let i=0;i<n-1;i++)this.$6([tl[i],tl[i+1],tr[i+1],tr[i]],_M&&!aZ(i)?T.INK:top,true);
this._m(tl,{w:2,seed:p.pi*3,col:T.INK});this._m(tr,{w:2,seed:p.pi*3+1,col:T.INK});
if(!_M)this._m(tl.map((q,i)=>[(q[0]+tr[i][0])/2,(q[1]+tr[i][1])/2]),{w:1,col:T.$C,a:.28,j:.3,_u:true});
cx.beginPath();for(let[a,b]of low){cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);}cx.strokeStyle=T.INK;cx.globalAlpha=.7*this.dim;cx.lineWidth=1.5;cx.stroke();cx.globalAlpha=1;
this._m([tl[n-1],tr[n-1],br[n-1],bl[n-1],tl[n-1]],{w:1.8,seed:p.pi*3+2});
}
aV(m,head){
let T=this.T,S=T.aK,pj=(x,y)=>this.pj(x,y,0);let $o=-1e9;
for(let s of m.$g.slice().sort((a,b)=>a.c0-b.c0)){if(head<s.c0-.2)continue;let name=m.P[s.pi].sur,w=this.measure(name,S.size,T._w,700),cx0=m.xc(s.c0);let x0=(cx0+m.xc(s.c1))/2-w/2,y=S.y;if(x0<$o+8){x0=$o+8;if(x0+w>700){y=S.y2;x0=Math.max(x0-w,(cx0)-w/2);}}$o=Math.max($o,x0+w);let p=_g((head-s.c0+.2)/.6),cxm=x0+w/2;
this.aw(x0-4,y-36,w+8,46,p,()=>{let c=pj(cxm,y);this.text(name,c[0],c[1],S.size*this.C.foc/c[2],T._w,T.INK,'center',{halo:6});});
let a=pj(Math.min(Math.max(cx0,x0+6),x0+w-6),y+8),b=pj(cx0,m.$f(1)-30);if(p>.5)this._m([a,b],{w:1.6,col:T.INK,a:.7,_u:true,j:.4});}
}
face(p,x,y,r,_a,$y,a=1){
let T=this.T,cx=this.cx,img=this.aj&&(this.aj[p.id]||this.aj[p.name]),col=_a==='lead'?T._G:_a==='top3'?T.INK:T._b;
cx.save();cx.globalAlpha=a*this.dim;cx.fillStyle='rgba(0,0,0,.18)';cx.beginPath();cx.arc(x+3,y+4,r,0,7);cx.fill();cx.fillStyle=T._v;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();
cx.save();cx.beginPath();cx.arc(x,y,r*.9,0,7);cx.clip();
if(img&&img.naturalWidth){if(r<50)cx.filter='contrast(1.35) brightness(.92)';cx.drawImage(img,x-r*.9,y-r*.9,r*1.8,r*1.8);cx.filter='none';}
else{cx.strokeStyle=T._k;cx.lineWidth=1.5;for(let k=-2*r;k<2*r;k+=6){cx.beginPath();cx.moveTo(x+k-r,y+r);cx.lineTo(x+k+r,y-r);cx.stroke();}
let ini=p.name.split(' ').filter(Boolean),t=ini.length>1?ini[0][0]+p.sur[0]:p.sur.slice(0,2);cx.fillStyle=T.INK;cx.font=`800 ${r * .95}px ${T._c}`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(t,x,y+2);}
cx.restore();cx.strokeStyle=col;cx.lineWidth=$y*r/28;cx.beginPath();cx.arc(x,y,r,0,7);cx.stroke();cx.restore();
}
$i(m,$Q,head,nh,fol,_n,_E,pg){
let T=this.T,Md=T.$u,K=m.M,L=K-1,i0=Math.min(Math.floor(head+1e-6),L),f=head-i0,env=f>1e-4&&i0<L?Math.sin(Math.PI*f):0;
let ids=$Q.filter(p=>p.rk[L]>0&&p.rk[L]<=10&&head>=0&&p.s<=head),items=[],_t=[];
for(let p of ids){let r0=p.rk[i0],r1=i0<L?p.rk[i0+1]:r0,at=r0>0?r0:99;if(!r0&&!(f>.5&&r1)){_t.push(p);continue;}
let e=this._Z(p,head),gain=r0&&r1?r0-r1:0;items.push({p,x:e[0],y:e[1],gain,_a:p._a});}
if(env>0)for(let a=0;a<items.length;a++)for(let b=a+1;b<items.length;b++){let A=items[a],B=items[b],dy=Math.abs(A.y-B.y);if(dy>=Md._8)continue;let off=Math.min(Md.$Y,.6*(Md._8-dy))*env,lead=A.gain>B.gain||(A.gain===B.gain&&A.p.pi<B.p.pi)?A:B,tr=lead===A?B:A;lead.x+=off;tr.x-=off;}
if(env===0){let g={};for(let it of items)if(it.p.rk[i0])(g[it.p.rk[i0]]=g[it.p.rk[i0]]||[]).push(it);for(let r in g)if(g[r].length>1)g[r].sort((a,b)=>a.p.sur.localeCompare(b.p.sur)).forEach((it,j)=>{it.x-=60*j;});}
items.sort((a,b)=>a.gain-b.gain||b.p.rk[i0]-a.p.rk[i0]);
let a1=ids.find(p=>p.rk[i0]===1);
_t.sort((a,b)=>a.rk[L]-b.rk[L]).forEach((p,i)=>{let x=m.xc(Math.min(head,L))+i*Md._t,y=m.band;if(x>T._r[1]+10)return;let c=this.pj(x,y,2),sc=this.C.foc/c[2];this.face(p,c[0],c[1],Md.r*sc*.8,p._a,Md._7*.8,.85);});
for(let it of items){let c=this.pj(it.x,it.y,T._j.h+4),sc=this.C.foc/c[2],p=it.p,_a=it._a==='other'?'ctx':it._a,$y=p===a1?Md.$X:_a==='lead'?Md.$I:_a==='top3'?Md.$J:Md._7;let d0=this.dim;this.dim=d0*(fol>=0&&fol!==p.pi?.5:1);
this.face(p,c[0],c[1],Md.r*sc,p===a1&&_a!=='lead'?'top3':_a,$y);this.dim=d0;this.$2.push({pi:p.pi,pts:[[c[0],c[1]],[c[0]+1,c[1]]]});}
}
}
G._N={create:(cv,data,tok)=>new aP(cv,data,tok),aP,$l,$A,E,_J,$0,__,_g,W,H,$L};
})(typeof window!=='undefined'?window:globalThis);
(function(G){
'use strict';
let W=1080,BH=1280,Y0=320,cl=_N._g,PT=88,WN=6,X0=120,b36=s=>parseInt(s,36),ex=s=>s.replace(/~(.)/g,(_,c)=>'0'.repeat(b36(c)));
let FD='"Big Shoulders Display","Barlow Condensed","SSX Barlow","Arial Narrow",sans-serif',FM='"Space Mono","IBM Plex Mono","SSX Mono",Menlo,monospace',FH='"Caveat","SSX Hand",cursive';
function $R(D){
let n=D.n,NN=n.length,end=i=>i===NN-1||n[i+1][1]!==n[i][1],wm=n[NN-1][1],out={};
for(let mode of['week','night']){
let $j=[];for(let i=0;i<NN;i++)if(mode==='week'?end(i):n[i][1]>wm-4)$j.push(i);
let o={aQ:{_e:$j.map(i=>n[i]),source:D.src,bk:D.cut},cats:{}};
for(let c in D.cats){
let q=D.cats[c],pl=[];
for(let p of q.p){
let r=ex(p[2]);let k=0,rs='',vs='',us=[];let ci=[];for(let i=0;i<NN;i++)ci.push(!r[i]||r[i]==='0'?-1:k++);
for(let i of $j){rs+=r[i]||'0';if(ci[i]>=0)vs+=(b36(p[3].substr(ci[i]*2,2))*10).toString(36).padStart(3,'0');us.push(ci[i]>=0&&p[5]?b36(p[5].substr(ci[i]*3,3))/100:0);}
if(/[^0]/.test(rs))pl.push({name:D.N[p[0]],s:D.S[p[0]],_B:p[1],r:rs,v:vs,u:us,w1:p[4]});
}
o.cats[c]={label:q.l,unit:q.u,_Y:pl};
}
out[mode]=o;
}
return out;
}
G.$p={$R,a2(cv,D,o={}){
let $S=$R(D),_O=document.createElement('canvas'),V=cv.getContext('2d'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches,wm=D.n[D.n.length-1][1];
let Mw=$S.week.aQ._e.length,a3=['800 20px "Big Shoulders Display"','700 20px "Space Mono"','600 20px Caveat','800 20px "Barlow Condensed"','700 20px "IBM Plex Mono"'];
let $9=358,back=0,S=1,U=1,fp=1,_a=0,_o=1,run=0,tm=0,vis=1,ready=0,ratio=0,lt=performance.now(),t0=lt,a4=-1,cam;
let ts=[],az={},st={cat:o.cat||'points',mode:'week',head:0,_d:0,follow:null,speed:1.1,whole:0,_K:null};
let tok=m=>({aH:[-300,100,1400,1800],al:{x:0,y:-5000,size:1},aI:{x:0,y:-5000,size:1},am:{x:0,y:-5000,size:1},$G:{dist:1,pitch:0,_5:Y0},aJ:{dist:.62,pitch:34,_6:120,row:5.5},$H:{dist:.7,pitch:30,_6:110},
$D:290,_S:92,_r:[X0,m==='week'?X0+PT*(Mw-1):X0+440],_f:[1176,1218],_x:1255,_z:[640,1060],_l:100,
_j:{w:17,h:14},_s:{w:11,h:9},_i:{w:5,a:.75},_A:{$c:[10,9],w:4},_y:{w:21,h:14},_C:m==='night'?0:.28,_c:FD,_h:FM,_w:FH,aa:{size:40,_4:36,a9:12,_B:33}});
let hn={},cn={},spr=new Image(),HS=D.hs||{c:{}};for(let k in HS.c)cn[D.N[k]]=HS.c[k];if(HS.u){spr.onload=()=>{_o=1;_q();};spr.src=HS.u;}
let uv=(m,p,i)=>$S[m.mode].cats[m.cat]._Y[p.pi].u[m.cols[i]];
let aA=n=>cn[n]==null?0:[cn[n]%8,Math.floor(cn[n]/8)];
let ini=n=>{let w=n.split(' ').filter(x=>!/^(jr\.?|sr\.?|ii|iii|iv)$/i.test(x));return w[0][0]+w[w.length-1][0];};
let R={week:_N.create(_O,$S.week,tok('week')),night:_N.create(_O,$S.night,tok('night'))};
for(let m in R){
let r=R[m],t0f=r.text,bm=r.lx.arc;
r.text=function(s,x,y,z,f,c,a,q){
let u=fp*U;
if(/^\d{1,2}$/.test(s)&&a==='right'){let k=z/22;z=k*12*u;if(s==='1')r.$y=[x-.3*z,y,k*9.5*u];}
else if(/^WK \d+$/.test(s)){s='W'+s.slice(3);z*=11*u/17;}
else if(/^[A-Z]{3} \d+$/.test(s)&&q&&q.base==='middle'){s='W'+wm;z*=11*u/17;q={base:'middle',weight:800};}
else if(s===this.T.OUTSIDE)z*=11*u/14;
return t0f.call(this,s,x,y,z,f,c,a,q);
};
r.lx.arc=function(x,y,d,a,b,c){let g=r.$y;if(g){x=g[0];y=g[1];d=g[2];r.$y=0;}return bm.call(this,x,y,d,a,b,c);};
r._$=function(m,head,nh,fol){
let T=this.T,C=this.C,cx=this.cx,last=m.M-1,nx=Math.min(nh+1,last),f=head-nh,bn=Math.sin(Math.PI*cl(f)),z0=13*U*fp,m0=11*U*fp,LZ=620,RZ=W-20,dp=D.cats[m.cat].dp,na=this._P==null?1:this._P,fx=fol>=0,aB=p=>fx&&fol!==p.pi?.3:1;
let col=p=>p._a==='lead'?T._G:p._a==='top3'?T.INK:T._b,val=p=>dp>1?uv(m,p,nh):p.val[nh];
let sc1=C.foc/this.pj(0,0,0)[2],zs=11*U*fp*sc1;
let sn=0;for(let p of m.P){
let i=0;while(i<=nh){if(p.rk[i]!==1){i++;continue;}let j=i;while(j+1<=nh&&p.rk[j+1]===1)j++;
let x0=m.xc(i)-34,x1=m.xc(j)+34,y=m.$f(1)-56-(sn++%2)*40,a=this.pj(x0,y,0),b=this.pj(x1,y,0),c1=col(p),t=this.pj((m.xc(i)+m.xc(j))/2,y,0);this.dim=aB(p);
this._m([[a[0],a[1]+zs*.5],a,b,[b[0],b[1]+zs*.5]],{w:1.6,col:c1,a:.8,_u:true,j:.3});this.text(p.sur,t[0],a[1]-zs*.35,zs,T._h,c1,'center',{weight:700,halo:4});i=j+1;}
}
this.dim=1;let q=[],_t=[],tie={};
for(let p of m.P)if(p.rk[nh])(tie[p.rk[nh]]=tie[p.rk[nh]]||[]).push(p);
for(let p of m.P){
let e=this._Z(p,head),ps=p.rk[nh],dr=ps&&f>0&&p.rk[nx]?p.rk[nx]-ps:0;
if(ps){let g=tie[ps],j=g.indexOf(p),a0=this.pj(e[0]+(dr<0?34:dr>0?-34:0)*bn,e[1],4),sc=cl(C.foc/a0[2],.6,1.15),ra=14*U*fp*sc,ox=g.length>1&&!dr?(j-(g.length-1))*2.1*ra:0;
if(a0[1]<Y0+10||a0[1]>Y0+BH-10)continue;q.push({p,x:a0[0]+ox,y:a0[1],ra,sc,sec:j>0&&g.length>1&&!dr,row:ps});}
else if(p.rk[last]&&p.s<=head)_t.push(p);
}
let ba=this.pj(this.$M(m,head),m.band,4),bs=cl(C.foc/ba[2],.6,1.15),br=14*U*fp*bs;_t.forEach((p,i)=>q.push({p,x:ba[0]-i*1.3*br,y:ba[1],ra:br,sc:bs,_t:1}));
q.sort((a,b)=>(a._t||0)-(b._t||0)||a.y-b.y);
for(let l of q){
let p=l.p,c2=cx;this.dim=aB(p);c2.save();c2.globalAlpha=this.dim;c2.beginPath();c2.arc(l.x,l.y,l.ra,0,7);c2.fillStyle=T._v;c2.fill();
let cl2=aA(p.name);if(cl2&&spr.complete&&spr.naturalWidth){c2.save();c2.clip();c2.drawImage(spr,cl2[0]*96,cl2[1]*96,96,96,l.x-l.ra,l.y-l.ra,2*l.ra,2*l.ra);c2.restore();}
else{c2.fillStyle=T._b;c2.font=`700 ${l.ra * .95}px ${T._h}`;c2.textAlign='center';c2.textBaseline='middle';c2.fillText(ini(p.name),l.x,l.y+l.ra*.06);}
let ak=p.rk[nh]===1,uu=l.ra/14;c2.beginPath();c2.arc(l.x,l.y,l.ra,0,7);c2.strokeStyle=fol===p.pi?T.INK:p._a==='lead'?T._G:ak||p._a==='top3'?T.INK:T._b;c2.lineWidth=(fol===p.pi?3.4:ak?4:p._a==='lead'?2.5:p._a==='top3'?2:1.5)*uu;c2.stroke();c2.restore();
this.labels.push({pi:p.pi,x:l.x-l.ra,y:l.y-l.ra,w:2*l.ra,h:2*l.ra});
}
this.dim=1;if(na<.02&&!fx)return;
for(let l of q){
if(l._t)continue;let p=l.p,sc=l.sc,z=(p.sur.length>12?11.5*U*fp:z0)*sc,mz=m0*sc,y=l.sec?this.pj(0,m.$f(l.row+1),4)[1]:l.y,v=val(p).toFixed(dp),vt=(l.sec?'T-'+l.row+' \u00b7 ':'')+p._B;
cx.font=`800 ${z}px ${T._c}`;let tw=cx.measureText(p.sur).width,vw=cx.measureText(v).width;let k=Math.min(1,(RZ-LZ-10)/(tw+vw)),z1=z*k;
this.dim=na*aB(p);if(l.sec){cx.save();cx.globalAlpha=this.dim;cx.beginPath();cx.moveTo(l.x+l.ra*.7,l.y+l.ra*.7);cx.lineTo(LZ-8,y);cx.setLineDash([5,5]);cx.strokeStyle=T._b;cx.lineWidth=1.5;cx.stroke();cx.restore();}
this.text(p.sur,LZ,y-.08*z,z1,T._c,col(p),'left',{weight:800,halo:6});this.text(vt,LZ,y+1.02*mz,mz,T._h,T._b,'left',{weight:400,halo:5});this.text(v,RZ,y+.3*z,z1,T._c,col(p),'right',{weight:800,halo:6});
this.labels.push({pi:p.pi,x:LZ,y:y-l.ra,w:RZ-LZ,h:2*l.ra});
}
this.dim=1;
if(fx){let l=q.find(l=>l.p.pi===fol);if(l){let z=12*U*fp*l.sc;cx.font=`800 ${z}px ${T._c}`;let w=cx.measureText(l.p.sur).width+z*.9;cx.fillStyle=T._v;cx.fillRect(l.x+l.ra+5,l.y-z*.75,w,z*1.5);cx.strokeStyle=T.INK;cx.lineWidth=1.5;cx.strokeRect(l.x+l.ra+5,l.y-z*.75,w,z*1.5);this.text(l.p.sur,l.x+l.ra+5+z*.45,l.y+z*.3,z,T._c,T.INK,'left',{weight:800});}}
};
}
function size(w,bw){
$9=w;back=bw;U=W/w;fp=cl(w/358,1,1.3);_O.width=bw;_O.height=Math.round(bw*1920/W);cv.width=bw;cv.height=Math.round(bw*BH/W);S=bw/W;
for(let m in R){let r=R[m];r.S=S;r.layer.width=_O.width;r.layer.height=_O.height;Object.assign(r.T.aa,{size:13*U,_4:11.5*U,_B:11*U/.86});}_o=1;
}
let fit=()=>{let w=cv.clientWidth||$9;if(w&&(Math.abs(w-$9)>1||!back))size(w,Math.round(w*Math.min(devicePixelRatio||1,2)));};
fit();
let rr=()=>R[st.mode],md=()=>rr()._T(st.cat,st.mode),M=()=>md().M,col=()=>cl(Math.floor(st.head+1e-6),0,M()-1),last=()=>M()-1,pic=n=>n==null?-1:md().P.findIndex(p=>p.name===n);
let dt0=(m,i)=>{let d=m._e[m.cols[i]][0].split('-');return rr().T.$K[+d[0]-1]+' '+(+d[1]);},px=v=>v*U*fp,bo=(m,ni)=>ni===m.NN-1||m._e[ni+1][1]!==m._e[ni][1];
let shift=()=>st.mode==='week'&&Mw>WN?PT*cl(Math.round(st.head)-WN+1,0,Mw-WN):0;
function read(){
let c=rr().$4('A',st.cat);
if(st.whole&&st.mode==='week'&&Mw>WN){let xr=X0+PT*(Mw-1),f=Math.max(1,(xr+440)/W);c.x=(40+xr+480)/2;c.dist*=f;}else c.x+=shift();return c;
}
function tgt(){let r=rr(),p=pic(st.follow);return p>=0&&!st.whole?r.$v(st.cat,p,st.head,st.mode):st._d?r.$5(st.cat,st.head,st.mode):read();}
cam=read();
function draw(now){
let r=rr(),m=md(),sh=shift(),p=pic(st.follow);
r.T._l=100+(st.whole?0:sh);r.T._z=[640+sh,1060+sh];if(_a)r.ah='rgba(0,0,0,0)';
r.draw({cat:st.cat,mode:st.mode,head:st.head,cam,follow:p,t:rm||_a?0:(now-t0)/1000*.6,hud:false});
V.setTransform(1,0,0,1,0,0);V.drawImage(_O,0,Y0*S,W*S,BH*S,0,0,cv.width,cv.height);V.setTransform(S,0,0,S,0,0);over(r,m,p,now);
}
function over(r,m,p,now){
let T=r.T,nh=col(),c=D.cats[st.cat],ni=m.cols[nh],wk=m._e[ni][1],bp=dt0(m,nh);
let bh=px(43),ld=m.P.find(q=>q.rk[nh]===1),dn=c.dn[wk],l2=ld?(st.mode==='week'&&dn&&D.N[dn[0]]===ld.name?'DAYS AT #1 \u00b7 '+ld.sur+' '+dn[1]:'NO. 1 \u00b7 '+ld.sur):'';
V.font=`400 ${px(11)}px ${FM}`;let bw=Math.max(px(156),V.measureText(l2).width+px(18));
V.globalAlpha=.92;V.fillStyle=T._v;V.fillRect(40,20,bw,bh);V.globalAlpha=1;V.strokeStyle=T.INK;V.lineWidth=px(1.2);V.strokeRect(40,20,bw,bh);
V.textBaseline='alphabetic';V.textAlign='left';V.fillStyle=T.INK;V.font=`800 ${px(20)}px ${FD}`;V.fillText('WEEK '+wk,40+px(8),20+px(22));let w1=V.measureText('WEEK '+wk).width;
V.fillStyle=T._b;V.font=`400 ${px(11)}px ${FM}`;V.fillText((st.mode==='night'?'':'THRU ')+bp.toUpperCase(),40+px(13)+w1,20+px(22));V.fillText(l2,40+px(8),20+px(37));
V.textAlign='right';V.fillStyle=T.INK;V.font=`800 ${px(15)}px ${FD}`;V.fillText(c.t,W-30,52);V.fillStyle=T._b;V.font=`400 ${px(11)}px ${FM}`;V.fillText('TOP 10 \u00b7 RANK BY '+(st.mode==='week'?'WEEK':'NIGHT'),W-30,52+px(15));V.textAlign='left';
}
let _Q=()=>o.$q&&o.$q(st,api),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function step(now){
run=0;if(!ready||!vis||document.hidden)return;
let dt=cl((now-lt)/1000,0,.1);lt=now;let b=0;
if(st._K){let s=st._K,k=cl((now-s.t)/(s.d*1000));st.head=s.a+(s.b-s.a)*io(k);if(k>=1){st.head=s.b;st._K=null;s.f&&s.f();}b=1;_Q();}
else if(st._d){st.head+=st.speed*dt;if(st.head>=last()){st.head=last();st._d=0;}b=1;_Q();}
let g=tgt();let off=0;for(let k of['x','y','dist','pitch'])off=Math.max(off,Math.abs((cam[k]||0)-(g[k]||0))/(k==='pitch'?.05:k==='dist'?2:.25));
if(rm||off<=1)cam=Object.assign({},g);else{cam=_N.__(cam,g,dt,st._d?8:3.2);b=1;}
let na=st._d?0:1;for(let k in R){let r0=R[k];r0._P=rm?na:(r0._P==null?1:r0._P)+(na-(r0._P==null?1:r0._P))*Math.min(1,dt*7);if(Math.abs(r0._P-na)>.01)b=1;}
let $w=!rm&&!_a?Math.floor((now-t0)/1000*6):-1;
if(b||_o||$w!==a4){let a=performance.now();draw(now);a4=$w;_o=0;if(ts.length<60&&(ts.push(performance.now()-a),ts.length===60)){let d=ts.slice().sort((x,y)=>x-y)[30];_a=d>50?2:d>34?1:0;}}
if(b)_q();else if(!rm&&_a<2){clearTimeout(tm);tm=setTimeout(_q,170);}
}
let _q=()=>{if(!run)run=requestAnimationFrame(step);};
let to=(a,b,d,f)=>{st._K={a,b,d,f,t:performance.now()};};
let api={st,ready:null,lost:null,
now(){return{m:md(),col:col()};},ini,aA,
set(x){Object.assign(st,x);_o=1;_Q();_q();},
play(f){if(rm){st.head=last();_o=1;_Q();_q();return;}st._K=null;st.whole=0;st.head=f==null?(st.head>=last()?Math.max(0,last()-WN):st.head):f;st._d=1;az[st.cat+st.mode]=1;_Q();_q();},
aC(){api.play(Math.max(0,last()-WN));},
pause(){st._d=0;st._K=null;_Q();_q();},
head(h,sn){st._d=0;st._K=null;st.head=cl(h,0,last());if(sn){let z=Math.round(st.head);if(rm)st.head=z;else to(st.head,z,.22);}_o=1;_Q();_q();},
follow(n){st.follow=n===st.follow?null:n;st.whole=0;_o=1;_Q();_q();},
release(){api.follow(st.follow);},
$r(m){if(m===st.mode)return;let a=md(),d=a._e[a.cols[col()]][0];st.mode=m;let b=md();let j=0;for(let i=0;i<b.M;i++)if(b._e[b.cols[i]][0]<=d)j=i;st.head=j;st._d=0;st._K=null;if(m==='night')st.whole=0;_o=1;cam=read();_Q();_q();},
$T(c){
if(c===st.cat)return;let $j=st.follow,go=()=>{st.cat=c;api.lost=pic($j)<0?$j:null;if(pic($j)<0)st.follow=null;st._K=null;
if(az[c+st.mode]||rm){st.head=rm?last():0;if(!rm)to(0,last(),.5);}else api.play(Math.max(0,last()-WN));_o=1;_Q();_q();};
st._d=0;if(rm)return go();st._K={a:st.head,b:0,d:.25,f:go,t:performance.now()};_q();
},
whole(x){st.whole=x==null?!st.whole:x;if(st.whole)st.follow=null;_o=1;_Q();_q();},
hit(cx0,cy0){
let b=cv.getBoundingClientRect(),x=(cx0-b.left)/b.width*W,y=(cy0-b.top)/b.height*BH+Y0,r=rr();
for(let l of r.labels)if(x>l.x-8&&x<l.x+l.w+8&&y>l.y-6&&y<l.y+l.h+6)return l.pi;
let best=-1,bd=22*U;for(let h of r.$2)for(let i=0;i<h.pts.length-1;i++){let a=h.pts[i],c=h.pts[i+1],dx=c[0]-a[0],dy=c[1]-a[1],t=cl(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)),d=Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);if(d<bd){bd=d;best=h.pi;}}
return best;
},
rows(i){
let m=md(),h=i==null?col():i,d=D.cats[st.cat].dp,tp=rr().bg(st.cat,h,st.mode),n={};tp.forEach(t=>n[t._L]=(n[t._L]||0)+1);
return tp.map(t=>{let p=m.P[t.pi],pv=h>0?p.rk[h-1]:-1;return{name:t.name,_B:t._B,_L:t._L,tie:n[t._L]>1,value:d>1?uv(m,p,h):t.value,dp:d,chg:pv<0?0:pv===0?'new':pv-p.rk[h]};});
},
info(n){let m=md(),p=m.P[pic(n)];if(!p)return null;let h=col(),d=D.cats[st.cat].dp;return{_B:p._B,_L:p.rk[h],value:d>1?uv(m,p,h):p.val[h],best:p.best,w1:$S[st.mode].cats[st.cat]._Y[p.pi].w1,sur:p.sur};},
_p(){let m=md();return m.cols.map((ni,i)=>({i,d:dt0(m,i),w:m._e[ni][1],end:bo(m,ni)}));},
snapshot(c){
let k=[Object.assign({},st),$9,back];Object.assign(st,{cat:c,mode:'week',follow:null,_d:0,_K:null,whole:0});size(358,1080);st.head=last();cam=read();_a=0;draw(t0+1500);
let u=cv.toDataURL('image/png');Object.assign(st,k[0]);size(k[1],k[2]);cam=read();_q();return u;
}};
api.ready=Promise.race([Promise.all(a3.map(f=>document.fonts.load(f,'\u010c\u0106\u015eA1').catch(()=>0))),new Promise(r=>setTimeout(r,2500))]).then(()=>{ready=1;st.head=last();cam=read();_o=1;_q();setTimeout(auto,350);return api;});
let auto=()=>{if(o.autoplay!==false&&ready&&ratio>=.6&&!az[st.cat+st.mode]&&st.mode==='week'&&!rm&&!st.follow&&!st._d&&!st._K)api.play(Math.max(0,last()-WN));};
new ResizeObserver(()=>{fit();_q();}).observe(cv);
if(G.IntersectionObserver)new IntersectionObserver(es=>{for(let e of es){vis=e.isIntersecting;ratio=e.intersectionRatio;if(vis){lt=performance.now();_q();auto();}}},{threshold:[0,.6]}).observe(cv);
document.addEventListener('visibilitychange',()=>{lt=performance.now();_q();});
return api;
}};
})(window);
(function(){
'use strict';
let root=document.getElementById('sr');if(!root||!window.$p||!window._N)return;
let $=(s,r)=>(r||root).querySelector(s),$$=(s,r)=>[].slice.call((r||root).querySelectorAll(s));
let reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,cats=Object.keys(D.cats);
let cv;try{cv=document.createElement('canvas');if(!cv.getContext('2d'))return;}catch(e){return;}
root.classList.add('sr-js');
let box=$('.sr-bd'),tiles=$$('.sr-tile'),tbody={},ord=n=>n+(['th','st','nd','rd'][(n%100>10&&n%100<14)?0:(n%10<4?n%10:0)]),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
let el={play:$('.sr-play'),scrub:$('.sr-scrub'),tk:$('.sr-tk'),read:$('.sr-read'),seg:$$('.sr-seg button'),follow:$('.sr-follow'),whole:$('.sr-whole')};
cv.setAttribute('role','img');cv.setAttribute('tabindex','-1');box.appendChild(cv);
let $U=(location.hash.match(/#sr-(points|rebounds|assists|steals)/)||[])[1]||'points';
let B=$p.a2(cv,D,{cat:$U,$q:_1});if(/srdebug/.test(location.search))window['__sr']=B;
let aD={play:'<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 24 24" width="22" height="22"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>',a5:'<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 5a7 7 0 1 0 6.6 9.3" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 1.5v7l5-3.5z" fill="currentColor"/></svg>'};
let last='',_F=false,bv='',aF=null;
function av(n){let c=B.aA(n);return c&&D.hs.u?`<i class="av f" style="background-position:-${c[0] * 28}px -${c[1] * 28}px"></i>`:`<i class="av">${B.ini(n)}</i>`;}
function fmt(v,dp){return v.toFixed(dp);}
function $a(api){
let st=api.st,rows=api.rows(),c=D.cats[st.cat],b=tbody[st.cat];
b.innerHTML=rows.map(r=>`<tr class="${r._L === 1 ? 'lead' : ''}${st.follow === r.name ? ' me' : ''}" data-p="${esc(r.name)}"><td><b>${r.tie ? 'T' : ''}${r._L}</b><td>${av(r.name)}<button class="sr-pb" data-p="${esc(r.name)}">${esc(r.name)}</button>${r.chg === 'new' ? '<i class="chg n">NEW</i>' : r.chg ? `<i class="chg ${r.chg > 0 ? 'u' : 'd'}">${Math.abs(r.chg)}</i>` : ''}<td>${r._B}<td>${fmt(r.value, r.dp)}`).join('');
}
function _2(api){
let st=api.st,f=el.follow;
if(!st.follow){f.className='sr-follow';f.innerHTML=(api.lost?'Not in this top 10. ':'')+'Tap a line or a name to follow one player.';return;}
let i=api.info(st.follow),c=D.cats[st.cat],now=i._L?`No. ${i._L} now \u00b7 ${fmt(i.value, c.dp)} ${c.u}`:'Outside the top 10 this week';
let was=i.w1?`was ${ord(i.w1)} in week 1`:'not ranked in week 1',best=i.best&&i.best<i._L?` \u00b7 best: No. ${i.best}`:'';
f.className='sr-follow on';f.innerHTML=`<div class="fh"><span>FOLLOWING</span><button class="sr-let">LET GO \u00d7</button></div><b>${esc(i.sur)} \u00b7 ${i._B}</b><p>${now} \u00b7 ${was}${best}</p>`;
}
function _I(api){
let st=api.st,_p=api._p(),M=_p.length;
el.scrub.max=M-1;el.tk.innerHTML=_p.filter(s=>s.end).map(s=>`<span style="--f:${M > 1 ? s.i / (M - 1) : 1}">W${s.w}</span>`).join('');
el.seg.forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===st.mode));
}
function _1(st,api){
if(!api||!api.rows)return;
let now=api.now(),key=[st.cat,st.mode,now.col,st.follow,api.lost].join('|');
if(!_F)el.scrub.value=st.head;
el.play.innerHTML=st._d?aD.pause:(st.head>=api._p().length-1?aD.a5:aD.play);el.play.setAttribute('aria-label',st._d?'Pause':(st.head>=api._p().length-1?'Replay':'Play'));
if(key===last)return;
let first=!last,_R=first||last.split('|')[0]!==st.cat,$b=first||last.split('|')[1]!==st.mode;last=key;
if(_R){tiles.forEach(t=>{let on=t.dataset.c===st.cat;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;});$$('.sr-t').forEach(s=>s.classList.toggle('on',s.dataset.c===st.cat));}
if(_R||$b)_I(api);
let _p=api._p(),s=_p[now.col]||_p[0];
el.read.textContent=st.mode==='week'?`WEEK ${s.w} \u00b7 THRU ${s.d.toUpperCase()}`:`WEEK ${s.w} \u00b7 ${s.d.toUpperCase()}`;
el.scrub.setAttribute('aria-valuetext',st.mode==='week'?`Week ${s.w}, ${s.d}`:`${s.d}, week ${s.w}`);
$a(api);_2(api);
let rows=api.rows(),nm=i=>rows[i]?rows[i].name:'';cv.setAttribute('aria-label',`${D.cats[st.cat].t}, ${st.mode === 'week' ? 'week ' + s.w : s.d}: ${rows.slice(0, 3).map((r, i) => r.name + ' ' + (i + 1 === 1 ? 'No. 1' : ord(i + 1))).join('; ')}. The table lists all ten.`);
}
cats.forEach(c=>{tbody[c]=$('#sr-'+c+' tbody');});
B.ready.then(api=>{
_I(api);_1(api.st,api);el.whole.hidden=!(D.n[D.n.length-1][1]>6);
api.set({});requestAnimationFrame(()=>requestAnimationFrame(()=>box.classList.add('on')));
});
$('.sr-tiles').setAttribute('role','tablist');tiles.forEach(t=>t.setAttribute('role','tab'));
tiles.forEach((t,i)=>{
t.addEventListener('click',e=>{e.preventDefault();try{history.replaceState(null,'','#sr-'+t.dataset.c);}catch(x){}B.ready.then(()=>{B.st.lost=null;B.$T(t.dataset.c);});});
t.addEventListener('keydown',e=>{let k={$k:1,$z:-1}[e.key];if(!k)return;e.preventDefault();let n=tiles[(i+k+tiles.length)%tiles.length];n.focus();n.click();});
});
el.play.addEventListener('click',()=>{let s=B.st;if(s._d)B.pause();else if(s.head>=B._p().length-1)B.aC();else B.play(s.head);});
el.scrub.addEventListener('pointerdown',()=>{_F=true;});
el.scrub.addEventListener('input',()=>B.head(+el.scrub.value));
el.scrub.addEventListener('change',()=>{_F=false;B.head(+el.scrub.value,true);});
el.scrub.addEventListener('pointerup',()=>{_F=false;});
el.scrub.addEventListener('keydown',e=>{let k={$k:1,a6:1,$z:-1,aG:-1}[e.key];if(!k)return;e.preventDefault();B.head(Math.round(B.st.head)+k,true);});
el.seg.forEach(b=>b.addEventListener('click',()=>{B.$r(b.dataset.m);last='';_1(B.st,B);}));
el.whole.addEventListener('click',()=>{B.whole();el.whole.setAttribute('aria-pressed',B.st.whole);});
cv.addEventListener('click',e=>{let h=B.hit(e.clientX,e.clientY);if(h<0)return;B.follow(B.now().m.P[h].name);});
root.addEventListener('click',e=>{
let t=e.target;
if(t.closest('.sr-let')){B.release();return;}
let pb=t.closest('.sr-pb'),row=t.closest('.sr-table tr[data-p]'),wk=t.closest('.sr-wk');
if(wk){B.$r('week');B.head(B._p().findIndex(s=>s.w===+wk.dataset.w),true);last='';_1(B.st,B);go();return;}
let name=pb?pb.dataset.p:row&&row.dataset.p;if(!name)return;
let c=pb&&pb.closest('.sr-card')?pb.closest('.sr-card').dataset.c:B.st.cat;
if(pb&&pb.closest('.sr-card')){B.st.follow=name;if(c!==B.st.cat)B.$T(c);else B.set({follow:name});go();}else B.follow(name);
});
function go(){box.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});}
})();
})();