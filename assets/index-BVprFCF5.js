(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();let jt=!1;function Xu(n){jt=n}const En=[[0,0,27,73,27,21,!0],[15,0,20,40,14,18],[-14,0,21,44,15,18],[14,0,20,44,15,18],[-14,0,21,39,15,19],[0,0,24,45,17,20,!0],[-36,0,25,41,14,20],[0,0,19,43,16,18,!0],[0,16,39,0,36,25],[14,0,23,47,17,19],[-43,0,42,60,34,26]].map(([n,t,e,i,r,s,o],a)=>{const c=o||n<=0?1:-1,f=o?-.49:c*Math.PI/2,u=a===8?1:a===0?3:2,p=[68.5,36,40,40,35,40,37,23,21,42,55][a],l=a===0?.64:.54;return{x:n,z:t,r:e,top:i,width:r,seconds:u*s,passage:o,direction:c,start:f,i:a,turns:u,summit:p,apex:l}}),ze=[["森林巨杉","滑过林间木桥，穿入巨杉灯廊",0,.13],["云海晨星","沿云海滑过日出的山脊",1,0],["红绒铜铃杉","从红丝带下穿过",-1,.12],["冰瀑晶树","擦过冰瀑与悬晶",1,.38],["玫瑰雪谷","冲入飞舞的红花瓣",-1,.22],["雪乡灯笼树","穿过红灯笼树中央的拱门",1,.71],["湖心金杉","沿湖上弯桥掠过金杉和倒影",-1,.86],["冰穹倒树","从倒悬的星尖下穿过",0,.75],["冰湖沉杉","看脚下的冰层透出星光",0,.67],["极光风铃树","滑过会发声的风铃",1,.98],["整山灯树","沿途点亮对面的山坡",-1,.94]],ke=200,ti=130,mi=ke*ze.length,Lc=.165,{sin:Xe,cos:Li,abs:_n,min:Es,max:Pr,PI:bn}=Math,gs=(n,t,e)=>Pr(t,Es(e,n)),_t=n=>(n=gs(n,0,1),n*n*(3-2*n)),ul=n=>(n%ze.length+ze.length)%ze.length,Uf=[8,7,0,1,2,3,4,5,6,9,10],qu=ze.map((n,t)=>Uf.indexOf(t)),Ni=n=>jt?Uf[ul(n)]:ul(n),Us=n=>jt?qu[n]:n,fn=n=>Us(n)*ke+ti;function Fn(n){const t=Math.floor(n/ke);return{i:Ni(t),u:n-t*ke-ti}}const Ns=[["林间换刃",3.5,1,[[39,0,2.35],[81,-2.25,1.85],[157,2.55,1.95]]],["云脊飞跳",-4.3,1,[[34,2.15,1.8],[74,-2.2,1.8,1.55],[161,2.45,1.65]]],["铜铃回转",4.9,1.7,[[25,-2.6,1.65],[58,2.6,1.56],[94,-2.6,1.55],[163,2.5,1.58]]],["冰瀑陡降",-5.6,1.2,[[36,2.8,1.7],[76,-2.6,1.55],[119,2.45,1.53]]],["花谷波浪",3.2,1.6,[[27,-2.5,1.67],[66,2.35,1.64,1.28],[106,-2.55,1.6],[167,2.6,1.6]]],["灯巷短弯",-3.7,1.8,[[27,2.55,1.52],[57,-2.5,1.5],[84,2.55,1.5],[112,-2.65,1.53],[162,2.6,1.55]]],["湖桥长弯",5.7,.95,[[32,-2.7,1.65],[83,2.8,1.5],[156,-2.7,1.6]]],["冰洞飞越",-4.2,1.5,[[29,2.6,1.6],[68,-2.45,1.67,1.85],[112,2.65,1.53],[166,-2.55,1.47]]],["冰面侧滑",2.1,1.25,[[30,-2.55,1.67],[79,2.65,1.68],[126,-2.65,1.68],[172,2.6,1.66]]],["风口横切",4.4,1.7,[[28,2.6,1.48],[60,-2.7,1.48],[95,2.7,1.46],[150,-2.55,1.5]]],["山巅冲刺",-5.3,1.5,[[22,-2.65,1.45],[52,2.65,1.46],[86,-2.6,1.56,2.1],[136,2.7,1.43],[172,-2.7,1.44]]]].map(([n,t,e,i],r)=>{const s=i.map(([o,a,c,f=0])=>({d:r*ke+o,x:a,r:c*(r<2?1:r<6?.91:.81),ramp:f}));return{name:n,bend:t,turns:e,gates:s,jump:s.find(o=>o.ramp)}}),Nf=[[[68,-1]],[[55,-1],[139,1]],[[78,-1],[132,1]],[[58,-1],[101,1]],[[46,1],[142,1]],[[75,1],[139,1]],[[61,1],[122,-1]],[[51,-1],[145,-1]],[[62,1],[153,1]],[[49,-1],[81,1],[127,-1]],[[41,1],[69,-1],[156,-1]]].flatMap((n,t)=>n.map(([e,i])=>({d:t*ke+e,open:i,limit:t<4?.67:t===8?.84:1.06}))),Ff=n=>Nf.find(t=>t.d>n),Yu=40/3.6,Of=Ns.flatMap(n=>n.gates);function ju(n){return Of.find(t=>t.d>n)}const Zu=[[[34,9],[72,-11],[112,0],[147,0],[172,6]],[[28,-7],[68,10],[103,-5],[137,-14],[174,-4]],[[31,6],[56,-6],[93,14],[128,8],[157,17]],[[44,-17],[83,-4],[118,-16],[161,-10]],[[32,-7],[68,10],[93,3],[133,16],[172,-2]],[[28,8],[57,-5],[83,6],[110,0],[150,0],[173,-7]],[[31,6],[65,-6],[102,-19],[138,-6],[168,7]],[[35,-8],[70,6],[100,-6],[124,0],[154,8],[179,3]],[[29,4],[71,-6],[119,5],[159,-4]],[[39,-13],[71,-3],[126,-18],[161,-9]],[[34,11],[63,-2],[98,14],[129,6],[158,17]]].map(n=>{const t=[[0,0],...n,[ke,0]];return t.map(([e,i],r)=>{const s=t[r-1],o=t[r+1],a=s&&o&&(i-s[1])*(o[1]-i)>0?(o[1]-s[1])/(o[0]-s[0]):0;return{d:e,x:i,slope:a}})});function ne(n){const{i:t,u:e}=Fn(n),i=e+ti,r=Zu[t];let s=1;for(;r[s].d<i;)s++;const o=r[s-1],a=r[s],c=a.d-o.d,f=(i-o.d)/c;return o.x+(a.x-o.x)*_t(f)+c*f*(1-f)*((1-f)*o.slope-f*a.slope)}const $u=[10,5.55,11,6.3,7.1,6,5.6,8,12,6.7,8];function Dc(n){const{i:t,u:e}=Fn(n),i=e+ti,r=_t(i/35)*_t((ke-i)/34),s=t===0?10-4.2*_t((i-32)/26)*_t((124-i)/17):$u[t];return 9+r*(s-9+(t===4?1.4*Xe(.14*i):.38*Xe(.083*i)))}function Yt(n){if(!jt)return Yo(n);const{i:t,u:e}=Fn(n),i=n-e,r=t===8?En[t].r+2-(e<0?-1:1)*En[t].z:t===10?46:En[t].r+3,s=_t((_n(e)-r)/((e<0?110:69)-r));return Yo(i)*(1-s)+Yo(n)*s}function Yo(n){const{i:t,u:e}=Fn(n),i=e+ti,r=(o,a)=>_t(1-_n(i-o)/a),s=-n*Lc+1.5*Xe(2*bn*i/ke)+.47*Xe(4*bn*i/ke);switch(t){case 0:return s+1.6*r(32,27)-2.4*r(73,31);case 1:return s+2.4*r(64,51)-2.2*r(95,24);case 2:return s+1.24*r(29,23)-1.87*r(68,29)+1.1*r(99,24);case 3:return s+3.74*r(48,46)-4.3*r(84,36);case 4:return s+1.4*r(25,22)-1.62*r(44,19)+1.48*r(63,18)-1.3*r(83,20)+1.2*r(103,17);case 5:return s-2.4*r(51,44)+1.6*r(154,37);case 6:return s+2.3*r(47,43)-2.7*r(87,35);case 7:return s+2.1*r(56,50)-3.1*r(92,34);case 8:return s;case 9:return s+1.7*r(26,24)-2.2*r(57,32)+2.26*r(96,31);case 10:return s+3*r(64,62)-3.4*r(106,24)-1.8*r(163,33)}}function Ju(n,t,e){if(n===8||_n(e)>10)return 0;const{jump:i,bend:r,turns:s}=Ns[n],o=(t-n*ke)/ke;let c=.16*Math.sign(r)*Xe(o*s*4*bn)*Xe(bn*o)**2*e+.62*_t((_n(e)-3.5)/2)*_t(Es(o,1-o)*10);if(i){const f=t-i.d,u=f<0?_t(1+f/10):_t(1-f/10);c+=i.ramp*u*_t((3.1-_n(e-i.x))/1.6)}return c*_t((10-_n(e))/4)}const Co={0:[49,109],6:[55,145]};function hl(n,t){const{i:e,u:i}=Fn(t),r=i+ti;if(jt){const l=En[e],m=Math.hypot(n-l.x,i+l.z),g=e===8?10*_t((36-m)/4):e===6?8*_t((23-m)/3):0;return Pe(n,-t)-g}const s=zf(n,-t),o=Co[e];if(!o)return s;const[a,c]=o,f=_n(n-ne(t)),u=_t((r-a)/9)*_t((c-r)/9)*_t((e===6?19-f:16-f)/8),p=e===6?Yt(t-i)-10:Yt(t)-10;return s+(Es(s,p)-s)*u}function zf(n,t){const e=-t,{i,u:r}=Fn(e),s=_n(n-ne(e)),o=Yt(e),a=s-Dc(e),c=_t((a+1)/7),f=_t((s-11)/76),u=c*(1.1+.6*Xe(n*.4+t*bn/25)+.34*Li(t*bn*11/100))+f*(13+7*Xe(n*.079+t*bn/50)+3.8*Li(n*.16-t*bn/100)+5*Xe(t*bn/100)+1.25*Li(n*.41+t*bn/10)),p=_t((r+127)/65)*_t((70-r)/45);let l=o+u+Ju(i,e,n-ne(e))+.032*Xe(.57*n+t*bn/10)*Xe(t*bn/20);if(i===0&&(l-=_t((r+81)/13)*_t((-r-21)/14)*_t((s-5.6)/1.9)*(1-_t((s-14)/14))*10),i===1&&(l-=p*_t((a-.24)/11)*(50+3*Xe(e*.37))),i===3&&(l+=p*_t(a/7)*(n>ne(e)?4.3:1.1)),i===4&&(l+=p*_t((a+1)/5)*(2.2+.97*Li(n*.22+e*.17))),i===7&&(l+=p*_t(a/7)*(2.8+1.5*Li(e*.17))),i===10&&(l+=p*_t(a/7)*(n>ne(e)?4.8:0)),i===5&&(l-=p*f*5),i===9&&(l-=p*_t((n-ne(e)-7)/17)*29),i===4&&(l-=p*_t((s-22)/60)*16),i===6){const m=Math.hypot((n+50)/54,(r+16)/61)+.026*Xe(n*.44+r*.32)+.021*Li(r*.53),g=Yt(e-r)-9;l-=p*f*12;const v=_t((r+79)/25)*_t((16-r)/12),d=Pr(_t((ne(e)-n-5.8)/5),v*_t((s-5.6)/2));l+=(g-l)*_t((1.26-m)/.31)*_t((70-r)/16)*d}if(i===8&&(l-=p*_t((34+3*Xe(e*.25)-s)/19)*13),i===7){const m=_t((r+117)/70)*_t((70-r)/17);l+=m*_t((s-12)/27)*(29+7*Xe(.21*n+.14*e)+5*Li(.193*e))}return i===10&&(l-=p*_t((ne(e)-n-6)/25)*58),l}function Pe(n,t){const{i:e,u:i}=Fn(-t);if(jt){const r=En[e],s=-t,o=Math.hypot(n-r.x,i+r.z),a=e===8?45:r.r+8,c=_t((_n(n)-23)/21)*_t((o-a)/28)*_t((i+130)/31)*_t((70-i)/19),f=e===1?-23:e===9&&n>20?-16:7+3.4*Xe(.14*n+.08*t)+2.7*Li(.26*t-.14*n);return Yt(s)+c*f+.023*Xe(n*.6)*Xe(t*bn/10)*_t((o-a)/8)}return e===8&&_n(n-ne(-t))<9?Yt(-t):zf(n,t)}const Ia=n=>1.9*Xe(n*.093)*_t((n+130)/30)*_t((70-n)/30);function Ua(n,t=!0){Object.assign(n,{walk:!1,zone:"hallway",auto:!1,running:!1,x:ne(0),z:0,lap:0,travelled:0,challenge:t,lastScore:null,collisions:0,stun:0,clock:0,record:null,hits:0,streak:0,best:0,passed:0,jumps:0,air:0,vy:0,airSpeed:0,impact:0,feedback:"",feedbackTime:0,yaw:0,lean:0,offset:0,speed:0,vx:0,braking:!1,arc:0,continuous:!0})}function Ro(n){n.speed=n.vx=n.lean=0,n.running=n.braking=!1}function Ku(n,t,e){if(!(e.forward>.12)){Ro(n);return}const i=-n.z,{i:r,u:s}=Fn(i),o=n.challenge,a=(ne(i+4)-2*ne(i)+ne(i-4))/16,c=(ne(i+1)-ne(i-1))*.5,f=(Yt(i-2)-Yt(i+2))/4,u=o&&r===8&&_n(s+30)<84,p=o&&r===9?Ia(s):0,l=e.brake&&!n.air,m=_t((_n(n.offset)-3.69)/.94),g=(e.fast?22:16.5)+gs((f-.165)*17,-4.8,8),v=l?5.4:o?g*(1-m*.39):16.2+(e.fast?4.8:0);!n.running&&n.air&&(n.speed=n.airSpeed),n.running=!0,n.braking=l,n.impact*=Math.exp(-t*8),o&&(n.clock+=t),n.stun=Pr(0,n.stun-t);const d=(R,w)=>{n.collisions++,n.streak=0,n.feedback=R+"　罚 3 秒",n.feedbackTime=1.06,n.impact=1,n.stun=.52,n.vx=w*4.1,n.speed*=.42};if(n.feedbackTime=Pr(0,n.feedbackTime-t),!n.air){n.speed+=(v-n.speed)*(1-Math.exp(-t*(l?3:1.1)));const R=o?p-gs(a*n.speed*n.speed*.23,-3.35,3.35):0,w=e.left*Es(8.8,n.speed*.77)*(1-_t(n.stun/.47));n.vx+=(w+R-n.vx)*(1-Math.exp(-t*(u?l?5:2.15:7)))}const h=t*n.speed/Math.hypot(1,c+n.vx/Pr(n.speed,5)),x=n.x,y=n.offset;if(n.offset=gs(n.offset+n.vx*t,-4.65,4.65),!o&&!e.left&&(n.offset*=Math.exp(-t*.44)),_n(n.offset)===4.65&&n.offset*n.vx>0&&(o&&!n.air&&!n.stun?d("撞雪堤",-Math.sign(n.offset)):n.vx=0),n.z-=h,n.travelled+=t*n.speed,-n.z>=mi&&(n.z+=mi,n.lap++,o)){const R=n.clock+3*n.collisions+2*(n.passed-n.hits);n.lastScore={hits:n.hits,passed:n.passed,best:n.best,jumps:n.jumps,collisions:n.collisions,seconds:R},n.record=Es(n.record??1/0,R),n.feedback="上圈 "+n.hits+" 门　"+R.toFixed(1)+" 秒　最佳 "+n.record.toFixed(1),n.feedbackTime=3,n.clock=n.collisions=0,n.hits=n.passed=n.streak=n.best=n.jumps=0}if(n.x=ne(-n.z)+n.offset,n.air&&(n.air+=Pe(x,-i)-Pe(n.x,n.z)+t*(n.vy-4.905*t),n.vy-=9.81*t,n.air<=0&&(n.air=n.vy=0,n.impact=1)),o){const R=Ff(i);R&&i+h>=R.d&&(y+(n.offset-y)*(R.d-i)/h)*R.open<R.limit&&n.air<1.24&&d("撞挡板",R.open);for(const w of Ns[r].gates){if(i>=w.d||i+h<w.d)continue;const C=y+(n.offset-y)*(w.d-i)/h,E=_n(C-w.x)<=w.r;n.passed++,E?(n.streak++,n.hits++,n.best=Pr(n.best,n.streak),n.feedback=n.streak>1?"连过 "+n.streak+" 门":"过门",w.ramp&&n.speed>=Yu?(n.air=.015,n.vy=1.6+.085*n.speed-.58*f*n.speed,n.airSpeed=n.speed,n.jumps++,n.feedback="腾空　"+n.feedback):w.ramp&&(n.feedback="过门　速度不足 40 km/h")):(n.speed*=.62,n.streak=0,n.feedback="漏门　罚 2 秒"),n.feedbackTime=.85}}const _=Math.atan2(n.x-x,h);n.yaw+=(_-n.yaw)*(1-Math.exp(-t*9)),n.lean+=(gs((_-n.yaw)*2.4+e.left*.48+c*.42,-1,1)-n.lean)*(1-Math.exp(-t*6))}const{sin:Or,cos:Na,PI:Fa,min:vs,max:yo,hypot:Bf}=Math,Qu=2*Fa,Po=(n,t,e)=>n+(t-n)*e,cn=(n,t,e=0)=>({x:n,z:t,h:e}),hr=(n,t,e)=>cn(Po(n.x,t.x,e),Po(n.z,t.z,e));function Kr(n,t,e,i,r){const s=hr(n,t,r),o=hr(t,e,r),a=hr(e,i,r);return hr(hr(s,o,r),hr(o,a,r),r)}function th({i:n,r:t},e,i,r){const s=r?3.8*Or(Fa*i)**2:0;return n===0?t+10*_t(e/12)-25*_t((e-16)/54)+s:n===7?t-4*Or(Fa*i)+i*2+s*.32:n===8?t-9*i:n===10?t-27*i+s:t-(t-(n===5?12:n===2?13:10.5))*_t((i-.06)/.94)+s*.75}function eh(n){const{x:t,z:e,r:i,i:r,direction:s,start:o,passage:a}=n,{apex:c,turns:f,summit:u,seconds:p}=n,l=Math.min(4,u*.1),m=q=>{const xt=_t(q<=c?q/c:(1-q)/(1-c)),bt=u*xt+(q<c?l*(1-xt):0),Q=th(n,u*xt,xt,q>c),ht=o+s*Qu*f*q;return cn(t+Q*Or(ht),e+Q*Na(ht),bt)},g=m(0),v=q=>cn(g.x+q*s*Na(o),g.z-q*s*Or(o)),d=cn(0,ti),h=cn(0,ti-ke),x=[8,-10,13,-12,11,-8,14,-8,-16,-9,11][r],y=cn(x,87),_=cn(x,r===8?69:61),R=q=>q<.4?Kr(d,cn(0,113),cn(x,103),y,q/.4):Kr(y,_,v(a?-25:r===8?-39:-32),g,(q-.4)/.6),w=q=>a?q<.4?Kr(g,v(i*.37),cn(0,17),cn(0,10),q/.4):Kr(cn(0,10),cn(0,-21),cn(0,-49),h,(q-.4)/.6):Kr(g,v(26),cn(0,-45),h,q);function C(q,xt=400){let bt=q(0),Q=0;const ht=[0];for(let vt=1;vt<=xt;vt++){const K=q(vt/xt);Q+=Bf(K.x-bt.x,K.z-bt.z,K.h-bt.h),ht.push(Q),bt=K}function At(vt){let K=0,it=xt;for(;it-K>1;){const dt=K+it>>1;ht[dt]>vt?it=dt:K=dt}return(K+(vt-ht[K])/(ht[it]-ht[K]))/xt}return{length:Q,fraction:At,at:vt=>q(At(vt)),distance(vt){const K=vs(xt,yo(0,vt*xt)),it=vs(xt-1,Math.floor(K));return Po(ht[it],ht[it+1],K-it)}}}const E=C(R),M=E.length-30,S=C(q=>{const xt=q*E.length,bt=E.at(xt);return bt.h=l*_t((xt-M)/30),bt}),b=C(w),A=C(m,f*720),T=S.distance(M/E.length),D=S.length,F=D+A.length,U=F+b.length,O=q=>A.fraction(yo(0,vs(q-D,A.length))),z=q=>D+A.distance(q),k=q=>{const xt=O(q),bt=yo(0,xt-.002),Q=vs(1,xt+.002);return(A.distance(Q)-A.distance(bt))/((Q-bt)*p)};function G(q){return q<D?S.at(q):q>F?b.at(q-F):A.at(q-D)}return{...n,at:G,lift:l,launch:T,from:D,to:F,length:U,fraction:O,atFraction:z,pace:k}}const Fi=En.map(eh);function Ic(n){const{section:t,meters:e}=n,i=Fi[t],{from:r,to:s,length:o}=i,a=i.at(e),c=i.at(e-.05),f=i.at(e+.05),u=Math.atan2(f.x-c.x,c.z-f.z),p=i.fraction(e),l=e<r?100*e/r:e>s?151+49*(e-s)/(o-s):100+51*p,m=1-_t((e-i.launch+40)/40),g=n.offset*m,v=Us(t)*ke;n.station=v+l,n.x=a.x+g*Na(u),n.z=a.z-v-ti+g*Or(u),n.yaw=u,n.circling=e>=i.launch&&e<s,n.revolution=p,n.air=a.h,n.flightPitch=Math.atan2(f.h-c.h,Bf(f.x-c.x,f.z-c.z)),n.vy=n.speed*Or(n.flightPitch),n.nearCircle=_t((e-i.launch+18)/46)*_t((s+32-e)/32),n.lean=n.nearCircle*i.direction*.54+n.vx*.09*m}function dl(n){Ua(n,!1);const t=Ni(0);Object.assign(n,{section:t,meters:Math.max(0,Fi[t].launch-59)}),Ic(n)}function nh(n,t,e){if(!(e.forward>.12)){Ro(n);return}const i=Fi[n.section],r=n.meters,s=e.fast?16:10.8,o=Po(s,i.pace(r),_t((r-i.from+28)/28)*_t((i.to+22-r)/22));n.braking=!!e.brake,n.running=!0;const a=o*(n.braking?.45:1);n.speed+=(a-n.speed)*(1-Math.exp(-t*2.4)),n.vx+=((e.left||0)*4-n.vx)*(1-Math.exp(-t*6)),n.offset=yo(-3,vs(3,n.offset+n.vx*t)),e.left||(n.offset*=Math.exp(-t*.83)),r>i.launch&&(n.vx=n.offset=0),n.meters+=t*n.speed,n.travelled+=t*n.speed,n.meters>=i.length&&(n.meters-=i.length,n.section=Ni(Us(n.section)+1),n.section===Ni(0)&&n.lap++),Ic(n)}const Uc="170",ih=0,pl=1,rh=2,kf=1,Vf=2,hi=3,Vi=0,hn=1,ce=2,Oi=0,Ir=1,ei=2,ml=3,gl=4,sh=5,er=100,oh=101,ah=102,ch=103,lh=104,fh=200,uh=201,hh=202,dh=203,Oa=204,za=205,ph=206,mh=207,gh=208,vh=209,xh=210,_h=211,yh=212,Mh=213,Sh=214,Ba=0,ka=1,Va=2,zr=3,Ha=4,Ga=5,Wa=6,Xa=7,Hf=0,bh=1,wh=2,zi=0,Eh=1,Th=2,Ah=3,Ch=4,Rh=5,Ph=6,Lh=7,Gf=300,Br=301,kr=302,Lo=303,qa=304,No=306,sr=1e3,Ui=1001,Do=1002,Tn=1003,Dh=1004,Ws=1005,$n=1006,jo=1007,rr=1008,xi=1009,Wf=1010,Xf=1011,Ts=1012,Nc=1013,or=1014,Jn=1015,Hi=1016,Fc=1017,Oc=1018,Vr=1020,qf=35902,Yf=1021,jf=1022,Wn=1023,Zf=1024,$f=1025,Ur=1026,Hr=1027,zc=1028,Bc=1029,Jf=1030,kc=1031,Vc=1033,Mo=33776,So=33777,bo=33778,wo=33779,Ya=35840,ja=35841,Za=35842,$a=35843,Ja=36196,Ka=37492,Qa=37496,tc=37808,ec=37809,nc=37810,ic=37811,rc=37812,sc=37813,oc=37814,ac=37815,cc=37816,lc=37817,fc=37818,uc=37819,hc=37820,dc=37821,Eo=36492,pc=36494,mc=36495,Kf=36283,gc=36284,vc=36285,xc=36286,Ih=3200,Uh=3201,Qf=0,Nh=1,Ii="",$e="srgb",Wr="srgb-linear",Fo="linear",Re="srgb",dr=7680,vl=519,Fh=512,Oh=513,zh=514,tu=515,Bh=516,kh=517,Vh=518,Hh=519,xl=35044,Gh=35048,_l="300 es",gi=2e3,Io=2001;class Xr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zo=Math.PI/180,_c=180/Math.PI;function qr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function Je(n,t,e){return Math.max(t,Math.min(e,n))}function Wh(n,t){return(n%t+t)%t}function $o(n,t,e){return(1-e)*n+e*t}function Qr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(t,e,i,r,s,o,a,c,f){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,f)}set(t,e,i,r,s,o,a,c,f){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],f=i[1],u=i[4],p=i[7],l=i[2],m=i[5],g=i[8],v=r[0],d=r[3],h=r[6],x=r[1],y=r[4],_=r[7],R=r[2],w=r[5],C=r[8];return s[0]=o*v+a*x+c*R,s[3]=o*d+a*y+c*w,s[6]=o*h+a*_+c*C,s[1]=f*v+u*x+p*R,s[4]=f*d+u*y+p*w,s[7]=f*h+u*_+p*C,s[2]=l*v+m*x+g*R,s[5]=l*d+m*y+g*w,s[8]=l*h+m*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],f=t[7],u=t[8];return e*o*u-e*a*f-i*s*u+i*a*c+r*s*f-r*o*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],f=t[7],u=t[8],p=u*o-a*f,l=a*c-u*s,m=f*s-o*c,g=e*p+i*l+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=p*v,t[1]=(r*f-u*i)*v,t[2]=(a*i-r*o)*v,t[3]=l*v,t[4]=(u*e-r*c)*v,t[5]=(r*s-a*e)*v,t[6]=m*v,t[7]=(i*c-f*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const c=Math.cos(s),f=Math.sin(s);return this.set(i*c,i*f,-i*(c*o+f*a)+o+t,-r*f,r*c,-r*(-f*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jo.makeScale(t,e)),this}rotate(t){return this.premultiply(Jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jo=new de;function eu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function As(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xh(){const n=As("canvas");return n.style.display="block",n}const yl={};function xs(n){n in yl||(yl[n]=!0,console.warn(n))}function qh(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Yh(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jh(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ye={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(n.r=vi(n.r),n.g=vi(n.g),n.b=vi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(n.r=Nr(n.r),n.g=Nr(n.g),n.b=Nr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ii?Fo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Ml=[.64,.33,.3,.6,.15,.06],Sl=[.2126,.7152,.0722],bl=[.3127,.329],wl=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye.define({[Wr]:{primaries:Ml,whitePoint:bl,transfer:Fo,toXYZ:wl,fromXYZ:El,luminanceCoefficients:Sl,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:Ml,whitePoint:bl,transfer:Re,toXYZ:wl,fromXYZ:El,luminanceCoefficients:Sl,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});let pr;class Zh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{pr===void 0&&(pr=As("canvas")),pr.width=t.width,pr.height=t.height;const i=pr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=pr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=As("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vi(e[i]/255)*255):e[i]=vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $h=0;class nu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ko(r[o].image)):s.push(Ko(r[o]))}else s=Ko(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function Ko(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jh=0;class Qe extends Xr{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,i=Ui,r=Ui,s=$n,o=rr,a=Wn,c=xi,f=Qe.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=qr(),this.name="",this.source=new nu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Gf;Qe.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,r=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,f=c[0],u=c[4],p=c[8],l=c[1],m=c[5],g=c[9],v=c[2],d=c[6],h=c[10];if(Math.abs(u-l)<.01&&Math.abs(p-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+l)<.1&&Math.abs(p+v)<.1&&Math.abs(g+d)<.1&&Math.abs(f+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(f+1)/2,_=(m+1)/2,R=(h+1)/2,w=(u+l)/4,C=(p+v)/4,E=(g+d)/4;return y>_&&y>R?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=C/i):_>R?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=w/r,s=E/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=C/s,r=E/s),this.set(i,r,s,e),this}let x=Math.sqrt((d-g)*(d-g)+(p-v)*(p-v)+(l-u)*(l-u));return Math.abs(x)<.001&&(x=1),this.x=(d-g)/x,this.y=(p-v)/x,this.z=(l-u)/x,this.w=Math.acos((f+m+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kh extends Xr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Qe(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new nu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends Kh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class iu extends Qe{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qh extends Qe{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _i{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],f=i[r+1],u=i[r+2],p=i[r+3];const l=s[o+0],m=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=c,t[e+1]=f,t[e+2]=u,t[e+3]=p;return}if(a===1){t[e+0]=l,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(p!==v||c!==l||f!==m||u!==g){let d=1-a;const h=c*l+f*m+u*g+p*v,x=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const R=Math.sqrt(y),w=Math.atan2(R,h*x);d=Math.sin(d*w)/R,a=Math.sin(a*w)/R}const _=a*x;if(c=c*d+l*_,f=f*d+m*_,u=u*d+g*_,p=p*d+v*_,d===1-a){const R=1/Math.sqrt(c*c+f*f+u*u+p*p);c*=R,f*=R,u*=R,p*=R}}t[e]=c,t[e+1]=f,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],c=i[r+1],f=i[r+2],u=i[r+3],p=s[o],l=s[o+1],m=s[o+2],g=s[o+3];return t[e]=a*g+u*p+c*m-f*l,t[e+1]=c*g+u*l+f*p-a*m,t[e+2]=f*g+u*m+a*l-c*p,t[e+3]=u*g-a*p-c*l-f*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,f=a(i/2),u=a(r/2),p=a(s/2),l=c(i/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=l*u*p+f*m*g,this._y=f*m*p-l*u*g,this._z=f*u*g+l*m*p,this._w=f*u*p-l*m*g;break;case"YXZ":this._x=l*u*p+f*m*g,this._y=f*m*p-l*u*g,this._z=f*u*g-l*m*p,this._w=f*u*p+l*m*g;break;case"ZXY":this._x=l*u*p-f*m*g,this._y=f*m*p+l*u*g,this._z=f*u*g+l*m*p,this._w=f*u*p-l*m*g;break;case"ZYX":this._x=l*u*p-f*m*g,this._y=f*m*p+l*u*g,this._z=f*u*g-l*m*p,this._w=f*u*p+l*m*g;break;case"YZX":this._x=l*u*p+f*m*g,this._y=f*m*p+l*u*g,this._z=f*u*g-l*m*p,this._w=f*u*p-l*m*g;break;case"XZY":this._x=l*u*p-f*m*g,this._y=f*m*p-l*u*g,this._z=f*u*g+l*m*p,this._w=f*u*p+l*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],f=e[2],u=e[6],p=e[10],l=i+a+p;if(l>0){const m=.5/Math.sqrt(l+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-f)*m,this._z=(o-r)*m}else if(i>a&&i>p){const m=2*Math.sqrt(1+i-a-p);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+f)/m}else if(a>p){const m=2*Math.sqrt(1+a-i-p);this._w=(s-f)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+p-i-a);this._w=(o-r)/m,this._x=(s+f)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,f=e._z,u=e._w;return this._x=i*u+o*a+r*f-s*c,this._y=r*u+o*c+s*a-i*f,this._z=s*u+o*f+i*c-r*a,this._w=o*u-i*a-r*c-s*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const f=Math.sqrt(c),u=Math.atan2(f,a),p=Math.sin((1-e)*u)/f,l=Math.sin(e*u)/f;return this._w=o*p+this._w*l,this._x=i*p+this._x*l,this._y=r*p+this._y*l,this._z=s*p+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,i=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,f=2*(o*r-a*i),u=2*(a*e-s*r),p=2*(s*i-o*e);return this.x=e+c*f+o*p-a*u,this.y=i+c*u+a*f-s*p,this.z=r+c*p+s*u-o*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qo=new H,Tl=new _i;class lr{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(s,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xs.copy(i.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ts),qs.subVectors(this.max,ts),mr.subVectors(t.a,ts),gr.subVectors(t.b,ts),vr.subVectors(t.c,ts),Ei.subVectors(gr,mr),Ti.subVectors(vr,gr),qi.subVectors(mr,vr);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-qi.z,qi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,qi.z,0,-qi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-qi.y,qi.x,0];return!ta(e,mr,gr,vr,qs)||(e=[1,0,0,0,1,0,0,0,1],!ta(e,mr,gr,vr,qs))?!1:(Ys.crossVectors(Ei,Ti),e=[Ys.x,Ys.y,Ys.z],ta(e,mr,gr,vr,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ai=[new H,new H,new H,new H,new H,new H,new H,new H],Bn=new H,Xs=new lr,mr=new H,gr=new H,vr=new H,Ei=new H,Ti=new H,qi=new H,ts=new H,qs=new H,Ys=new H,Yi=new H;function ta(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Yi.fromArray(n,s);const a=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),c=t.dot(Yi),f=e.dot(Yi),u=i.dot(Yi);if(Math.max(-Math.max(c,f,u),Math.min(c,f,u))>a)return!1}return!0}const td=new lr,es=new H,ea=new H;class Yr{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):td.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);const e=es.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(es,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(ea)),this.expandByPoint(es.copy(t.center).sub(ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ci=new H,na=new H,js=new H,Ai=new H,ia=new H,Zs=new H,ra=new H;class ru{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){na.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(na);const s=t.distanceTo(e)*.5,o=-this.direction.dot(js),a=Ai.dot(this.direction),c=-Ai.dot(js),f=Ai.lengthSq(),u=Math.abs(1-o*o);let p,l,m,g;if(u>0)if(p=o*c-a,l=o*a-c,g=s*u,p>=0)if(l>=-g)if(l<=g){const v=1/u;p*=v,l*=v,m=p*(p+o*l+2*a)+l*(o*p+l+2*c)+f}else l=s,p=Math.max(0,-(o*l+a)),m=-p*p+l*(l+2*c)+f;else l=-s,p=Math.max(0,-(o*l+a)),m=-p*p+l*(l+2*c)+f;else l<=-g?(p=Math.max(0,-(-o*s+a)),l=p>0?-s:Math.min(Math.max(-s,-c),s),m=-p*p+l*(l+2*c)+f):l<=g?(p=0,l=Math.min(Math.max(-s,-c),s),m=l*(l+2*c)+f):(p=Math.max(0,-(o*s+a)),l=p>0?s:Math.min(Math.max(-s,-c),s),m=-p*p+l*(l+2*c)+f);else l=o>0?-s:s,p=Math.max(0,-(o*l+a)),m=-p*p+l*(l+2*c)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(na).addScaledVector(js,l),m}intersectSphere(t,e){ci.subVectors(t.center,this.origin);const i=ci.dot(this.direction),r=ci.dot(ci)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c;const f=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,l=this.origin;return f>=0?(i=(t.min.x-l.x)*f,r=(t.max.x-l.x)*f):(i=(t.max.x-l.x)*f,r=(t.min.x-l.x)*f),u>=0?(s=(t.min.y-l.y)*u,o=(t.max.y-l.y)*u):(s=(t.max.y-l.y)*u,o=(t.min.y-l.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(t.min.z-l.z)*p,c=(t.max.z-l.z)*p):(a=(t.max.z-l.z)*p,c=(t.min.z-l.z)*p),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,r,s){ia.subVectors(e,t),Zs.subVectors(i,t),ra.crossVectors(ia,Zs);let o=this.direction.dot(ra),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);const c=a*this.direction.dot(Zs.crossVectors(Ai,Zs));if(c<0)return null;const f=a*this.direction.dot(ia.cross(Ai));if(f<0||c+f>o)return null;const u=-a*Ai.dot(ra);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,e,i,r,s,o,a,c,f,u,p,l,m,g,v,d){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,f,u,p,l,m,g,v,d)}set(t,e,i,r,s,o,a,c,f,u,p,l,m,g,v,d){const h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=c,h[2]=f,h[6]=u,h[10]=p,h[14]=l,h[3]=m,h[7]=g,h[11]=v,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/xr.setFromMatrixColumn(t,0).length(),s=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),f=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){const l=o*u,m=o*p,g=a*u,v=a*p;e[0]=c*u,e[4]=-c*p,e[8]=f,e[1]=m+g*f,e[5]=l-v*f,e[9]=-a*c,e[2]=v-l*f,e[6]=g+m*f,e[10]=o*c}else if(t.order==="YXZ"){const l=c*u,m=c*p,g=f*u,v=f*p;e[0]=l+v*a,e[4]=g*a-m,e[8]=o*f,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=m*a-g,e[6]=v+l*a,e[10]=o*c}else if(t.order==="ZXY"){const l=c*u,m=c*p,g=f*u,v=f*p;e[0]=l-v*a,e[4]=-o*p,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*u,e[9]=v-l*a,e[2]=-o*f,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const l=o*u,m=o*p,g=a*u,v=a*p;e[0]=c*u,e[4]=g*f-m,e[8]=l*f+v,e[1]=c*p,e[5]=v*f+l,e[9]=m*f-g,e[2]=-f,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const l=o*c,m=o*f,g=a*c,v=a*f;e[0]=c*u,e[4]=v-l*p,e[8]=g*p+m,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-f*u,e[6]=m*p+g,e[10]=l-v*p}else if(t.order==="XZY"){const l=o*c,m=o*f,g=a*c,v=a*f;e[0]=c*u,e[4]=-p,e[8]=f*u,e[1]=l*p+v,e[5]=o*u,e[9]=m*p-g,e[2]=g*p-m,e[6]=a*u,e[10]=v*p+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ed,t,nd)}lookAt(t,e,i){const r=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ci.crossVectors(i,Mn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ci.crossVectors(i,Mn)),Ci.normalize(),$s.crossVectors(Mn,Ci),r[0]=Ci.x,r[4]=$s.x,r[8]=Mn.x,r[1]=Ci.y,r[5]=$s.y,r[9]=Mn.y,r[2]=Ci.z,r[6]=$s.z,r[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],f=i[12],u=i[1],p=i[5],l=i[9],m=i[13],g=i[2],v=i[6],d=i[10],h=i[14],x=i[3],y=i[7],_=i[11],R=i[15],w=r[0],C=r[4],E=r[8],M=r[12],S=r[1],b=r[5],A=r[9],T=r[13],D=r[2],F=r[6],U=r[10],O=r[14],z=r[3],k=r[7],G=r[11],q=r[15];return s[0]=o*w+a*S+c*D+f*z,s[4]=o*C+a*b+c*F+f*k,s[8]=o*E+a*A+c*U+f*G,s[12]=o*M+a*T+c*O+f*q,s[1]=u*w+p*S+l*D+m*z,s[5]=u*C+p*b+l*F+m*k,s[9]=u*E+p*A+l*U+m*G,s[13]=u*M+p*T+l*O+m*q,s[2]=g*w+v*S+d*D+h*z,s[6]=g*C+v*b+d*F+h*k,s[10]=g*E+v*A+d*U+h*G,s[14]=g*M+v*T+d*O+h*q,s[3]=x*w+y*S+_*D+R*z,s[7]=x*C+y*b+_*F+R*k,s[11]=x*E+y*A+_*U+R*G,s[15]=x*M+y*T+_*O+R*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],f=t[13],u=t[2],p=t[6],l=t[10],m=t[14],g=t[3],v=t[7],d=t[11],h=t[15];return g*(+s*c*p-r*f*p-s*a*l+i*f*l+r*a*m-i*c*m)+v*(+e*c*m-e*f*l+s*o*l-r*o*m+r*f*u-s*c*u)+d*(+e*f*p-e*a*m-s*o*p+i*o*m+s*a*u-i*f*u)+h*(-r*a*u-e*c*p+e*a*l+r*o*p-i*o*l+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],f=t[7],u=t[8],p=t[9],l=t[10],m=t[11],g=t[12],v=t[13],d=t[14],h=t[15],x=p*d*f-v*l*f+v*c*m-a*d*m-p*c*h+a*l*h,y=g*l*f-u*d*f-g*c*m+o*d*m+u*c*h-o*l*h,_=u*v*f-g*p*f+g*a*m-o*v*m-u*a*h+o*p*h,R=g*p*c-u*v*c-g*a*l+o*v*l+u*a*d-o*p*d,w=e*x+i*y+r*_+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=x*C,t[1]=(v*l*s-p*d*s-v*r*m+i*d*m+p*r*h-i*l*h)*C,t[2]=(a*d*s-v*c*s+v*r*f-i*d*f-a*r*h+i*c*h)*C,t[3]=(p*c*s-a*l*s-p*r*f+i*l*f+a*r*m-i*c*m)*C,t[4]=y*C,t[5]=(u*d*s-g*l*s+g*r*m-e*d*m-u*r*h+e*l*h)*C,t[6]=(g*c*s-o*d*s-g*r*f+e*d*f+o*r*h-e*c*h)*C,t[7]=(o*l*s-u*c*s+u*r*f-e*l*f-o*r*m+e*c*m)*C,t[8]=_*C,t[9]=(g*p*s-u*v*s-g*i*m+e*v*m+u*i*h-e*p*h)*C,t[10]=(o*v*s-g*a*s+g*i*f-e*v*f-o*i*h+e*a*h)*C,t[11]=(u*a*s-o*p*s-u*i*f+e*p*f+o*i*m-e*a*m)*C,t[12]=R*C,t[13]=(u*v*r-g*p*r+g*i*l-e*v*l-u*i*d+e*p*d)*C,t[14]=(g*a*r-o*v*r-g*i*c+e*v*c+o*i*d-e*a*d)*C,t[15]=(o*p*r-u*a*r+u*i*c-e*p*c-o*i*l+e*a*l)*C,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,f=s*o,u=s*a;return this.set(f*o+i,f*a-r*c,f*c+r*a,0,f*a+r*c,u*a+i,u*c-r*o,0,f*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,f=s+s,u=o+o,p=a+a,l=s*f,m=s*u,g=s*p,v=o*u,d=o*p,h=a*p,x=c*f,y=c*u,_=c*p,R=i.x,w=i.y,C=i.z;return r[0]=(1-(v+h))*R,r[1]=(m+_)*R,r[2]=(g-y)*R,r[3]=0,r[4]=(m-_)*w,r[5]=(1-(l+h))*w,r[6]=(d+x)*w,r[7]=0,r[8]=(g+y)*C,r[9]=(d-x)*C,r[10]=(1-(l+v))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=xr.set(r[0],r[1],r[2]).length();const o=xr.set(r[4],r[5],r[6]).length(),a=xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],kn.copy(this);const f=1/s,u=1/o,p=1/a;return kn.elements[0]*=f,kn.elements[1]*=f,kn.elements[2]*=f,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=p,kn.elements[9]*=p,kn.elements[10]*=p,e.setFromRotationMatrix(kn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=gi){const c=this.elements,f=2*s/(e-t),u=2*s/(i-r),p=(e+t)/(e-t),l=(i+r)/(i-r);let m,g;if(a===gi)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Io)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=gi){const c=this.elements,f=1/(e-t),u=1/(i-r),p=1/(o-s),l=(e+t)*f,m=(i+r)*u;let g,v;if(a===gi)g=(o+s)*p,v=-2*p;else if(a===Io)g=s*p,v=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*f,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const xr=new H,kn=new Ae,ed=new H(0,0,0),nd=new H(1,1,1),Ci=new H,$s=new H,Mn=new H,Al=new Ae,Cl=new _i;class ii{constructor(t=0,e=0,i=0,r=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],f=r[5],u=r[9],p=r[2],l=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(l,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Je(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(l,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,f),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Al,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class su{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let id=0;const Rl=new H,_r=new _i,li=new Ae,Js=new H,ns=new H,rd=new H,sd=new _i,Pl=new H(1,0,0),Ll=new H(0,1,0),Dl=new H(0,0,1),Il={type:"added"},od={type:"removed"},yr={type:"childadded",child:null},sa={type:"childremoved",child:null};class Oe extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new H,e=new ii,i=new _i,r=new H(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ae},normalMatrix:{value:new de}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(Pl,t)}rotateY(t){return this.rotateOnAxis(Ll,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Rl.copy(t).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pl,t)}translateY(t){return this.translateOnAxis(Ll,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Js.copy(t):Js.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(ns,Js,this.up):li.lookAt(Js,ns,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),_r.setFromRotationMatrix(li),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Il),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(od),sa.child=t,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Il),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let f=0,u=c.length;f<u;f++){const p=c[f];s(t.shapes,p)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,f=this.material.length;c<f;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),f=o(t.textures),u=o(t.images),p=o(t.shapes),l=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),f.length>0&&(i.textures=f),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),l.length>0&&(i.skeletons=l),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const f in a){const u=a[f];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Oe.DEFAULT_UP=new H(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new H,fi=new H,oa=new H,ui=new H,Mr=new H,Sr=new H,Ul=new H,aa=new H,ca=new H,la=new H,fa=new Te,ua=new Te,ha=new Te;class Gn{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Vn.subVectors(t,e),r.cross(Vn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Vn.subVectors(r,e),fi.subVectors(i,e),oa.subVectors(t,e);const o=Vn.dot(Vn),a=Vn.dot(fi),c=Vn.dot(oa),f=fi.dot(fi),u=fi.dot(oa),p=o*f-a*a;if(p===0)return s.set(0,0,0),null;const l=1/p,m=(f*c-a*u)*l,g=(o*u-a*c)*l;return s.set(1-m-g,g,m)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return fa.setScalar(0),ua.setScalar(0),ha.setScalar(0),fa.fromBufferAttribute(t,e),ua.fromBufferAttribute(t,i),ha.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(fa,s.x),o.addScaledVector(ua,s.y),o.addScaledVector(ha,s.z),o}static isFrontFacing(t,e,i,r){return Vn.subVectors(i,e),fi.subVectors(t,e),Vn.cross(fi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Vn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return Gn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;Mr.subVectors(r,i),Sr.subVectors(s,i),aa.subVectors(t,i);const c=Mr.dot(aa),f=Sr.dot(aa);if(c<=0&&f<=0)return e.copy(i);ca.subVectors(t,r);const u=Mr.dot(ca),p=Sr.dot(ca);if(u>=0&&p<=u)return e.copy(r);const l=c*p-u*f;if(l<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Mr,o);la.subVectors(t,s);const m=Mr.dot(la),g=Sr.dot(la);if(g>=0&&m<=g)return e.copy(s);const v=m*f-c*g;if(v<=0&&f>=0&&g<=0)return a=f/(f-g),e.copy(i).addScaledVector(Sr,a);const d=u*g-m*p;if(d<=0&&p-u>=0&&m-g>=0)return Ul.subVectors(s,r),a=(p-u)/(p-u+(m-g)),e.copy(r).addScaledVector(Ul,a);const h=1/(d+v+l);return o=v*h,a=l*h,e.copy(i).addScaledVector(Mr,o).addScaledVector(Sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function da(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Dt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=ye.workingColorSpace){if(t=Wh(t,1),e=Je(e,0,1),i=Je(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=da(o,s,t+1/3),this.g=da(o,s,t),this.b=da(o,s,t-1/3)}return ye.toWorkingColorSpace(this,r),this}setStyle(t,e=$e){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const i=ou[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ye.fromWorkingColorSpace(rn.copy(this),t),Math.round(Je(rn.r*255,0,255))*65536+Math.round(Je(rn.g*255,0,255))*256+Math.round(Je(rn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(rn.copy(this),e);const i=rn.r,r=rn.g,s=rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,f;const u=(a+o)/2;if(a===o)c=0,f=0;else{const p=o-a;switch(f=u<=.5?p/(o+a):p/(2-o-a),o){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return t.h=c,t.s=f,t.l=u,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=$e){ye.fromWorkingColorSpace(rn.copy(this),t);const e=rn.r,i=rn.g,r=rn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Ks);const i=$o(Ri.h,Ks.h,e),r=$o(Ri.s,Ks.s,e),s=$o(Ri.l,Ks.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Dt;Dt.NAMES=ou;let ad=0;class jr extends Xr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=qr(),this.name="",this.blending=Ir,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=za,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oa&&(i.blendSrc=this.blendSrc),this.blendDst!==za&&(i.blendDst=this.blendDst),this.blendEquation!==er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fs extends jr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new H,Qs=new Ct;class dn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xl,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qs.fromBufferAttribute(this,e),Qs.applyMatrix3(t),this.setXY(e,Qs.x,Qs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=gn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qr(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qr(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qr(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),r=gn(r,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xl&&(t.usage=this.usage),t}}class au extends dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class cu extends dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Wt extends dn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let cd=0;const Ln=new Ae,pa=new Oe,br=new H,Sn=new lr,is=new lr,Ze=new H;class _e extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?cu:au)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new de().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return pa.lookAt(t),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{for(let i=0,r=e.count;i<r;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];is.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Sn.min,is.min),Sn.expandByPoint(Ze),Ze.addVectors(Sn.max,is.max),Sn.expandByPoint(Ze)):(Sn.expandByPoint(is.min),Sn.expandByPoint(is.max))}Sn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Ze.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Ze));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let f=0,u=a.count;f<u;f++)Ze.fromBufferAttribute(a,f),c&&(br.fromBufferAttribute(t,f),Ze.add(br)),r=Math.max(r,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new H,c[E]=new H;const f=new H,u=new H,p=new H,l=new Ct,m=new Ct,g=new Ct,v=new H,d=new H;function h(E,M,S){f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,M),p.fromBufferAttribute(i,S),l.fromBufferAttribute(s,E),m.fromBufferAttribute(s,M),g.fromBufferAttribute(s,S),u.sub(f),p.sub(f),m.sub(l),g.sub(l);const b=1/(m.x*g.y-g.x*m.y);isFinite(b)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(p,-m.y).multiplyScalar(b),d.copy(p).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(b),a[E].add(v),a[M].add(v),a[S].add(v),c[E].add(d),c[M].add(d),c[S].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let E=0,M=x.length;E<M;++E){const S=x[E],b=S.start,A=S.count;for(let T=b,D=b+A;T<D;T+=3)h(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const y=new H,_=new H,R=new H,w=new H;function C(E){R.fromBufferAttribute(r,E),w.copy(R);const M=a[E];y.copy(M),y.sub(R.multiplyScalar(R.dot(M))).normalize(),_.crossVectors(w,M);const b=_.dot(c[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,b)}for(let E=0,M=x.length;E<M;++E){const S=x[E],b=S.start,A=S.count;for(let T=b,D=b+A;T<D;T+=3)C(t.getX(T+0)),C(t.getX(T+1)),C(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let l=0,m=i.count;l<m;l++)i.setXYZ(l,0,0,0);const r=new H,s=new H,o=new H,a=new H,c=new H,f=new H,u=new H,p=new H;if(t)for(let l=0,m=t.count;l<m;l+=3){const g=t.getX(l+0),v=t.getX(l+1),d=t.getX(l+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,d),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),f.fromBufferAttribute(i,d),a.add(u),c.add(u),f.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(d,f.x,f.y,f.z)}else for(let l=0,m=e.count;l<m;l+=3)r.fromBufferAttribute(e,l+0),s.fromBufferAttribute(e,l+1),o.fromBufferAttribute(e,l+2),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),i.setXYZ(l+0,u.x,u.y,u.z),i.setXYZ(l+1,u.x,u.y,u.z),i.setXYZ(l+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){const f=a.array,u=a.itemSize,p=a.normalized,l=new f.constructor(c.length*u);let m=0,g=0;for(let v=0,d=c.length;v<d;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*u;for(let h=0;h<u;h++)l[g++]=f[m++]}return new dn(l,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],f=t(c,i);e.setAttribute(a,f)}const s=this.morphAttributes;for(const a in s){const c=[],f=s[a];for(let u=0,p=f.length;u<p;u++){const l=f[u],m=t(l,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const f=o[a];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const f in c)c[f]!==void 0&&(t[f]=c[f]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const f=i[c];t.data.attributes[c]=f.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const f=this.morphAttributes[c],u=[];for(let p=0,l=f.length;p<l;p++){const m=f[p];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const f in r){const u=r[f];this.setAttribute(f,u.clone(e))}const s=t.morphAttributes;for(const f in s){const u=[],p=s[f];for(let l=0,m=p.length;l<m;l++)u.push(p[l].clone(e));this.morphAttributes[f]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let f=0,u=o.length;f<u;f++){const p=o[f];this.addGroup(p.start,p.count,p.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nl=new Ae,ji=new ru,to=new Yr,Fl=new H,eo=new H,no=new H,io=new H,ma=new H,ro=new H,Ol=new H,so=new H;class un extends Oe{constructor(t=new _e,e=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){ro.set(0,0,0);for(let c=0,f=s.length;c<f;c++){const u=a[c],p=s[c];u!==0&&(ma.fromBufferAttribute(p,t),o?ro.addScaledVector(ma,u):ro.addScaledVector(ma.sub(e),u))}e.add(ro)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(s),ji.copy(t.ray).recast(t.near),!(to.containsPoint(ji.origin)===!1&&(ji.intersectSphere(to,Fl)===null||ji.origin.distanceToSquared(Fl)>(t.far-t.near)**2))&&(Nl.copy(s).invert(),ji.copy(t.ray).applyMatrix4(Nl),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,f=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,l=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=l.length;g<v;g++){const d=l[g],h=o[d.materialIndex],x=Math.max(d.start,m.start),y=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let _=x,R=y;_<R;_+=3){const w=a.getX(_),C=a.getX(_+1),E=a.getX(_+2);r=oo(this,h,t,i,f,u,p,w,C,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let d=g,h=v;d<h;d+=3){const x=a.getX(d),y=a.getX(d+1),_=a.getX(d+2);r=oo(this,o,t,i,f,u,p,x,y,_),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=l.length;g<v;g++){const d=l[g],h=o[d.materialIndex],x=Math.max(d.start,m.start),y=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let _=x,R=y;_<R;_+=3){const w=_,C=_+1,E=_+2;r=oo(this,h,t,i,f,u,p,w,C,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let d=g,h=v;d<h;d+=3){const x=d,y=d+1,_=d+2;r=oo(this,o,t,i,f,u,p,x,y,_),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function ld(n,t,e,i,r,s,o,a){let c;if(t.side===hn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Vi,a),c===null)return null;so.copy(a),so.applyMatrix4(n.matrixWorld);const f=e.ray.origin.distanceTo(so);return f<e.near||f>e.far?null:{distance:f,point:so.clone(),object:n}}function oo(n,t,e,i,r,s,o,a,c,f){n.getVertexPosition(a,eo),n.getVertexPosition(c,no),n.getVertexPosition(f,io);const u=ld(n,t,e,i,eo,no,io,Ol);if(u){const p=new H;Gn.getBarycoord(Ol,eo,no,io,p),r&&(u.uv=Gn.getInterpolatedAttribute(r,a,c,f,p,new Ct)),s&&(u.uv1=Gn.getInterpolatedAttribute(s,a,c,f,p,new Ct)),o&&(u.normal=Gn.getInterpolatedAttribute(o,a,c,f,p,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const l={a,b:c,c:f,normal:new H,materialIndex:0};Gn.getNormal(eo,no,io,l.normal),u.face=l,u.barycoord=p}return u}class yi extends _e{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],f=[],u=[],p=[];let l=0,m=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(p,2));function g(v,d,h,x,y,_,R,w,C,E,M){const S=_/C,b=R/E,A=_/2,T=R/2,D=w/2,F=C+1,U=E+1;let O=0,z=0;const k=new H;for(let G=0;G<U;G++){const q=G*b-T;for(let xt=0;xt<F;xt++){const bt=xt*S-A;k[v]=bt*x,k[d]=q*y,k[h]=D,f.push(k.x,k.y,k.z),k[v]=0,k[d]=0,k[h]=w>0?1:-1,u.push(k.x,k.y,k.z),p.push(xt/C),p.push(1-G/E),O+=1}}for(let G=0;G<E;G++)for(let q=0;q<C;q++){const xt=l+q+F*G,bt=l+q+F*(G+1),Q=l+(q+1)+F*(G+1),ht=l+(q+1)+F*G;c.push(xt,bt,ht),c.push(bt,Q,ht),z+=6}a.addGroup(m,z,M),m+=z,l+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function ln(n){const t={};for(let e=0;e<n.length;e++){const i=Gr(n[e]);for(const r in i)t[r]=i[r]}return t}function fd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const fu={clone:Gr,merge:ln};var ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class He extends jr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class uu extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new H,zl=new Ct,Bl=new Ct;class xn extends uu{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,zl,Bl),e.subVectors(Bl,zl)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zo*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,f=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/f,r*=o.width/c,i*=o.height/f}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const wr=-90,Er=1;class dd extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new xn(wr,Er,t,e);r.layers=this.layers,this.add(r);const s=new xn(wr,Er,t,e);s.layers=this.layers,this.add(s);const o=new xn(wr,Er,t,e);o.layers=this.layers,this.add(o);const a=new xn(wr,Er,t,e);a.layers=this.layers,this.add(a);const c=new xn(wr,Er,t,e);c.layers=this.layers,this.add(c);const f=new xn(wr,Er,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(const f of e)this.remove(f);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Io)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,f,u]=this.children,p=t.getRenderTarget(),l=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,f),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(p,l,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class hu extends Qe{constructor(t,e,i,r,s,o,a,c,f,u){t=t!==void 0?t:[],e=e!==void 0?e:Br,super(t,e,i,r,s,o,a,c,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pd extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new hu(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new yi(5,5,5),s=new He({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Oi});s.uniforms.tEquirect.value=e;const o=new un(r,s),a=e.minFilter;return e.minFilter===rr&&(e.minFilter=$n),new dd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}const ga=new H,md=new H,gd=new de;class Di{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=ga.subVectors(i,e).cross(md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ga),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||gd.getNormalMatrix(t),r=this.coplanarPoint(ga).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new Yr,ao=new H;class Hc{constructor(t=new Di,e=new Di,i=new Di,r=new Di,s=new Di,o=new Di){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi){const i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],f=r[4],u=r[5],p=r[6],l=r[7],m=r[8],g=r[9],v=r[10],d=r[11],h=r[12],x=r[13],y=r[14],_=r[15];if(i[0].setComponents(c-s,l-f,d-m,_-h).normalize(),i[1].setComponents(c+s,l+f,d+m,_+h).normalize(),i[2].setComponents(c+o,l+u,d+g,_+x).normalize(),i[3].setComponents(c-o,l-u,d-g,_-x).normalize(),i[4].setComponents(c-a,l-p,d-v,_-y).normalize(),e===gi)i[5].setComponents(c+a,l+p,d+v,_+y).normalize();else if(e===Io)i[5].setComponents(a,p,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(ao.x=r.normal.x>0?t.max.x:t.min.x,ao.y=r.normal.y>0?t.max.y:t.min.y,ao.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function du(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function vd(n){const t=new WeakMap;function e(a,c){const f=a.array,u=a.usage,p=f.byteLength,l=n.createBuffer();n.bindBuffer(c,l),n.bufferData(c,f,u),a.onUploadCallback();let m;if(f instanceof Float32Array)m=n.FLOAT;else if(f instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=n.SHORT;else if(f instanceof Uint32Array)m=n.UNSIGNED_INT;else if(f instanceof Int32Array)m=n.INT;else if(f instanceof Int8Array)m=n.BYTE;else if(f instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:l,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,c,f){const u=c.array,p=c.updateRanges;if(n.bindBuffer(f,a),p.length===0)n.bufferSubData(f,0,u);else{p.sort((m,g)=>m.start-g.start);let l=0;for(let m=1;m<p.length;m++){const g=p[l],v=p[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++l,p[l]=v)}p.length=l+1;for(let m=0,g=p.length;m<g;m++){const v=p[m];n.bufferSubData(f,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const f=t.get(a);if(f===void 0)t.set(a,e(a,c));else if(f.version<a.version){if(f.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,a,c),f.version=a.version}}return{get:r,remove:s,update:o}}class Ve extends _e{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),f=a+1,u=c+1,p=t/a,l=e/c,m=[],g=[],v=[],d=[];for(let h=0;h<u;h++){const x=h*l-o;for(let y=0;y<f;y++){const _=y*p-s;g.push(_,-x,0),v.push(0,0,1),d.push(y/a),d.push(1-h/c)}}for(let h=0;h<c;h++)for(let x=0;x<a;x++){const y=x+f*h,_=x+f*(h+1),R=x+1+f*(h+1),w=x+1+f*h;m.push(y,_,w),m.push(_,R,w)}this.setIndex(m),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.widthSegments,t.heightSegments)}}var xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$d=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,fp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ap=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,nm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Em=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Tm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Um=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,km=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Hm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ym=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:xd,alphahash_pars_fragment:_d,alphamap_fragment:yd,alphamap_pars_fragment:Md,alphatest_fragment:Sd,alphatest_pars_fragment:bd,aomap_fragment:wd,aomap_pars_fragment:Ed,batching_pars_vertex:Td,batching_vertex:Ad,begin_vertex:Cd,beginnormal_vertex:Rd,bsdfs:Pd,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Id,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Fd,color_fragment:Od,color_pars_fragment:zd,color_pars_vertex:Bd,color_vertex:kd,common:Vd,cube_uv_reflection_fragment:Hd,defaultnormal_vertex:Gd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:qd,emissivemap_pars_fragment:Yd,colorspace_fragment:jd,colorspace_pars_fragment:Zd,envmap_fragment:$d,envmap_common_pars_fragment:Jd,envmap_pars_fragment:Kd,envmap_pars_vertex:Qd,envmap_physical_pars_fragment:fp,envmap_vertex:tp,fog_vertex:ep,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:rp,gradientmap_pars_fragment:sp,lightmap_pars_fragment:op,lights_lambert_fragment:ap,lights_lambert_pars_fragment:cp,lights_pars_begin:lp,lights_toon_fragment:up,lights_toon_pars_fragment:hp,lights_phong_fragment:dp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:vp,lights_fragment_maps:xp,lights_fragment_end:_p,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:bp,map_fragment:wp,map_pars_fragment:Ep,map_particle_fragment:Tp,map_particle_pars_fragment:Ap,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Pp,morphcolor_vertex:Lp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Up,normal_fragment_begin:Np,normal_fragment_maps:Fp,normal_pars_fragment:Op,normal_pars_vertex:zp,normal_vertex:Bp,normalmap_pars_fragment:kp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:jp,dithering_fragment:Zp,dithering_pars_fragment:$p,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:Kp,shadowmap_pars_fragment:Qp,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:rm,skinning_vertex:sm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:cm,tonemapping_fragment:lm,tonemapping_pars_fragment:fm,transmission_fragment:um,transmission_pars_fragment:hm,uv_pars_fragment:dm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:vm,background_frag:xm,backgroundCube_vert:_m,backgroundCube_frag:ym,cube_vert:Mm,cube_frag:Sm,depth_vert:bm,depth_frag:wm,distanceRGBA_vert:Em,distanceRGBA_frag:Tm,equirect_vert:Am,equirect_frag:Cm,linedashed_vert:Rm,linedashed_frag:Pm,meshbasic_vert:Lm,meshbasic_frag:Dm,meshlambert_vert:Im,meshlambert_frag:Um,meshmatcap_vert:Nm,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:zm,meshphong_vert:Bm,meshphong_frag:km,meshphysical_vert:Vm,meshphysical_frag:Hm,meshtoon_vert:Gm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:jm,sprite_vert:Zm,sprite_frag:$m},Ft={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},jn={basic:{uniforms:ln([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:ln([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:ln([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:ln([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:ln([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:ln([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:ln([Ft.points,Ft.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:ln([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:ln([Ft.common,Ft.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:ln([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:ln([Ft.sprite,Ft.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:ln([Ft.common,Ft.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:ln([Ft.lights,Ft.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};jn.physical={uniforms:ln([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const co={r:0,b:0,g:0},$i=new ii,Jm=new Ae;function Km(n,t,e,i,r,s,o){const a=new Dt(0);let c=s===!0?0:1,f,u,p=null,l=0,m=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const _=g(x);_===null?h(a,c):_&&_.isColor&&(h(_,1),y=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(x,y){const _=g(y);_&&(_.isCubeTexture||_.mapping===No)?(u===void 0&&(u=new un(new yi(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Gr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),$i.copy(y.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler($i)),u.material.toneMapped=ye.getTransfer(_.colorSpace)!==Re,(p!==_||l!==_.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,p=_,l=_.version,m=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(f===void 0&&(f=new un(new Ve(2,2),new He({name:"BackgroundMaterial",uniforms:Gr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=_,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.toneMapped=ye.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),f.material.uniforms.uvTransform.value.copy(_.matrix),(p!==_||l!==_.version||m!==n.toneMapping)&&(f.material.needsUpdate=!0,p=_,l=_.version,m=n.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null))}function h(x,y){x.getRGB(co,lu(n)),i.buffers.color.setClear(co.r,co.g,co.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,h(a,c)},render:v,addToRenderList:d}}function Qm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=l(null);let s=r,o=!1;function a(S,b,A,T,D){let F=!1;const U=p(T,A,b);s!==U&&(s=U,f(s.object)),F=m(S,T,A,D),F&&g(S,T,A,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(S,b,A,T),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return n.createVertexArray()}function f(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function p(S,b,A){const T=A.wireframe===!0;let D=i[S.id];D===void 0&&(D={},i[S.id]=D);let F=D[b.id];F===void 0&&(F={},D[b.id]=F);let U=F[T];return U===void 0&&(U=l(c()),F[T]=U),U}function l(S){const b=[],A=[],T=[];for(let D=0;D<e;D++)b[D]=0,A[D]=0,T[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:A,attributeDivisors:T,object:S,attributes:{},index:null}}function m(S,b,A,T){const D=s.attributes,F=b.attributes;let U=0;const O=A.getAttributes();for(const z in O)if(O[z].location>=0){const G=D[z];let q=F[z];if(q===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),G===void 0||G.attribute!==q||q&&G.data!==q.data)return!0;U++}return s.attributesNum!==U||s.index!==T}function g(S,b,A,T){const D={},F=b.attributes;let U=0;const O=A.getAttributes();for(const z in O)if(O[z].location>=0){let G=F[z];G===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(G=S.instanceColor));const q={};q.attribute=G,G&&G.data&&(q.data=G.data),D[z]=q,U++}s.attributes=D,s.attributesNum=U,s.index=T}function v(){const S=s.newAttributes;for(let b=0,A=S.length;b<A;b++)S[b]=0}function d(S){h(S,0)}function h(S,b){const A=s.newAttributes,T=s.enabledAttributes,D=s.attributeDivisors;A[S]=1,T[S]===0&&(n.enableVertexAttribArray(S),T[S]=1),D[S]!==b&&(n.vertexAttribDivisor(S,b),D[S]=b)}function x(){const S=s.newAttributes,b=s.enabledAttributes;for(let A=0,T=b.length;A<T;A++)b[A]!==S[A]&&(n.disableVertexAttribArray(A),b[A]=0)}function y(S,b,A,T,D,F,U){U===!0?n.vertexAttribIPointer(S,b,A,D,F):n.vertexAttribPointer(S,b,A,T,D,F)}function _(S,b,A,T){v();const D=T.attributes,F=A.getAttributes(),U=b.defaultAttributeValues;for(const O in F){const z=F[O];if(z.location>=0){let k=D[O];if(k===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),k!==void 0){const G=k.normalized,q=k.itemSize,xt=t.get(k);if(xt===void 0)continue;const bt=xt.buffer,Q=xt.type,ht=xt.bytesPerElement,At=Q===n.INT||Q===n.UNSIGNED_INT||k.gpuType===Nc;if(k.isInterleavedBufferAttribute){const vt=k.data,K=vt.stride,it=k.offset;if(vt.isInstancedInterleavedBuffer){for(let dt=0;dt<z.locationSize;dt++)h(z.location+dt,vt.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let dt=0;dt<z.locationSize;dt++)d(z.location+dt);n.bindBuffer(n.ARRAY_BUFFER,bt);for(let dt=0;dt<z.locationSize;dt++)y(z.location+dt,q/z.locationSize,Q,G,K*ht,(it+q/z.locationSize*dt)*ht,At)}else{if(k.isInstancedBufferAttribute){for(let vt=0;vt<z.locationSize;vt++)h(z.location+vt,k.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let vt=0;vt<z.locationSize;vt++)d(z.location+vt);n.bindBuffer(n.ARRAY_BUFFER,bt);for(let vt=0;vt<z.locationSize;vt++)y(z.location+vt,q/z.locationSize,Q,G,q*ht,q/z.locationSize*vt*ht,At)}}else if(U!==void 0){const G=U[O];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(z.location,G);break;case 3:n.vertexAttrib3fv(z.location,G);break;case 4:n.vertexAttrib4fv(z.location,G);break;default:n.vertexAttrib1fv(z.location,G)}}}}x()}function R(){E();for(const S in i){const b=i[S];for(const A in b){const T=b[A];for(const D in T)u(T[D].object),delete T[D];delete b[A]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const b=i[S.id];for(const A in b){const T=b[A];for(const D in T)u(T[D].object),delete T[D];delete b[A]}delete i[S.id]}function C(S){for(const b in i){const A=i[b];if(A[S.id]===void 0)continue;const T=A[S.id];for(const D in T)u(T[D].object),delete T[D];delete A[S.id]}}function E(){M(),o=!0,s!==r&&(s=r,f(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:d,disableUnusedAttributes:x}}function t0(n,t,e){let i;function r(f){i=f}function s(f,u){n.drawArrays(i,f,u),e.update(u,i,1)}function o(f,u,p){p!==0&&(n.drawArraysInstanced(i,f,u,p),e.update(u,i,p))}function a(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,u,0,p);let m=0;for(let g=0;g<p;g++)m+=u[g];e.update(m,i,1)}function c(f,u,p,l){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)o(f[g],u[g],l[g]);else{m.multiDrawArraysInstancedWEBGL(i,f,0,u,0,l,0,p);let g=0;for(let v=0;v<p;v++)g+=u[v]*l[v];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function e0(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Wn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const E=C===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==xi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Jn&&!E)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp";const u=c(f);u!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);const p=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:p,reverseDepthBuffer:l,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:R,maxSamples:w}}function n0(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Di,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,l){const m=p.length!==0||l||i!==0||r;return r=l,i=p.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,l){e=u(p,l,0)},this.setState=function(p,l,m){const g=p.clippingPlanes,v=p.clipIntersection,d=p.clipShadows,h=n.get(p);if(!r||g===null||g.length===0||s&&!d)s?u(null):f();else{const x=s?0:i,y=x*4;let _=h.clippingState||null;c.value=_,_=u(g,l,y,m);for(let R=0;R!==y;++R)_[R]=e[R];h.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function f(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,l,m,g){const v=p!==null?p.length:0;let d=null;if(v!==0){if(d=c.value,g!==!0||d===null){const h=m+v*4,x=l.matrixWorldInverse;a.getNormalMatrix(x),(d===null||d.length<h)&&(d=new Float32Array(h));for(let y=0,_=m;y!==v;++y,_+=4)o.copy(p[y]).applyMatrix4(x,a),o.normal.toArray(d,_),d[_+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function i0(n){let t=new WeakMap;function e(o,a){return a===Lo?o.mapping=Br:a===qa&&(o.mapping=kr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Lo||a===qa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const f=new pd(c.height);return f.fromEquirectangularTexture(n,o),t.set(o,f),o.addEventListener("dispose",r),e(f.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Gc extends uu{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,o=s+f*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Lr=4,kl=[.125,.215,.35,.446,.526,.582],nr=20,va=new Gc,Vl=new Dt;let xa=null,_a=0,ya=0,Ma=!1;const tr=(1+Math.sqrt(5))/2,Tr=1/tr,Hl=[new H(-tr,Tr,0),new H(tr,Tr,0),new H(-Tr,0,tr),new H(Tr,0,tr),new H(0,tr,-Tr),new H(0,tr,Tr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class Gl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){xa=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xa,_a,ya),this._renderer.xr.enabled=Ma,t.scissorTest=!1,lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Br||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xa=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Hi,format:Wn,colorSpace:Wr,depthBuffer:!1},r=Wl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r0(s)),this._blurMaterial=s0(s,t,e)}return r}_compileMaterial(t){const e=new un(this._lodPlanes[0],t);this._renderer.compile(e,va)}_sceneToCubeUV(t,e,i,r){const a=new xn(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,l=u.toneMapping;u.getClearColor(Vl),u.toneMapping=zi,u.autoClear=!1;const m=new Fs({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new un(new yi,m);let v=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,v=!0):(m.color.copy(Vl),v=!0);for(let h=0;h<6;h++){const x=h%3;x===0?(a.up.set(0,c[h],0),a.lookAt(f[h],0,0)):x===1?(a.up.set(0,0,c[h]),a.lookAt(0,f[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,f[h]));const y=this._cubeSize;lo(r,x*y,h>2?y:0,y,y),u.setRenderTarget(r),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=l,u.autoClear=p,t.background=d}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Br||t.mapping===kr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new un(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;lo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,va)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Hl[(r-s-1)%Hl.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const c=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,p=new un(this._lodPlanes[r],f),l=f.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*nr-1),v=s/g,d=isFinite(s)?1+Math.floor(u*v):nr;d>nr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${nr}`);const h=[];let x=0;for(let C=0;C<nr;++C){const E=C/v,M=Math.exp(-E*E/2);h.push(M),C===0?x+=M:C<d&&(x+=2*M)}for(let C=0;C<h.length;C++)h[C]=h[C]/x;l.envMap.value=t.texture,l.samples.value=d,l.weights.value=h,l.latitudinal.value=o==="latitudinal",a&&(l.poleAxis.value=a);const{_lodMax:y}=this;l.dTheta.value=g,l.mipInt.value=y-i;const _=this._sizeLods[r],R=3*_*(r>y-Lr?r-y+Lr:0),w=4*(this._cubeSize-_);lo(e,R,w,3*_,2*_),c.setRenderTarget(e),c.render(p,va)}}function r0(n){const t=[],e=[],i=[];let r=n;const s=n-Lr+1+kl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>n-Lr?c=kl[o-n+Lr-1]:o===0&&(c=0),i.push(c);const f=1/(a-2),u=-f,p=1+f,l=[u,u,p,u,p,p,u,u,p,p,u,p],m=6,g=6,v=3,d=2,h=1,x=new Float32Array(v*g*m),y=new Float32Array(d*g*m),_=new Float32Array(h*g*m);for(let w=0;w<m;w++){const C=w%3*2/3-1,E=w>2?0:-1,M=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];x.set(M,v*g*w),y.set(l,d*g*w);const S=[w,w,w,w,w,w];_.set(S,h*g*w)}const R=new _e;R.setAttribute("position",new dn(x,v)),R.setAttribute("uv",new dn(y,d)),R.setAttribute("faceIndex",new dn(_,h)),t.push(R),r>Lr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Wl(n,t,e){const i=new ni(n,t,e);return i.texture.mapping=No,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function lo(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function s0(n,t,e){const i=new Float32Array(nr),r=new H(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Xl(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function ql(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Wc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function o0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,f=c===Lo||c===qa,u=c===Br||c===kr;if(f||u){let p=t.get(a);const l=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return e===null&&(e=new Gl(n)),p=f?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{const m=a.image;return f&&m&&m.height>0||u&&m&&r(m)?(e===null&&(e=new Gl(n)),p=f?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",s),p.texture):null}}}return a}function r(a){let c=0;const f=6;for(let u=0;u<f;u++)a[u]!==void 0&&c++;return c===f}function s(a){const c=a.target;c.removeEventListener("dispose",s);const f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function a0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&xs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function c0(n,t,e,i){const r={},s=new WeakMap;function o(p){const l=p.target;l.index!==null&&t.remove(l.index);for(const g in l.attributes)t.remove(l.attributes[g]);for(const g in l.morphAttributes){const v=l.morphAttributes[g];for(let d=0,h=v.length;d<h;d++)t.remove(v[d])}l.removeEventListener("dispose",o),delete r[l.id];const m=s.get(l);m&&(t.remove(m),s.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function a(p,l){return r[l.id]===!0||(l.addEventListener("dispose",o),r[l.id]=!0,e.memory.geometries++),l}function c(p){const l=p.attributes;for(const g in l)t.update(l[g],n.ARRAY_BUFFER);const m=p.morphAttributes;for(const g in m){const v=m[g];for(let d=0,h=v.length;d<h;d++)t.update(v[d],n.ARRAY_BUFFER)}}function f(p){const l=[],m=p.index,g=p.attributes.position;let v=0;if(m!==null){const x=m.array;v=m.version;for(let y=0,_=x.length;y<_;y+=3){const R=x[y+0],w=x[y+1],C=x[y+2];l.push(R,w,w,C,C,R)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const R=y+0,w=y+1,C=y+2;l.push(R,w,w,C,C,R)}}else return;const d=new(eu(l)?cu:au)(l,1);d.version=v;const h=s.get(p);h&&t.remove(h),s.set(p,d)}function u(p){const l=s.get(p);if(l){const m=p.index;m!==null&&l.version<m.version&&f(p)}else f(p);return s.get(p)}return{get:a,update:c,getWireframeAttribute:u}}function l0(n,t,e){let i;function r(l){i=l}let s,o;function a(l){s=l.type,o=l.bytesPerElement}function c(l,m){n.drawElements(i,m,s,l*o),e.update(m,i,1)}function f(l,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,l*o,g),e.update(m,i,g))}function u(l,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,l,0,g);let d=0;for(let h=0;h<g;h++)d+=m[h];e.update(d,i,1)}function p(l,m,g,v){if(g===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<l.length;h++)f(l[h]/o,m[h],v[h]);else{d.multiDrawElementsInstancedWEBGL(i,m,0,s,l,0,v,0,g);let h=0;for(let x=0;x<g;x++)h+=m[x]*v[x];e.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=f,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function f0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function u0(n,t,e){const i=new WeakMap,r=new Te;function s(o,a,c){const f=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0;let l=i.get(a);if(l===void 0||l.count!==p){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var m=S;l!==void 0&&l.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),d===!0&&(_=3);let R=a.attributes.position.count*_,w=1;R>t.maxTextureSize&&(w=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const C=new Float32Array(R*w*4*p),E=new iu(C,R,w,p);E.type=Jn,E.needsUpdate=!0;const M=_*4;for(let b=0;b<p;b++){const A=h[b],T=x[b],D=y[b],F=R*w*4*b;for(let U=0;U<A.count;U++){const O=U*M;g===!0&&(r.fromBufferAttribute(A,U),C[F+O+0]=r.x,C[F+O+1]=r.y,C[F+O+2]=r.z,C[F+O+3]=0),v===!0&&(r.fromBufferAttribute(T,U),C[F+O+4]=r.x,C[F+O+5]=r.y,C[F+O+6]=r.z,C[F+O+7]=0),d===!0&&(r.fromBufferAttribute(D,U),C[F+O+8]=r.x,C[F+O+9]=r.y,C[F+O+10]=r.z,C[F+O+11]=D.itemSize===4?r.w:1)}}l={count:p,texture:E,size:new Ct(R,w)},i.set(a,l),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let d=0;d<f.length;d++)g+=f[d];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",f)}c.getUniforms().setValue(n,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",l.size)}return{update:s}}function h0(n,t,e,i){let r=new WeakMap;function s(c){const f=i.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==f&&(t.update(p),r.set(p,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){const l=c.skeleton;r.get(l)!==f&&(l.update(),r.set(l,f))}return p}function o(){r=new WeakMap}function a(c){const f=c.target;f.removeEventListener("dispose",a),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:s,dispose:o}}class pu extends Qe{constructor(t,e,i,r,s,o,a,c,f,u=Ur){if(u!==Ur&&u!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ur&&(i=or),i===void 0&&u===Hr&&(i=Vr),super(null,r,s,o,a,c,u,i,f),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const mu=new Qe,Yl=new pu(1,1),gu=new iu,vu=new Qh,xu=new hu,jl=[],Zl=[],$l=new Float32Array(16),Jl=new Float32Array(9),Kl=new Float32Array(4);function Zr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=jl[r];if(s===void 0&&(s=new Float32Array(r),jl[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Oo(n,t){let e=Zl[t];e===void 0&&(e=new Int32Array(t),Zl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function d0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function p0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function m0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function g0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function v0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;Kl.set(i),n.uniformMatrix2fv(this.addr,!1,Kl),je(e,i)}}function x0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;Jl.set(i),n.uniformMatrix3fv(this.addr,!1,Jl),je(e,i)}}function _0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;$l.set(i),n.uniformMatrix4fv(this.addr,!1,$l),je(e,i)}}function y0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function M0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function S0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function b0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function w0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function E0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function T0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function A0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function C0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Yl.compareFunction=tu,s=Yl):s=mu,e.setTexture2D(t||s,r)}function R0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||vu,r)}function P0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||xu,r)}function L0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||gu,r)}function D0(n){switch(n){case 5126:return d0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return v0;case 35675:return x0;case 35676:return _0;case 5124:case 35670:return y0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return b0;case 5125:return w0;case 36294:return E0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return L0}}function I0(n,t){n.uniform1fv(this.addr,t)}function U0(n,t){const e=Zr(t,this.size,2);n.uniform2fv(this.addr,e)}function N0(n,t){const e=Zr(t,this.size,3);n.uniform3fv(this.addr,e)}function F0(n,t){const e=Zr(t,this.size,4);n.uniform4fv(this.addr,e)}function O0(n,t){const e=Zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function z0(n,t){const e=Zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function B0(n,t){const e=Zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k0(n,t){n.uniform1iv(this.addr,t)}function V0(n,t){n.uniform2iv(this.addr,t)}function H0(n,t){n.uniform3iv(this.addr,t)}function G0(n,t){n.uniform4iv(this.addr,t)}function W0(n,t){n.uniform1uiv(this.addr,t)}function X0(n,t){n.uniform2uiv(this.addr,t)}function q0(n,t){n.uniform3uiv(this.addr,t)}function Y0(n,t){n.uniform4uiv(this.addr,t)}function j0(n,t,e){const i=this.cache,r=t.length,s=Oo(e,r);Ye(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||mu,s[o])}function Z0(n,t,e){const i=this.cache,r=t.length,s=Oo(e,r);Ye(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||vu,s[o])}function $0(n,t,e){const i=this.cache,r=t.length,s=Oo(e,r);Ye(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||xu,s[o])}function J0(n,t,e){const i=this.cache,r=t.length,s=Oo(e,r);Ye(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||gu,s[o])}function K0(n){switch(n){case 5126:return I0;case 35664:return U0;case 35665:return N0;case 35666:return F0;case 35674:return O0;case 35675:return z0;case 35676:return B0;case 5124:case 35670:return k0;case 35667:case 35671:return V0;case 35668:case 35672:return H0;case 35669:case 35673:return G0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return J0}}class Q0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=D0(e.type)}}class t1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K0(e.type)}}class e1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const Sa=/(\w+)(\])?(\[|\.)?/g;function Ql(n,t){n.seq.push(t),n.map[t.id]=t}function n1(n,t,e){const i=n.name,r=i.length;for(Sa.lastIndex=0;;){const s=Sa.exec(i),o=Sa.lastIndex;let a=s[1];const c=s[2]==="]",f=s[3];if(c&&(a=a|0),f===void 0||f==="["&&o+2===r){Ql(e,f===void 0?new Q0(a,n,t):new t1(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new e1(a),Ql(e,p)),e=p}}}class To{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);n1(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function tf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const i1=37297;let r1=0;function s1(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const ef=new de;function o1(n){ye._getMatrix(ef,ye.workingColorSpace,n);const t=`mat3( ${ef.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case Fo:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+s1(n.getShaderSource(t),o)}else return r}function a1(n,t){const e=o1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c1(n,t){let e;switch(t){case Eh:e="Linear";break;case Th:e="Reinhard";break;case Ah:e="Cineon";break;case Ch:e="ACESFilmic";break;case Ph:e="AgX";break;case Lh:e="Neutral";break;case Rh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fo=new H;function l1(){ye.getLuminanceCoefficients(fo);const n=fo.x.toFixed(4),t=fo.y.toFixed(4),e=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function u1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function _s(n){return n!==""}function rf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(n){return n.replace(d1,m1)}const p1=new Map;function m1(n,t){let e=ge[t];if(e===void 0){const i=p1.get(t);if(i!==void 0)e=ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}const g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(n){return n.replace(g1,v1)}function v1(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function af(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function x1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function _1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Br:case kr:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===kr&&(t="ENVMAP_MODE_REFRACTION"),t}function M1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hf:t="ENVMAP_BLENDING_MULTIPLY";break;case bh:t="ENVMAP_BLENDING_MIX";break;case wh:t="ENVMAP_BLENDING_ADD";break}return t}function S1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function b1(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=x1(e),f=_1(e),u=y1(e),p=M1(e),l=S1(e),m=f1(e),g=u1(s),v=r.createProgram();let d,h,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),d.length>0&&(d+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),h.length>0&&(h+=`
`)):(d=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),h=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?ge.tonemapping_pars_fragment:"",e.toneMapping!==zi?c1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,a1("linearToOutputTexel",e.outputColorSpace),l1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),o=yc(o),o=rf(o,e),o=sf(o,e),a=yc(a),a=rf(a,e),a=sf(a,e),o=of(o),a=of(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,h=["#define varying in",e.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=x+d+o,_=x+h+a,R=tf(r,r.VERTEX_SHADER,y),w=tf(r,r.FRAGMENT_SHADER,_);r.attachShader(v,R),r.attachShader(v,w),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(b){if(n.debug.checkShaderErrors){const A=r.getProgramInfoLog(v).trim(),T=r.getShaderInfoLog(R).trim(),D=r.getShaderInfoLog(w).trim();let F=!0,U=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,R,w);else{const O=nf(r,R,"vertex"),z=nf(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+A+`
`+O+`
`+z)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(T===""||D==="")&&(U=!1);U&&(b.diagnostics={runnable:F,programLog:A,vertexShader:{log:T,prefix:d},fragmentShader:{log:D,prefix:h}})}r.deleteShader(R),r.deleteShader(w),E=new To(r,v),M=h1(r,v)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,i1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}let w1=0;class E1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new T1(t),e.set(t,i)),i}}class T1{constructor(t){this.id=w1++,this.code=t,this.usedTimes=0}}function A1(n,t,e,i,r,s,o){const a=new su,c=new E1,f=new Set,u=[],p=r.logarithmicDepthBuffer,l=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return f.add(M),M===0?"uv":`uv${M}`}function d(M,S,b,A,T){const D=A.fog,F=T.geometry,U=M.isMeshStandardMaterial?A.environment:null,O=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),z=O&&O.mapping===No?O.image.height:null,k=g[M.type];M.precision!==null&&(m=r.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const G=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,q=G!==void 0?G.length:0;let xt=0;F.morphAttributes.position!==void 0&&(xt=1),F.morphAttributes.normal!==void 0&&(xt=2),F.morphAttributes.color!==void 0&&(xt=3);let bt,Q,ht,At;if(k){const Se=jn[k];bt=Se.vertexShader,Q=Se.fragmentShader}else bt=M.vertexShader,Q=M.fragmentShader,c.update(M),ht=c.getVertexShaderID(M),At=c.getFragmentShaderID(M);const vt=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),it=T.isInstancedMesh===!0,dt=T.isBatchedMesh===!0,St=!!M.map,tt=!!M.matcap,nt=!!O,L=!!M.aoMap,ot=!!M.lightMap,W=!!M.bumpMap,rt=!!M.normalMap,et=!!M.displacementMap,pt=!!M.emissiveMap,gt=!!M.metalnessMap,N=!!M.roughnessMap,P=M.anisotropy>0,J=M.clearcoat>0,lt=M.dispersion>0,yt=M.iridescence>0,ut=M.sheen>0,Nt=M.transmission>0,Tt=P&&!!M.anisotropyMap,Ut=J&&!!M.clearcoatMap,ee=J&&!!M.clearcoatNormalMap,Et=J&&!!M.clearcoatRoughnessMap,Lt=yt&&!!M.iridescenceMap,kt=yt&&!!M.iridescenceThicknessMap,Qt=ut&&!!M.sheenColorMap,Xt=ut&&!!M.sheenRoughnessMap,ae=!!M.specularMap,oe=!!M.specularColorMap,be=!!M.specularIntensityMap,X=Nt&&!!M.transmissionMap,Ot=Nt&&!!M.thicknessMap,ft=!!M.gradientMap,Mt=!!M.alphaMap,Vt=M.alphaTest>0,zt=!!M.alphaHash,ue=!!M.extensions;let Ue=zi;M.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ue=n.toneMapping);const We={shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:bt,fragmentShader:Q,defines:M.defines,customVertexShaderID:ht,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:dt,batchingColor:dt&&T._colorsTexture!==null,instancing:it,instancingColor:it&&T.instanceColor!==null,instancingMorph:it&&T.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:vt===null?n.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Wr,alphaToCoverage:!!M.alphaToCoverage,map:St,matcap:tt,envMap:nt,envMapMode:nt&&O.mapping,envMapCubeUVHeight:z,aoMap:L,lightMap:ot,bumpMap:W,normalMap:rt,displacementMap:l&&et,emissiveMap:pt,normalMapObjectSpace:rt&&M.normalMapType===Nh,normalMapTangentSpace:rt&&M.normalMapType===Qf,metalnessMap:gt,roughnessMap:N,anisotropy:P,anisotropyMap:Tt,clearcoat:J,clearcoatMap:Ut,clearcoatNormalMap:ee,clearcoatRoughnessMap:Et,dispersion:lt,iridescence:yt,iridescenceMap:Lt,iridescenceThicknessMap:kt,sheen:ut,sheenColorMap:Qt,sheenRoughnessMap:Xt,specularMap:ae,specularColorMap:oe,specularIntensityMap:be,transmission:Nt,transmissionMap:X,thicknessMap:Ot,gradientMap:ft,opaque:M.transparent===!1&&M.blending===Ir&&M.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Vt,alphaHash:zt,combine:M.combine,mapUv:St&&v(M.map.channel),aoMapUv:L&&v(M.aoMap.channel),lightMapUv:ot&&v(M.lightMap.channel),bumpMapUv:W&&v(M.bumpMap.channel),normalMapUv:rt&&v(M.normalMap.channel),displacementMapUv:et&&v(M.displacementMap.channel),emissiveMapUv:pt&&v(M.emissiveMap.channel),metalnessMapUv:gt&&v(M.metalnessMap.channel),roughnessMapUv:N&&v(M.roughnessMap.channel),anisotropyMapUv:Tt&&v(M.anisotropyMap.channel),clearcoatMapUv:Ut&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&v(M.sheenRoughnessMap.channel),specularMapUv:ae&&v(M.specularMap.channel),specularColorMapUv:oe&&v(M.specularColorMap.channel),specularIntensityMapUv:be&&v(M.specularIntensityMap.channel),transmissionMapUv:X&&v(M.transmissionMap.channel),thicknessMapUv:Ot&&v(M.thicknessMap.channel),alphaMapUv:Mt&&v(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(rt||P),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!F.attributes.uv&&(St||Mt),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:K,skinning:T.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:xt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:St&&M.map.isVideoTexture===!0&&ye.getTransfer(M.map.colorSpace)===Re,decodeVideoTextureEmissive:pt&&M.emissiveMap.isVideoTexture===!0&&ye.getTransfer(M.emissiveMap.colorSpace)===Re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ce,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ue&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&M.extensions.multiDraw===!0||dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return We.vertexUv1s=f.has(1),We.vertexUv2s=f.has(2),We.vertexUv3s=f.has(3),f.clear(),We}function h(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const b in M.defines)S.push(b),S.push(M.defines[b]);return M.isRawShaderMaterial===!1&&(x(S,M),y(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function x(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const S=g[M.type];let b;if(S){const A=jn[S];b=fu.clone(A.uniforms)}else b=M.uniforms;return b}function R(M,S){let b;for(let A=0,T=u.length;A<T;A++){const D=u[A];if(D.cacheKey===S){b=D,++b.usedTimes;break}}return b===void 0&&(b=new b1(n,S,M,s),u.push(b)),b}function w(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function C(M){c.remove(M)}function E(){c.dispose()}return{getParameters:d,getProgramCacheKey:h,getUniforms:_,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:E}}function C1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function R1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function cf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lf(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(p,l,m,g,v,d){let h=n[t];return h===void 0?(h={id:p.id,object:p,geometry:l,material:m,groupOrder:g,renderOrder:p.renderOrder,z:v,group:d},n[t]=h):(h.id=p.id,h.object=p,h.geometry=l,h.material=m,h.groupOrder=g,h.renderOrder=p.renderOrder,h.z=v,h.group=d),t++,h}function a(p,l,m,g,v,d){const h=o(p,l,m,g,v,d);m.transmission>0?i.push(h):m.transparent===!0?r.push(h):e.push(h)}function c(p,l,m,g,v,d){const h=o(p,l,m,g,v,d);m.transmission>0?i.unshift(h):m.transparent===!0?r.unshift(h):e.unshift(h)}function f(p,l){e.length>1&&e.sort(p||R1),i.length>1&&i.sort(l||cf),r.length>1&&r.sort(l||cf)}function u(){for(let p=t,l=n.length;p<l;p++){const m=n[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:f}}function P1(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new lf,n.set(i,[o])):r>=s.length?(o=new lf,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function L1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Dt};break;case"SpotLight":e={position:new H,direction:new H,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function D1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let I1=0;function U1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function N1(n){const t=new L1,e=D1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new H);const r=new H,s=new Ae,o=new Ae;function a(f){let u=0,p=0,l=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,g=0,v=0,d=0,h=0,x=0,y=0,_=0,R=0,w=0,C=0;f.sort(U1);for(let M=0,S=f.length;M<S;M++){const b=f[M],A=b.color,T=b.intensity,D=b.distance,F=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=A.r*T,p+=A.g*T,l+=A.b*T;else if(b.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(b.sh.coefficients[U],T);C++}else if(b.isDirectionalLight){const U=t.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const O=b.shadow,z=e.get(b);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=b.shadow.matrix,x++}i.directional[m]=U,m++}else if(b.isSpotLight){const U=t.get(b);U.position.setFromMatrixPosition(b.matrixWorld),U.color.copy(A).multiplyScalar(T),U.distance=D,U.coneCos=Math.cos(b.angle),U.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),U.decay=b.decay,i.spot[v]=U;const O=b.shadow;if(b.map&&(i.spotLightMap[R]=b.map,R++,O.updateMatrices(b),b.castShadow&&w++),i.spotLightMatrix[v]=O.matrix,b.castShadow){const z=e.get(b);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=F,_++}v++}else if(b.isRectAreaLight){const U=t.get(b);U.color.copy(A).multiplyScalar(T),U.halfWidth.set(b.width*.5,0,0),U.halfHeight.set(0,b.height*.5,0),i.rectArea[d]=U,d++}else if(b.isPointLight){const U=t.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),U.distance=b.distance,U.decay=b.decay,b.castShadow){const O=b.shadow,z=e.get(b);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=b.shadow.matrix,y++}i.point[g]=U,g++}else if(b.isHemisphereLight){const U=t.get(b);U.skyColor.copy(b.color).multiplyScalar(T),U.groundColor.copy(b.groundColor).multiplyScalar(T),i.hemi[h]=U,h++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=l;const E=i.hash;(E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==d||E.hemiLength!==h||E.numDirectionalShadows!==x||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==R||E.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=d,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=d,E.hemiLength=h,E.numDirectionalShadows=x,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=R,E.numLightProbes=C,i.version=I1++)}function c(f,u){let p=0,l=0,m=0,g=0,v=0;const d=u.matrixWorldInverse;for(let h=0,x=f.length;h<x;h++){const y=f[h];if(y.isDirectionalLight){const _=i.directional[p];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(d),p++}else if(y.isSpotLight){const _=i.spot[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(d),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(d),m++}else if(y.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(d),o.identity(),s.copy(y.matrixWorld),s.premultiply(d),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const _=i.point[l];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(d),l++}else if(y.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(d),v++}}}return{setup:a,setupView:c,state:i}}function ff(n){const t=new N1(n),e=[],i=[];function r(u){f.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const f={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function F1(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new ff(n),t.set(r,[a])):s>=o.length?(a=new ff(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class O1 extends jr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class z1 extends jr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function V1(n,t,e){let i=new Hc;const r=new Ct,s=new Ct,o=new Te,a=new O1({depthPacking:Uh}),c=new z1,f={},u=e.maxTextureSize,p={[Vi]:hn,[hn]:Vi,[ce]:ce},l=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:B1,fragmentShader:k1}),m=l.clone();m.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new un(g,l),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kf;let h=this.type;this.render=function(w,C,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),A=n.state;A.setBlending(Oi),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const T=h!==hi&&this.type===hi,D=h===hi&&this.type!==hi;for(let F=0,U=w.length;F<U;F++){const O=w[F],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const k=z.getFrameExtents();if(r.multiply(k),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,z.mapSize.y=s.y)),z.map===null||T===!0||D===!0){const q=this.type!==hi?{minFilter:Tn,magFilter:Tn}:{};z.map!==null&&z.map.dispose(),z.map=new ni(r.x,r.y,q),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const G=z.getViewportCount();for(let q=0;q<G;q++){const xt=z.getViewport(q);o.set(s.x*xt.x,s.y*xt.y,s.x*xt.z,s.y*xt.w),A.viewport(o),z.updateMatrices(O,q),i=z.getFrustum(),_(C,E,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===hi&&x(z,E),z.needsUpdate=!1}h=this.type,d.needsUpdate=!1,n.setRenderTarget(M,S,b)};function x(w,C){const E=t.update(v);l.defines.VSM_SAMPLES!==w.blurSamples&&(l.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,l.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ni(r.x,r.y)),l.uniforms.shadow_pass.value=w.map.texture,l.uniforms.resolution.value=w.mapSize,l.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,E,l,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,E,m,v,null)}function y(w,C,E,M){let S=null;const b=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)S=b;else if(S=E.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const A=S.uuid,T=C.uuid;let D=f[A];D===void 0&&(D={},f[A]=D);let F=D[T];F===void 0&&(F=S.clone(),D[T]=F,C.addEventListener("dispose",R)),S=F}if(S.visible=C.visible,S.wireframe=C.wireframe,M===hi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:p[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const A=n.properties.get(S);A.light=E}return S}function _(w,C,E,M,S){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===hi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const T=t.update(w),D=w.material;if(Array.isArray(D)){const F=T.groups;for(let U=0,O=F.length;U<O;U++){const z=F[U],k=D[z.materialIndex];if(k&&k.visible){const G=y(w,k,M,S);w.onBeforeShadow(n,w,C,E,T,G,z),n.renderBufferDirect(E,null,T,G,w,z),w.onAfterShadow(n,w,C,E,T,G,z)}}}else if(D.visible){const F=y(w,D,M,S);w.onBeforeShadow(n,w,C,E,T,F,null),n.renderBufferDirect(E,null,T,F,w,null),w.onAfterShadow(n,w,C,E,T,F,null)}}const A=w.children;for(let T=0,D=A.length;T<D;T++)_(A[T],C,E,M,S)}function R(w){w.target.removeEventListener("dispose",R);for(const E in f){const M=f[E],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const H1={[Ba]:ka,[Va]:Wa,[Ha]:Xa,[zr]:Ga,[ka]:Ba,[Wa]:Va,[Xa]:Ha,[Ga]:zr};function G1(n,t){function e(){let X=!1;const Ot=new Te;let ft=null;const Mt=new Te(0,0,0,0);return{setMask:function(Vt){ft!==Vt&&!X&&(n.colorMask(Vt,Vt,Vt,Vt),ft=Vt)},setLocked:function(Vt){X=Vt},setClear:function(Vt,zt,ue,Ue,We){We===!0&&(Vt*=Ue,zt*=Ue,ue*=Ue),Ot.set(Vt,zt,ue,Ue),Mt.equals(Ot)===!1&&(n.clearColor(Vt,zt,ue,Ue),Mt.copy(Ot))},reset:function(){X=!1,ft=null,Mt.set(-1,0,0,0)}}}function i(){let X=!1,Ot=!1,ft=null,Mt=null,Vt=null;return{setReversed:function(zt){if(Ot!==zt){const ue=t.get("EXT_clip_control");Ot?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const Ue=Vt;Vt=null,this.setClear(Ue)}Ot=zt},getReversed:function(){return Ot},setTest:function(zt){zt?vt(n.DEPTH_TEST):K(n.DEPTH_TEST)},setMask:function(zt){ft!==zt&&!X&&(n.depthMask(zt),ft=zt)},setFunc:function(zt){if(Ot&&(zt=H1[zt]),Mt!==zt){switch(zt){case Ba:n.depthFunc(n.NEVER);break;case ka:n.depthFunc(n.ALWAYS);break;case Va:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Ga:n.depthFunc(n.GEQUAL);break;case Wa:n.depthFunc(n.GREATER);break;case Xa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=zt}},setLocked:function(zt){X=zt},setClear:function(zt){Vt!==zt&&(Ot&&(zt=1-zt),n.clearDepth(zt),Vt=zt)},reset:function(){X=!1,ft=null,Mt=null,Vt=null,Ot=!1}}}function r(){let X=!1,Ot=null,ft=null,Mt=null,Vt=null,zt=null,ue=null,Ue=null,We=null;return{setTest:function(Se){X||(Se?vt(n.STENCIL_TEST):K(n.STENCIL_TEST))},setMask:function(Se){Ot!==Se&&!X&&(n.stencilMask(Se),Ot=Se)},setFunc:function(Se,an,On){(ft!==Se||Mt!==an||Vt!==On)&&(n.stencilFunc(Se,an,On),ft=Se,Mt=an,Vt=On)},setOp:function(Se,an,On){(zt!==Se||ue!==an||Ue!==On)&&(n.stencilOp(Se,an,On),zt=Se,ue=an,Ue=On)},setLocked:function(Se){X=Se},setClear:function(Se){We!==Se&&(n.clearStencil(Se),We=Se)},reset:function(){X=!1,Ot=null,ft=null,Mt=null,Vt=null,zt=null,ue=null,Ue=null,We=null}}}const s=new e,o=new i,a=new r,c=new WeakMap,f=new WeakMap;let u={},p={},l=new WeakMap,m=[],g=null,v=!1,d=null,h=null,x=null,y=null,_=null,R=null,w=null,C=new Dt(0,0,0),E=0,M=!1,S=null,b=null,A=null,T=null,D=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,O=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=O>=2);let k=null,G={};const q=n.getParameter(n.SCISSOR_BOX),xt=n.getParameter(n.VIEWPORT),bt=new Te().fromArray(q),Q=new Te().fromArray(xt);function ht(X,Ot,ft,Mt){const Vt=new Uint8Array(4),zt=n.createTexture();n.bindTexture(X,zt),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<ft;ue++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Ot,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,Vt):n.texImage2D(Ot+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Vt);return zt}const At={};At[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(n.DEPTH_TEST),o.setFunc(zr),W(!1),rt(pl),vt(n.CULL_FACE),L(Oi);function vt(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function K(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function it(X,Ot){return p[X]!==Ot?(n.bindFramebuffer(X,Ot),p[X]=Ot,X===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Ot),X===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Ot),!0):!1}function dt(X,Ot){let ft=m,Mt=!1;if(X){ft=l.get(Ot),ft===void 0&&(ft=[],l.set(Ot,ft));const Vt=X.textures;if(ft.length!==Vt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let zt=0,ue=Vt.length;zt<ue;zt++)ft[zt]=n.COLOR_ATTACHMENT0+zt;ft.length=Vt.length,Mt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(ft)}function St(X){return g!==X?(n.useProgram(X),g=X,!0):!1}const tt={[er]:n.FUNC_ADD,[oh]:n.FUNC_SUBTRACT,[ah]:n.FUNC_REVERSE_SUBTRACT};tt[ch]=n.MIN,tt[lh]=n.MAX;const nt={[fh]:n.ZERO,[uh]:n.ONE,[hh]:n.SRC_COLOR,[Oa]:n.SRC_ALPHA,[xh]:n.SRC_ALPHA_SATURATE,[gh]:n.DST_COLOR,[ph]:n.DST_ALPHA,[dh]:n.ONE_MINUS_SRC_COLOR,[za]:n.ONE_MINUS_SRC_ALPHA,[vh]:n.ONE_MINUS_DST_COLOR,[mh]:n.ONE_MINUS_DST_ALPHA,[_h]:n.CONSTANT_COLOR,[yh]:n.ONE_MINUS_CONSTANT_COLOR,[Mh]:n.CONSTANT_ALPHA,[Sh]:n.ONE_MINUS_CONSTANT_ALPHA};function L(X,Ot,ft,Mt,Vt,zt,ue,Ue,We,Se){if(X===Oi){v===!0&&(K(n.BLEND),v=!1);return}if(v===!1&&(vt(n.BLEND),v=!0),X!==sh){if(X!==d||Se!==M){if((h!==er||_!==er)&&(n.blendEquation(n.FUNC_ADD),h=er,_=er),Se)switch(X){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFunc(n.ONE,n.ONE);break;case ml:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ml:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}x=null,y=null,R=null,w=null,C.set(0,0,0),E=0,d=X,M=Se}return}Vt=Vt||Ot,zt=zt||ft,ue=ue||Mt,(Ot!==h||Vt!==_)&&(n.blendEquationSeparate(tt[Ot],tt[Vt]),h=Ot,_=Vt),(ft!==x||Mt!==y||zt!==R||ue!==w)&&(n.blendFuncSeparate(nt[ft],nt[Mt],nt[zt],nt[ue]),x=ft,y=Mt,R=zt,w=ue),(Ue.equals(C)===!1||We!==E)&&(n.blendColor(Ue.r,Ue.g,Ue.b,We),C.copy(Ue),E=We),d=X,M=!1}function ot(X,Ot){X.side===ce?K(n.CULL_FACE):vt(n.CULL_FACE);let ft=X.side===hn;Ot&&(ft=!ft),W(ft),X.blending===Ir&&X.transparent===!1?L(Oi):L(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);const Mt=X.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),pt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):K(n.SAMPLE_ALPHA_TO_COVERAGE)}function W(X){S!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),S=X)}function rt(X){X!==ih?(vt(n.CULL_FACE),X!==b&&(X===pl?n.cullFace(n.BACK):X===rh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):K(n.CULL_FACE),b=X}function et(X){X!==A&&(U&&n.lineWidth(X),A=X)}function pt(X,Ot,ft){X?(vt(n.POLYGON_OFFSET_FILL),(T!==Ot||D!==ft)&&(n.polygonOffset(Ot,ft),T=Ot,D=ft)):K(n.POLYGON_OFFSET_FILL)}function gt(X){X?vt(n.SCISSOR_TEST):K(n.SCISSOR_TEST)}function N(X){X===void 0&&(X=n.TEXTURE0+F-1),k!==X&&(n.activeTexture(X),k=X)}function P(X,Ot,ft){ft===void 0&&(k===null?ft=n.TEXTURE0+F-1:ft=k);let Mt=G[ft];Mt===void 0&&(Mt={type:void 0,texture:void 0},G[ft]=Mt),(Mt.type!==X||Mt.texture!==Ot)&&(k!==ft&&(n.activeTexture(ft),k=ft),n.bindTexture(X,Ot||At[X]),Mt.type=X,Mt.texture=Ot)}function J(){const X=G[k];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{n.texSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{n.texSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Tt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(){try{n.texStorage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Lt(){try{n.texImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{n.texImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Qt(X){bt.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),bt.copy(X))}function Xt(X){Q.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),Q.copy(X))}function ae(X,Ot){let ft=f.get(Ot);ft===void 0&&(ft=new WeakMap,f.set(Ot,ft));let Mt=ft.get(X);Mt===void 0&&(Mt=n.getUniformBlockIndex(Ot,X.name),ft.set(X,Mt))}function oe(X,Ot){const Mt=f.get(Ot).get(X);c.get(Ot)!==Mt&&(n.uniformBlockBinding(Ot,Mt,X.__bindingPointIndex),c.set(Ot,Mt))}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},k=null,G={},p={},l=new WeakMap,m=[],g=null,v=!1,d=null,h=null,x=null,y=null,_=null,R=null,w=null,C=new Dt(0,0,0),E=0,M=!1,S=null,b=null,A=null,T=null,D=null,bt.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:vt,disable:K,bindFramebuffer:it,drawBuffers:dt,useProgram:St,setBlending:L,setMaterial:ot,setFlipSided:W,setCullFace:rt,setLineWidth:et,setPolygonOffset:pt,setScissorTest:gt,activeTexture:N,bindTexture:P,unbindTexture:J,compressedTexImage2D:lt,compressedTexImage3D:yt,texImage2D:Lt,texImage3D:kt,updateUBOMapping:ae,uniformBlockBinding:oe,texStorage2D:ee,texStorage3D:Et,texSubImage2D:ut,texSubImage3D:Nt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Ut,scissor:Qt,viewport:Xt,reset:be}}function uf(n,t,e,i){const r=W1(i);switch(e){case Yf:return n*t;case Zf:return n*t;case $f:return n*t*2;case zc:return n*t/r.components*r.byteLength;case Bc:return n*t/r.components*r.byteLength;case Jf:return n*t*2/r.components*r.byteLength;case kc:return n*t*2/r.components*r.byteLength;case jf:return n*t*3/r.components*r.byteLength;case Wn:return n*t*4/r.components*r.byteLength;case Vc:return n*t*4/r.components*r.byteLength;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bo:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ja:case $a:return Math.max(n,16)*Math.max(t,8)/4;case Ya:case Za:return Math.max(n,8)*Math.max(t,8)/2;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Eo:case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Kf:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W1(n){switch(n){case xi:case Wf:return{byteLength:1,components:1};case Ts:case Xf:case Hi:return{byteLength:2,components:1};case Fc:case Oc:return{byteLength:2,components:4};case or:case Nc:case Jn:return{byteLength:4,components:1};case qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function X1(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ct,u=new WeakMap;let p;const l=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,P){return m?new OffscreenCanvas(N,P):As("canvas")}function v(N,P,J){let lt=1;const yt=gt(N);if((yt.width>J||yt.height>J)&&(lt=J/Math.max(yt.width,yt.height)),lt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ut=Math.floor(lt*yt.width),Nt=Math.floor(lt*yt.height);p===void 0&&(p=g(ut,Nt));const Tt=P?g(ut,Nt):p;return Tt.width=ut,Tt.height=Nt,Tt.getContext("2d").drawImage(N,0,0,ut,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+ut+"x"+Nt+")."),Tt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),N;return N}function d(N){return N.generateMipmaps}function h(N){n.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,P,J,lt,yt=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ut=P;if(P===n.RED&&(J===n.FLOAT&&(ut=n.R32F),J===n.HALF_FLOAT&&(ut=n.R16F),J===n.UNSIGNED_BYTE&&(ut=n.R8)),P===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.R8UI),J===n.UNSIGNED_SHORT&&(ut=n.R16UI),J===n.UNSIGNED_INT&&(ut=n.R32UI),J===n.BYTE&&(ut=n.R8I),J===n.SHORT&&(ut=n.R16I),J===n.INT&&(ut=n.R32I)),P===n.RG&&(J===n.FLOAT&&(ut=n.RG32F),J===n.HALF_FLOAT&&(ut=n.RG16F),J===n.UNSIGNED_BYTE&&(ut=n.RG8)),P===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.RG8UI),J===n.UNSIGNED_SHORT&&(ut=n.RG16UI),J===n.UNSIGNED_INT&&(ut=n.RG32UI),J===n.BYTE&&(ut=n.RG8I),J===n.SHORT&&(ut=n.RG16I),J===n.INT&&(ut=n.RG32I)),P===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),J===n.UNSIGNED_INT&&(ut=n.RGB32UI),J===n.BYTE&&(ut=n.RGB8I),J===n.SHORT&&(ut=n.RGB16I),J===n.INT&&(ut=n.RGB32I)),P===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),J===n.UNSIGNED_INT&&(ut=n.RGBA32UI),J===n.BYTE&&(ut=n.RGBA8I),J===n.SHORT&&(ut=n.RGBA16I),J===n.INT&&(ut=n.RGBA32I)),P===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),P===n.RGBA){const Nt=yt?Fo:ye.getTransfer(lt);J===n.FLOAT&&(ut=n.RGBA32F),J===n.HALF_FLOAT&&(ut=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ut=Nt===Re?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function _(N,P){let J;return N?P===null||P===or||P===Vr?J=n.DEPTH24_STENCIL8:P===Jn?J=n.DEPTH32F_STENCIL8:P===Ts&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===or||P===Vr?J=n.DEPTH_COMPONENT24:P===Jn?J=n.DEPTH_COMPONENT32F:P===Ts&&(J=n.DEPTH_COMPONENT16),J}function R(N,P){return d(N)===!0||N.isFramebufferTexture&&N.minFilter!==Tn&&N.minFilter!==$n?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function w(N){const P=N.target;P.removeEventListener("dispose",w),E(P),P.isVideoTexture&&u.delete(P)}function C(N){const P=N.target;P.removeEventListener("dispose",C),S(P)}function E(N){const P=i.get(N);if(P.__webglInit===void 0)return;const J=N.source,lt=l.get(J);if(lt){const yt=lt[P.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&M(N),Object.keys(lt).length===0&&l.delete(J)}i.remove(N)}function M(N){const P=i.get(N);n.deleteTexture(P.__webglTexture);const J=N.source,lt=l.get(J);delete lt[P.__cacheKey],o.memory.textures--}function S(N){const P=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(P.__webglFramebuffer[lt]))for(let yt=0;yt<P.__webglFramebuffer[lt].length;yt++)n.deleteFramebuffer(P.__webglFramebuffer[lt][yt]);else n.deleteFramebuffer(P.__webglFramebuffer[lt]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[lt])}else{if(Array.isArray(P.__webglFramebuffer))for(let lt=0;lt<P.__webglFramebuffer.length;lt++)n.deleteFramebuffer(P.__webglFramebuffer[lt]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let lt=0;lt<P.__webglColorRenderbuffer.length;lt++)P.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[lt]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const J=N.textures;for(let lt=0,yt=J.length;lt<yt;lt++){const ut=i.get(J[lt]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),o.memory.textures--),i.remove(J[lt])}i.remove(N)}let b=0;function A(){b=0}function T(){const N=b;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),b+=1,N}function D(N){const P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function F(N,P){const J=i.get(N);if(N.isVideoTexture&&et(N),N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){const lt=N.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(J,N,P);return}}e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+P)}function U(N,P){const J=i.get(N);if(N.version>0&&J.__version!==N.version){Q(J,N,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+P)}function O(N,P){const J=i.get(N);if(N.version>0&&J.__version!==N.version){Q(J,N,P);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+P)}function z(N,P){const J=i.get(N);if(N.version>0&&J.__version!==N.version){ht(J,N,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+P)}const k={[sr]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[Do]:n.MIRRORED_REPEAT},G={[Tn]:n.NEAREST,[Dh]:n.NEAREST_MIPMAP_NEAREST,[Ws]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[jo]:n.LINEAR_MIPMAP_NEAREST,[rr]:n.LINEAR_MIPMAP_LINEAR},q={[Fh]:n.NEVER,[Hh]:n.ALWAYS,[Oh]:n.LESS,[tu]:n.LEQUAL,[zh]:n.EQUAL,[Vh]:n.GEQUAL,[Bh]:n.GREATER,[kh]:n.NOTEQUAL};function xt(N,P){if(P.type===Jn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===$n||P.magFilter===jo||P.magFilter===Ws||P.magFilter===rr||P.minFilter===$n||P.minFilter===jo||P.minFilter===Ws||P.minFilter===rr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,k[P.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,k[P.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,k[P.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,G[P.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,G[P.minFilter]),P.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,q[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Tn||P.minFilter!==Ws&&P.minFilter!==rr||P.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function bt(N,P){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",w));const lt=P.source;let yt=l.get(lt);yt===void 0&&(yt={},l.set(lt,yt));const ut=D(P);if(ut!==N.__cacheKey){yt[ut]===void 0&&(yt[ut]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),yt[ut].usedTimes++;const Nt=yt[N.__cacheKey];Nt!==void 0&&(yt[N.__cacheKey].usedTimes--,Nt.usedTimes===0&&M(P)),N.__cacheKey=ut,N.__webglTexture=yt[ut].texture}return J}function Q(N,P,J){let lt=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(lt=n.TEXTURE_3D);const yt=bt(N,P),ut=P.source;e.bindTexture(lt,N.__webglTexture,n.TEXTURE0+J);const Nt=i.get(ut);if(ut.version!==Nt.__version||yt===!0){e.activeTexture(n.TEXTURE0+J);const Tt=ye.getPrimaries(ye.workingColorSpace),Ut=P.colorSpace===Ii?null:ye.getPrimaries(P.colorSpace),ee=P.colorSpace===Ii||Tt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Et=v(P.image,!1,r.maxTextureSize);Et=pt(P,Et);const Lt=s.convert(P.format,P.colorSpace),kt=s.convert(P.type);let Qt=y(P.internalFormat,Lt,kt,P.colorSpace,P.isVideoTexture);xt(lt,P);let Xt;const ae=P.mipmaps,oe=P.isVideoTexture!==!0,be=Nt.__version===void 0||yt===!0,X=ut.dataReady,Ot=R(P,Et);if(P.isDepthTexture)Qt=_(P.format===Hr,P.type),be&&(oe?e.texStorage2D(n.TEXTURE_2D,1,Qt,Et.width,Et.height):e.texImage2D(n.TEXTURE_2D,0,Qt,Et.width,Et.height,0,Lt,kt,null));else if(P.isDataTexture)if(ae.length>0){oe&&be&&e.texStorage2D(n.TEXTURE_2D,Ot,Qt,ae[0].width,ae[0].height);for(let ft=0,Mt=ae.length;ft<Mt;ft++)Xt=ae[ft],oe?X&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Xt.width,Xt.height,Lt,kt,Xt.data):e.texImage2D(n.TEXTURE_2D,ft,Qt,Xt.width,Xt.height,0,Lt,kt,Xt.data);P.generateMipmaps=!1}else oe?(be&&e.texStorage2D(n.TEXTURE_2D,Ot,Qt,Et.width,Et.height),X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et.width,Et.height,Lt,kt,Et.data)):e.texImage2D(n.TEXTURE_2D,0,Qt,Et.width,Et.height,0,Lt,kt,Et.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){oe&&be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Qt,ae[0].width,ae[0].height,Et.depth);for(let ft=0,Mt=ae.length;ft<Mt;ft++)if(Xt=ae[ft],P.format!==Wn)if(Lt!==null)if(oe){if(X)if(P.layerUpdates.size>0){const Vt=uf(Xt.width,Xt.height,P.format,P.type);for(const zt of P.layerUpdates){const ue=Xt.data.subarray(zt*Vt/Xt.data.BYTES_PER_ELEMENT,(zt+1)*Vt/Xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,zt,Xt.width,Xt.height,1,Lt,ue)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Xt.width,Xt.height,Et.depth,Lt,Xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Qt,Xt.width,Xt.height,Et.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?X&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Xt.width,Xt.height,Et.depth,Lt,kt,Xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Qt,Xt.width,Xt.height,Et.depth,0,Lt,kt,Xt.data)}else{oe&&be&&e.texStorage2D(n.TEXTURE_2D,Ot,Qt,ae[0].width,ae[0].height);for(let ft=0,Mt=ae.length;ft<Mt;ft++)Xt=ae[ft],P.format!==Wn?Lt!==null?oe?X&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Xt.width,Xt.height,Lt,Xt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Qt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?X&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Xt.width,Xt.height,Lt,kt,Xt.data):e.texImage2D(n.TEXTURE_2D,ft,Qt,Xt.width,Xt.height,0,Lt,kt,Xt.data)}else if(P.isDataArrayTexture)if(oe){if(be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Qt,Et.width,Et.height,Et.depth),X)if(P.layerUpdates.size>0){const ft=uf(Et.width,Et.height,P.format,P.type);for(const Mt of P.layerUpdates){const Vt=Et.data.subarray(Mt*ft/Et.data.BYTES_PER_ELEMENT,(Mt+1)*ft/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Mt,Et.width,Et.height,1,Lt,kt,Vt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Lt,kt,Et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Qt,Et.width,Et.height,Et.depth,0,Lt,kt,Et.data);else if(P.isData3DTexture)oe?(be&&e.texStorage3D(n.TEXTURE_3D,Ot,Qt,Et.width,Et.height,Et.depth),X&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Lt,kt,Et.data)):e.texImage3D(n.TEXTURE_3D,0,Qt,Et.width,Et.height,Et.depth,0,Lt,kt,Et.data);else if(P.isFramebufferTexture){if(be)if(oe)e.texStorage2D(n.TEXTURE_2D,Ot,Qt,Et.width,Et.height);else{let ft=Et.width,Mt=Et.height;for(let Vt=0;Vt<Ot;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,Qt,ft,Mt,0,Lt,kt,null),ft>>=1,Mt>>=1}}else if(ae.length>0){if(oe&&be){const ft=gt(ae[0]);e.texStorage2D(n.TEXTURE_2D,Ot,Qt,ft.width,ft.height)}for(let ft=0,Mt=ae.length;ft<Mt;ft++)Xt=ae[ft],oe?X&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Lt,kt,Xt):e.texImage2D(n.TEXTURE_2D,ft,Qt,Lt,kt,Xt);P.generateMipmaps=!1}else if(oe){if(be){const ft=gt(Et);e.texStorage2D(n.TEXTURE_2D,Ot,Qt,ft.width,ft.height)}X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,kt,Et)}else e.texImage2D(n.TEXTURE_2D,0,Qt,Lt,kt,Et);d(P)&&h(lt),Nt.__version=ut.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function ht(N,P,J){if(P.image.length!==6)return;const lt=bt(N,P),yt=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+J);const ut=i.get(yt);if(yt.version!==ut.__version||lt===!0){e.activeTexture(n.TEXTURE0+J);const Nt=ye.getPrimaries(ye.workingColorSpace),Tt=P.colorSpace===Ii?null:ye.getPrimaries(P.colorSpace),Ut=P.colorSpace===Ii||Nt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const ee=P.isCompressedTexture||P.image[0].isCompressedTexture,Et=P.image[0]&&P.image[0].isDataTexture,Lt=[];for(let Mt=0;Mt<6;Mt++)!ee&&!Et?Lt[Mt]=v(P.image[Mt],!0,r.maxCubemapSize):Lt[Mt]=Et?P.image[Mt].image:P.image[Mt],Lt[Mt]=pt(P,Lt[Mt]);const kt=Lt[0],Qt=s.convert(P.format,P.colorSpace),Xt=s.convert(P.type),ae=y(P.internalFormat,Qt,Xt,P.colorSpace),oe=P.isVideoTexture!==!0,be=ut.__version===void 0||lt===!0,X=yt.dataReady;let Ot=R(P,kt);xt(n.TEXTURE_CUBE_MAP,P);let ft;if(ee){oe&&be&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,ae,kt.width,kt.height);for(let Mt=0;Mt<6;Mt++){ft=Lt[Mt].mipmaps;for(let Vt=0;Vt<ft.length;Vt++){const zt=ft[Vt];P.format!==Wn?Qt!==null?oe?X&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt,0,0,zt.width,zt.height,Qt,zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt,ae,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt,0,0,zt.width,zt.height,Qt,Xt,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt,ae,zt.width,zt.height,0,Qt,Xt,zt.data)}}}else{if(ft=P.mipmaps,oe&&be){ft.length>0&&Ot++;const Mt=gt(Lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,ae,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Et){oe?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Lt[Mt].width,Lt[Mt].height,Qt,Xt,Lt[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ae,Lt[Mt].width,Lt[Mt].height,0,Qt,Xt,Lt[Mt].data);for(let Vt=0;Vt<ft.length;Vt++){const ue=ft[Vt].image[Mt].image;oe?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt+1,0,0,ue.width,ue.height,Qt,Xt,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt+1,ae,ue.width,ue.height,0,Qt,Xt,ue.data)}}else{oe?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Qt,Xt,Lt[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ae,Qt,Xt,Lt[Mt]);for(let Vt=0;Vt<ft.length;Vt++){const zt=ft[Vt];oe?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt+1,0,0,Qt,Xt,zt.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt+1,ae,Qt,Xt,zt.image[Mt])}}}d(P)&&h(n.TEXTURE_CUBE_MAP),ut.__version=yt.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function At(N,P,J,lt,yt,ut){const Nt=s.convert(J.format,J.colorSpace),Tt=s.convert(J.type),Ut=y(J.internalFormat,Nt,Tt,J.colorSpace),ee=i.get(P),Et=i.get(J);if(Et.__renderTarget=P,!ee.__hasExternalTextures){const Lt=Math.max(1,P.width>>ut),kt=Math.max(1,P.height>>ut);yt===n.TEXTURE_3D||yt===n.TEXTURE_2D_ARRAY?e.texImage3D(yt,ut,Ut,Lt,kt,P.depth,0,Nt,Tt,null):e.texImage2D(yt,ut,Ut,Lt,kt,0,Nt,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),rt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,yt,Et.__webglTexture,0,W(P)):(yt===n.TEXTURE_2D||yt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,yt,Et.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(N,P,J){if(n.bindRenderbuffer(n.RENDERBUFFER,N),P.depthBuffer){const lt=P.depthTexture,yt=lt&&lt.isDepthTexture?lt.type:null,ut=_(P.stencilBuffer,yt),Nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=W(P);rt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,ut,P.width,P.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,ut,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ut,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,N)}else{const lt=P.textures;for(let yt=0;yt<lt.length;yt++){const ut=lt[yt],Nt=s.convert(ut.format,ut.colorSpace),Tt=s.convert(ut.type),Ut=y(ut.internalFormat,Nt,Tt,ut.colorSpace),ee=W(P);J&&rt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,Ut,P.width,P.height):rt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,Ut,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=i.get(P.depthTexture);lt.__renderTarget=P,(!lt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),F(P.depthTexture,0);const yt=lt.__webglTexture,ut=W(P);if(P.depthTexture.format===Ur)rt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,yt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,yt,0);else if(P.depthTexture.format===Hr)rt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,yt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function it(N){const P=i.get(N),J=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){const lt=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),lt){const yt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,lt.removeEventListener("dispose",yt)};lt.addEventListener("dispose",yt),P.__depthDisposeCallback=yt}P.__boundDepthTexture=lt}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");K(P.__webglFramebuffer,N)}else if(J){P.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[lt]),P.__webglDepthbuffer[lt]===void 0)P.__webglDepthbuffer[lt]=n.createRenderbuffer(),vt(P.__webglDepthbuffer[lt],N,!1);else{const yt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=P.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),vt(P.__webglDepthbuffer,N,!1);else{const lt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,yt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(N,P,J){const lt=i.get(N);P!==void 0&&At(lt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&it(N)}function St(N){const P=N.texture,J=i.get(N),lt=i.get(P);N.addEventListener("dispose",C);const yt=N.textures,ut=N.isWebGLCubeRenderTarget===!0,Nt=yt.length>1;if(Nt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=P.version,o.memory.textures++),ut){J.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[Tt]=[];for(let Ut=0;Ut<P.mipmaps.length;Ut++)J.__webglFramebuffer[Tt][Ut]=n.createFramebuffer()}else J.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let Tt=0;Tt<P.mipmaps.length;Tt++)J.__webglFramebuffer[Tt]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let Tt=0,Ut=yt.length;Tt<Ut;Tt++){const ee=i.get(yt[Tt]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&rt(N)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Tt=0;Tt<yt.length;Tt++){const Ut=yt[Tt];J.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[Tt]);const ee=s.convert(Ut.format,Ut.colorSpace),Et=s.convert(Ut.type),Lt=y(Ut.internalFormat,ee,Et,Ut.colorSpace,N.isXRRenderTarget===!0),kt=W(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Lt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,J.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),vt(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),xt(n.TEXTURE_CUBE_MAP,P);for(let Tt=0;Tt<6;Tt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ut=0;Ut<P.mipmaps.length;Ut++)At(J.__webglFramebuffer[Tt][Ut],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ut);else At(J.__webglFramebuffer[Tt],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);d(P)&&h(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let Tt=0,Ut=yt.length;Tt<Ut;Tt++){const ee=yt[Tt],Et=i.get(ee);e.bindTexture(n.TEXTURE_2D,Et.__webglTexture),xt(n.TEXTURE_2D,ee),At(J.__webglFramebuffer,N,ee,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,0),d(ee)&&h(n.TEXTURE_2D)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Tt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,lt.__webglTexture),xt(Tt,P),P.mipmaps&&P.mipmaps.length>0)for(let Ut=0;Ut<P.mipmaps.length;Ut++)At(J.__webglFramebuffer[Ut],N,P,n.COLOR_ATTACHMENT0,Tt,Ut);else At(J.__webglFramebuffer,N,P,n.COLOR_ATTACHMENT0,Tt,0);d(P)&&h(Tt),e.unbindTexture()}N.depthBuffer&&it(N)}function tt(N){const P=N.textures;for(let J=0,lt=P.length;J<lt;J++){const yt=P[J];if(d(yt)){const ut=x(N),Nt=i.get(yt).__webglTexture;e.bindTexture(ut,Nt),h(ut),e.unbindTexture()}}}const nt=[],L=[];function ot(N){if(N.samples>0){if(rt(N)===!1){const P=N.textures,J=N.width,lt=N.height;let yt=n.COLOR_BUFFER_BIT;const ut=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(N),Tt=P.length>1;if(Tt)for(let Ut=0;Ut<P.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ut=0;Ut<P.length;Ut++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(yt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(yt|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);const ee=i.get(P[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,J,lt,0,0,J,lt,yt,n.NEAREST),c===!0&&(nt.length=0,L.length=0,nt.push(n.COLOR_ATTACHMENT0+Ut),N.depthBuffer&&N.resolveDepthBuffer===!1&&(nt.push(ut),L.push(ut),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let Ut=0;Ut<P.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);const ee=i.get(P[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const P=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function W(N){return Math.min(r.maxSamples,N.samples)}function rt(N){const P=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function et(N){const P=o.render.frame;u.get(N)!==P&&(u.set(N,P),N.update())}function pt(N,P){const J=N.colorSpace,lt=N.format,yt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Wr&&J!==Ii&&(ye.getTransfer(J)===Re?(lt!==Wn||yt!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function gt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=T,this.resetTextureUnits=A,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=dt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=At,this.useMultisampledRTT=rt}function q1(n,t){function e(i,r=Ii){let s;const o=ye.getTransfer(r);if(i===xi)return n.UNSIGNED_BYTE;if(i===Fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wf)return n.BYTE;if(i===Xf)return n.SHORT;if(i===Ts)return n.UNSIGNED_SHORT;if(i===Nc)return n.INT;if(i===or)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Hi)return n.HALF_FLOAT;if(i===Yf)return n.ALPHA;if(i===jf)return n.RGB;if(i===Wn)return n.RGBA;if(i===Zf)return n.LUMINANCE;if(i===$f)return n.LUMINANCE_ALPHA;if(i===Ur)return n.DEPTH_COMPONENT;if(i===Hr)return n.DEPTH_STENCIL;if(i===zc)return n.RED;if(i===Bc)return n.RED_INTEGER;if(i===Jf)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===Vc)return n.RGBA_INTEGER;if(i===Mo||i===So||i===bo||i===wo)if(o===Re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ya||i===ja||i===Za||i===$a)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ja||i===Ka||i===Qa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ja||i===Ka)return o===Re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Qa)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tc||i===ec||i===nc||i===ic||i===rc||i===sc||i===oc||i===ac||i===cc||i===lc||i===fc||i===uc||i===hc||i===dc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===tc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ec)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dc)return o===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eo||i===pc||i===mc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Eo)return o===Re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kf||i===gc||i===vc||i===xc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Eo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===gc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Y1 extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Kn extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j1={type:"move"};class ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){o=!0;for(const v of t.hand.values()){const d=e.getJointPose(v,i),h=this._getHandJoint(f,v);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}const u=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],l=u.position.distanceTo(p.position),m=.02,g=.005;f.inputState.pinching&&l>m+g?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&l<=m-g&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Kn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class J1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new Qe,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new He({vertexShader:Z1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new un(new Ve(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K1 extends Xr{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,f=null,u=null,p=null,l=null,m=null,g=null;const v=new J1,d=e.getContextAttributes();let h=null,x=null;const y=[],_=[],R=new Ct;let w=null;const C=new xn;C.viewport=new Te;const E=new xn;E.viewport=new Te;const M=[C,E],S=new Y1;let b=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ht=y[Q];return ht===void 0&&(ht=new ba,y[Q]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Q){let ht=y[Q];return ht===void 0&&(ht=new ba,y[Q]=ht),ht.getGripSpace()},this.getHand=function(Q){let ht=y[Q];return ht===void 0&&(ht=new ba,y[Q]=ht),ht.getHandSpace()};function T(Q){const ht=_.indexOf(Q.inputSource);if(ht===-1)return;const At=y[ht];At!==void 0&&(At.update(Q.inputSource,Q.frame,f||o),At.dispatchEvent({type:Q.type,data:Q.inputSource}))}function D(){r.removeEventListener("select",T),r.removeEventListener("selectstart",T),r.removeEventListener("selectend",T),r.removeEventListener("squeeze",T),r.removeEventListener("squeezestart",T),r.removeEventListener("squeezeend",T),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",F);for(let Q=0;Q<y.length;Q++){const ht=_[Q];ht!==null&&(_[Q]=null,y[Q].disconnect(ht))}b=null,A=null,v.reset(),t.setRenderTarget(h),m=null,l=null,p=null,r=null,x=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(Q){f=Q},this.getBaseLayer=function(){return l!==null?l:m},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(h=t.getRenderTarget(),r.addEventListener("select",T),r.addEventListener("selectstart",T),r.addEventListener("selectend",T),r.addEventListener("squeeze",T),r.addEventListener("squeezestart",T),r.addEventListener("squeezeend",T),r.addEventListener("end",D),r.addEventListener("inputsourceschange",F),d.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),r.renderState.layers===void 0){const ht={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,ht),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new ni(m.framebufferWidth,m.framebufferHeight,{format:Wn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let ht=null,At=null,vt=null;d.depth&&(vt=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=d.stencil?Hr:Ur,At=d.stencil?Vr:or);const K={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};p=new XRWebGLBinding(r,e),l=p.createProjectionLayer(K),r.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),x=new ni(l.textureWidth,l.textureHeight,{format:Wn,type:xi,depthTexture:new pu(l.textureWidth,l.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await r.requestReferenceSpace(a),bt.setContext(r),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(Q){for(let ht=0;ht<Q.removed.length;ht++){const At=Q.removed[ht],vt=_.indexOf(At);vt>=0&&(_[vt]=null,y[vt].disconnect(At))}for(let ht=0;ht<Q.added.length;ht++){const At=Q.added[ht];let vt=_.indexOf(At);if(vt===-1){for(let it=0;it<y.length;it++)if(it>=_.length){_.push(At),vt=it;break}else if(_[it]===null){_[it]=At,vt=it;break}if(vt===-1)break}const K=y[vt];K&&K.connect(At)}}const U=new H,O=new H;function z(Q,ht,At){U.setFromMatrixPosition(ht.matrixWorld),O.setFromMatrixPosition(At.matrixWorld);const vt=U.distanceTo(O),K=ht.projectionMatrix.elements,it=At.projectionMatrix.elements,dt=K[14]/(K[10]-1),St=K[14]/(K[10]+1),tt=(K[9]+1)/K[5],nt=(K[9]-1)/K[5],L=(K[8]-1)/K[0],ot=(it[8]+1)/it[0],W=dt*L,rt=dt*ot,et=vt/(-L+ot),pt=et*-L;if(ht.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(pt),Q.translateZ(et),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),K[10]===-1)Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const gt=dt+et,N=St+et,P=W-pt,J=rt+(vt-pt),lt=tt*St/N*gt,yt=nt*St/N*gt;Q.projectionMatrix.makePerspective(P,J,lt,yt,gt,N),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function k(Q,ht){ht===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ht.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ht=Q.near,At=Q.far;v.texture!==null&&(v.depthNear>0&&(ht=v.depthNear),v.depthFar>0&&(At=v.depthFar)),S.near=E.near=C.near=ht,S.far=E.far=C.far=At,(b!==S.near||A!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),b=S.near,A=S.far),C.layers.mask=Q.layers.mask|2,E.layers.mask=Q.layers.mask|4,S.layers.mask=C.layers.mask|E.layers.mask;const vt=Q.parent,K=S.cameras;k(S,vt);for(let it=0;it<K.length;it++)k(K[it],vt);K.length===2?z(S,C,E):S.projectionMatrix.copy(C.projectionMatrix),G(Q,S,vt)};function G(Q,ht,At){At===null?Q.matrix.copy(ht.matrixWorld):(Q.matrix.copy(At.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ht.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=_c*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(l===null&&m===null))return c},this.setFoveation=function(Q){c=Q,l!==null&&(l.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let q=null;function xt(Q,ht){if(u=ht.getViewerPose(f||o),g=ht,u!==null){const At=u.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let vt=!1;At.length!==S.cameras.length&&(S.cameras.length=0,vt=!0);for(let it=0;it<At.length;it++){const dt=At[it];let St=null;if(m!==null)St=m.getViewport(dt);else{const nt=p.getViewSubImage(l,dt);St=nt.viewport,it===0&&(t.setRenderTargetTextures(x,nt.colorTexture,l.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(x))}let tt=M[it];tt===void 0&&(tt=new xn,tt.layers.enable(it),tt.viewport=new Te,M[it]=tt),tt.matrix.fromArray(dt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(dt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(St.x,St.y,St.width,St.height),it===0&&(S.matrix.copy(tt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),vt===!0&&S.cameras.push(tt)}const K=r.enabledFeatures;if(K&&K.includes("depth-sensing")){const it=p.getDepthInformation(At[0]);it&&it.isValid&&it.texture&&v.init(t,it,r.renderState)}}for(let At=0;At<y.length;At++){const vt=_[At],K=y[At];vt!==null&&K!==void 0&&K.update(vt,ht,f||o)}q&&q(Q,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),g=null}const bt=new du;bt.setAnimationLoop(xt),this.setAnimationLoop=function(Q){q=Q},this.dispose=function(){}}}const Ji=new ii,Q1=new Ae;function tg(n,t){function e(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function i(d,h){h.color.getRGB(d.fogColor.value,lu(n)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function r(d,h,x,y,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(d,h):h.isMeshToonMaterial?(s(d,h),p(d,h)):h.isMeshPhongMaterial?(s(d,h),u(d,h)):h.isMeshStandardMaterial?(s(d,h),l(d,h),h.isMeshPhysicalMaterial&&m(d,h,_)):h.isMeshMatcapMaterial?(s(d,h),g(d,h)):h.isMeshDepthMaterial?s(d,h):h.isMeshDistanceMaterial?(s(d,h),v(d,h)):h.isMeshNormalMaterial?s(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&a(d,h)):h.isPointsMaterial?c(d,h,x,y):h.isSpriteMaterial?f(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,e(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===hn&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,e(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===hn&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,e(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,e(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);const x=t.get(h),y=x.envMap,_=x.envMapRotation;y&&(d.envMap.value=y,Ji.copy(_),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),d.envMapRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(Ji)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform))}function a(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function c(d,h,x,y){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*x,d.scale.value=y*.5,h.map&&(d.map.value=h.map,e(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function f(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function p(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function l(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function m(d,h,x){d.ior.value=h.ior,h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===hn&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,h){h.matcap&&(d.matcap.value=h.matcap)}function v(d,h){const x=t.get(h).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function eg(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const _=y.program;i.uniformBlockBinding(x,_)}function f(x,y){let _=r[x.id];_===void 0&&(g(x),_=u(x),r[x.id]=_,x.addEventListener("dispose",d));const R=y.program;i.updateUBOMapping(x,R);const w=t.render.frame;s[x.id]!==w&&(l(x),s[x.id]=w)}function u(x){const y=p();x.__bindingPointIndex=y;const _=n.createBuffer(),R=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function p(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(x){const y=r[x.id],_=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,C=_.length;w<C;w++){const E=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,S=E.length;M<S;M++){const b=E[M];if(m(b,w,M,R)===!0){const A=b.__offset,T=Array.isArray(b.value)?b.value:[b.value];let D=0;for(let F=0;F<T.length;F++){const U=T[F],O=v(U);typeof U=="number"||typeof U=="boolean"?(b.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,A+D,b.__data)):U.isMatrix3?(b.__data[0]=U.elements[0],b.__data[1]=U.elements[1],b.__data[2]=U.elements[2],b.__data[3]=0,b.__data[4]=U.elements[3],b.__data[5]=U.elements[4],b.__data[6]=U.elements[5],b.__data[7]=0,b.__data[8]=U.elements[6],b.__data[9]=U.elements[7],b.__data[10]=U.elements[8],b.__data[11]=0):(U.toArray(b.__data,D),D+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,y,_,R){const w=x.value,C=y+"_"+_;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{const E=R[C];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return R[C]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(x){const y=x.uniforms;let _=0;const R=16;for(let C=0,E=y.length;C<E;C++){const M=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,b=M.length;S<b;S++){const A=M[S],T=Array.isArray(A.value)?A.value:[A.value];for(let D=0,F=T.length;D<F;D++){const U=T[D],O=v(U),z=_%R,k=z%O.boundary,G=z+k;_+=k,G!==0&&R-G<O.storage&&(_+=R-G),A.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=_,_+=O.storage}}}const w=_%R;return w>0&&(_+=R-w),x.__size=_,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function d(x){const y=x.target;y.removeEventListener("dispose",d);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function h(){for(const x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:f,dispose:h}}class ng{constructor(t={}){const{canvas:e=Xh(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),v=new Int32Array(4);let d=null,h=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=zi,this.toneMappingExposure=1;const _=this;let R=!1,w=0,C=0,E=null,M=-1,S=null;const b=new Te,A=new Te;let T=null;const D=new Dt(0);let F=0,U=e.width,O=e.height,z=1,k=null,G=null;const q=new Te(0,0,U,O),xt=new Te(0,0,U,O);let bt=!1;const Q=new Hc;let ht=!1,At=!1;const vt=new Ae,K=new Ae,it=new H,dt=new Te,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function nt(){return E===null?z:1}let L=i;function ot(I,Z){return e.getContext(I,Z)}try{const I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uc}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),L===null){const Z="webgl2";if(L=ot(Z,I),L===null)throw ot(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let W,rt,et,pt,gt,N,P,J,lt,yt,ut,Nt,Tt,Ut,ee,Et,Lt,kt,Qt,Xt,ae,oe,be,X;function Ot(){W=new a0(L),W.init(),oe=new q1(L,W),rt=new e0(L,W,t,oe),et=new G1(L,W),rt.reverseDepthBuffer&&l&&et.buffers.depth.setReversed(!0),pt=new f0(L),gt=new C1,N=new X1(L,W,et,gt,rt,oe,pt),P=new i0(_),J=new o0(_),lt=new vd(L),be=new Qm(L,lt),yt=new c0(L,lt,pt,be),ut=new h0(L,yt,lt,pt),Qt=new u0(L,rt,N),Et=new n0(gt),Nt=new A1(_,P,J,W,rt,be,Et),Tt=new tg(_,gt),Ut=new P1,ee=new F1(W),kt=new Km(_,P,J,et,ut,m,c),Lt=new V1(_,ut,rt),X=new eg(L,pt,rt,et),Xt=new t0(L,W,pt),ae=new l0(L,W,pt),pt.programs=Nt.programs,_.capabilities=rt,_.extensions=W,_.properties=gt,_.renderLists=Ut,_.shadowMap=Lt,_.state=et,_.info=pt}Ot();const ft=new K1(_,L);this.xr=ft,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const I=W.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=W.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(I){I!==void 0&&(z=I,this.setSize(U,O,!1))},this.getSize=function(I){return I.set(U,O)},this.setSize=function(I,Z,at=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,O=Z,e.width=Math.floor(I*z),e.height=Math.floor(Z*z),at===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(U*z,O*z).floor()},this.setDrawingBufferSize=function(I,Z,at){U=I,O=Z,z=at,e.width=Math.floor(I*at),e.height=Math.floor(Z*at),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(b)},this.getViewport=function(I){return I.copy(q)},this.setViewport=function(I,Z,at,ct){I.isVector4?q.set(I.x,I.y,I.z,I.w):q.set(I,Z,at,ct),et.viewport(b.copy(q).multiplyScalar(z).round())},this.getScissor=function(I){return I.copy(xt)},this.setScissor=function(I,Z,at,ct){I.isVector4?xt.set(I.x,I.y,I.z,I.w):xt.set(I,Z,at,ct),et.scissor(A.copy(xt).multiplyScalar(z).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(I){et.setScissorTest(bt=I)},this.setOpaqueSort=function(I){k=I},this.setTransparentSort=function(I){G=I},this.getClearColor=function(I){return I.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(I=!0,Z=!0,at=!0){let ct=0;if(I){let $=!1;if(E!==null){const Rt=E.texture.format;$=Rt===Vc||Rt===kc||Rt===Bc}if($){const Rt=E.texture.type,Ht=Rt===xi||Rt===or||Rt===Ts||Rt===Vr||Rt===Fc||Rt===Oc,$t=kt.getClearColor(),Jt=kt.getClearAlpha(),le=$t.r,he=$t.g,Kt=$t.b;Ht?(g[0]=le,g[1]=he,g[2]=Kt,g[3]=Jt,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=le,v[1]=he,v[2]=Kt,v[3]=Jt,L.clearBufferiv(L.COLOR,0,v))}else ct|=L.COLOR_BUFFER_BIT}Z&&(ct|=L.DEPTH_BUFFER_BIT),at&&(ct|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Ut.dispose(),ee.dispose(),gt.dispose(),P.dispose(),J.dispose(),ut.dispose(),be.dispose(),X.dispose(),Nt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",en),ft.removeEventListener("sessionend",Rn),pn.stop()};function Mt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const I=pt.autoReset,Z=Lt.enabled,at=Lt.autoUpdate,ct=Lt.needsUpdate,$=Lt.type;Ot(),pt.autoReset=I,Lt.enabled=Z,Lt.autoUpdate=at,Lt.needsUpdate=ct,Lt.type=$}function zt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ue(I){const Z=I.target;Z.removeEventListener("dispose",ue),Ue(Z)}function Ue(I){We(I),gt.remove(I)}function We(I){const Z=gt.get(I).programs;Z!==void 0&&(Z.forEach(function(at){Nt.releaseProgram(at)}),I.isShaderMaterial&&Nt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,at,ct,$,Rt){Z===null&&(Z=St);const Ht=$.isMesh&&$.matrixWorld.determinant()<0,$t=Hu(I,Z,at,ct,$);et.setMaterial(ct,Ht);let Jt=at.index,le=1;if(ct.wireframe===!0){if(Jt=yt.getWireframeAttribute(at),Jt===void 0)return;le=2}const he=at.drawRange,Kt=at.attributes.position;let Me=he.start*le,Le=(he.start+he.count)*le;Rt!==null&&(Me=Math.max(Me,Rt.start*le),Le=Math.min(Le,(Rt.start+Rt.count)*le)),Jt!==null?(Me=Math.max(Me,0),Le=Math.min(Le,Jt.count)):Kt!=null&&(Me=Math.max(Me,0),Le=Math.min(Le,Kt.count));const De=Le-Me;if(De<0||De===1/0)return;be.setup($,ct,$t,at,Jt);let mn,we=Xt;if(Jt!==null&&(mn=lt.get(Jt),we=ae,we.setIndex(mn)),$.isMesh)ct.wireframe===!0?(et.setLineWidth(ct.wireframeLinewidth*nt()),we.setMode(L.LINES)):we.setMode(L.TRIANGLES);else if($.isLine){let te=ct.linewidth;te===void 0&&(te=1),et.setLineWidth(te*nt()),$.isLineSegments?we.setMode(L.LINES):$.isLineLoop?we.setMode(L.LINE_LOOP):we.setMode(L.LINE_STRIP)}else $.isPoints?we.setMode(L.POINTS):$.isSprite&&we.setMode(L.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)we.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))we.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const te=$._multiDrawStarts,oi=$._multiDrawCounts,Ee=$._multiDrawCount,zn=Jt?lt.get(Jt).bytesPerElement:1,ur=gt.get(ct).currentProgram.getUniforms();for(let yn=0;yn<Ee;yn++)ur.setValue(L,"_gl_DrawID",yn),we.render(te[yn]/zn,oi[yn])}else if($.isInstancedMesh)we.renderInstances(Me,De,$.count);else if(at.isInstancedBufferGeometry){const te=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,oi=Math.min(at.instanceCount,te);we.renderInstances(Me,De,oi)}else we.render(Me,De)};function Se(I,Z,at){I.transparent===!0&&I.side===ce&&I.forceSinglePass===!1?(I.side=hn,I.needsUpdate=!0,Gs(I,Z,at),I.side=Vi,I.needsUpdate=!0,Gs(I,Z,at),I.side=ce):Gs(I,Z,at)}this.compile=function(I,Z,at=null){at===null&&(at=I),h=ee.get(at),h.init(Z),y.push(h),at.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(h.pushLight($),$.castShadow&&h.pushShadow($))}),I!==at&&I.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(h.pushLight($),$.castShadow&&h.pushShadow($))}),h.setupLights();const ct=new Set;return I.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Rt=$.material;if(Rt)if(Array.isArray(Rt))for(let Ht=0;Ht<Rt.length;Ht++){const $t=Rt[Ht];Se($t,at,$),ct.add($t)}else Se(Rt,at,$),ct.add(Rt)}),y.pop(),h=null,ct},this.compileAsync=function(I,Z,at=null){const ct=this.compile(I,Z,at);return new Promise($=>{function Rt(){if(ct.forEach(function(Ht){gt.get(Ht).currentProgram.isReady()&&ct.delete(Ht)}),ct.size===0){$(I);return}setTimeout(Rt,10)}W.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let an=null;function On(I){an&&an(I)}function en(){pn.stop()}function Rn(){pn.start()}const pn=new du;pn.setAnimationLoop(On),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(I){an=I,ft.setAnimationLoop(I),I===null?pn.stop():pn.start()},ft.addEventListener("sessionstart",en),ft.addEventListener("sessionend",Rn),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(Z),Z=ft.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,Z,E),h=ee.get(I,y.length),h.init(Z),y.push(h),K.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Q.setFromProjectionMatrix(K),At=this.localClippingEnabled,ht=Et.init(this.clippingPlanes,At),d=Ut.get(I,x.length),d.init(),x.push(d),ft.enabled===!0&&ft.isPresenting===!0){const Rt=_.xr.getDepthSensingMesh();Rt!==null&&si(Rt,Z,-1/0,_.sortObjects)}si(I,Z,0,_.sortObjects),d.finish(),_.sortObjects===!0&&d.sort(k,G),tt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,tt&&kt.addToRenderList(d,I),this.info.render.frame++,ht===!0&&Et.beginShadows();const at=h.state.shadowsArray;Lt.render(at,I,Z),ht===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=d.opaque,$=d.transmissive;if(h.setupLights(),Z.isArrayCamera){const Rt=Z.cameras;if($.length>0)for(let Ht=0,$t=Rt.length;Ht<$t;Ht++){const Jt=Rt[Ht];Hs(ct,$,I,Jt)}tt&&kt.render(I);for(let Ht=0,$t=Rt.length;Ht<$t;Ht++){const Jt=Rt[Ht];Wi(d,I,Jt,Jt.viewport)}}else $.length>0&&Hs(ct,$,I,Z),tt&&kt.render(I),Wi(d,I,Z);E!==null&&(N.updateMultisampleRenderTarget(E),N.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(_,I,Z),be.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(h=y[y.length-1],ht===!0&&Et.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?d=x[x.length-1]:d=null};function si(I,Z,at,ct){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)at=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)h.pushLight(I),I.castShadow&&h.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Q.intersectsSprite(I)){ct&&dt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);const Ht=ut.update(I),$t=I.material;$t.visible&&d.push(I,Ht,$t,at,dt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Q.intersectsObject(I))){const Ht=ut.update(I),$t=I.material;if(ct&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),dt.copy(I.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),dt.copy(Ht.boundingSphere.center)),dt.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray($t)){const Jt=Ht.groups;for(let le=0,he=Jt.length;le<he;le++){const Kt=Jt[le],Me=$t[Kt.materialIndex];Me&&Me.visible&&d.push(I,Ht,Me,at,dt.z,Kt)}}else $t.visible&&d.push(I,Ht,$t,at,dt.z,null)}}const Rt=I.children;for(let Ht=0,$t=Rt.length;Ht<$t;Ht++)si(Rt[Ht],Z,at,ct)}function Wi(I,Z,at,ct){const $=I.opaque,Rt=I.transmissive,Ht=I.transparent;h.setupLightsView(at),ht===!0&&Et.setGlobalState(_.clippingPlanes,at),ct&&et.viewport(b.copy(ct)),$.length>0&&Si($,Z,at),Rt.length>0&&Si(Rt,Z,at),Ht.length>0&&Si(Ht,Z,at),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Hs(I,Z,at,ct){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ct.id]===void 0&&(h.state.transmissionRenderTarget[ct.id]=new ni(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?Hi:xi,minFilter:rr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const Rt=h.state.transmissionRenderTarget[ct.id],Ht=ct.viewport||b;Rt.setSize(Ht.z,Ht.w);const $t=_.getRenderTarget();_.setRenderTarget(Rt),_.getClearColor(D),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),tt&&kt.render(at);const Jt=_.toneMapping;_.toneMapping=zi;const le=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),h.setupLightsView(ct),ht===!0&&Et.setGlobalState(_.clippingPlanes,ct),Si(I,at,ct),N.updateMultisampleRenderTarget(Rt),N.updateRenderTargetMipmap(Rt),W.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Kt=0,Me=Z.length;Kt<Me;Kt++){const Le=Z[Kt],De=Le.object,mn=Le.geometry,we=Le.material,te=Le.group;if(we.side===ce&&De.layers.test(ct.layers)){const oi=we.side;we.side=hn,we.needsUpdate=!0,Xi(De,at,ct,mn,we,te),we.side=oi,we.needsUpdate=!0,he=!0}}he===!0&&(N.updateMultisampleRenderTarget(Rt),N.updateRenderTargetMipmap(Rt))}_.setRenderTarget($t),_.setClearColor(D,F),le!==void 0&&(ct.viewport=le),_.toneMapping=Jt}function Si(I,Z,at){const ct=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,Rt=I.length;$<Rt;$++){const Ht=I[$],$t=Ht.object,Jt=Ht.geometry,le=ct===null?Ht.material:ct,he=Ht.group;$t.layers.test(at.layers)&&Xi($t,Z,at,Jt,le,he)}}function Xi(I,Z,at,ct,$,Rt){I.onBeforeRender(_,Z,at,ct,$,Rt),I.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(_,Z,at,ct,I,Rt),$.transparent===!0&&$.side===ce&&$.forceSinglePass===!1?($.side=hn,$.needsUpdate=!0,_.renderBufferDirect(at,Z,ct,$,I,Rt),$.side=Vi,$.needsUpdate=!0,_.renderBufferDirect(at,Z,ct,$,I,Rt),$.side=ce):_.renderBufferDirect(at,Z,ct,$,I,Rt),I.onAfterRender(_,Z,at,ct,$,Rt)}function Gs(I,Z,at){Z.isScene!==!0&&(Z=St);const ct=gt.get(I),$=h.state.lights,Rt=h.state.shadowsArray,Ht=$.state.version,$t=Nt.getParameters(I,$.state,Rt,Z,at),Jt=Nt.getProgramCacheKey($t);let le=ct.programs;ct.environment=I.isMeshStandardMaterial?Z.environment:null,ct.fog=Z.fog,ct.envMap=(I.isMeshStandardMaterial?J:P).get(I.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,le===void 0&&(I.addEventListener("dispose",ue),le=new Map,ct.programs=le);let he=le.get(Jt);if(he!==void 0){if(ct.currentProgram===he&&ct.lightsStateVersion===Ht)return ll(I,$t),he}else $t.uniforms=Nt.getUniforms(I),I.onBeforeCompile($t,_),he=Nt.acquireProgram($t,Jt),le.set(Jt,he),ct.uniforms=$t.uniforms;const Kt=ct.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Kt.clippingPlanes=Et.uniform),ll(I,$t),ct.needsLights=Wu(I),ct.lightsStateVersion=Ht,ct.needsLights&&(Kt.ambientLightColor.value=$.state.ambient,Kt.lightProbe.value=$.state.probe,Kt.directionalLights.value=$.state.directional,Kt.directionalLightShadows.value=$.state.directionalShadow,Kt.spotLights.value=$.state.spot,Kt.spotLightShadows.value=$.state.spotShadow,Kt.rectAreaLights.value=$.state.rectArea,Kt.ltc_1.value=$.state.rectAreaLTC1,Kt.ltc_2.value=$.state.rectAreaLTC2,Kt.pointLights.value=$.state.point,Kt.pointLightShadows.value=$.state.pointShadow,Kt.hemisphereLights.value=$.state.hemi,Kt.directionalShadowMap.value=$.state.directionalShadowMap,Kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Kt.spotShadowMap.value=$.state.spotShadowMap,Kt.spotLightMatrix.value=$.state.spotLightMatrix,Kt.spotLightMap.value=$.state.spotLightMap,Kt.pointShadowMap.value=$.state.pointShadowMap,Kt.pointShadowMatrix.value=$.state.pointShadowMatrix),ct.currentProgram=he,ct.uniformsList=null,he}function cl(I){if(I.uniformsList===null){const Z=I.currentProgram.getUniforms();I.uniformsList=To.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function ll(I,Z){const at=gt.get(I);at.outputColorSpace=Z.outputColorSpace,at.batching=Z.batching,at.batchingColor=Z.batchingColor,at.instancing=Z.instancing,at.instancingColor=Z.instancingColor,at.instancingMorph=Z.instancingMorph,at.skinning=Z.skinning,at.morphTargets=Z.morphTargets,at.morphNormals=Z.morphNormals,at.morphColors=Z.morphColors,at.morphTargetsCount=Z.morphTargetsCount,at.numClippingPlanes=Z.numClippingPlanes,at.numIntersection=Z.numClipIntersection,at.vertexAlphas=Z.vertexAlphas,at.vertexTangents=Z.vertexTangents,at.toneMapping=Z.toneMapping}function Hu(I,Z,at,ct,$){Z.isScene!==!0&&(Z=St),N.resetTextureUnits();const Rt=Z.fog,Ht=ct.isMeshStandardMaterial?Z.environment:null,$t=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Wr,Jt=(ct.isMeshStandardMaterial?J:P).get(ct.envMap||Ht),le=ct.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,he=!!at.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Kt=!!at.morphAttributes.position,Me=!!at.morphAttributes.normal,Le=!!at.morphAttributes.color;let De=zi;ct.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(De=_.toneMapping);const mn=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,we=mn!==void 0?mn.length:0,te=gt.get(ct),oi=h.state.lights;if(ht===!0&&(At===!0||I!==S)){const Pn=I===S&&ct.id===M;Et.setState(ct,I,Pn)}let Ee=!1;ct.version===te.__version?(te.needsLights&&te.lightsStateVersion!==oi.state.version||te.outputColorSpace!==$t||$.isBatchedMesh&&te.batching===!1||!$.isBatchedMesh&&te.batching===!0||$.isBatchedMesh&&te.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&te.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&te.instancing===!1||!$.isInstancedMesh&&te.instancing===!0||$.isSkinnedMesh&&te.skinning===!1||!$.isSkinnedMesh&&te.skinning===!0||$.isInstancedMesh&&te.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&te.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&te.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&te.instancingMorph===!1&&$.morphTexture!==null||te.envMap!==Jt||ct.fog===!0&&te.fog!==Rt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Et.numPlanes||te.numIntersection!==Et.numIntersection)||te.vertexAlphas!==le||te.vertexTangents!==he||te.morphTargets!==Kt||te.morphNormals!==Me||te.morphColors!==Le||te.toneMapping!==De||te.morphTargetsCount!==we)&&(Ee=!0):(Ee=!0,te.__version=ct.version);let zn=te.currentProgram;Ee===!0&&(zn=Gs(ct,Z,$));let ur=!1,yn=!1,$r=!1;const Ie=zn.getUniforms(),Xn=te.uniforms;if(et.useProgram(zn.program)&&(ur=!0,yn=!0,$r=!0),ct.id!==M&&(M=ct.id,yn=!0),ur||S!==I){et.buffers.depth.getReversed()?(vt.copy(I.projectionMatrix),Yh(vt),jh(vt),Ie.setValue(L,"projectionMatrix",vt)):Ie.setValue(L,"projectionMatrix",I.projectionMatrix),Ie.setValue(L,"viewMatrix",I.matrixWorldInverse);const bi=Ie.map.cameraPosition;bi!==void 0&&bi.setValue(L,it.setFromMatrixPosition(I.matrixWorld)),rt.logarithmicDepthBuffer&&Ie.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ie.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,yn=!0,$r=!0)}if($.isSkinnedMesh){Ie.setOptional(L,$,"bindMatrix"),Ie.setOptional(L,$,"bindMatrixInverse");const Pn=$.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Ie.setValue(L,"boneTexture",Pn.boneTexture,N))}$.isBatchedMesh&&(Ie.setOptional(L,$,"batchingTexture"),Ie.setValue(L,"batchingTexture",$._matricesTexture,N),Ie.setOptional(L,$,"batchingIdTexture"),Ie.setValue(L,"batchingIdTexture",$._indirectTexture,N),Ie.setOptional(L,$,"batchingColorTexture"),$._colorsTexture!==null&&Ie.setValue(L,"batchingColorTexture",$._colorsTexture,N));const Jr=at.morphAttributes;if((Jr.position!==void 0||Jr.normal!==void 0||Jr.color!==void 0)&&Qt.update($,at,zn),(yn||te.receiveShadow!==$.receiveShadow)&&(te.receiveShadow=$.receiveShadow,Ie.setValue(L,"receiveShadow",$.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Xn.envMap.value=Jt,Xn.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&Z.environment!==null&&(Xn.envMapIntensity.value=Z.environmentIntensity),yn&&(Ie.setValue(L,"toneMappingExposure",_.toneMappingExposure),te.needsLights&&Gu(Xn,$r),Rt&&ct.fog===!0&&Tt.refreshFogUniforms(Xn,Rt),Tt.refreshMaterialUniforms(Xn,ct,z,O,h.state.transmissionRenderTarget[I.id]),To.upload(L,cl(te),Xn,N)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(To.upload(L,cl(te),Xn,N),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ie.setValue(L,"center",$.center),Ie.setValue(L,"modelViewMatrix",$.modelViewMatrix),Ie.setValue(L,"normalMatrix",$.normalMatrix),Ie.setValue(L,"modelMatrix",$.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const Pn=ct.uniformsGroups;for(let bi=0,wi=Pn.length;bi<wi;bi++){const fl=Pn[bi];X.update(fl,zn),X.bind(fl,zn)}}return zn}function Gu(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function Wu(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,Z,at){gt.get(I.texture).__webglTexture=Z,gt.get(I.depthTexture).__webglTexture=at;const ct=gt.get(I);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=at===void 0,ct.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Z){const at=gt.get(I);at.__webglFramebuffer=Z,at.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,at=0){E=I,w=Z,C=at;let ct=!0,$=null,Rt=!1,Ht=!1;if(I){const Jt=gt.get(I);if(Jt.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(L.FRAMEBUFFER,null),ct=!1;else if(Jt.__webglFramebuffer===void 0)N.setupRenderTarget(I);else if(Jt.__hasExternalTextures)N.rebindTextures(I,gt.get(I.texture).__webglTexture,gt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Kt=I.depthTexture;if(Jt.__boundDepthTexture!==Kt){if(Kt!==null&&gt.has(Kt)&&(I.width!==Kt.image.width||I.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(I)}}const le=I.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Ht=!0);const he=gt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(he[Z])?$=he[Z][at]:$=he[Z],Rt=!0):I.samples>0&&N.useMultisampledRTT(I)===!1?$=gt.get(I).__webglMultisampledFramebuffer:Array.isArray(he)?$=he[at]:$=he,b.copy(I.viewport),A.copy(I.scissor),T=I.scissorTest}else b.copy(q).multiplyScalar(z).floor(),A.copy(xt).multiplyScalar(z).floor(),T=bt;if(et.bindFramebuffer(L.FRAMEBUFFER,$)&&ct&&et.drawBuffers(I,$),et.viewport(b),et.scissor(A),et.setScissorTest(T),Rt){const Jt=gt.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Jt.__webglTexture,at)}else if(Ht){const Jt=gt.get(I.texture),le=Z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jt.__webglTexture,at||0,le)}M=-1},this.readRenderTargetPixels=function(I,Z,at,ct,$,Rt,Ht){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=gt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ht!==void 0&&($t=$t[Ht]),$t){et.bindFramebuffer(L.FRAMEBUFFER,$t);try{const Jt=I.texture,le=Jt.format,he=Jt.type;if(!rt.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-ct&&at>=0&&at<=I.height-$&&L.readPixels(Z,at,ct,$,oe.convert(le),oe.convert(he),Rt)}finally{const Jt=E!==null?gt.get(E).__webglFramebuffer:null;et.bindFramebuffer(L.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(I,Z,at,ct,$,Rt,Ht){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=gt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ht!==void 0&&($t=$t[Ht]),$t){const Jt=I.texture,le=Jt.format,he=Jt.type;if(!rt.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=I.width-ct&&at>=0&&at<=I.height-$){et.bindFramebuffer(L.FRAMEBUFFER,$t);const Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,Rt.byteLength,L.STREAM_READ),L.readPixels(Z,at,ct,$,oe.convert(le),oe.convert(he),0);const Me=E!==null?gt.get(E).__webglFramebuffer:null;et.bindFramebuffer(L.FRAMEBUFFER,Me);const Le=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await qh(L,Le,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Rt),L.deleteBuffer(Kt),L.deleteSync(Le),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Z=null,at=0){I.isTexture!==!0&&(xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,I=arguments[1]);const ct=Math.pow(2,-at),$=Math.floor(I.image.width*ct),Rt=Math.floor(I.image.height*ct),Ht=Z!==null?Z.x:0,$t=Z!==null?Z.y:0;N.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,at,0,0,Ht,$t,$,Rt),et.unbindTexture()},this.copyTextureToTexture=function(I,Z,at=null,ct=null,$=0){I.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,I=arguments[1],Z=arguments[2],$=arguments[3]||0,at=null);let Rt,Ht,$t,Jt,le,he,Kt,Me,Le;const De=I.isCompressedTexture?I.mipmaps[$]:I.image;at!==null?(Rt=at.max.x-at.min.x,Ht=at.max.y-at.min.y,$t=at.isBox3?at.max.z-at.min.z:1,Jt=at.min.x,le=at.min.y,he=at.isBox3?at.min.z:0):(Rt=De.width,Ht=De.height,$t=De.depth||1,Jt=0,le=0,he=0),ct!==null?(Kt=ct.x,Me=ct.y,Le=ct.z):(Kt=0,Me=0,Le=0);const mn=oe.convert(Z.format),we=oe.convert(Z.type);let te;Z.isData3DTexture?(N.setTexture3D(Z,0),te=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(N.setTexture2DArray(Z,0),te=L.TEXTURE_2D_ARRAY):(N.setTexture2D(Z,0),te=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);const oi=L.getParameter(L.UNPACK_ROW_LENGTH),Ee=L.getParameter(L.UNPACK_IMAGE_HEIGHT),zn=L.getParameter(L.UNPACK_SKIP_PIXELS),ur=L.getParameter(L.UNPACK_SKIP_ROWS),yn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,De.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,De.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Jt),L.pixelStorei(L.UNPACK_SKIP_ROWS,le),L.pixelStorei(L.UNPACK_SKIP_IMAGES,he);const $r=I.isDataArrayTexture||I.isData3DTexture,Ie=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const Xn=gt.get(I),Jr=gt.get(Z),Pn=gt.get(Xn.__renderTarget),bi=gt.get(Jr.__renderTarget);et.bindFramebuffer(L.READ_FRAMEBUFFER,Pn.__webglFramebuffer),et.bindFramebuffer(L.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let wi=0;wi<$t;wi++)$r&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.get(I).__webglTexture,$,he+wi),I.isDepthTexture?(Ie&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.get(Z).__webglTexture,$,Le+wi),L.blitFramebuffer(Jt,le,Rt,Ht,Kt,Me,Rt,Ht,L.DEPTH_BUFFER_BIT,L.NEAREST)):Ie?L.copyTexSubImage3D(te,$,Kt,Me,Le+wi,Jt,le,Rt,Ht):L.copyTexSubImage2D(te,$,Kt,Me,Le+wi,Jt,le,Rt,Ht);et.bindFramebuffer(L.READ_FRAMEBUFFER,null),et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ie?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(te,$,Kt,Me,Le,Rt,Ht,$t,mn,we,De.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(te,$,Kt,Me,Le,Rt,Ht,$t,mn,De.data):L.texSubImage3D(te,$,Kt,Me,Le,Rt,Ht,$t,mn,we,De):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,$,Kt,Me,Rt,Ht,mn,we,De.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,$,Kt,Me,De.width,De.height,mn,De.data):L.texSubImage2D(L.TEXTURE_2D,$,Kt,Me,Rt,Ht,mn,we,De);L.pixelStorei(L.UNPACK_ROW_LENGTH,oi),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee),L.pixelStorei(L.UNPACK_SKIP_PIXELS,zn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ur),L.pixelStorei(L.UNPACK_SKIP_IMAGES,yn),$===0&&Z.generateMipmaps&&L.generateMipmap(te),et.unbindTexture()},this.copyTextureToTexture3D=function(I,Z,at=null,ct=null,$=0){return I.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,ct=arguments[1]||null,I=arguments[2],Z=arguments[3],$=arguments[4]||0),xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Z,at,ct,$)},this.initRenderTarget=function(I){gt.get(I).__webglFramebuffer===void 0&&N.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?N.setTextureCube(I,0):I.isData3DTexture?N.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?N.setTexture2DArray(I,0):N.setTexture2D(I,0),et.unbindTexture()},this.resetState=function(){w=0,C=0,E=null,et.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}class Xc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new Xc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ig extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rg extends Qe{constructor(t=null,e=1,i=1,r,s,o,a,c,f=Tn,u=Tn,p,l){super(null,o,a,c,f,u,r,s,p,l),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hf extends dn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ar=new Ae,df=new Ae,uo=[],pf=new lr,sg=new Ae,rs=new un,ss=new Yr;class Os extends un{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,sg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new lr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),pf.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(pf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),ss.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(i),t.ray.intersectsSphere(ss)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ar),df.multiplyMatrices(i,Ar),rs.matrixWorld=df,rs.raycast(t,uo);for(let o=0,a=uo.length;o<a;o++){const c=uo[o];c.instanceId=s,c.object=this,e.push(c)}uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new rg(new Float32Array(r*this.count),r,this.count,zc,Jn));const s=this.morphTexture.source.data.data;let o=0;for(let f=0;f<i.length;f++)o+=i[f];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class qc extends jr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const mf=new Ae,Mc=new ru,ho=new Yr,po=new H;class Mi extends Oe{constructor(t=new _e,e=new qc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),ho.radius+=s,t.ray.intersectsSphere(ho)===!1)return;mf.copy(r).invert(),Mc.copy(t.ray).applyMatrix4(mf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=i.index,p=i.attributes.position;if(f!==null){const l=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=l,v=m;g<v;g++){const d=f.getX(g);po.fromBufferAttribute(p,d),gf(po,d,c,r,t,e,this)}}else{const l=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let g=l,v=m;g<v;g++)po.fromBufferAttribute(p,g),gf(po,g,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function gf(n,t,e,i,r,s,o){const a=Mc.distanceSqToPoint(n);if(a<e){const c=new H;Mc.closestPointToPoint(n,c),c.applyMatrix4(i);const f=r.ray.origin.distanceTo(c);if(f<r.near||f>r.far)return;s.push({distance:f,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Yc extends Qe{constructor(t,e,i,r,s,o,a,c,f){super(t,e,i,r,s,o,a,c,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,c=s-1,f;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),f=i[r]-o,f<0)a=r+1;else if(f>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const u=i[r],l=i[r+1]-u,m=(o-u)/l;return(r+m)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new Ct:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new H,r=[],s=[],o=[],a=new H,c=new Ae;for(let m=0;m<=t;m++){const g=m/t;r[m]=this.getTangentAt(g,new H)}s[0]=new H,o[0]=new H;let f=Number.MAX_VALUE;const u=Math.abs(r[0].x),p=Math.abs(r[0].y),l=Math.abs(r[0].z);u<=f&&(f=u,i.set(1,0,0)),p<=f&&(f=p,i.set(0,1,0)),l<=f&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Je(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(e===!0){let m=Math.acos(Je(s[0].dot(s[t]),-1,1));m/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(m=-m);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class jc extends ri{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ct){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),f=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),l=c-this.aX,m=f-this.aY;c=l*u-m*p+this.aX,f=l*p+m*u+this.aY}return i.set(c,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class og extends jc{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Zc(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,f){r(o,a,f*(a-s),f*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,f,u,p){let l=(o-s)/f-(a-s)/(f+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+p)+(c-a)/p;l*=u,m*=u,r(o,a,l,m)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const mo=new H,wa=new Zc,Ea=new Zc,Ta=new Zc;class _u extends ri{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new H){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let f,u;this.closed||a>0?f=r[(a-1)%s]:(mo.subVectors(r[0],r[1]).add(r[0]),f=mo);const p=r[a%s],l=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(mo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=mo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(f.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(l),m),d=Math.pow(l.distanceToSquared(u),m);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),wa.initNonuniformCatmullRom(f.x,p.x,l.x,u.x,g,v,d),Ea.initNonuniformCatmullRom(f.y,p.y,l.y,u.y,g,v,d),Ta.initNonuniformCatmullRom(f.z,p.z,l.z,u.z,g,v,d)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(f.x,p.x,l.x,u.x,this.tension),Ea.initCatmullRom(f.y,p.y,l.y,u.y,this.tension),Ta.initCatmullRom(f.z,p.z,l.z,u.z,this.tension));return i.set(wa.calc(c),Ea.calc(c),Ta.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new H().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vf(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function ag(n,t){const e=1-n;return e*e*t}function cg(n,t){return 2*(1-n)*n*t}function lg(n,t){return n*n*t}function ys(n,t,e,i){return ag(n,t)+cg(n,e)+lg(n,i)}function fg(n,t){const e=1-n;return e*e*e*t}function ug(n,t){const e=1-n;return 3*e*e*n*t}function hg(n,t){return 3*(1-n)*n*n*t}function dg(n,t){return n*n*n*t}function Ms(n,t,e,i,r){return fg(n,t)+ug(n,e)+hg(n,i)+dg(n,r)}class yu extends ri{constructor(t=new Ct,e=new Ct,i=new Ct,r=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Ct){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ms(t,r.x,s.x,o.x,a.x),Ms(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pg extends ri{constructor(t=new H,e=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new H){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ms(t,r.x,s.x,o.x,a.x),Ms(t,r.y,s.y,o.y,a.y),Ms(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mu extends ri{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mg extends ri{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Su extends ri{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ys(t,r.x,s.x,o.x),ys(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gg extends ri{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ys(t,r.x,s.x,o.x),ys(t,r.y,s.y,o.y),ys(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bu extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],f=r[o],u=r[o>r.length-2?r.length-1:o+1],p=r[o>r.length-3?r.length-1:o+2];return i.set(vf(a,c.x,f.x,u.x,p.x),vf(a,c.y,f.y,u.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new Ct().fromArray(r))}return this}}var Sc=Object.freeze({__proto__:null,ArcCurve:og,CatmullRomCurve3:_u,CubicBezierCurve:yu,CubicBezierCurve3:pg,EllipseCurve:jc,LineCurve:Mu,LineCurve3:mg,QuadraticBezierCurve:Su,QuadraticBezierCurve3:gg,SplineCurve:bu});class vg extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),f=c===0?0:1-o/c;return a.getPointAt(f,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let f=0;f<c.length;f++){const u=c[f];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new Sc[r.type]().fromJSON(r))}return this}}class xf extends vg{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Mu(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new Su(this.currentPoint.clone(),new Ct(t,e),new Ct(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new yu(this.currentPoint.clone(),new Ct(t,e),new Ct(i,r),new Ct(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new bu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,c){const f=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+f,e+u,i,r,s,o,a,c),this}absellipse(t,e,i,r,s,o,a,c){const f=new jc(t,e,i,r,s,o,a,c);if(this.curves.length>0){const p=f.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(f);const u=f.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class zo extends _e{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Je(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],f=[],u=1/e,p=new H,l=new Ct,m=new H,g=new H,v=new H;let d=0,h=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:d=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,m.x=h*1,m.y=-d,m.z=h*0,v.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:d=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,m.x=h*1,m.y=-d,m.z=h*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),c.push(m.x,m.y,m.z),v.copy(g)}for(let x=0;x<=e;x++){const y=i+x*u*r,_=Math.sin(y),R=Math.cos(y);for(let w=0;w<=t.length-1;w++){p.x=t[w].x*_,p.y=t[w].y,p.z=t[w].x*R,o.push(p.x,p.y,p.z),l.x=x/e,l.y=w/(t.length-1),a.push(l.x,l.y);const C=c[3*w+0]*_,E=c[3*w+1],M=c[3*w+0]*R;f.push(C,E,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const _=y+x*t.length,R=_,w=_+t.length,C=_+t.length+1,E=_+1;s.push(R,w,E),s.push(C,E,w)}this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.points,t.segments,t.phiStart,t.phiLength)}}class Bo extends _e{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],f=new H,u=new Ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,l=3;p<=e;p++,l+=3){const m=i+p/e*r;f.x=t*Math.cos(m),f.y=t*Math.sin(m),o.push(f.x,f.y,f.z),a.push(0,0,1),u.x=(o[l]/t+1)/2,u.y=(o[l+1]/t+1)/2,c.push(u.x,u.y)}for(let p=1;p<=e;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Cn extends _e{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const f=this;r=Math.floor(r),s=Math.floor(s);const u=[],p=[],l=[],m=[];let g=0;const v=[],d=i/2;let h=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(m,2));function x(){const _=new H,R=new H;let w=0;const C=(e-t)/i;for(let E=0;E<=s;E++){const M=[],S=E/s,b=S*(e-t)+t;for(let A=0;A<=r;A++){const T=A/r,D=T*c+a,F=Math.sin(D),U=Math.cos(D);R.x=b*F,R.y=-S*i+d,R.z=b*U,p.push(R.x,R.y,R.z),_.set(F,C,U).normalize(),l.push(_.x,_.y,_.z),m.push(T,1-S),M.push(g++)}v.push(M)}for(let E=0;E<r;E++)for(let M=0;M<s;M++){const S=v[M][E],b=v[M+1][E],A=v[M+1][E+1],T=v[M][E+1];(t>0||M!==0)&&(u.push(S,b,T),w+=3),(e>0||M!==s-1)&&(u.push(b,A,T),w+=3)}f.addGroup(h,w,0),h+=w}function y(_){const R=g,w=new Ct,C=new H;let E=0;const M=_===!0?t:e,S=_===!0?1:-1;for(let A=1;A<=r;A++)p.push(0,d*S,0),l.push(0,S,0),m.push(.5,.5),g++;const b=g;for(let A=0;A<=r;A++){const D=A/r*c+a,F=Math.cos(D),U=Math.sin(D);C.x=M*U,C.y=d*S,C.z=M*F,p.push(C.x,C.y,C.z),l.push(0,S,0),w.x=F*.5+.5,w.y=U*.5*S+.5,m.push(w.x,w.y),g++}for(let A=0;A<r;A++){const T=R+A,D=b+A;_===!0?u.push(D,D+1,T):u.push(D+1,D,T),E+=3}f.addGroup(h,E,_===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zs extends Cn{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new zs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bs extends _e{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],o=[];a(r),f(i),u(),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(s.slice(),3)),this.setAttribute("uv",new Wt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new H,_=new H,R=new H;for(let w=0;w<e.length;w+=3)m(e[w+0],y),m(e[w+1],_),m(e[w+2],R),c(y,_,R,x)}function c(x,y,_,R){const w=R+1,C=[];for(let E=0;E<=w;E++){C[E]=[];const M=x.clone().lerp(_,E/w),S=y.clone().lerp(_,E/w),b=w-E;for(let A=0;A<=b;A++)A===0&&E===w?C[E][A]=M:C[E][A]=M.clone().lerp(S,A/b)}for(let E=0;E<w;E++)for(let M=0;M<2*(w-E)-1;M++){const S=Math.floor(M/2);M%2===0?(l(C[E][S+1]),l(C[E+1][S]),l(C[E][S])):(l(C[E][S+1]),l(C[E+1][S+1]),l(C[E+1][S]))}}function f(x){const y=new H;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(x),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function u(){const x=new H;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];const _=d(x)/2/Math.PI+.5,R=h(x)/Math.PI+.5;o.push(_,1-R)}g(),p()}function p(){for(let x=0;x<o.length;x+=6){const y=o[x+0],_=o[x+2],R=o[x+4],w=Math.max(y,_,R),C=Math.min(y,_,R);w>.9&&C<.1&&(y<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),R<.2&&(o[x+4]+=1))}}function l(x){s.push(x.x,x.y,x.z)}function m(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){const x=new H,y=new H,_=new H,R=new H,w=new Ct,C=new Ct,E=new Ct;for(let M=0,S=0;M<s.length;M+=9,S+=6){x.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),w.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),E.set(o[S+4],o[S+5]),R.copy(x).add(y).add(_).divideScalar(3);const b=d(R);v(w,S+0,x,b),v(C,S+2,y,b),v(E,S+4,_,b)}}function v(x,y,_,R){R<0&&x.x===1&&(o[y]=x.x-1),_.x===0&&_.z===0&&(o[y]=R/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.vertices,t.indices,t.radius,t.details)}}class ks extends Bs{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ks(t.radius,t.detail)}}class wu extends xf{constructor(t){super(t),this.uuid=qr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new xf().fromJSON(r))}return this}}const xg={triangulate:function(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=Eu(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,f,u,p,l,m;if(i&&(s=bg(n,t,s,e)),n.length>80*e){a=f=n[0],c=u=n[1];for(let g=e;g<r;g+=e)p=n[g],l=n[g+1],p<a&&(a=p),l<c&&(c=l),p>f&&(f=p),l>u&&(u=l);m=Math.max(f-a,u-c),m=m!==0?32767/m:0}return Cs(s,o,e,a,c,m,0),o}};function Eu(n,t,e,i,r){let s,o;if(r===Ug(n,t,e,i)>0)for(s=t;s<e;s+=i)o=_f(s,n[s],n[s+1],o);else for(s=e-i;s>=t;s-=i)o=_f(s,n[s],n[s+1],o);return o&&ko(o,o.next)&&(Ps(o),o=o.next),o}function ar(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ko(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Ps(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Cs(n,t,e,i,r,s,o){if(!n)return;!o&&s&&Cg(n,i,r,s);let a=n,c,f;for(;n.prev!==n.next;){if(c=n.prev,f=n.next,s?yg(n,i,r,s):_g(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(f.i/e|0),Ps(n),n=f.next,a=f.next;continue}if(n=f,n===a){o?o===1?(n=Mg(ar(n),t,e),Cs(n,t,e,i,r,s,2)):o===2&&Sg(n,t,e,i,r,s):Cs(ar(n),t,e,i,r,s,1);break}}}function _g(n){const t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,c=e.y,f=i.y,u=r<s?r<o?r:o:s<o?s:o,p=a<c?a<f?a:f:c<f?c:f,l=r>s?r>o?r:o:s>o?s:o,m=a>c?a>f?a:f:c>f?c:f;let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=l&&g.y>=p&&g.y<=m&&Dr(r,a,s,c,o,f,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yg(n,t,e,i){const r=n.prev,s=n,o=n.next;if(Ne(r,s,o)>=0)return!1;const a=r.x,c=s.x,f=o.x,u=r.y,p=s.y,l=o.y,m=a<c?a<f?a:f:c<f?c:f,g=u<p?u<l?u:l:p<l?p:l,v=a>c?a>f?a:f:c>f?c:f,d=u>p?u>l?u:l:p>l?p:l,h=bc(m,g,t,e,i),x=bc(v,d,t,e,i);let y=n.prevZ,_=n.nextZ;for(;y&&y.z>=h&&_&&_.z<=x;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=d&&y!==r&&y!==o&&Dr(a,u,c,p,f,l,y.x,y.y)&&Ne(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=m&&_.x<=v&&_.y>=g&&_.y<=d&&_!==r&&_!==o&&Dr(a,u,c,p,f,l,_.x,_.y)&&Ne(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=h;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=d&&y!==r&&y!==o&&Dr(a,u,c,p,f,l,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=m&&_.x<=v&&_.y>=g&&_.y<=d&&_!==r&&_!==o&&Dr(a,u,c,p,f,l,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Mg(n,t,e){let i=n;do{const r=i.prev,s=i.next.next;!ko(r,s)&&Tu(r,i,i.next,s)&&Rs(r,s)&&Rs(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),Ps(i),Ps(i.next),i=n=s),i=i.next}while(i!==n);return ar(i)}function Sg(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lg(o,a)){let c=Au(o,a);o=ar(o,o.next),c=ar(c,c.next),Cs(o,t,e,i,r,s,0),Cs(c,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function bg(n,t,e,i){const r=[];let s,o,a,c,f;for(s=0,o=t.length;s<o;s++)a=t[s]*i,c=s<o-1?t[s+1]*i:n.length,f=Eu(n,a,c,i,!1),f===f.next&&(f.steiner=!0),r.push(Pg(f));for(r.sort(wg),s=0;s<r.length;s++)e=Eg(r[s],e);return e}function wg(n,t){return n.x-t.x}function Eg(n,t){const e=Tg(n,t);if(!e)return t;const i=Au(e,n);return ar(i,i.next),ar(e,e.next)}function Tg(n,t){let e=t,i=-1/0,r;const s=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const l=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=s&&l>i&&(i=l,r=e.x<e.next.x?e:e.next,l===s))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,f=r.y;let u=1/0,p;e=r;do s>=e.x&&e.x>=c&&s!==e.x&&Dr(o<f?s:i,o,c,f,o<f?i:s,o,e.x,e.y)&&(p=Math.abs(o-e.y)/(s-e.x),Rs(e,n)&&(p<u||p===u&&(e.x>r.x||e.x===r.x&&Ag(r,e)))&&(r=e,u=p)),e=e.next;while(e!==a);return r}function Ag(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function Cg(n,t,e,i){let r=n;do r.z===0&&(r.z=bc(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Rg(r)}function Rg(n){let t,e,i,r,s,o,a,c,f=1;do{for(e=n,n=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<f&&(a++,i=i.nextZ,!!i);t++);for(c=f;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,a--):(r=i,i=i.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,f*=2}while(o>1);return n}function bc(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Pg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Dr(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Lg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Dg(n,t)&&(Rs(n,t)&&Rs(t,n)&&Ig(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||ko(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ko(n,t){return n.x===t.x&&n.y===t.y}function Tu(n,t,e,i){const r=vo(Ne(n,t,e)),s=vo(Ne(n,t,i)),o=vo(Ne(e,i,n)),a=vo(Ne(e,i,t));return!!(r!==s&&o!==a||r===0&&go(n,e,t)||s===0&&go(n,i,t)||o===0&&go(e,n,i)||a===0&&go(e,t,i))}function go(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function vo(n){return n>0?1:n<0?-1:0}function Dg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Tu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Rs(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function Ig(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Au(n,t){const e=new wc(n.i,n.x,n.y),i=new wc(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function _f(n,t,e,i){const r=new wc(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ps(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ug(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Ss{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return Ss.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];yf(t),Mf(i,t);let o=t.length;e.forEach(yf);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Mf(i,e[c]);const a=xg.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function yf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Mf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class $c extends _e{constructor(t=new wu([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const f=t[a];o(f)}this.setAttribute("position",new Wt(r,3)),this.setAttribute("uv",new Wt(s,2)),this.computeVertexNormals();function o(a){const c=[],f=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1;let l=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const h=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Ng;let y,_=!1,R,w,C,E;h&&(y=h.getSpacedPoints(u),_=!0,l=!1,R=h.computeFrenetFrames(u,!1),w=new H,C=new H,E=new H),l||(d=0,m=0,g=0,v=0);const M=a.extractPoints(f);let S=M.shape;const b=M.holes;if(!Ss.isClockWise(S)){S=S.reverse();for(let tt=0,nt=b.length;tt<nt;tt++){const L=b[tt];Ss.isClockWise(L)&&(b[tt]=L.reverse())}}const T=Ss.triangulateShape(S,b),D=S;for(let tt=0,nt=b.length;tt<nt;tt++){const L=b[tt];S=S.concat(L)}function F(tt,nt,L){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(nt,L)}const U=S.length,O=T.length;function z(tt,nt,L){let ot,W,rt;const et=tt.x-nt.x,pt=tt.y-nt.y,gt=L.x-tt.x,N=L.y-tt.y,P=et*et+pt*pt,J=et*N-pt*gt;if(Math.abs(J)>Number.EPSILON){const lt=Math.sqrt(P),yt=Math.sqrt(gt*gt+N*N),ut=nt.x-pt/lt,Nt=nt.y+et/lt,Tt=L.x-N/yt,Ut=L.y+gt/yt,ee=((Tt-ut)*N-(Ut-Nt)*gt)/(et*N-pt*gt);ot=ut+et*ee-tt.x,W=Nt+pt*ee-tt.y;const Et=ot*ot+W*W;if(Et<=2)return new Ct(ot,W);rt=Math.sqrt(Et/2)}else{let lt=!1;et>Number.EPSILON?gt>Number.EPSILON&&(lt=!0):et<-Number.EPSILON?gt<-Number.EPSILON&&(lt=!0):Math.sign(pt)===Math.sign(N)&&(lt=!0),lt?(ot=-pt,W=et,rt=Math.sqrt(P)):(ot=et,W=pt,rt=Math.sqrt(P/2))}return new Ct(ot/rt,W/rt)}const k=[];for(let tt=0,nt=D.length,L=nt-1,ot=tt+1;tt<nt;tt++,L++,ot++)L===nt&&(L=0),ot===nt&&(ot=0),k[tt]=z(D[tt],D[L],D[ot]);const G=[];let q,xt=k.concat();for(let tt=0,nt=b.length;tt<nt;tt++){const L=b[tt];q=[];for(let ot=0,W=L.length,rt=W-1,et=ot+1;ot<W;ot++,rt++,et++)rt===W&&(rt=0),et===W&&(et=0),q[ot]=z(L[ot],L[rt],L[et]);G.push(q),xt=xt.concat(q)}for(let tt=0;tt<d;tt++){const nt=tt/d,L=m*Math.cos(nt*Math.PI/2),ot=g*Math.sin(nt*Math.PI/2)+v;for(let W=0,rt=D.length;W<rt;W++){const et=F(D[W],k[W],ot);vt(et.x,et.y,-L)}for(let W=0,rt=b.length;W<rt;W++){const et=b[W];q=G[W];for(let pt=0,gt=et.length;pt<gt;pt++){const N=F(et[pt],q[pt],ot);vt(N.x,N.y,-L)}}}const bt=g+v;for(let tt=0;tt<U;tt++){const nt=l?F(S[tt],xt[tt],bt):S[tt];_?(C.copy(R.normals[0]).multiplyScalar(nt.x),w.copy(R.binormals[0]).multiplyScalar(nt.y),E.copy(y[0]).add(C).add(w),vt(E.x,E.y,E.z)):vt(nt.x,nt.y,0)}for(let tt=1;tt<=u;tt++)for(let nt=0;nt<U;nt++){const L=l?F(S[nt],xt[nt],bt):S[nt];_?(C.copy(R.normals[tt]).multiplyScalar(L.x),w.copy(R.binormals[tt]).multiplyScalar(L.y),E.copy(y[tt]).add(C).add(w),vt(E.x,E.y,E.z)):vt(L.x,L.y,p/u*tt)}for(let tt=d-1;tt>=0;tt--){const nt=tt/d,L=m*Math.cos(nt*Math.PI/2),ot=g*Math.sin(nt*Math.PI/2)+v;for(let W=0,rt=D.length;W<rt;W++){const et=F(D[W],k[W],ot);vt(et.x,et.y,p+L)}for(let W=0,rt=b.length;W<rt;W++){const et=b[W];q=G[W];for(let pt=0,gt=et.length;pt<gt;pt++){const N=F(et[pt],q[pt],ot);_?vt(N.x,N.y+y[u-1].y,y[u-1].x+L):vt(N.x,N.y,p+L)}}}Q(),ht();function Q(){const tt=r.length/3;if(l){let nt=0,L=U*nt;for(let ot=0;ot<O;ot++){const W=T[ot];K(W[2]+L,W[1]+L,W[0]+L)}nt=u+d*2,L=U*nt;for(let ot=0;ot<O;ot++){const W=T[ot];K(W[0]+L,W[1]+L,W[2]+L)}}else{for(let nt=0;nt<O;nt++){const L=T[nt];K(L[2],L[1],L[0])}for(let nt=0;nt<O;nt++){const L=T[nt];K(L[0]+U*u,L[1]+U*u,L[2]+U*u)}}i.addGroup(tt,r.length/3-tt,0)}function ht(){const tt=r.length/3;let nt=0;At(D,nt),nt+=D.length;for(let L=0,ot=b.length;L<ot;L++){const W=b[L];At(W,nt),nt+=W.length}i.addGroup(tt,r.length/3-tt,1)}function At(tt,nt){let L=tt.length;for(;--L>=0;){const ot=L;let W=L-1;W<0&&(W=tt.length-1);for(let rt=0,et=u+d*2;rt<et;rt++){const pt=U*rt,gt=U*(rt+1),N=nt+ot+pt,P=nt+W+pt,J=nt+W+gt,lt=nt+ot+gt;it(N,P,J,lt)}}}function vt(tt,nt,L){c.push(tt),c.push(nt),c.push(L)}function K(tt,nt,L){dt(tt),dt(nt),dt(L);const ot=r.length/3,W=x.generateTopUV(i,r,ot-3,ot-2,ot-1);St(W[0]),St(W[1]),St(W[2])}function it(tt,nt,L,ot){dt(tt),dt(nt),dt(ot),dt(nt),dt(L),dt(ot);const W=r.length/3,rt=x.generateSideWallUV(i,r,W-6,W-3,W-2,W-1);St(rt[0]),St(rt[1]),St(rt[3]),St(rt[1]),St(rt[2]),St(rt[3])}function dt(tt){r.push(c[tt*3+0]),r.push(c[tt*3+1]),r.push(c[tt*3+2])}function St(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Fg(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Sc[r.type]().fromJSON(r)),new $c(i,t.options)}}const Ng={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],f=t[r*3],u=t[r*3+1];return[new Ct(s,o),new Ct(a,c),new Ct(f,u)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],f=t[i*3],u=t[i*3+1],p=t[i*3+2],l=t[r*3],m=t[r*3+1],g=t[r*3+2],v=t[s*3],d=t[s*3+1],h=t[s*3+2];return Math.abs(a-u)<Math.abs(o-f)?[new Ct(o,1-c),new Ct(f,1-p),new Ct(l,1-g),new Ct(v,1-h)]:[new Ct(a,1-c),new Ct(u,1-p),new Ct(m,1-g),new Ct(d,1-h)]}};function Fg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Vo extends Bs{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vo(t.radius,t.detail)}}class fr extends Bs{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fr(t.radius,t.detail)}}class Jc extends _e{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],f=[],u=[];let p=t;const l=(e-t)/r,m=new H,g=new Ct;for(let v=0;v<=r;v++){for(let d=0;d<=i;d++){const h=s+d/i*o;m.x=p*Math.cos(h),m.y=p*Math.sin(h),c.push(m.x,m.y,m.z),f.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}p+=l}for(let v=0;v<r;v++){const d=v*(i+1);for(let h=0;h<i;h++){const x=h+d,y=x,_=x+i+1,R=x+i+2,w=x+1;a.push(y,_,w),a.push(_,R,w)}}this.setIndex(a),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Vs extends _e{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let f=0;const u=[],p=new H,l=new H,m=[],g=[],v=[],d=[];for(let h=0;h<=i;h++){const x=[],y=h/i;let _=0;h===0&&o===0?_=.5/e:h===i&&c===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const w=R/e;p.x=-t*Math.cos(r+w*s)*Math.sin(o+y*a),p.y=t*Math.cos(o+y*a),p.z=t*Math.sin(r+w*s)*Math.sin(o+y*a),g.push(p.x,p.y,p.z),l.copy(p).normalize(),v.push(l.x,l.y,l.z),d.push(w+_,1-y),x.push(f++)}u.push(x)}for(let h=0;h<i;h++)for(let x=0;x<e;x++){const y=u[h][x+1],_=u[h][x],R=u[h+1][x],w=u[h+1][x+1];(h!==0||o>0)&&m.push(y,_,w),(h!==i-1||c<Math.PI)&&m.push(_,R,w)}this.setIndex(m),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ho extends _e{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],f=[],u=new H,p=new H,l=new H;for(let m=0;m<=i;m++)for(let g=0;g<=r;g++){const v=g/r*s,d=m/i*Math.PI*2;p.x=(t+e*Math.cos(d))*Math.cos(v),p.y=(t+e*Math.cos(d))*Math.sin(v),p.z=e*Math.sin(d),a.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),l.subVectors(p,u).normalize(),c.push(l.x,l.y,l.z),f.push(g/r),f.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=r;g++){const v=(r+1)*m+g-1,d=(r+1)*(m-1)+g-1,h=(r+1)*(m-1)+g,x=(r+1)*m+g;o.push(v,d,x),o.push(d,h,x)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Cu extends jr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qf,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kc extends Cu{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const Sf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Og{constructor(t,e,i){const r=this;let s=!1,o=0,a=0,c;const f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return f.push(u,p),this},this.removeHandler=function(u){const p=f.indexOf(u);return p!==-1&&f.splice(p,2),this},this.getHandler=function(u){for(let p=0,l=f.length;p<l;p+=2){const m=f[p],g=f[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}}const zg=new Og;class Qc{constructor(t){this.manager=t!==void 0?t:zg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Bg extends Qc{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Sf.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=As("img");function c(){u(),Sf.add(t,this),e&&e(this),s.manager.itemEnd(t)}function f(p){u(),r&&r(p),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",f,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",f,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class kg extends Qc{constructor(t){super(t)}load(t,e,i,r){const s=new Qe,o=new Bg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class tl extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vg extends tl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Aa=new Ae,bf=new H,wf=new H;class Ru{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hc,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(bf),wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wf),e.updateMatrixWorld(),Aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Aa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ef=new Ae,os=new H,Ca=new H;class Hg extends Ru{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),os.setFromMatrixPosition(t.matrixWorld),i.position.copy(os),Ca.copy(i.position),Ca.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ca),i.updateMatrixWorld(),r.makeTranslation(-os.x,-os.y,-os.z),Ef.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ef)}}class Go extends tl{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Hg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Gg extends Ru{constructor(){super(new Gc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wg extends tl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Gg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uc);const st=(...n)=>new H(...n),{sin:B,cos:Y,abs:qt,max:pe,min:qe,PI:mt}=Math,se=(n,t,e)=>qe(e,pe(t,n)),ve=(n,t,e)=>n+(t-n)*e;function Ke(n,t,e){const i=se((e-n)/(t-n),0,1);return i*i*(3-2*i)}let Ra=33165;function j(){return Ra=Ra*16807%2147483647,Ra/2147483647}const Ec=182,on=n=>Ke(26,67,n)*(10.2*B((n-34)*.051)+4.6*B(n*.082)+4)+Ke(120,184,n)*12;let Ls;function Xg(n){Ls=n}function Zn(n,t){if(Ls)return Ls(n,t);const e=pe(0,t-26),i=qt(n-on(t)),r=e*.248*Ke(0,20,e)+Ke(28,65,t)*(1.4*B(e*.075)+.51*B(e*.113)),s=Ke(5.2,13.5,i),o=Ke(12,90,i),a=s*(.72+.44*B(n*.28+t*.087)+.41*Y(t*.29)+.19*Y(n*1.2-t*.7))+o*(7+5*B(t*.059+n*.03)+3*B(n*.14)+16*B(t*.025-n*.03))+Ke(38,95,i)*(n<0?16:-9),c=Ke(-24,-175,t)*(21+15*Y(.047*n+t*.014)+7*B(.1*n-t*.044));return r+c+a*Ke(10,36,Math.hypot(n,t+10))+.039*B(.5*n+t*.19)*B(.29*t)*Ke(26,48,t)-3.1*Ke(8.3,5.4,qt(t-16.5-.72*B(n*.15)))}const qg=(n,t)=>qt(n)<2.48&&t>=7&&t<=26;function Ds(n,t){return Ls?Ls(n,t):qg(n,t)?.09+.28*B((t-7)/19*mt):t<-.6&&n*n+(t+10)**2<95?.08:Zn(n,t)}const Be=new ig,Zt=new xn(58,1,.045,1700),re={},Tc=[],xe=(n,t={})=>new Fs({color:n,...t}),Pt=(n,t={})=>new Cu({color:n,...t}),Fe=(n,t,e=Be)=>{const i=new un(n,t);return e.add(i),i},Bt=new yi,fe=new Vs(1,12,9),ie=new Cn(1,1,1,10),cr=new Ve,bs=new Map,Ki=new Oe,Yg=st(0,1,0);function V(n,t,e,i,r,s,o,a,c=0,f){Ki.position.set(e,i,r),Ki.scale.set(s,o,a),typeof c=="number"?Ki.rotation.set(0,c,0):c.isQuaternion?Ki.quaternion.copy(c):Ki.rotation.set(...c),Ki.updateMatrix();const u=n.id+"/"+t.id;bs.has(u)||bs.set(u,{g:n,m:t,records:[]}),bs.get(u).records.push([Ki.matrix.clone(),f])}function It(n,t,e,i,r=ie){const s=n.clone().lerp(t,.5),o=t.clone().sub(n);V(r,i,...s.toArray(),e,o.length(),e,new _i().setFromUnitVectors(Yg,o.normalize()))}function An(n=Be){for(const{g:t,m:e,records:i}of bs.values()){const r=new Os(t,e,i.length);i.forEach(([s,o],a)=>{r.setMatrixAt(a,s),o!=null&&r.setColorAt(a,new Dt(o))}),r.castShadow=!e.isMeshBasicMaterial&&!e.transparent,r.receiveShadow=r.castShadow,n.add(r)}bs.clear()}function tn(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new Yc(e);return i.wrapS=i.wrapT=sr,i.anisotropy=4,i}async function jg(){await Promise.all(["mountain","branch","bark","firs","snowColor","snowNormals","alpine","alpineNormals","chalet"].map(async n=>{const t=await new kg().loadAsync(globalThis.snowTextures?.[n]??"./textures/"+n+".webp");n.endsWith("Normals")||(t.colorSpace=$e),["mountain","firs","branch"].includes(n)||(t.wrapS=t.wrapT=sr),t.anisotropy=4,re[n]=t})),re.bark.wrapS=re.bark.wrapT=sr,re.glow=tn(128,(n,t)=>{const e=n.createRadialGradient(64,64,0,64,64,64);for(const[i,r]of[[0,1],[.06,.93],[.18,.44],[.48,.13],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+r+")");n.fillStyle=e,n.fillRect(0,0,t,t)})}const Un=new Wg(16766634,2.72);function Zg(){Be.fog=new Xc(11257057,.00355);const n=new Vg(12966399,12765662,1.54);Be.add(n,Un,Un.target),Un.castShadow=!0,Un.shadow.mapSize.set(2048,2048),Object.assign(Un.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:1,far:200}),Un.shadow.camera.updateProjectionMatrix(),Un.shadow.normalBias=.032,Un.shadow.bias=-22e-5,re.mountain.wrapS=Do;const t=Fe(new Vs(1120,80,50),new He({side:hn,depthWrite:!1,uniforms:{pano:{value:re.mountain}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D pano;
  void main(){
   vec3 p=normalize(v);
   float u=.44+atan(p.x,-p.z)/3.14159265;
   float t=asin(p.y)*.92+.403;
   vec3 col=texture2D(pano,vec2(u,clamp(t,.003,.998))).rgb;
   col=mix(col,vec3(.175,.335,.59),smoothstep(.86,1.44,t));
   col=mix(col,vec3(.54,.67,.81),1.-smoothstep(-.18,.24,t));
   float sun=length(p-normalize(vec3(-.69,.28,-1.)));
   col+=vec3(1.,.67,.32)*(.23*exp(-sun*3.7)+.5*exp(-sun*15.)+2.*exp(-sun*160.));
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`}));return t.renderOrder=-2,t}const Wo={value:0};function Pu(n){n.onBeforeCompile=t=>{t.uniforms.clearDistance=Wo,t.fragmentShader=`uniform float clearDistance;
`+t.fragmentShader.replace("#include <clipping_planes_fragment>",`
   #include <clipping_planes_fragment>
   float zView=1./gl_FragCoord.w;
   if(zView<clearDistance){
    float dissolve=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
    if(zView<clearDistance*(.74+.26*dissolve))discard;
   }`)}}const Lu=[[0,0,-2,71],[15,0,-3,38],[-14,0,-1,45],[14,0,3,43],[-14,0,2,37],[0,0,-2,45],[-36,0,-3,40],[0,0,2,49],[0,16,-6,0],[14,0,-1,47],[-63,-10,-9,70]],Bi=n=>Math.atan2(Math.sin(n),Math.cos(n));function $g(n,t,e){const{i}=Fn(-n.z),[r,s,o,a]=Lu[i],c=fn(i),f=r-t.x,u=t.z+c-s,p=Math.hypot(f,u);if(i===8)return{yaw:0,angle:-1.36,fov:se(Math.max(64,2*Math.atan2(16,54*e)*180/mt),64,93)};const l=Yt(c)-t.y,m=Math.atan2(l+o,Math.max(1,p-6)),g=Math.atan2(l+a,i===7?Math.max(1,p-10):p),v=(g+m)*.5,h=2*Math.atan2((i===10?100:i===0?49:i===8?28:31)*.52,Math.max(1,p)*e);return{yaw:Math.atan2(f,u),angle:se(v,-1.46,1.46),fov:se(Math.max(h,(g-m)*1.29)*180/mt,26,84)}}function Jg(n,t){const e=new Map;let i=0,r=0,s=1,o=!1,a=0,c=1;const f=()=>{e.clear(),i=r=a=0,c=s=1,o=!1},u=()=>{o=!o,i=r=0,s=1},p=g=>{s=se(s*g,.82,3.5)};t.onclick=()=>{t.blur(),u()};const l=()=>{const[g,v]=e.values();return Math.max(2,Math.hypot(g.x-v.x,g.y-v.y))};n.onpointerdown=g=>{e.size>=2||(n.setPointerCapture(g.pointerId),e.set(g.pointerId,{x:g.clientX,y:g.clientY}))},n.onpointermove=g=>{const v=e.get(g.pointerId);if(!v)return;const d=e.size===2?l():0,h=g.clientX-v.x,x=g.clientY-v.y;if(v.x=g.clientX,v.y=g.clientY,d){p(l()/d);return}i=Bi(i-h*.006/c),r=se(r+x*.005/c,-2.5,2.5)};const m=g=>e.delete(g.pointerId);return n.onpointercancel=n.onpointerup=n.onlostpointercapture=m,n.addEventListener("wheel",g=>{g.preventDefault(),p(Math.exp(-se(g.deltaY,-150,150)*.0018))},{passive:!1}),{reset:f,aim:u,zoomBy:p,release:()=>e.clear(),step(g,v){if(g&&(o=!1,!e.size)){const d=Math.exp(-v*4.6);i*=d,r*=d,s=1+(s-1)*d}return c+=(s-c)*(1-Math.exp(-12*v)),a+=((o?1:0)-a)*(1-Math.exp(-6*v)),t.hidden!==g&&(t.hidden=g),t.getAttribute("aria-pressed")!==String(o)&&(t.textContent=o?"回正":"看树",t.setAttribute("aria-pressed",String(o))),{orbit:i,pitch:r,zoom:c,focusMix:a,followTree:o}}}}function Kg(n){const t=re.mountain.clone();if(t.mapping=Lo,t.needsUpdate=!0,Be.environment=t,!n.extensions.has("EXT_color_buffer_float"))return()=>n.render(Be,Zt);const e=new ni(1,1,{type:Hi,samples:2}),i=new ni(1,1,{type:Hi,depthBuffer:!1}),r=i.clone(),s=new un(new Ve(2,2)),o=new Gc(-1,1,1,-1,0,1);s.frustumCulled=!1;const a=(p,l)=>new He({uniforms:{img:{value:p},blur:{value:r.texture},delta:{value:new Ct}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform vec2 delta;uniform sampler2D img,blur;
   vec3 tap(vec2 p){return texture2D(img,v+delta*p).rgb;}
   void main(){${l}}`}),c=a(e.texture,`
   vec3 c=tap(vec2(0.));
   float b=max(c.r,max(c.g,c.b));
   gl_FragColor=vec4(min(c,vec3(4.))*smoothstep(.91,1.82,b),1.);`),f=a(i.texture,`
   vec3 c=tap(vec2(0.))*.2;
   for(int j=0;j<8;j++){
    float a=float(j)*.7854;
    c+=.068*tap(vec2(cos(a),sin(a))*1.6)+.032*tap(vec2(cos(a+.38),sin(a+.38))*4.);
   }
   gl_FragColor=vec4(c,1.);`),u=a(e.texture,`
   vec3 c=tap(vec2(0.));
   c+=texture2D(blur,v).rgb*.39;
   vec3 a=max(c-vec3(.56),0.);
   c=min(c,vec3(.56))+a/(1.+a*2.03);
   c=pow(max(c,vec3(.0)),vec3(1.046,1.033,1.012));
   c*=1.052-.33*dot(v-.5,v-.5);
   float d=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   gl_FragColor=vec4(c+.0017*(d-.5),1.);
   #include <colorspace_fragment>
 `);return()=>{const{width:p,height:l}=n.domElement;(p!==e.width||l!==e.height)&&(e.setSize(p,l),i.setSize(Math.ceil(p/2),Math.ceil(l/2)),r.setSize(Math.ceil(p/4),Math.ceil(l/4)),f.uniforms.delta.value.set(2/p,2/l)),n.info.autoReset=!1,n.info.reset(),n.setRenderTarget(e),n.render(Be,Zt);for(const[m,g]of[[c,i],[f,r],[u,null]])s.material=m,n.setRenderTarget(g),n.render(s,o)}}function Qg(n,t,e){const i=Fi[t],r=Math.ceil((i.to-i.launch)/.19),s=[],o=[],a=[],c=[],f=[],u=fn(t);for(let _=0;_<=r;_++){const R=i.launch+(i.to-i.launch)*_/r,w=i.at(R),C=i.at(R-.04),E=i.at(R+.04),M=Math.hypot(C.z-E.z,E.x-C.x),S=(C.z-E.z)/M,b=(E.x-C.x)/M,A=w.z-u,T=Pe(w.x,A)+w.h;for(const D of[-1,1]){s.push(w.x+D*S*1.45,T-.035,A+D*b*1.45),a.push(D,R);const F=_*2;_&&D===1&&o.push(F-2,F-1,F,F,F-1,F+1)}for(let D=0;D<4;D++){const F=_*4+D,U=.74*Math.sin(F*37.91);c.push(w.x+U*S,T+.016,A+U*b),f.push(R,Math.sin(F*76.43),Math.cos(F*17.29))}}const p=new Kn,l={value:0},m={value:0},g=[16765042,16768398,16759642,9760511,16747929,16759391,16764793,10812159,11136767,8585169,16764011],v={time:e,markAt:l,fade:m,glint:{value:new Dt(g[t])}},d=new _e;d.setAttribute("position",new Wt(s,3)),d.setAttribute("uv",new Wt(a,2)),d.setIndex(o);const h=new un(d,new He({uniforms:v,side:ce,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`varying vec2 track;
  void main(){
   track=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`varying vec2 track;
  uniform float markAt,time,fade;uniform vec3 glint;
  void main(){
   float d=markAt-track.y;
   float tail=smoothstep(-12.,-1.,d)*(1.-smoothstep(1.,21.,d));
   if(tail<=.0)discard;
   float y=track.y,x=track.x;
   float ripple=sin(y*1.12+time*.8)*.015+sin(y*2.37-x*3.)*.012;
   float edge=abs(x+.024*sin(.57*y)+ripple);
   float snow=1.-smoothstep(.18,.83,edge);
   float ridge=exp(-abs(edge-.49)*48.);
   float grooves=exp(-abs(abs(x)-.15)*80.)*smoothstep(-.3,1.,d);
   float streak=.05*sin(x*94.+sin(y*1.26+x*9.));
   vec3 pale=mix(vec3(.42,.73,1.02),vec3(1.21,1.42,1.55),snow);
   vec3 col=pale+glint*(ridge*2.9+grooves*.98)+streak;
   gl_FragColor=vec4(col,fade*tail*(snow*.46+.3*ridge+.18*grooves));
  }`}));p.add(h);const x=new _e;x.setAttribute("position",new Wt(c,3)),x.setAttribute("seed",new Wt(f,3));const y=new Mi(x,new He({uniforms:v,blending:ei,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 seed;
   uniform float markAt,time,fade;varying float power;
   void main(){
    float d=markAt-seed.x;
    float t=clamp(d/26.,0.,1.);
    power=fade*smoothstep(-4.,1.,d)*(1.-smoothstep(3.,27.,d));
    if(power<.001){gl_Position=vec4(2.,0.,0.,1.);gl_PointSize=1.;return;}
    vec3 p=position;
    p.xz+=seed.yz*t*1.86;
    p.y+=(.56+seed.y)*t*1.23-3.3*t*t+.13*sin(time*3.+seed.z*67.);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    power*=.48+.52*sin(time*4.+seed.y*95.);
    gl_PointSize=clamp((1.6+power*3.2)*24./max(1.,-mv.z),1.,16.);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`uniform vec3 glint;varying float power;
   void main(){float r=length(gl_PointCoord-.5);
   gl_FragColor=vec4(mix(vec3(.64,.92,1.),glint,power)*power*(exp(-6.*r)+3.6*exp(-16.*r)),1.);
  }`}));return p.add(y),n.add(p),_=>{p.visible=_.section===t&&_.circling,p.visible&&(l.value=_.meters,m.value=Math.min(1,_.air*1.16))}}function Du(n,t,e,i){for(let r=1;r<=8;r++){const s=r/8,o=Pe(ve(t,n.x,s),ve(i,n.z,s));n.y=pe(n.y,e+1.2+(o-e)/s+1.48*s)}}function tv(n,t,e,i,r,s){const{orbit:o,pitch:a,zoom:c,focusMix:f}=i,u=n.revolution,p=n.meters,l=e===1,m=e===2,g=1-_t((p-t.to)/48),v=e===0?_t((u-.36)/.14)*g:0,d=ve(v,1,f),h=_t((p-t.from+24)/32)*g,x=u*2*mt,y=_t(p/18)*_t((t.length-p)/18),_=Bi(n.yaw+x)*y-x,R=h*(.34+.98*_t((u-.13)/.23)),w=l?n.yaw:m?n.yaw-.99:_-R,C=e===0?_t((u-.29)/.21)*g:0,E=Bi(ve(w+2*mt,0,C))*(1-f),M=l?0:m?5:10+h*2,S=l?1.56:m?2.6:4.3+h*1.6,b=s.clone().add(st(0,l?1.56:m?1.7:2.9,0)),A=d*d;b.lerp(r,A);const T=Zt.position,D=M*(1-d);T.set(b.x-D*B(E),ve(s.y+S,r.y+83,d),b.z+D*Y(E)),l||Du(T,s.x,s.y,s.z);let F=l?ve(-.13,-mt/2,d):Math.atan2(b.y-T.y,D);if(y<1&&!l){const k=-.13+Math.atan2(Yt(-s.z+11)-Yt(-s.z),11)*.57,G=Math.atan2(s.y-T.y,M)+Math.atan(.681*Math.tan((Zt.aspect<1?78:58)*mt/360));F=ve(m?k:Math.min(k,G),F,pe(y,f))}Zt.rotation.set(F,-E,0,"YXZ");const U=46/Math.min(1,Zt.aspect);let O=ve(l?84:Zt.aspect<1?78:58,2*Math.atan2(U,83)*180/mt,_t(d*1.35));if(e===0){const z=s.clone().sub(T).applyQuaternion(Zt.quaternion.clone().invert()),k=2*Math.atan2(pe(Math.abs(z.x)/Zt.aspect,Math.abs(z.y)),-.875*z.z)*180/mt;O=ve(pe(O,k),O,f)}return Zt.rotateY(-o*(1-d)),Zt.rotateZ(o*d-n.lean*.019*(1-d)),Zt.rotateX(a),Zt.fov=se(O/c,12,114),Zt.updateProjectionMatrix(),Wo.value=D,l||f>.48||c>1.5}function ev(n,t,e){const i=Fi[n.section],r=n.meters,s=i.i,{orbit:o,pitch:a,zoom:c,focusMix:f}=e,u=fn(s),p=i.x,l=-u+i.z,m=Yt(u),g=n.x,v=Pe(g,n.z)+n.air,d=n.z;if(s===8)return tv(n,i,t,e,st(p,m,l),st(g,v,d));const h=_t((r-i.launch+32)/(i.from-i.launch+32)),x=_t((r-i.to)/(i.passage?19:40)),y=h*(1-x),R=1-(1-_t(r/34)*(1-_t((r-i.to)/(i.passage?15:37))))*(1-f),w=t===1,C=t===2,E=n.revolution*i.turns*2*mt,M=n.air/i.summit,S=_t((n.air-i.lift)/(i.summit*.46-i.lift)),b=_t((n.revolution-i.apex)/.16)*S,A=_t((.78-Zt.aspect)/.34),T=Math.atan2(g-p,d-l),D=i.start+i.direction*E,F=D+Bi(T-D)*(r<i.to?1:1-x),U=s===10?10:s===0?7:s===7?3.8:5,O=(s===7?1.2:2.45)*(1-Y(E)),z=ve(s===10?26:s===0?31:21,9.4+2.2*M+3*A,S*(1-f)),k=ve(.34,.61-.31*A,S)*i.direction,G=Zt.position,q=i.at(Math.min(i.length,r+11)),xt=i.at(pe(0,r-5)),bt=Math.atan2(q.x-xt.x,xt.z-q.z)*_t(r/15)*_t((i.length-r)/15),Q=Bi(Math.atan2(p-g,d-l)-bt),ht=C?bt-.99:bt+se(Q,-1.35,1.35)*R*(1-y)*(Zt.aspect<1?.84:.43),At=C?5:10;G.set(g-At*B(ht),v+(C?2.6:4.3),d+At*Y(ht));const vt=F-k,K=ve(U+O,2.35+2.45*M+2.6*b,S),it=st(g+z*B(vt),v+K,d+z*Y(vt));G.lerp(it,y),(!w||f>0)&&Du(G,g,v,d);const dt=p-G.x,St=G.z-l,tt=Math.hypot(dt,St),nt=Math.atan2(dt,St),L=w?n.yaw:ht,ot=w?y*.92:R*ve(.71,1,y),W=Bi(nt-L),rt=L+W*ot+o,et=Math.atan2(m+i.top-G.y,pe(1,tt-(s===7?11:0))),pt=Math.atan2(v-G.y,pe(1,Math.hypot(g-G.x,d-G.z))),gt=2*Math.atan2(i.width*(1.14+.21*A),pe(1,tt)*Zt.aspect),N=.73+.065*(.5-.5*Y(E)),P=se(pe(gt,(et-pt)/N),.63,1.69+.29*A),J=ve(pt+Math.atan(.64*Math.tan(P/2)),(et+pt)*.5-.012,y),yt=-.13+Math.atan2(Yt(-d+11)-Yt(-d),11)*.57,ut=w?et*.41:J;let Nt=ve(Zt.aspect<1?78:58,P*180/mt,R),Tt=ve(yt,ut,R);{const ee=(C?58:53)+11*A+5*b,Et=Math.atan2(v-G.y,pe(.1,(g-G.x)*B(nt)+(G.z-d)*Y(nt))),Lt=Math.atan(.45*Math.tan(ee*mt/360));Tt=ve(Tt,Et+Lt,S),Nt=ve(Nt,ee,S)}if(f>0){const ee=Math.atan2(m-G.y,tt);Tt=ve(Tt,(et+ee)/2,f),Nt=ve(Nt,pe(gt,(et-ee)*1.2)*180/mt,f)}if(w&&(Nt=ve(84,Nt,f),Tt=ve(Tt,-.19-.13*b,S*(1-f))),t===0){const ee=(g-G.x)*B(rt-o)+(G.z-d)*Y(rt-o),Et=Math.atan2(v-G.y,ee);Tt=ve(Math.min(Tt,Et+Math.atan(.681*Math.tan(Nt*mt/360))),Tt,f)}const Ut=se(Tt+a,-1.52,1.5);return Zt.lookAt(G.clone().add(st(B(rt)*Y(Ut),B(Ut),-Y(rt)*Y(Ut)))),Zt.fov=se(Nt/c,12,100+14*A),Zt.rotateZ(-n.lean*.019),Wo.value=0,Zt.updateProjectionMatrix(),w||f>.48||c>1.5}function nv(){const n=Pt(15001322,{metalness:.27,roughness:.41}),t=[13766960,551327,16751384],e=t.map(s=>Pt(s,{emissive:s,emissiveIntensity:.21})),i=t.map(s=>xe(new Dt(s).multiplyScalar(3).addScalar(.77))),r=t.map((s,o)=>{const a=tn(256,c=>{c.fillStyle=["#e31233","#057bb2","#f6910a"][o],c.fillRect(0,0,256,256),c.fillStyle="#fffaed";for(const f of[10,239])c.fillRect(0,f,256,7);c.translate(128,128),o===2?c.rotate(-Math.PI/2):c.scale(-1,1);for(const f of[-42,26])c.beginPath(),c.moveTo(f-32,-69),c.lineTo(f+18,0),c.lineTo(f-32,69),c.lineTo(f+4,69),c.lineTo(f+54,0),c.lineTo(f+4,-69),c.fill()});return a.colorSpace=$e,Pt(16777215,{map:a,side:ce,emissive:16777215,emissiveMap:a,emissiveIntensity:.56})});for(const s of[n,...e,...i,...r])Pu(s);return(s,o)=>{const a=new Kn;s.add(a);for(const c of Ns[o].gates){const{d:f,x:u,r:p,ramp:l}=c,m=ne(f)+u,g=l?2:u<0?1:0;for(const x of[-1,1]){const y=m+x*p,_=Pe(y,-f),R=E=>st(y+x*E*.035,_+E,-f);It(R(-.18),R(2.53),.041,e[g]),It(R(.04),R(.52),.093,e[g]),It(R(.35),R(.44),.096,n),V(fe,i[g],...R(2.54).toArray(),.071,.086,.071);const w=new Ve(1,1,10,3),C=w.attributes.position;for(let E=0;E<C.count;E++){const M=.5+C.getX(E),S=C.getY(E);C.setXYZ(E,y+x*(.07+.88*M),_+1.88+.91*S-.122*M*M,-f+.09*Math.sin(7*M+S)*M)}w.computeVertexNormals(),Fe(w,r[g],a)}const v=new _e,d=[],h=[];for(let x=0;x<=28;x++){const y=u+p*(x/14-1);for(const R of[f-.14,f+.14]){const w=ne(R)+y;d.push(w,Pe(w,-R)+.044,-R)}const _=x*2;x&&h.push(_-2,_-1,_,_-1,_+1,_)}if(v.setAttribute("position",new Wt(d,3)),v.setIndex(h),Fe(v,xe(t[g],{transparent:!0,opacity:.68,side:ce}),a),l)for(let x=0;x<3;x++){const y=f-3-x*2.4;for(const _ of[-1,1]){const R=w=>{const C=ne(y-w)+u+_*w;return st(C,Pe(C,w-y)+.065,w-y)};for(let w=0;w<4;w++)It(R(w/4),R((w+1)/4),.086,e[g])}}}for(const{d:c,open:f,limit:u}of Nf){if(Math.floor(c/ke)!==o)continue;const p=9,l=(4.95+u-.28)/p;for(let m=0;m<p;m++){const g=ne(c)+f*((m+.5)*l-4.95),v=Pe(g,-c);V(Bt,m%2?e[0]:n,g,v+.49,-c,l+.01,1.17,.38),V(Bt,e[0],g,v+1.06,-c,l+.02,.12,.41),m===p-1&&(It(st(g,v+.97,-c),st(g,v+1.85,-c),.048,n),V(fe,i[2],g,v+1.84,-c,.11,.14,.11))}}return An(a),a}}const iv=2*mt,Iu=6.68,ir=4,Pa=16;function Tf(n,t){const e=n*iv*Iu-.93,i=17.92*(1-n)**.81+.56,r=3.24-1.63*n;return t.set(B(e)*i,-r-1.04+r*Y(e),28.55-58.1*n)}const Ac=`
 uniform vec3 heads[${ir}];
 float lamplight(vec3 p){
  float v=0.;
  for(int i=0;i<${ir};i++){
   vec3 delta=p-heads[i];
   float falloff=1./(1.+dot(delta,delta)*.27);
   v+=falloff*falloff;
  }
  return v;
 }
`;function rv(n,t,e){const i={value:0},r={value:Array.from({length:ir},()=>st())},s={heads:r,time:i},o=(v,d)=>{i.value=d,r.value.forEach((h,x)=>Tf((d/Pa+x/ir)%1,h))};o(0,0),e.push(o);const a=[],c=[];let f=8752;const u=()=>(f=f*16807%2147483647)/2147483647,p=st();function l(v,d){for(let h=0;h<v;h++){const x=h/v;Tf(x,p);const y=d===0?.09:d===1?.24+1.5*u()**3:0;c.push(p.x+y*(u()-.5)*2,p.y+y*(u()-.5)*.61,p.z+y*(u()-.5)*2),a.push(x,d,u(),u())}}l(670,0),l(1730,1),l(1320,2),l(420,3);const m=new _e;m.setAttribute("position",new Wt(c,3)),m.setAttribute("light",new Wt(a,4));const g=new Mi(m,new He({uniforms:s,transparent:!0,depthWrite:!1,blending:ei,vertexShader:`
   attribute vec4 light;
   uniform float time;
   varying vec3 hue;
   varying float flare;
   const float tau=6.2831853;
   void main(){
    float t=light.x, kind=light.y, seed=light.z, seed2=light.w;
    vec3 local=position;
    float size=.95+.86*seed2;
    float phase=tau*seed;
    float twinkle=pow(.5+.5*sin(phase+time*(1.8+seed2*3.7)),4.);
    // Small individual bulbs remain visible between the travelling peaks.
    float wave=fract((time/${Pa}.-t)*${ir}.+.095)-.095;
    float peak=exp(-wave*wave*1090.);
    float trail=exp(-abs(wave)*7.8)*smoothstep(-.09,0.,wave);
    float bright=.64+.26*twinkle+1.17*trail;
    flare=peak;
    if(kind==1.){
     size*=.52+.33*seed;
     local+=vec3(sin(phase+time),0.,cos(phase+time))*.13;
     bright*=.28+twinkle*1.6;
    }else if(kind==2.){
     // Tracer particles weave behind the boughs, then come up to the glass.
     t=fract(t+time*.017);
     float a=t*18.5+time*.47-1.1+.51*(seed-.5);
     float r=(18.*pow(1.-t,.81)+3.5)*(1.+.32*(seed2-.5));
     local=vec3(r*sin(a),-3.9+2.91*cos(a)+.45*(seed-.5),28.4-58.*t+2.8*(seed2-.5));
     size*=.4+.54*seed;
     bright=(.18+1.24*twinkle)*smoothstep(0.,.035,min(t,1.-t));
     flare=twinkle*.33;
    }else if(kind==3.){
     t=fract(time/${Pa}.+floor(t*${ir}.)/${ir}.-.033*seed*seed);
     float a=t*tau*${Iu}-.93;
     float r=3.24-1.63*t;
     local=vec3((17.92*pow(1.-t,.81)+.56)*sin(a),-r-1.04+r*cos(a),28.55-58.1*t);
     local+=vec3(sin(phase*17.+time*2.),0.,cos(phase*17.+time*2.))*(.17+.65*seed);
     size*=.58+.49*(1.-seed);
     bright=(1.-seed)*.26;
     flare=.17;
    }
    if(kind==3.)bright*=smoothstep(0.,.011,min(t,1.-t));
    bright*=1.-.69*smoothstep(1.5,6.7,-local.y);
    bright*=1.-.34*smoothstep(.77,1.,t);
    vec4 p=modelViewMatrix*vec4(local,1.);
    gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(size*(1.+.47*flare)*projectionMatrix[1][1]*500./max(1.,-p.z),1.5,110.);
    hue=mix(vec3(1.,.38,.045),vec3(1.,.77,.29),seed2)*bright;
   }`,fragmentShader:`
   varying vec3 hue;
   varying float flare;
   void main(){
    vec2 uv=abs(2.*gl_PointCoord-1.);
    float r=length(uv);
    float core=2.7*exp(-28.*r);
    float rays=flare*exp(-min(uv.x,uv.y)*76.)*max(0.,1.-r);
    gl_FragColor=vec4(hue*(.69*exp(-5.6*r)+core+rays)+vec3(.3,.41,.57)*core*hue.g,1.);
   }`}));return g.position.copy(t),g.renderOrder=1,n.add(g),s}const sv=2*mt;function ov(n,t,e){return tn(2048,(i,r)=>{i.fillStyle="black",i.fillRect(0,0,r,r),i.translate(r/2,r/2);const s=r/72;i.lineCap="round";for(let o=0;o<115;o++){const a=o*2.39996,c=35.7*B(a),f=35.7*Y(a);let u=c,p=f,l=a+(n()-.5)*2.4;const m=4+Math.floor(n()**2*19);for(let g=0;g<m;g++){const v=1-g/m,d=.33+n()**2*2.1,h=u-d*B(l),x=p-d*Y(l);if(i.beginPath(),i.moveTo(u*s,p*s),i.lineTo(h*s,x*s),i.strokeStyle="rgba(255,255,255,"+.08*v+")",i.lineWidth=9*v,i.stroke(),i.strokeStyle="rgba(255,255,255,"+(.44+.51*v)+")",i.lineWidth=2.4*v,i.stroke(),n()<.18){const y=l+1.4*(n()-.5);i.beginPath(),i.moveTo(h*s,x*s),i.lineTo(s*(h-2*v*B(y)),s*(x-2*v*Y(y))),i.lineWidth=v,i.stroke()}g===4&&o%2===0&&Math.hypot(h,x)<34.6&&e(t.x+h,t.y-.13,t.z+x,1.3+1.5*n(),12182783),u=h,p=x,l+=(n()-.5)*.65}}})}function av(n,t,e,i,r){const s={...i,detail:{value:r},faults:{value:e},stone:{value:re.alpine},grain:{value:re.snowNormals}},o=`
  varying vec2 q;
  varying vec3 eye;
  void main(){
   q=position.xy;
   vec4 p=modelMatrix*vec4(position,1.);
   eye=cameraPosition-p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
  }`,a=`
  varying vec2 q;
  varying vec3 eye;
  uniform sampler2D faults,stone,grain,detail;
  uniform float time;
  ${Ac}
  float hash(vec2 p){
   vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));
   p3+=dot(p3,p3.yzx+33.33);
   return fract((p3.x+p3.y)*p3.z);
  }
  float noiseAt(vec2 x){
   vec2 p=floor(x),f=fract(x);
   f=f*f*(3.-2.*f);
   return mix(mix(hash(p),hash(p+vec2(1.,0.)),f.x),
              mix(hash(p+vec2(0.,1.)),hash(p+1.),f.x),f.y);
  }
  float frost(vec2 xy){
   mat2 spin=mat2(1.61,-1.36,1.36,1.61);
   float m=.54*noiseAt(xy);xy=spin*xy+2.;
   m+=.28*noiseAt(xy);xy=spin*xy-7.;
   return m+.13*noiseAt(xy)+.05*noiseAt(spin*xy);
  }
  float veins(vec2 uv){return texture2D(faults,uv).g;}
  float cloud(vec2 uv){return texture2D(stone,uv).r;}
 `;function c(f,u,p){const l=new He({uniforms:s,vertexShader:o,transparent:u,depthWrite:!u,fragmentShader:a+p});if(!u){const g=new Ve(74,74,112,112),v=g.attributes.position;for(let h=0;h<v.count;h++){const x=Math.hypot(v.getX(h),v.getY(h));v.setZ(h,7.72*Math.min(1,Math.max(0,(x-30)/5.1))**2)}const d=Fe(g,l,n);d.position.copy(t),d.position.y-=f,d.rotation.x=-mt/2;return}const m=Fe(new Bo(36.4,256),l,n);m.rotation.x=-mt/2,m.position.copy(t),m.position.y-=f,m.renderOrder=3}c(8,!1,`
  void main(){
   float r=length(q);
   if(r>36.3)discard;
   vec2 warp=texture2D(grain,q*.009).rg-.5;
   float haze=cloud(q*.024+warp*.035)+.44*cloud(q*.064);
   float lace=veins(q*.017+.01*warp);
   float scatter=frost(q*.17+warp*.071);
   float depth=clamp(haze*.48+1.7*(scatter-.38)+.14*smoothstep(11.,31.,r),0.,1.);
   vec3 c=mix(vec3(.0001,.009,.034),vec3(.001,.103,.209),depth*depth);
   c+=vec3(.016,.071,.132)*(lace+.26*cloud(q*.12));
   // Soft shadow on the bed, separated from the tips by several metres.
   float h=clamp((28.+q.y)/57.,0.,1.);
   float width=16.7*pow(1.-h,.81)+1.1;
   float shade=(1.-smoothstep(width-3.,width+5.,abs(q.x-1.55)+3.*(scatter-.5)))
             *(1.-smoothstep(27.,32.,abs(q.y)));
   c*=1.-.78*shade;
   c+=vec3(.001,.038,.052)*smoothstep(25.,34.,r)*scatter;
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`),c(.042,!0,`
  void main(){
   vec3 dir=normalize(eye);
   float r=length(q);
   vec2 warp=texture2D(grain,q*.017).rg-.5;
   float mist=cloud(q*.047+warp*.026);
   float grainy=cloud(q*.23+warp*.031);
   float snow=cloud(q*.079+warp*.04);
   float frostline=frost(q*.26+.14*warp);
   float veil=smoothstep(.28,.89,mist*.24+grainy*.29+snow*.26+frostline*.83);
   float edge=smoothstep(19.,36.,r+4.6*(frostline-.39));
   float feather=smoothstep(25.,36.,r+mist*2.2+warp.x*.9)*veil*veil;
   float rim=smoothstep(34.66,36.2,r+snow+warp.y*.94);
   float fres=pow(1.-abs(dir.y),3.);
   vec2 a=q*.018+warp*.002;
   vec2 b=mat2(.63,.78,-.78,.63)*q*.029;
   // The underside of each fracture sits below its surface lip. The
   // displacement changes with the viewing ray, never with elapsed time.
   vec3 through=refract(-dir,vec3(0.,1.,0.),.76);
   vec2 travel=vec2(through.x,-through.z)/max(.35,-through.y);
   vec2 lower=travel*(1.04+.85*frostline);
   float split=veins(a);
   float deep=veins(a+.018*lower);
   float crack=max(split,veins(b+lower*.029)*(.26+.64*edge));
   float wall=veins(a+.009*lower);
   float facet=abs(split-deep)*(.4+.6*edge);
   float tiny=veins(q*.059+warp*.006);
   float scatter=cloud(q*.14+.036*warp);
   float shard=max(0.,crack-.032)*(.12+.85*edge+veil*.48)
               +edge*tiny*.52+mist*feather*.28;
   // Frost builds up where fine fractures meet. Small crystal faces
   // flash independently as the viewing direction changes.
   float patches=smoothstep(.36,.84,veil+.51*crack+.16*tiny);
   float glint=pow(max(0.,cos(83.*mist+14.*dir.x+7.*dir.z+.35*time)),10.);
   shard+=edge*(.045*patches*veil+tiny*glint*1.23);
   shard*=.49+1.17*frostline;
   shard+=edge*.28*(wall+.7*deep)+.14*facet;
   vec2 uv=q/72.+.5;
   shard+=texture2D(detail,uv).r*.79+texture2D(detail,uv+lower/72.).r*.29;
   float flash=pow(max(0.,sin(3.*q.x+q.y+time*.93)),6.);
   shard+=1.63*flash*smoothstep(.22,.6,crack)*glint;
   vec3 body=vec3(.002,.048,.124)+vec3(.025,.17,.38)*veil;
   float opacity=.013+.023*mist+.46*fres+.065*edge+.29*feather+.63*rim;
   // Cloudy white plates at the shore and a polished central window.
   float rime=smoothstep(30.7,36.5,r+1.98*(frostline-.42)+1.1*warp.y);
   float hoar=rime*smoothstep(.27,.68,veil+.18*grainy+.34*tiny);
   shard+=hoar*(.081+.34*grainy+.19*patches);
   opacity+=.28*hoar;
   vec3 reflected=reflect(-dir,normalize(vec3(.135*warp.x,1.,.135*warp.y)));
   float sheen=pow(max(0.,dot(reflected,normalize(vec3(-.29,1.,.38)))),36.);
   // Pale striations mark the fracture faces caught in the skylight.
   float splinter=abs(deep-split)*smoothstep(.16,.61,veil+.16*scatter);
   float spec=pow(max(0.,dot(reflected,normalize(vec3(.4,.94,-.23)))),23.);
   shard+=edge*(.72*spec+.21*glint)*splinter;
   float bounce=lamplight(vec3(q.x+travel.x,-.67,-q.y+travel.y));
   vec3 c=body*opacity;
   c+=vec3(.28,.57,.99)*(shard*.92+.12*feather*scatter);
   c+=vec3(.134,.18,.27)*rim;
   c+=vec3(.028,.083,.14)*edge*pow(veil,3.)*(.48+.53*glint);
   c+=vec3(.36,.56,.87)*fres*.72;
   c+=vec3(.19,.39,.56)*sheen*(.078+.21*veil+.34*facet);
   c+=vec3(.61,.29,.042)*bounce*(.075+.86*shard);
   float alpha=min(1.,opacity+.48*shard+.18*sheen+.21*bounce);
   gl_FragColor=vec4(c/alpha,alpha);
   #include <colorspace_fragment>
  }`)}function cv(n,t,e){const i=[],r=[];for(let a=0;a<76;a++){const c=e()*sv,f=10+23*e(),u=1+5*e(),p=B(c)*f,l=Y(c)*f;for(let m=0;m<24;m++){const g=e()-.5;i.push(p+1.7*(e()-.5)+g,-.14-e()*1.8,l+u*g),r.push(.05+e()**4*(a%4?.44:.86))}}const s=new _e;s.setAttribute("position",new Wt(i,3)),s.setAttribute("diameter",new Wt(r,1));const o=new Mi(s,new He({transparent:!0,depthWrite:!1,blending:ei,vertexShader:`attribute float diameter;
   varying float power;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    float px=diameter*projectionMatrix[1][1]*570./max(1.,-p.z);
    power=min(1.,px*.37);
    gl_PointSize=clamp(px,1.5,32.);
   }`,fragmentShader:`varying float power;
   void main(){
    vec2 d=2.*gl_PointCoord-1.;
    float r=length(d);
    float halo=exp(-13.*abs(r-.77))*(.34-.24*d.y);
    float gloss=exp(-34.*dot(d+vec2(.28,.54),d+vec2(.28,.54)));
    gl_FragColor=vec4(vec3(.43,.78,1.)*power*(halo+1.35*gloss),1.);
   }`}));o.position.copy(t),n.add(o)}function lv(n,t,e,i,r){const s=En[8],o=st(s.x,Yt(t),-t+s.z);let a=147;const c=()=>(a=a*16807%2147483647)/2147483647;cv(n,o,c);const f=rv(n,o,r);fv(o,c,i,f),av(n,o,e,f,ov(c,o,i))}function fv(n,t,e,i){const r=(h,x,y)=>st(n.x+h,n.y-y,n.z+x),s=h=>16.6*(1-h)**.81+.26,o=h=>25.6-54*h,a=new Ve(1,1,12,4).translate(.48,0,0),c=a.attributes.position;for(let h=0;h<c.count;h++){const x=c.getX(h);c.setY(h,c.getY(h)-.088*B(mt*x)),c.setZ(h,.076*B(mt*x)+.09*c.getY(h)*Y(5*x))}const f=xe(16777215,{map:re.branch,alphaTest:.38,side:ce,fog:!1});f.onBeforeCompile=h=>{h.uniforms.heads=i.heads,h.uniforms.origin={value:n},h.vertexShader=`uniform vec3 origin; varying vec3 branchPos; varying float exposure;
`+h.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   branchPos=(instanceMatrix*vec4(position,1.)).xyz-origin;
   // Separate the darker branch bases from the light-catching tips.
   vec3 axis=normalize(instanceMatrix[0].xyz);
   exposure=.66+.43*position.x-.33*axis.x-.26*axis.z;
  `),h.fragmentShader=Ac+`varying vec3 branchPos; varying float exposure;
`+h.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   float lum=dot(diffuseColor.rgb,vec3(.27,.61,.12));
   float top=smoothstep(-6.4,-1.2,branchPos.y);
   float light=lamplight(branchPos);
   float green=pow(lum,.66)*exposure*(.34+1.08*top);
   diffuseColor.rgb=vec3(.0005,.006,.011)+green*mix(vec3(.015,.115,.16),vec3(.057,.329,.189),top);
   diffuseColor.rgb+=vec3(1.,.53,.078)*light*(.28+2.35*green);
  `)};const u=xe(4798241,{fog:!1});It(r(0,28,5.6),r(0,-29,3.1),.35,u);for(let h=0;h<30;h++){const x=h/30;for(const y of[-1,1]){const _=o(x)+.74*(t()-.5),R=s(x)*(.83+.25*t())*(.95+.12*Y(h*1.76));for(let w=0;w<4;w++){const C=.19+.314*w+t()*.18,E=R*(1.03-w*.13),M=6.44-.96*w-1.36*x,S=y===1?-C:mt+C,b=new Dt(.86,.94,1).multiplyScalar(.38+.12*w+.35*t());V(a,f,...r(0,_,M).toArray(),E,E*.46,E*.75,[-mt/2,0,S],b);for(let A=0;A<8;A++){const T=.19+A*.104,D=r(y*E*T*Y(C),_+E*T*B(C),M-.14-.78*T+.29*B(h*1.7+A)),F=(.18+t()*.24)*E+.65,U=S+y*(A%2?.51:-.59)+t()*.32,O=b.clone().multiplyScalar(.92+t()*.87);V(a,f,...D.toArray(),F,.59*F,F,[-mt/2+.49*(t()-.5),.13*B(A),U],O)}}}}const p=xe(11299368,{fog:!1}),l=Pt(16761442,{metalness:.53,roughness:.21,emissive:8999187,fog:!1}),m=Pt(11212577,{metalness:.32,roughness:.19,emissive:5376261,fog:!1});for(const h of[m,l])h.onBeforeCompile=x=>{x.uniforms.heads=i.heads,x.uniforms.origin={value:n},x.vertexShader=`uniform vec3 origin; varying vec3 globe;
`+x.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    globe=(instanceMatrix*vec4(position,1.)).xyz-origin;
   `),x.fragmentShader=Ac+`varying vec3 globe;
`+x.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 L=normalize(vec3(-.48,.73,.61));
    float spec=pow(max(0.,dot(reflect(-normalize(vViewPosition),normal),L)),14.);
    outgoingLight+=vec3(1.,.8,.41)*spec*1.74;
    outgoingLight+=vec3(1.,.49,.08)*lamplight(globe)*(.61+2.*spec);
    #include <opaque_fragment>
   `)};for(let h=0;h<7;h++){const x=.023+.137*h,y=s(x)*.94,_=R=>r((R*2-1)*y,o(x)+y*(.26*B(R*mt)+.049*B(R*mt*3+h)),1.55+2.04*(2*R-1)**2);for(let R=0;R<60;R++){const w=_(R/60);if(It(w,_((R+1)/60),.043,p),R%3===0&&V(fe,l,...w.toArray(),.09,.09,.09),R%9===4){const C=.19+.32*t();V(fe,t()<.38?m:l,w.x,w.y,w.z+C,C,C,C),e(w.x-.32*C,w.y+.88*C,w.z+C*.67,.92,16769696)}}}for(let h=0;h<242;h++){const x=t()*.93,y=s(x),_=.09+t()**2*.28,R=r((2*t()-1)*y,o(x)+t()*3,1.36+t()*1.48);V(fe,h%4?l:m,...R.toArray(),_,_,_),h%4&&e(R.x,R.y+_,R.z,.53+t()*.52,16760667)}const g=r(0,-30.55,1.18),v=new fr,d=xe(new Dt(3.5,1.42,.31),{fog:!1});for(let h=0;h<12;h++){const x=h*mt/6,y=h%3===0?2.76:h%2?1.71:1.37;V(v,d,g.x+B(x)*y*.48,g.y,g.z+Y(x)*y*.48,.119,.13,y*.54,x)}e(...g.toArray(),13.7,16760137,-4)}function uv(n,t){const e=new Ve(1,1,6,3).translate(.48,0,0),i=e.attributes.position;for(let u=0;u<i.count;u++){const p=i.getX(u);i.setZ(u,.042*B(8*p)-.1*B(mt*p)-.28*Math.abs(i.getY(u)))}const r=xe(16777215,{map:re.branch,alphaTest:.46,side:ce,fog:!1}),s=xe(2371908),o=new Cn(.14,1,1,7);let a=3691;const c=()=>(a=a*16807%2147483647)/2147483647,f=[];for(let u=0;u<450;u++){const p=u*2.4,l=44.5+c()*46,m=l*B(p),g=l*Y(p);if(Math.abs(m)<25||m>0&&m<37&&g<0||g<-72||g>93)continue;const v=6.5+c()**1.1*16.7;if(f.some(([x,y,_])=>Math.hypot(m-x,g-y)<.28*(v+_)))continue;f.push([m,g,v]);const d=Pe(m,g-n)-.5;t(m,n-g,v,1.53,.79),V(o,s,m,d+.48*v,g-n,.022*v,v,.022*v);const h=v<9?80:127;for(let x=0;x<h;x++){const y=x/h,_=x*2.399+c()*.36,R=v*(.325-.298*y)*(.8+.44*c()),w=(.15+1.09*y+.29*c())*(.9+.62*Y(_-.81)),C=new Dt(.64,.83,1.16).multiplyScalar(w),E=[-1.1-.21*c(),_,-.42+.57*y,"YZX"];V(e,r,m,d+v*(.15+.85*y),g-n,R,R*.61,R*.52,E,C)}}}function hv(){const n=Pt(8737081,{map:re.chalet,bumpMap:re.chalet,bumpScale:.14}),t=Pt(4860453,{map:re.bark}),e=Pt(3287083,{metalness:.32,roughness:.37}),i=Pt(11871255,{roughness:.55}),r=Pt(15595263,{normalMap:re.snowNormals}),s=xe(new Dt(3.7,1.52,.42)),o=new ks(1,1),a=Pt(7499632,{map:re.alpine,normalMap:re.alpineNormals}),c=Pt(9883360,{roughness:.32,metalness:.19,normalMap:re.snowNormals}),f=Pt(5652785);for(const p of[e,n,t,i,s,r,f])Pu(p);function u(p,l,m){const{x:g,y:v,z:d}=p,h=l;V(ie,e,g,v+.09*h,d,.21*h,.18*h,.21*h),V(ie,s,g,v+.46*h,d,.151*h,.56*h,.151*h);for(let x=0;x<4;x++)V(ie,e,g+.152*h*B(x*mt/2),v+.46*h,d+.152*h*Y(x*mt/2),.019*h,.56*h,.019*h);V(ie,e,g,v+.78*h,d,.26*h,.12*h,.26*h),V(fe,r,g,v+.85*h,d,.24*h,.12*h,.24*h),m(g,v+.52*h,d,4.2*h,16750126)}return(p,l)=>{const m=p*ke,g=(v,d,h)=>{const x=m+v,y=ne(x)+d*h;return st(y,Pe(y,-x),-x)};if(p===0||p===6){const v=p===6,[d,h]=Co[p],x=h-d;for(const y of[-1,1]){const _=(R,w=0)=>g(R,y,5.57).add(st(0,w,0));for(let R=0;R<=x;R++){const w=d+R,C=_(w);if(y===1&&R%2===0&&It(_(w,-1.68),g(w,-1,5.57).add(st(0,-1.68,0)),.22,t),R%6===0&&R+6<=x&&(It(_(w,-4),_(w+6,-.46),.134,n),It(_(w,-.46),_(w+6,-4),.134,n)),R%3===0&&(It(_(w,-.89),_(w,1.08),.152,t),V(ie,e,C.x,C.y+.92,C.z,.159,.103,.159),R%9===0?u(_(w,1.09),.87,l):V(fe,r,C.x,C.y+1.09,C.z,.19,.089,.19),R%6===0&&It(_(w,-.4),_(w,v?-26:-13),.29,t)),R===x)break;if(It(_(w,-.32),_(w+1,-.32),.35,t),It(_(w,.92),_(w+1,.92),.093,n),It(_(w,1),_(w+1,1),.061,r),v||It(_(w,.35),_(w+1,.35),.071,n),R%3===0){if(v)for(const M of[0,1])It(_(w,.14+.7*M),_(w+3,.84-.7*M),.048,t);for(let M=0;M<10;M++){const S=A=>_(w+A*3,.87-(v?.22:.45)*B(mt*A)),b=S(M/10);It(b,S((M+1)/10),.014,f),M%2===0&&l(b.x,b.y-.02,b.z,v?1.05:.62,16755766)}}const E=_(w,-.13);V(Bt,n,E.x,E.y,E.z,.78,.27,1.14)}}if(!v)for(let y=0;y<48;y++){const _=m+57+y;V(Bt,c,ne(_),Yt(_)-8.5,-_,35,.4,1.14)}}if([1,3,4,7,8,9].includes(p))for(let v=0;v<206;v++){const d=18+v*31.73%165,h=v%2?1:-1,x=.22+Math.pow(.5+.5*Y(v*47.33),2)*(p===3?1.77:p===7?1.04:.77);if(p===3&&h<0&&v%3!==1||p===9&&h>0||p===4&&v%4!==0)continue;const y=p===8?14+3*B(.09*d)+1.9*Y(v):Math.max(6.45,Dc(m+d))+.71+4.8*(.5+.5*Y(v*3.24)),{x:_,y:R,z:w}=g(d,h,y),C=p===7||p===8?c:a,E=p===7?1.7*x:.61*x;V(o,C,_,R-.04,w,x*1.32,E,x,v),V(o,r,_,R+E*.68,w,x*1.24,E*.48,x,[.21*B(v*2.8),v,.19*Y(v)])}if(p===2||p===5||p===10){const v=p===5;for(const d of[-1,1]){const h=(x,y)=>{for(let _=x;_<=y;_+=4){const R=g(_,d,v?6.55:7.26);if(It(R.clone().add(st(0,-.53,0)),R.clone().add(st(0,1.14,0)),.124,v?i:n),v&&_%12===0?u(R.clone().add(st(0,1.14,0)),1,l):V(fe,r,R.x,R.y+1.16,R.z,.16,.09,.16),_===y)break;for(const w of[.49,.94])for(let C=0;C<2;C++){const E=M=>g(_+2*M,d,v?6.55:7.26).add(st(0,w,0));It(E(C),E(C+1),.081,n),w>.8&&It(E(C).add(st(0,.073,0)),E(C+1).add(st(0,.073,0)),.045,r)}}};v&&(h(24,100),h(160,184)),p===2&&d===1&&h(32,156),p===10&&d===-1&&h(36,176)}}}}function dv(){const n=document.createElement("canvas");n.width=768,n.height=4096;const t=n.getContext("2d");t.fillStyle="white",t.fillRect(0,0,768,4096);const e=new Yc(n);e.wrapT=sr,e.anisotropy=4,t.translate(384,0),t.scale(768/150,4096/2200);function i(r,s,o,a=1,c=.43){if(Math.abs(r)>70)return;const f=u=>{t.save(),t.translate(r,u),t.rotate(-.59);const p=o*.31*a,l=t.createRadialGradient(0,0,0,0,0,p);l.addColorStop(0,"#10141fe0"),l.addColorStop(.48,"#23283677"),l.addColorStop(1,"#00000000"),t.fillStyle=l,t.fillRect(-p,-p,2*p,2*p),t.fillStyle="rgba(6,13,38,"+c+")",t.beginPath(),t.moveTo(0,0);for(const m of[-1,1])for(let g=0;g<40;g++){const v=m<0?g/39:1-g/39;t.lineTo(o*(.11+1.6*v),m*o*a*(1-v)*(.138+.048*B(4.7*g+r)+.025*Y(g*3.7)))}t.closePath(),t.fill(),t.restore()};f(s),s<140&&f(s+2200),s>2060&&f(s-2200)}return{atlas:e,shadow:i}}function Af(n,t,e=0){const i=Pt(16251647,{roughness:.79,vertexColors:!0,normalMap:re.snowNormals,normalScale:new Ct(.68,.68)}),r=tn(512,(s,o)=>{const a=s.createImageData(o,o);let c=77;for(let f=0;f<a.data.length;f+=4)c=c*16807%2147483647,a.data[f]=a.data[f+1]=a.data[f+2]=c%256,a.data[f+3]=255;s.putImageData(a,0,0)});return i.customProgramCacheKey=()=>e?"lakeshore":"powder",i.onBeforeCompile=s=>{Object.assign(s.uniforms,{grain:{value:r},aoMapLong:{value:n},powder:{value:re.snowColor},twilight:t}),s.vertexShader=`varying vec3 terrain;varying float edge;attribute float lane;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
terrain=position;edge=lane;`),s.fragmentShader=`varying vec3 terrain;varying float edge;uniform sampler2D grain,aoMapLong,powder;uniform float twilight;
`+s.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=terrain.xz;
   float fleck=texture2D(grain,p*.16).r;
   float broad=texture2D(grain,p*.003).r-.5;
   float ripple=texture2D(grain,vec2(p.x+.7*broad,p.y*.33)*.012).r;
   ${e?`
   vec2 shore=p+vec2(0.,${e.toFixed(1)});
   float radius=length(shore);
   vec2 winds=mat2(.78,-.63,.63,.78)*shore;
   broad=texture2D(grain,winds*vec2(.00018,.00035)).r-.5;
   float rough=texture2D(powder,p*.089).r;
   float bank=radius+.36*broad+.23*rough+.055*fleck;
   if(bank<35.55)discard;
   `:""}
   float sunshade=texture2D(aoMapLong,vec2(.5+p.x/150.,1.+p.y/2200.)).r;
   sunshade=mix(1.,sunshade,1.-smoothstep(53.,75.,abs(p.x)));
   float nearTrack=1.-smoothstep(4.4,7.1,abs(edge));
   float comb=edge+.115*sin(.5*p.y)+.014*ripple;
   float stripe=cos(83.*comb)*(1.-smoothstep(.22,2.6,fwidth(comb)*65.));
   float rib=pow(.5+.5*cos(2.1*comb),48.);
   float crust=texture2D(powder,p*.144+.009*broad).r;
   float drift=texture2D(powder,p*.024).r;
   vec3 shade=mix(vec3(.26,.39,.62),vec3(.53,.64,.87),twilight);
   diffuseColor.rgb*=mix(shade,vec3(1.),sunshade);
   diffuseColor.rgb*=mix(vec3(.76,.86,1.),vec3(1.08,1.025,.98),smoothstep(-.44,.42,broad+.14*sin(p.y*.36)));
   diffuseColor.rgb*=.86+.17*crust+.12*drift+.068*broad+.037*(ripple-.5)+.025*sin(6.*p.x+1.27*p.y+3.4*ripple)+.13*(fleck-.5)+nearTrack*(.066*stripe-.078*rib);
   diffuseColor.rgb+=max(0.,fleck-.86)*sunshade*2.;
   float along=-p.y;
   // Paired, weathered carving grooves, with a raised sun-facing lip.
   float path1=1.94*sin(.131*p.y)+.72*sin(p.y*.25);
   float path2=2.4*cos(.093*p.y+1.27)+.58*sin(p.y*.21);
   vec2 rut=abs(vec2(edge-path1,edge-path2))-.167;
   float aa=max(.008,fwidth(edge)*.51);
   vec2 shadow=1.-smoothstep(vec2(.013),vec2(.044+aa),abs(rut));
   vec2 lip=1.-smoothstep(vec2(.018),vec2(.06+aa),abs(rut-.058));
   float relief=(.62+.32*drift)*(1.-smoothstep(.03,.19,aa));
   diffuseColor.rgb+=dot(.108*lip-.217*shadow,vec2(.91,.64))*relief*diffuseColor.rgb;
   float lanterns=(1.-smoothstep(12.,33.,abs(along-${fn(5).toFixed(1)})))*exp(-.052*edge*edge);
   float iceStar=exp(-abs(along-${fn(7).toFixed(1)})*.173-.22*abs(p.x));
   diffuseColor.rgb+=vec3(.76,.113,.016)*lanterns+vec3(.81,.38,.087)*iceStar;
   float cabin=(1.-smoothstep(55.,85.,abs(along-${fn(5).toFixed(1)})))*exp(-.22*abs(abs(edge)-9.));
   ${e?`
   float wash=1.-smoothstep(60.,91.,radius);
   float angle=atan(shore.x,shore.y);
   float side=(fract(angle*43./6.2831853+.5)-.5)*5.28;
   float dist=length(vec2(side,radius-36.15));
   float lipShade=smoothstep(35.5,36.1,bank);
   float sweep=texture2D(powder,winds*vec2(.012,.075)+.13*broad).r;
   float streak=texture2D(grain,winds*vec2(.00052,.0032)+.0004*broad).r;
   float shelter=.19+.81*sunshade;
   diffuseColor.rgb*=mix(vec3(.34,.59,.74),vec3(1.),shelter);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.27,.58,.94)*(.69+.58*sweep+.17*rough+.44*broad+.22*streak)
      *(.53+.47*lipShade),wash);
   diffuseColor.rgb+=vec3(2.6,1.37,.39)*exp(-1.05*dist);
   `:""}
   float fire=(1.-smoothstep(8.,19.,abs(along-${fn(0).toFixed(1)})))*exp(-.36*abs(abs(edge)-6.));
   diffuseColor.rgb+=vec3(1.7,.44,.055)*(cabin+fire)*(.74+.26*cos(along*.449));
  `)},i}function pv(n){const t=hv(),{atlas:e,shadow:i}=dv(),r=Af(e,n),s=jt?Af(e,n,fn(8)-En[8].z):null,o=Pt(15988735,{roughness:.89}),a=Pt(10715493,{map:re.bark}),c=Pt(7813669),f=xe(16777215,{map:re.firs,alphaTest:.64,alphaToCoverage:!0,side:ce}),u=xe(16777215,{map:re.branch,alphaTest:.55,side:ce});for(const v of[f,u])v.onBeforeCompile=d=>{d.uniforms.blueHour=n,d.fragmentShader=`uniform float blueHour;
`+d.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    diffuseColor.rgb*=mix(vec3(1.06,1.,.98),vec3(.126,.189,.33),blueHour);
   `)};const p=cr.clone().translate(.48,0,0),l=[0,1,2].map(v=>{const d=cr.clone().translate(0,.472,0),h=d.attributes.uv;for(let x=0;x<h.count;x++)h.setX(x,(v+.01+h.getX(x)*.98)/3);return d}),m=new Dt;function g(v,d,h,x){if((!x||-d%200<110)&&Math.abs(v-ne(-d))<19||-d>2170&&Math.abs(v)<27)return;const y=hl(v,-d)-.48;(x||Math.abs(v)<47)&&i(v,-d,h);const _=l[Math.floor(j()*3)],R=j()*.7-.35,w=h*(.34+.12*j()),C=m.clone().setRGB(.75,.82,.99).multiplyScalar(.48+j()*.52);if(V(_,f,v,y,d,w,h,1,R,C),!!x){V(_,f,v,y,d,w*.89,h,1,R+1.57,C),V(ie,a,v,y+.39*h,d,h*.009,.75*h,h*.009);for(let E=0;E<62;E++){const M=E/62,S=h*(.202-.185*M)*(.8+.43*j()),b=C.clone().multiplyScalar(.69+.49*M+.3*j());V(p,u,v,y+h*(.129+.873*M),d,S,S*.51,1,[E%2?.54:-.61,E*2.4,-.38+.36*M,"YZX"],b)}}}return(v,d,h)=>{jt||t(d,h);const x=fn(d),y=x-ti,_=ze[d][2],R=jt&&d===8,w=[],C=[],E=[],M=[],S=[],b=[];if(jt)for(let T=-105;T<=105;T++)w.push(T*.89+Math.sign(T)*Math.max(0,qt(T)-92)**2*.55);else for(let T=-90;T<=90;T++)w.push(T*.44+Math.sign(T)*Math.max(0,qt(T)-61)**2*.204);for(let T=0;T<=250;T++){const D=y+T*.8,F=-D,U=Dc(D);for(let O=0;O<w.length;O++){const z=w[O],k=qt(z-ne(D)),G=C.length/3,q=En[d],xt=Math.hypot(z-q.x,D-x+q.z)-q.r;C.push(z,R?Pe(z,F):hl(z,D),F),S.push(z/6,F/6),b.push(jt?xt:z-ne(D));const bt=1-_t(((jt?qt(xt):k)-U+1)/9)*(.2+.08*B(z*.38+F*mt/25))-.23*_t((k-16)/45);M.push(bt*bt,bt*.92+.08,bt*.81+.19),O&&T&&E.push(G-w.length-1,G-w.length,G,G-w.length-1,G,G-1)}}if(!jt&&Co[d]){const[T,D]=Co[d],F=32;for(let U=0;U<=(D-T+5)*2;U++){const O=y+T-2.5+U*.5,z=.32*_t(Math.max(y+T-O,O-y-D)/2.5);for(let k=0;k<=F;k++){const G=(k/F-.5)*11.29,q=ne(O)+G,xt=C.length/3;C.push(q,Pe(q,-O)+.013-z,-O),S.push(q/6,-O/6),b.push(G);const bt=1-.19*_t((qt(G)-4.42)/1.22);M.push(bt,bt,bt),k&&U&&E.push(xt-F-2,xt-F-1,xt,xt-F-2,xt,xt-1)}}}const A=new _e;A.setIndex(E),A.setAttribute("position",new Wt(C,3)),A.setAttribute("color",new Wt(M,3)),A.setAttribute("uv",new Wt(S,2)),A.setAttribute("lane",new Wt(b,1)),A.computeVertexNormals(),Fe(A,R?s:r,v).receiveShadow=!0,[7,8,9,10].includes(d)||i([0,15,-14,14,-14,0,-36][d],x,d===0?66:34,1.9);for(let T=0;T<1840;T++){const D=y+j()*ke,F=(j()-.5)*305,U=F-ne(D),O=D-x,z=En[d];jt&&(Math.abs(F)<28||Math.hypot(F-z.x,O+z.z)<z.r+35)||d===0&&qt(F)<24&&O<0||qt(U)<15||d===6&&qt(U)<21||d===0&&D<112&&D>47&&qt(U)<27||d===1&&qt(O)<96||d===8&&qt(O)<91&&qt(U)<34||(!_||U*_>0)&&O>-98&&O<51&&qt(U)<(d===10?109:39)||d===5&&qt(O)<69&&qt(U)<55||d===9&&U>0&&qt(O)<92&&U<69||d===7&&qt(O)<67&&qt(U)<30||d===6&&O>-104&&O<45&&U<33&&U>0||d===6&&Math.hypot((F+50)/54,(O+16)/61)<1.19||g(F,-D,4+18*j()**1.6,!1)}if(jt){const T=En[d],D=Math.round(T.r*1.1);R&&uv(x-T.z,i);const F=[16758873,16769197,16751689,10941695,16745878,16736309,16759124,11661055,16766075,8978402,16754252][d],U=xe(new Dt(F).multiplyScalar(3));for(let O=0;O<D;O++){const z=O*mt*2/D,k=T.r-(d===6?1.44:2.85),G=T.x+k*B(z),q=-x+T.z+k*Y(z);if(T.passage&&qt(G)<8.2)continue;const xt=Pe(G,q),Q=d===0||d===2||d===5?.97:.44;V(ie,c,G,xt+Q*.38,q,.092,Q*.93,.092),V(ie,U,G,xt+Q,q,.157,.34,.157),V(ie,c,G,xt+Q+.19,q,.216,.06,.216),V(fe,o,G,xt+Q+.22,q,.22,.095,.22),R?h(G,xt+Q+.36,q,5.3,16760148):h(G,xt+Q,q+.13,2.2,F),i(G,-q,1.23)}return}for(const T of[-1,1]){for(let D=1;D<ke;D+=4+j()*7){const F=y+D,U=F-x;d===0&&D<112||d===1&&qt(U)<96||d===8&&qt(U)<91||d===5&&qt(U)<55||(T===_||!_)&&U>-97&&U<41||d===4&&qt(U)<68||d===6&&qt(U)<96||g(ne(F)+T*(10+j()*4),-F,5+j()*13,!0)}for(let D=0;D<ke;D+=20){const F=y+D,U=ne(F)+T*7.4,O=Pe(U,-F);[0,1,5,6,10].includes(d)||d===8&&qt(F-x)<89||d===6&&T<0&&qt(F-x)<80||[1,4,5,7,9].includes(d)&&qt(F-x)<80||(V(ie,c,U,O+.42,-F,.079,1.26,.079),V(ie,c,U,O+.89,-F,.113,.23,.113),i(U,F,1.11),V(ie,o,U,O+1.06,-F,.094,.057,.094),h(U,O+.97,-F,1.04,16759382))}}}}function mv(n,t,e,i,r){const s=new Cn(.82,.56,1.84,8),o=[];for(let f=0;f<s.attributes.position.count;f++)o.push(...s.attributes.position.getY(f)>0?[.91,.023,.003]:[4,1.8,.35]);s.setAttribute("color",new Wt(o,3));const a=new Os(s,xe(16777215,{vertexColors:!0}),92);a.frustumCulled=!1,n.add(a);const c=new Oe;r.push((f,u)=>{if(a.visible=Math.abs(f)<160,!a.visible)return;const p=14*_t((f+112)/97);for(let l=0;l<a.count;l++){const m=l%2?1:-1,g=(l*7.131+u*(.91+.35*B(l))+p)%54;c.position.set(t+m*(15+32*B(l*7)**2+4*B(u*.32+l)),e+3+g,i+32*B(l*9.36)),c.rotation.set(.12*Y(l+u),l,.16*B(l+u)),c.scale.setScalar((.23+.62*Y(l)**2)*_t(g/5)*_t((54-g)/8)),c.updateMatrix(),a.setMatrixAt(l,c.matrix)}a.instanceMatrix.needsUpdate=!0})}function gv(n,t,e,i,r){const s=-i,o=Yt(i);t===5&&mv(n,e,o,s,r);const a=[48,32,37,38,32,40,37,31,61,37,60][t],c=[19,3,2,3,2,0,-1,38,0,4,0][t],f=[26,14,14,14,15,16,13,16,13,17,48][t],u=[16755254,16764792,16749099,10087167,16737924,16755251,16758859,16764262,16763235,8781786,16753731][t],p=[],l=[];for(let x=0;x<(t===10?2400:1280);x++){const y=x*2.39996323,_=x*.61809%1,R=B(47.6*x),w=Y(4.7*x);if(t===10){const C=x%4,E=st(B(y)*Y(x*1.34),B(x*1.34),Y(y)*Y(x*1.34)).multiplyScalar(13+6*w);p.push(...E.toArray()),l.push(C,_,R)}else p.push(0,0,0),l.push(_,R,w)}const m=new _e;m.setAttribute("position",new Wt(p,3)),m.setAttribute("seed",new Wt(l,3));const g={value:0},v={value:0},d=new He({uniforms:{time:g,approach:v,tint:{value:new Dt(u)},height:{value:a},radius:{value:f}},defines:{TREE:t},blending:ei,transparent:!0,depthWrite:!1,vertexShader:`
   uniform float time,approach,height,radius;
   attribute vec3 seed;
   varying float power;
   void main(){
    vec3 p;
    #if TREE == 10
     float age=fract(.284*time+seed.x*.31+.051*seed.z);
     float signX=mod(seed.x,2.)*2.-1.;
     p=vec3(-78.+signX*(30.+seed.x*7.),54.+seed.x*5.,-32.-seed.x*6.);
     p+=position*(1.-exp(-age*5.));
     p.y-=16.*age*age;
     power=(1.-smoothstep(.34,.96,age))*(1.+seed.y);
    #else
     float f=fract(seed.x+time*.086+approach*.42);
     float a=f*15.708+time*.65+seed.y*.44;
     float r=radius*pow(1.-f,.79)+2.2+seed.z;
     power=smoothstep(0.,.09,f)*(1.-smoothstep(.91,1.,f));
     #if TREE == 3
      float rr=radius*f+seed.y*1.4;
      p=vec3(rr*sin(seed.x*620.),height*(1.-f),rr*cos(seed.x*620.));
     #elif TREE == 8
      p=vec3(r*sin(a),-9.5+f*10.,43.-height*f);
     #elif TREE == 7
      p=vec3(r*sin(a+seed.z),-height*f+seed.y*2.,r*cos(a+seed.z));
     #elif TREE == 4 || TREE == 1 || TREE == 2
      a=seed.x*390.+time*.24;
      p=vec3(r*sin(a),height*f+seed.z*5.,r*cos(a));
     #elif TREE == 6
      a=seed.x*310.+time*.1;
      p=vec3((r+9.)*sin(a),height*pow(f,4.)+seed.y*2.,(r+9.)*cos(a));
     #elif TREE == 9
      a=f*34.5575+time*.19;
      p=vec3(r*sin(a),height*f+seed.z,r*cos(a));
     #else
      p=vec3(r*sin(a),height*f+seed.y*1.53,r*cos(a));
     #endif
    #endif
    power*=.41+.59*pow(.5+.5*cos(seed.y*145.+time*4.),4.);
    #if TREE != 10
     power*=.54;
    #endif
    power*=smoothstep(0.,.34,approach);
    vec4 pos=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*pos;
    gl_PointSize=clamp((4.+10.*power)*58./max(1.,-pos.z),2.,54.);
   }`,fragmentShader:`uniform vec3 tint;varying float power;
   void main(){
    float a=length(gl_PointCoord-.5);
    gl_FragColor=vec4(power*(tint*1.73*exp(-8.*a)+vec3(3.4)*exp(-30.*a)),1.);
   }`}),h=new Mi(m,d);h.position.set(t===10?0:e,o+c,s),h.frustumCulled=!1,n.add(h),r.push((x,y)=>{g.value=y,v.value=_t((x+131)/103),h.visible=x>-131&&x<104})}const ws=mt*2,qn=Pt(16765317,{metalness:.72,roughness:.21,emissive:6367232}),vv=new Ho(.119,.021,6,18),xv=new Vs(1,36,24),Cf=new fr(1),el=new Cn(.17,.23,.2,32,3,!0),as=el.attributes.position;for(let n=0;n<as.count;n++){const t=n%2===0?1:.84;as.setXYZ(n,as.getX(n)*t,as.getY(n)+(n>98&&t===1?-.055:0),as.getZ(n)*t)}el.computeVertexNormals();function _v(n,t){n.fillStyle="black",n.fillRect(0,0,t,t),n.scale(1,2),n.translate(0,t/4),n.strokeStyle=n.fillStyle="#fff";for(const e of[-1,1]){n.fillRect(0,e*88-2,t,4),n.fillRect(0,e*100-1,t,2),n.lineWidth=2;for(let i=0;i<96;i++){const r=i*t/96;n.beginPath(),n.arc(r,e*(73-17*Y(r*ws*6/t)),i%3?1.7:3.3,0,ws),n.fill()}}for(let e=0;e<12;e++){n.save(),n.translate((e+.5)*t/12,0);const i=e%2===0;n.scale(i?1:.57,i?1:.57),n.lineWidth=4,n.lineCap="round";for(let r=0;r<6;r++){n.rotate(mt/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,52);for(const s of[19,32])n.moveTo(-11,s+10),n.lineTo(0,s),n.lineTo(11,s+10);n.moveTo(0,21),n.lineTo(10,6),n.lineTo(18,10),n.stroke(),n.beginPath(),n.arc(0,56,3,0,ws),n.fill()}n.restore()}}function Rf(n,t){const e=new Kc({color:t,metalness:.48,roughness:.19,clearcoat:1,clearcoatRoughness:.095,bumpMap:n,bumpScale:.007});return e.onBeforeCompile=i=>{i.uniforms.snowSky={value:re.mountain},i.fragmentShader=`uniform sampler2D snowSky;
`+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float gilt=texture2D(bumpMap,vBumpMapUv).r;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.67,.21),gilt);
    totalEmissiveRadiance+=.105*diffuseColor.rgb+vec3(.28,.13,.01)*gilt;
   `).replace("#include <opaque_fragment>",`
    vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    vec2 uvS=vec2(.44+atan(r.x,-r.z)/3.14159,.403+.92*asin(clamp(r.y,-1.,1.)));
    vec3 sky=texture2D(snowSky,vec2(uvS.x,clamp(uvS.y,.025,.98))).rgb;
    vec2 grid=vec2(30.*uvS.x,6.*r.y+sin(53.*uvS.x));
    float d=length(fract(grid)-.5);
    float light=(exp(-d*d*195.)+.09*exp(-d*d*23.))*(1.-smoothstep(.08,.58,abs(r.y)));
    float fres=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
    outgoingLight+=sky*(.09+.42*fres+.39*diffuseColor.rgb)
                 +vec3(1.9,.84,.22)*light;
    #include <opaque_fragment>
   `)},e}function yv(){const n=tn(1024,_v),t=Rf(n,12846110),e=Rf(n,16758594),i=tn(256,(s,o)=>{const a=s.createLinearGradient(0,0,o,0);for(const[c,f]of[[0,"#50111a"],[.06,"#ac0714"],[.26,"#fa2439"],[.52,"#9a0313"],[.86,"#de0517"],[1,"#510315"]])a.addColorStop(c,f);s.fillStyle=a,s.fillRect(0,0,o,o);for(const c of[5,20,234,245]){s.fillStyle="#ffcf71",s.fillRect(c,0,c===5||c===245?6:2,o);for(let f=0;f<o;f+=8)s.fillStyle="#ffe7ae",s.fillRect(c,f,4,3)}s.fillStyle="#38051040";for(let c=0;c<o;c+=3)s.fillRect(0,c,o,1)});i.colorSpace=$e;const r=new Kc({map:i,roughness:.49,sheen:.75,sheenColor:16742737,side:ce,emissiveMap:i,emissive:9263427});return function(o,a,c,f,u,p){const l=o===0,m=l?6:o===1?4:5;for(let g=0;g<m;g++){const v=(g+.58)/m*.94,d=Math.round((l?11:9)-4*v),h=c(v)*(l?1.035:1.065),x=(l?1.25:.86)*(1-.47*v),y=(_,R=!1)=>{const w=(_+.37*g)*ws/d,C=_-Math.floor(_),E=4*C*(1-C)*(1+.27*B(3*w+.5*g)),M=f*v+1.43*B(3*w+g)+.87*Y(2*w-g);return a(w,h*(1+.038*B(4*w)-.011*E)+(R?.21:0),M-x*(R?.38+3.54*E:2.48*E))};l&&p(_=>y(_*d),x*.69,r,d*40);for(let _=0;_<d*24;_++){const R=_/24,w=y(R,l),C=(R+.37*g)*ws/d;if(It(w,y(R+1/24,l),.021*x,qn),l&&_%2&&V(fe,qn,...w.toArray(),.068*x,.068*x,.068*x),u(...w.toArray(),x*(_%3?1.17:2.2),_%3?16764025:16772012,-2-v),_%12)continue;const E=_%24===0,M=x*(E?.94:.55)*(.89+.17*Y(_*2.3+g)),{x:S,y:b,z:A}=w,T=b-M*(1.95+.52*B(C*4+g));if(It(w,st(S,T+1.25*M,A),.019*x,qn),V(vv,qn,S,T+1.26*M,A,M,M,M,C),V(el,qn,S,T+1.055*M,A,M,M,M,C),V(ie,qn,S,T+1.15*M,A,.182*M,.058*M,.182*M,C),o===1?V(Cf,qn,S,T,A,M*.77,M*1.08,M*.77):V(xv,E&&o!==2?t:e,S,T,A,M,M,M,C+.33*B(_+g)),!l||!E)continue;const D=y(R).add(st(B(C),0,Y(C)).multiplyScalar(.18*x)),F=new _i().setFromAxisAngle(st(0,1,0),C);for(let O=0;O<8;O++){const z=O*mt/4,k=x*(O%2?.31:.47),G=F.clone().multiply(new _i().setFromAxisAngle(st(0,0,1),z)),q=D.clone().add(st(0,k*.57,0).applyQuaternion(G));V(Cf,qn,...q.toArray(),.087*x,k*.75,.14*x,G)}const U=D.clone().addScaledVector(st(B(C),0,Y(C)),.16*x);u(...U.toArray(),2.15*x,16772529,-2-v);for(const O of[-1,1]){const z=y(R+.127*O,!0),k=M*(O<0?.28:.37),G=T+O*.57*M+.23*M*Y(3*C);It(z,st(z.x,G+k,z.z),.013,qn),V(fe,qn,z.x,G,z.z,k,k,k),u(z.x,G+k,z.z,1.34,16761694,-2-v)}}}}}const wn=2*mt,Uu=new Ho(1,.016,6,96),Uo=new fr(1,1),Nn=Pt(15707992,{roughness:.23,metalness:.65,emissive:6301448}),Nu=Pt(7692357,{metalness:.52}),Mv=xe(new Dt(3.6,1.42,.33)),Is=Pt(12839674,{metalness:.31,roughness:.13,emissive:6129819}),xo=Pt(10354706,{metalness:.38,roughness:.23,emissive:3538949}),Fu=new zs(1,1,5,1,!0).translate(0,.5,0).toNonIndexed();Fu.computeVertexNormals();const Sv=Pt(16768917,{metalness:.61,roughness:.16,emissive:10244621});function nl(n,t,e,i=!1){const r=i?Is:Sv,s=st(0,1,0),o=i?14286847:16763234,a=i?Is:Mv;for(let c=-2;c<=2;c++){const f=Math.abs(c)===2?1:8;for(let u=0;u<f;u++){const p=(u+.5*c)*mt/4,l=c*mt/4,m=st(B(p)*Y(l),B(l),Y(p)*Y(l)),g=new _i().setFromUnitVectors(s,m),v=f===1?1.12:c===0?u%2?.78:1:u%2?.53:.75,d=n.clone().addScaledVector(m,t*v),h=n.clone().addScaledVector(m,t*.16),x=t*(f===1?.148:c===0?.117:.104);V(Fu,r,...h.toArray(),x,t*(v-.16),x,g);for(let y=0;y<5;y++){const _=y*wn/5,R=st(B(_)*x,0,Y(_)*x).applyQuaternion(g).add(h);It(R,d,t*.0065,a)}e(...d.toArray(),t*.52,o)}}for(let c=0;c<3;c++)V(Uu,r,...n.toArray(),t*.31,t*.31,t*.31,[0,c*mt/3,0]);V(Uo,a,...n.toArray(),t*.234,t*.234,t*.234),e(n.x,n.y+t*.17,n.z,t*7.5,o,-4)}function bv(n,t){const e=-n,i=Yt(n),r=tn(256,(u,p)=>{const l=u.createLinearGradient(0,0,0,p);for(const[m,g]of[[0,"#410509"],[.17,"#b22418"],[.48,"#fff9bb"],[.78,"#e5461c"],[1,"#720900"]])l.addColorStop(m,g);u.fillStyle=l,u.fillRect(0,0,p,p);for(let m=0;m<6;m++){u.save(),u.translate((m+.5)*p/6,p*.5);for(let g=0;g<5;g++)u.rotate(wn/5),u.beginPath(),u.ellipse(0,13,3.3,10,0,0,wn),u.fillStyle="#902008bb",u.fill(),u.strokeStyle="#ffde8d",u.lineWidth=1.25,u.stroke();u.restore()}for(const m of[26,34,222,230])u.fillStyle="#ffcc71",u.fillRect(0,m,p,3);for(let m=0;m<18;m++)u.fillStyle="#28030469",u.fillRect(0,14*m,256,1.5),u.fillStyle="#ffe49329",u.fillRect(m*14,0,1,256)});r.colorSpace=$e;const s=Pt(16721417,{map:r,emissive:new Dt(1.64,.087,.019),emissiveMap:r,roughness:.86}),o=Pt(16759147,{map:r,emissive:new Dt(2.16,1.13,.41),emissiveMap:r}),a=new zo([[.52,-1],[.82,-.76],[.97,-.4],[1,0],[.97,.4],[.82,.76],[.52,1]].map(u=>new Ct(...u)),20);function c(u,p,l,m){const{x:g,y:v,z:d}=u;V(a,l?o:s,g,v,d,p,.93*p,p);for(const h of[-1,1])V(ie,Nn,g,v+.93*p*h,d,.51*p,.19*p,.51*p);V(ie,xo,g,v-1.28*p,d,.104*p,.53*p,.104*p),t(g+B(m)*p,v,d+Y(m)*p,l?2.9:1.84,l?16763762:16726540)}const f=u=>16.4*(1-u/40)**.84;for(let u=0;u<23;u++){const p=1.35+u*1.66,l=f(p)+.78*Y(u*1.57),m=Math.floor(wn*l/1.68);for(let g=0;g<m;g++){const v=(g+u*.53)*wn/m,d=l*B(v),h=l*Y(v),x=p+Math.max(0,Yt(n-h)-i)*(1-p/40);if(Math.abs(d)<6.85&&x<11.8-4*(d/6.85)**2)continue;const y=st(d,i+x,e+h),_=v+wn/m,R=l*B(_),w=l*Y(_),C=p+Math.max(0,Yt(n-w)-i)*(1-p/40);(Math.abs(R)>=6.85||C>=11.8-4*(R/6.85)**2)&&It(y.clone().add(st(0,.72,0)),st(R,i+C+.72,e+w),.033,Nn),c(y,Math.min(.73,.54+l*.037),g%13===0,v),g%3===0&&It(y,y.clone().add(st(-.5*B(v),1.65,-.5*Y(v))),.047,Nu)}}for(let u=0;u<202;u++){const p=Math.pow(u/202,1.36),l=4.3+p*34.6,m=p*wn*4+.93,g=f(l)+1.47,v=B(m)*g,d=Y(m)*g;if(Math.abs(v)<6.72&&l<12.4-3*(v/6.72)**2)continue;const h=st(v,i+l+.65*B(3*m),e+d);It(h,h.clone().add(st(-B(m)*1.7,0,-Y(m)*1.7)),.04,Nn),c(h,.72,!0,m)}for(let u=-14;u<=14;u+=7){const p=l=>st(6.17*Y(l),Yt(n-u)+3.24+5.8*B(l),e+u);for(let l=0;l<40;l++){const m=p(l*mt/40);It(m,p((l+1)*mt/40),.206,xo),t(m.x,m.y-.08,m.z+.22,1.68,16756811)}for(const l of[-1,1]){const m=p(l===1?0:mt);if(It(m,m.clone().add(st(0,-4.6,0)),.27,xo),It(m,m.clone().add(st(0,-.19,0)),.37,Nn),u<14){It(m,st(6.17*l,Yt(n-u-7)+3.24,e+u+7),.087,xo);for(const g of[.25*mt,.39*mt]){const v=l===1?g:mt-g;It(p(v),st(6.17*Y(v),Yt(n-u-7)+3.24+5.8*B(v),e+u+7),.073,Nn)}for(let g=1;g<=5;g++){const v=Yt(n-u-7*g/6)+3.24;It(st(l*6.17,v-.84,e+u+7*g/6),st(l*6.17,v,e+u+7*g/6),.032,Nn),t(l*6.17,v-.84,e+u+7*g/6,2.2,16757054)}}for(let g=0;g<6;g++)c(st(6.8*l,m.y+g*1.42,e+u),.65,g%3===0,l*mt/2)}}nl(st(0,i+40.4,e),3.05,t)}function wv(n,t,e,i){const r=(o,a,c)=>st(n+a*B(o),t+c,e+a*Y(o)),s=Pt(14482175,{metalness:.36,roughness:.11,emissive:7969709});It(r(0,0,-4),r(0,0,37),.34,s);for(let o=0;o<11;o++){const a=o/11,c=2+3.25*o,f=14.2*(1-a)**.85,u=14+2*(o%2);for(let p=0;p<u;p++){const l=(p+.4*o)*wn/u,m=d=>r(l+.048*B(mt*d),f*d,c+f*(.17*d*d-.16*B(mt*d))+.35*Y(l*3)*d);let g=m(0);for(let d=1;d<=18;d++){const h=d/18,x=m(h);if(It(g,x,.119-.083*h,s),d>4){const y=(.48+2.47*(.5+.5*B(d*2.42+p*3.93)))*(1.1-.43*a);V(Uo,d%3?Is:s,x.x,x.y-y/2,x.z,.081,y/2,.079),d%2===0&&i(...x.toArray(),1.77,d%4?16768688:15202815)}g=x}const v=d=>r(l+wn*d/u,f,c+.17*f+.35*Y((l+wn*d/u)*3)-1.14*B(mt*d));for(let d=0;d<12;d++){const h=v(d/12),x=1.44+.77*B(d*2.17+p);It(h,v((d+1)/12),.032,Nn),i(...h.toArray(),1.38,16764553),d%2===0&&(V(Uo,s,h.x,h.y-x*.5,h.z,.063,x*.52,.063),i(h.x,h.y-x,h.z,1.31,14547711))}}}nl(st(n,t+37.6,e),2.74,i,!0)}function Ev(n,t,e,i,r){const s=r===1?6:r===6?10:7;for(let o=0;o<s;o++){const a=.07+.8*o/s,c=t(a),f=Math.floor(7+5*(1-a)),u=p=>{const l=wn*p+.42*o;return n(l,c*1.014,e*a-(.077*c+.47)*(1-Math.cos(wn*p*f)))};for(let p=0;p<f*18;p++){const l=u(p/(18*f));if(It(l,u((p+1)/(18*f)),.03,Nn),p%2===0&&i(...l.toArray(),r===6?2.36:1.81,16758857),p%18===9){const m=r===1?.42:.26;It(l,l.clone().add(st(0,-.37,0)),.035,Nn),V(fe,r===7?Is:Nn,l.x,l.y-.35-m,l.z,m,m,m),i(l.x,l.y-.44,l.z,1.38,16772269)}}}}function Tv(n,t,e,i){for(const r of[10.3,15.4]){V(Uu,Nn,n,t,e,r,r,r,[mt/2,0,0]);for(let s=0;s<72;s++){const o=s*wn/72,a=st(n+r*B(o),t,e+r*Y(o)),c=1.7+1.31*Y(o*11)+2.2*B(o*4)**2;s%4===0&&It(a,a.clone().add(st(-a.x*.32,7,-(a.z-e)*.32)),.05,Nu),It(a,a.clone().add(st(0,-c,0)),.036,Nn),V(Uo,Is,a.x,a.y-c-.46,a.z,.14,.74,.14),i(a.x,a.y-c,a.z,2.32,16759385)}}}function il(n){return()=>(n=n*16807%2147483647,n/2147483647)}function ki(n,t,e,i){const r=new Os(t,e,i);r.instanceMatrix.setUsage(Gh),r.frustumCulled=!1,n.add(r);const s=new Oe;return(o,a,c,f,u,p,l,m=0,g=0,v=0)=>{s.position.set(a,c,f),s.scale.set(u,p,l),s.rotation.set(m,g,v),s.updateMatrix(),r.setMatrixAt(o,s.matrix),o===i-1&&(r.instanceMatrix.needsUpdate=!0)}}function Av(n,t,e){const i=il(225),r=new Ve(1,1,5,6),s=r.attributes.position,o=[];for(let l=0;l<s.count;l++){const m=s.getX(l),g=s.getY(l)+.5;s.setXYZ(l,m*(.22+.81*Math.sin(2.54*g)),g-.5-m*m*.42,m*m*.77+.46*g*g-.31*g),o.push(.49+g*.76,.22+g*.86,.24+.76*g)}r.setAttribute("color",new Wt(o,3)),r.computeVertexNormals();const a=Pt(16777215,{roughness:.63,side:ce,vertexColors:!0,emissive:2555911}),c=new Os(r,a,1620),f=[13370661,16586040,16463441,12125207,15402021,16745360].map(l=>new Dt(l)),u=Array.from({length:c.count},(l,m)=>{const g=jt?t-44+i()*88:t-96+i()*153;return c.setColorAt(m,f[Math.floor(i()*f.length)]),[jt?-14+78*(i()-.5):ne(g)+30*(i()-.5),Yt(g),-g,i(),.037+i()*.042,i()*6.28,.093+.13*i()]});c.frustumCulled=!1,n.add(c);const p=new Oe;e.push((l,m)=>{if(Math.abs(l)>170){c.visible=!1;return}c.visible=!0;for(let g=0;g<u.length;g++){const[v,d,h,x,y,_,R]=u[g],w=(x+y*m)%1,C=_+m*(.69+4*y),E=R*_t(w*9)*_t((1-w)*10);p.position.set(v+1.33*B(C)+5*w-2.5,d+13*(1-w)+.19*Y(2.1*C),h+1.8*Y(C*.73)),p.rotation.set(C*.74+B(3*C),C*.48+_,_+.93*Y(2*C)),p.scale.set(E*.81,E,E),p.updateMatrix(),c.setMatrixAt(g,p.matrix)}c.instanceMatrix.needsUpdate=!0})}let La;function Cv(){return La||(La=tn(128,(n,t)=>{const e=il(37);for(let i=0;i<125;i++){const r=e()*mt*2,s=33*e(),o=t/2+Y(r)*s,a=t/2+B(r)*s,c=n.createRadialGradient(o,a,0,o,a,8+e()*20);c.addColorStop(0,"rgba(255,255,255,.18)"),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.fillRect(0,0,t,t)}})),La}function Cc(n,t,e,i){const r=e==="spray",s=e==="train",o=r?22:s?36:12,a=xe(r?12970239:13158878,{map:Cv(),transparent:!0,depthWrite:!1,opacity:r?.19:s?.34:.23,side:ce});a.forceSinglePass=!0;const c=ki(n,new Ve,a,t.length*o);i.push((f,u)=>{Math.abs(f)>183||t.forEach(({x:p,y:l,z:m},g)=>{for(let v=0;v<o;v++){const d=g*o+v,h=(u*(s?.33:r?.21:.112)+v/o+g*.43)%1,x=r?4.3:s?6:10,y=(.6+(r?10:s?6:7)*Math.sqrt(h))*_t(2.2*(1-h));c(d,p+h*(s?-19:r?-6:5)+h*B(d*6.18+u),l+x*h,m+h*2*Y(d*.51),y,y,1,0,s?0:.48*B(d),d+h)}})})}function Pf(n,t,e,i,r){const s=!r,o=ki(n,r||ie,i,t.length),a=ki(n,fe,xe(s?11141110:16758356),t.length),c=ki(n,ie,i,t.length);e.push((f,u)=>{Math.abs(f)>174||t.forEach(({x:p,y:l,z:m,length:g},v)=>{const d=.14*B(u*2.2+m*.13)+.073*Y(3.1*u+v*.67),h=Y(d),x=B(d),y=s?g*.5+.39:1.06,_=s?.09:1.1,R=s?g+.39:1.51;c(v,p+.22*x,l-.22*h,m,.018,.46,.018,0,0,d),o(v,p+y*x,l-y*h,m,_,s?g:_,_,0,0,d),a(v,p+R*x,l-R*h,m,.116,.146,.116)})})}function Rv(n,t,e){const i=new _e;i.setAttribute("position",new Wt([0,0,0,-.55,.14,.04,-1.31,.05,.27,-.61,-.04,.32,0,0,.26],3)),i.setIndex([0,1,3,1,2,3,0,3,4]);const r=ki(n,i,xe(4798531,{side:ce}),18);e.push((s,o)=>{const a=o*.066;for(let c=0;c<9;c++){const f=Math.ceil(c/2),u=74*B(a)-f*3.8*Y(a),p=-t-33+36*Y(a)+(c%2?1:-1)*f*3.4,l=Yt(t)+26+B(c*2.36)+4*B(a*2)-f*.76,m=.13+.62*B(8.2*o+c)*_t(1.9*Y(o*1.51+c*.58));for(let g=0;g<=1;g++)r(c*2+g,u,l,p,g?1:-1,1,1,0,a-mt/2,g?-m:m)}})}function Pv(n,t,e){const r=Yt(t)-4,s=ki(n,ie,Pt(7614754),52),o=ki(n,ie,xe(new Dt(3,1.12,.19)),52),a=ki(n,new Jc(.973,1,32),xe(16764290,{transparent:!0,opacity:.27,depthWrite:!1}),52);e.push((c,f)=>{if(!(Math.abs(c)>180))for(let u=0;u<52;u++){const p=u*2.39996,l=14+12*(.5+.5*B(u*4.757)),m=(f*.36+u*.73)%1,g=-37+l*Y(p)+.57*B(f*.4+u),v=-t+l*B(p)+.81*Y(f*.29+u),d=r+.082+.036*B(u+f*2),h=.35+.035*Y(f*5+u);s(u,g,d,v,.33,.14,.33,0,p,.061*B(u+f)),o(u,g,d+.22,v,.166,h,.166);const x=.23+m*1.31;a(u,g,r+.03,v,x,x,1,-mt/2)}})}function Lv(n,t,e,i){const r={0:850,3:510,7:620,8:460,10:1350}[t];if(!r)return;const s=il(975+t),o=new _e,a=new dn(new Float32Array(r*3),3),c=new dn(new Float32Array(r),1),f=Array.from({length:r},()=>[s(),s(),s(),s()]);o.setAttribute("position",a),o.setAttribute("intensity",c);const u=new He({transparent:!0,depthWrite:!1,blending:ei,uniforms:{tint:{value:new Dt([16769459,0,0,12840191,0,0,0,7004159,7855598,0,16756033][t])},size:{value:t===10?760:t===8?183:196}},vertexShader:`attribute float intensity;varying float light;uniform float size;
   void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
    light=intensity*smoothstep(1.,5.,-p.z)*(1.-smoothstep(125.,215.,-p.z));
    gl_PointSize=clamp(size*projectionMatrix[1].y/max(1.,-p.z),1.4,42.);}`,fragmentShader:`varying float light;uniform vec3 tint;
   void main(){float r=length(gl_PointCoord-.5);
    float glow=exp(-11.*r)+.13*exp(-6.*r);
    ${t===8?"glow=.42*exp(-abs(r-.28)*32.)+.1*glow;":""}
    gl_FragColor=vec4(tint*glow*light,1.);}`}),p=new Mi(o,u);p.frustumCulled=!1,n.add(p);const l=Yt(e);i.push((m,g)=>{if(p.visible=Math.abs(m)<174,!!p.visible){for(let v=0;v<r;v++){const[d,h,x,y]=f[v],_=(g*(.1+.093*x)+d)%1,R=h*6.283,w=_t(_*8)*_t(6*(1-_));let C=w;if(t===0){const E=(g*.26+Math.floor(v/85)*.314+x*.17)%1,M=Math.floor(v/85)*2.4;a.setXYZ(v,15*B(M)+5*(h-.5)+3*E,l+22*(1-E*E)+2*y,-e+15*Y(M)+6*(d-.5)),C=1.4*B(mt*E)}else if(t===3)a.setXYZ(v,7+16*h-6*_,l+2+x*31,-e+45*y-7+B(g+R)),C=w*(.31+8*Math.pow(Math.max(0,Y(g*3+R*17)),32));else if(t===7){const E=e+112*h-64;a.setXYZ(v,ne(E)+(x-.5)*25,Yt(E)+36*(1-_*_),-E),C=w*(.57+1.8*y)}else if(t===8){const E=e-57+h*83;a.setXYZ(v,16*(x-.5)+.22*B(R+g),Yt(E)-.16-5*(1-_),-E),C=w*(.59+1.7*y)}else{const E=v%3,M=(g*.177+E*.333)%1,S=M*4.5,b=(1-Math.exp(-S*1.51))*(10+7*d),A=Math.sqrt(1-(x*2-1)**2)*b;a.setXYZ(v,-58-E*27+A*Y(R),l+50+E*7+b*(x*2-1)-S*S*1.82,-e-54+E*38+A*B(R)),C=_t(38*M)*_t(2.4-4*M)*(.66+.66*Y(g*12+y*19))*4.2}c.setX(v,C)}a.needsUpdate=c.needsUpdate=!0}})}function Dv(n,t,e){const i=new Ve(420,198,196,94),r=i.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=t-29+r.getY(o),f=-c,u=2.6*B(a*.095+c*.06)+1.75*B(f*.14-a*.07)+1.6*Y(a*.23+c*.14)+.5*Y(a*.44+c*.35);r.setXYZ(o,a,Yt(c)-(jt?7:4)+u*.88,f)}i.computeVertexNormals();const s=new He({side:ce,depthWrite:!1,transparent:!0,uniforms:{tick:{value:0},start:{value:t}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform float tick,start;
 float h(vec2 a){vec3 b=fract(a.xyx*vec3(.134,.167,.154));b+=dot(b,b.yzx+19.47);return fract((b.x+b.y)*b.z);}
 float value(vec2 p){vec2 n=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(n),h(n+vec2(1,0)),f.x),mix(h(n+vec2(0,1)),h(n+1.),f.x),f.y);}
 float cumulus(vec2 p){
 float r=0.,a=.55;
 for(int j=0;j<6;j++){r+=a*(1.-abs(value(p)*2.-1.));p=mat2(1.67,1.22,-1.22,1.67)*p+.36;a*=.52;}
 return r;}
 void main(){
 vec2 p=w.xz*.042+vec2(tick*.007,0.);
 float v=cumulus(p),lit=cumulus(p+vec2(.07,.1));
 float a=(1.-smoothstep(64.,98.,abs(w.z+start-29.)))*smoothstep(7.,21.,abs(w.x));
 vec3 c=mix(vec3(.23,.14,.33),vec3(1.48,.71,.36),clamp(.18+v*.45+(v-lit)*1.81,0.,1.));
 c=mix(c,vec3(.98,.76,.69),smoothstep(60.,150.,distance(cameraPosition,w))*.92);
 gl_FragColor=vec4(c,a);
 #include <colorspace_fragment>
 }`});Fe(i,s,n),e.push((o,a)=>s.uniforms.tick.value=a)}function Iv(n,t,e,i,r,s){const o=jt?55:42,a=-t-o,c=Yt(t+o)+13,f=Pt(2236194),u=Pt(11146770,{roughness:.37,metalness:.14}),p=xe(16767379),l=21,m=new yi,g=r.clone();g.map=re.alpine.clone(),g.map.repeat.set(3,1);const v=jt?0:ne(t+42);for(let x=-4;x<=4;x++){const y=v+x*l;V(Bt,g,y,c-1,a,l,2,5),V(Bt,s,y,c+.08,a,l,.22,5.13);for(const _ of[-1,1])V(Bt,g,y+_*10,c-12,a,2.12,23,4.76),V(Bt,f,y,c+.41,a+_*1.11,l,.18,.14);for(let _=0;_<34;_++){const R=mt*(_+.5)/34,w=Y(R)*9,C=8*(1-B(R))+.16;V(m,r,y+w,c-1.88-C/2,a,.98,C,4.68),V(m,g,y+Y(R)*9.3,c-10.67+8.17*B(R),a,.93,1.54,4.91,[0,0,R-mt/2])}}An(n);const d=new Kn;n.add(d),d.position.set(0,c+.54,a);for(let x=0;x<5;x++){const y=-x*10.6;V(Bt,f,y,.48,0,10,.57,2.72),V(Bt,u,y,1.84,0,10.28,2.46,2.74),V(Bt,s,y,3.14,0,10.4,.24,2.94);for(let _ of[-1,1]){V(Bt,p,y,1.01,1.39*_,10.1,.093,.04);for(let R=-3;R<=3;R++)V(Bt,f,y+R*1.36,2.15,1.39*_,1.1,1.05,.071),V(Bt,R%3?p:f,y+R*1.36,2.15,1.438*_,.92,.83,.023);for(const R of[-4,-3,3,4])V(ie,f,y+R,.26,_*1.16,.38,.28,.38,[mt/2,0,0])}}V(ie,f,3.4,3.6,0,.42,1.23,.42),An(d);let h;e.push((x,y)=>{x<-165&&(h=void 0),h===void 0&&(h=y-(x+165)/16.2),d.position.x=((y-h)*8.58+60)%265-113}),Cc(d,[st(3.4,4.27,0)],"train",e)}function Uv(n,t,e,i,r,s){const o=Pt(12947813,{map:re.chalet,bumpMap:re.chalet,bumpScale:.14}),a=Pt(4400668),c=[xe(16757059),xe(16764531),xe(16769708),xe(5913650)],f=new Cn(1,1,1,3,1,!1,0);for(let u=-6;u<=5;u++){const p=t+u*14,l=ne(p);for(const m of[-1,1]){if(m===1&&u>=-3&&u<=2)continue;const g=jt?m*(57+j()*6):l+m*(16+j()*6),v=Pe(g,-p)-.32,d=-p,h=4.3+j()*1.21,x=3.6+j()*1.8,y=4.15+j()*2.37,_=Math.atan2(y,h),R=Math.hypot(y,h);V(Bt,o,g,v+x/2-1.2,d,h*2,x+2.4,9),V(f,o,g,v+x+y/3,d,h*1.1547,9,y*.667,[mt/2,0,mt]);for(const w of[-1,1]){const C=g+w*h*.54;V(Bt,a,C,v+x+.45*y,d,R*1.24,.43,10.88,[0,0,-w*_]),V(Bt,i,C,v+x+.45*y+.32,d,R*1.27,.67,11.1,[0,0,-w*_]);for(let E=0;E<=16;E++){const M=E/16,S=g+w*h*1.15*M,b=v+x+y*(1-1.16*M);e(S,b,d+5.56,1.37,16755254),V(fe,i,S,b+.68,d+5.42,.31,.41,.45),E%3===0&&V(ie,c[2],S,b-.28,d+5.5,.018,.26+j()*.63,.024)}for(let E of[-1,1]){const M=g+w*h*.53,S=v+x*.51+E*.49;V(Bt,c[Math.floor(j()*3.22)],M,S,d+4.52,1.56,.91,.09),V(Bt,r,M,S,d+4.63,.068,1.03,.1),V(Bt,r,M,S-.46,d+4.63,1.72,.08,.12)}V(Bt,i,g+w*h*.53,v+x*.51-1.09,d+4.76,1.93,.21,.49),V(Bt,c[1],g-m*h,v+2,d+w*2.47,.09,1.8,1.52),V(Bt,r,g-m*(h+.065),v+2,d+w*2.47,.13,.1,1.66),V(Bt,r,g-m*(h+.065),v+2,d+w*2.47,.13,1.81,.09),V(Bt,i,g-m*(h+.18),v+.97,d+w*2.47,.49,.24,2)}V(Bt,a,g-m*(h+.06),v+1.33,d,.21,3,1.98),V(Bt,c[0],g-m*(h+.19),v+1.98,d,.1,.85,.98),V(Bt,r,g-m*(h+.76),v+3.03,d,1.98,.26,3.64),V(Bt,i,g-m*(h+.76),v+3.3,d,2.16,.29,3.77),V(Bt,a,g,v+x+y*.34,d+4.61,1.85,1.72,.3),V(Bt,c[1],g,v+x+y*.34,d+4.78,1.52,1.42,.09),V(Bt,r,g,v+x+y*.34,d+4.89,.085,1.52,.11),V(Bt,r,g,v+x+y*.34,d+4.89,1.65,.098,.11),V(Bt,r,g+m*2.3,v+x+y-.87,d-.83,1.19,3.86,1.19),s.push(st(g+m*2.3,v+x+y+1.24,d-.83)),V(Bt,i,g+m*2.3,v+x+y+1.11,d-.83,1.31,.25,1.31);for(let w=-4;w<=4;w++)V(Bt,a,g+h*w/4,v+x*.48,d+4.61,.12,x+.16,.15),V(Bt,r,g-m*(h+.05),v+.5*x,d+w*1.1,.12,x,.11)}}for(let u=0;u<115;u++){const p=t+j()*174-106,l=(u%2?1:-1)*(43+j()*66),m=Pe(l,-p);if(jt&&Math.hypot(l,p-t)<53||Math.abs(Pe(l+3,-p)-Pe(l-3,-p))>2.9)continue;const g=1.6+j()*2;V(Bt,o,l,m+1,-p,2*g,5,5.4);for(const v of[-1,1])V(Bt,i,l+v*g*.53,m+4.22,-p,1.78*g,.52,6.8,[0,0,-v*.69]),V(Bt,c[u%3],l+g*v*.53,m+1.66,-p+2.71,.99,1.07,.08),e(l+g*v*.53,m+1.66,-p+2.89,2.91,16757328)}}function Nv(n,t,e,i,r,s,o,a){if(jt){const M=En[10],S=Yt(t),b=(O,z,k=0)=>{const G=(1-z/54)*(31+2*B(7*O+.18*z)+1.1*Y(13*O-.07*z))+k;return st(M.x+G*B(O),S+z,-t+G*Y(O))},A=new Ve(1,1,160,80),T=A.attributes.position;for(let O=0;O<T.count;O++){const z=b((T.getX(O)+.5)*mt*2,(T.getY(O)+.5)*55-1);T.setXYZ(O,z.x,z.y,z.z)}A.computeVertexNormals(),Fe(A,s,n).receiveShadow=!0;const D=cr.clone().translate(0,.5,0),F=D.attributes.uv;for(let O=0;O<F.count;O++)F.setX(O,(1.01+.98*F.getX(O))/3);const U=xe(5466247,{map:re.firs,alphaTest:.48,side:ce});for(let O=0;O<3600;O++){const z=O*2.399963,k=j()*51,G=b(z,k,.32),q=1.2+2.8*j();V(D,U,...G.toArray(),q*.48,q,1,z)}for(let O=0;O<2150;O++){const z=O/2150,k=54*z,G=z*mt*16;i(...b(G,k,2.2).toArray(),O%3?2.3:3.9,O%3?16751409:16768915,10*z),O%2===0&&i(...b(G*7.1,k,1.43).toArray(),2.1,O%7?16759641:16728609)}r(st(M.x,S+55,-t),4.4);return}const c=-82,f=-t-14,u=Yt(t)-5;function p(M,S){const A=46-.57*S-.0039*M*M+2.2*B(M*.12+S*.13)+.64*B(M*.43-S*.25);return st(c+M*Y(1.02)+A*B(1.02),u+S,f-M*B(1.02)+A*Y(1.02))}const l=new Ve(1,1,164,96),m=l.attributes.position,g=[];for(let M=0;M<m.count;M++){const S=m.getX(M)*169,b=m.getY(M)*118+15,A=67-Math.abs(S)*.69+3.21*B(S*.27)+1.6*B(S*.62),T=Math.min(b,A);m.setXYZ(M,...p(S,T).toArray());const D=.62+.11*B(S*.48-b*.46)+.21*Y(S*.17+b*.42);g.push(D*.74,D*.87,D)}l.setAttribute("color",new Wt(g,3)),l.computeVertexNormals();const v=s.clone();v.vertexColors=!0,v.side=ce;const d=Fe(l,v,n);d.receiveShadow=!0;const h=cr.clone().translate(0,.47,0),x=h.attributes.uv;for(let M=0;M<x.count;M++)x.setX(M,(1.01+x.getX(M)*.98)/3);const y=xe(4150892,{map:re.firs,alphaTest:.47,side:ce}),_=M=>.46*(64-M)*B(M*.282+.37),R=(M,S,b,A,T)=>i(...p(M,S).add(st(2.6,.44,1.81)).toArray(),b,T,A);for(let M=0;M<5800;M++){const S=j()*158-79,b=j()*(79-Math.abs(S)*.7)-15;if(Math.abs(S-_(b))<4.3||Math.abs(Math.abs(S)-(64-b)*.68)<3.16)continue;const A=p(S,b),T=1.31+j()*4.9,D=.58+.77*B(M*7.61)**2;V(h,y,...A.toArray(),T*.42,T,1,1.02,new Dt(.82*D,.91*D,D))}for(let M=0;M<460;M++){const S=M/460*64,b=10*S/64,A=_(S);if(M%2===0&&(R(A,S,4.33,b,16755779),R(A+1.86,S,2.26,b,16767892),R(A-1.86,S,1.78,b,16767892)),M%3===0)for(const T of[-1,1])R(T*(64-S)*.68,S,2.62,b,16760677);M%5===0&&R((64-S)*.58*Y(5.719*M),S,1.8+1.6*B(M*.28)**2,b,M%3?16740382:16721936),M%8===0&&R(A+3,S,2.6,b,16732979)}const w=xe(new Dt(2.1,.85,.24));for(let M=-12;M<=12;M++){const S=p(M*4.43,-6+1.87*B(M*6.7)).add(st(2,0,1)),b=1.33+.4*Y(M*3.3);V(Bt,o,S.x,S.y,S.z,b*2.4,2.7,b*2,1.02);for(const A of[-1,1]){const T=S.clone().add(st(Y(1.02)*b*A*.63,1.47,-B(1.02)*b*A*.63));V(Bt,s,...T.toArray(),b*1.75,.29,b*2.45,[0,1.02,-A*.58,"YXZ"]);const D=S.clone().add(st(B(1.02)*b+Y(1.02)*A*.64,.29,Y(1.02)*b-B(1.02)*A*.64));V(Bt,w,...D.toArray(),.6,.67,.1,1.02),i(...D.toArray(),2.82,16757338)}}r(p(0,67).add(st(2,0,1)),3.9);const C=Pt(2106935),E=Pt(1319218,{metalness:.53,roughness:.17});for(let M=0;M<70;M++){const S=t-110+2.45*M;i(ne(S)-6.43,Yt(S)+.69,-S,1.53,16757852)}for(const M of[-1,1]){const S=b=>st(38-117*b+M*2,u+28-9*B(b*mt)+11*b,f+14-70*b);for(let b=0;b<60;b++)It(S(b/60),S((b+1)/60),.042,C);An(n);for(let b=0;b<4;b++){const A=new Kn;n.add(A),V(ie,C,0,-.93,0,.072,2,.072),V(Bt,a,0,-3.33,0,3.33,1.31,2.27,.98),V(Bt,E,0,-2.51,0,3.24,1.41,2.22,.98),V(Bt,s,0,-1.81,0,3.25,.16,2.27,.98);for(let T of[-1,1])for(let D of[-1,1])V(ie,a,T*.88+D*.9,-2.6,-T*1.32+D*.58,.082,1.56,.082);An(A),e.push((T,D)=>A.position.copy(S(((D*.044*M+b*.25+20)%1+1)%1)))}}}function Ou(){const n=[],t=[],e=[],i=[];for(let a=0;a<15;a++){const c=a/14,f=1+.16*B(16*c)+.14*Y(28*c)+.07*B(39*c),u=(.96-.92*c**1.68)*f;for(let p=0;p<9;p++){const l=p*2*mt/9,m=Y(l),g=B(l);n.push(c,.044+.117*u*m-.068*B(3*c)+.016*B(14*c+p),.148*u*g+.025*B(7*c)),i.push(c*4,m*.7+.12*g);const v=(.37+.63*c)*(.84+.16*m);if(e.push(v*.93,v*.96,v),a){const d=a*9+p,h=a*9+(p+1)%9;t.push(d-9,h-9,d,h-9,h,d)}}}const o=new _e;return o.setAttribute("position",new Wt(n,3)),o.setAttribute("color",new Wt(e,3)),o.setAttribute("uv",new Wt(i,2)),o.setIndex(t),o.computeVertexNormals(),o}function Fv(){const n=[],t=[],e=[],i=(l,m,g)=>new H(l,m,g),r=new Dt(1391404),s=new Dt(7968364),o=new Dt(15004671);function a(l,m){n.push(l.x,l.y,l.z),t.push(m.r,m.g,m.b)}function c(l,m,g,v,d){const h=n.length/3;a(l.clone().sub(g),v),a(l.clone().add(g),v),a(m,d),e.push(h,h+1,h+2)}let f=227;const u=()=>(f=f*16807%2147483647)/2147483647;for(let l=-2;l<=2;l++){const m=l*.42,g=1-.26*Math.abs(l),v=h=>i((l===0?0:.49-.15*Math.abs(l))+Y(m)*h*g,.13*h*h-.085*B(mt*h)-.042*Math.abs(l)*h,B(m)*h*g);for(let h=0;h<8;h++){const x=v(h/8),y=v((h+1)/8);c(x,y,i(0,.021-h*.002,0),r,r),c(y,x,i(0,0,.021-h*.002),r,r)}const d=Math.round(g*96);for(let h=0;h<d;h++){const x=(h+u())/d,y=h*2.4+u()*.43,_=v(x),R=Y(y),w=B(y),C=i(.58+.69*x,R-.18+.6*x,w).applyAxisAngle(i(0,1,0),-m),E=i(0,-w,R).applyAxisAngle(i(0,1,0),-m),M=_.clone().addScaledVector(C,.013),S=_.clone().addScaledVector(C,(.09+.073*u())*(1-.48*x)),b=R>.38&&u()<.79,A=b?new Dt(6848915):r,T=(b?o:s).clone().multiplyScalar(.45+.64*u());c(M,S,E.multiplyScalar(b?.022:.012),A,T)}}const p=new _e;return p.setAttribute("position",new Wt(n,3)),p.setAttribute("color",new Wt(t,3)),p.setIndex(e),p.computeVertexNormals(),p}function Ov(){const n=new Cn(.29,1,1,30,18,!0),t=n.attributes.position,e=n.attributes.uv;for(let i=0;i<t.count;i++){const r=t.getY(i)+.5,s=Math.atan2(t.getZ(i),t.getX(i)),o=1+.11*B(6*s+r*4)+.09*Y(13*s-r*3),a=2.18*(1-r)**3-.64*r;t.setXYZ(i,t.getX(i)*o+.155*B(7*r),r,t.getZ(i)*o+a),e.setXY(i,e.getX(i)*1.75,r*2)}return n.computeVertexNormals(),n}class Xo extends un{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new xn;const i=this,r=e.color!==void 0?new Dt(e.color):new Dt(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Xo.ReflectorShader,f=e.multisample!==void 0?e.multisample:4,u=new Di,p=new H,l=new H,m=new H,g=new Ae,v=new H(0,0,-1),d=new Te,h=new H,x=new H,y=new Te,_=new Ae,R=this.camera,w=new ni(s,o,{samples:f,type:Hi}),C=new He({name:c.name!==void 0?c.name:"unspecified",uniforms:fu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=w.texture,C.uniforms.color.value=r,C.uniforms.textureMatrix.value=_,this.material=C,this.onBeforeRender=function(E,M,S){if(l.setFromMatrixPosition(i.matrixWorld),m.setFromMatrixPosition(S.matrixWorld),g.extractRotation(i.matrixWorld),p.set(0,0,1),p.applyMatrix4(g),h.subVectors(l,m),h.dot(p)>0)return;h.reflect(p).negate(),h.add(l),g.extractRotation(S.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(m),x.subVectors(l,v),x.reflect(p).negate(),x.add(l),R.position.copy(h),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(p),R.lookAt(x),R.far=S.far,R.updateMatrixWorld(),R.projectionMatrix.copy(S.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(R.projectionMatrix),_.multiply(R.matrixWorldInverse),_.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(p,l),u.applyMatrix4(R.matrixWorldInverse),d.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const b=R.projectionMatrix;y.x=(Math.sign(d.x)+b.elements[8])/b.elements[0],y.y=(Math.sign(d.y)+b.elements[9])/b.elements[5],y.z=-1,y.w=(1+b.elements[10])/b.elements[14],d.multiplyScalar(2/d.dot(y)),b.elements[2]=d.x,b.elements[6]=d.y,b.elements[10]=d.z+1-a,b.elements[14]=d.w,i.visible=!1;const A=E.getRenderTarget(),T=E.xr.enabled,D=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(w),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(M,R),E.xr.enabled=T,E.shadowMap.autoUpdate=D,E.setRenderTarget(A);const F=S.viewport;F!==void 0&&E.state.viewport(F),i.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}}Xo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function zv(){return tn(2048,(n,t)=>{n.fillStyle="#070b0e",n.fillRect(0,0,t,t);function e(i,r,s,o,a){const c=Math.ceil(o/14);let f=s;for(let u=0;u<c;u++){const p=i+Y(f)*14,l=r+B(f)*14,m=a*(1-.78*u/c);n.beginPath(),n.moveTo(i,r),n.lineTo(p,l),n.strokeStyle="rgba(139,207,255,.16)",n.lineWidth=m*5,n.stroke(),n.strokeStyle="rgba(236,254,255,"+(.32+j()*.64)+")",n.lineWidth=m,n.stroke(),a>.83&&j()<.089&&e(p,l,f+(j()<.5?1:-1)*(.48+j()),o*.28,a*.48),f+=.48*(j()-.5)+.13*(s-f),i=p,r=l}}for(let i=0;i<64;i++)e(j()*t,j()*t,j()*6.28,250+1200*j(),.53+2.23*j());for(let i=0;i<26e3;i++){const r=j()*t,s=j()*t;n.fillStyle="rgba(188,232,255,"+j()*.63+")",n.fillRect(r,s,j()*2.4,j()*1.7)}})}function Bv(){const n=zv(),t=Pt(14606311,{map:re.alpine,normalMap:re.alpineNormals,roughness:.89,side:ce}),e=Pt(15399679,{roughness:.16,metalness:.28,envMapIntensity:1.6,side:ce}),i=Pt(16777215,{side:ce,roughness:.26,metalness:.17,envMapIntensity:.77}),r=Pt(10016748,{side:ce,transparent:!0,depthWrite:!1,roughness:.16,opacity:.34});for(const s of[i,r,e]){const o=s===r,a=s===e;s.customProgramCacheKey=()=>o?"sheet":a?"crystal":"glacier",s.onBeforeCompile=c=>{Object.assign(c.uniforms,{cracks:{value:n},structure:{value:re.alpine},grainIce:{value:re.snowNormals}}),c.vertexShader=`varying vec3 wp;
`+c.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    vec4 icePos=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     icePos=instanceMatrix*icePos;
    #endif
    wp=(modelMatrix*icePos).xyz;
   `),c.fragmentShader=`varying vec3 wp;uniform sampler2D cracks,structure,grainIce;
`+c.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 q=${o?"wp.xz":a?"vec2(wp.x*.24+wp.z,wp.y*.21)":"vec2(wp.x*.54+wp.z,wp.y+.32*wp.x)"};
    vec2 warp=texture2D(grainIce,q*.024).rg-.5;
    float m=texture2D(structure,q*.037+warp*.08).r;
    float n=texture2D(structure,q*.169-warp*.032).r;
    float seam=texture2D(cracks,q*.029+.018*warp).g;
    float bright=smoothstep(.12,.55,m+.53*n);
    float fringe=pow(1.-abs(dot(normalize(cameraPosition-wp),normalize(cross(dFdx(wp),dFdy(wp))))),3.);
    ${o?`
    float bank=smoothstep(10.,19.,abs(wp.x)+m*5.+1.3*sin(wp.z*.36));
    float ends=smoothstep(57.,90.,abs(wp.z+1700.)+5.*m);
    bank=max(bank,ends);
    diffuseColor.a=clamp(.17+seam+.37*fringe+.63*bank+.32*m+ends*.37,0.,1.);
    diffuseColor.rgb=mix(vec3(.024,.23,.315),vec3(.68,.91,1.),min(1.,seam+bright*.4+bank));
    `:`
    diffuseColor.rgb=mix(vec3(.018,.095,.15),vec3(.44,.88,.98),bright*.88);
    diffuseColor.rgb+=vec3(.65,.91,1.)*(.38*fringe+seam+.45*abs(warp.x));
    ${a?"diffuseColor.rgb+=vec3(.19,.29,.32);":""}
    `}
   `).replace("#include <emissivemap_fragment>",`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=vec3(.17,.44,.54)*(.027+.18*seam+.17*bright+.24*fringe);
   `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    normal=normalize(normal+vec3(warp.x,warp.y,n-.15)*${o?".22":".69"});
   `)}}return{crag:t,polished:e,frozen:i,floor:r,cracks:n}}function rl(n,t){const e=new Vo(1,5),i=e.attributes.position,r=e.attributes.uv;for(let s=0;s<i.count;s++){let o=i.getX(s),a=i.getY(s),c=i.getZ(s);const f=1+t*(.092*B(14*a+3*o)+.064*Y(c*18-5*a)+.061*B(o*6+a*15+c*14));i.setXYZ(s,o*f,a*f,c*f),r.setXY(s,(o+c)*n,a*n)}return e.computeVertexNormals(),e}function kv(n,t,e,i){const{crag:r,polished:s,frozen:o}=e,a=rl(2.35,1),c=Pt(15069695,{normalMap:re.snowNormals}),f=new Cn(.18,.78,1,9,12),u=f.attributes.position;for(let v=0;v<u.count;v++){const d=u.getY(v),h=.9+.13*B(28*d)+.043*B(d*47);u.setXYZ(v,u.getX(v)*h+.13*Y(7*d),d,u.getZ(v)*h)}f.computeVertexNormals();for(let v=0;v<43;v++){const d=t-65+v*3.05,h=Yt(d),x=(jt?68:33)+5*B(d*.085)+4*Y(d*.16),y=22+9*Y(d*.068)+j()*6;for(let _=0;_<4;_++){const R=6+j()*5,w=h+y*_*.32,C=x+j()*4;V(a,r,C,w,-d,R,9,R*.81,[0,v*.69,.17*B(d)]),V(a,c,C-.8,w+7.2,-d,R*.88,1.68,R*.69,[0,v*.69,.09*B(d)])}for(let _=0;_<27;_++){const R=j()*.47+1.02,w=y*.91+7,C=(3+j()**2*w)*(.54+.41*Y(d*.29));V(f,_%4?o:s,x-8+j()*3,h+w-C*.5,-d+j()*3,R,C,R,[mt,0,-.042])}}for(let v=0;v<300;v++){const d=t-66+j()*118,h=(jt?56:ne(d)+9)+11*j(),x=Pe(h,-d),y=.22+j()**2*1.63;V(a,r,h,x,-d,y,y*.72,y,v),V(a,c,h,x+y*.46,-d,y*.85,y*.37,y*.83,v)}for(let v=0;v<=6;v++){const d=t-20+v*1.38,h=Yt(d)+24+1.1*Y(d*.7);V(a,r,jt?58:24,h-4.8,-d,8.9,5.2,4.9,v*.26),V(a,c,jt?58:24,h-.34,-d,8.3,.95,4.9,v*.26),V(a,o,jt?51.9:17.9,h-1.7,-d,2.5,2.3,1.2,v*.06)}const p=new _e,l=[],m=[];for(let v=0;v<4300;v++){const d=t-20+j()*8;l.push((jt?51:17)+j()*1.5,Yt(d)+j()*30,-d),m.push(j()*3)}p.setAttribute("position",new Wt(l,3));const g=new Mi(p,new qc({map:re.glow,color:15662079,size:.86,opacity:.38,transparent:!0,depthWrite:!1}));n.add(g),i.push((v,d)=>{if(!(Math.abs(v)>145)){for(let h=0;h<m.length;h++){const x=3*h,y=(m[h]+d*.35)%1,_=-l[x+2];p.attributes.position.array[x+1]=Yt(_)+(24+1.1*Y(_*.7))*(1-y*y),p.attributes.position.array[x]=l[x]-7*y}p.attributes.position.needsUpdate=!0}})}function Vv(n,t,e){const i=new Cn(1,1,1,112,154,!0,-mt/2,mt),r=i.attributes.position,s=i.attributes.uv;for(let c=0;c<r.count;c++){const f=t+r.getY(c)*126,u=r.getX(c),p=r.getZ(c),l=1+.074*B(f*.39+u*8)+.038*Y(u*34+f*.39)+.022*B(f*1.72+u*27),m=1-.26*Math.pow(Math.abs((f-t)/63),2.6);r.setXYZ(c,u*l*(jt?49:26)*m+B(f*.081)*1.6,Yt(f)-3+p*45*l*m,-f),s.setXY(c,s.getX(c)*7,s.getY(c)*9)}i.computeVertexNormals(),Fe(i,e.frozen,n).receiveShadow=!0;const o=rl(1.4,.78);for(let c of[-1,1])for(let f=0;f<48;f++){const u=t-66+f*2.86,p=c*((jt?49:23)+j()*6);V(o,f%4?e.frozen:e.crag,p,Yt(u)+4,-u,7,8+j()*11,9,f*.21)}const a=new Cn(.027,.58,1,7,6);for(let c=0;c<1800;c++){const f=t+(j()-.5)*118,u=(j()-.5)*mt*.89,p=1-.26*Math.pow(Math.abs((f-t)/63),2.6),l=1+j()**2*6;V(a,e.polished,(jt?48:25)*p*B(u),Yt(f)-3+45*p*Y(u)-.25*l,-f,.27+j()*.45,l,.42,[mt,j(),.047*B(u)])}}function Hv(n,t,e,i,r,s,o,a){const c=new Bo(1,144),f=c.attributes.position;for(let g=0;g<f.count;g++){const v=f.getX(g),d=f.getY(g);f.setXY(g,jt?v*23:v*57+1.55*B(13*d),jt?d*23:d*63+1.42*B(11*v))}const u=new Xo(c,{textureWidth:1024,textureHeight:576,multisample:0,clipBias:.002}),p=u.material;p.uniforms.waves={value:re.snowNormals},p.uniforms.time={value:0},p.fragmentShader=`uniform sampler2D waves;uniform float time;
`+p.fragmentShader.replace("vec4 base = texture2DProj( tDiffuse, vUv );",`
  vec2 p=vUv.xy/vUv.w;
  vec2 a=texture2D(waves,p*vec2(2.,7.)+time*.012).rg-.5;
  vec2 b=texture2D(waves,p*vec2(8.,20.)-time*.027).rg-.5;
  vec4 base=texture2D(tDiffuse,p+vec2(.013,.052)*(a+b));`).replace("blendOverlay( base.rgb, color )","base.rgb*vec3(.54,.67,.73)+vec3(.005,.019,.048)+.025*a.x"),u.rotation.x=-mt/2,u.position.set(jt?-36:-50,e-4,jt?-t:-t+16),n.add(u),i.push((g,v)=>{u.visible=g>-174&&g<88,p.uniforms.time.value=v});const l=rl(.68,.6);for(let g=0;g<121;g++){const v=g*.052,d=9+j()*2,h=.8+j()*1.4,x=-36+d*Y(v),y=-t+d*B(v);V(l,a,x,e-3.5,y,h,h*.84,h,g),V(fe,s,x,e-3.1+.53*h,y,h*.89,h*.36,h*.93,g)}for(let g=0;g<254;g++){const v=g*.0247,d=-50+54*Y(v),h=-t+16+60*B(v),x=Pe(d,h),y=.51+j()*2.13;d>ne(-h)-7.5||(V(l,a,d,x-.36,h,y,y*.73,y,g),V(fe,s,d,x+.32*y,h,y*.96,y*.31,y*.94,g),g%5===0&&d<-42&&r(d,x+2,h,1.67,16757850))}if(jt)return;const m=g=>st(-36+17*g,e-2.16+3.24*g,-t+19*g+1.2*B(mt*g));for(let g=0;g<34;g++){const v=m(g/34),d=m((g+1)/34),h=d.clone().sub(v),x=d.clone().lerp(v,.5);V(Gv,o,...x.toArray(),2.91,.24,h.length()+.032,Math.atan2(h.x,h.z));for(let y of[-1,1]){const _=v.clone().add(st(y*1.05,1.72,-y*1.04)),R=d.clone().add(st(y*1.05,1.72,-y*1.04));It(_,R,.087,o),It(_,R,.061,s),g%2===0&&(It(_,_.clone().add(st(0,-6,0)),.12,o),r(..._.toArray(),1.3,16761698))}}}const Gv=new yi,Yn=mt*2;function Wv(n){const t=Bv(),e=yv(),i=Pt(11570290,{map:re.bark,bumpMap:re.bark,bumpScale:.29,side:ce}),r=xe(16777215,{map:re.branch,alphaTest:.44,side:ce}),s=Ou(),o=Pt(15923199,{side:ce,vertexColors:!0,normalMap:re.snowNormals,normalScale:new Ct(.43,.43)}),a=Fv(),c=Pt(16777215,{vertexColors:!0,side:ce,roughness:.81}),f=new Kc({color:13108761,emissive:4522505,sheen:1,sheenColor:15551053,sheenRoughness:.55,roughness:.43,side:ce}),u=tn(256,(D,F)=>{const U=D.createLinearGradient(0,0,F,0);for(const[O,z]of[[0,"#400e15"],[.05,"#ffbd79"],[.1,"#9c3d3b"],[.39,"#ef9597"],[.65,"#be4442"],[.88,"#ffc8b4"],[1,"#650e19"]])U.addColorStop(O,z);D.fillStyle=U,D.fillRect(0,0,F,F),D.fillStyle="#54112233";for(let O=0;O<F;O+=3)D.fillRect(0,O,F,1)});f.map=u,f.bumpMap=u,f.bumpScale=.021;const p=new Ve(1,1,9,3).translate(.48,0,0),l=p.attributes.position;for(let D=0;D<l.count;D++){const F=l.getX(D);l.setY(D,l.getY(D)-.26*B(F*mt)+.077*B(F*11)),l.setZ(D,.13*B(5*F)*l.getY(D))}r.onBeforeCompile=D=>{D.uniforms.dark=n,D.vertexShader=`varying vec3 twigView;
`+D.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   twigView=mvPosition.xyz;
  `),D.fragmentShader=`varying vec3 twigView;uniform float dark;
`+D.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   vec3 n=normalize(cross(dFdx(twigView),dFdy(twigView)));
   float face=abs(dot(n,normalize(twigView)));
   diffuseColor.a*=smoothstep(.02,.32,face);
   diffuseColor.rgb*=mix(vec3(1.,.97,.96),vec3(.119,.173,.289),dark);
  `)};const m=Pt(16759363,{roughness:.28,metalness:.52,emissive:4726788}),g=Pt(12652064,{roughness:.32,emissive:3473672,side:ce}),v=Pt(6829349),d=Pt(15923199);xe(16765827);const h=xe(16775134),x=t.polished,y=t.crag,_=Pt(10684937,{emissive:9179394,roughness:.71});new zs(1,1,6);const R=new fr,w=new ks,C=new _e,E=[],M=[],S=[];for(let D=0;D<14;D++){const F=.16+.064*D;for(let U=0;U<3;U++)for(let O=-3;O<=3;O++){const z=D*2.4+O*.32,k=1-O*O*.063,G=E.length/3,q=F*(.39+U*.34)*(.64+.36*k);E.push(q*B(z),.04+U*(.28+.12*k)+.27*(1-F)-.08*F*U*U+.04*B(3*z),q*Y(z)),M.push(.29+U*.47,.31+U*.73,.47+U*.71),U&&O>-3&&S.push(G-8,G-7,G,G-8,G,G-1)}}C.setIndex(S),C.setAttribute("position",new Wt(E,3)),C.setAttribute("color",new Wt(M,3)),C.computeVertexNormals();const b=Pt(15144233,{side:ce,vertexColors:!0,roughness:.66,emissive:2359298}),A=new zo([[.03,.63],[.26,.56],[.34,.35],[.38,-.09],[.54,-.31],[.54,-.37],[.47,-.38],[.31,-.12]].map(D=>new Ct(...D)),16);m.side=ce;function T(D,F,U,O,z=175){const k=[],G=[],q=[];for(let bt=0;bt<=z;bt++){const Q=F(bt/z),ht=F(qe(1,(bt+1)/z)).sub(F(pe(0,(bt-1)/z))).normalize(),At=st(-ht.z,0,ht.x).normalize(),vt=At.clone().cross(ht).normalize();if(O!==f){const K=.82*B(bt*.157+.42)+.59*B(bt*.314)+.28*Y(bt*.43);At.applyAxisAngle(ht,K),vt.applyAxisAngle(ht,K)}for(let K=0;K<9;K++){const it=k.length/3,dt=K/8,St=U*(dt-.5),tt=U*(.071*B(dt*mt*3+bt*.048)+.031*Y(dt*mt*5)),nt=Q.clone().addScaledVector(vt,St).addScaledVector(At,tt);k.push(...nt.toArray()),q.push(dt,bt/z*16),bt&&K&&G.push(it-10,it-1,it,it-10,it,it-9)}}const xt=new _e;xt.setAttribute("uv",new Wt(q,2)),xt.setIndex(G),xt.setAttribute("position",new Wt(k,3)),xt.computeVertexNormals(),Fe(xt,O,D).castShadow=!0}return function(F,U,O){const z=fn(U),k=-z,G=Yt(z),q=[0,15,-14,14,-14,0,-36,0,0,14,-67][U],xt=[16757835,16768642,16752172,12577279,16726321,16732178,16757804,16764517,16768645,9108202,16759365][U],bt=[],Q=(K,it)=>nl(K,it,O,U===9);function ht(K,it){V(A,m,...K.toArray(),it,it,it),V(fe,m,K.x,K.y-.39*it,K.z,it*.125,it*.125,it*.125),O(K.x,K.y-.43*it,K.z,it*1.8,xt)}function At(K,it){V(fe,_,...K.toArray(),it,it*1.12,it);for(let dt=-3;dt<=3;dt++){const St=it*Math.sqrt(1-(dt*.23)**2);V(ie,g,K.x,K.y+dt*it*.254,K.z,St,.043*it,St)}for(const dt of[-1,1])V(ie,m,K.x,K.y+dt*it,K.z,it*.6,.24*it,it*.6);V(ie,g,K.x,K.y-1.6*it,K.z,it*.13,it,it*.13),O(K.x,K.y,K.z+it,it*5.6,16742170)}function vt(K,it,dt,St=1){const tt=G+dt,nt=(W,rt,et)=>st(q+B(W)*rt,tt+St*et,k+Y(W)*rt),L=[.67,1.04,.75,0,.9,0,1.09,.63,0,.93][U],ot=W=>it*(.036+.964*Math.pow(pe(0,1-W),L))*(1+.052*Y(15*mt*W)+.032*B(39*W));if(U!==9){V(ie,i,q,tt+St*(K*.46-2),k,it*.053,K*.93+4,it*.053);const W=[19,16,22,0,28,0,17,23][U],rt=new Os(a,c,W*36*2),et=new Oe;rt.count=0,rt.receiveShadow=!0,F.add(rt),bt.push(pt=>{rt.visible=qt(pt)<118});for(let pt=0;pt<W;pt++){const gt=pt/W,N=U===4?36:U===6?22:31;for(let P=0;P<N;P++){const J=(P+j()*.74)*Yn/N+pt*.73,lt=ot(gt)*(.79+.34*j()),yt=K*(gt+j()*(U===4?.033:.016)),ut=nt(J,0,yt),Nt=[-.183,-.31,-.23,0,-.143,0,-.225,-.14][U],Tt=St*(Nt+.25*gt+.128*(j()-.5)),Ut=[0,J-mt/2,Tt,"YZX"],ee=(.57+.56*j())*(.79+.28*gt-.2*B(J)),Et=new Dt(.76,.94,.97).multiplyScalar(ee);U===4&&Et.lerp(new Dt(.45,.016,.032),.32+.2*B(P*2.43));for(const kt of[-.74,.49])V(p,r,...ut.toArray(),lt*.953,lt*(.25+.14*j()),lt*.51,[kt,Ut[1],Tt,"YZX"],Et);const Lt=nt(J,lt*.88,yt+lt*B(Tt)*St);for(let kt=-1;kt<=1;kt+=2){const Qt=qe(5.85,lt*(.25+.054*Y(4*P+pt)));et.position.copy(Lt).lerp(ut,kt===1?.1:.17),et.rotation.set(.53*kt+.28*B(P*2.4),Ut[1]+kt*.32,Tt-.068+.21*B(pt+3.5*P+kt),"YZX"),et.scale.setScalar(Qt),et.updateMatrix(),rt.setMatrixAt(rt.count++,et.matrix)}(U===1||U===2||U===6||P%2===0)&&pt<W-2&&(It(ut,Lt,lt*.014,i),V(s,o,...ut.toArray(),lt*.95,lt*(U===1?.8:U===6?.34:.52),lt*(U===6?.38:.66),Ut));for(let kt=0;kt<4;kt++){const Qt=ut.clone().lerp(Lt,.36+kt*.16),Xt=kt%2?1:-1,ae=lt*(.24+.136*j());V(p,r,...Qt.toArray(),ae,ae*.49,ae*.46,[Xt*.32,Ut[1]+Xt*.94,Tt-St*.07,"YZX"],Et),((U===1||U===2||U===6)&&P%3===0||U===0&&(pt+P+kt)%4===1)&&V(s,o,...Qt.toArray(),ae*.87,ae*.69,ae*.91,[0,Ut[1]+Xt*.94,Tt-St*.09,"YZX"])}if(U===4)for(let kt=0;kt<3;kt++){const Qt=.44+.56*j();V(C,b,Lt.x+j()-.5,Lt.y+j()-.45,Lt.z+j()-.5,Qt,Qt,Qt,[1.21,J,.4*j(),"YXZ"],new Dt(1,.56+.41*Y(P*2.4),.7+.36*B(pt*.7)))}if(U===4&&P%3===0&&(V(s,o,...ut.toArray(),lt*1.02,lt*.47,lt*.71,Ut),V(fe,d,Lt.x,Lt.y+.52,Lt.z,.68,.19,.49,J)),U===7&&P%2===0){const kt=.73+2.6*j();V(R,x,Lt.x,Lt.y-kt*.48,Lt.z,.082,kt*.58,.082)}U!==4&&P%2===0&&O(...Lt.toArray(),1.6+j()*.79,xt)}}}if([0,1,2].includes(U)&&e(U,nt,ot,K,O,(...W)=>T(F,...W)),U===2){for(let W=0;W<2;W++){const rt=et=>nt(W*mt+et*Yn*.79+B(et*12)*.3,(1.12+.081*B(et*31))*ot(et),et*K+.97*B(et*15));T(F,rt,2.48,f);for(const et of[-1,1]){const pt=gt=>{const N=rt(qe(1,gt+.003)).sub(rt(pe(0,gt-.003))).normalize(),P=st(-N.z,0,N.x).normalize(),J=et>0?1:0;return rt(gt).addScaledVector(P.clone().cross(N),et*1.24).addScaledVector(P,2.48*(.071*B(J*mt*3+gt*8.4)+.031*Y(J*mt*5)))};for(let gt=0;gt<175;gt++)It(pt(gt/175),pt((gt+1)/175),.039,m)}}for(const W of[-1,1])T(F,rt=>st(q+W*6.2*B(mt*rt),tt+K+1.19+B(mt*rt)*1.5+B(rt*Yn)*1.53,k+1.5+Y(rt*Yn)),2.67,f,82),T(F,rt=>st(q+W*3.4*rt,tt+K+.46-rt*6.2,k+1.64+2.3*rt),1.3,f,28);V(fe,f,q,tt+K+1,k+2,1.65,1.74,1.56);for(let W=0;W<5;W++){const rt=.115+.169*W;for(let et=0;et<6;et++){const pt=et*mt/3+.54*W,gt=nt(pt,ot(rt)*1.06,K*rt),N=1.92-rt*.69;It(gt,gt.clone().add(st(0,N*1.44,0)),.047,m),ht(gt,N),V(ie,m,gt.x,gt.y-.31*N,gt.z,.562*N,.08*N,.562*N)}}}if(U===9)for(let W=0;W<1120;W++){const rt=pt=>nt(pt/1120*5.5*Yn,it*(1-pt/1164),pt*K/1120),et=rt(W);if(It(et,rt(W+1),.097,x),W%2===0){const pt=1.4+1.56*(1+B(W*.056))+.88*j();V(ie,x,et.x,et.y-pt*.5,et.z,.105,pt,.105),V(ie,m,et.x,et.y-.14,et.z,.121,.14,.121),V(R,x,et.x,et.y-pt-.21,et.z,.104,.27,.104),O(et.x,et.y-pt,et.z,1.48,W%10?8978375:14609663)}W%46===0&&It(et,nt(0,0,K+1.34),.014,x),W%4===0&&O(...et.toArray(),2.6,10612735)}else{[1,6,7].includes(U)&&Ev(nt,ot,K,O,U);const W=U===0?9:U===4?3:U===2?7:4;for(let rt=0;rt<W;rt++){const et=.047+.91*rt/W,pt=10-Math.floor(et*5),gt=P=>nt(P,ot(et)*(.898+.039*Y(P*pt+rt)),K*et+1.36*(Y(P*pt+rt)-.5)*(1-.62*et)+.63*B(P*3+rt)),N=Math.floor(64+123*(1-et));for(let P=0;P<N;P++){const J=P*Yn/N,lt=gt(J);if(U===2&&P%23===0)ht(lt,1.47-.44*et);else if(U!==4&&P%9===0){const yt=.16+j()*.22;V(fe,P%2?m:g,...lt.toArray(),yt,yt,yt)}rt%2===0&&It(lt,gt(J+Yn/N),.017,m),O(...lt.toArray(),(U===4?1.51:1.2)+j()*.94,U===4?16758131:16759894,-2-et)}}for(let rt=0;rt<(U===4?760:U===1?1200:2350);rt++){const et=j(),pt=j()*Yn;O(...nt(pt,ot(et)*(.7+j()*.32),et*K).toArray(),.81+1.1*j(),rt%5?xt:16772020,-2-et)}}U!==2&&Q(nt(0,0,K+1.5),U===7?2.24:U===0?4.2:2.85)}if(U===0){const K=Fe(new Cn(6.4,13.3,52,72,52,!0),i,F),it=K.geometry,dt=[],St=it.attributes.position;for(let L=0;L<St.count;L++){const ot=Math.atan2(St.getZ(L),St.getX(L)),W=St.getY(L),rt=1+.026*B(13*ot+W*.072)+.018*B(29*ot+.091*W);St.setXYZ(L,St.getX(L)*rt,W,St.getZ(L)*rt),it.attributes.uv.setXY(L,it.attributes.uv.getX(L)*6,it.attributes.uv.getY(L)*3)}it.computeVertexNormals();for(let L=0;L<it.index.count;L+=3){const ot=it.index.array[L],W=St.getY(ot)+22;(W<8||W<15&&qt(St.getX(ot))<Math.sqrt(49-(W-8)**2))&&qt(St.getX(ot))<7.5||dt.push(...it.index.array.slice(L,L+3))}it.setIndex(dt),K.position.set(q,G+22,k),K.castShadow=!0,vt(48,26,19);const tt=Ov(),nt=Pt(15134202,{normalMap:re.snowNormals,roughness:.87});for(let L=0;L<29;L++){const ot=L*Yn/29+.039*B(8*L);if(qt(B(ot))<.56)continue;const W=1.84+.57*B(4*L),rt=2.31+.47*Y(3*L),et=12.09+.32*Y(5*L);V(tt,i,et*B(ot),G-2,k+et*Y(ot),W,22+4*B(L),rt,ot);const pt=et+rt*1.61;V(fe,nt,pt*B(ot),Pe(pt*B(ot),k+pt*Y(ot))-.18,k+pt*Y(ot),W+.61,.87+.33*B(L),rt+.86,ot)}for(let L=0;L<560;L++){const ot=N=>st((13.89-N*.006)*B(N*.0314),G+4+N*.052,-z+(13.89-N*.006)*Y(N*.0314)),W=ot(L);if(W.y<G+16&&qt(W.x)<8.2)continue;It(W,ot(L+1),.23,v);const rt=L*.0314,et=W.x+1.1*B(rt),pt=W.z+1.1*Y(rt);V(Bt,v,et,W.y,pt,.59,.19,2.71,rt),L%5===0&&It(st(et+B(rt),W.y,pt+Y(rt)),W.clone().add(st(-B(rt)*2,-4,-Y(rt)*2)),.16,v);const gt=st(0,1.36,0);It(W.clone().add(gt),ot(L+1).add(gt),.085,v),L%3===0&&(It(W,W.clone().add(gt),.078,v),O(W.x,W.y+1.49,W.z,1.39,16757834))}for(let L=-12;L<=12;L+=6){const ot=W=>st(7.66*Y(W),Yt(z-L)+5.7+7.5*B(W),k+L);for(let W=0;W<48;W++){const rt=ot(W*mt/48);It(rt,ot((W+1)*mt/48),.33,m),O(rt.x,rt.y,rt.z+.35,1.94,16755767)}for(let W of[-1,1])It(ot(W>0?0:mt),st(W*7.66,Yt(z-L)-1,k+L),.42,v),At(st(W*6.98,Yt(z-L)+3.7,k+L),.6)}}if(U===1){V(w,y,q,G-21,k,17,25,15);for(let K=0;K<47;K++){const it=K*2.4,dt=9+2.4*B(K*7.45),St=7+3.1*Y(it*3.73),tt=q+B(it)*dt,nt=k+Y(it)*dt;V(w,y,tt,G-1.4-St,nt,2.82,St+2.33,3.2,[.1,it,.166*Y(it)]),V(fe,d,tt,G+.91,nt,2.7,.84,3.2,it)}V(fe,d,q,G+1,k,11,2.9,10),vt(32,13,3),Dv(F,z,bt),Rv(F,z,bt)}if(U===2){const K=[];Iv(F,z,bt,O,y,d),vt(37,13,2);for(let it=jt?0:-1;it<=(jt?0:1);it++){const dt=z+it*24,St=Yt(dt),tt=jt?-14:ne(dt);for(let nt of[-1,1])V(ie,i,tt+nt*8,St+5,-dt,.26,11,.26);T(F,nt=>st(tt+16*nt-8,St+10-2.8*B(nt*mt),-dt),.82,g,32);for(let nt=-2;nt<=2;nt++)K.push(st(tt+3*nt,St+10-2.8*Y(3*nt*mt/16),-dt))}Pf(F,K,bt,m,A)}if(U===3&&(wv(q,G+3,k,O),kv(F,z,t,bt),Cc(F,[13,16,19].map(K=>st(jt?45:11,Yt(z-K)+.8,k+K)),"spray",bt)),U===4){vt(32,13,2);for(let K=0;K<1840;K++){let it=z+j()*140-80,dt=K%2?1:-1,St=ne(it)+dt*(6.4+21*j()**2+1.82*B(it*.16)**2);if(jt){const ot=K*2.399963,W=K%3===0?14+3*j():25+14*j()**2;it=z+W*Y(ot),St=q+W*B(ot)}const tt=.14+j()**2*.52;if(jt&&qt(Math.hypot(St-q,z-it)-En[U].r)<3)continue;const nt=Pe(St,-it);V(w,d,St,nt-.073,-it,tt*1.44,tt*.6,tt*1.32);const L=new Dt(1,.63+.52*B(K*3.6),.95+.63*B(K*1.4));V(C,b,St,nt+.14*tt,-it,tt*1.22,tt*1.32,tt*1.22,[.52,K*2.399,-dt*.37],L),K%3===0&&V(w,d,St,nt+.71*tt,-it,tt*.67,tt*.14,tt*.5,K)}Av(F,z,bt)}if(U===5){const K=[];Uv(F,z,O,d,v,K),Cc(F,K,"smoke",bt),bv(z,O);for(let it of jt?[]:[-8,3,4]){const dt=z+it*14,St=ne(dt),tt=Yt(dt);for(let L of[-1,1])V(ie,v,St+L*8,tt+4,-dt,.16,9,.16);const nt=L=>st(St+L,tt+6.45+.032*L*L,-dt);for(let L=-8;L<8;L++)It(nt(L),nt(L+1),.035,v),L%2===0&&At(nt(L),.42)}}if(U===6&&(vt(37,12,-1),V(fe,d,q,G-4,k,10.6,2,10.6),Pv(F,z,bt),Hv(F,z,G,bt,O,d,v,y)),U===7&&(Tv(q,G+38,k,O),vt(31,15.2,38,-1),Vv(F,z,t)),U===8&&jt&&lv(F,z,t.cracks,O,bt),U===8&&!jt){const K=t.floor,it=new Ve(54,200,32,200),dt=it.attributes.position;for(let L=0;L<dt.count;L++){const ot=z-30+dt.getY(L);dt.setXYZ(L,dt.getX(L)+ne(ot),Yt(ot),-ot)}it.computeVertexNormals(),Fe(it,K,F);const St=Fe(it,Pt(536391,{side:ce}),F);St.position.y=-8,F.children[F.children.length-2].renderOrder=3;const tt=xe(7977385,{map:re.branch,alphaTest:.43,side:ce});for(let L=0;L<2750;L++){const ot=j(),W=ot*42,rt=(1-ot)*11,et=z-49+ot*65,pt=B(W)*rt*(.45+.57*j()),gt=Yt(et)-3.52+Y(W)*1.04;if(O(pt,gt,-et,L%3?.87:1.59,xt),L%3===0){const N=L%2?-.53:mt+.53;V(p,tt,0,Yt(et)-3.24,-et,(12.1-11.3*ot)*(.76+.4*j()),3.45,1,[1.51,N+.42*(j()-.5),0,"YXZ"],new Dt(.48,.68,.54).multiplyScalar(.52+.65*j())),L%2&&O((L%4===1?1:-1)*rt*(.66+j()*.4),Yt(et)-2.47,-et,.99,16759113)}}for(let L=0;L<7;L++)for(let ot=0;ot<=74;ot++){const W=ot/74,rt=L*8+4,et=rt/65,pt=(1-et)*11.2,gt=z-49+rt-3.2*B(W*mt),N=(2*W-1)*pt,P=Yt(gt)-1.74-.24*Y(2*mt*W);V(fe,ot%4?m:g,N,P,-gt,.106,.108,.106),ot%3===0&&O(N,P,-gt,.91,16760147),ot%15===7&&V(fe,m,N,P+.15,-gt,.31,.31,.31)}const nt=st(0,Yt(z+18)-1.55,k-18);for(let L=0;L<12;L++){const ot=L*mt/6,W=L%2?1.8:4;It(nt,nt.clone().add(st(W*B(ot),-W*Y(ot)*.16,-W*Y(ot))),.073,h)}O(...nt.toArray(),11,xt);for(let L=0;L<152;L++){let ot=z-85+j()*135,W=(j()-.5)*33;for(let rt=0;rt<5;rt++){const et=W+j()*1.98-.99;It(st(W,Yt(ot)-.028,-ot),st(et,Yt(ot+1)-.03,-ot-1),.012,x),ot++,W=et}}}if(U===9){V(w,y,q,G-8,k,16.1,10,15.3),V(fe,d,q,G+1.45,k,14.4,1.8,13.8),vt(37,16,4);for(let dt=0;dt<9;dt++){const St=dt*Yn/9;It(st(q,G+42,k),st(q+17*B(St),G+3,k+17*Y(St)),.026,x)}const K=Fe(new Ve(105,134),Pt(1524312,{normalMap:re.snowNormals,roughness:.22,metalness:.53}),F);K.rotation.x=-mt/2,K.position.set(63,G-11,k+12);for(let dt=0;dt<81;dt++){const St=dt*2.44,tt=15+6*B(dt*3.1),nt=q+tt*B(St),L=k+tt*Y(St);nt<6||(V(w,y,nt,G-11,L,3.4,1.4,2.7,St),V(fe,d,nt,G-10.1,L,3,.79,2.51,St))}const it=[];for(let dt=0;dt<16;dt++){const St=z-82+dt*8,tt=jt?-39:ne(St)+(dt%2?1:-1)*7.8,nt=Yt(St);V(ie,v,tt,nt+2,-St,.13,5,.13),It(st(tt,nt+4.41,-St-1),st(tt,nt+4.41,-St+1),.067,v);for(let L=-2;L<=2;L++){const ot=1.8+.5*Y(L*1.7+dt);L&&it.push({x:tt,y:nt+4.4,z:-St+L*.37,length:ot}),O(tt,nt+4.5,-St+L*.37,1.8,xt)}}Pf(F,it,bt,x)}return U===10&&Nv(F,z,bt,O,Q,d,v,g),(U!==8||!jt)&&(gv(F,U,q,z,bt),Lv(F,U,z,bt)),(K,it)=>{for(const dt of bt)dt(K,it)}}}function Xv(n){const t={value:0},e={value:0},i={value:0},r={value:0},s=pv(t),o=Wv(t),a=nv(),c={value:800},f={value:0},u=ze.map((x,y)=>{const _=new Kn,R=[],w=[],C=[],E=[];Be.add(_);function M(F,U,O,z,k,G=-1){R.push(F,U,O),w.push(...new Dt(k).toArray()),C.push(z),E.push(G)}s(_,y,M);const S=o(_,y,M);An(_);const b=a(_,y),A=new _e;for(const[F,U,O]of[["position",R,3],["tint",w,3],["radius",C,1],["band",E,1]])A.setAttribute(F,new Wt(U,O));const T={value:0},D=new Mi(A,new He({transparent:!0,depthWrite:!1,blending:ei,uniforms:{size:c,time:f,progress:T},vertexShader:`attribute vec3 tint;attribute float radius,band;uniform float size,time,progress;varying vec3 col;varying float starburst;
    void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
     float f=1.-smoothstep(115.,227.,-p.z);
     col=tint*(1.19+.19*sin(time*2.+position.y*3.+position.x))*f;
     starburst=0.;
     if(band< -3.5){
      starburst=1.;
      col*=1.84+.42*sin(time*2.71);
      gl_Position.z-=.000035*gl_Position.w;
     }else if(band< -1.5){
      float h=-band-2.;
      float front=progress*.115-h;
      float wave=exp(-94.*front*front);
      col*=1.02+.38*smoothstep(-.15,.02,front)+wave*1.83;
      starburst=wave*.46;
     }else if(band>=0.){
      float wave=pow(.5+.5*cos(band*1.87-time*2.44),13.);
      col*=(.08+.92*smoothstep(band-.5,band+.45,progress))*(.91+wave*1.73);
     }
     gl_PointSize=clamp(size*radius*projectionMatrix[1][1]*.55/max(1.,-p.z),2.,230.);
    }`,fragmentShader:`varying vec3 col;varying float starburst;void main(){float r=length(gl_PointCoord-.5)*2.;
    vec2 uv=abs(gl_PointCoord-.5)*2.;
    float rays=exp(-min(uv.x,uv.y)*93.)+.57*exp(-abs(uv.x-uv.y)*110.);
    float v=.53*exp(-6.1*r)+2.25*exp(-27.*r)+starburst*(1.-smoothstep(.2,1.,r))*rays;gl_FragColor=vec4(col*v+vec3(.67*exp(-29.*r))*col.r,1.);}`}));return _.add(D),{group:_,update:S,progress:T,gates:b,stream:jt?Qg(_,y,f):null}}),p=Be.children.find(x=>x.isHemisphereLight),l=n.material;Object.assign(l.uniforms,{night:t,aurora:e,time:f,dawn:i,sunset:r}),l.fragmentShader=`uniform float night,aurora,time,dawn,sunset;
`+l.fragmentShader.replace("col+=vec3(1.,.67,.32)","col+=(1.-dawn)*vec3(1.,.67,.32)").replace("float t=asin(p.y)*.92+.403;","float t=asin(p.y)*.91+.394+.195*dawn;").replace("gl_FragColor=vec4(col,1.);",`
  float rise=length(p-normalize(vec3(-.214,.048,-1.)));
  vec3 peach=mix(vec3(1.,.54,.29),vec3(.24,.23,.49),smoothstep(.016,.48,p.y));
  col=mix(col,peach,dawn*.90);
  col+=dawn*vec3(1.,.57,.22)*(1.3*exp(-rise*8.)+3.3*exp(-rise*44.)+5.*(1.-smoothstep(.013,.015,rise)));
  col=mix(col,vec3(.2,.42,.82),.19*(1.-night)*(1.-dawn)*smoothstep(.6,.88,t));
  col*=mix(vec3(1.),vec3(.009,.021,.067),night);
  col+=vec3(.16,.039,.019)*sunset*exp(-abs(p.y-.12)*6.);
  vec2 uv=vec2(u,t);
  vec2 st=uv*410.;
  float star=step(.995,fract(sin(dot(floor(st),vec2(41.5,78.23)))*42758.));
  col+=night*star*exp(-11.*length(fract(st)-.5))*smoothstep(.53,.68,t);
  float wave=.614+.048*sin(u*17.+time*.39)+.037*sin(44.*u-time*.52)+.013*sin(88.*u+1.7*sin(u*38.)+time*.1);
  float fold=sin(u*146.+sin(211.*u)*.73+time*.4);
  wave+=.006*fold;
  float band=t-wave;
  col+=aurora*mix(vec3(.045,.53,.31),vec3(.26,.17,.69),smoothstep(0.,.19,band))
    *smoothstep(-.02,.025,band)*exp(-abs(band)*12.)*(.68+.097*fold+.082*sin(781.*u+sin(113.*u)*7.+time)+.09*sin(u*1560.));
  float veil=band-.084+.037*sin(33.*u+time*.27)+.022*sin(74.*u+fold*.53);
  col+=aurora*vec3(.14,.21,.49)*smoothstep(-.021,.016,veil)*exp(-abs(veil)*9.)*(.53+.21*fold+.11*sin(u*686.+time));
  gl_FragColor=vec4(col,1.);`);const m=new Dt(16765597),g=new Dt(9152749),v=new Dt(11651300),d=new Dt(2176869),h=new Go(16760694,0,15);return Be.add(h),function(y,_,R,w,C){const{orbit:E,pitch:M,zoom:S,focusMix:b}=R,A=jt?y.station:-y.z,{i:T,u:D}=Fn(A),F=ze[T][2];f.value=w,c.value=C*.75;const U=_t((D+130)/93),O=A>mi/2?A-mi:A,z=Us(T),k=t.value=z===0||O>=-55&&O<=0?ve(ze[Ni(-1)][3],ze[Ni(0)][3],_t((O+55)/113)):ve(ze[Ni(z-1)][3],ze[T][3],U),G=en=>{const Rn=A-fn(en);return _t((Rn+173)/121)*_t((120-Rn)/99)};i.value=G(1),r.value=G(4),e.value=G(9),Be.fog.color.copy(v).lerp(d,k),Be.fog.color.lerp(new Dt(16764595),i.value*.64),Be.fog.density=.00355+k*.00122+.00114*G(7),Un.color.copy(m).lerp(g,k).lerp(new Dt(16754790),i.value),Un.intensity=2.74-1.93*k,p.color.set(12703743).lerp(new Dt(11255546),k),p.groundColor.set(10662871).lerp(new Dt(8028837),k),Be.environmentIntensity=.27-.19*k,p.intensity=1.33-.82*k;for(let en=0;en<u.length;en++){const{group:Rn,update:pn,progress:si,gates:Wi,stream:Hs}=u[en];Hs?.(y),Wi.visible=y.challenge&&b<.32;const Si=Math.round((A-fn(en))/mi)*mi,Xi=A-fn(en)-Si;Rn.position.set(0,-Lc*Si,-Si),Rn.visible=Xi>=-420&&Xi<=348,Rn.visible&&(si.value=(Xi+129)/6.9,pn(Xi,w))}const q=y.x,xt=Pe(q,y.z)+y.air,bt=y.z,Q=_t((D+88)/50)*_t((49-D)/32);if(h.position.set(q+F*3.8,xt+4,bt-4),h.color.set([16751925,16763781,16738328,9628927,16724054,16732956,16757293,16758072,4713974,5111770,16759881][T]),h.intensity=Q*(T===0||T===7?88:39),jt)return ev(y,_,R);const ht=y.challenge&&_!==2,At=T===6?_t((D+125)/72)*_t((56-D)/50):0,vt=T===8?_t((D+126)/68)*_t((53-D)/55):0,K=_===1,it=_===2,dt=T===1?_t((D+125)/68)*_t((50-D)/61):0,St=_t((D+130)/82)*_t((43-D)/56),tt=(ne(A+28)+ne(A+16)-ne(A-12)-ne(A))/56,nt=Math.atan((ne(A+15)-ne(A))/15),L=(ht?.53*nt+.18*Math.atan(tt):Math.atan(tt)*.49)+y.yaw*.11+(ht?.29:1)*F*St*(T===10?.85:T===6?.59:T===1?.11:T===5?0:T===9?.227:.25)+(it?-.98:0),[ot,W,,rt]=Lu[T],et=fn(T),pt=T===0&&!y.lap?1:_t((D+129)/48),gt=K||it||T===8?0:pt*_t((-D-6)/37),N=se(Math.atan2(ot-q,pe(9,-D-W)),-.93,.93),P=Math.atan((ne(A+24)-ne(A-12))/36),J=Math.atan((ne(A)-ne(A-11))/11),lt=T===0||T===6,yt=T===0?1-_t(A/30):0,ut=ve(lt?J:P,N,T===10?.84:Zt.aspect<1?.73:lt?.28:.44),Nt=ve(L,ut*(1-yt),gt),Tt=Nt+E*(1-b),Ut=st(B(Tt),0,-Y(Tt)),ee=K?0:it?5.1:ve(7.86+vt*4.6+At*8+dt*4,10.9+At*3+dt*1.7+pe(0,-D-63)*.047,gt),Et=it?0:(ht?.45:1)*St*(T===0?.157:T===7||T===10?.154:T===6||T===8||T===1?0:.111),Lt=ht?se((Yt(A+13)-Yt(A))/13+.165,-.27,.23)*.57:0,kt=it?-.167:K?-.12+Et-.44*vt+Lt:(ht?-.157:-.092)+Lt+Et-.91*vt-.178*At-.126*dt;if(Zt.position.set(q,xt+(K?1.5:it?2.41:ve(3.12+vt*27+At*8+dt*4.78,ee*(.365+.16*At+.076*dt+.11*(T===10||T===0?1:0)),gt)),bt).addScaledVector(Ut,-ee),ht&&!K&&(Zt.position.y+=.64-.12*y.impact),!K){const en=st(q,xt+.19,bt),Rn=Zt.position.clone().sub(en);for(let pn=1;pn<=16;pn++){const si=en.clone().addScaledVector(Rn,pn/16),Wi=Pe(si.x,si.z)+.12-si.y;Wi>0&&(Zt.position.y=Math.max(Zt.position.y,xt+.19+Rn.y+Wi*16/pn))}}if(T===8&&b>.001){const en=fn(T)-23;Zt.position.lerp(st(0,Yt(en)+65,-en+12),b)}const Qt=Math.atan2(xt-Zt.position.y,ee)+.347,Xt=K||it?kt:Math.min(kt,Qt);b>0&&T===9&&(Zt.position.y+=b*5.4);const ae=$g(y,Zt.position,Zt.aspect),oe=Zt.position,be=ot-oe.x,X=oe.z+et-W,Ot=se(Bi(Math.atan2(be,X)-Nt),-.68,.68),ft=Nt+Ot*gt*(T===10?.75:.51),Mt=ve(ft,ft+Bi(ae.yaw-ft),b)+E,Vt=Math.atan2(Yt(et)+rt-oe.y,pe(1,be*B(ft)+X*Y(ft))),zt=Math.atan2(xt-oe.y,pe(.1,ee*Y(ft-Nt))),Ue=2*Math.atan2((T===10?99:T===0?53:32)*.56,pe(1,Math.hypot(be,X))*Zt.aspect),We=se(pe(Ue,(Vt-zt)/.665),.65,1.57),Se=zt+Math.atan(.298*Math.tan(We*.5)*2),an=se(ve(ve(Xt,Se,gt),ae.angle,b)+M,-1.49,1.49);Zt.lookAt(oe.clone().add(st(B(Mt)*Y(an),B(an),-Y(Mt)*Y(an))));const On=(Zt.aspect<.92?78:55)+St*5.3+(ht?3+5*_t((y.speed-12)/12):0);return Zt.fov=se(ve(ve(On,We*180/mt,gt),ae.fov,b)/S,12,95),Wo.value=(_===0?ee*.99:0)*(1-b)*_t(1-qt(E)/.65)*_t(1-qt(M)/.45),Zt.rotateZ(-y.lean*.036),Zt.updateProjectionMatrix(),K||b>.32||S>1.5||Zt.position.distanceToSquared(st(q,xt+1.26,bt))<.84}}function qv(){const t=new Float32Array(172800),e=[],i=new _e,r=[];for(let E=0;E<7200;E++)for(let M=0;M<2;M++){const S=E*8+M*4;for(let b=0;b<3;b++)e.push(S+b,S+b+8,S+b+1,S+b+1,S+b+8,S+b+9);r.push(.9,.92,1,.29,.39,.56,.33,.42,.58,1,1,1)}i.setAttribute("position",new dn(t,3)),i.setIndex(e),i.setAttribute("color",new Wt(r,3));const s=Fe(i,new Fs({vertexColors:!0,transparent:!0,opacity:.59,side:ce,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));s.frustumCulled=!1,i.setDrawRange(0,0);let o=0,a=1e5,c=1e5,f=!1;const u=new Set,p=document.createElement("canvas");p.width=p.height=32;const l=p.getContext("2d"),m=l.createRadialGradient(16,16,0,16,16,16);m.addColorStop(0,"white"),m.addColorStop(1,"#ffffff00"),l.fillStyle=m,l.fillRect(0,0,32,32);const g=new Yc(p),v=850,d=new Float32Array(v*3),h=new Float32Array(v);function x(E,M,S){const b=new _e;b.setAttribute("position",new dn(E,3));const A=new Mi(b,new qc({size:M,map:g,transparent:!0,color:16775923,opacity:S,depthWrite:!1}));return Be.add(A),A.frustumCulled=!1,A}const y=x(d,.026,.7),_=new Float32Array(600*3),R=new Float32Array(_.length),w=x(_,.164,.42);for(let E=0;E<v;E++)d[3*E]=j()*36-18,d[3*E+1]=j()*24-12,d[3*E+2]=j()*36-18,h[E]=j()+.3;let C=0;return{nextLap(){const E=Math.min(440,o);t.copyWithin(0,(o-E)*24,o*24),o=E;for(const[M,S]of[[t,o*24],[_,_.length]])for(let b=0;b<S;b+=3)M[b+1]+=mi*Lc,M[b+2]+=mi;c+=mi,i.attributes.position.needsUpdate=!0,i.setDrawRange(0,Math.max(0,o-1)*36)},breakLine(){f=o>0,c=1e5},clear(){for(const E of u)i.index.array.set(e.slice(E,E+36),E);u.size&&(i.index.needsUpdate=!0),u.clear(),f=!1,o=0,c=1e5,i.setDrawRange(0,0),_.fill(-100)},update(E,M){if(E.continuous&&o>7198&&(t.copyWithin(0,(o-300)*24,o*24),o=300),E.air&&(f=o>0),!E.air&&!E.walk&&Math.hypot(E.x-a,E.z-c)>.087&&o<7200){let S=o*24;for(const b of[-1,1])for(const A of[-.117,-.062,.059,.106]){const T=b*(.183+.037*qt(E.lean))+A,D=E.x+T*Y(E.yaw)-.51*B(E.yaw),F=E.z+T*B(E.yaw)+.51*Y(E.yaw);t[S++]=D,t[S++]=Zn(D,F)+.019,t[S++]=F}if(o>0&&f){const b=(o-1)*36;i.index.array.fill(0,b,b+36),u.add(b),i.index.needsUpdate=!0}f=!1,i.attributes.position.needsUpdate=!0,i.setDrawRange(0,o++*36),c=E.z,a=E.x}if(y.position.set(Zt.position.x,Zt.position.y,Zt.position.z),E.continuous){const S=Math.cos(-E.z*.0112);y.material.opacity=.36+.17*S,w.material.opacity=.34+.14*Math.abs(E.lean),s.material.opacity=.36+.14*Math.abs(E.lean)}y.visible=E.continuous||E.zone==="deck"||E.arc>22||E.z>1;for(let S=0;S<v;S++)d[S*3+1]-=h[S]*M,d[S*3+1]<-12&&(d[S*3+1]+=24);if(y.geometry.attributes.position.needsUpdate=!0,!E.air&&!E.walk&&E.speed>1)for(let S=0;S<M*E.speed*(E.braking||E.impact>.27?190:63);S++){const b=C++%600*3,A=j()>.5?1:-1;_[b]=E.x-.54*B(E.yaw)+A*.21*Y(E.yaw),_[b+1]=Ds(E.x,E.z)+.18,_[b+2]=E.z+.54*Y(E.yaw)+A*.21*B(E.yaw),R[b]=(A*j()*.163-E.lean*.32)*E.speed,R[b+1]=j()*(E.braking?4:2.3),R[b+2]=j()*1.9}for(let S=0;S<_.length;S+=3){R[S+1]-=M*10;for(let b=0;b<3;b++)_[S+b]+=R[S+b]*M}w.geometry.attributes.position.needsUpdate=!0}}}let vn;async function Yv(){if(vn)return vn.active=!vn.active,await vn.ctx[vn.active?"resume":"suspend"](),vn.active;const n=new AudioContext,t=n.createBuffer(1,n.sampleRate*4,n.sampleRate),e=t.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;function i(r){const s=n.createBufferSource(),o=n.createBiquadFilter(),a=n.createGain();return o.frequency.value=r,a.gain.value=0,s.buffer=t,s.loop=!0,s.connect(o).connect(a).connect(n.destination),s.start(),a.gain}return vn={active:!0,ctx:n,wind:i(460),ski:i(2600),water:i(1300)},await n.resume(),!0}function jv(n){if(!vn?.active)return;const{wind:t,ski:e,water:i,ctx:r}=vn,s=r.currentTime;t.setTargetAtTime((n.continuous?.05:n.arc>22?.139:n.z<0?.01:.055)+.016*n.speed,s,.18),e.setTargetAtTime(n.walk||n.air?0:n.speed*(n.braking?.023:.005),s,.055),n.continuous||i.setTargetAtTime((n.arc>0?0:.12)*Math.exp(-qt(n.z-16)/7),s,.17)}let Lf=-1;function Zv(n,t,e){if(!vn?.active)return;const i=Math.exp(-qt(e+16)/32);if(vn.water.setTargetAtTime(i*(t===3?.23:t===6?.058:0),vn.ctx.currentTime,.38),e<-87||e>46||!n.running&&t!==2&&t!==9)return;const r=n.running?Math.floor((e+87)/(t===9?8:16)):Math.floor(vn.ctx.currentTime/(t===9?2.8:4.6)),s=t+"-"+n.running+"-"+r;if(Lf===s)return;Lf=s;const{ctx:o}=vn,c=[220,330,164.81,440,329.63,261.63,293.66,392,246.94,523.25,196][t]*2**([0,7,12,16,14,7,4,9,12,19][r%10]/12);for(const f of[1,2.01,3.98]){const u=o.createOscillator(),p=o.createGain(),l=o.currentTime;u.frequency.value=c*f,p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime((n.running?1:.33)*(t===9||t===2?.067:.028)/f,l+.015),p.gain.exponentialRampToValueAtTime(1e-4,l+2.1),u.connect(p).connect(o.destination),u.start(),u.stop(l+2.2)}}const di=49,pi=2.8,sl=[st(1.65,.105,-7.6),st(3.1,.64,-7.6),st(5.35,1.78,-8.05),st(6.15,2.8,-10.2),st(5.32,4.05,-13.05),st(3.15,5.35,-15),st(.57,6.44,-15.98),st(0,6.98,-17.55),st(0,7.18,-19.86),st(-.77,7.39,-21.4)];for(let n=0;n<=124;n++){const t=n/124,e=mt+.21+(5*mt-.21-.26)*t,i=11.83-3.45*t;sl.push(st(i*B(e),7.75+40.19*t,i*Y(e)-10))}sl.push(st(-.62,48.45,-1.34),st(0,48.85,.25),st(0,di,1.7),st(0,di,pi));const qo=new _u(sl);qo.arcLengthDivisions=3200;const Gi=Math.ceil(qo.getLength()/.349),Fr=qo.getLength(),zu=Fr/Gi,Qn=qo.getSpacedPoints(Gi),Rc=Qn.map((n,t)=>Qn[qe(t+1,Gi)].clone().sub(Qn[pe(t-1,0)]).setY(0).normalize());function $v(n,t=0){const e=se(n/zu,0,Gi),i=qe(Gi-1,Math.floor(e)),r=e-i,s=Rc[i].clone().lerp(Rc[i+1],r).normalize(),o=Qn[i].clone().lerp(Qn[i+1],r);return o.x-=s.z*t,o.z+=s.x*t,{x:o.x,y:o.y,z:o.z,heading:Math.atan2(s.x,-s.z)}}function Jv(n){const t=se(Math.floor(n/zu),0,Gi-1);return(Qn[t].y+Qn[t+1].y)*.5}const Kv=n=>Qn[n].y<7.5?1.04:1.36;function Hn(n,t,e=0){const i=Rc[n],r=t*Kv(n);return Qn[n].clone().add(st(-r*i.z,e,r*i.x))}function Qv({wood:n,timber:t,brass:e,snow:i,lantern:r,bulb:s}){const o=[],a=[];function c(v,d,h,x){for(const y of[v,d,h,h,x,v])o.push(...y.toArray());a.push(0,0,1,0,1,1,1,1,0,1,0,0)}const f=(v,d,h)=>{V(ie,t,v.x,v.y+.57,v.z,.061,1.18,.061),V(ie,e,v.x,v.y+1.04,v.z,.078,.08,.078),d?r(v.x,v.y+1.39,v.z,.8):h&&V(ie,i,v.x,v.y+1.19,v.z,.084,.096,.084)};for(let v=0;v<Gi;v++){const d=Hn(v,-1),h=Hn(v,1),x=Hn(v+1,1),y=Hn(v+1,-1),_=(d.y+x.y)/2,R=_>7.32,w=[d,h,x,y].map(C=>C.clone().setY(_-.254));for(const C of[d,h,x,y])C.y=_;c(d,h,x,y),c(h,d,w[0],w[1]),c(x,h,w[1],w[2]),c(y,x,w[2],w[3]),c(d,y,w[3],w[0]),c(...w.reverse()),It(d,h,.012,t);for(const C of[-1,1]){const E=Hn(v,C);(v%3===0||v===Gi-1)&&f(E,v%24===0,R);for(const M of[-.21,.54,1.13])It(Hn(v,C,M),Hn(v+1,C,M),M<0?.105:M>1?.064:.029,t);if(R&&C===1&&(It(Hn(v,C,1.19),Hn(v+1,C,1.19),.042,i),v%4===0&&s(...Hn(v,C,-.18).toArray(),.75),v%12===0)){const M=Qn[v].clone(),S=Math.hypot(E.x,E.z+10);M.set(E.x*(S-4.8)/S,E.y-3,(E.z+10)*(S-4.8)/S-10),It(M,Hn(v,C,-.17),.16,t)}}}const u=new _e;u.setAttribute("position",new Wt(o,3)),u.setAttribute("uv",new Wt(a,2)),u.computeVertexNormals();const p=n.clone();p.side=ce;const l=Fe(u,p);l.castShadow=l.receiveShadow=!0,An();for(let v=0;v<22;v++)V(Bt,n,0,di-.127,pi+(v+.5)*.29,10,.25,.287);const m=[[-1.36,0],[-4.88,0],[-4.88,6.23],[4.88,6.23],[4.88,0],[1.36,0]];for(let v=1;v<m.length;v++){const d=([_,R])=>st(_,di,pi+R),h=d(m[v-1]),x=d(m[v]),y=Math.ceil(h.distanceTo(x)/1.54);for(let _=0;_<y;_++)f(h.clone().lerp(x,_/y),_===0,!0);for(const _ of[.33,.7,1.11,1.18]){const R=st(0,_,0);It(h.clone().add(R),x.clone().add(R),_>1?.062:.028,_>1.15?i:t)}}for(let v of[-4.35,-1.6,1.6,4.35])It(st(v,di-.24,9.1),st(v,di-.24,-6),.23,t),It(st(v,di-.34,7.8),st(v*.5,di-8,-5),.21,t);for(const v of[-1.28,1.28])V(Bt,t,v,8.75,-18.94,.24,3.86,1.75),r(v,8.69,-20.04);V(Bt,n,0,10.35,-18.97,3.52,.42,1.76);const g=new Go(16762501,23,9);g.position.set(3.6,6.6,-12.3),Be.add(g),An()}function ol(n){return n.zone==="hallway"?Ds(n.x,n.z):n.elevation}function Bu(n){Object.assign(n,{zone:"hallway",arc:0,lane:0,elevation:0,heading:0,way:1,approach:!1})}function Df(n,t=1){n.auto=!0,n.way=t,n.approach=n.zone!=="stairs",n.running=!1}function Pc(n,t,e){const i=t-n.yaw;n.yaw+=Math.atan2(B(i),Y(i))*qe(1,e*10)}function Ao(n,t){n.zone="stairs",n.arc=t>0?0:Fr,n.lane=0,n.way=t,n.approach=!1,n.arrived=!1,n.speed=0,Object.assign(n,ku(n))}function ku(n){const t=$v(n.arc,n.lane);return{x:t.x,z:t.z,elevation:t.y,heading:t.heading}}function cs(n,t,e,i){const r=e-n.x,s=i-n.z,o=Math.hypot(r,s),a=qe(o/t,3.1);return o<.025?(n.x=e,n.z=i,!0):(Pc(n,Math.atan2(r,-s),t),n.speed=a,n.x+=r/o*a*t,n.z+=s/o*a*t,!1)}function tx(n,t,e,i){if(n.auto||(n.approach=!1),n.zone==="hallway")return n.approach?(qt(n.z+7.6)>.03?qt(n.x)>.06?cs(n,t,0,n.z):cs(n,t,0,-7.6):cs(n,t,1.65,-7.6)&&Ao(n,1),!0):!1;if(n.zone==="deck"){if(n.auto)return n.way<0?cs(n,t,0,pi)&&Ao(n,-1):cs(n,t,.03,pi+4.82)&&(n.auto=n.approach=!1,n.speed=0,n.yaw=Math.PI),!0;i+=Math.PI;const f=e.left*Y(i)+e.forward*B(i),u=e.left*B(i)-e.forward*Y(i),p=t*2.88/pe(1,Math.hypot(f,u)),l=se(n.x+f*p,-4.45,4.45),m=se(n.z+u*p,pi,pi+5.8);return n.speed=Math.hypot(l-n.x,m-n.z)/t,n.speed>.01&&Pc(n,Math.atan2(f,-u),t),n.x=l,n.z=m,m===pi&&qt(l)<.98&&u<-.1&&(Ao(n,-1),n.lane=-l),!0}const r=n.arc,s=n.lane,o=n.arc<22||n.arc>Fr-4,a=n.auto?n.way:e.forward;qt(a)>.05&&(n.way=Math.sign(a)),n.arc=se(n.arc+t*a*(o?2.38:n.auto?4.45:3.3),0,Fr);const c=n.arc<24?.58:.86;return n.lane=n.auto?n.lane*Math.exp(-t*5):se(n.lane+e.left*t*1.61,-c,c),n.speed=Math.hypot(n.arc-r,n.lane-s)/t,Object.assign(n,ku(n)),Pc(n,n.heading+(n.way<0?Math.PI:0),t),n.arc>=Fr&&a>0?(n.zone="deck",n.elevation=di,n.z=pi+.02,n.approach=n.auto,n.speed=0):n.arc<=0&&a<0&&(Bu(n),n.auto=!1,n.speed=0,n.arrived=!0,n.x=1.6,n.z=-7.6),!0}let ls=0;const If=n=>Math.atan2(B(n),Y(n));function ex(n){const t=Math.hypot(n.x,n.z+10);return n.y<6.7?n.z<.66&&n.z>-2.3&&qt(n.x)>1.25||n.z<=-2.3&&t>7.7&&t<10.4||n.z<-16&&qt(n.x)<2.59||n.x<-3.65&&n.z<-10.15&&n.z>-11.8&&n.y<3.3:n.z<-17.1&&n.z>-20.5&&qt(n.x)<1.05&&n.y<10.2||n.y<10.8&&t<7.7?!1:t<10.32-.079*n.y}function nx(n,t,e,i,r){const s=n.zone==="deck",o=n.zone==="stairs",a=s||o,c=t===2,f=t===1,{x:u,z:p,walk:l,speed:m,yaw:g}=n,v=ol(n),d=o&&n.arc<22,h=l||f||c?0:Ke(117,177,p),x=o?n.heading+(n.way<0?mt:0):s?mt:l?0:se(g*.41,-.42,.42);n.zone==="hallway"&&p>=182&&!n.walk&&(ls=0),ls=If(ls+If(x-ls)*(1-Math.exp(-r*(a?8:5)))),n.zone;const y=o&&n.way<0?1.37:-1.37,_=e+(c?y:0)+ls,R=f?1.6:s?1.74:o?1.45:l?1.46:c?1.22:2.07+.99*h,w=o?n.way*(d?.19:.11):0,C=i+(s?-.14:o?w-.09:f?-.13:c?-.15:l?-.058:-.081+h*.101),E=st(B(_)*Y(C),B(C),-Y(_)*Y(C)),M=st(u,v+R,p);let S=f?0:o?3.65*Ke(21.8,25,n.arc):s?5.5:l?4.65:c?4.5:6.52+1.92*h+m*.048;const b=E.clone();if(a&&!f&&(b.y-=o?.014:.009,b.normalize()),(a||p<9)&&!f)for(let A=.12;A<S;A+=.1){const T=M.clone().addScaledVector(b,-A);if(ex(T)||!a&&T.y>6.6||a&&T.y<v+.5){S=pe(0,A-.11);break}}return Zt.position.copy(M).addScaledVector(b,-S),a||(Zt.position.y=pe(Zt.position.y,Ds(Zt.position.x,Zt.position.z)+.39)),a||f||S<.38||i>.05?Zt.lookAt(Zt.position.clone().add(E)):Zt.lookAt(M),Zt.fov=(Zt.aspect<.92?72:56)+(l?0:qe(6,m*.39))+h*3.4+(d?9:0),Zt.updateProjectionMatrix(),S<.99}function ix(){const n=[],t=[];for(let M=0;M<3;M++){const S=cr.clone().translate(0,.48,0),b=S.attributes.uv;for(let A=0;A<b.count;A++)b.setX(A,(M+.012+b.getX(A)*.976)/3);n.push(S)}const e=Ou(),i=Pt(16251391,{vertexColors:!0,roughness:.98,side:ce}),r=xe(16777215,{map:re.firs,alphaTest:.72,alphaToCoverage:!0,side:ce});r.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <project_vertex>",`
    vec4 root=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
    vec3 treeUp=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));
    vec3 across=normalize(cross(-root.xyz,treeUp));
    vec4 mvPosition=root+vec4(across*position.x*length(instanceMatrix[0].xyz)+treeUp*position.y*length(instanceMatrix[1].xyz),0.);
    gl_Position=projectionMatrix*mvPosition;
  `)};const s=xe(16777215,{map:re.branch,alphaTest:.58,alphaToCoverage:!0,side:ce}),o=Pt(9270113,{map:re.bark}),a=cr.clone().translate(.47,0,0);function c(M,S,b,A){let T=Zn(M,S)-.28-.024*b;const D=.34+j()*.41,F=qt(M-on(182)*(S+10)/192);if(S>0&&S<182&&(b*=.42+.58*Ke(3,17,F)),t.push([M,S,b]),A){Tc.push({x:M,z:S,r:b*.019+.45}),V(ie,o,M,T+b*.426,S,b*.012,b*.86,b*.012);const U=n[Math.floor(j()*3)];V(U,r,M,T,S,b*.204,b*1.012,1,0,new Dt(.36,.43,.52));for(let O=0;O<81;O++){const z=O/81,k=O*2.4+j()*.52,G=b*(.193-.175*z)*(.77+j()*.46),q=-.14-j()*.39+.25*z,xt=new Dt(.73,.79,.87).multiplyScalar((.45+.42*z+.27*j())*(.97-.21*Y(k))),bt=T+b*(.159+.85*z);for(const Q of[-.74,.58])V(a,s,M,bt,S,G,G*(.46+.28*z),1,[Q,k,q,"YZX"],xt);O%3===0&&V(e,i,M,bt+.061*G,S,G*.94,G*.93,G*1.34,[.04*B(k),k,q,"YZX"])}}else{const U=n[Math.floor(j()*3)],O=(j()-.5)*.66,z=b*(.32+.145*j()),k=new Dt(.74,.82,.93).multiplyScalar(D);V(U,r,M,T,S,z,b,1,O,k),qt(M)<72&&S>-42&&S<236&&Tc.push({x:M,z:S,r:.36+b*.017})}}for(let M=0;M<13700;M++){let S=j()*530-265,b=(j()-.5)*624,A=qt(b-on(S));S>-28&&A<15||Math.hypot(b,S+10)<29||qt(S-16.5)<7||S>-24&&S<195&&qt(b)<29&&j()<.7||c(b,S,6+j()**1.5*17,!1)}An();for(let M of[-1,1]){for(let S=29;S<205;S+=3+j()*4.9){let b=on(S)+M*(9+j()*6),A=5+12*j();S>125&&S<171&&M<0&&(A*=.45),c(b,S,A,!0),j()<.65&&c(b+M*1.7,S+2,1.8+j()*3.7,!0)}for(let S=0;S<12;S++)c(M*(12+j()*17),-17+19*j(),9+13*j(),!0)}An();const f=tn(2048,(M,S)=>{M.fillStyle="white",M.fillRect(0,0,S,S),M.translate(S/2,S*.74),M.scale(5,-5);for(const[b,A,T]of t){M.save(),M.translate(b,A),M.rotate(.58);const D=T*.28,F=M.createRadialGradient(0,0,0,0,0,D);F.addColorStop(0,"rgba(15,29,52,.93)"),F.addColorStop(.42,"rgba(26,54,100,.48)"),F.addColorStop(1,"rgba(40,62,112,0)"),M.fillStyle=F,M.fillRect(-D,-D,2*D,2*D),M.fillStyle="rgba(55,87,148,.56)",M.beginPath(),M.moveTo(0,-T*.15);for(let U=0;U<14;U++){let O=U/14;M.lineTo(O*T*2.15,-T*(1-O)*(.1+j()*.18))}M.lineTo(T*2.15,0);for(let U=13;U>=0;U--){let O=U/14;M.lineTo(O*T*2.15,T*(1-O)*(.1+j()*.18))}M.closePath(),M.fill(),M.restore()}});f.wrapS=f.wrapT=Ui;const u=tn(512,(M,S)=>{let b=M.createImageData(S,S);for(let A=0;A<b.data.length;A+=4)b.data[A]=b.data[A+1]=b.data[A+2]=j()*255,b.data[A+3]=255;M.putImageData(b,0,0)}),p=Pt(15988735,{roughness:.83,vertexColors:!0});p.onBeforeCompile=M=>{M.uniforms.shadeMap={value:f},M.uniforms.grain={value:u},M.vertexShader=`varying vec3 pos;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pos=position;`),M.fragmentShader=`varying vec3 pos;uniform sampler2D shadeMap,grain;
`+M.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 p=pos.xz;
    float grit=texture2D(grain,p*.33).r;
    float n=texture2D(grain,p*.002).r-.5;
    float stripe=cos(78.*(p.x-.7*sin(p.y*.18)));
    vec3 tint=texture2D(shadeMap,vec2(.5,.26)+p*(5./2048.)).rgb;
    float fade=1.-smoothstep(6.,23.,distance(cameraPosition,pos));
    diffuseColor.rgb*=mix(vec3(1.),tint,1.-smoothstep(124.,206.,distance(cameraPosition,pos)));
    float wind=texture2D(grain,vec2(p.x+.7*n,p.y*.33)*.012).r;
    float contour=sin(6.*p.x+1.27*p.y+3.4*wind);
    float snow=texture2D(grain,p*.057).r;
    float fine=1.-smoothstep(.35,1.1,fwidth(p.x)*58.);
    vec3 iceLight=mix(vec3(.73,.82,1.01),vec3(1.09,1.027,.96),smoothstep(-.46,.52,n+.15*sin(p.y*.51)));
    diffuseColor.rgb*=iceLight*(.952+.085*n+.058*(wind-.5)+.022*contour+.041*(snow-.5)+fade*(.13*(grit-.5)+.052*stripe*fine));
    diffuseColor.rgb+=max(0.,grit-.84)*fade;
    diffuseColor.rgb+=vec3(.67,.28,.05)*exp(-length(p-vec2(0.,.4))*.6);
  `)};const l=[],m=[];for(let M=-180;M<=180;M++)l.push(Math.sign(M)*(qt(M)*.34+pe(0,qt(M)-109)**2*.059));for(let M=-100;M<=450;M++)m.push(M*.5-pe(0,-M-50)**2*.098+pe(0,M-407)**2*.06);let g=new Ve(1,1,l.length-1,m.length-1),v=g.attributes.position,d=[];for(let M=0;M<m.length;M++)for(let S=0;S<l.length;S++){const b=m[M],A=l[S],T=Zn(A,b),D=qt(A-on(b));v.setXYZ(M*l.length+S,A,T,b);const F=1-Ke(5,17,D)*(.16+.08*B(.5*A+b*.14))-.22*Ke(12,64,D);d.push(F*F,F*F*.95+.04,F)}g.setAttribute("color",new Wt(d,3)),g.computeVertexNormals(),Fe(g,p).receiveShadow=!0;const h=tn(256,(M,S)=>{M.fillStyle="#808080",M.fillRect(0,0,S,S);for(let b=0;b<3100;b++)M.fillStyle=j()<.48?"#ffffff75":"#00000090",M.fillRect(j()*256,j()*256,j()*23,1+j())});h.repeat.set(36,6);const x=Fe(new Ve(190,11,400,15),Pt(4285312,{roughness:.33,metalness:.17,bumpMap:h,bumpScale:.27}));x.onBeforeRender=()=>{h.offset.x=performance.now()*83e-6},x.rotation.x=-mt/2,x.position.set(0,-1.56,16.5);const y=Pt(6648196),_=Pt(15791615),R=new ks(1,0),w=Pt(11830617,{map:re.bark}),C=Pt(11875613),E=Pt(16772032);for(const M of[-1,1])for(let S=0;S<15;S++){const b=36+S*10.4,A=on(b)+M*6.68,T=Zn(A,b);if(V(ie,w,A,T+.47,b,.077,1.25,.077),V(ie,C,A,T+.933,b,.082,.25,.082),V(ie,E,A,T+.964,b,.084,.041,.084),V(fe,_,A,T+1.117,b,.091,.06,.095),S%5!==4&&S<14){const D=on(b+10.4)+M*6.68,F=Zn(D,b+10.4),U=O=>st(A+(D-A)*O,T+.736+(F-T)*O-.28*B(mt*O),b+O*10.4);for(let O=0;O<7;O++)It(U(O/7),U((O+1)/7),.024,E)}}for(let M=0;M<480;M++){const S=M<230?11+j()*11:32+j()*155,b=M<230?(j()-.5)*74:on(S)+(j()>.5?-1:1)*(6.9+j()*7);if(qt(b)<2.7&&S<24)continue;const A=.06+j()**2*(S<24?1.14:.57),T=(S<24?pe(-1.88,Zn(b,S)):Zn(b,S))-.26*A,D=j()*6.28;V(R,y,b,T,S,A,A*.69,A*.86,D),V(fe,_,b,T+A*.49,S,A*.86,A*.28,A*.84,D)}An()}function rx({wood:n,brass:t,timber:e,iron:i,bulb:r}){const s=Pt(8088157,{roughness:.96}),o=Pt(1457962),a=Pt(10690577),c=tn(512,(l,m)=>{l.fillStyle="#751e1d",l.fillRect(0,0,m,m);for(const g of[8,15,22,59,452,489,496,503])l.fillStyle="#f0ac68",l.fillRect(g,0,2,m);for(let g of[40,472])for(let v=0;v<m;v+=32)l.save(),l.translate(g,v+16),l.rotate(mt/4),l.fillRect(-6,-6,12,12),l.restore();for(let g=0;g<8;g++){l.save(),l.translate(256,256),l.rotate(g*mt/4),l.strokeStyle="#cb8652",l.lineWidth=4,l.beginPath(),l.moveTo(0,0),l.lineTo(0,166);for(let v=0;v<4;v++){let d=56+v*29;l.moveTo(-27,d-28),l.lineTo(0,d),l.lineTo(27,d-28)}l.stroke(),l.restore()}});c.colorSpace=$e,c.repeat.y=5,V(Bt,Pt(16773858,{map:c}),0,.091,-7.62,2.83,.021,14.15);const f=[3494979,8270371,2567490,10577712,5383730,4137756].map(l=>Pt(l));for(let l of[-1,1]){const m=l*5.7;if(l<0){for(let g=0;g<4;g++){let v=-1.74;for(;v<1.57;){const d=.053+j()*.114,h=.23+j()*.24,x=.575+g*.63;V(Bt,f[Math.floor(j()*6)],m+v+d/2,x+h/2,-10.92,d-.009,h,.65),V(Bt,t,m+v+d/2,x+.09,-10.588,d*.85,.021,.024),v+=d}}V(Bt,n,m,2.96,-11,3.84,.16,1.12);for(let g of[-1,1])V(Bt,e,m+1.83*g,1.54,-11,.134,3,1.16)}for(let g=0;g<5;g++){let v=.34+j()*.41,d=.31+j()*.44,h=-14.36+j()*1.3,x=l*(2.28+j()*1.3);V(Bt,g%2?a:o,x,.08+d/2,h,v,d,v),V(Bt,t,x,.08+d/2,h,v*.145,d+.02,v+.02),V(Bt,t,x,.08+d/2,h,v+.02,d+.02,v*.145)}}V(Bt,i,0,1.24,-17.48,3.9,2.3,.47);for(let l=0;l<14;l++)for(let m=-3;m<=3;m++)l<5&&Math.abs(m)<2||V(Bt,s,(m+(l%2?.12:0))*.65,.29+l*.374,-16.96,.637,.359,.93+j()*.09,0,new Dt().setScalar(.5+.75*j()));V(Bt,e,0,2.15,-16.82,5.08,.227,1.42),V(Bt,s,0,.185,-16.38,4.47,.24,1.9);for(let l=0;l<7;l++)It(st(-.85,.38+j()*.25,-16.14-j()),st(.85,.38+j()*.25,-16.12-j()),.114,e);const u=new Go(16741403,27,9);u.position.set(0,1.04,-15.6),Be.add(u);const p=[];for(let l=0;l<28;l++){let m=Fe(new fr(.18,1),xe(l%3?16756024:16769149,{transparent:!0,opacity:.53,depthWrite:!1,blending:ei}));m.position.set(j()*1.54-.77,.87,-16.73+j()*.86),p.push(m)}for(let l=0;l<134;l++){const m=l*mt*.236,g=Y(m)*(.74+j()*.291),v=3.81+B(m)*(.74+j()*.291);V(fe,o,g,v,-16.25,.22,.18,.168),l%5===0&&V(fe,l%2?a:t,g,v,-16.08,.11,.11,.11),l%3===0&&r(g,v,-16,.62)}return l=>{u.intensity=21+4*B(l*13)+3*Y(l*17),p.forEach((m,g)=>{m.scale.y=1.74+.82*B(l*10+g)+.33*Y(l*6+g*5),m.rotation.z=.22*B(g+l*9)})}}const Qi=mt*2;function sx(){const n=Pt(14004888,{map:re.bark,bumpMap:re.bark,bumpScale:.21,side:ce}),t=tn(256,(A,T)=>{A.fillStyle="#bb8956",A.fillRect(0,0,T,T);for(let D=0;D<950;D++){A.strokeStyle=j()<.5?"#491f0e33":"#f6c09129",A.beginPath();let F=j()*T,U=j()*360-110;A.moveTo(U,F),A.quadraticCurveTo(U+50,F+j()*2,U+120,F+.15),A.stroke()}});t.colorSpace=$e;const e=Pt(10977637,{map:t,bumpMap:t,bumpScale:.02}),i=Pt(6635821),r=Pt(16383231),s=Pt(3746595,{metalness:.48}),o=Pt(14261573,{metalness:.34,roughness:.28}),a=xe(16773038),c=xe(16775905),f=xe(16777215,{map:re.branch,alphaTest:.4,side:ce}),u=[],p=new Vo(1,0);function l(A,T,D,F){u.push(A,T,D,F),V(p,c,A,T,D,F*.059,F*.059,F*.059)}function m(A,T,D,F=1){V(Bt,s,A,T,D,.27*F,.52*F,.27*F),V(Bt,a,A,T,D,.28*F,.368*F,.28*F);for(let U of[-1,1])for(let O of[-1,1])V(ie,s,A+U*.134*F,T,D+O*.134*F,.018*F,.44*F,.018*F);V(g,s,A,T+.318*F,D,.32*F,.21*F,.32*F,mt*.25),l(A,T,D,2.15*F)}const g=new zs(1,1,4);for(let A=0;A<76;A++){let T=7+(A+.5)*.25,D=.09+.28*B(mt*(T-7)/19);V(Bt,e,0,D-.117,T,5,.23,.242,0,new Dt().setScalar(.7+j()*.42));for(let F of[-1,1])V(fe,r,F*2.13,D,T,.39,.06+j()*.075,.37)}for(let A of[-1,1]){let T=2.34*A;for(let D=0;D<=10;D++){const F=7+1.9*D,U=.09+.28*B(mt*D/10);if(V(ie,i,T,U-.22,F,.143,2.95,.143),D%5===0?m(T,U+1.51,F):V(fe,r,T,U+1.26,F,.18,.11,.18),D===10)break;for(let[O,z,k]of[[.49,.064,e],[1.08,.098,e],[1.17,.059,r],[-.28,.207,i]])It(st(T,U+O,F),st(T,.09+.28*B(mt*(D+1)/10)+O,F+1.9),z,k)}}const v=(A,T,D)=>st(B(A)*T,D,Y(A)*T-10),d=A=>9.65-.084*A+2.1*Math.exp(-A*.32),h=[],x=[],y=[];for(let A=0;A<=97;A++){const T=A-2;for(let D=0;D<=192;D++){let F=D*Qi/192,U=d(T)+(.41*B(F*15+T*.067)+.19*B(F*34-T*.17)+.11*B(F*61+T*.24))*(1+1.85*Math.exp(-pe(0,T)*.28));(D<8||D>184)&&(U=9.65-.084*T),T>5&&qt(D-96)<7&&(U=9.65-.084*T),T>6&&T<51&&(U=qe(U,10.17-.079*T)),h.push(...v(F,U,T).toArray()),x.push(D/16,T/7);const O=T>=7&&T<11&&D>=91&&D<101;if(D<192&&A<97&&!O&&(T>=6||D>=6&&D<186)){const z=A*193+D;y.push(z,z+1,z+193,z+1,z+194,z+193)}}}const _=new _e;_.setAttribute("position",new Wt(h,3)),_.setAttribute("uv",new Wt(x,2)),_.setIndex(y),_.computeVertexNormals();const R=Fe(_,n);R.castShadow=!0,R.receiveShadow=!0;for(let A=0;A<18;A++){const T=.39+A*.323;qt(T-mt)<.32||(It(v(T,7.5,9),v(T,14+j()*2,-1.6),1.36,n),V(fe,r,...v(T,14.24,.22).toArray(),1.35,.64,2.79,T))}for(let A=0;A<46;A++){let T=-.35-A*.4;V(Bt,e,0,-.025,T,2*Math.sqrt(pe(3,98-(T+10)**2)),.21,.395)}V(ie,i,0,10.89,-10,9.58,.28,9.6);for(let A=0;A<36;A++){const T=(A+.5)*Qi/36;if(!(A<1||A>34)){if(A===17||A===18){V(Bt,e,...v(T,8.57,2.96).toArray(),1.58,6.31,.36,T);continue}V(Bt,e,...v(T,8.57,5.35).toArray(),1.58,10.85,.36,T),V(ie,i,...v(T,8.3,5.35).toArray(),.12,10.87,.12),A%3===1&&m(...v(T,8,3.2).toArray(),1.55)}}for(let A of[-1,1]){V(Bt,i,A*1.91,2.86,-.9,.52,5.86,2.12),V(ie,e,A*1.72,1.99,.21,.21,4,.21),m(A*2.29,2.77,.43,1.6);for(let T=0;T<6;T++)V(Bt,e,A*(1.96+T*.257),1.95,.16,.25,3.92,.18);for(let T of[.65,3.22])V(Bt,s,A*2.55,T,.28,1.44,.134,.077)}for(let A=0;A<24;A++){const T=U=>st(1.72*Y(U),3.9+1.72*B(U),.23);It(T(A*mt/24),T((A+1)*mt/24),.22,e);const D=(A+.5)*mt/24,F=2.72-1.72*B(D);V(Bt,i,1.72*Y(D),6.62-F*.5,-.87,.27,F,2.12),l(...T(D).add(st(0,0,.23)).toArray(),.68)}for(let A=0;A<4;A++){const T=.45+A*.63;for(const D of[-1])V(Bt,e,D*5.7,T,-11,3.8,.25,1.12)}const w=rx({wood:e,brass:o,timber:i,iron:s,bulb:l});for(let A=0;A<20;A++){const T=A*Qi/20;l(...v(T,2,5.31).toArray(),2.2),It(v(T,2,5.3),v(T+Qi/20,2,5.3),.068,o),A%4===0&&It(v(T,2,5.31),st(0,10.8,-10),.035,s)}for(const[A,T,D,F]of[[1,3.8,36,11],[-10,4.7,110,15],[-15,2.5,31,9]]){const U=new Go(16756051,D,F);U.position.set(0,T,A),Be.add(U)}An(),Qv({wood:e,brass:o,timber:i,snow:r,lantern:m,bulb:l});const C=cr.clone().translate(.47,0,0);for(let A=0;A<124;A++){const T=A*mt/20+.31,D=12+(T-mt)*2.63;if(D<9||D>45||Y(T)>.89&&D<15)continue;const F=d(D),U=v(T,F-.38,D),O=3.1+j()*3.6;for(const z of[-.55,.18,.75])V(C,f,...U.toArray(),O,O*.35,1,[z,mt/2-T,-.08,"YZX"])}for(let A=0;A<32;A++){const T=55+A*1.266,D=A/32,F=(24*(1-D)+2.6)*(1+.055*B(A*2.3));for(let U=0;U<34;U++){const O=(U+j()*.5)*Qi/34,z=(F-d(T)*.63)*(.81+j()*.29),k=v(O,d(T)*.62,T+j()*1.7);A<6&&(k.y+=4.5*(1-A/6));let G=D*.33-.12+.19*(j()-.5);for(let q of[0,1.08,-.84])V(C,f,...k.toArray(),z,z*.29,1,[q,mt/2-O,G,"YZX"],new Dt(.87,.91,1).multiplyScalar(.62+.32*j()))}if(A%2===0){const U=T+1.77+pe(0,4.5*(1-A/6)),O=z=>v(z,F*.9,U-1.35*(1-Y(7*z)));for(let z=0;z<112;z++){const k=z*Qi/112,G=O(k),q=O((z+1)*Qi/112);if(It(G,q,.034,o),l(...G.toArray(),1.26+j()*.85),z%4===0){const xt=(.2+.123*j())*(1-.48*D),bt=G.clone().add(st(0,-.32-xt,0));It(G,bt,.017,o),V(ie,o,bt.x,bt.y+xt,bt.z,.07,.102,.07),V(fe,z%3?o:ox,...bt.toArray(),xt,xt*1.03,xt)}z%16===0&&It(v(k,d(T)-.13,T+1.4),G,.09,i)}}}for(let A=0;A<16;A++){const T=A*mt/8,D=A%2?.99:A%4?2.1:3.66,F=st(Y(T)*D,99+B(T)*D,-10);It(st(0,99,-10),F,.135,a);for(let U=1;U<9;U++)l(...st(0,99,-10).lerp(F,U/9).toArray(),1.92)}l(0,99,-10,17),An();const E=new _e,M=[],S=[];for(let A=0;A<u.length;A+=4)M.push(...u.slice(A,A+3)),S.push(u[A+3]);E.setAttribute("position",new Wt(M,3)),E.setAttribute("radius",new Wt(S,1));const b=new Mi(E,new He({transparent:!0,depthWrite:!1,blending:ei,uniforms:{size:{value:900}},vertexShader:"attribute float radius;uniform float size;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(size*radius/max(1.,-p.z),3.,200.);}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5)*2.;float b=exp(-d*5.)+.6*exp(-d*19.);gl_FragColor=vec4(1.,.59,.21,b);}"}));return Be.add(b),{lights:b,flame:w}}const ox=Pt(11345938,{roughness:.23,metalness:.21});function al(n,t=1,e=1,i=.036){const r=[],s=[],o=[];for(let f=0;f<n.length;f++){const[u,p]=n[f];for(let l=0;l<=28;l++){const m=l/28*mt*2,g=d=>Math.sign(d)*Math.abs(d)**e,v=1+i*(B(m*6+u*14)+.45*B(13*m-u*9)+.36*B(4*m+u*21));if(r.push(p*v*g(B(m)),u+i*.012*B(m*3+f*.4),t*p*g(Y(m))*v),s.push(l/28,f/(n.length-1)),f&&l){const d=f*29+l;o.push(d-28-2,d-28-1,d,d-28-2,d,d-1)}}}const c=new _e;return c.setIndex(o),c.setAttribute("position",new Wt(r,3)),c.setAttribute("uv",new Wt(s,2)),c.computeVertexNormals(),c}const ax=al([[-.074,.02],[-.071,.207],[-.056,.247],[-.032,.243],[-.01,.259],[.031,.27],[.065,.248],[.085,.248],[.125,.263],[.165,.25],[.187,.235],[.21,.247],[.26,.242],[.33,.251],[.4,.267],[.45,.263],[.491,.218],[.51,.126],[.52,.04]],.756,.85,.038),cx=al([[-.5,.19],[-.486,.354],[-.439,.374],[-.41,.415],[-.39,.443],[-.33,.432],[-.31,.47],[-.25,.479],[-.208,.457],[-.09,.494],[.066,.525],[.202,.52],[.359,.494],[.41,.413],[.469,.291],[.48,.16],[.5,.04]],.97,.94,.052),lx=al([[-.5,.137],[-.47,.472],[-.45,.492],[-.4,.498],[-.34,.442],[-.318,.478],[-.294,.454],[-.21,.498],[-.14,.478],[-.04,.47],[.178,.496],[.234,.522],[.31,.512],[.41,.447],[.48,.349],[.5,.16]],1,.88,.036);function fx(){const n=tn(128,(t,e)=>{t.fillStyle="#aaa",t.fillRect(0,0,e,e);for(let i=0;i<e;i+=4)t.fillStyle="#898989",t.fillRect(i,0,1,e),t.fillStyle="#ccc",t.fillRect(0,i,e,1)});return n.repeat.set(6,4),n}const fs=new H;function Dn(n,t,e,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;fs.copy(t),fs[i]=0,fs.normalize();const f=.5*o/(o+a),u=1-fs.angleTo(n)/c;return Math.sign(fs[e])===1?u*f:a/(o+a)+f+f*(1-u)}class ux extends yi{constructor(t=1,e=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,e/2,i/2,s),super(1,1,1,r,r,r),r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new H,c=new H,f=new H(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,l=this.attributes.uv.array,m=u.length/6,g=new H,v=.5/r;for(let d=0,h=0;d<u.length;d+=3,h+=2)switch(a.fromArray(u,d),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[d+0]=f.x*Math.sign(a.x)+c.x*s,u[d+1]=f.y*Math.sign(a.y)+c.y*s,u[d+2]=f.z*Math.sign(a.z)+c.z*s,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/m)){case 0:g.set(1,0,0),l[h+0]=Dn(g,c,"z","y",s,i),l[h+1]=1-Dn(g,c,"y","z",s,e);break;case 1:g.set(-1,0,0),l[h+0]=1-Dn(g,c,"z","y",s,i),l[h+1]=1-Dn(g,c,"y","z",s,e);break;case 2:g.set(0,1,0),l[h+0]=1-Dn(g,c,"x","z",s,t),l[h+1]=Dn(g,c,"z","x",s,i);break;case 3:g.set(0,-1,0),l[h+0]=1-Dn(g,c,"x","z",s,t),l[h+1]=1-Dn(g,c,"z","x",s,i);break;case 4:g.set(0,0,1),l[h+0]=1-Dn(g,c,"x","y",s,t),l[h+1]=1-Dn(g,c,"y","x",s,e);break;case 5:g.set(0,0,-1),l[h+0]=Dn(g,c,"x","y",s,t),l[h+1]=1-Dn(g,c,"y","x",s,e);break}}}const In=Pt(1777705),Cr=Pt(2502723),Da=Pt(12853779),Rr=Pt(15742489),us=Pt(15721934),hs=Pt(1186597),hx=Pt(4751769,{metalness:.32,roughness:.16}),_o=Pt(12241355,{metalness:.33}),Ce=new ux(1,1,1,3,.15);function me(n,t,e,i,r,s,o,a,c){const f=Fe(t,e,n);return f.scale.set(o,a,c),f.position.set(i,r,s),f.castShadow=!0,f.receiveShadow=!0,f}function ds(n){const t=new Kn;return n.add(t),t}function ps(n,t,e){n.position.copy(t).lerp(e,.5);const i=e.clone().sub(t);n.scale.y=i.length()+.042,n.quaternion.setFromUnitVectors(st(0,1,0),i.normalize())}function dx(){const n=new wu;return n.moveTo(-.93,0),n.lineTo(.62,0),n.quadraticCurveTo(.91,.015,.99,.18),n.lineTo(.99,.2),n.quadraticCurveTo(.91,.045,.62,.028),n.lineTo(-.93,.03),n.closePath(),new $c(n,{depth:.112,bevelEnabled:!1}).translate(0,0,-.056).rotateY(mt*.5)}function px(){const n=tn(128,(l,m)=>{let g=l.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(13,24,51,.51)"),g.addColorStop(.43,"rgba(33,50,76,.27)"),g.addColorStop(1,"rgba(25,45,70,0)"),l.fillStyle=g,l.fillRect(0,0,m,m)}),t=new Fs({map:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),e=fx();for(const l of[Da,Rr,us,Cr])l.bumpMap=e,l.bumpScale=.012,l.roughness=.72;const i=Pt(9575701),r=Pt(13142352),s=Pt(14930341),o=ds(Be),a=ds(o),c=[],f=dx();me(a,ax,Rr,0,0,0,1,1,1),me(a,fe,i,0,.467,.076,.244,.139,.193),me(a,fe,Da,0,.444,.146,.222,.128,.148),me(a,Ce,In,0,.235,-.193,.016,.542,.017),me(a,Ce,Cr,0,.232,.218,.323,.45,.176),me(a,Ce,In,0,.164,.312,.29,.256,.089),me(a,Ce,Cr,0,.167,.342,.255,.218,.065),me(a,Ce,In,0,.352,.26,.351,.15,.164),me(a,Ce,r,0,.364,.346,.069,.06,.009).rotation.z=mt*.25;for(const l of[-1,1])me(a,Ce,hs,l*.16,.35,.03,.048,.431,.408).rotation.z=-l*.182,me(a,Ce,hs,l*.112,.238,.349,.032,.39,.044),me(a,Ce,_o,l*.112,.259,.378,.041,.056,.017),me(a,Ce,In,l*.112,.259,.39,.023,.032,.008),me(a,Ce,r,l*.114,.106,.375,.023,.168,.009),me(a,Ce,s,l*.064,.175,.379,.105,.01,.007).rotation.z=-l*.44;const u=ds(a);u.position.y=.68,me(u,fe,In,0,-.055,0,.142,.174,.151),me(u,fe,Cr,0,.041,.002,.172,.162,.187),me(u,fe,hs,0,.013,-.023,.177,.041,.186),me(u,Ce,hx,0,.009,-.15,.29,.115,.099),me(u,Ce,hs,0,.071,-.164,.31,.021,.105),me(u,Ce,_o,0,.038,.18,.076,.013,.009);for(let l of[-1,1])me(u,Ce,hs,l*.144,-.052,.022,.066,.143,.133),me(u,Ce,In,l*.064,.181,.025,.025,.011,.112).rotation.z=-l*.36,me(u,Ce,Rr,l*.152,.022,.079,.015,.031,.112).rotation.y=-l*.53;u.children[1].material=Pt(1845816,{roughness:.24,metalness:.15});for(let l of[-1,1]){const m=ds(o),g=ds(m),v=Fe(new Ve(.42,2.21),t,g);v.rotation.x=-mt/2,v.position.y=-.001,me(g,f,In,0,0,0,1,1,1),me(g,Ce,Rr,0,.033,.52,.092,.009,.56),me(g,Ce,Rr,0,.033,-.486,.092,.009,.31),me(g,Ce,_o,0,.038,.73,.096,.009,.06),me(m,Ce,Cr,0,.115,-.033,.147,.158,.339),me(m,Ce,In,0,.226,.014,.163,.212,.19);for(let M=0;M<3;M++)me(m,Ce,_o,0,.16+.047*M,-.047,.17,.018,.127);const d=(M,S)=>me(o,M===us?lx:cx,M,0,0,0,S,1,S),h=d(us,.236),x=d(us,.206),y=d(Rr,.184),_=d(Da,.162);me(y,Ce,i,0,-.323,0,.938,.105,.931),me(y,Ce,s,l*.47,.12,.011,.067,.224,.36),me(_,Ce,In,0,-.38,0,.84,.178,.87),me(x,Ce,Cr,0,-.361,.001,.976,.21,1.03);const R=me(o,fe,In,0,0,0,.077,.09,.088),w=me(o,ie,In,0,0,0,.009,1,.009),C=me(o,ie,In,0,0,0,.052,.013,.052),E=me(o,fe,us,0,0,0,.105,.115,.114);c.push({shoe:m,boards:g,k:l,upper:h,lower:x,arm:y,fore:_,glove:R,pole:w,rim:C,kneePad:E})}let p=0;return(l,m,g)=>{const{x:v,z:d,yaw:h,walk:x,lean:y,speed:_}=l,R=ol(l),w=x?0:l.air?1:qe(_/10,1),C=l.air||0,E=l.circling?qe(1,C/3):0,M=qe(1,C*1.8)*(1-.73*E)+.72*(l.impact||0);o.visible=!g,o.position.set(v,R+C,d),o.rotation.set(l.flightPitch||0,-h,-E*y*.26,"YXZ"),p+=m*qt(_)*2.82;const S=x?.923+(_?.021*B(2*p):0):.89-.184*w-.066*qt(y)-.127*M;a.position.set(y*.202,S,x?0:.078*w),a.rotation.set(x?l.zone==="stairs"&&l.way>0?-.165:-.05:-.17-.399*w,.15*y,-y*.32),u.rotation.x=-.74*a.rotation.x,u.rotation.y=-.24*y;for(const{shoe:b,boards:A,k:T,upper:D,lower:F,arm:U,fore:O,glove:z,pole:k,rim:G,kneePad:q}of c){const xt=x&&_?B(p)*T:0,bt=xt*(l.zone==="stairs"?.245:.32),Q=T*(x?.12:.183+.037*qt(y)),ht=nt=>C?0:l.zone==="stairs"?Jv(l.arc-nt*Y(h-l.heading))-R:l.zone==="deck"?0:Ds(v+Q*Y(h)-nt*B(h),d+Q*B(h)+nt*Y(h))-R;b.position.set(Q,ht(bt)+(x?-.032+(_?pe(0,-T*Y(p))*(l.zone==="stairs"?.203:.12):0):.005+qt(y)*.018),bt),b.rotation.x=x?0:C?l.circling?0:se(l.vy*.037,-.42,.22):Math.atan((ht(-.78)-ht(.78))/1.56),b.rotation.z=-y*.33,A.visible=G.visible=k.visible=!x;const At=a.position.clone().add(st(T*.129,0,0)),vt=b.position.clone().add(st(0,.182,0)),K=vt.clone().lerp(At,.49);K.z-=Math.sqrt(pe(.002,.393**2-At.distanceToSquared(vt)/4)),K.x+=y*.105,q.position.copy(K),ps(D,At,K),ps(F,K,vt);const it=st(T*.21,.442,0).applyQuaternion(a.quaternion).add(a.position),dt=it.clone().add(st(T*(x?.072:.122+.28*E),-.286,.115+w*.078-xt*.102)),St=dt.clone().add(st(T*(x?.012:.064+.19*E),x?-.251:-.19+.09*w,(x?-.134:-.247)-xt*.16));if(ps(U,it,dt),ps(O,dt,St),z.position.copy(St),x)continue;let tt=St.clone().add(st(T*(.36+.19*w-.26*E),0,.43+.54*w));tt.y=C?.09+M*.24:Ds(v+tt.x*Y(h)-tt.z*B(h),d+tt.x*B(h)+tt.z*Y(h))-R+.025+.096*w,ps(k,St,tt),G.position.copy(tt).lerp(St,.051)}}}const wt={};function Vu(){Bu(wt),Object.assign(wt,{x:on(Ec),z:Ec,offset:0,yaw:0,lean:0,speed:0,running:!1,walk:!1,auto:!1,arrived:!1,vx:0,braking:!1})}Vu();function mx(){const n=wt;return n.zone!=="hallway"||n.walk&&n.z<26.1?!1:(n.walk=!n.walk,n.auto=!1,n.running=!1,n.vx=n.speed=n.lean=0,n.offset=n.x-on(n.z),n.walk||(n.offset=se(n.offset,-5.5,5.5),n.x=on(n.z)+n.offset,n.yaw=0),!0)}function gx(n,t,e){const i=wt,{left:r,forward:s,brake:o}=t,a=r;if(i.walk){if(tx(i,n,t,e))return;let f=a*Y(e)+s*B(e),u=a*B(e)-s*Y(e);i.auto&&(f=se(-i.x,-1,1),u=-1,i.z<-7.2&&(i.auto=!1,f=u=0));const p=Math.hypot(f,u),l=n*3.9/pe(1,p);let m=i.x+f*l,g=se(i.z+u*l,-15.01,Ec+8);if(g<26&&g>6.8&&(qt(i.x)>2.04&&i.z>=26?g=26.02:qt(i.x)>2.04&&i.z<=6.8?g=6.8:m=se(m,-2.01,2.01)),g<=6.8&&g>-2.24){const v=se(1.33+(g-.72)*.66,1.32,4.45);qt(m)>v&&qt(i.x)>v+.005&&(g=i.z,m=i.x+f*l),m=se(m,-se(1.33+(g-.72)*.66,1.32,4.45),se(1.33+(g-.72)*.66,1.32,4.45))}if(g<=-2.24){if(!i.auto&&m>1.65&&i.x<=1.65&&qt(g+7.6)<.75&&f>.1){Ao(i,1);return}g<-6.38&&g>-11.65&&(m=qe(m,1.65));const v=Math.sqrt(pe(0,7.96**2-(g+10)**2))+.42;m=se(m,-v,v),g<-7&&g>-12.4&&(m=se(m,-3.36,3.36)),g<=-12.4&&(m=se(m,-1.46,1.46))}if(g>26){m=se(m,on(g)-6.13,on(g)+6.13);for(const v of Tc)if((m-v.x)**2+(g-v.z)**2<v.r**2){m=i.x,g=i.z;break}}if(i.speed=Math.hypot(m-i.x,g-i.z)/n,i.speed>.05){let v=Math.atan2(m-i.x,i.z-g)-i.yaw;i.yaw+=Math.atan2(B(v),Y(v))*qe(1,11*n)}i.x=m,i.z=g,i.arrived=g<-3;return}s>.15&&!o&&i.z>26.4&&(i.running=!0);const c=o||s<-.3;if(i.braking=c,i.running){const f=se((Zn(i.x,i.z+.65)-Zn(i.x,i.z-.65))/1.3,0,.47);i.speed+=n*(c?-14:3.2+8*f-.021*i.speed**2-.65*qt(a)),i.speed=se(i.speed,0,qe(15.1,Math.sqrt(pe(0,13.6*(i.z-26.38))))),(!i.speed||i.z<=26.4)&&(i.speed=0,i.running=!1)}if(i.speed>0){const f=i.x,u=i.z;i.vx=ve(i.vx,a*qe(7,i.speed*.67),n*6);const p=(on(i.z-1)-on(i.z+1))*.5;i.z-=n*i.speed/Math.hypot(1,p+i.vx/pe(.1,i.speed));const l=i.walk?10:5.22*Ke(26,45,i.z)+.72;i.offset=se(i.offset+i.vx*n,-l,l),(i.auto||!a)&&(i.offset*=Math.exp(-n*(i.auto?1.9:.16))),i.x=on(i.z)+i.offset;const m=Math.atan2(i.x-f,u-i.z);i.yaw=ve(i.yaw,m,n*9),i.lean=ve(i.lean,se((m-i.yaw)*2+a*.35,-.91,.91),n*7)}else i.lean*=Math.exp(-9*n),i.vx=0;i.z<26.5&&i.auto&&(i.walk=!0,i.speed=0,i.running=!1,i.lean=0)}const sn=new URLSearchParams(location.search).get("mode")!=="explore",Gt=n=>document.getElementById(n),ms=document.querySelector("dialog");async function vx(){const n=new ng({antialias:!0,powerPreference:"high-performance"}),t=n.domElement;document.body.append(t),n.shadowMap.enabled=!0,n.shadowMap.type=Vf,await jg();const e=Zg();let i,r,s;sn?(Xu(new URLSearchParams(location.search).get("mode")!=="race"),Xg(Pe),jt?(Gt("reset").title="回到冰湖 R",Gt("reset").setAttribute("aria-label","回到冰湖"),dl(wt),new URLSearchParams(location.search).get("scene")==="ice"&&(wt.section=8,wt.meters=Fi[8].from,Ic(wt))):Ua(wt),i=Xv(e),document.title="雪夜环游 · 连续滑雪",Gt("go").textContent="按住前进",Gt("go").setAttribute("aria-keyshortcuts","w ArrowUp"),Gt("auto").hidden=!0,document.body.classList.add("ski"),Gt("mode").hidden=!0,Gt("resume").textContent="回到雪道",Gt("difficulty").hidden=!1,Gt("difficulty").textContent=jt?"切换到计时挑战，重新出发":"切换到飞行赏景，重新出发",Gt("difficulty").onclick=()=>{const k=new URL(location.href);k.searchParams.set("mode",jt?"race":"ski"),location.assign(k)},Gt("instructions").innerHTML='<p>飞行赏景会自动从雪地起飞，沿树身螺旋上升，再绕回雪地。冰湖绕一圈，半圈时从跟拍转为俯瞰。巨杉绕三圈后穿进树洞，其余各绕两圈。持续按住前进即可，松手停在当前角度。按 S 或空格可以更慢地看。A / D 可在进场前调整走线。</p><p>挑战模式每圈 42 道旗门，计时只算滑行时间。避开红白挡板，碰撞或撞雪堤会失衡并罚 3 秒，漏门罚 2 秒。按 A / D 或左右方向键穿过两杆之间，漏门会掉速并中断连过。金色旗门是跳坡，以 40 km/h 以上通过即可腾空。冰面要提前收方向，遇到横风要反向修正。</p><p>长按屏幕下方的前进按钮，或按住 W / ↑ 滑雪，松开停在原地。A / D 转向，滑行时按 Shift 加速，S 或空格减速。手机左侧摇杆上推也能前进。</p><p>停下后拖动画面环视，滚轮或双指缩放。点「看树」或按 F 对准本段的圣诞树，再点一次回正。按住前进，会自动转回雪道。</p><p>C 切换视角，M 开关环境声，H 隐藏界面，双击恢复，R 回起点。</p><p><a href="?mode=explore">单独游览森林巨杉 · 进入树洞和栈道 ↗</a></p>',Gt("brake").textContent="减速"):(document.title="雪夜环游 · 森林巨杉",Gt("label").textContent="森林巨杉",ix(),{lights:r,flame:s}=sx(),Gt("instructions").insertAdjacentHTML("beforeend",'<p><a href="?mode=ski">返回连续滑雪 ↗</a></p>'));const o=px(),a=qv(),c=sn?Kg(n):()=>n.render(Be,Zt);let f=0,u=0,p=0,l=0,m,g,v=performance.now(),d,h=0;const x=new Set,y={x:0,y:0,brake:!1};function _(){n.setPixelRatio(qe(devicePixelRatio,Math.sqrt(23e5/innerWidth/innerHeight),2)),n.setSize(innerWidth,innerHeight),Zt.aspect=innerWidth/innerHeight,r&&(r.material.uniforms.size.value=t.height*.74)}_(),window.addEventListener("resize",_);const R=k=>{clearTimeout(d),Gt("toast").textContent=k,d=setTimeout(()=>Gt("toast").textContent="",2300)};function w(k=wt.challenge){U(),b?.reset(),sn?jt?dl(wt):Ua(wt,k):Vu(),a.clear(),u=p=f=0,Gt("toast").textContent="",h=0}function C(){if(sn){U();return}if(wt.auto){wt.auto=!1,wt.running=!1,wt.speed=0;return}wt.arrived||wt.zone!=="hallway"?Df(wt,wt.zone==="deck"?-1:wt.way):(wt.auto=!0,wt.running=!wt.walk),u=p=f=0,h=0}function E(){if(!sn){if(wt.arrived||wt.zone!=="hallway"){C();return}if(wt.speed>.5&&!wt.walk){R("先按住刹车，停稳后再卸板");return}if(!mx()){R("沿木桥返回雪坡后可穿板");return}u=p=0,a.breakLine()}}const M={reverse:()=>{Df(wt,-wt.way),u=p=0},go:()=>{sn||(wt.running=!0)},mode:E,auto:C,reset:w,camera:()=>{b?.reset(),f=(f+1)%3,u=p=0,R(["跟随视角","第一人称","侧面跟拍"][f])},sound:async()=>{const k=await Yv();Gt("waves").setAttribute("d",k?"M16 8q4 4 0 8M19 5q7 7 0 14":"M16 9l6 6m0-6-6 6")},help:()=>{U(),ms.showModal()},close:()=>ms.close(),resume:()=>ms.close()};for(const[k,G]of Object.entries(M))Gt(k).onclick=q=>{q.currentTarget.blur(),G()};const S={KeyF:()=>{wt.running||b?.aim()},Equal:()=>b?.zoomBy(1.23),Minus:()=>b?.zoomBy(1/1.23),KeyR:w,KeyE:E,KeyC:M.camera,KeyM:M.sound,KeyH:()=>{Gt("hud").hidden=!Gt("hud").hidden},KeyP:C};window.addEventListener("keydown",k=>{ms.open||k.metaKey||k.ctrlKey||k.altKey||((k.code==="Space"||k.code.startsWith("Arrow"))&&k.preventDefault(),sn&&k.target===Gt("go")&&["Space","Enter"].includes(k.code)&&k.preventDefault(),!k.repeat&&(x.add(k.code),S[k.code]&&S[k.code]()))}),window.addEventListener("keyup",k=>x.delete(k.code)),t.ondblclick=()=>{Gt("hud").hidden=!1},t.onpointerdown=k=>{t.setPointerCapture(k.pointerId),m=[k.clientX,k.clientY]},t.onpointermove=k=>{m&&(u-=(k.clientX-m[0])*.006,p=se(p+(k.clientY-m[1])*.004,-.55,1.27),m=[k.clientX,k.clientY],h=performance.now())},t.onlostpointercapture=()=>m=null;const b=sn?Jg(t,Gt("focusTree")):null;let A=null;const T=Gt("go");sn&&(T.onpointerdown=k=>{k.button!==0||A!==null||(k.preventDefault(),A=k.pointerId,T.setPointerCapture(A))},T.onlostpointercapture=T.onpointercancel=T.onpointerup=k=>{A===k.pointerId&&(A=null)},T.oncontextmenu=k=>k.preventDefault());const D=Gt("pad"),F=()=>{g=!1,y.x=y.y=0,D.firstChild.style.transform="none"};D.onpointerdown=k=>{D.setPointerCapture(k.pointerId),g=!0,D.onpointermove(k)},D.onpointermove=k=>{if(!g)return;const G=D.getBoundingClientRect();y.x=se((k.clientX-G.left-G.width/2)/29,-1,1),y.y=se((G.top+G.height/2-k.clientY)/29,-1,1),D.firstChild.style.transform="translate("+y.x*26+"px,"+-y.y*26+"px)"},D.onpointerup=D.onpointercancel=D.onlostpointercapture=F,Gt("brake").onpointerdown=k=>{y.brake=!0,Gt("brake").setPointerCapture(k.pointerId)},Gt("brake").onlostpointercapture=()=>y.brake=!1;function U(){x.clear(),F(),y.brake=!1,m=null,A=null,b?.release(),sn&&Ro(wt)}window.addEventListener("blur",U),document.addEventListener("visibilitychange",()=>{document.hidden&&U()});const O=(...k)=>k.some(G=>x.has(G))?1:0;function z(k){const G=ms.open||document.hidden?0:qe(.078,pe(0,(k-v)/1e3));v=k;const q={left:se(y.x+O("KeyD","ArrowRight")-O("KeyA","ArrowLeft"),-1,1),forward:se(y.y+O("KeyW","ArrowUp")-O("KeyS","ArrowDown"),-1,1),brake:!!O("Space")||y.brake};if(sn){const L=O("KeyW","ArrowUp")||document.activeElement===T&&O("Enter","Space");q.forward=A!==null||L?1:Math.max(0,y.y),q.fast=!!O("ShiftLeft","ShiftRight"),q.brake=y.brake||!!O("KeyS","ArrowDown")||!!O("Space")&&document.activeElement!==T,q.forward<=.12&&Ro(wt)}(q.left||q.forward||q.brake)&&(wt.auto=!1,wt.approach=!1),l+=G;const xt=wt.lap;for(;l>=.01;)jt?nh(wt,.01,q):sn?Ku(wt,.01,q):gx(.01,q,u),l-=.01;sn&&wt.lap!==xt&&a.nextLap(),!sn&&!m&&(wt.auto||!wt.walk&&wt.running)&&k-h>1550&&(u*=Math.exp(-3*G),p*=Math.exp(-3*G));const{x:bt,z:Q,speed:ht,walk:At}=wt,vt=ol(wt),K=b?.step(wt.running,G),it=i?i(wt,f,K,k*.001,t.height):nx(wt,f,u,p,G);e.position.copy(Zt.position);const dt=Math.round(bt*16)/16,St=Math.round(Q*16)/16,tt=vt+(jt?wt.air:0);Un.position.set(dt-55,tt+58,St-37),Un.target.position.set(dt,tt,St),s?.(k*.001);const nt=wt;if(o(nt,G,it),a.update(nt,G),jv(nt),sn){const{i:L,u:ot}=Fn(jt?wt.station:-Q),W=Us(L),rt=Ni(W+1);Zv(wt,L,ot),Gt("label").textContent=ze[L][0],Gt("edition").textContent=(wt.challenge?Ns[L].name:"雪夜环游")+"　"+String(W+1).padStart(2,"0")+" / "+ze.length,Gt("speed").textContent=Math.floor(nt.speed*3.6),Gt("distance").textContent=Math.ceil(ot<0?-ot:ke-ot),Gt("unit").textContent=ot<0?"距"+ze[L][0]:"距"+ze[rt][0],Gt("where").textContent="第 "+(wt.lap+1)+" 圈",Gt("go").classList.toggle("moving",wt.running),Gt("go").classList.toggle("keyboard",jt&&wt.running&&A===null&&document.activeElement!==T);const et=wt.challenge;if(Gt("hint").textContent=et?wt.running?"A / D 转向　·　S 减速　·　Shift 加速　·　松手停下":"按住 W / ↑ 前进　·　A / D 穿旗门　·　松开环视　·　F 看树":wt.running?ze[L][1]:"按住 W / ↑ 前进　·　松开停下　·　拖动环视　·　滚轮缩放",jt){const pt=Fi[L],gt=Math.min(pt.turns,1+Math.floor(wt.revolution*pt.turns)),N=wt.meters<pt.from?"腾空入弯":L===8?wt.revolution<.5?"环湖滑行":"冰湖俯瞰":Math.abs(wt.revolution-pt.apex)<.05?L===7?"冰穹悬星":"树冠巡游":wt.revolution<pt.apex?"螺旋上升":"回旋下降";Gt("edition").textContent=(wt.circling?N:"雪夜环游")+"　"+String(W+1).padStart(2,"0")+" / "+ze.length,Gt("distance").textContent=wt.circling?wt.air.toFixed(1):Math.ceil(wt.meters<pt.launch?pt.launch-wt.meters:pt.length-wt.meters+Fi[rt].launch),Gt("distance").nextSibling.textContent=" m",Gt("unit").textContent=wt.circling?"离地 · "+gt+" / "+pt.turns+" 圈":wt.meters<pt.launch?"距"+ze[L][0]:"距"+ze[rt][0],Gt("hint").textContent=wt.running?wt.circling?"按住 S 放慢　·　松开前进停下":wt.meters<pt.launch?"保持前进，靠近后自动起飞":"沿雪道前往"+ze[rt][0]:"按住 W / ↑ 前进　·　松手停下　·　拖动环视　·　滚轮缩放"}if(Gt("race").hidden=!et||K.focusMix>.28,et){const pt=ju(-Q),gt=Ff(-Q),N=gt&&(!pt||gt.d<pt.d),P=pt?pt.x-wt.offset:0,J=pt?Math.abs(P)<pt.r*.82?"↑":P<0?"←":"→":"";Gt("score").textContent=wt.hits+" / "+Of.length+" 门　"+(wt.clock+3*wt.collisions+2*(wt.passed-wt.hits)).toFixed(1)+" s",Gt("target").textContent=N?(gt.open>0?"→ 右绕 ":"← 左绕 ")+Math.ceil(gt.d+Q)+" m":pt?J+" "+(pt.ramp?"飞跳":"旗门")+"  "+Math.ceil(pt.d+Q)+" m":"终点冲刺",Gt("target").classList.toggle("gold",!!pt?.ramp||!!N),Gt("result").textContent=wt.feedbackTime>0?wt.feedback:wt.air?"腾空":pt?.ramp?"保持 40 km/h 以上":L===8?"冰面 · 提前收方向":L===9&&Math.abs(Ia(ot))>.35?Ia(ot)>0?"横风 →　向左修正":"← 横风　向右修正":Math.abs(wt.offset)>4?"深雪减速":wt.streak>1?"连过 "+wt.streak+" 门":""}Gt("heightbar").hidden=!1,Gt("progress").style.transform="scaleX("+(jt?wt.station:-Q)/(ze.length*ke)+")"}else{const L=wt.zone==="stairs",ot=wt.zone==="deck",W=wt.way>0;Gt("speed").textContent=Math.round(ht*3.6),Gt("distance").textContent=L||ot?Math.round(vt):Math.ceil(pe(0,Q)),Gt("unit").textContent=L||ot?"离地高度":"距树洞",Gt("where").textContent=ot?"树冠观景台":L?wt.arc<21?"树内楼梯":"环形栈道":Q<-.5?"树心大厅":Q<7?"巨杉树根":Q<26?"溪谷木桥":Q<44?"桥头":Q<132?"雪松林":"山脊",Gt("go").hidden=At||wt.running||Q<26.5,Gt("go").textContent=Q>181?"开始滑行":"继续滑行",Gt("mode").hidden=wt.auto||L||ot||At&&Q<26.1||!At&&(ht>.5||Q>181&&innerWidth<560),Gt("mode").textContent=At?"穿上雪板":"卸板步行",Gt("auto").textContent=wt.auto?"暂停游览":ot?"返回大厅":L?W?"继续登高":"继续下楼":wt.arrived?"登上树冠":"自动游览",Gt("auto").classList.toggle("accent",!wt.auto&&(wt.arrived||ot)),Gt("reverse").hidden=!L,Gt("reverse").textContent=W?"下楼":"登高",Gt("end").hidden=!ot&&!wt.arrived||wt.auto||wt.approach,Gt("end").textContent=ot?"树冠观景台":"树心大厅",Gt("hint").textContent=ot?"W A S D 漫步　·　拖动看雪谷　·　E 返回":L?"W 上行　·　S 下行　·　A D 横移　·　拖动环视":wt.arrived?"E 登上树冠　·　W A S D 漫步":At?"W A S D 步行　·　拖动环视　·　R 回山顶":Q<26.5?"按 E 卸板，步行过桥":"A D 转向　·　S 刹车　·　拖动环视",Gt("brake").hidden=At,Gt("heightbar").hidden=!L,L&&(Gt("progress").style.transform="scaleX("+wt.arc/Fr+")")}c(),requestAnimationFrame(z)}window.valleyState=()=>({...wt,...sn?{...Fn(jt?wt.station:-wt.z),fov:Zt.fov,viewDir:Zt.getWorldDirection(st()).toArray()}:{},draws:n.info.render.calls,triangles:n.info.render.triangles,width:t.width,height:t.height}),z(performance.now()),Gt("loading").hidden=!0}vx().catch(n=>{Gt("loading").textContent="雪谷加载失败 · "+n.message,console.error(n)});
