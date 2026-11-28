(function(){let D=window.SRD;
(function(G){
'use strict';
let $q={
_t:'#C8372D',_0:'#8F2A22',$V:'#F6DCD7',INK:'#1D1D1D',$r:'#41413F',_b:'#8D8D8A',_p:'#C9C9C4',
_Q:'#F4F4F1',_C:'#FBFBF8',aY:'#EDEDE8',aJ:'#2B3A40',_U:.16,_V:.085,
_h:'"Big Shoulders Display","DIN Condensed",sans-serif',_f:'"Space Mono",Menlo,monospace',$k:'"Caveat","Noteworthy",cursive',
aj:[60,220,940,1460],$H:[70,236,400,346],
$s:190,_R:64,_u:[130,690],_e:[806,850],_q:884,_v:[712,935],_k:104,
$4:{x:68,y:24,size:16},ak:{x:68,y:100,size:64},$5:{x:68,y:126,size:14},$I:'DATA: ESPN',
$t:{size:30,_H:24,al:12,_y:16},
_j:{w:14,h:14},_o:{w:9,h:8},_i:{w:4,a:.75},_w:{_8:[8,8],w:3},
_r:{w:16,h:14},_9:6,$W:.7,SAMPLES:8,$X:.1,_z:.28,$u:.18,
$l:{aK:8},$v:'always',
$w:{dist:1,pitch:0,_1:370},am:{dist:.65,pitch:40,_2:120,row:5.5},$6:{dist:1,pitch:0,y:1155,screenY:980},
$x:{dist:.7,pitch:36,_2:110},
aL:{points:{n:1,_W:'THE SCORING RACE',title:'POINTS PER GAME',unit:'PPG'},steals:{n:2,_W:'THE STEALS RACE',title:'STEALS PER GAME',unit:'SPG'},
rebounds:{n:3,_W:'THE REBOUNDING RACE',title:'REBOUNDS PER GAME',unit:'RPG'},assists:{n:4,_W:'THE PASSING RACE',title:'ASSISTS PER GAME',unit:'APG'}},
$Y:1,
aM:{},
ALWAYS:['Luka Don\u010Di\u0107'],
$Z:'PER GAME \u00B7 THROUGH {THRU} \u00B7 DATA: ESPN BOX SCORES \u00B7 QUALIFIED: 70% OF TEAM GAMES',ag:{points:'PTS',steals:'STL',rebounds:'REB',assists:'AST'},
OUTSIDE:'OUTSIDE TOP 10',$J:'WEEK ',$y:['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']
};
let $0=(a,b)=>{for(let k in b)a[k]=(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k]&&typeof a[k]==='object')?$0(a[k],b[k]):b[k];return a;};
let _g=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),_G=(a,b,t)=>a+(b-a)*t;
let E={io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out:t=>1-Math.pow(1-t,3),aN:t=>-(Math.cos(Math.PI*t)-1)/2,lin:t=>t,
aO:t=>{t=_g(t);return t<.75?1.06*E.out(t/.75):1.06-.06*E.aN((t-.75)/.25);}};
let hash=n=>{let s=Math.sin(n*127.1+311.7)*43758.5453;return(s-Math.floor(s))*2-1;};
let sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],$1=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
let an=a=>{let l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l];};
let W=1080,H=1920,_3=30,$z=(H/2)/Math.tan(20*Math.PI/180),ao=t=>t*t*(3-2*t);
function $d(k){
let p=k.pitch*Math.PI/180,y=(k.yaw||0)*Math.PI/180,h=[Math.sin(y),Math.cos(y)],t=[k.x,k.y,k.z||0];
let pos=[t[0]+k.dist*Math.sin(p)*h[0],t[1]+k.dist*Math.sin(p)*h[1],t[2]+k.dist*Math.cos(p)];
let f=an(sub(t,pos)),r=an($1([-h[0],-h[1],0],f)),u=$1(f,r);
return{pos,f,r,u,foc:(H/2)/Math.tan((k.fov||40)*Math.PI/360)};
}
let ap=['x','y','z','dist','pitch','yaw','roll','fov'];
let $K=(a,b,u)=>{let o={};for(let k of ap)o[k]=_G(a[k]??(k==='fov'?40:0),b[k]??(k==='fov'?40:0),u);return o;};
let _4=(cur,tgt,dt,rate=4)=>{let o={},a=1-Math.exp(-rate*dt);for(let k of ap)o[k]=_G(cur[k]??0,tgt[k]??0,a);return o;};
let $L=n=>{let w=n.split(' ').filter(Boolean);while(w.length>1&&/^(jr\.?|sr\.?|ii|iii|iv)$/i.test(w[w.length-1]))w.pop();return w[w.length-1].toUpperCase();};
class aq{
constructor(canvas,data,$7){
this.cv=canvas;this.$8=canvas.getContext('2d');this.cx=this.$8;this.data=data;this.T=$0(JSON.parse(JSON.stringify($q)),$7||{});
this.S=canvas.width/W;this.o=[0,0];this.__={};this.$9=[];this.labels=[];
this.layer=document.createElement('canvas');this.layer.width=canvas.width;this.layer.height=canvas.height;this.lx=this.layer.getContext('2d');
let g=document.createElement('canvas');g.width=g.height=220;let gx=g.getContext('2d'),im=gx.createImageData(220,220);
for(let i=0;i<im.data.length;i+=4){let v=Math.random()<.5?0:255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.random()*9;}gx.putImageData(im,0,0);
this.$2=this.$8.createPattern(g,'repeat');
}
_S(cat,mode='week'){
let key=cat+mode;if(this.__[key])return this.__[key];
let T=this.T,c=this.data.cats[cat],_d=c._d||this.data.ar._d,NN=_d.length,K=T.SAMPLES;
let wk=_d.map(n=>n[1]),$e=i=>i===NN-1||wk[i+1]!==wk[i];
let cols=[];for(let i=0;i<NN;i++)if(mode==='night'||$e(i))cols.push(i);
let _T=[];for(let i=0;i<NN;i++)if($e(i))_T.push(i);
let M=cols.length,xc=i=>_G(T._u[0],T._u[1],M>1?i/(M-1):1),$M=r=>T.$s+(r-1)*T._R,band=(T._e[0]+T._e[1])/2;
let P=c.$f.map((p,pi)=>{
let rkN=[],$N=[],pr=p.r.replace(/~(.)/g,(_,c)=>'0'.repeat(parseInt(c,36)));let k=0;
for(let i=0;i<NN;i++){let ch=pr[i];if(ch==='0'||ch===undefined){rkN.push(0);$N.push(0);}else{rkN.push(ch==='a'?10:+ch);$N.push(parseInt(p.v.substr(k*3,3),36)/10);k++;}}
return{pi,name:p.name,_y:p._y,f:p.f,rkN,$N,rk:cols.map(i=>rkN[i]),val:cols.map(i=>$N[i]),sur:p.s||$L(p.name),aP:(pi*7)%5};
});
let last=M-1,fin=p=>p.rkN[NN-1];
for(let p of P){
let f=fin(p),$_=_T.some(i=>p.rkN[i]===1);
p._a=f===1?'lead':(f>=2&&f<=3)?'top3':((f>=4&&f<=T.$l.aK)||$_)?'ctx':'other';
p.best=Math.min(...p.rkN.filter(Boolean));p.always=T.ALWAYS.includes(p.name)&&f>=1&&f<=10;if(p.always&&p._a==='other')p._a='ctx';
}
for(let i=0;i<M;i++){let by={};for(let p of P)if(p.rk[i])(by[p.rk[i]]=by[p.rk[i]]||[]).push(p);for(let r in by){let g=by[r].sort((a,b)=>a.pi-b.pi);g.forEach((p,j)=>{(p.tie=p.tie||[])[i]=(j-(g.length-1)/2)*2*T._9;});}}
for(let p of P){
p.ys=p.rk.map((r,i)=>r?$M(r)+((p.tie&&p.tie[i])||0):band+(p.aP-2)*4);
let first=p.rk.findIndex(r=>r>0),s=p._a==='other'?Math.max(0,first-1):0,path=[];
for(let i=s;i<M-1;i++)for(let j=0;j<K;j++){let t=j/K,e=ao(_g((t-(1-T.$W)/2)/T.$W));path.push([_G(xc(i),xc(i+1),t),_G(p.ys[i],p.ys[i+1],e),i+t]);}
path.push([xc(M-1),p.ys[M-1],M-1]);p.s=s;p.path=path;
}
let lead=P.find(p=>p._a==='lead');let _A=null;
if(lead){let i=_T.length-1;while(i>=0&&lead.rkN[_T[i]]===1){_A=wk[_T[i]];i--;}}
let _D=0;if(_A!=null){let c=cols.findIndex(i=>wk[i]>=_A);_D=c<0?0:c;}
let $A=[];for(let p of P){if(p._a==='lead')continue;let w=_T.map((n,i)=>[i,p.rkN[n]]).filter(a=>a[1]===1).map(a=>a[0]);if(w.length)$A.push({pi:p.pi,c0:w[0],c1:w[w.length-1],text:'NO. 1 \u00B7 WK '+(w[0]+1)+(w.length>1?'-'+(w[w.length-1]+1):'')});}
return this.__[key]={cat,mode,M,NN,_d,cols,P,xc,$M,band,$A,_A,_D,label:c.label,unit:c.unit,lead};
}
org(cat){return this.T.aM[cat]||[0,0];}
$3(m,head){return m.xc(_g(head,0,m.M-1));}
$O(page='A',cat){let T=this.T,o=this.org(cat);if(page==='B'){let c=T.$6;return{x:540+o[0],y:c.y-(c.screenY-960)/c.dist+o[1],z:0,dist:c.dist*$z,pitch:c.pitch,yaw:0,roll:0,fov:40};}let c=T.$w;return{x:540+o[0],y:960-c._1+o[1],z:0,dist:c.dist*$z,pitch:c.pitch,yaw:0,roll:0,fov:40};}
$P(cat,head,mode){let m=this._S(cat,mode),c=this.T.am,o=this.org(cat);return{x:this.$3(m,head)+c._2+o[0],y:m.$M(c.row)+o[1],z:0,dist:c.dist*$z,pitch:c.pitch,yaw:0,roll:0,fov:40};}
$m(cat,pi,head,mode){let m=this._S(cat,mode),c=this.T.$x,p=m.P[pi],h=_g(head,0,m.M-1),y=this._$(p,h)[1],o=this.org(cat);return{x:this.$3(m,h)+c._2+o[0],y:Math.min(y,m.band-60)+o[1],z:0,dist:c.dist*$z,pitch:c.pitch,yaw:0,roll:0,fov:40};}
_$(p,head){let K=this.T.SAMPLES,f=_g((head-p.s)*K,0,p.path.length-1),i=Math.floor(f),a=p.path[i],b=p.path[Math.min(i+1,p.path.length-1)],t=f-i;return[_G(a[0],b[0],t),_G(a[1],b[1],t)];}
aQ(cat,head,mode){let m=this._S(cat,mode),i=_g(Math.floor(head+1e-6),0,m.M-1);return m.P.filter(p=>p.rk[i]).sort((a,b)=>a.rk[i]-b.rk[i]||a.pi-b.pi).map(p=>({_I:p.rk[i],name:p.name,_y:p._y,value:p.val[i],pi:p.pi}));}
pj(x,y,z){let C=this.C,d=[x+this.o[0]-C.pos[0],y+this.o[1]-C.pos[1],z-C.pos[2]],cz=dot(d,C.f),s=C.foc/Math.max(cz,1e-3);return[W/2+dot(d,C.r)*s,H/2-dot(d,C.u)*s,cz];}
_s(pts,o={}){
let cx=this.cx,w=o.w||2.3,col=o.col||this.T.INK,a=(o.a??.9)*this.dim,j=o.j??.8,sd=o.seed||0,B=this.$n;
if(pts.length<2||a<=0)return;if(o._8)cx.setLineDash(o._8);
for(let k=0;k<(o._J?1:2);k++){cx.beginPath();
pts.forEach((p,i)=>{let jx=hash(sd+i*7.31+k*91+B*13.1)*j,jy=hash(sd+i*3.77+k*57+B*7.7)*j;i?cx.lineTo(p[0]+jx,p[1]+jy):cx.moveTo(p[0]+jx,p[1]+jy);});
cx.strokeStyle=col;cx.globalAlpha=a*(k?.38:1);cx.lineWidth=k?w*.55:w;cx.lineCap=cx.lineJoin='round';cx.stroke();}
cx.globalAlpha=1;cx.setLineDash([]);
}
$Q(S,fill,stroke){let cx=this.cx;cx.beginPath();S.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.globalAlpha=this.dim;cx.fillStyle=fill;cx.fill();if(stroke){cx.strokeStyle=fill;cx.lineWidth=1.1;cx.stroke();}cx.globalAlpha=1;}
text(s,x,y,size,font,col,align='left',o={}){
let cx=this.cx;cx.save();cx.translate(x,y);if(o.rot)cx.rotate(o.rot*Math.PI/180);cx.font=`${o.weight || 700} ${size}px ${font}`;cx.textAlign=align;cx.textBaseline=o.base||'alphabetic';cx.globalAlpha=(o.a??1)*this.dim;
if(o.halo){cx.lineWidth=o.halo;cx.strokeStyle=this.T._Q;cx.lineJoin='round';cx.strokeText(s,0,0);}
if(o.outline){cx.lineWidth=o.outline;cx.strokeStyle=col;cx.lineJoin='round';cx.strokeText(s,0,0);}else{cx.fillStyle=col;cx.fillText(s,hash(this.$n+x*.3)*.4,hash(this.$n*2+y*.3)*.4);}
cx.restore();
}
$g(a,b){let C=this.C,o=this.o,f=p=>{let d=[p[0]+o[0]-C.pos[0],p[1]+o[1]-C.pos[1],p[2]-C.pos[2]];return[dot(d,C.r),dot(d,C.u),dot(d,C.f)];},ca=f(a),cb=f(b);
if(ca[2]<_3&&cb[2]<_3)return null;let A=ca,B=cb;
if(ca[2]<_3){let t=(_3-ca[2])/(cb[2]-ca[2]);A=[_G(ca[0],cb[0],t),_G(ca[1],cb[1],t),_3];}else if(cb[2]<_3){let t=(_3-cb[2])/(ca[2]-cb[2]);B=[_G(cb[0],ca[0],t),_G(cb[1],ca[1],t),_3];}
return[[W/2+A[0]*C.foc/A[2],H/2-A[1]*C.foc/A[2]],[W/2+B[0]*C.foc/B[2],H/2-B[1]*C.foc/B[2]]];}
_X(s,col,w,a,_8){let cx=this.cx;cx.beginPath();cx.moveTo(s[0][0],s[0][1]);cx.lineTo(s[1][0],s[1][1]);cx.strokeStyle=col;cx.globalAlpha=a*this.dim;cx.lineWidth=w;cx.setLineDash(_8||[]);cx.stroke();cx.setLineDash([]);cx.globalAlpha=1;}
draw(st){
let T=this.T,$B=st.$B||[st],mode=st.mode||'week',mx=this.$8,lx=this.lx;
this.C=$d(st.cam);this.$n=Math.floor((st.t||0)*10);this.dim=1;this.$9=[];this.labels=[];this.o=[0,0];
mx.setTransform(this.S,0,0,this.S,0,0);mx.globalAlpha=1;this.cx=mx;this.$R(st);
lx.setTransform(this.S,0,0,this.S,0,0);lx.globalCompositeOperation='source-over';lx.globalAlpha=1;lx.clearRect(0,0,W,H);this.cx=lx;
if(this.$o)this.$o(st);
for(let pg of $B){
let m=this._S(pg.cat,pg.mode||mode),head=_g(pg.head,0,m.M-1),pod=pg.pod||null,nh=_g(Math.floor(head+1e-6),0,m.M-1),_x=(pod?1-.75*(pod._x??0):1)*(pg.a??1);
this.o=this.org(pg.cat);this.as(m,head,nh,pg.follow??-1,_x,pg);if(pod&&this.at)this.at(m,pod,pg);this.o=[0,0];
}
if(this.$C)this.$C(st);
this.mask(lx);this.cx=mx;mx.setTransform(1,0,0,1,0,0);mx.drawImage(this.layer,0,0);mx.setTransform(this.S,0,0,this.S,0,0);
let act=$B[st.active??0],ma=this._S(act.cat,act.mode||mode),ha=_g(act.head,0,ma.M-1);
if(st.hud!==false)this.hud(ma,ha,_g(Math.floor(ha+1e-6),0,ma.M-1),st);
if(this.T.$Y){mx.globalAlpha=this.T.$Y;mx.fillStyle=this.$2;mx.fillRect(0,0,W,H);mx.globalAlpha=1;}
}
$R(st){let mx=this.cx;mx.fillStyle=this.T._Q;mx.fillRect(0,0,W,H);this.grid();}
mask(lx){
let[x0,y0,x1,y1]=this.T.aj;lx.globalCompositeOperation='destination-in';let g=lx.createLinearGradient(0,y0,0,y1);
g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(30/(y1-y0),'rgba(0,0,0,1)');g.addColorStop(1-36/(y1-y0),'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');lx.fillStyle=g;lx.fillRect(0,0,W,H);
g=lx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(6/(x1-x0),'rgba(0,0,0,1)');g.addColorStop(1-6/(x1-x0),'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');lx.fillStyle=g;lx.fillRect(0,0,W,H);lx.globalCompositeOperation='source-over';
}
grid(){
let T=this.T;
for(let[step,a,w]of[[40,T._V,1],[200,T._U,1.4]])for(let k=0;k<2;k++){
for(let v=-1400;v<=3000;v+=step){if(step===40&&v%200===0)continue;let s=k?this.$g([-1400,v,0],[3200,v,0]):this.$g([v,-1400,0],[v,3400,0]);if(s)this._X(s,T.aJ,w,a);}}
}
as(m,head,nh,fol,_x,pg){
let T=this.T,cx=this.cx,cat=T.aL[m.cat]||{n:0,_W:'',title:m.label,unit:m.unit},_K=pg.pod&&(pg.pod._x??0)>.5,tc=pg.aX||null,k=key=>tc?_g(tc[key]??0):1;
this.dim=_x;let pj=(x,y,z=0)=>this.pj(x,y,z),X=T._u,B=T._e,R=m.$M,sc0=()=>this.C.foc/pj(0,0)[2];
let nOf=T.au?T.au.indexOf(m.cat)+1:cat.n;
let $D=Math.acos(_g(-this.C.f[2],-1,1))*180/Math.PI,aR=_g(1-($D-6)/14);this.dim=_x*aR;
this.dim=_x*k('axis');
if(!_K)for(let r=1;r<=10;r++){let y=R(r),s=this.$g([X[0]-24,y,0],[X[1]+10,y,0]);if(s)this._X(s,T._b,1,.3,[4,6]);let q=pj(T._k,y);
this.text(String(r),q[0],q[1],22*this.C.foc/q[2],T._f,r===1?T.INK:T._b,'right',{base:'middle'});}
if(!_K&&k('one')>0){let c=pj(88,R(1)),rr=20*this.C.foc/c[2];cx.beginPath();cx.arc(c[0],c[1],rr,-Math.PI/2,-Math.PI/2+6.2832*k('one')*1.06);cx.strokeStyle=T.INK;cx.globalAlpha=.9*_x;cx.lineWidth=2.2;cx.stroke();cx.globalAlpha=1;}
this.dim=_x*k('band');let fb=[[X[0]-24,B[0]],[X[1]+10,B[0]],[X[1]+10,B[1]],[X[0]-24,B[1]]].map(p=>pj(p[0],p[1]));
this.$Q(fb,T._p+'66');for(let i=0;i<28;i++){let x=X[0]-24+i*22,s=this.$g([x,B[0],0],[x-20,B[1],0]);if(s&&x<X[1]+30)this._X(s,T._b,1,.3);}
this._s(fb.concat([fb[0]]),{w:1.8,a:.6,seed:5});
let q=pj(T._v[0],(B[0]+B[1])/2+5);this.text(T.OUTSIDE,q[0],q[1],14*this.C.foc/q[2],T._f,T._b,'left');
this.dim=_x*k('axis');
for(let i=0;i<m.M;i++){let ni=m.cols[i],w=m._d[ni][1],aw=ni===m.NN-1||m._d[ni+1][1]!==w;if(!aw)continue;let dd=m._d[ni][0].split('-'),last=i===m.M-1;
q=pj(m.xc(i),T._q);this.text(last?T.$y[+dd[0]-1]+' '+(+dd[1]):'WK '+w,q[0],q[1],17*this.C.foc/q[2],T._f,last?T.INK:T._b,'center',{base:'middle'});}
this.dim=_x;
let ax=m.P.filter(p=>p.s<=head),K=T.SAMPLES,ranked=(a,b)=>(b.rk[nh]||99)-(a.rk[nh]||99),red=pg.red??1,gh=k('ghost');
for(let p of m.P){if(p._a==='other')continue;let i0=Math.max(0,Math.floor((head-p.s)*K));if(i0>=p.path.length-1)continue;let pts=p.path.slice(i0);
if(p._a==='lead'&&red>0&&red<1){let xr=X[1]-(X[1]-X[0])*red,a=pts.filter(s=>s[0]<=xr),b=pts.filter(s=>s[0]>=xr-1);this._s(a.map(s=>pj(s[0],s[1],0)),{w:3,col:T._b,a:T.$X*gh,j:.3,seed:p.pi,_J:true});this._s(b.map(s=>pj(s[0],s[1],0)),{w:7,col:T._t,a:.8,j:.3,seed:p.pi,_J:true});}
else this._s(pts.map(s=>pj(s[0],s[1],0)),{w:p._a==='lead'&&red>=1&&tc?7:3,col:p._a==='lead'&&red>=1?T._t:T._b,a:(p._a==='lead'&&red>=1&&tc?.8:T.$X*gh)*(fol===p.pi?4:1),j:.3,seed:p.pi,_J:true});}
for(let _a of['other','ctx','top3','lead']){let g=ax.filter(p=>p._a===_a).sort(ranked);
if(_a==='top3'||_a==='lead')for(let p of g)this.aa(p,head);
for(let p of g){let $a=fol===p.pi,a=fol>=0&&!$a?.45:1;this.dim=_x*a;this.line(m,p,head,$a,_a,red);}}
this.dim=_x;
if(m.mode==='week')for(let p of ax)if(p._a==='lead')for(let i=0;i<=Math.floor(head+1e-6);i++){let c=pj(m.xc(i),p.ys[i],T._j.h),r=6.5*this.C.foc/c[2],sol=p.rk[i]===1;
if(red<1&&m.xc(i)<X[1]-(X[1]-X[0])*red)continue;cx.beginPath();cx.arc(c[0],c[1],r,0,7);cx.fillStyle=sol?T._t:T._C;cx.globalAlpha=this.dim;cx.fill();cx.strokeStyle=T._t;cx.lineWidth=2.4;cx.stroke();cx.globalAlpha=1;}
this.dim=_x;if(!_K&&(!tc||k('labels')>0)){this.dim=_x*(tc?k('labels'):1);this._5(m,head,nh,fol);}
this.dim=1;
}
cut(p,head){let K=this.T.SAMPLES,n=Math.floor((head-p.s)*K+1e-6)+1,pts=p.path.slice(0,Math.max(0,Math.min(n,p.path.length)));if(n<p.path.length&&pts.length&&head>pts[pts.length-1][2]+1e-6){let q=this._$(p,head);pts.push([q[0],q[1],head]);}return pts;}
aS(pts,ab){let o=[];let cur=null;for(let s of pts){let r=s[1]<ab;if(!cur||cur.r!==r){let ay=cur&&cur.pts[cur.pts.length-1];cur={r,pts:ay?[ay]:[]};o.push(cur);}cur.pts.push(s);}return o.filter(u=>u.pts.length>1);}
aa(p,head){let T=this.T,pts=this.cut(p,head).filter(s=>s[1]<T._e[0]-4);if(pts.length<2)return;let cx=this.cx,S=pts.map(q=>this.pj(q[0]+5,q[1]+8,0)),sc=this.C.foc/S[S.length>>1][2],w=(p._a==='lead'?T._j.w:T._o.w)*sc;
cx.beginPath();S.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.strokeStyle='#000';cx.lineCap=cx.lineJoin='round';for(let[k,a]of[[2.2,.3],[1.6,.4],[1.1,.5]]){cx.lineWidth=w*k;cx.globalAlpha=T.$u*a*this.dim;cx.stroke();}cx.globalAlpha=1;}
line(m,p,head,$a,_a,red=1){
let T=this.T,pts=this.cut(p,head);if(pts.length<2)return;let ab=T._e[0]-6,rs=this.aS(pts,ab),$S=_a==='ctx'||_a==='other';
for(let u of rs){
if(!u.r){this._s(u.pts.map(s=>this.pj(s[0],s[1],0)),{w:T._w.w,col:_a==='lead'?T._b:T._p,a:_a==='other'?.22:.9,_8:T._w._8,seed:p.pi,_J:true,j:.4});continue;}
if($S&&!$a)this._s(u.pts.map(s=>this.pj(s[0],s[1],0)),{w:T._i.w,col:T._b,a:_a==='other'?T._z:T._i.a,seed:p.pi,j:.5});
else this.ac(m,p,u.pts,$a,_a,red);
}
this.$9.push({pi:p.pi,pts:pts.map(s=>{let q=this.pj(s[0],s[1],0);return[q[0],q[1]];})});
}
ac(m,p,pts,$a,_a,red=1){
let T=this.T,n=pts.length,az=$a?T._r:_a==='lead'?T._j:_a==='top3'?T._o:{w:8,h:8},hw=az.w/2,C=this.C,tl=[],tr=[],bl=[],br=[],vis=[],yb=T._e[0],cx=this.cx;
for(let i=0;i<n;i++){let a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],tx=b[0]-a[0],ty=b[1]-a[1],l=Math.hypot(tx,ty)||1,nx=-ty/l,ny=tx/l,x=pts[i][0],y=pts[i][1],h=az.h*_g((yb-y)/40);
tl.push(this.pj(x+nx*hw,y+ny*hw,h));tr.push(this.pj(x-nx*hw,y-ny*hw,h));bl.push(this.pj(x+nx*hw,y+ny*hw,0));br.push(this.pj(x-nx*hw,y-ny*hw,0));vis.push(nx*(C.pos[0]-x)+ny*(C.pos[1]-y)>0?1:-1);}
let _L=_a==='lead',top=_L?T._t:T.INK,aA=_L?T._0:T.$r;
this.$Q([tl[n-1],tr[n-1],br[n-1],bl[n-1]],aA,true);
let hat=[],low=[];
for(let i=0;i<n-1;i++){let s=vis[i],A=s>0?tl:tr,Bv=s>0?bl:br;if(vis[i+1]!==s)continue;this.$Q([A[i],A[i+1],Bv[i+1],Bv[i]],aA,true);if(i%2===0)hat.push([A[i],Bv[i+1]]);low.push([Bv[i],Bv[i+1]]);}
cx.beginPath();for(let[a,b]of hat){cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);}cx.strokeStyle=T.INK;cx.globalAlpha=.35*this.dim;cx.lineWidth=1;cx.stroke();cx.globalAlpha=1;
let xr=T._u[1]-(T._u[1]-T._u[0])*red,aB=i=>_L&&(red>=1||pts[i][0]>=xr)&&!(T.$v==='since'&&pts[i][2]<m._D);
for(let i=0;i<n-1;i++)this.$Q([tl[i],tl[i+1],tr[i+1],tr[i]],_L&&!aB(i)?T.INK:top,true);
this._s(tl,{w:2,seed:p.pi*3,col:T.INK});this._s(tr,{w:2,seed:p.pi*3+1,col:T.INK});
if(!_L)this._s(tl.map((q,i)=>[(q[0]+tr[i][0])/2,(q[1]+tr[i][1])/2]),{w:1,col:T._Q,a:.28,j:.3,_J:true});
cx.beginPath();for(let[a,b]of low){cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);}cx.strokeStyle=T.INK;cx.globalAlpha=.7*this.dim;cx.lineWidth=1.5;cx.stroke();cx.globalAlpha=1;
this._s([tl[n-1],tr[n-1],br[n-1],bl[n-1],tl[n-1]],{w:1.8,seed:p.pi*3+2});
}
}
G._M={create:(cv,data,tok)=>new aq(cv,data,tok),aq,$d,$q,E,_G,$K,_4,_g,W,H,$z};
})(typeof window!=='undefined'?window:globalThis);
(function(G){
'use strict';
let W=1080,BH=1280,Y0=320,cl=_M._g,PT=88,WN=6,X0=120,b36=s=>parseInt(s,36),ex=s=>s.replace(/~(.)/g,(_,c)=>'0'.repeat(b36(c)));
let FD='"Big Shoulders Display","Barlow Condensed","SSX Barlow","Arial Narrow",sans-serif',FM='"Space Mono","IBM Plex Mono","SSX Mono",Menlo,monospace',FH='"Caveat","SSX Hand",cursive';
function $E(D){
let n=D.n,NN=n.length,end=i=>i===NN-1||n[i+1][1]!==n[i][1],wm=n[NN-1][1],out={};
for(let mode of['week','night']){
let $b=[];for(let i=0;i<NN;i++)if(mode==='week'?end(i):n[i][1]>wm-4)$b.push(i);
let o={ar:{_d:$b.map(i=>n[i]),source:D.src,aT:D.cut},cats:{}};
for(let c in D.cats){
let q=D.cats[c],pl=[];
for(let p of q.p){
let r=ex(p[2]);let k=0,rs='',vs='',us=[];let ci=[];for(let i=0;i<NN;i++)ci.push(!r[i]||r[i]==='0'?-1:k++);
for(let i of $b){rs+=r[i]||'0';if(ci[i]>=0)vs+='0'+p[3].substr(ci[i]*2,2);us.push(ci[i]>=0&&p[5]?b36(p[5].substr(ci[i]*2,2))/100:0);}
if(/[^0]/.test(rs))pl.push({name:D.N[p[0]],s:D.S[p[0]],_y:p[1],r:rs,v:vs,u:us,w1:p[4]});
}
o.cats[c]={label:q.l,unit:q.u,$f:pl};
}
out[mode]=o;
}
return out;
}
G.$h={$E,aC(cv,D,o={}){
let $T=$E(D),_N=document.createElement('canvas'),V=cv.getContext('2d'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches,wm=D.n[D.n.length-1][1];
let Mw=$T.week.ar._d.length,aD=['800 20px "Big Shoulders Display"','700 20px "Space Mono"','600 20px Caveat','800 20px "Barlow Condensed"','700 20px "IBM Plex Mono"'];
let $U=358,back=0,S=1,U=1,fp=1,_a=0,_l=1,run=0,tm=0,vis=1,ready=0,ratio=0,lt=performance.now(),t0=lt,aE=-1,cam;
let ts=[],ad={},st={cat:o.cat||'points',mode:'week',head:0,_c:0,follow:null,speed:1.1,whole:0,_E:null};
let tok=m=>({aj:[-300,100,1400,1800],$4:{x:0,y:-5000,size:1},ak:{x:0,y:-5000,size:1},$5:{x:0,y:-5000,size:1},$w:{dist:1,pitch:0,_1:Y0},am:{dist:.62,pitch:34,_2:120,row:5.5},$x:{dist:.7,pitch:30,_2:110},
$s:250,_R:92,_u:[X0,m==='week'?X0+PT*(Mw-1):X0+440],_e:[1118,1164],_q:1212,_v:[700,1060],_k:100,
_j:{w:17,h:14},_o:{w:11,h:9},_i:{w:5,a:.75},_w:{_8:[10,9],w:4},_r:{w:21,h:14},_z:m==='night'?0:.28,_h:FD,_f:FM,$k:FH,$t:{size:40,_H:36,al:12,_y:33}});
let hs={},ims={};for(let k in D.h)hs[D.N[k]]=D.h[k];
let ini=n=>{let w=n.split(' ').filter(x=>!/^(jr\.?|sr\.?|ii|iii|iv)$/i.test(x));return w[0][0]+w[w.length-1][0];};
let aU=n=>{if(!hs[n])return 0;if(!ims[n]){let i=ims[n]=new Image();i.onload=()=>{_l=1;_n();};i.src=D.hb+hs[n];}return ims[n].complete&&ims[n].naturalWidth?ims[n]:0;};
let R={week:_M.create(_N,$T.week,tok('week')),night:_M.create(_N,$T.night,tok('night'))};
for(let m in R){
let r=R[m],t0f=r.text,aV=r.lx.arc;
r.text=function(s,x,y,z,f,c,a,q){
let u=fp*U;
if(/^\d{1,2}$/.test(s)&&a==='right'){let k=z/22;z=k*12*u;if(s==='1')r.aF=[x-.3*z,y,k*9.5*u];}
else if(/^WK \d+$/.test(s)){s='W'+s.slice(3);z*=11*u/17;}
else if(/^[A-Z]{3} \d+$/.test(s)&&q&&q.base==='middle'){s='W'+wm;z*=11*u/17;q={base:'middle',weight:800};}
else if(s===this.T.OUTSIDE)z*=11*u/14;
return t0f.call(this,s,x,y,z,f,c,a,q);
};
r.lx.arc=function(x,y,d,a,b,c){let g=r.aF;if(g){x=g[0];y=g[1];d=g[2];r.aF=0;}return aV.call(this,x,y,d,a,b,c);};
r._5=function(m,head,nh,fol){
let T=this.T,L=T.$t,C=this.C,cx=this.cx,q=[];
for(let p of m.P){
if(p.s>head||!p.rk[nh])continue;
let e=this._$(p,head),a=this.pj(e[0],e[1],4),sc=cl(C.foc/a[2],.6,1.15),u=U*fp*sc;if(a[1]<Y0+20||a[1]>Y0+BH-20||a[0]>W)continue;
let ra=14*u,tx=a[0]+ra+7*u,z=(p.sur.length>L.al?L._H:L.size)*sc*fp,mz=11*u,vt=p._y+' '+p.val[nh].toFixed(1),av=W-14-tx;
cx.font=`800 ${z}px ${T._h}`;let tw=cx.measureText(p.sur).width;cx.font=`700 ${mz}px ${T._f}`;let vw=cx.measureText(vt).width,k=Math.min(1,av/Math.max(tw,vw));
if(z*k/U<8.5)continue;q.push({p,x:a[0],ty:a[1],y:a[1],z:z*k,mz:mz*k,ra,tx,vt,u});
}
q.sort((a,b)=>a.y-b.y);let pv=-1e9;for(let l of q){l.y=Math.max(l.y,pv+2.15*l.ra);pv=l.y;}
for(let l of q){
let p=l.p,c2=this.cx;this.dim*=fol>=0&&fol!==p.pi?.6:1;c2.save();c2.globalAlpha=this.dim;
if(Math.abs(l.y-l.ty)>3*l.u){c2.beginPath();c2.moveTo(l.x,l.ty);c2.lineTo(l.x,l.y);c2.setLineDash([4,4]);c2.strokeStyle=T._b;c2.lineWidth=1.5;c2.stroke();c2.setLineDash([]);}
c2.beginPath();c2.arc(l.x,l.y,l.ra,0,7);c2.fillStyle=T._C;c2.fill();
let im=aU(p.name);if(im){c2.save();c2.clip();c2.drawImage(im,l.x-l.ra,l.y-l.ra,2*l.ra,2*l.ra);c2.restore();}else{c2.fillStyle=T._b;c2.font=`700 ${l.ra * .95}px ${T._f}`;c2.textAlign='center';c2.textBaseline='middle';c2.fillText(ini(p.name),l.x,l.y+l.ra*.06);c2.textAlign='left';c2.textBaseline='alphabetic';}
let f=fol>=0&&fol===p.pi;c2.beginPath();c2.arc(l.x,l.y,l.ra,0,7);c2.strokeStyle=f?T.INK:p._a==='lead'?T._t:p._a==='top3'?T.INK:T._b;c2.lineWidth=(f?3:p._a==='lead'?2.5:p._a==='top3'?2:1.5)*l.u/U/fp;c2.stroke();c2.restore();
cx.font=`800 ${l.z}px ${T._h}`;let w1=cx.measureText(p.sur).width;cx.font=`700 ${l.mz}px ${T._f}`;let w2=cx.measureText(l.vt).width;
this.text(p.sur,l.tx,l.y-.1*l.u,l.z,T._h,p._a==='lead'?T._t:p._a==='top3'?T.INK:T._b,'left',{weight:800,halo:6*l.u/U/fp});
this.text(l.vt,l.tx,l.y+11.8*l.u,l.mz,T._f,T._b,'left',{weight:400,halo:5*l.u/U/fp});this.dim=1;
this.labels.push({pi:p.pi,x:l.x-l.ra,y:l.y-l.ra,w:2*l.ra+7*l.u+Math.max(w1,w2),h:2*l.ra});
}
};
}
function size(w,bw){
$U=w;back=bw;U=W/w;fp=cl(w/358,1,1.3);_N.width=bw;_N.height=Math.round(bw*1920/W);cv.width=bw;cv.height=Math.round(bw*BH/W);S=bw/W;
for(let m in R){let r=R[m];r.S=S;r.layer.width=_N.width;r.layer.height=_N.height;Object.assign(r.T.$t,{size:13*U,_H:11.5*U,_y:11*U/.86});}_l=1;
}
let fit=()=>{let w=cv.clientWidth||$U;if(w&&(Math.abs(w-$U)>1||!back))size(w,Math.round(w*Math.min(devicePixelRatio||1,2)));};
fit();
let rr=()=>R[st.mode],md=()=>rr()._S(st.cat,st.mode),M=()=>md().M,col=()=>cl(Math.floor(st.head+1e-6),0,M()-1),last=()=>M()-1,pic=n=>n==null?-1:md().P.findIndex(p=>p.name===n);
let dt0=(m,i)=>{let d=m._d[m.cols[i]][0].split('-');return rr().T.$y[+d[0]-1]+' '+(+d[1]);},px=v=>v*U*fp,aG=(m,ni)=>ni===m.NN-1||m._d[ni+1][1]!==m._d[ni][1];
let shift=()=>st.mode==='week'&&Mw>WN?PT*cl(Math.round(st.head)-WN+1,0,Mw-WN):0;
function read(){
let c=rr().$O('A',st.cat);
if(st.whole&&st.mode==='week'&&Mw>WN){let xr=X0+PT*(Mw-1),f=Math.max(1,(xr+440)/W);c.x=(40+xr+480)/2;c.dist*=f;}else c.x+=shift();return c;
}
function tgt(){let r=rr(),p=pic(st.follow);return p>=0&&!st.whole?r.$m(st.cat,p,st.head,st.mode):st._c?r.$P(st.cat,st.head,st.mode):read();}
cam=read();
function draw(now){
let r=rr(),m=md(),sh=shift(),p=pic(st.follow);
r.T._k=100+(st.whole?0:sh);r.T._v=[700+sh,1060+sh];if(_a)r.$2='rgba(0,0,0,0)';
r.draw({cat:st.cat,mode:st.mode,head:st.head,cam,follow:p,t:rm||_a?0:(now-t0)/1000*.6,hud:false});
V.setTransform(1,0,0,1,0,0);V.drawImage(_N,0,Y0*S,W*S,BH*S,0,0,cv.width,cv.height);V.setTransform(S,0,0,S,0,0);over(r,m,p,now);
}
function over(r,m,p,now){
let T=r.T,nh=col(),c=D.cats[st.cat],ni=m.cols[nh],wk=m._d[ni][1],aW=dt0(m,nh);
if(p>=0){
let q=m.P[p];for(let i=0;i<=nh;i++){if(!q.rk[i]||(st.mode==='night'&&!aG(m,m.cols[i])))continue;let a=r.pj(m.xc(i),q.ys[i],14),k=r.C.foc/a[2],x=a[0],y=a[1]-Y0;
V.beginPath();V.arc(x,y,px(9.5)*k,0,7);V.fillStyle=T.INK;V.fill();V.lineWidth=px(1.5)*k;V.strokeStyle=T._Q;V.stroke();V.font=`700 ${px(10.5) * k}px ${FM}`;V.textAlign='center';V.textBaseline='middle';V.fillStyle=T._Q;V.fillText(q.rk[i],x,y+px(.5));}
}else if(!st._c&&!st._E&&nh>=last()&&!rm){
let l=r.labels.find(l=>m.P[l.pi]._a==='lead');if(l){V.save();V.translate(l.x+l.w+px(8),l.y-Y0+l.h*.55+Math.sin(now/900)*px(.6));V.rotate(.9);V.scale(px(1.1),px(1.1));V.strokeStyle=T.INK;V.lineWidth=1.1;V.fillStyle=T._Q;V.beginPath();V.moveTo(-18,-3);V.lineTo(8,-3);V.lineTo(13,0);V.lineTo(8,3);V.lineTo(-18,3);V.closePath();V.moveTo(8,-3);V.lineTo(8,3);V.fill();V.stroke();V.restore();}
}
let bh=px(43),ld=m.P.find(q=>q.rk[nh]===1),dn=c.dn[wk],l2=ld?(st.mode==='week'&&dn&&D.N[dn[0]]===ld.name?'DAYS AT #1 \u00b7 '+ld.sur+' '+dn[1]:'NO. 1 \u00b7 '+ld.sur):'';
V.font=`400 ${px(11)}px ${FM}`;let bw=Math.max(px(156),V.measureText(l2).width+px(18));
V.globalAlpha=.92;V.fillStyle=T._C;V.fillRect(40,30,bw,bh);V.globalAlpha=1;V.strokeStyle=T.INK;V.lineWidth=px(1.2);V.strokeRect(40,30,bw,bh);
V.textBaseline='alphabetic';V.textAlign='left';V.fillStyle=T.INK;V.font=`800 ${px(20)}px ${FD}`;V.fillText('WEEK '+wk,40+px(8),30+px(22));let w1=V.measureText('WEEK '+wk).width;
V.fillStyle=T._b;V.font=`400 ${px(11)}px ${FM}`;V.fillText((st.mode==='night'?'':'THRU ')+aW.toUpperCase(),40+px(13)+w1,30+px(22));V.fillText(l2,40+px(8),30+px(37));
V.textAlign='right';V.fillStyle=T.INK;V.font=`800 ${px(15)}px ${FD}`;V.fillText(c.t,W-30,62);V.fillStyle=T._b;V.font=`400 ${px(11)}px ${FM}`;V.fillText('TOP 10 \u00b7 RANK BY '+(st.mode==='week'?'WEEK':'NIGHT'),W-30,62+px(15));V.textAlign='left';
}
let _O=()=>o.$i&&o.$i(st,api),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function step(now){
run=0;if(!ready||!vis||document.hidden)return;
let dt=cl((now-lt)/1000,0,.1);lt=now;let b=0;
if(st._E){let s=st._E,k=cl((now-s.t)/(s.d*1000));st.head=s.a+(s.b-s.a)*io(k);if(k>=1){st.head=s.b;st._E=null;s.f&&s.f();}b=1;_O();}
else if(st._c){st.head+=st.speed*dt;if(st.head>=last()){st.head=last();st._c=0;}b=1;_O();}
let g=tgt();let off=0;for(let k of['x','y','dist','pitch'])off=Math.max(off,Math.abs((cam[k]||0)-(g[k]||0))/(k==='pitch'?.05:k==='dist'?2:.25));
if(rm||off<=1)cam=Object.assign({},g);else{cam=_M._4(cam,g,dt,st._c?8:3.2);b=1;}
let $n=!rm&&!_a?Math.floor((now-t0)/1000*6):-1;
if(b||_l||$n!==aE){let a=performance.now();draw(now);aE=$n;_l=0;if(ts.length<60&&(ts.push(performance.now()-a),ts.length===60)){let d=ts.slice().sort((x,y)=>x-y)[30];_a=d>50?2:d>34?1:0;}}
if(b)_n();else if(!rm&&_a<2){clearTimeout(tm);tm=setTimeout(_n,170);}
}
let _n=()=>{if(!run)run=requestAnimationFrame(step);};
let to=(a,b,d,f)=>{st._E={a,b,d,f,t:performance.now()};};
let api={st,ready:null,lost:null,
now(){return{m:md(),col:col()};},ini,img:n=>hs[n]?D.hb+hs[n]:'',
set(x){Object.assign(st,x);_l=1;_O();_n();},
play(f){if(rm){st.head=last();_l=1;_O();_n();return;}st._E=null;st.whole=0;st.head=f==null?(st.head>=last()?Math.max(0,last()-WN):st.head):f;st._c=1;ad[st.cat+st.mode]=1;_O();_n();},
ae(){api.play(Math.max(0,last()-WN));},
pause(){st._c=0;st._E=null;_O();_n();},
head(h,sn){st._c=0;st._E=null;st.head=cl(h,0,last());if(sn){let z=Math.round(st.head);if(rm)st.head=z;else to(st.head,z,.22);}_l=1;_O();_n();},
follow(n){st.follow=n===st.follow?null:n;st.whole=0;_l=1;_O();_n();},
release(){api.follow(st.follow);},
$j(m){if(m===st.mode)return;let a=md(),d=a._d[a.cols[col()]][0];st.mode=m;let b=md();let j=0;for(let i=0;i<b.M;i++)if(b._d[b.cols[i]][0]<=d)j=i;st.head=j;st._c=0;st._E=null;if(m==='night')st.whole=0;_l=1;cam=read();_O();_n();},
$F(c){
if(c===st.cat)return;let $b=st.follow,go=()=>{st.cat=c;api.lost=pic($b)<0?$b:null;if(pic($b)<0)st.follow=null;st._E=null;
if(ad[c+st.mode]||rm){st.head=rm?last():0;if(!rm)to(0,last(),.5);}else api.play(Math.max(0,last()-WN));_l=1;_O();_n();};
st._c=0;if(rm)return go();st._E={a:st.head,b:0,d:.25,f:go,t:performance.now()};_n();
},
whole(x){st.whole=x==null?!st.whole:x;if(st.whole)st.follow=null;_l=1;_O();_n();},
hit(cx0,cy0){
let b=cv.getBoundingClientRect(),x=(cx0-b.left)/b.width*W,y=(cy0-b.top)/b.height*BH+Y0,r=rr();
for(let l of r.labels)if(x>l.x-8&&x<l.x+l.w+8&&y>l.y-6&&y<l.y+l.h+6)return l.pi;
let best=-1,bd=22*U;for(let h of r.$9)for(let i=0;i<h.pts.length-1;i++){let a=h.pts[i],c=h.pts[i+1],dx=c[0]-a[0],dy=c[1]-a[1],t=cl(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)),d=Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);if(d<bd){bd=d;best=h.pi;}}
return best;
},
rows(i){
let m=md(),h=i==null?col():i,d=D.cats[st.cat].dp,tp=rr().aQ(st.cat,h,st.mode),n={};tp.forEach(t=>n[t._I]=(n[t._I]||0)+1);
return tp.map(t=>{let p=m.P[t.pi],pv=h>0?p.rk[h-1]:-1;return{name:t.name,_y:t._y,_I:t._I,tie:n[t._I]>1,value:d>1?p.u[m.cols[h]]:t.value,dp:d,chg:pv<0?0:pv===0?'new':pv-p.rk[h]};});
},
info(n){let m=md(),p=m.P[pic(n)];if(!p)return null;let h=col(),d=D.cats[st.cat].dp;return{_y:p._y,_I:p.rk[h],value:d>1?p.u[m.cols[h]]:p.val[h],best:p.best,w1:$T[st.mode].cats[st.cat].$f[p.pi].w1,sur:p.sur};},
_m(){let m=md();return m.cols.map((ni,i)=>({i,d:dt0(m,i),w:m._d[ni][1],end:aG(m,ni)}));},
snapshot(c){
let k=[Object.assign({},st),$U,back];Object.assign(st,{cat:c,mode:'week',follow:null,_c:0,_E:null,whole:0});size(358,1080);st.head=last();cam=read();_a=0;draw(t0+1500);
let u=cv.toDataURL('image/png');Object.assign(st,k[0]);size(k[1],k[2]);cam=read();_n();return u;
}};
api.ready=Promise.race([Promise.all(aD.map(f=>document.fonts.load(f,'\u010c\u0106\u015eA1').catch(()=>0))),new Promise(r=>setTimeout(r,2500))]).then(()=>{ready=1;st.head=last();cam=read();_l=1;_n();setTimeout(auto,350);return api;});
let auto=()=>{if(o.autoplay!==false&&ready&&ratio>=.6&&!ad[st.cat+st.mode]&&st.mode==='week'&&!rm&&!st.follow&&!st._c&&!st._E)api.play(Math.max(0,last()-WN));};
new ResizeObserver(()=>{fit();_n();}).observe(cv);
if(G.IntersectionObserver)new IntersectionObserver(es=>{for(let e of es){vis=e.isIntersecting;ratio=e.intersectionRatio;if(vis){lt=performance.now();_n();auto();}}},{threshold:[0,.6]}).observe(cv);
document.addEventListener('visibilitychange',()=>{lt=performance.now();_n();});
return api;
}};
})(window);
(function(){
'use strict';
let root=document.getElementById('sr');if(!root||!window.$h||!window._M)return;
let $=(s,r)=>(r||root).querySelector(s),$$=(s,r)=>[].slice.call((r||root).querySelectorAll(s));
let reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,cats=Object.keys(D.cats);
let cv;try{cv=document.createElement('canvas');if(!cv.getContext('2d'))return;}catch(e){return;}
root.classList.add('sr-js');
let box=$('.sr-bd'),tiles=$$('.sr-tile'),tbody={},ord=n=>n+(['th','st','nd','rd'][(n%100>10&&n%100<14)?0:(n%10<4?n%10:0)]),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
let el={play:$('.sr-play'),scrub:$('.sr-scrub'),tk:$('.sr-tk'),read:$('.sr-read'),seg:$$('.sr-seg button'),follow:$('.sr-follow'),whole:$('.sr-whole')};
cv.setAttribute('role','img');cv.setAttribute('tabindex','-1');box.appendChild(cv);
let $G=(location.hash.match(/#sr-(points|rebounds|assists|steals)/)||[])[1]||'points';
let B=$h.aC(cv,D,{cat:$G,$i:_Y});if(/srdebug/.test(location.search))window['__sr']=B;
let af={play:'<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 24 24" width="22" height="22"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>',aH:'<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 5a7 7 0 1 0 6.6 9.3" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 1.5v7l5-3.5z" fill="currentColor"/></svg>'};
let last='',_B=false,aZ='',ah=null;
function av(n){let u=B.img(n);return`<i class="av">${u ? `<img src="${u}" alt="">` : B.ini(n)}</i>`;}
function fmt(v,dp){return v.toFixed(dp);}
function _6(api){
let st=api.st,rows=api.rows(),c=D.cats[st.cat],b=tbody[st.cat];
b.innerHTML=rows.map(r=>`<tr class="${r._I === 1 ? 'lead' : ''}${st.follow === r.name ? ' me' : ''}" data-p="${esc(r.name)}"><td><b>${r.tie ? 'T' : ''}${r._I}</b><td>${av(r.name)}<button class="sr-pb" data-p="${esc(r.name)}">${esc(r.name)}</button>${r.chg === 'new' ? '<i class="chg n">NEW</i>' : r.chg ? `<i class="chg ${r.chg > 0 ? 'u' : 'd'}">${Math.abs(r.chg)}</i>` : ''}<td>${r._y}<td>${fmt(r.value, r.dp)}`).join('');
}
function _Z(api){
let st=api.st,f=el.follow;
if(!st.follow){f.className='sr-follow';f.innerHTML=(api.lost?'Not in this top 10. ':'')+'Tap a line or a name to follow one player.';return;}
let i=api.info(st.follow),c=D.cats[st.cat],now=i._I?`No. ${i._I} now \u00b7 ${fmt(i.value, c.dp)} ${c.u}`:'Outside the top 10 this week';
let was=i.w1?`was ${ord(i.w1)} in week 1`:'not ranked in week 1',best=i.best&&i.best<i._I?` \u00b7 best: No. ${i.best}`:'';
f.className='sr-follow on';f.innerHTML=`<div class="fh"><span>FOLLOWING</span><button class="sr-let">LET GO \u00d7</button></div><b>${esc(i.sur)} \u00b7 ${i._y}</b><p>${now} \u00b7 ${was}${best}</p>`;
}
function _F(api){
let st=api.st,_m=api._m(),M=_m.length;
el.scrub.max=M-1;el.tk.innerHTML=_m.filter(s=>s.end).map(s=>`<span style="--f:${M > 1 ? s.i / (M - 1) : 1}">W${s.w}</span>`).join('');
el.seg.forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===st.mode));
}
function _Y(st,api){
if(!api||!api.rows)return;
let now=api.now(),key=[st.cat,st.mode,now.col,st.follow,api.lost].join('|');
if(!_B)el.scrub.value=st.head;
el.play.innerHTML=st._c?af.pause:(st.head>=api._m().length-1?af.aH:af.play);el.play.setAttribute('aria-label',st._c?'Pause':(st.head>=api._m().length-1?'Replay':'Play'));
if(key===last)return;
let first=!last,_P=first||last.split('|')[0]!==st.cat,_7=first||last.split('|')[1]!==st.mode;last=key;
if(_P){tiles.forEach(t=>{let on=t.dataset.c===st.cat;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;});$$('.sr-t').forEach(s=>s.classList.toggle('on',s.dataset.c===st.cat));}
if(_P||_7)_F(api);
let _m=api._m(),s=_m[now.col]||_m[0];
el.read.textContent=st.mode==='week'?`WEEK ${s.w} \u00b7 THRU ${s.d.toUpperCase()}`:`WEEK ${s.w} \u00b7 ${s.d.toUpperCase()}`;
el.scrub.setAttribute('aria-valuetext',st.mode==='week'?`Week ${s.w}, ${s.d}`:`${s.d}, week ${s.w}`);
_6(api);_Z(api);
let rows=api.rows(),nm=i=>rows[i]?rows[i].name:'';cv.setAttribute('aria-label',`${D.cats[st.cat].t}, ${st.mode === 'week' ? 'week ' + s.w : s.d}: ${rows.slice(0, 3).map((r, i) => r.name + ' ' + (i + 1 === 1 ? 'No. 1' : ord(i + 1))).join('; ')}. The table lists all ten.`);
}
cats.forEach(c=>{tbody[c]=$('#sr-'+c+' tbody');});
B.ready.then(api=>{
_F(api);_Y(api.st,api);el.whole.hidden=!(D.n[D.n.length-1][1]>6);
api.set({});requestAnimationFrame(()=>requestAnimationFrame(()=>box.classList.add('on')));
});
$('.sr-tiles').setAttribute('role','tablist');tiles.forEach(t=>t.setAttribute('role','tab'));
tiles.forEach((t,i)=>{
t.addEventListener('click',e=>{e.preventDefault();try{history.replaceState(null,'','#sr-'+t.dataset.c);}catch(x){}B.ready.then(()=>{B.st.lost=null;B.$F(t.dataset.c);});});
t.addEventListener('keydown',e=>{let k={$c:1,$p:-1}[e.key];if(!k)return;e.preventDefault();let n=tiles[(i+k+tiles.length)%tiles.length];n.focus();n.click();});
});
el.play.addEventListener('click',()=>{let s=B.st;if(s._c)B.pause();else if(s.head>=B._m().length-1)B.ae();else B.play(s.head);});
el.scrub.addEventListener('pointerdown',()=>{_B=true;});
el.scrub.addEventListener('input',()=>B.head(+el.scrub.value));
el.scrub.addEventListener('change',()=>{_B=false;B.head(+el.scrub.value,true);});
el.scrub.addEventListener('pointerup',()=>{_B=false;});
el.scrub.addEventListener('keydown',e=>{let k={$c:1,aI:1,$p:-1,ai:-1}[e.key];if(!k)return;e.preventDefault();B.head(Math.round(B.st.head)+k,true);});
el.seg.forEach(b=>b.addEventListener('click',()=>{B.$j(b.dataset.m);last='';_Y(B.st,B);}));
el.whole.addEventListener('click',()=>{B.whole();el.whole.setAttribute('aria-pressed',B.st.whole);});
cv.addEventListener('click',e=>{let h=B.hit(e.clientX,e.clientY);if(h<0)return;B.follow(B.now().m.P[h].name);});
root.addEventListener('click',e=>{
let t=e.target;
if(t.closest('.sr-let')){B.release();return;}
let pb=t.closest('.sr-pb'),row=t.closest('.sr-table tr[data-p]'),wk=t.closest('.sr-wk');
if(wk){B.$j('week');B.head(B._m().findIndex(s=>s.w===+wk.dataset.w),true);last='';_Y(B.st,B);go();return;}
let name=pb?pb.dataset.p:row&&row.dataset.p;if(!name)return;
let c=pb&&pb.closest('.sr-card')?pb.closest('.sr-card').dataset.c:B.st.cat;
if(pb&&pb.closest('.sr-card')){B.st.follow=name;if(c!==B.st.cat)B.$F(c);else B.set({follow:name});go();}else B.follow(name);
});
function go(){box.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});}
})();
})();