const T=[
 {id:1,t:"The Last Matinee",y:2026,k:"Series",g:["Thriller","Mystery"],h:8,d:"A projectionist finds a reel that shows tomorrow's news."},
 {id:2,t:"Salt & Static",y:2025,k:"Movie",g:["Drama","Romance"],h:200,d:"Two radio hosts on rival stations fall for each other's voices."},
 {id:3,t:"Orbit Kitchen",y:2026,k:"Series",g:["Comedy","Sci-Fi"],h:150,d:"A chef opens the first restaurant on a space station."},
 {id:4,t:"Monsoon Run",y:2024,k:"Movie",g:["Action","Thriller"],h:18,d:"A courier has one night to cross a flooded city."},
 {id:5,t:"Paper Lanterns",y:2025,k:"Series",g:["Drama","Mystery"],h:35,d:"A festival town hides a decades-old secret in its lanterns."},
 {id:6,t:"Hollow Pines",y:2023,k:"Movie",g:["Horror","Thriller"],h:280,d:"Four hikers follow a trail that was never on the map."},
 {id:7,t:"Dust Kings",y:2026,k:"Series",g:["Action","Drama"],h:25,d:"Rival crews race rebuilt trucks across a salt desert."},
 {id:8,t:"Kite Season",y:2024,k:"Movie",g:["Comedy","Drama"],h:55,d:"Two cousins compete to win the rooftop kite fight."},
 {id:9,t:"Neon Tide",y:2025,k:"Movie",g:["Sci-Fi","Action"],h:190,d:"A diver finds a city humming beneath the harbor."},
 {id:10,t:"Sunday Orchestra",y:2026,k:"Series",g:["Comedy","Romance"],h:330,d:"A retired conductor leads a band of beginners."},
 {id:11,t:"Glass Orchard",y:2023,k:"Series",g:["Horror","Mystery"],h:100,d:"Every apple in the valley shows its owner's worst day."},
 {id:12,t:"Tin Can Radio",y:2022,k:"Movie",g:["Comedy","Sci-Fi"],h:225,d:"A kid's homemade radio picks up a distant signal."},
 {id:13,t:"Skyblade Academy",y:2026,k:"Series",g:["Anime","Action"],h:210,d:"First-years at a floating swordcraft school defend it from storms that think."},
 {id:14,t:"Moonlit Ramen",y:2025,k:"Series",g:["Anime","Comedy","Drama"],h:20,d:"A night-shift noodle cook feeds the spirits who visit after midnight."},
 {id:15,t:"Tidecaller",y:2024,k:"Series",g:["Anime","Adventure"],h:175,d:"A fisher's daughter rings a bell that can call the sea to her side."},
 {id:16,t:"Clockwork Sparrow",y:2026,k:"Movie",g:["Anime","Sci-Fi"],h:45,d:"A repair girl rebuilds a mechanical bird and learns who made it."}
];
const G=["All","Action","Anime","Comedy","Drama","Horror","Mystery","Romance","Sci-Fi","Thriller"];
let genre="All",term="",list=[];
try{list=JSON.parse(localStorage.getItem("popcorn-list")||"[]")}catch(e){}
const $=s=>document.querySelector(s);
const art=(x,s)=>`background:radial-gradient(circle at 70% 25%,hsl(${x.h+40} 90% 62%/.9),transparent 50%),linear-gradient(160deg,hsl(${x.h} 70% 38%),hsl(${(x.h+300)%360} 60% 14%))`;
const M={
1:(a,d)=>`<polygon points='30,70 200,10 200,210' fill='${a}' opacity='.35'/><circle cx='40' cy='70' r='16' fill='${d}'/><circle cx='64' cy='52' r='14' fill='${d}'/><rect y='235' width='200' height='65' fill='${d}'/><circle cx='50' cy='232' r='11' fill='${d}'/><circle cx='120' cy='230' r='11' fill='${d}'/><circle cx='165' cy='233' r='11' fill='${d}'/>`,
2:(a,d)=>`<g fill='none' stroke='${a}' stroke-width='2.5' opacity='.55'><circle cx='55' cy='110' r='22'/><circle cx='55' cy='110' r='44'/><circle cx='150' cy='150' r='22'/><circle cx='150' cy='150' r='44'/><circle cx='150' cy='150' r='66'/></g><path d='M55 110v130M150 150v90' stroke='${d}' stroke-width='5'/><circle cx='55' cy='110' r='6' fill='${a}'/><circle cx='150' cy='150' r='6' fill='${a}'/>`,
3:(a,d)=>`<circle cx='100' cy='290' r='120' fill='${a}' opacity='.45'/><ellipse cx='100' cy='290' rx='150' ry='24' fill='none' stroke='${a}' stroke-width='3'/><path d='M55 120a45 45 0 0 1 90 0z' fill='#fff4dc'/><ellipse cx='100' cy='122' rx='60' ry='9' fill='#fff4dc'/><circle cx='100' cy='72' r='5' fill='#fff4dc'/><circle cx='30' cy='40' r='2' fill='#fff4dc'/><circle cx='170' cy='60' r='2' fill='#fff4dc'/><circle cx='150' cy='25' r='2' fill='#fff4dc'/>`,
4:(a,d)=>`<g stroke='${a}' stroke-width='2' opacity='.5'>${Array.from({length:14},(_,i)=>`<line x1='${i*15+8}' y1='${(i*37)%110}' x2='${i*15}' y2='${(i*37)%110+34}'/>`).join('')}</g><path d='M0 300V220h30v-50h24v50h26v-80h30v70h28v-40h26v40h36v60z' fill='${d}'/><circle cx='100' cy='176' r='6' fill='${a}'/><path d='M100 182l-8 22M100 182l10 20' stroke='${a}' stroke-width='4' stroke-linecap='round'/>`,
5:(a,d)=>`${[[40,70,22],[100,115,30],[160,60,24]].map(([x,y,r])=>`<line x1='${x}' y1='0' x2='${x}' y2='${y-r}' stroke='${d}' stroke-width='2'/><ellipse cx='${x}' cy='${y}' rx='${r*1.6}' ry='${r*1.8}' fill='${a}' opacity='.18'/><ellipse cx='${x}' cy='${y}' rx='${r*.8}' ry='${r}' fill='${a}'/>`).join('')}<rect y='262' width='200' height='38' fill='${d}'/>`,
6:(a,d)=>`<circle cx='140' cy='55' r='28' fill='${a}' opacity='.8'/>${[20,70,125,175].map((x,i)=>`<polygon points='${x},${120+i%2*30} ${x-32},300 ${x+32},300' fill='${d}'/>`).join('')}<circle cx='90' cy='205' r='4' fill='${a}'/><circle cx='110' cy='205' r='4' fill='${a}'/>`,
7:(a,d)=>`<circle cx='100' cy='150' r='60' fill='${a}' opacity='.8'/><path d='M0 300V205q50-40 100 0t100-10V300z' fill='${d}'/><circle cx='55' cy='215' r='10' fill='${a}' opacity='.3'/><circle cx='40' cy='220' r='14' fill='${a}' opacity='.2'/><rect x='70' y='194' width='46' height='16' rx='3' fill='${a}'/><rect x='106' y='184' width='20' height='14' fill='${a}'/><circle cx='80' cy='212' r='7' fill='${d}' stroke='${a}' stroke-width='3'/><circle cx='108' cy='212' r='7' fill='${d}' stroke='${a}' stroke-width='3'/>`,
8:(a,d)=>`${[[60,90,26,'#fff4dc'],[135,60,22,a],[120,150,30,'#fff4dc']].map(([x,y,s,c])=>`<polygon points='${x},${y-s} ${x+s*.7},${y} ${x},${y+s*1.2} ${x-s*.7},${y}' fill='${c}'/><path d='M${x} ${y+s*1.2}q10 20 0 40t0 40' stroke='${c}' stroke-width='2' fill='none'/>`).join('')}<path d='M0 300V250l30-20 30 20 40-25 40 25 30-18 30 18V300z' fill='${d}'/>`,
9:(a,d)=>`<path d='M0 90q25-15 50 0t50 0 50 0 50 0' fill='none' stroke='${a}' stroke-width='3'/><path d='M0 110q25-15 50 0t50 0 50 0 50 0' fill='none' stroke='${a}' stroke-width='2' opacity='.5'/>${[20,55,90,125,160].map((x,i)=>`<rect x='${x}' y='${210-i%3*25}' width='24' height='${100+i%3*25}' fill='${d}' stroke='${a}' stroke-width='1.5'/>`).join('')}<circle cx='100' cy='150' r='7' fill='${a}'/><circle cx='108' cy='132' r='3' fill='${a}' opacity='.6'/><circle cx='104' cy='118' r='2' fill='${a}' opacity='.6'/>`,
10:(a,d)=>`<path d='M30 250l110-150' stroke='#fff4dc' stroke-width='4'/><circle cx='30' cy='250' r='7' fill='${a}'/>${[[60,60],[110,35],[150,95]].map(([x,y])=>`<ellipse cx='${x}' cy='${y+30}' rx='9' ry='6' fill='${a}' transform='rotate(-20 ${x} ${y+30})'/><path d='M${x+8} ${y+28}V${y-10}' stroke='${a}' stroke-width='3'/>`).join('')}<path d='M0 300q100-80 200 0z' fill='${d}'/>`,
11:(a,d)=>`<rect x='95' y='170' width='10' height='130' fill='${d}'/><circle cx='100' cy='110' r='62' fill='${d}' opacity='.9'/>${[[70,100],[112,80],[132,122],[85,142]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='13' fill='${a}' opacity='.55' stroke='#fff4dc' stroke-width='2'/><circle cx='${x-4}' cy='${y-4}' r='3' fill='#fff4dc'/>`).join('')}`,
12:(a,d)=>`<g fill='none' stroke='${a}' stroke-width='3' opacity='.6'><path d='M60 95a60 60 0 0 1 80 0'/><path d='M45 72a85 85 0 0 1 110 0'/></g><rect x='70' y='120' width='60' height='80' rx='6' fill='#fff4dc' opacity='.92'/><rect x='70' y='120' width='60' height='14' fill='${a}'/><path d='M100 200q-50 60 30 80' stroke='#fff4dc' stroke-width='3' fill='none'/><circle cx='30' cy='40' r='2' fill='#fff4dc'/><circle cx='170' cy='30' r='2' fill='#fff4dc'/><circle cx='165' cy='200' r='2' fill='#fff4dc'/>`
,
13:(a,d)=>`<circle cx='140' cy='90' r='50' fill='${a}' opacity='.85'/><g stroke='#fff4dc' stroke-width='2' opacity='.5'>${Array.from({length:9},(_,i)=>`<line x1='${i*24}' y1='0' x2='${i*24+30}' y2='300'/>`).join('')}</g><path d='M30 280L170 40' stroke='#fff4dc' stroke-width='6' stroke-linecap='round'/><path d='M0 300V250l40-20 50 25 60-30 50 20V300z' fill='${d}'/>`,
14:(a,d)=>`<circle cx='140' cy='60' r='30' fill='#fff4dc' opacity='.9'/><path d='M40 160h120a60 60 0 0 1-120 0z' fill='#fff4dc'/><path d='M40 160h120' stroke='${a}' stroke-width='6'/><g fill='none' stroke='#fff4dc' stroke-width='4' opacity='.5' stroke-linecap='round'><path d='M80 140q-12-20 0-40t0-30'/><path d='M115 140q-12-20 0-40t0-30'/></g>`,
15:(a,d)=>`<circle cx='70' cy='70' r='34' fill='${a}' opacity='.85'/><path d='M0 300V170q40-90 110-60 20 20-10 40 50-20 100 20V300z' fill='${d}'/><path d='M0 220q50-30 100 0t100 0' fill='none' stroke='${a}' stroke-width='3'/><path d='M0 250q50-30 100 0t100 0' fill='none' stroke='${a}' stroke-width='2' opacity='.6'/>`,
16:(a,d)=>`<circle cx='100' cy='120' r='60' fill='none' stroke='${a}' stroke-width='14' stroke-dasharray='12 9' opacity='.7'/><circle cx='100' cy='120' r='38' fill='none' stroke='${a}' stroke-width='3'/><path d='M60 125q20-30 45-10 15-25 40-15-15 10-20 25 20 5 25 20-30-10-50 5-10 10-20 25 0-20-20-50z' fill='#fff4dc'/><rect y='262' width='200' height='38' fill='${d}'/>`
};
function poster(x){const a=`hsl(${x.h+40} 95% 65%)`,d=`hsl(${x.h} 45% 9%)`;return `<svg viewBox='0 0 200 300' preserveAspectRatio='xMidYMid slice' aria-hidden='true'><defs><linearGradient id='g${x.id}' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='hsl(${x.h} 70% 40%)'/><stop offset='1' stop-color='hsl(${(x.h+300)%360} 60% 14%)'/></linearGradient></defs><rect width='200' height='300' fill='url(#g${x.id})'/>${M[x.id](a,d)}</svg>`}
function card(x){
  const on=list.includes(x.id);
  return `<button class="card" data-id="${x.id}" aria-label="${x.t}, ${x.k}"><span class="art">${poster(x)}</span><span class="g"></span><span class="sm">${x.k}</span>${on?'<span class="heart" aria-hidden="true">♥</span>':''}<span class="t">${x.t}</span></button>`;
}
function row(title,items,id){
  return `<section class="row" ${id?`id="${id}"`:""}><h2>${title}</h2>${items.length?`<div class="wrap"><button class="arrow l" data-d="l" aria-label="Scroll left">‹</button><div class="track">${items.map(card).join("")}</div><button class="arrow r" data-d="r" aria-label="Scroll right">›</button></div>`:`<p class="empty">${id==="mylist"?"Nothing here yet. Open a title and choose Add to my list.":"No titles match your search."}</p>`}</section>`;
}
function render(){
  const f=T.filter(x=>(genre==="All"||x.g.includes(genre))&&x.t.toLowerCase().includes(term));
  let h="";
  if(term||genre!=="All"){const m=f.filter(x=>x.k==="Movie"),s=f.filter(x=>x.k==="Series"),p=genre==="All"?"":genre+" ";h=(m.length?row(p+"Movies",m):"")+(s.length?row(p+"Series",s):"")||row("No results",[])}
  else{
    h=row("Trending now",T.slice(0,8))+
      row("Series",T.filter(x=>x.k==="Series"))+
      row("Movies",T.filter(x=>x.k==="Movie"))+
      row("Anime",T.filter(x=>x.g.includes("Anime")))+
      row("Because you like thrillers",T.filter(x=>x.g.includes("Thriller")||x.g.includes("Mystery")));
  }
  h+=row("My list",T.filter(x=>list.includes(x.id)),"mylist");
  $("#rows").innerHTML=h;
}
function chips(){
  $("#chips").innerHTML=G.map(g=>`<button class="chip ${g===genre?"on":""}" role="tab" aria-selected="${g===genre}" data-g="${g}">${g}</button>`).join("");
}
let cur=null;
function open(id){
  cur=T.find(x=>x.id===id);
  $("#mart").innerHTML=poster(cur);
  $("#mt").textContent=cur.t;
  $("#mm").textContent=`${cur.y} · ${cur.k} · ${cur.g.join(", ")}`;
  $("#md").textContent=cur.d;
  $("#mlist").textContent=list.includes(id)?"✓ In my list":"+ Add to my list";
  $("#dlg").showModal();
}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.i);toast.i=setTimeout(()=>t.classList.remove("show"),1800)}
document.addEventListener("click",e=>{
  const a=e.target.closest(".arrow");if(a){const t=a.parentElement.querySelector(".track");t.scrollBy({left:(a.dataset.d==="r"?1:-1)*t.clientWidth*.85,behavior:"smooth"});return}
  const c=e.target.closest(".card");if(c)return open(+c.dataset.id);
  const g=e.target.closest(".chip");if(g){genre=g.dataset.g;chips();render();return}
  if(e.target.closest("[data-play]")){const t=$("#dlg").open?cur:T[0];if($("#dlg").open)$("#dlg").close();play(t)}
});
$("#heroInfo").onclick=()=>open(1);
$("#x").onclick=()=>$("#dlg").close();
$("#dlg").addEventListener("click",e=>{if(e.target.id==="dlg")e.target.close()});
$("#mlist").onclick=()=>{
  const i=list.indexOf(cur.id);
  if(i>-1){list.splice(i,1);toast("Removed from my list")}else{list.push(cur.id);toast("Added to my list")}
  try{localStorage.setItem("popcorn-list",JSON.stringify(list))}catch(e){}
  $("#mlist").textContent=list.includes(cur.id)?"✓ In my list":"+ Add to my list";
  render();
};
$("#q").addEventListener("input",e=>{term=e.target.value.trim().toLowerCase();render()});
let pt=null,pos=0,playing=false;const DUR=120;
const fmt=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
function ui(){$("#seek").value=pos;$("#tm").textContent=fmt(pos)+" / "+fmt(DUR)}
function set(on){playing=on;$("#pbtn").textContent=on?"\u275a\u275a":"\u25b6";$("#pv").classList.toggle("pause",!on);clearInterval(pt);if(on)pt=setInterval(()=>{pos=Math.min(DUR,pos+1);ui();if(pos>=DUR)set(false)},1000);ui()}
function play(x){$("#pv").innerHTML=poster(x);$("#pt").textContent=x.t;$("#pl").hidden=false;document.body.style.overflow="hidden";pos=0;set(true);$("#pbtn").focus()}
$("#pbtn").onclick=()=>set(!playing);
$("#seek").oninput=e=>{pos=+e.target.value;ui()};
$("#pfs").onclick=()=>{document.fullscreenElement?document.exitFullscreen():($("#pl").requestFullscreen&&$("#pl").requestFullscreen())};
$("#pc").onclick=()=>{set(false);$("#pl").hidden=true;document.body.style.overflow="";if(document.fullscreenElement)document.exitFullscreen()};
document.addEventListener("keydown",e=>{if($("#pl").hidden)return;if(e.key==="Escape")$("#pc").click();if(e.key===" "){e.preventDefault();set(!playing)}});
chips();render();
{id:2, t:"Salt & Static", ..., img:"https://your-site.com/salt-static.jpg"}
