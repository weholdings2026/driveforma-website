"use strict";
function draw(item,lang,oilMode="flush"){
 const k=item.brakeService||item.key, ink="#12192e",gold="#ffbd50",ice="#97dfff",lilac="#b4a8ff",white="#fff9ea",dark="#25314d",sil="#b9c8e2",red="#ff8062",none="none";
 const U=n=>`url(#ln-paint-${n})`, metal=U('steel'), oil=U('oil'), violet=U('amethyst'),rub=U("rubber"),rim=U("rim"),shine=U("glow"),blue=U("blue");
 const group=(body,t="",a="")=>`<g ${t?'transform="'+t+'"':""} ${a}>${body}</g>`;
 const path=(d,f=none,s=ink,w=3,attr="")=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${attr}/>`;
 const box=(x,y,w,h,r,f,s=ink,b=3,attrs="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${b}" ${attrs}/>`;
 const e=(x,y,rx,ry,f,s=ink,w=3,attr="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}" ${attr}/>`;
 const dot=(x,y,r,f,s=ink,w=3)=>e(x,y,r,r,f,s,w);
 const glint=(d,s="#ffffff",w=2.7)=>path(d,none,s,w);
 const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
 const radial=(x,y,n,body,off=0)=>rep(n,i=>group(body,`rotate(${off+i*360/n} ${x} ${y})`));
 const motion=(body,cls,x=0,y=0,extra="")=>group(body,"",`class="ln-${cls}" style="transform-origin:${x}px ${y}px;${extra}"`);
 // Use full revolutions. The bolt patterns don't share the teeth's symmetry.
 const spin=(x,y,seconds,body,rev=false)=>motion(body,"turn",x,y,`--period:${seconds}s;${rev?"animation-direction:reverse;":""}`);
 const flows=(d,col,w=4,closed=false)=>path(d,none,col,w,`class="ln-flow" stroke-dasharray="12 12"${closed?' pathLength="744"':""}`);
 const arrow=(x,y,angle,color=ice,size=1)=>group(path('M-9 -6L1 0L-9 6',none,color,4),`translate(${x} ${y}) rotate(${angle}) scale(${size})`);
 const hex=(x,y,r=6,f=metal)=>group(path('M-5 -9H5L10 0L5 9H-5L-10 0Z',f,ink,2)+glint('M-5 -5H4',white,1.6),`translate(${x} ${y}) scale(${r/10})`);
 const star=(x,y,r=8,col=gold)=>group(path("M0 -12Q2 -2 10 0Q2 2 0 12Q-2 2 -10 0Q-2 -2 0 -12",col,none),`translate(${x} ${y}) scale(${r/10})`);
 const face=(x,y,s=1)=>group(e(-9,0,3.8,5.4,ink,none)+e(9,0,3.8,5.4,ink,none)+dot(-8,-2,1.45,"white",none)+dot(10,-2,1.45,"white",none)+e(-15,6,4,2,"#ff8669",none)+e(15,6,4,2,"#ff8669",none)+path("M-4 6Q0 12 4 6",none,ink,2.7),`translate(${x} ${y}) scale(${s})`);
 const pal=(x,y,s=1,liquid=false,color=oil)=>group(motion((liquid?path("M0 -33C-4 -23 -25 -7 -24 5C-23 34 23 34 24 5Q24 -7 0 -33Z",color,ink,3.6)+glint("M-15 -1L-8 -11",white,4):path("M-18 -8Q-15 -14 -8 -14Q0 -33 8 -14L19 -11Q30 -7 18 6Q25 30 0 18Q-23 29 -17 7Q-33 -6 -18 -8Z",color,ink,3.3)+glint("M-9 -8L-2 -12",white,3))+face(0,3,.95),"bob"),`translate(${x} ${y}) rotate(9) scale(${s})`);
 const flag=(letter,x,y,tx,ty)=>{
  const color=letter==='A'?lilac:gold,d=`M${x} ${y}L${tx} ${ty}`;
  return glint(d,ink,5)+glint(d,white,2.4)+dot(tx,ty,4.8,color,ink,2)+dot(x,y,16,color,ink,2.8)+`<text x="${x}" y="${y+6.7}" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="bold" fill="${ink}">${letter}</text>`;
 };
 const tags=(a,b)=>flag("A",...a)+flag("B",...b);
 const fan=(x,y,r)=>group(dot(0,0,51,rub)+spin(0,0,4.4,radial(0,0,6,path("M-5 -6Q-26 -43 -2 -44Q6 -46 16 -39Q-1 -30 5 -8Z",metal,ink,2.5)))+dot(0,0,11,violet)+hex(0,0,6),`translate(${x} ${y}) scale(${r/51})`);
 const car=(front)=>group(path("M3 30V15Q4 10 22 9L40 -5Q47 -10 76 -8L95 7L105 11L106 29Z",metal,ink,3)+path("M32 8L46 -2H57V8ZM64 -2H75L88 8H64Z",dark,ink,2)+box(4,15,12,6,3,gold,ink,1.5)+box(95,13,10,5,2,red,ink,1.5)+[24,84].map((x,i)=>dot(x,30,12,rub)+dot(x,30,6,sil,ink,1.8)+(front==="both"||front===(i===0)?dot(x,30,16,none,gold,4)+arrow(x,4,90,gold,.95):"")).join(""),"translate(16 23) scale(.78)");
 const engine=(x,y,s=1)=>group(box(0,15,95,66,12,metal)+box(10,4,71,17,5,rub)+box(19,-3,20,10,2,oil)+box(15,71,61,18,5,dark)+box(-10,34,16,24,4,sil)+box(90,28,15,38,5,sil)+path("M31 28H68L78 41V60H24V36Z",violet)+rep(3,i=>box(33+i*12,34,7,20,3,metal,ink,1.5)),`translate(${x} ${y}) scale(${s})`);
 const pipe=(d,w=12)=>glint(d,ink,w+6)+glint(d,"#455975",w)+glint(d,sil,w*.45);
 const vanes=(x,y,rx,ry,n,col)=>group(spin(0,0,21.6,radial(0,0,n,path('M-5 -48L-4 -57H4L5 -48Z',col,ink,1.8))+dot(0,0,49,col,ink,2.6)+dot(0,0,40,rub,ink,2.4)+radial(0,0,8,hex(0,-34,4.1))),`translate(${x} ${y}) scale(${rx/57} ${ry/57})`);
 const colors={steel:['#fff9f1','#b7cce3','#7385ac','#d8e4f4','#7d8eb6'],rim:['#faf9ff','#a2afd3','#6f82a3','#42537c'],oil:['#fff2a1','#ffcd54','#fb9229','#e87136'],amethyst:['#e1d9ff','#aba2ff','#7664ed','#493caa'],rubber:['#526582','#313c59','#1a283f','#0e182a'],blue:['#ebfcff','#8dd9ff','#589bea','#6860de']};
 const defs=`<defs>${Object.entries(colors).map(([id,arr])=>`<linearGradient id="ln-paint-${id}" x1="0" x2="${id==='steel'?0:.25}" y1="0" y2="1">${arr.map((v,i)=>`<stop offset="${i/(arr.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`).join("")}<radialGradient id="ln-paint-glow"><stop stop-color="#fffade"/><stop offset=".4" stop-color="#ffbb42" stop-opacity=".62"/><stop offset="1" stop-color="#ffab30" stop-opacity="0"/></radialGradient></defs>`;
 let art="";
 
 if(k==='fd'||k==='rd'){
  // The two ends advance one tooth (8.5 and 5.3 units) per bevel cycle.
  const bevel=path("M-16 -9L-26 -27V-41H26V-27L16 -9Z",metal,ink,2.5)+'<g clip-path="url(#ln-bevel)">'+motion(rep(11,i=>glint(`M${-38.25+8.5*i} -33L${-23.85+5.3*i} -13`,dark,3.2)),"teeth")+"</g>"+glint("M-20 -37H19",white,2.5);
  const housing="M93 99Q108 72 123 60Q157 25 208 24H258Q289 25 328 87L349 104V167L316 185Q296 225 261 231H172Q131 229 102 178L86 165V105Z";
  art='<defs><clipPath id="ln-bevel"><path d="M-16 -9L-26 -27V-41H26V-27L16 -9Z"/></clipPath></defs>'+car(k==='fd')+pal(381,50,.9,true)+
  box(18,119,398,34,10,metal,ink,4)+[20,48,367,396].map(x=>box(x,113,18,46,6,rim)+glint(`M${x+6} 119V131`,white,2.6)).join('')+
  path("M69 103L127 85V183L69 167ZM365 104L309 84V185L365 166Z",rim,ink,4)+[62,348].map(x=>box(x,96,20,78,6,metal)).join('')+
  path(housing,rim,ink,5)+glint("M107 88Q148 27 206 30H255Q287 31 310 70","#eff6ff",5)+
  path("M105 108Q130 68 161 56Q177 44 215 44H250Q282 45 318 108L323 156Q296 212 258 214H180Q126 210 104 157Z",rub,ink,4)+
  path("M120 162Q156 150 212 171T316 157Q292 215 255 217H174Q145 210 120 162Z",oil,ink,2.5)+
  box(76,124,280,23,5,metal)+
  vanes(177,133,66,95,30,violet)+
  vanes(190,133,65,95,30,metal)+
  path("M191 77H256Q294 77 301 111V158Q296 192 253 192H188Q150 134 191 77Z",rim,ink,4)+
  path("M199 88H263Q281 90 289 112V156Q282 180 261 181H201Q170 136 199 88Z","#172035",ink,3)+
  glint("M237 83V187",sil,8)+
  group(rep(4,i=>group(bevel,`rotate(${i*90}) scale(${i%2?-1:1} 1)`))+dot(0,0,9,violet)+hex(0,0,6),"translate(237 135) scale(1.09 1)")+
  glint("M194 82H252M190 186H251",white,3)+
  path("M120 177Q144 188 166 183T224 190T299 185Q285 213 255 215H178Q139 212 120 177Z",oil,"#ffc254",2,'opacity=".9"')+
  motion(glint("M146 191Q161 188 176 191T211 193M247 203Q260 204 274 199","#fff6b9",3),"wave")+
  rep(4,i=>motion(e(127+i*14,177+(i%2)*9,3.7,6,gold,ink,1.5),"splash",0,0,`animation-delay:${-i*.325}s`))+
  [[107,103],[129,65],[227,34],[282,42],[329,104],[332,161],[286,214],[217,225],[134,207],[103,160]].map(([x,y])=>hex(x,y,6.1)).join("")+
  tags([66,77,143,92],[359,210,264,199]);
 }else if(k==='fb'||k==='rb'||k==='bs'){
  const front=k==='bs'?"both":k==='fb';
  art=car(front)+pal(378,59,.8)+
   dot(167,133,100,rub)+dot(161,129,99,metal,ink,4)+
   rep(8,i=>dot(161,129,59+i*5,none,i%2?white:"#53698c",.9))+
   spin(161,129,12,radial(161,129,16,dot(161,49,3.5,dark,ink,1.3)+dot(156,60,2.8,dark,ink,1.3)))+
   dot(161,129,48,rim)+dot(161,129,39,rub)+spin(161,129,12,radial(161,129,5,hex(161,100,7)))+
   dot(161,129,17,metal)+hex(161,129,10)+
   path("M220 44Q267 54 273 116L266 169Q264 186 245 188L223 177Q217 174 221 151Q230 105 205 79Q193 64 205 51Z",violet,ink,4)+glint("M210 57Q254 69 256 112",white,4)+hex(247,102,7)+hex(244,163,7)+
   dot(337,149,66,"#1c2a44",lilac,3)+box(331,101,12,94,3,metal)+
   path("M298 164V123Q298 99 315 99H356Q376 99 376 123V164",none,"#9888fa",9)+
   [false,true].map(r=>group(motion(box(-35,-27,14,54,3,metal)+box(-21,-25,9,50,3,oil,ink,2)+arrow(-33,0,0,gold,.9),"squeeze"),`translate(337 149) scale(${r?-1:1} 1)`)).join('')+
   tags([47,82,96,99],[394,211,358,169]);
 }else if(k==='bt'||k==='db'){
  const add=k==='bt';
  // 31 dashes around the closed belt. All pulleys share its surface speed.
  function pulley(x,y,r,c,reverse=false){
   return group(dot(0,0,46,rub,ink,4)+dot(0,0,40,c)+dot(0,0,32,dark)+spin(0,0,(2*Math.PI*r/57.77).toFixed(3),radial(0,0,6,box(-5,-33,10,22,4,c,ink,1.8))+dot(0,0,15,c),reverse)+hex(0,0,10),`translate(${x} ${y}) scale(${r/46})`);
  }
  const belt="M121 78L280 40C341 23 375 111 315 133L263 146Q238 151 236 170L235 181C232 246 139 260 111 202L79 146Q54 92 121 78Z";
  art=pal(386,59,.82)+path(belt,"#263451",ink,18)+glint(belt,"#ab93ff",11)+flows(belt,"#ece7ff",3,true)+
   pulley(125,129,49,metal)+pulley(173,178,59,metal)+pulley(294,88,46,metal)+
   path("M268 199L304 176Q325 176 328 194L322 215Q316 230 298 222L259 215Z",add?oil:rim,ink,4)+hex(307,202,12)+
   pulley(267,180,30,add?oil:rim,true)+
   (add?motion(glint("M243 215Q271 234 294 213",gold,4)+arrow(294,213,-37,gold),"wave"):"")+
   tags([63,49,181,64],[381,180,287,182]);
 } 


 if(k==='bf'){
  const d='M142 157H205Q221 157 221 174V190Q221 214 248 214H277Q301 214 301 190V161';
  art=pal(380,57,.91,true)+
  pipe(d,14)+flows(d,gold,7)+arrow(245,214,0,gold)+arrow(301,169,-90,gold)+
  box(54,129,130,57,10,metal)+box(73,141,97,32,4,rub)+box(109,143,59,28,3,oil,ink,1)+
  motion(box(11,148,83,18,4,metal)+box(78,140,27,34,5,violet)+box(10,127,18,57,5,rub),"press")+
  box(94,98,23,33,4,metal)+box(138,99,23,33,4,metal)+
  path("M85 54H174Q189 54 189 73L180 112H75L68 72Q66 54 85 54Z","#e2ecfb",ink,4)+
  path("M75 79Q100 73 129 78T182 78L176 106H80Z",oil,"#ef923a",2)+box(98,32,60,25,5,rub)+rep(6,i=>glint(`M${106+9*i} 38v11`,sil,2))+
  glint("M80 64H160",white,4)+
  dot(304,122,69,rim,ink,4)+dot(304,122,51,metal)+dot(304,122,33,rub)+radial(304,122,5,hex(304,100,6))+hex(304,122,11)+
  path("M250 123Q281 124 291 144L330 162L340 190Q288 211 244 162Z",violet)+hex(268,153,9)+hex(318,180,8)+
  tags([36,47,98,87],[391,210,300,200]);
 }else if(k==='ti'){
  art=pal(369,41,.72,true,blue)+box(94,16,248,221,48,rub,ink,5)+
  rep(2,side=>group(
    rep(6,i=>group(path("M-3 14L-54 -2V23L-3 38Z",rim,ink,3)+path("M-64 -2L-103 3Q-117 7 -116 23L-114 32L-64 23Z",rub,ink,2)+glint("M-7 20L-48 7M-7 29L-48 16M-71 6L-107 13M-71 15L-107 22","#788eac",2.1),"translate(0 "+(32+i*31)+")"))+
    glint("M-59 30V217","#253f67",7)+flows("M-59 31V215",ice,4)+
    rep(3,i=>flows("M-60 "+(65+i*57)+"l-73 21",ice,3)+arrow(-135,85+i*57,163,ice,.77))
   ,`translate(218 0) scale(${side?1:-1} 1)`))+
   flows("M218 29V219","#a5c5ff",3)+tags([46,62,140,77],[389,153,277,139]);
 }else if(k==='lc'||k==='uc'){
  // Same double-wishbone corner in each view. Colour the chosen arm only.
  const upper=k==='uc';
  const wishbone=high=>{
   const active=upper===high,fill=active?violet:rim,light=active?"#e8e1ff":sil;
   const pivot=(x,y)=>dot(x,y,20,fill,ink,3.5)+dot(x,y,14,rub,ink,2)+dot(x,y,6,metal,ink,2);
   return group(
    path("M150 -42L285 -10L298 10L104 21L97 -10L222 -8L149 -18Z",fill,ink,4)+
    glint("M158 -36L267 -10M115 -4L243 -2",light,3.5)+
    glint("M129 13L265 6",active?"#45358d":"#48557b",4)+
    pivot(150,-29)+pivot(100,5)+
    group(box(-7,0,14,30,3,metal,ink,2)+path("M-19 2H19L13 20H-13Z",rub)+
     glint("M-13 10H13",sil,2.4)+e(0,0,20,11,fill)+hex(0,-1,7),
     "translate(288 0) scale(1 "+(high?1:-1)+")")+
    (active?motion(glint("M118 3L264 1M171 -25L266 -3",white,3),"light"):""),
    "translate(0 "+(high?72:193)+")");
  };
  const corner=box(318,23,72,210,30,rub,ink,4)+rep(10,i=>glint("M362 "+(37+19*i)+"l10 6 9 -6","#677a94",3))+
   e(325,128,34,104,rub,ink,4)+e(325,128,27,79,rim)+e(325,128,19,66,ink)+
   box(283,106,47,44,9,metal)+path("M275 90H299L315 126L299 174H275L289 129Z",rim,ink,4)+
   dot(299,129,17,metal)+hex(299,129,10)+
   group(box(-6,35,12,74,4,metal)+box(-14,95,28,92,4,rim)+
    box(-29,131,58,8,4,metal)+
    rep(5,i=>pipe("M-21 "+(49+18*i)+"q45 -2 42 7l-42 9",6)),
    "translate(159 0) rotate(-16)")+
   wishbone(true)+wishbone(false)+dot(100,upper?77:198,25,none,gold,3);
  // Enlarge the selected inner pivot. The tear crosses the rubber between
  // the two metal sleeves. Its outline stays visible with motion paused.
  const tear="M-41 5L-31 -6L-34 -14L-20 -16L-21 -26L-10 -30L-5 -39L-3 -30L8 -31L13 -25L26 -26L17 -20L7 -23L4 -17Q-13 -21 -18 -5L-25 -8L-25 -3Z";
  const bushing=dot(0,0,59,dark,gold,2.5)+dot(0,0,53,metal,ink,3)+dot(0,0,45,rub,ink,3)+
   glint("M-36 17A40 40 0 0 0 33 23","#526580",3)+
   glint("M-30 10A31 31 0 0 0 28 15",ink,2.5)+
   path(tear,"#080d1c",red,2.6)+motion(glint("M-34 -14L-20 -16L-21 -26L-10 -30L-5 -39",gold,2.5),"light")+
   dot(0,0,18,metal,ink,3)+dot(0,0,10,ink,"#62769d",2)+glint("M-12 -7Q-9 -13 -2 -14",white,2);
  art=group(corner,"translate(82 16) scale(.87)")+
   path(upper?"M83 75L165 61M137 162L187 95":"M139 102L188 178M78 184L163 210",none,gold,2,'stroke-dasharray="5 6"')+
   group(bushing,"translate(91 130) scale(.94)")+pal(39,218,.74)+
   tags(upper?[263,28,281,80]:[263,232,281,188],[43,34,80,107]);
 }else if(k==='bu'){
  // A bushing pressed into the eye of a suspension arm, enlarged on the right.
  const ring=(x,y)=>dot(x,y,17,rim)+dot(x,y,12,rub,ink,2)+dot(x,y,5,metal,ink,2);
  art=path("M56 73L153 132L62 200L50 171L115 135L46 95Z",violet,ink,4)+
   glint("M65 85L146 132M63 180L122 144",lilac,3)+ring(54,84)+ring(59,189)+
   dot(146,132,15,metal)+hex(146,132,9)+dot(59,189,23,none,gold,2.6)+
   path("M57 166L225 56M78 202L242 211",none,gold,2,'stroke-dasharray="5 7"')+
   path("M274 44H318A62 84 0 0 1 318 212H274Z",rim,ink,4)+glint("M273 54H332",white,3)+
   e(273,128,68,84,metal,ink,4)+e(273,128,59,74,rub,ink,3)+
   path("M233 93Q270 46 313 93L304 104Q274 76 243 105ZM233 164Q270 210 313 164L304 151Q274 180 243 151Z",ink,"#61718f",2)+
   e(274,128,34,44,rub,"#6e7d9b",2.5)+
   path("M273 93H248A27 35 0 0 0 248 163H273A27 35 0 0 0 273 93Z",metal,ink,3)+
   e(247,128,27,35,metal,ink,3)+e(247,128,16,23,ink,"#516282",2)+
   motion(glint("M245 88Q275 62 302 88M246 169Q274 194 301 169",ice,4),"light")+
   pal(46,33,.67)+tags([396,69,321,119],[175,61,254,100]);
 }else if(k==='bj'){
  // Cross-section through the stud, liner and metal housing.
  art=box(114,128,212,33,8,rim,ink,4)+hex(133,144,9)+hex(307,144,9)+
   path("M157 117H283V177Q283 228 246 230H194Q157 228 157 177Z",metal,ink,4)+
   path("M166 126H274V175Q273 218 241 219H199Q167 218 166 175Z",violet,ink,3)+
   box(162,217,116,12,6,rim)+glint("M176 221H260",sil,2)+
   path("M196 97H244L254 126A48 48 0 1 1 186 126Z",oil,ink,3)+
   box(205,13,30,56,4,metal)+rep(7,i=>glint("M205 "+(22+i*6)+"l30 -4",dark,2.5))+
   path("M205 63H235L242 127A40 40 0 1 1 198 127Z",metal,ink,3)+
   path("M196 82H244Q256 83 252 94Q275 100 278 117L248 122L237 91H203L192 122L162 117Q165 100 188 94Q184 83 196 82Z",rub,ink,3)+
   glint("M171 111Q175 103 190 100M191 90L196 87",sil,3)+
   box(189,77,62,10,4,rim,ink,2)+[153,243].map(x=>box(x,114,44,11,4,rim,ink,2)).join("")+
   glint("M189 163Q188 146 207 137M211 69V74",white,4)+
   motion(glint("M177 173A44 44 0 0 0 263 173",gold,4),"light")+
   glint("M147 72Q161 55 188 48M252 48Q279 55 293 72",ice,3)+arrow(147,72,130,ice,.8)+arrow(293,72,50,ice,.8)+
   pal(378,45,.8)+tags([77,58,206,43],[358,201,266,189]);
 }else if(k==='sl'){
  // The bent bar runs through the chassis bushes. Its tip connects to the strut via the link.
  const bend="M33 102H178Q211 102 222 126L252 187Q260 202 277 202H294";
  const bush=x=>group(box(-25,71,50,12,5,rim)+path("M-21 81H21V110Q21 124 8 124H-8Q-21 124 -21 110Z",rub)+
   path("M-15 80H15V106Q15 119 0 119Q-15 119 -15 106Z",metal,ink,2.6)+glint("M-8 88V105",white,2.5),"translate("+x+" 0)");
  const linkEnd=(y,side)=>group(box(0,-7,55,14,3,metal)+box(38,-12,12,24,3,rim)+
   path("M8 -15L30 -9V9L8 15Z",rub)+glint("M23 -8V8",sil,2)+dot(0,0,17,violet)+dot(0,0,10,rim,ink,2)+hex(0,0,6),
   "translate(303 "+y+") scale("+side+" 1)");
  art=box(357,18,17,82,5,metal)+box(345,58,41,155,10,rim,ink,4)+
   glint("M354 93V190",sil,4)+box(340,54,50,13,5,metal)+box(338,194,55,18,4,metal)+
   path("M350 71L329 62V96L350 111Z",metal)+
   glint(bend,ink,27)+glint(bend,"#bd621e",20)+glint(bend,gold,14)+
   glint("M31 98H175Q206 98 221 117",white,2.8)+bush(64)+bush(147)+
   box(295,81,16,120,5,violet)+glint("M300 94V186",white,2)+linkEnd(78,1)+linkEnd(202,-1)+
   motion(glint("M269 114V157",ice,3)+arrow(269,114,-90,ice,.8)+arrow(269,157,90,ice,.8),"light")+
   pal(46,41,.71)+tags([147,191,214,132],[235,40,303,110]);
 }else if(k==='te'){
  // The rack boot is cut away to show the inner joint and its threaded adjustment.
  art=box(19,106,92,55,7,rim)+box(34,96,23,75,4,metal)+
   path("M55 88H68L77 97L86 88L95 97L104 88L113 97L122 88L131 97L140 88L149 97L158 88L167 97L176 88L188 104V163L176 179L167 170L158 179L149 170L140 179L131 170L122 179L113 170L104 179L95 170L86 179L77 170L68 179H55Z",rub,ink,4)+
   rep(7,i=>glint("M"+(66+18*i)+" 96V171","#657796",3.5))+
   box(53,84,12,99,4,metal)+box(183,100,12,67,4,metal)+
   path("M65 111H194V156H65Z",ink,sil,2)+
   box(57,121,68,25,4,metal)+box(94,111,46,45,8,rim)+
   box(122,124,150,19,5,violet)+dot(121,133,16,violet)+glint("M110 131Q111 123 121 122M148 129H203",white,2.4)+
   rep(7,i=>glint("M"+(201+6*i)+" 124l-5 18",ink,2))+
   box(238,113,20,41,4,metal)+glint("M240 124H255M240 142H255",ink,2)+
   path("M260 116H279Q289 116 308 133L350 160V195L294 164Q276 151 260 151Z",oil,ink,4)+
   glint("M267 124H278Q284 124 301 138L335 162",white,3.5)+
   box(344,82,23,73,4,metal)+rep(6,i=>glint("M344 "+(91+6*i)+"l23 -4",ink,2))+
   path("M321 162Q318 149 331 145Q328 131 344 127H367Q382 131 379 145Q392 149 390 162Z",rub)+glint("M334 146H376",sil,2.4)+
   box(319,158,73,40,9,oil,ink,4)+box(324,190,63,10,4,rim,ink,2)+glint("M328 166H377",white,3)+
   motion(glint("M98 205H187",ice,3)+arrow(98,205,180)+arrow(187,205,0),"wave")+
   pal(46,38,.77)+tags([174,42,167,132],[289,221,343,178]);
 }else if(k==='ax'||k==='bo'||k==='cj'||k==='wh'){
  // A wheel-side CV joint. Keep both ends of the shaft distinct from the rubber boots.
  const splines=(x,y,w,r)=>group(
   box(0,-r,w,r*2,3,metal,ink,2.5)+rep(5,i=>glint(`M3 ${(i-2)*r*.36}h${w-6}`,i===1?white:dark,1.7)),
   `translate(${x} ${y})`);
  const boot=group(
   path("M0 -14H11L23 -20L39 -25L53 -32H74V32H53L39 25L23 20L11 14H0Z",rub,ink,2.5)+
   [[16,21],[29,27],[42,33],[55,39]].map(([x,r])=>group(
    path(`M-8 -${r-7}Q0 -${r+7} 7 -${r-5}Q14 0 7 ${r-5}Q0 ${r+7} -8 ${r-7}Q0 0 -8 -${r-7}Z`,rub,ink,2.5)+
    glint(`M-3 -${r-5}Q0 -${r} 3 -${r-5}L5 -${r-15}`,"#a9bfdc",2.3)+
    glint(`M4 4L3 ${r-11}`,"#384662",2),`translate(${x} 0)`)).join("")+
   box(-1,-15,9,30,2,metal,ink,2)+box(64,-35,10,70,2,metal,ink,2)+
   glint("M2 -11V-5M67 -29V-15",white,2));
  const bell=path("M68 -33H90Q110 -32 118 -18L123 -13V13L118 18Q110 32 90 33H68Z",rim)+
   box(80,-34,8,68,3,metal,ink,2)+glint("M94 -27Q106 -24 112 -16",white,3)+
   glint("M93 24Q103 22 110 16",dark,3)+box(119,-18,10,36,2,metal,ink,2);
  const ball=(x,y,r)=>dot(x,y,r,metal,ink,2.6)+glint(`M${x-r*.63} ${y-r*.25}q${r*.11} ${-r*.42} ${r*.55} ${-r*.48}`,white,r*.2);
  if(k==="ax"){
   const arc="M206 105C220 83 232 105 232 131S218 179 205 154";
   art=pal(378,195,.79)+group(
    box(80,119,269,24,5,violet)+glint("M146 125H294",white,2.8)+
    group(splines(123,0,42,12)+box(65,-34,54,68,8,rim)+box(110,-32,12,64,4,metal)+
     rep(3,i=>box(78,-26+i*21,28,10,5,i===1?metal:rub,ink,1.8))+boot,"translate(165 131) scale(-.89 .89)")+
    group(splines(122,0,35,13)+box(154,-9,20,18,3,metal,ink,2)+rep(4,i=>glint(`M${158+4*i} -8l-3 16`,dark,1.6))+bell+boot,"translate(259 131) scale(.91)")+
    glint(arc,ink,8)+glint(arc,"#346487",4)+flows(arc,ice,4)+arrow(205,154,-121,ice,.9),
    "rotate(-14 220 131)")+
    tags([144,45,186,139],[294,35,340,101]);
  }else if(k==="bo"){
   // Close-up of the corrugations, clamps and grease escaping a split.
   art=pal(387,49,.73,true)+box(20,113,405,44,6,violet)+glint("M28 122H104M370 122H415",white,4)+
    group(bell+boot,"translate(77 135) scale(2.48)")+
    path("M209 62L226 81L218 90L231 106L220 100L222 119L205 96L210 86L202 76Z",ink,red,3)+
    path("M215 81Q233 73 242 84Q250 91 239 99Q243 114 235 113Q228 113 228 105Q229 96 218 94Z",oil,ink,2.3)+
    glint("M224 85Q232 82 238 88",white,2.6)+
    motion(e(249,70,6,9,oil,ink,2)+dot(262,59,4,gold,ink,2),"splash")+
    tags([66,215,145,181],[169,29,212,77]);
  }else if(k==="cj"){
   // Six steel balls carried between the tracks of the inner race and outer housing.
   const cage=dot(0,0,72,rim)+dot(0,0,62,violet)+dot(0,0,47,metal)+
    radial(0,0,6,dot(0,-62,24,rub,ink,2.5)+ball(0,-62,19)+
     glint("M17 -43Q29 -39 29 -23",lilac,4))+
    dot(0,0,31,rub)+radial(0,0,15,box(-2,-30,4,9,1,metal,none,0))+dot(0,0,20,ink,none);
   art=pal(382,46,.77)+splines(307,130,99,30)+
    path("M167 27H219Q285 30 323 92V168Q285 230 219 233H167Z",rim,ink,4)+
    glint("M214 35Q282 38 310 92",white,4)+glint("M228 220Q284 212 312 164",dark,6)+
    box(313,87,22,86,6,metal)+box(335,95,12,70,3,rub)+
    group(dot(0,0,104,metal,ink,4)+dot(0,0,94,violet)+dot(0,0,85,dark)+cage,"translate(167 130) scale(.88 1)")+
    motion(glint("M148 61Q155 49 169 50",white,3.5),"light")+
    glint("M354 86C387 58 389 190 354 174",ink,8)+flows("M354 86C387 58 389 190 354 174",ice,4)+arrow(354,174,-155,ice,.87)+
    tags([53,40,165,68],[364,219,272,191]);
  }else{
   // Exploded view along the hub axis. The cage travels more slowly than the hub.
   const stud=dot(0,-72,12,dark,ink,2)+dot(0,-72,8,metal,ink,2)+dot(0,-72,4,sil,ink,1.5);
   art=pal(389,46,.73)+
    path("M174 83H317M174 177H317",none,ice,2.5,'stroke-dasharray="5 7"')+
    group(dot(0,0,83,rim)+dot(-9,0,83,metal,ink,4)+dot(-9,0,70,rub)+
     spin(-9,0,20,radial(-9,0,13,ball(-9,-56,12)))+
     dot(-9,0,42,violet)+dot(-9,0,32,ink)+dot(-9,0,24,dark,ink,2),
     "translate(330 130) scale(.93 1)")+
    group(dot(0,0,102,rim)+dot(-11,0,102,metal,ink,4)+dot(-11,0,94,rim)+
     group(spin(0,0,8,radial(0,0,5,stud+group(dot(0,-73,10,rub,ink,2),"rotate(36)")))+
      dot(0,0,53,dark)+dot(0,0,46,violet)+dot(0,0,33,metal)+dot(0,0,26,rub)+
      radial(0,0,16,box(-2,-25,4,7,1,sil,none,0)),"translate(-11 0)"),
     "translate(136 130) scale(.91 1)")+
    tags([37,45,106,89],[398,222,359,196]);
  }
 }else if(k==='sh'){
  // A pair of dampers on the same axle. The leaking rod seal leaves oil down one housing.
  const mount=y=>dot(0,y,17,rim)+dot(0,y,12,rub,ink,2)+dot(0,y,6,metal,ink,2);
  const damper=leak=>group(
   box(-9,40,18,81,4,metal)+glint("M-4 50V96",white,3)+
   box(-14,37,28,11,4,rim)+mount(27)+
   box(-11,192,22,25,5,rim)+mount(222)+
   box(-23,104,46,95,11,violet,ink,4)+glint("M-14 120V184Q-14 190 -9 191",lilac,4)+
   glint("M15 128V182","#5545a7",4)+box(-24,178,48,8,3,rim,ink,2)+
   box(-17,94,34,15,4,rub)+box(-26,101,52,14,5,metal)+glint("M-19 105H16",white,2)+
   (leak?path("M3 92Q14 89 17 96L23 105Q31 106 28 119Q24 124 27 144Q26 151 20 149Q14 149 16 137L13 118Q6 127 3 119Q1 114 5 108Q11 104 3 92Z",oil,ink,2.5)+
    glint("M12 98L18 108M21 114L22 123",white,2.5)+
    group(motion(path("M0 -11Q-14 9 0 10Q14 9 0 -11Z",oil,ink,2.5)+dot(-2,2,1.8,white,none),"light"),"translate(32 169) rotate(-12)"):""),
   leak?"translate(276 126) rotate(-12) translate(0 -126)":"translate(167 126) rotate(12) translate(0 -126)");
  art=car("both")+damper(false)+damper(true)+
   glint("M218 64V98",ice,3)+arrow(218,65,-90,ice,.8)+arrow(218,97,90,ice,.8)+
   pal(369,44,.74,true)+tags([55,111,178,74],[383,177,300,122]);
 }else if(k==='vs'||k==='be'){
  // The locator shows whether the leak is at the valve or the tire-to-rim joint.
  const stem=k==='vs',x=stem?124:138,y=stem?107:151;
  const locator=dot(90,128,72,rub,ink,4)+radial(90,128,30,glint("M87 62l6 4","#697b9b",2.6))+
   dot(90,128,53,metal)+dot(90,128,46,ink,ink,2)+
   radial(90,128,5,path("M83 123L78 81H102L97 123Z",rim,ink,2.4)+glint("M85 86L88 114",sil,2))+
   dot(90,128,18,metal)+radial(90,128,5,dot(90,116,2.5,ink,none))+dot(90,128,7,violet,ink,2)+
   dot(124,107,4.5,rub,sil,1.6)+dot(x,y,13,none,gold,3)+
   path(`M${x+9} ${y-10}L210 52M${x+9} ${y+10}L210 204`,none,gold,2.5,'stroke-dasharray="5 7"');
  if(stem){
   // Rubber snap-in stem, threaded brass neck, valve pin and separate dust cap.
   art=locator+
    path("M194 156L264 150V180L196 186Q186 171 194 156ZM297 150L376 156L384 186L297 180Z",metal,ink,3.5)+
    glint("M198 161L253 156M309 156L371 161",white,3)+
    box(264,55,33,49,5,oil)+rep(6,i=>glint(`M265 ${63+i*5}l31 -3`,"#77432c",2))+
    box(276,46,9,13,2,metal,ink,2)+e(280,56,16,4,gold,ink,2.4)+
    path("M262 89Q281 84 299 89L311 138Q313 147 298 150V180Q322 180 322 197Q322 211 309 212H252Q239 211 239 197Q239 180 263 180V150Q248 147 250 138Z",rub,ink,4)+
    glint("M268 96L260 134M249 196Q252 189 266 189",sil,3.5)+
    glint("M251 140Q280 145 310 140","#7988ab",2.2)+
    motion(glint("M263 155V176M298 155V176",gold,4),"light")+
    group(box(-21,-22,42,44,7,rub)+rep(5,i=>glint(`M${i*7-14} -15v23`,sil,2))+e(0,17,19,5,ink,sil,2),"translate(211 65) rotate(-19)")+
    pal(390,46,.69)+tags([370,90,291,104],[370,221,340,170]);
  }else{
   // Section through the sidewall and wire bundle, with the rim flange on the left.
   art=locator+
    path("M186 117Q178 101 197 97Q217 94 221 116L229 170Q232 181 244 182L337 174Q350 163 363 173L394 194L381 214L349 196L239 207Q211 208 207 183L201 130Q201 120 186 117Z",metal,ink,4)+
    glint("M190 110Q209 99 212 125L221 178Q224 195 243 194L335 186",white,3.4)+
    path("M200 46L252 26Q259 74 296 111Q305 123 324 145L342 173L243 181Q230 181 228 167L222 121Q218 83 200 46Z",rub,ink,4)+
    glint("M213 50Q228 78 233 121L238 158Q241 173 257 171L318 165","#8699b5",4)+
    glint("M244 39Q250 72 281 108Q298 127 311 147",lilac,4)+
    dot(267,140,25,ink,sil,2.4)+dot(267,140,6,oil,ink,1.5)+
    radial(267,140,6,dot(267,126,6,oil,ink,1.5))+
    motion(glint("M228 163Q227 184 245 182L333 175",gold,5),"light")+
    motion(dot(206,88,7,blue,white,1.8)+dot(193,73,4.5,blue,white,1.6),"splash")+
    pal(394,46,.69,true,blue)+tags([334,70,287,125],[303,230,277,189]);
  }
 }else if(k==='tr'){
  art=pal(370,50,.8)+
  path("M45 184L78 97Q89 75 123 74H317Q345 78 358 98L391 184L347 203L313 144H127L92 203Z",rub,ink,5)+
  rep(8,i=>group(path("M-12 82L-9 56Q-8 48 -3 48H10L14 82",rub,ink,3)+glint("M-5 55H8",sil,2),`translate(${109+i*31} 0)`))+
  glint("M74 166L106 102H335L368 166","#7685a5",6)+glint("M87 171L116 115H326L355 171",sil,3)+
  glint("M97 193L128 143H311L343 191","#9b90fb",6)+
  box(208,46,24,104,3,ink,none,0)+
  motion(box(211,51,18,105,4,oil)+path("M153 145H287L278 160Q270 165 236 166H204Q163 165 158 159Z",violet)+glint("M166 151H273",white,2.4),"seal")+
  [179,220,261].map(x=>flows(`M${x} 220V179`,ice,4)+arrow(x,180,-90,ice,.9)).join("")+
  tags([139,23,221,79],[328,216,263,155]);
 }


 const wind=(x,y,n,col=ice)=>flows(`M${x} ${y}h${n}`,col,4)+arrow(x+n,y,0,col,.9);
 const dirt=(x,y,s)=>group(path("M-5 -10L4 -8L10 -1L5 8L-5 9L-11 2Z","#b17b5c",ink,2)+dot(-3,-2,2,"#ffe2b9",none),`translate(${x} ${y}) scale(${s})`);
 if(k==='cf'||k==='ef'){
  const cabin=k==='cf';
  const filter=group(
   path("M-51 -77L-33 -91H48L64 -77V75L47 91H-51Z",cabin?violet:oil,ink,4)+
   box(-52,-78,102,170,5,cabin?violet:oil,ink,4)+box(-42,-68,82,148,3,"#fff9dd",ink,2)+
   rep(9,i=>path(`M-40 ${-66+i*16}l62 9 16 -9v11l-17 7 -61 -9Z`,cabin?metal:"#ffd896","#765d51",1.35))+
   glint('M-44 -73H43M55 -67V67',white,3)+
   rep(7,i=>dirt(-46+(i%3)*5,-56+i*20,.43)),"translate(173 126) skewY(-7)");
  art=pal(373,47,.8,false,blue)+[91,133,175].map(y=>wind(28,y,67)+wind(233,y,52)).join("")+
  rep(10,i=>motion(dirt(40+i%3*21,63+i*14,.39+i%3*.14),"dust",0,0,`animation-delay:${-i*.13}s`))+
  filter+
  (cabin?box(296,75,107,122,20,rim,ink,4)+box(303,82,93,105,16,rub)+rep(6,i=>box(310,90+i*15,79,9,4,metal,ink,2))+box(336,124,27,12,4,violet)+glint("M318 208H381",lilac,4):engine(296,93,1.01))+
  tags(cabin?[41,36,106,107]:[50,34,168,95],[329,224,268,174]);
 }else if(k==='ma'){
  art=pal(373,46,.78,false,blue)+
  box(51,87,336,115,26,rim,ink,4)+box(64,104,310,81,6,rub,ink,3)+
  [51,363].map(x=>box(x,81,24,127,6,metal)).join('')+
  [124,151,174].map(y=>wind(28,y,147)+wind(246,y,165)).join("")+
  box(182,46,81,47,7,violet)+box(250,53,39,29,3,rub)+rep(3,i=>glint(`M${264+i*8} 58v20`,sil,2))+
  box(166,80,112,18,5,metal)+hex(179,89,5)+hex(266,89,5)+
  path("M198 97H246V156L229 169H198Z",metal,ink,3)+box(206,111,31,44,4,dark)+
  motion(glint("M216 117V148M226 117V148",gold,4),"light")+
  glint("M190 58H206V69H216V53H227V65H249",white,2.5)+
  tags([81,44,122,123],[334,220,227,140]);
 }else if(k==='tb'){
  art=pal(377,47,.84,false,blue)+
  box(122,40,193,190,29,rim,ink,4)+box(72,103,73,66,9,rub)+box(57,112,41,44,7,violet)+
  [[140,57],[297,57],[140,211],[297,211]].map(a=>hex(...a,10)).join("")+
  dot(219,133,97,metal,ink,4)+dot(219,133,82,rub,ink,4)+dot(219,133,75,"#131f36",ink,2)+
  [-1,0,1].map(i=>flows(`M${181+i*30} 55L${238+i*30} 202`,ice,3)+arrow(238+i*30,202,69,ice,.8)).join("")+
  motion(e(219,133,77,37,oil,ink,4)+glint("M156 125Q180 97 236 105",white,4),"open",219,133)+
  box(115,125,207,16,5,metal)+hex(190,133,6)+hex(246,133,6)+
  tags([68,56,178,115],[370,196,264,177]);
 }else if(k==='me'){
  // Same intake stroke and scale in both sections. Only the fuel path and deposits change.
  const panel=direct=>{
   const title=(direct?["Direct injection (GDI)","缸內直噴（GDI）","缸内直喷（GDI）","직접 분사(GDI)"]:["Port injection (PFI)","進氣道噴射（PFI）","进气道喷射（PFI）","포트 분사(PFI)"])[lang];
   const caption=(direct?["Fuel enters below the valve. Oily vapours can leave carbon on its back.","汽油從氣門下方噴入。油氣可在氣門背面形成積碳。","汽油从气门下方喷入。油气可能在气门背面形成积碳。","연료가 밸브 아래에서 분사됩니다. 오일 증기로 밸브 뒷면에 탄소가 쌓일 수 있습니다."]:["Fuel sprays onto the back of the intake valve, helping rinse away residue.","汽油噴向進氣門背面，有助沖走污垢。","汽油喷向进气门背面，有助冲走污垢。","연료가 흡기 밸브 뒷면에 분사되어 퇴적물을 씻어 내는 데 도움이 됩니다."])[lang];
   const label=([item.names[lang],title,caption].join(" · ")).replaceAll("&","&amp;");
   const chamber=path("M48 208V137L89 116H192L239 137V208Z",rub,ink,3)+
    path("M12 56Q86 46 124 77L165 95L185 132L95 139Q83 102 12 104Z",rub,ink,3)+
    path("M12 46Q82 33 127 64V37H170V66L204 107H248V132H228L190 116H181Q156 70 110 68Q78 47 12 61Z",rim,ink,3)+
    glint("M20 50Q77 41 108 61M175 83L201 112H237",white,2.5)+
    path("M12 101Q71 93 103 116L62 139V211H42V132H12Z",metal,ink,3)+
    path("M186 115L230 138V211H250V121L214 114Z",metal,ink,3)+
    glint("M56 146V204M237 148V204",white,2)+hex(29,117,6)+hex(218,122,5);
   const piston=box(65,187,162,31,6,rim,ink,3)+box(65,185,162,10,4,metal,ink,2.5)+
    glint("M67 201H225M67 208H225",ink,3)+glint("M77 189H148",white,2)+hex(146,210,7);
   const valve=box(137,15,14,113,4,metal,ink,2.5)+box(128,23,32,48,6,violet,ink,3)+
    rep(4,i=>glint("M128 "+(34+i*8)+"l31 -5",lilac,3))+
    path("M137 98Q136 116 111 121L103 128Q101 135 108 135H180Q186 135 185 128L177 121Q152 116 151 98Z",metal,ink,3)+
    glint("M110 129H174",white,2.5);
   const injector=group(box(-8,-58,16,23,3,rub,ink,2)+box(2,-49,15,12,2,metal,ink,2)+
    box(-12,-44,24,27,4,oil,ink,3)+glint("M-7 -38V-27",white,3)+
    box(-10,-24,20,8,2,metal,ink,2)+path("M-8 -16H8L4 -1H-4Z",metal,ink,2.5)+glint("M-3 -2H3",gold,2.5),
    direct?"translate(225 146) rotate(64)":"translate(75 71) rotate(-41)");
   const spray=motion(path(direct?"M225 146L132 156L163 182Z":"M75 71L110 119L135 108Z",gold,none,0,'opacity=".21"')+
    rep(6,i=>{
     const x=direct?133+i*6:110+i*4.6,y=direct?157+i*4.7:119-i*2.2;
     return path((direct?"M225 146":"M75 71")+"L"+x+" "+y,none,i%2?gold:"#fff2a1",2.2,
      'class="ln-mist" stroke-dasharray="1.5 8.5" style="animation-delay:-'+(i*.07)+'s"');
    }),"jet");
   const back=direct?
    [[112,118,5],[119,115,6],[126,111,5],[132,105,4],[133,96,3],[156,106,4],[162,112,5],[169,115,4],[175,118,4]].map(([x,y,r])=>dot(x,y,r,"#ae6844",ink,1.5)+dot(x-1,y-1,1.5,"#ffcc88",none)).join("")+
    glint("M165 108L183 84H217",white,1.6)+'<text x="220" y="78" fill="#ffcf94" font-size="14" font-weight="700" text-anchor="middle">'+["Carbon","積碳","积碳","탄소 퇴적물"][lang]+'</text>':
    motion(star(120,104,7,white)+star(161,104,5,white),"light");
   const air=path("M12 81C80 73 80 92 97 131Q104 149 129 159",none,ice,3.5,'class="ln-flow" stroke-dasharray="6 9"')+arrow(129,159,25,ice,.79);
   const calls=flag("A",190,35,146,86)+(direct?flag("B",273,170,246,136):flag("B",21,26,55,49));
   const art=chamber+piston+air+valve+spray+back+injector+calls+pal(265,38,.59,true)+star(237,20,4,white);
   return '<div class="ln-fuel-panel"><strong>'+title+'</strong><svg viewBox="0 0 300 228" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round"><title>'+label+'</title>'+
    (direct?"":defs)+art+'</svg><div>'+caption+'</div></div>';
  };
  return '<div class="ln-fuel-compare">'+panel(false)+panel(true)+'</div>';
 }


 if(k==='sp'){
  art=pal(371,51,.91)+
  path("M86 168V112H175V122H271V112H352V168H287V222H154V168Z",rim,ink,4)+
  path("M154 157H285V226H154Z","#1c2440",ink,2)+
  box(206,10,29,28,8,metal)+box(193,26,54,67,8,"#f8f6f2")+
  rep(4,i=>box(185,32+i*12,70,12,6,"#edeafa",ink,2))+
  box(169,85,102,32,5,metal)+box(187,86,64,29,2,rim,ink,2)+
  box(183,117,74,53,3,metal)+
  rep(6,i=>glint(`M185 ${125+i*7}l69 -6`,dark,3))+
  path("M201 166L212 188H229L237 166Z",white)+box(215,179,11,16,2,metal,ink,2.4)+
  path("M246 165V211Q246 216 237 216H212",none,ink,15)+glint("M246 165V211Q246 216 237 216H212",sil,9)+
  motion(dot(220,201,55,shine,none)+path("M220 191L212 202H223L217 212L231 199H220Z",white,"#ffb637",2)+star(190,206,6)+star(245,190,5),"spark",220,202)+
  tags([60,73,219,180],[361,193,220,202]);
 }else if(k==='co'){
  const hot='M299 109V68Q298 48 275 48H143Q119 48 119 75V90';
  const cold='M118 185V202Q118 218 144 218H282Q309 218 309 189V172';
  art=pal(373,55,.77,true,blue)+pipe(hot,15)+pipe(cold,15)+flows(hot,red,8)+flows(cold,ice,8)+
  arrow(196,48,180,red,1.2)+arrow(215,218,0,ice,1.2)+
  box(43,67,174,135,10,metal,ink,4)+box(55,77,150,114,3,rub)+rep(18,i=>glint(`M${62+i*8} 82v102`,sil,2.4))+box(61,56,30,13,4,metal)+
  fan(130,134,57)+engine(250,92,1.19)+tags([69,29,150,49],[375,215,296,212]);
 }else if(k==='rad'){
  // Cross-flow core. Coolant travels in parallel tubes between the folded fins.
  const tank=group(
   box(61,206,17,19,5,rub)+box(55,206,29,9,3,rim,ink,2)+
   path("M88 46H69Q51 46 51 65V190Q51 209 69 209H88Z",rub,ink,4)+
   glint("M58 186V68Q58 54 70 54H81","#8395ba",3)+
   rep(5,i=>box(56,66+i*29,27,8,3,rim,ink,1.8))+
   box(81,43,12,169,3,metal)+rep(10,i=>box(76,51+i*16,14,8,2,metal,ink,1.8)));
  const neck=box(18,66,40,30,6,rub)+box(17,63,10,36,3,metal)+glint("M33 71H51",sil,3);
  const fins="M93 0"+"l5 -12 5 12".repeat(22);
  const coolant=U("coolant");
  art='<defs><linearGradient id="ln-paint-coolant" gradientUnits="userSpaceOnUse" x1="93" x2="313"><stop stop-color="'+red+'"/><stop offset=".5" stop-color="'+lilac+'"/><stop offset="1" stop-color="'+ice+'"/></linearGradient></defs>'+
   box(84,44,238,166,4,ink)+
   rep(7,i=>group(path(fins,none,"#92a9cd",2)+glint("M93 5H313",sil,2.5),"translate(0 "+(65+i*22)+")"))+
   rep(3,i=>{
    const y=70+i*44,d="M89 "+y+"H317";
    return glint(d,ink,13)+box(89,y-5,228,10,0,coolant,none)+flows(d,white,3.3)+arrow(212,y,0,ink,.83);
   })+
   [39,199].map(y=>box(79,y,248,12,3,metal)+glint("M101 "+(y+4)+"H304",white,2)).join("")+
   box(59,23,22,29,4,rim)+box(47,14,46,17,6,metal)+box(57,12,26,11,3,oil,ink,2)+
   tank+group(tank,"translate(406 0) scale(-1 1)")+
   neck+group(neck,"translate(406 254) scale(-1 -1)")+
   flows("M17 81H61",red,5)+arrow(54,81,0,red)+flows("M345 173H389",ice,5)+arrow(383,173,0,ice)+
   motion(dot(324,154,25,shine,none),"light")+
   path("M320 147Q332 137 334 155Q327 160 328 172L324 198Q331 218 320 218Q309 218 317 199L320 172Q309 155 320 147Z",blue,ink,2.6)+
   glint("M318 158Q318 149 324 149M321 178L320 197",white,2.6)+
   path("M320 222Q337 243 320 245Q303 243 320 222Z",blue,ink,2.5)+dot(317,237,2.4,white,none)+
   pal(394,52,.8,true,blue)+tags([141,23,168,81],[391,111,326,153]);
 }else if(k==='ac'){
  // A cutaway of the evaporator housing, condensate drain and blower.
  art=box(28,74,376,109,22,metal,ink,4)+box(39,85,353,87,15,dark)+
    fan(85,129,54)+box(146,49,127,158,12,rim,ink,4)+box(155,58,109,140,6,rub)+
    rep(12,i=>box(161+i*8,62,6,130,3,i%2?ice:metal,ink,1))+
    rep(4,i=>path('M162 '+(76+i*31)+'h94q12 8 0 15h-94q-10 8 0 16',none,blue,5))+
    path("M142 194H277L245 217H211V232H192V217H168Z",metal,ink,3)+
    rep(3,i=>flows("M113 "+(104+i*25)+"H343q22 0 42 "+(i*18-18),ice,3)+arrow(386,86+i*43,(i-1)*24))+
    rep(6,i=>box(328+i*10,95,5,69,2,sil,ink,1))+
    rep(4,i=>motion(dot(165+22*i,100+26*(i%3),5,ice,white,1.5),"bob",165+22*i,100+26*(i%3),`animation-delay:${-i*.46}s`))+
    pal(310,54,.76,true,blue)+star(125,57,8)+star(293,187,7,ice)+
    tags([60,39,178,66],[373,213,355,148]);
 }else if(k==='of'){
  // A cutaway of the main gallery, three feeds and a close-up of the oilway.
  // Keep both oil paths open. A cleaning example still leaves some deposits.
  const flushing=oilMode==="flush",sludge="#623632",edge="#391f25",amber="#ffb43e";
  const feeds=[66,123,180],lens="ln-gallery";
  const journal=x=>dot(x,172,24,rim,ink,3)+dot(x,172,19,oil,ink,2)+
   dot(x,172,14,metal,ink,2)+dot(x,172,8,rub,ink,1.8)+glint('M'+(x-10)+' 165q4 -6 11 -5',white,2);
  const deposit=(base,h,flip)=>group(
   path("M221 0H419V9Q401 17 388 13Q379 25 363 19Q347 17 337 28Q327 35 308 25Q298 19 289 24Q280 30 267 18Q258 14 246 17L221 9Z",sludge,edge,2.8)+
   glint("M262 11q7 0 15 7M307 17q14 9 23 4M362 12l9 1","#a9623e",3)+
   dot(296,10,3,edge,none)+dot(344,11,4,edge,none)+dot(384,8,2.6,edge,none),
   'translate('+(flip?640:0)+' '+base+') scale('+(flip?-1:1)+' '+(flip?-h:h)+')');
  const loose=rep(4,i=>motion(dot(245,126+(i%2)*14,2.8,sludge,edge,1),"carry",0,0,
   `--rest-x:${10+i*39}px;animation-delay:${-i*.9}s`));
  const release=flushing?[[280,99,16,0],[312,158,-10,18],[350,94,24,26],[267,164,-12,13]].map(([x,y,dy,dx],i)=>
   motion(e(x,y,5.2,3.6,sludge,edge,1.4)+dot(x-3,y+1,2.7,sludge,none),"lift",0,0,
    `--lift:${dy}px;--rest-x:${dx}px;animation-delay:${-i*1.2}s`)).join(""):"";
  art='<defs><clipPath id="'+lens+'"><circle cx="320" cy="131" r="88"/></clipPath></defs>'+
   pal(51,40,.79,true)+
   path("M40 197H208L197 220Q194 226 185 226H67Q57 226 54 220Z",rim,ink,4)+
   box(36,192,177,14,5,metal,ink,3)+box(89,220,25,10,3,dark,ink,2)+
   box(38,60,169,38,10,violet,ink,4)+box(94,46,41,15,3,rub,ink,3)+
   rep(4,i=>glint('M'+(100+9*i)+' 50v6',sil,2))+
   rep(3,i=>box(51+i*56,67,34,12,4,lilac,ink,2))+
   box(26,81,193,119,10,metal,ink,4)+box(32,85,181,8,3,rim,ink,2)+
   box(37,140,170,54,7,dark,ink,2)+
   box(11,97,37,29,5,rim,ink,3)+box(15,95,9,33,2,metal,ink,2)+
   feeds.map(x=>glint('M'+x+' 111V159',ink,16)+glint('M'+x+' 111V159',amber,10)).join("")+
   box(8,101,196,21,7,oil,ink,3)+
   feeds.map(x=>glint('M'+x+' 115V127',amber,10)+flows('M'+x+' 113V151',white,2.8)+journal(x)).join("")+
   flows("M12 112H189","#fff6bb",3.3)+arrow(49,112,0,white,.79)+
   hex(39,133,4.2)+hex(206,133,4.2)+
   path("M169 89L274 51L259 204L163 133Z","#b2e6ff",none,0,'opacity=".15"')+
   path("M167 89L275 50M162 133L262 204",none,ice,2,'stroke-dasharray="5 5"')+
   dot(157,111,23,none,ink,5)+dot(157,111,23,none,ice,3)+
   dot(320,131,97,rim,ink,4)+dot(320,131,92,rub,ice,2)+
   group(dot(320,131,90,metal,none)+
    rep(18,i=>glint('M'+(195+14*i)+' 86l46 -46M'+(195+14*i)+' 226l46 -46',"#586c92",1.7))+
    box(221,84,200,94,0,oil,ink,5)+glint("M224 81H416",white,3)+glint("M224 181H416",sil,3)+
    deposit(85,flushing ? .54 : 1,false)+deposit(177,flushing ? .64 : 1,true)+
    flows("M231 132H405","#fff6ba",3.5)+arrow(396,132,0,white,1.06)+loose+release,
    "",'clip-path="url(#'+lens+')"')+
   glint("M240 86Q271 31 337 41",white,2.4)+
   tags([27,220,66,136],[398,33,328,flushing?96:105]);
 }else if(k==='lb'){
  art=pal(383,42,.79)+
  path("M301 42Q50 38 50 130T301 218L236 168L235 81Z",metal,ink,4)+
  path("M300 47Q111 67 108 130Q112 193 300 212Q257 147 300 47Z",rub,ink,3)+
  box(70,103,87,55,10,violet)+box(127,93,39,74,6,rim)+
  rep(5,i=>glint(`M${136+5*i} 99v62`,ink,2))+
  path("M166 102H191Q212 79 249 88Q284 97 284 130Q284 165 249 172Q212 180 191 158H166Z","#fff2bc",ink,3)+
  glint("M171 115H222L232 146H170",dark,3.5)+
  motion(dot(232,129,97,shine,none)+rep(5,i=>glint(`M265 ${103+13*i}L398 ${65+i*33}`,gold,4))+path("M218 113L226 116L220 121L229 125L223 130L232 134L227 139L234 145",white,"#ffe497",5),"light")+
  glint("M210 101Q231 87 251 100",white,4)+
  tags([311,37,255,106],[65,207,131,176]);
 }


 if(k==="al"){
  const charge="M205 104V68Q205 53 220 53H293Q306 53 306 68V103";
  art=glint(charge,ink,15)+glint(charge,red,9)+flows(charge,white,3)+
   box(262,102,121,99,12,rub)+box(270,126,105,66,7,violet)+
   box(292,88,27,18,4,red)+box(347,88,23,18,4,metal)+box(255,102,135,20,5,metal)+
   glint("M287 147h16M295 139v16M346 147h16",white,4)+
   motion(path("M327 133L306 166H319L314 185L339 153H325Z",oil,ink,2),"light")+
   box(86,65,151,135,34,rim)+box(183,72,34,121,10,rub)+rep(6,i=>box(186,81+18*i,26,11,4,oil,ink,1.8))+
   path("M89 85L63 41H98L119 66M95 192L74 227H106L128 202",metal)+hex(83,52,6)+hex(94,216,6)+
   dot(130,133,81,metal,ink,4)+dot(130,133,66,rub)+
   spin(130,133,6,radial(130,133,12,path("M122 100L112 73L127 70L135 98Z",rim,ink,2))+
    dot(130,133,38,metal)+dot(130,133,29,rub)+radial(130,133,6,dot(130,111,3.5,lilac,none))+hex(130,133,13))+
   glint("M65 100Q82 65 120 61",white,4)+pal(380,53,.78)+tags([42,44,113,128],[246,23,266,53]);
 }
 if(k==="st"||k==="mt"){
  const gear=(x,y,n,r,secs,rev,offset)=>group(spin(0,0,secs,
    radial(0,0,n,path("M-7 "+(-r+6)+"l2 -11h10l2 11Z",metal,ink,2),offset)+
    dot(0,0,r-4,metal,ink,2.3)+dot(0,0,r*.64,rub)+radial(0,0,6,dot(0,-r*.79,r*.065,ink,none))+
    radial(0,0,5,path("M-5 -5L-7 "+(-r*.62)+"H7L5 -5Z",rim,ink,1.6))+dot(0,0,r*.29,violet)+hex(0,0,r*.19),rev),
    "translate("+x+" "+y+")");
  if(k==="st"){
   art=box(59,68,103,45,16,metal)+box(45,80,17,18,3,oil)+box(98,60,19,13,3,red)+glint("M76 77H135")+
    box(41,103,144,91,21,rim)+box(60,103,86,91,9,rub)+box(68,112,70,73,7,dark)+
    rep(7,i=>box(73+i*9,118,7,60,3,oil,ink,1.1))+box(143,96,22,106,5,metal)+
    path("M166 103H192L230 131V168L192 193H166Z",metal)+box(176,137,65,23,4,metal)+
    gear(333,149,24,72,9,true,7.5)+gear(231,149,10,30,3.75,false,0)+
    flows("M177 124H206",ice,3)+arrow(207,124,0,ice,.65)+pal(292,44,.8)+
    tags([200,43,228,131],[396,65,366,94]);
  }else{
   art=path("M53 72L93 40H325L388 80V194L347 224H92L53 190Z",rim,ink,4)+
    box(63,56,314,150,34,rub)+box(43,116,354,33,6,metal)+
    gear(146,131,22,66,8.8,true,0)+gear(260,131,16,48,6.4,false,11.25)+
    box(323,75,38,112,8,metal)+rep(7,i=>glint("M328 "+(83+i*15)+"h28",dark,4))+
    box(302,82,17,99,5,oil)+rep(6,i=>glint("M305 "+(91+i*15)+"h10",white,2.2))+
    path("M308 42v19m-7 -7l7 7 7 -7",none,gold,4)+
    flows("M106 191q39 18 87 -5",gold,3)+pal(47,201,.76,true)+tags([47,45,97,86],[387,48,313,109]);
  }
 }
 if(k==="at"){
  const pressure="M66 172H113V90H157V146";
  art=path("M43 91L85 66H174L212 53H320L384 94V174L327 203H198L165 188H53Z",rim,ink,4)+
   box(57,79,305,104,20,rub)+box(203,120,189,22,5,metal)+box(346,90,29,82,7,rim)+
   box(83,189,245,32,12,metal)+box(98,197,212,16,6,dark)+
   rep(3,i=>glint("M107 "+(201+i*4)+"h195",red,1.8))+
   glint(pressure,ink,19)+glint(pressure,"#923c50",13)+flows(pressure,"#ffad82",6)+
   path("M142 107H173V157H142Z",red,none)+motion(box(161,85,28,91,6,blue)+glint("M169 97V162"),"press")+
   rep(4,i=>box(208+i*32,76,15,108,3,metal,ink,2)+box(223+i*32,91,16,78,3,oil,ink,2))+
   rep(2,i=>arrow(196,108+44*i,0,ice,.73))+hex(82,111,10)+hex(82,145,10)+
   pal(383,49,.8,true)+tags([240,32,257,99],[44,216,111,151]);
 }
 if(k==="kf"){
  art=group(box(0,0,101,179,38,rim,ink,4)+box(7,6,87,163,33,rub)+box(30,141,42,18,9,metal)+box(36,146,30,8,4,dark,ink,1)+
    box(16,23,69,49,14,violet)+box(16,78,69,48,14,metal)+
    [0,55].map((h,i)=>group(path(i?"M41 46V36C41 24 60 24 60 33":"M41 46V36C41 22 60 22 60 36V46",none,ink,4)+box(35,42,31,20,5,i?blue:metal)+dot(51,52,3,ink,none),"translate(0 "+h+")")).join("")+
    motion(dot(51,15,3,ice,none),"light"),"translate(69 51) rotate(-13 50 89)")+
   e(303,148,69,65,rim,ink,4)+dot(303,137,68,metal,ink,4)+dot(303,137,57,rim,ink,1.8)+dot(303,137,50,metal,white,1.6)+
   glint("M283 135H323M303 115V155",dark,7)+glint("M253 105Q271 80 302 78",white,4)+
   motion(glint("M192 75q13 9 8 24M203 63q21 15 12 43M215 52q28 19 16 57",ice,4),"light")+
   pal(372,45,.77)+tags([42,36,91,82],[391,209,344,174]);
 }
 if(k==="bc"){
  const cable="M244 137C299 137 317 110 391 117";
  art=path("M49 158L131 90H322L381 148V207L340 226H70L49 212Z",rub)+
   path("M49 158L131 90H322L381 148L331 194H81Z",rim)+glint("M84 201H323L362 168",lilac,4)+
   glint(cable,ink,42)+glint(cable,red,33)+glint(cable,"#ffd6ab",6)+flows(cable,white,2.6)+
   box(263,105,42,49,9,metal)+glint("M275 115V146M288 115V146",dark,3)+
   e(180,145,84,38,dark)+path("M104 108Q175 67 257 108V146C230 189 117 176 104 142Z",metal)+
   e(180,107,76,33,metal)+e(180,106,58,24,rub)+
   path("M135 68H224V105C216 133 141 133 135 105Z",rim)+e(179,68,45,20,metal)+
   glint("M164 68H196M180 60V76",dark,4)+glint("M144 85V104",white,4)+
   box(149,136,57,43,9,metal)+glint("M177 137V178",ink,5)+box(143,151,81,12,3,rim)+hex(211,156,14)+
   rep(17,i=>dot(103+((i*29)%44),108+((i*13)%37),4+i%5,[ice,"#ddeaf2",white][i%3],"#6483ae",1.3))+
   pal(344,57,.82,false,blue)+tags([55,44,146,68],[292,49,237,106]);
 }

 if(k==="oc"){
  const inlet="M138 40V159Q138 192 171 192H223",outlet="M222 168V30";
  art=path("M110 54H330V186Q330 226 288 226H152Q110 226 110 186Z",violet,ink,4)+
   box(120,64,200,150,24,rub)+box(129,78,182,123,15,"#9c5732")+
   box(201,37,42,146,6,metal)+box(211,35,22,143,4,dark)+
   [153,250].map(x=>box(x-6,70,51,114,5,metal)+rep(5,i=>box(x+i*8,79,9,95,3,oil,ink,1.3))).join("")+
   box(100,40,240,28,9,metal)+box(128,39,20,31,5,rub)+box(210,28,24,44,5,rub)+
   flows(inlet,gold,5)+flows(outlet,gold,6)+arrow(222,27,-90,gold)+
   rep(3,i=>flows("M137 "+(96+i*32)+"h78",white,2.5)+flows("M301 "+(96+i*32)+"h-69",white,2.5))+
   rep(6,i=>dot(i%2?146:295,85+i*16,3+i%3,dark,ink,1))+
   glint("M115 91v77",white,3)+pal(377,71,.82,true)+tags([52,62,175,88],[379,201,224,157]);
 }
 if(k==="wb"){
  art=dot(222,131,108,rub,ink,4)+radial(222,131,36,glint("M217 31l8 5","#627395",3))+
   dot(222,131,82,metal,ink,3.5)+dot(222,131,71,dark)+
   spin(222,131,10,radial(222,131,5,path("M206 117L195 64Q213 56 231 60L231 115Z",rim,ink,2.2)+glint("M203 68L212 103",white,2))+
    dot(222,131,29,metal)+radial(222,131,5,hex(222,112,5))+dot(222,131,11,violet))+
   motion(path("M197 36Q223 28 247 36L243 51Q222 45 201 51Z",oil,ink,2.5),"light")+
   box(197,194,50,15,4,blue)+glint("M210 196v11M222 196v11M234 196v11",dark,2)+
   glint("M103 126Q105 90 124 66",ice,3)+arrow(124,66,-55,ice)+
   pal(359,89,.9)+tags([69,44,211,42],[374,207,235,201]);
 }
 if(k==="wa"||k==="ro"){
  const wheel=(x,y,rot=0)=>group(box(-20,-36,40,72,8,rub)+rep(6,i=>glint("M-16 "+(-28+i*11)+"l9 6m23 -6l-9 6","#647697",2.6))+glint("M-5 -32v64M5 -32v64",ink,2.6),"translate("+x+" "+y+") rotate("+rot+")");
  if(k==="wa"){
   art=path("M130 196V106Q137 50 222 50Q307 50 314 106V196Z",rim,ink,4)+
    path("M146 146L155 91Q222 60 289 91L298 146Z",violet)+
    box(117,113,210,19,8,metal)+box(179,97,86,51,11,rub)+hex(222,123,13)+
    glint("M146 165Q219 145 298 165",white,3)+
    wheel(117,122,-15)+wheel(327,122)+glint("M89 20L144 224",gold,3)+
    [117,327].map(x=>flows("M"+x+" 227V26",ice,3)+arrow(x,26,-90,ice,.72)).join("")+
    motion(path("M90 68Q99 53 115 59",none,gold,3)+arrow(115,59,10,gold,.72),"light")+
    pal(224,191,.77)+tags([40,89,108,92],[388,48,327,75]);
  }else{
   art=box(149,19,143,220,47,metal,ink,4)+box(159,31,123,192,42,violet)+
    path("M168 91L176 64Q222 51 266 64L273 91Z",rub)+path("M170 167H270L262 196Q223 207 178 196Z",rub)+
    box(173,98,94,62,14,metal)+face(220,125)+glint("M197 44h46",white,3)+
    [142,298].map(x=>wheel(x,69)+wheel(x,191)).join("")+
    [0,1].map(i=>group(flows("M108 66Q72 125 108 191",ice,4)+arrow(108,191,59,ice)+
     flows("M81 185Q53 124 81 73",gold,3)+arrow(81,73,-66,gold,.84),i?"translate(440 260) scale(-1 -1)":"")).join("")+
    pal(391,49,.69)+tags([45,30,133,61],[396,228,304,197]);
  }
 }
 if(k==="wi"){
  art=path("M40 204L82 67Q89 40 115 40H325Q351 40 358 67L400 204Z",metal,ink,4)+
   path("M58 192L97 65Q99 55 116 55H324Q341 55 343 65L382 192Z",blue)+
   path("M100 189A120 120 0 0 1 340 189Z","#d3f2ff",none)+
   glint("M172 113l34 -31M169 133l59 -54",white,4)+
   [[107,90],[96,138],[124,70],[294,80],[344,123],[357,164],[321,92],[85,169]].map(([x,y])=>e(x,y,4,7,ice,"#4166a5",1.5)+dot(x-1,y-2,1.8,white,none)).join("")+
   motion(glint("M220 189L164 142",ink,10)+glint("M220 189L164 142",sil,5)+glint("M200 171L129 115",ink,12)+glint("M200 169L129 113",dark,6)+hex(164,141,6),"wipe",220,189)+
   box(34,193,372,24,11,rub)+dot(220,193,11,metal)+hex(220,193,6)+
   pal(377,44,.75,true,blue)+tags([41,67,142,125],[394,163,277,138]);
 }

 if(k==='ba'){
  const redLead="M78 75C78 15 167 32 217 32S306 26 306 89";
  const blackLead="M202 75C202 43 244 45 265 52S349 37 349 89";
  const lead=(d,color)=>glint(d,ink,11)+glint(d,color,6);
  art=pal(390,42,.76)+star(45,43,7,ice)+
   lead(redLead,red)+flows(redLead,white,2.6)+lead(blackLead,dark)+glint(blackLead,sil,1.6)+
   box(45,92,189,122,11,rim,ink,4)+box(39,84,201,26,7,metal,ink,4)+
   rep(2,i=>box(61+i*124,71,34,15,3,i?dark:red)+box(67+i*124,63,22,11,4,metal,ink,2))+
   glint("M71 97H85M78 90V104M195 97H209",ink,3.3)+
   box(56,118,167,86,6,rub)+rep(6,i=>box(62+i*26,124,24,74,3,i%2?violet:metal,ink,1.8))+
   dot(139,161,36,dark,ink,4)+dot(139,161,31,none,lilac,2)+
   path("M143 135L119 165H136L130 187L159 155H141L151 135Z",oil,ink,2.4)+
   motion(glint("M143 141L129 159H139",white,2.7),"light")+
   box(274,84,107,132,17,violet,ink,4)+box(281,91,93,118,11,dark,ink,2.5)+
   box(289,99,77,54,6,ice,ink,2.6)+
   path("M299 134A29 29 0 0 1 356 134",none,dark,4)+
   rep(5,i=>group(glint("M328 109V114",dark,2),"rotate("+(i*37-74)+" 328 137)"))+
   glint("M328 137L340 119",ink,4)+dot(328,137,4.5,oil,ink,2)+
   rep(3,i=>box(291+26*i,160,21,10,4,i===1?gold:metal,ink,2))+
   dot(327,190,12,rim,ink,2.5)+glint("M324 190H330",ice,3)+
   motion(dot(355,190,4.5,gold,none),"light")+
   tags([43,222,85,180],[398,211,366,174]);
 }
 if(k==="acr"){
  // The machine measures the charge. The separate cabin view shows the cooling check.
  const low="#479bff",high="#ff725e";
  const dial=(x,color,angle)=>group(
   dot(0,0,28,color,ink,3)+dot(0,0,22,white,ink,2)+
   rep(11,i=>group(glint(i%5?"M0 -18V-16":"M0 -18V-13",dark,1.9),"rotate("+(i*25-125)+")"))+
   group(path("M-1.7 5L0 -15L1.7 5Z",ink,ink,1.2),"rotate("+angle+")")+
   dot(0,0,3.5,rim,ink,1.7)+box(-6,10,12,4,2,color,none),
   "translate("+x+" 79)");
  const wheel=x=>box(x,211,14,22,4,rub,ink,2)+dot(x+7,229,9,rub,ink,2.5)+dot(x+7,229,4,sil,ink,1.8);
  const hose=(d,color,shineColor)=>glint(d,ink,12)+glint(d,color,7.5)+glint(d,shineColor,1.7);
  const coupler=(x,y,color)=>group(box(-4,4,8,14,2,oil,ink,2)+box(-15,-4,11,8,1,oil,ink,2)+
   box(-9,-6,18,16,3,metal,ink,2.4)+box(-12,-12,24,9,3,color,ink,2.4)+
   glint("M-6 -8H-1",white,1.8)+glint("M-5 4H5",dark,1.6),"translate("+x+" "+y+")");
  const flake=(x,y,size)=>group(radial(0,0,6,glint("M0 0V-12M-4 -9L0 -5L4 -9",ice,2.2)),
   "translate("+x+" "+y+") scale("+size+")");
  const vent=box(232,22,96,66,16,metal,ink,3.5)+box(239,29,82,52,10,ink,ink,1.8)+
   rep(4,i=>box(242,33+i*12,76,8,3,rim,ink,1.8))+box(266,49,26,12,4,metal,ink,2.4)+
   glint("M272 55H286",white,2)+
   rep(3,i=>{
    const y=41+14*i,dy=12*(i-1),d="M306 "+y+"C348 "+y+" 349 "+(y+dy*1.4)+" 405 "+(y+dy*1.4);
    return glint(d,"#468cbe",6)+flows(d,ice,3.6)+arrow(409,y+dy*1.4,0,ice,.72);
   })+motion(dot(367,55,16,"#23324a",none)+flake(367,55,1.05),"wave");
  const station=wheel(45)+wheel(131)+box(49,24,93,35,9,rub,ink,3)+box(59,32,73,18,5,"#23324a",ink,2.5)+
   box(36,56,126,164,11,violet,ink,4)+box(26,42,141,77,15,rim,ink,4)+
   glint("M34 63V58Q34 49 45 49H144",white,3)+dial(65,low,-49)+dial(128,high,52)+
   box(44,127,101,78,8,rub,ink,3)+box(51,134,87,35,5,ink,sil,2)+
   flake(67,151,.85)+rep(5,i=>box(85+9*i,157-i*4,6,5+i*4,1.5,ice,none))+
   motion(dot(129,141,3.5,gold,none),"light")+
   rep(3,i=>glint("M56 "+(180+i*7)+"H101","#8097ba",3.6))+
   dot(124,187,11,metal,ink,2.4)+glint("M124 187L129 182",ink,2.6)+
   [128,157].map(y=>box(158,y-7,14,14,2,metal,ink,2.5)+box(169,y-5,9,10,2,oil,ink,2)).join("");
  const vehicle=box(226,202,35,34,8,rub)+box(376,202,35,34,8,rub)+
   path("M237 157L248 110Q250 100 262 100H376Q388 100 390 110L401 157Z",metal,ink,4)+
   path("M248 151L258 113Q259 109 266 109H372Q379 109 380 113L390 151Z",rub,ink,2.6)+
   glint("M264 132L268 117H369L373 132M276 124H362","#5a6f94",3)+
   path("M241 148L228 139L217 140Q212 150 227 152H241ZM396 148L409 139L420 140Q425 150 410 152H396Z",rim,ink,2.6)+
   path("M219 208V174L236 144H401L418 174V208Q418 225 402 225H235Q219 225 219 208Z",metal,ink,4)+
   path("M234 177L247 141H390L403 177Z",ink,ink,2)+
   box(320,132,55,44,6,rim,ink,2.6)+box(326,139,42,30,4,rub,ink,2)+
   rep(4,i=>glint("M"+(336+i*8)+" 146v16",sil,3))+
   pipe("M247 171H281Q289 171 289 163V160",7)+pipe("M300 148V156Q300 163 307 163H317",5)+
   path("M225 180L268 185L277 198L237 195Q225 194 225 180Z",ice,ink,2.6)+
   path("M412 180L369 185L360 198L400 195Q412 194 412 180Z",ice,ink,2.6)+
   glint("M233 186l23 3M404 186l-23 3",white,3)+
   path("M279 184H358L348 216H289Z",rub,ink,3)+rep(4,i=>glint("M"+(287+2*i)+" "+(191+6*i)+"h"+(63-4*i),sil,2))+
   dot(319,194,8,metal,ink,2)+dot(319,194,3,violet,ink,1.5)+
   box(231,205,36,9,4,dark,ink,2)+box(370,205,36,9,4,dark,ink,2);
  art=station+vehicle+
   hose("M176 128C204 128 188 201 223 158Q240 135 284 135",high,"#ffb49e")+
   hose("M176 157C198 157 176 215 208 209S219 158 249 158",low,ice)+
   coupler(299,135,high)+coupler(264,158,low)+vent+pal(198,65,.76,true,blue)+
   tags([23,24,46,54],[411,108,379,82]);
 }

 if(k==="psf"){
  // Reservoir to pump, pressure line to the steering valve, return to the reservoir.
  const hose=d=>glint(d,ink,14)+glint(d,"#704324",8)+flows(d,gold,5);
  const reservoir=box(61,31,51,22,5,rim)+
   path("M52 48H120Q132 48 132 63V106Q132 123 115 123H58Q41 123 41 106V63Q41 48 52 48Z","#dfeaff",ink,4)+
   path("M47 79Q64 74 86 79T126 79V105Q126 117 114 117H59Q47 117 47 105Z",oil,"#eb8835",1.6)+
   motion(glint("M53 84Q66 80 82 84","#fff2b5",2.5),"wave")+
   glint("M50 66V61Q50 56 57 56H109",white,4)+glint("M51 93V104Q51 111 58 111",white,3)+
   glint("M100 67H120M100 99H120",dark,3.4)+rep(3,i=>glint("M112 "+(75+8*i)+"H120",dark,2))+
   box(54,19,65,24,6,rub,ink,3.5)+rep(8,i=>glint("M"+(62+7*i)+" 25v11",sil,2.5))+
   [62,103].map(y=>box(129,y-8,11,16,2,metal,ink,2.3)).join("");
  const pump=box(160,89,60,23,5,metal)+box(194,114,19,16,4,metal)+
   dot(203,85,39,rim,ink,4)+dot(203,85,32,rub,ink,3)+
   spin(203,85,6,radial(203,85,6,box(198,58,10,20,4,violet,ink,2))+
   dot(203,85,13,metal,ink,2.6)+hex(203,85,8))+
   glint("M176 65Q187 49 209 51",white,2.6);
  const wheel=group(dot(0,0,48,none,ink,18)+dot(0,0,48,none,rub,11)+
   glint("M-43 -13A45 45 0 0 1 34 -30","#98aacb",3)+
   path("M-44 -10Q0 -3 44 -10V3L22 9L10 41H-10L-22 9L-44 3Z",metal,ink,3.5)+
   glint("M0 19V39",dark,6)+dot(0,0,20,rub,ink,3)+dot(0,0,11,violet,ink,2.6)+
   glint("M-5 -5Q0 -9 5 -5",white,2),"translate(350 78)");
  const boot=group(path("M0 -20L-47 -10V10L0 20Z",rub,ink,3)+
   rep(5,i=>box(-44+i*9,-12-i*2,9,24+i*4,4,rub,ink,2.3)+glint("M"+(-40+i*9)+" "+(-7-i*2)+"v6",sil,2.2)));
  const rack=box(19,187,402,14,5,metal)+[21,419].map(x=>dot(x,194,11,rim)+hex(x,194,6)).join("")+
   group(boot,"translate(101 194)")+group(boot,"translate(339 194) scale(-1 1)")+
   box(97,171,246,46,10,metal,ink,4)+glint("M110 176H268",white,2.7)+
   box(116,180,148,28,5,oil,ink,2.6)+
   motion(box(110,189,160,10,3,metal,ink,2)+box(181,180,17,28,3,violet,ink,2.4),"wave")+
   [98,256,326].map(x=>box(x,168,15,52,4,rim,ink,3)+glint("M"+(x+5)+" 173v12",white,2.2)).join("")+
   path("M271 151L293 136L322 157L317 203Q316 216 303 216H282Q269 216 269 201Z",metal,ink,3.5)+
   dot(293,192,18,rub)+dot(293,192,12,violet,ink,2.3)+hex(293,192,7);
  art=hose("M133 103H172")+hose("M203 124Q203 138 217 138H242Q254 138 254 151Q254 160 269 160H285")+
   hose("M291 150L276 137Q267 129 267 116V45Q267 22 242 22H167Q148 22 148 42V50Q148 62 132 62")+
   arrow(154,103,0,white,.76)+arrow(235,138,0,white,.76)+arrow(267,78,-90,white,.78)+arrow(188,22,180,white,.78)+
   reservoir+pump+pipe("M290 155L347 84",15)+
   group(box(-12,-14,24,28,5,rim)+glint("M-10 -6H10M-10 6H10",sil,3),"translate(303 139) rotate(39)")+
   wheel+rack+pal(66,153,.64,true)+tags([24,36,62,73],[378,232,317,205]);
 }

 if(k==="bulge"){
  // A fixed lump on the sidewall. Only the emphasis and the air arrows move.
  const wheel=dot(108,133,99,rub,ink,4)+
   radial(108,133,36,glint("M102 39l10 7","#7786a4",3)+glint("M103 36l11 7",ink,2.5))+
   dot(108,133,86,rub,ink,2.8)+dot(108,133,70,none,"#627692",2)+
   dot(108,133,62,metal,ink,4)+dot(108,133,54,ink,"#8094af",2.6)+
   radial(108,133,5,path("M99 120L93 82Q108 76 123 82L117 120Z",rim,ink,2.3)+
    glint("M100 86L104 114",white,2.6)+glint("M115 88L112 110","#56688b",3))+
   dot(108,133,23,metal,ink,3)+radial(108,133,5,dot(108,117,3.7,dark,ink,1.6))+
   dot(108,133,9,violet,ink,2.3)+glint("M103 130Q106 126 111 128",white,2.3);
  const bubble="M137 58C156 55 158 38 178 38C204 39 219 64 209 86Q201 95 193 111";
  const lump=glint(bubble,ink,8)+path(bubble+"C163 106 144 84 137 58Z",rub,none)+
   glint(bubble,red,4)+glint("M171 49Q190 43 200 65","#e6efff",4)+
   glint("M141 69Q156 97 186 104","#6e809f",3)+
   motion(glint("M192 29l3 -10M208 38l9 -9M218 52l11 -3",gold,4),"light");
  const shell="M229 120H254C282 120 281 64 329 64S376 120 404 120H426";
  const cords="M231 149H291L305 143M231 137H279L299 130M231 161H287L300 164"+
   "M425 149H367L355 155M425 137H376L360 130M425 161H375L361 166";
  const detail=path(shell+"V176H231Z",rub,ink,4)+
   glint("M243 126H260C286 126 287 71 329 71S369 126 398 126H416","#899aba",3)+
   path("M283 133C298 118 297 85 329 85S360 118 375 133L354 147L363 155L344 175H312L296 160L307 150Z",blue,ink,3)+
   path("M230 175H300L311 180H346L359 175H428V228H230Z","#204775",none)+
   glint("M234 175H293L309 180M424 175H365L348 180",sil,4)+
   glint(cords,ink,9)+glint(cords,gold,5)+
   glint("M299 130l4 -6M299 130l8 -1M305 143l5 -5M305 143l5 3M355 155l-7 -1M355 155l-4 6M360 130l-5 -5M360 130l-6 2",white,2.5)+
   motion(glint("M329 199V115",ice,5)+arrow(329,111,-90,white,1.3)+arrow(329,145,-90,white,1.3),"light");
  const lens='<defs><clipPath id="ln-bulge-detail"><circle cx="329" cy="131" r="90"/></clipPath></defs>'+
   dot(329,131,94,"#18263b",ink,4)+group(detail,"",'clip-path="url(#ln-bulge-detail)"')+
   dot(329,131,91,none,lilac,4);
  art=wheel+lump+path("M213 64L272 59M204 96L242 160",none,lilac,2.6,'stroke-dasharray="5 6"')+
   lens+tags([110,25,173,73],[399,223,362,155]);
 }

 if(k==="sidewall"){
  // The same shoulder, sidewall and rim at the same scale. Only the cut reveals radial cords.
  const cut="M-63 121L-34 99L-39 98L-10 87L-4 89L11 81L13 84L53 78L38 91L44 92L19 105L11 104L-9 114L-15 112Z";
  const mask='<defs><clipPath id="ln-sw-panel">'+box(-98,32,196,194,19,white,none)+'</clipPath><clipPath id="ln-sw-cut">'+path(cut,white,none)+'</clipPath></defs>';
  const wheel=dot(0,211,170,rub,ink,4)+
   rep(11,i=>group(path("M-13 42L-9 57L8 58L13 42Z",rub,ink,2)+glint("M-8 46H6L4 52",sil,1.7),"rotate("+(i-5)*9+" 0 211)"))+
   dot(0,211,149,none,"#65779b",2.2)+dot(0,211,145,none,ink,2.6)+
   dot(0,211,90,none,"#455779",2)+dot(0,211,84,none,ink,3)+
   dot(0,211,79,metal,ink,3)+dot(0,211,74,none,white,2)+dot(0,211,68,rub,ink,3)+
   radial(0,211,5,path("M-10 195L-21 147Q0 139 21 147L10 195Z",rim,ink,2.8)+glint("M-14 150L-6 188",white,2.3))+
   dot(0,211,28,metal)+radial(0,211,5,hex(0,192,4.7))+dot(0,211,11,violet);
  const scuff=path("M-65 120L-28 100L-49 105L-17 91L21 85L13 90L53 85L23 96L39 96L-14 109L-9 105L-45 118L-31 111Z","#79869c",none)+
   glint("M-41 110L-4 96M-16 105L14 95M10 90L40 86M-50 118L-28 112","#aeb8cb",2.2)+
   glint("M-54 108L-18 96M-31 111L3 100M6 94L28 89M2 103L12 101","#465572",1.7);
  const damage=path(cut,"#131421",ink,7)+group(rep(13,i=>
   group(glint("M0 61V145","#b89062",6)+glint("M-1 61V145",white,3),"rotate("+(i-6)*5+" 0 211)")),"",'clip-path="url(#ln-sw-cut)"')+
   path(cut,none,ink,4)+motion(path(cut,none,red,2.5),"light");
  const panel=(x,detail,color)=>group(box(-98,32,196,194,19,"#172238",ink,6)+
   group(wheel+detail,"",'clip-path="url(#ln-sw-panel)"')+box(-98,32,196,194,19,none,color,2.5),"translate("+x+" 0)");
  art=mask+panel(114,scuff,lilac)+panel(326,damage,gold)+tags([31,29,88,104],[409,29,351,92]);
 }

 const desc=(item.names[lang]+" · A — "+item.tags[0][lang]+" · B — "+item.tags[1][lang]).replaceAll("&","&amp;");
 return `<svg class="ln-mechanism" role="img" aria-label="${desc}" viewBox="0 0 440 260" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round"><title>${desc}</title>${defs}${e(219,235,159,12,'#0d142b',none,0,'opacity=".52"')}${star(27,152,6)}${star(412,131,5,lilac)}${star(335,21,5)}${star(102,231,5,ice)}${art}</svg>`;
}

