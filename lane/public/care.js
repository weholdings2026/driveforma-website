"use strict";
// The landing stories explain the benefit of maintenance. Customer guides retain their own cutaways.
const laneCare = (() => {
 const stories=[
  {title:["Catch wear early","及早發現磨損","及早发现磨损","마모를 미리 발견해요"],
   text:["A routine inspection can spot a worn belt or an uneven tire before it interrupts your trip.","定期檢查可及早發現皮帶老化或輪胎磨損不均，減少旅程中途受阻的機會。","定期检查可及早发现皮带老化或轮胎磨损不均，减少旅程中断的风险。","정기 점검을 받으면 벨트 마모나 타이어 편마모를 주행 중 문제가 생기기 전에 발견할 수 있어요."],
   alt:["A white Mercedes-AMG GLE 53 SUV rises on a workshop lift as a magnifying glass checks the front tire.","升降台升起白色 Mercedes-AMG GLE 53 SUV，放大鏡檢視前輪。","举升机升起白色 Mercedes-AMG GLE 53 SUV，放大镜检查前轮。","정비용 리프트가 흰색 Mercedes-AMG GLE 53 SUV를 들어 올리고 돋보기로 앞 타이어를 확인합니다."]},
  {title:["Keep grit out","隔走油中雜質","滤掉油中杂质","불순물을 걸러 내요"],
   text:["As oil circulates, the filter traps tiny particles that could scratch moving engine parts.","機油循環時，濾芯截留細小雜質，減少引擎活動零件被刮傷的機會。","机油循环时，滤芯截留细小杂质，降低发动机活动部件被划伤的风险。","엔진 오일이 순환하는 동안 필터가 움직이는 부품에 흠집을 낼 수 있는 작은 입자를 걸러 줍니다."],
   alt:["In a cutaway oil filter, grit stays in the pleats while clean oil travels to a piston.","機油濾芯剖面顯示雜質被隔紙截留，清潔的機油流向活塞。","机油滤芯剖面显示杂质被滤纸截留，清洁的机油流向活塞。","오일 필터 단면에서 불순물은 여과지 주름에 남고 깨끗한 오일은 피스톤으로 흐릅니다."]},
  {title:["Go the distance","讓愛車走得更遠","让爱车跑得更远","더 오래, 더 멀리 달려요"],
   text:["Keeping up with scheduled care helps parts last longer and reduces the chance of a roadside breakdown.","按時保養有助延長零件壽命，減少愛車在路上拋錨的機會。","按时保养有助于延长零件寿命，降低车辆半路抛锚的风险。","정비 일정을 지키면 부품을 더 오래 쓰고 주행 중 고장 위험을 줄일 수 있어요."],
   alt:["A white Mercedes-AMG GLE 53 SUV passes a service sign on a mountain road.","白色 Mercedes-AMG GLE 53 SUV 在山路上駛過保養站標誌。","白色 Mercedes-AMG GLE 53 SUV 在山路上驶过保养站标志。","흰색 Mercedes-AMG GLE 53 SUV가 산길의 정비소 표지판을 지나갑니다."]}
 ];
 const defs='<defs>'+[
  ["paint","#fff","#e4e9ff","#aaa6ff","#6462d1"],["glass","#455f86","#253a5b","#0e192f"],["rim","#fff","#c8ddf2","#6881a2"],
  ["honey","#ffeeb3","#ffbd50","#fa7930"],["shade","#726bee","#4c48bf","#2a2968"],["sky","#ffa76c","#ffd57f","#fff2b3"]
 ].map(([id,...a])=>'<linearGradient id="lc-'+id+'" x2="0" y2="1">'+a.map((c,i)=>'<stop offset="'+i/(a.length-1)+'" stop-color="'+c+'"/>').join("")+'</linearGradient>').join("")+'</defs>';
 const group=(body,t="",c="")=>'<g transform="'+t+'" class="'+c+'">'+body+'</g>';
 const star=(x,y,s)=>group('<path class="lc-star" fill="#ffe197" stroke="none" d="M0-13Q1-1 10 0Q1 1 0 13Q-1 1-10 0Q-1-1 0-13"/>','translate('+x+' '+y+') scale('+s+')');
 const face=(x,y,s)=>group('<g fill="#101931" stroke="none"><ellipse cx="-11" cy="0" rx="3.5" ry="5.5"/><ellipse cx="11" cy="0" rx="3.5" ry="5.5"/><circle cx="-12" cy="-2" r="1.4" fill="#fff"/><circle cx="10" cy="-2" r="1.4" fill="#fff"/></g><path d="M-4 5Q0 11 4 5" fill="none" stroke-width="2.2"/>','translate('+x+' '+y+') scale('+s+')');
 // The body, wheel faces and inspection lens share one original SUV illustration.
 // All anchors use the artwork's 1774 by 887 coordinate space. Tire contact is at y=821.
 const gleArt='<defs>'+
   '<image id="lc-gle53" href="/lane/gle53-suv.webp" width="1774" height="887"/>'+
   '<clipPath id="lc-body"><path d="M0 0H1774V722H0Z"/></clipPath>'+
   '<clipPath id="lc-tire"><circle r="161"/></clipPath>'+
   '<clipPath id="lc-rim-face"><circle r="124"/></clipPath>'+
   '<clipPath id="lc-detail"><circle r="38"/></clipPath>'+
   '<radialGradient id="lc-beam"><stop stop-color="#ffdb89" stop-opacity=".5"/><stop offset="1" stop-color="#ffd36e" stop-opacity="0"/></radialGradient>'+
   '</defs>';
 const artwork=(x=0,y=0)=>'<use href="#lc-gle53" x="'+x+'" y="'+y+'"/>';
 // The stock fender emblem spans about 2.5% of the SUV's length in profile.
 const fenderBadge='<g class="lc-fender-badge" transform="translate(1257 420) rotate(1.8) scale(.41)" aria-hidden="true">'+
   '<path fill="#1c2946" stroke="#fff" stroke-width="2" paint-order="stroke" fill-rule="evenodd" d="'+
   'M0 14L7 0H15L8 14ZM11 14L18 0H24L17 14ZM20 14L27 0H31L24 14ZM27 14L34 0H37L30 14ZM33 14L40 0H42L35 14Z'+
   'M37 14L47 0H55L58 14H52L51.5 11H45L43 14ZM47 8H51L50 3Z'+
   'M59 14L62 0H69L71 8L77 0H84L81 14H76L77.5 6L72 14H68L66 6L64 14Z'+
   'M104 0L103 4H91L90 10H98L98.5 8H94L94.5 6H104L102 14H87Q83 14 84 10L85 4Q86 0 90 0Z"/>'+
   '<rect x="24" y="16" width="78" height="16" rx="2" fill="#223050" stroke="url(#lc-rim)" stroke-width="2"/>'+
   '<text x="29" y="28.5" fill="#f8fbff" stroke="none" font-family="Arial,sans-serif" font-size="13" font-weight="900" font-style="italic" textLength="68" lengthAdjust="spacingAndGlyphs">4MATIC+</text></g>';
 function wheel(x){
  const tire=artwork(-x,-659);
  return group('<circle r="162" fill="#091025" stroke="none"/>'+
   '<g clip-path="url(#lc-tire)">'+tire+'</g>'+
   '<g clip-path="url(#lc-rim-face)"><g class="lc-wheel">'+tire+'</g></g>','translate('+x+' 659)');
 }
 function car(x,y,scale,driving=false){
  const lamps=driving?'<ellipse cx="1682" cy="446" rx="106" ry="64" fill="url(#lc-beam)" stroke="none"/>':"";
  const body='<g clip-path="url(#lc-body)">'+artwork()+fenderBadge+'</g>'+lamps;
  // The suspension moves the shell while the tires stay planted.
  return gleArt+group(group(body,"","lc-shell")+wheel(380)+wheel(1442),
   'translate('+x+' '+y+') scale('+scale+') translate(-49 -821)',driving?"lc-car":"lc-parked");
 }
 function inspect(){
  const checks=[0,1,2].map(i=>group('<path d="M0 0L5 5L14-6" stroke="#ffbc51" stroke-width="4"/><path d="M23 0H44" stroke="#c1caf2" stroke-width="4"/>','translate(0 '+(i*19)+')','lc-check lc-check-'+i)).join("");
  return '<ellipse cx="216" cy="226" rx="188" ry="10" stroke="none" fill="#0b1629" opacity=".6"/>'+
   '<rect x="34" y="30" width="29" height="192" rx="6" fill="url(#lc-shade)"/><path d="M46 43V208" stroke="#a8b2ed" stroke-width="4"/><rect x="19" y="216" width="58" height="11" rx="3" fill="url(#lc-rim)"/>'+
   '<rect x="192" y="108" width="30" height="110" fill="url(#lc-rim)"/><rect x="175" y="190" width="64" height="34" rx="6" fill="url(#lc-shade)"/>'+
   group('<rect x="322" y="10" width="80" height="88" rx="10" fill="#152642" stroke="#a9baed" stroke-width="2"/><rect x="343" y="4" width="38" height="15" rx="5" fill="url(#lc-rim)"/>'+group(checks,"translate(339 37)"),"rotate(6 362 54)")+
   group(car(62,151,.175)+'<rect x="42" y="151" width="337" height="16" rx="4" fill="url(#lc-honey)"/><path d="M52 159H366" stroke="#1a2342" stroke-dasharray="13 12" stroke-width="8"/>',"","lc-lift")+
   group('<path d="M24 26L82 86" stroke-width="21"/><path d="M32 34L82 86" stroke="url(#lc-honey)" stroke-width="13"/><circle r="46" fill="url(#lc-rim)"/><circle r="39" fill="#273958"/><g clip-path="url(#lc-detail)">'+
    group(artwork(-1442,-659),"scale(.244)")+'</g>'+
    '<path d="M-32-8A34 34 0 0 1 8-32" stroke="#fff" stroke-width="4" opacity=".8" fill="none"/>',"translate(301 125)","lc-lens")+
    star(96,32,1.1)+star(381,147,.72)+star(246,22,.62);
 }
 function clean(){
  const ducts="M17 74H89V142H160V32H297Q325 32 325 59V83";
  const pleats=Array.from({length:6},(_,i)=>'<path d="M106 '+(76+i*18)+'l25-9v18Z" fill="#ffd989" stroke="#97532b" stroke-width="2"/>').join("");
  return '<ellipse cx="215" cy="234" rx="188" ry="10" stroke="none" fill="#0b1629" opacity=".6"/>'+
   '<path d="'+ducts+'" fill="none" stroke-width="23"/><path d="'+ducts+'" fill="none" stroke="#ee9634" stroke-width="15"/>'+
   '<path d="'+ducts+'" fill="none" stroke="#ffe8ac" stroke-width="4" stroke-dasharray="9 21" class="lc-flow"/>'+
   '<rect x="51" y="45" width="160" height="173" rx="25" fill="url(#lc-paint)"/><rect x="68" y="56" width="121" height="143" rx="14" fill="#9a593d"/>'+
   '<path d="M144 56H175V179H144Z" fill="#ffd068"/><path d="M160 30V174" stroke="#ffcf69" stroke-width="14"/>'+
   '<rect x="101" y="59" width="37" height="127" rx="5" fill="#fff0cd"/>'+pleats+
   '<path d="M18 74H80" stroke="#a55b35" stroke-width="15"/><path d="M20 74H74V171" fill="none" stroke="#e5a157" stroke-width="4" stroke-dasharray="13 15" class="lc-flow"/>'+
   '<g fill="#1a2135" stroke="none" class="lc-grit"><circle cx="46" cy="73" r="5"/><circle cx="84" cy="104" r="5"/><circle cx="78" cy="130" r="4"/><circle cx="92" cy="161" r="3"/></g>'+
   '<path d="M161 155V66M184 32H280" fill="none" stroke="#fff2bc" stroke-width="5" stroke-dasharray="10 18" class="lc-flow"/>'+
   '<path d="M238 24L249 32L238 40" fill="none" stroke-width="3"/><path d="M275 83H374" stroke="#ffbd50" stroke-width="6"/>'+
   '<path d="M263 77V201M385 77V201" stroke-width="18"/><path d="M263 77V201M385 77V201" stroke="url(#lc-rim)" stroke-width="11"/>'+
   '<path d="M274 82V186M374 82V186" stroke="#ffbd50" stroke-width="5"/>'+
   group('<path d="M315 130V204H333V130" fill="url(#lc-rim)"/><circle cx="324" cy="205" r="17" fill="url(#lc-rim)"/><circle cx="324" cy="205" r="7" fill="#283855"/><rect x="278" y="93" width="92" height="64" rx="7" fill="url(#lc-rim)"/><path d="M279 103H369M279 112H369" stroke-width="4"/>'+face(324,133,1.25),"","lc-piston")+
   group('<path d="M0-24Q-36 17 0 22Q36 17 0-24Z" fill="url(#lc-honey)"/><path d="M-10 1L-6-5" stroke="#fff" stroke-width="3"/>'+face(0,7,.69),"translate(224 103)","lc-drop")+
   star(362,53,1)+star(399,132,.7)+star(239,168,.8);
 }
 function drive(){
  const trees=[0,1,2,3,4,5,6,7].map(i=>group('<path d="M0 0L-19 45H-10L-26 73H26L10 45H19Z" fill="#343c70" stroke="#212b4b" stroke-width="2"/>','translate('+(i*116)+' '+(85+(i%3)*11)+')')).join("");
  return '<circle cx="320" cy="73" r="54" fill="url(#lc-sky)" stroke="none"/>'+
   '<path d="M-20 149L61 79L99 110L192 28L302 132L360 86L460 158V197H-20Z" fill="#666aa4"/><path d="M152 63L192 28L237 71L205 60L192 76L181 57Z" fill="#e8eaff" stroke="none"/>'+
   '<path d="M-20 99L64 121L120 92L181 138L260 94L331 113L461 64V191H-20Z" fill="#414f80" stroke="#263956"/>'+
   group(trees,"","lc-trees")+
   '<path d="M0 154Q60 125 199 151T440 125V191H0Z" fill="#222e50" stroke="none"/><path d="M0 191H440" stroke="#9b9eca"/>'+
   '<path class="lc-road" d="M-10 222H990" stroke="#ffecc2" stroke-width="5" stroke-dasharray="52 44"/>'+
   group('<path d="M66 83V178" stroke="#172340" stroke-width="10"/><path d="M66 83V178" stroke="#acb9d3" stroke-width="4"/><rect x="36" y="30" width="60" height="60" rx="12" fill="url(#lc-shade)" stroke="#b4a8ff" stroke-width="2"/><path d="M50 59L61 70L82 47" stroke="#fff" fill="none" stroke-width="7"/>',"","lc-sign")+
   '<ellipse cx="227" cy="196" rx="143" ry="10" fill="#0d182b" stroke="none"/>'+
   car(95,196,.157,true)+
   star(128,45,.85)+star(393,50,1.2)+star(308,70,.55);
 }
 function drawStory(i,l){
  return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+stories[i].alt[l]+'" viewBox="0 0 440 248" class="ln-mechanism lc-scene" fill="none" stroke="#0d192e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'+defs+[inspect,clean,drive][i]()+'</svg>';
 }
 return {stories,drawStory};
})();
