import {campuses,destinations,getCampus,getDestination,formatMinutes,modeLabels} from './data.js?v=20261203-course';
import {Network} from './network.js?v=20261203-course';
import {places,getPlace} from './places.js?v=20261203-course';
import {loadBaidu,BaiduTransit} from './baidu.js?v=20261203-course';
const $=s=>document.querySelector(s);
const params=new URLSearchParams(location.search);
const initialPlace=getPlace(params.get('place'));
const state={placeId:initialPlace?.id||'',campus:getCampus(params.get('campus')).id,destination:initialPlace?(initialPlace.demoDestination||''):(params.get('to')?'':(getDestination(params.get('destination'))?.id||'zhongguan')),mode:'route',policy:['time','transfer','walk'].includes(params.get('policy'))?params.get('policy'):'time',selected:0,plans:[],live:false,loading:false,customDestination:initialPlace&&!initialPlace.demoDestination?initialPlace.name:(params.get('to')||'').slice(0,80),request:0};
if(state.campus===state.destination)state.destination=state.campus==='yanqi'?'zhongguan':'yanqi';
const network=new Network($('#explorerMap'),{onSelect:id=>selectDestination(id)});
let provider=null,toastTimer;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const campus=()=>getCampus(state.campus);
const destination=()=>getDestination(state.destination);
const destinationName=()=>state.customDestination||destination()?.name||'';
function syncUrl(){const u=new URL(location.href);u.search='';u.searchParams.set('campus',state.campus);if(state.placeId)u.searchParams.set('place',state.placeId);else if(state.destination)u.searchParams.set('destination',state.destination);else if(state.customDestination)u.searchParams.set('to',state.customDestination);u.searchParams.set('mode',state.mode);u.searchParams.set('policy',state.policy);history.replaceState(null,'',u);}
function toast(text){$('#toast').textContent=text;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('#toast').hidden=true;},2800);}
function status(text,error=false){$('#status').textContent=text;$('#status').classList.toggle('error',error);}
function showSchematic(){
  $('#explorerMap').hidden=false;$('#baiduContainer').hidden=true;$('#schematicDisclaimer').hidden=false;$('.map-workspace').classList.remove('is-live');
  $('#mapModeLabel').textContent='连接示意';$('#mapBottomNote span:nth-child(2)').textContent=state.live?'地图服务未就绪':'连接百度后，可查询实际公共交通方案';
  $('#mapBottomNote span:first-child').textContent='未查询';$('#mapConnect').textContent=window.TRANSIT_CONFIG?.apiEnabled!==true?'地图 API 已暂停':state.live?'查询实际路线':'接入地图';
}
function showLive(){
  $('#explorerMap').hidden=true;$('#baiduContainer').hidden=false;$('#schematicDisclaimer').hidden=true;$('.map-workspace').classList.add('is-live');
  $('#mapModeLabel').textContent='百度地图 · 查询模式';$('#mapBottomNote span:first-child').textContent='百度查询';$('#mapBottomNote span:nth-child(2)').textContent='实际乘车以运营方与现场信息为准';$('#mapConnect').textContent='连接设置';
  requestAnimationFrame(()=>provider?.resize());
}
function updateControls(){
  $('#campusSelect').value=state.campus;$('#destinationInput').value=destinationName();
  $('#routeTab').classList.toggle('selected',state.mode==='route');$('#routeTab').setAttribute('aria-pressed',String(state.mode==='route'));
  for(const b of document.querySelectorAll('[data-policy]')){b.classList.toggle('selected',b.dataset.policy===state.policy);b.setAttribute('aria-pressed',String(b.dataset.policy===state.policy));}
  $('#tourGuide').href='places.html?campus='+encodeURIComponent(state.campus);
  $('#mapTitle').textContent=`以${campus().short}为起点`;
  $('#resultTitle').textContent=`前往${destinationName()}`;
  const live=state.live&&state.mode==='route';$('#dataTag').textContent=live?'百度查询':'尚未查询';$('#dataTag').classList.toggle('live',live);
  updateSaved();syncUrl();
}
function sortPlans(plans){const field={time:'minutes',transfer:'transfers',walk:'walk'}[state.policy];return [...plans].sort((a,b)=>(a[field]??Infinity)-(b[field]??Infinity)||a.minutes-b.minutes);}
function empty(title,text){$('#results').innerHTML=`<div class="empty-state"><strong>${esc(title)}</strong>${esc(text)}</div>`;}
function renderRoutes(){
  const container=$('#results');container.replaceChildren();
  if(!state.plans.length){empty('暂时没有方案','试试其他目的地，或调整查询条件。');return;}
  state.plans.forEach((p,index)=>{
    const card=document.createElement('article');card.className='route-card'+(index===state.selected?' selected':'');
    const button=document.createElement('button');button.type='button';button.setAttribute('aria-expanded',String(index===state.selected));
    const transferText=Number.isFinite(p.transfers)?`${p.transfers} 次换乘`:'换乘信息待核实';
    const walkText=Number.isFinite(p.walk)?`步行 ${p.walk>=1000?(p.walk/1000).toFixed(1)+' km':Math.round(p.walk)+' m'}`:'步行信息待核实';
    button.innerHTML=`<div class="route-card-top"><span class="route-time">${esc(formatMinutes(p.minutes))}<small>${state.live?'预计':'预计'}</small></span>${index===0?`<span class="plan-tag">${({time:'耗时优先',transfer:'少换乘',walk:'少步行'})[state.policy]}</span>`:''}</div><p class="route-subtitle">${esc(transferText)} · ${esc(walkText)}</p><div class="mode-chain">${p.modes.map((m,i)=>`${i?'<span class="chain-divider">·</span>':''}<span class="mode-pill ${esc(m)}">${esc(modeLabels[m]||m)}</span>`).join('')}</div>`;
    button.addEventListener('click',()=>{state.selected=index;renderRoutes();if(state.live)drawLive(p);});card.append(button);
    if(index===state.selected){const detail=document.createElement('div');detail.className='route-detail';detail.innerHTML=`<ul class="timeline"><li>${esc(campus().name)}</li>${p.legs.map(l=>`<li>${esc(l.label)}</li>`).join('')}<li>${esc(destinationName())}</li></ul><p class="caption">${state.live?'百度接口返回方案。预估不等于车辆实时到站或保证可乘。':'路径、耗时、步行量均为人工构造的交互示例。'}</p>`;card.append(detail);}
    container.append(card);
  });
}
function update(){state.request++;state.selected=0;state.plans=[];state.loading=false;updateControls();network.update({origin:state.campus,destination:state.destination});if(state.live){showLive();queryLive();return;}showSchematic();$('#dataTag').textContent='尚未查询';empty('等待真实路线查询','地图连接成功后查询。网络不可用时保留校区与目的地，不生成替代数值。');status(window.TRANSIT_CONFIG?.apiEnabled===true?'正在连接百度地图…':'地图服务关闭；暂无路线结果。');}
function selectDestination(id){const d=getDestination(id);if(!d)return;state.destination=id;state.placeId='';state.customDestination='';$('#suggestions').hidden=true;$('#destinationInput').setAttribute('aria-expanded','false');update();}
function selectPlace(id){const p=getPlace(id);if(!p)return;state.placeId=p.id;state.destination=p.demoDestination||'';state.customDestination=p.demoDestination?'':p.name;state.mode='route';$('#suggestions').hidden=true;$('#destinationInput').setAttribute('aria-expanded','false');update();}
const selectionKey=()=>state.placeId?'place:'+state.placeId:state.destination;
function favorites(){try{return JSON.parse(localStorage.getItem('ucas-transit-favorites')||'[]').filter(x=>typeof x==='string');}catch{return [];}}
function updateSaved(){const saved=favorites().includes(selectionKey());$('#saveButton').setAttribute('aria-pressed',String(saved));$('#saveButton').textContent=saved?'已收藏目的地':'收藏目的地';$('#saveButton').disabled=!selectionKey();}
$('#campusSelect').addEventListener('change',e=>{state.campus=getCampus(e.target.value).id;update();});
for(const b of document.querySelectorAll('[data-policy]'))b.addEventListener('click',()=>{state.policy=b.dataset.policy;update();});
for(const b of document.querySelectorAll('[data-dest]'))b.addEventListener('click',()=>{state.mode='route';selectDestination(b.dataset.dest);});
function suggestions(){
  const q=$('#destinationInput').value.trim().toLowerCase();const matches=[...destinations.map(d=>({...d,isPlace:false})),...places.filter(p=>!destinations.some(d=>d.name===p.name)).map(p=>({...p,short:p.name,isPlace:true}))].filter(d=>d.name.toLowerCase().includes(q)||d.short.toLowerCase().includes(q)||d.pinyin?.includes(q)).slice(0,10);const box=$('#suggestions');box.replaceChildren();
  for(const d of matches){const b=document.createElement('button');b.type='button';b.innerHTML=`<span>${esc(d.name)}</span><small>${esc(d.category)}</small>`;b.addEventListener('click',()=>{state.mode='route';d.isPlace?selectPlace(d.id):selectDestination(d.id);});box.append(b);}
  if(!matches.length){const p=document.createElement('p');p.textContent=state.live?'按回车，查询北京范围内的地点。':'输入地点后回车，连接地图查询。';box.append(p);}
  box.hidden=false;$('#destinationInput').setAttribute('aria-expanded','true');
}
$('#destinationInput').addEventListener('input',suggestions);$('#destinationInput').addEventListener('focus',suggestions);
document.addEventListener('click',e=>{if(!$('#planForm').contains(e.target)){$('#suggestions').hidden=true;$('#destinationInput').setAttribute('aria-expanded','false');}});
$('#destinationInput').addEventListener('keydown',e=>{if(e.key==='Escape'){$('#suggestions').hidden=true;$('#destinationInput').setAttribute('aria-expanded','false');}if(e.key==='ArrowDown'){e.preventDefault();$('#suggestions button')?.focus();}});
$('#planForm').addEventListener('submit',e=>{
  e.preventDefault();const q=$('#destinationInput').value.trim();if(!q){toast('先输入一个目的地');return;}
  const d=destinations.find(d=>d.name===q||d.short===q||d.keyword===q)||destinations.find(d=>d.name.includes(q));
  if(d){state.mode='route';selectDestination(d.id);return;}
  const p=places.find(p=>p.name===q||p.pinyin===q.toLowerCase())||places.find(p=>p.name.includes(q));if(p){selectPlace(p.id);return;}
  $('#suggestions').hidden=true;$('#destinationInput').setAttribute('aria-expanded','false');
  state.mode='route';state.destination='';state.placeId='';state.customDestination=q;update();if(!state.live)status('请先连接百度地图查询该地点。',true);
});
$('#saveButton').addEventListener('click',()=>{try{const list=favorites();const i=list.indexOf(selectionKey());i<0?list.push(selectionKey()):list.splice(i,1);localStorage.setItem('ucas-transit-favorites',JSON.stringify(list));updateSaved();toast(i<0?'已在本机收藏此目的地':'已取消收藏');}catch{toast('当前浏览器不允许保存收藏');}});
$('#shareButton').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);toast('已复制校区、目的地与路线偏好');}catch{toast('无法访问剪贴板，可直接复制浏览器地址');}});
$('#zoomIn').addEventListener('click',()=>state.live&&state.mode==='route'?provider?.zoomIn():network.setZoom(.15));
$('#zoomOut').addEventListener('click',()=>state.live&&state.mode==='route'?provider?.zoomOut():network.setZoom(-.15));
$('#resetMap').addEventListener('click',()=>{if(state.live&&state.mode==='route'){if(state.plans[state.selected])drawLive(state.plans[state.selected]);}else network.reset();});
function openConnect(){if($('#connectDialog').open)return;$('#connectError').textContent='';$('#connectDialog').showModal();$('#baiduAk').focus();}
$('#connectButton').addEventListener('click',openConnect);$('#mapConnect').addEventListener('click',()=>{if(state.live&&state.mode==='budget'){state.mode='route';update();}else openConnect();});
$('#closeDialog').addEventListener('click',()=>$('#connectDialog').close());
$('#connectDialog').addEventListener('close',()=>{$('#baiduAk').value='';});
async function connect({baiduAk}){
 if(window.TRANSIT_CONFIG?.apiEnabled!==true)throw new Error('当前版本已暂停地图 API 调用。');
 if(!baiduAk?.trim())throw new Error('请填写百度地图浏览器端 AK。');
 await loadBaidu(baiduAk.trim());$('#baiduContainer').hidden=false;
 if(!provider)provider=new BaiduTransit('baiduContainer');
 provider.setLayer(document.querySelector("[data-base].selected")?.dataset.base||"city");document.querySelector("#baseLayerNote").textContent="百度地图 · 城市／卫星底图已接通";
 state.live=true;$('#connectButton').textContent='百度已连接';$('#connectButton').classList.add('connected');state.mode='route';update();
}
$('#connectForm').addEventListener('submit',async e=>{e.preventDefault();$('#connectError').textContent='';$('#connectSubmit').disabled=true;$('#connectSubmit').textContent='正在连接…';try{await connect({baiduAk:$('#baiduAk').value});$('#connectDialog').close();}catch(error){$('#connectError').textContent=error.message;}finally{$('#connectSubmit').disabled=false;$('#connectSubmit').textContent='连接并查询';}});
async function queryLive(){
 const current=++state.request;state.loading=true;state.plans=[];provider.clear();status('正在向百度查询地点与公交方案…');empty('正在比较路线','查询结果将显示预计耗时、换乘和步行信息。');
 if(state.destination===state.campus){state.loading=false;empty('起点与终点相同','请另选一个目的地。');status('请使用不同的起点与终点。');return;}
 try{const result=await provider.query(campus().keyword,getPlace(state.placeId)?.keyword||state.customDestination||destination()?.keyword||destinationName(),state.policy);
  if(current!==state.request||state.mode!=='route')return;state.plans=sortPlans(result.plans);state.selected=0;
  status('来源：百度路线规划。检索起点：'+result.resolvedOrigin+'；终点：'+result.resolvedDestination+'。请核对具体出入口。');renderRoutes();drawLive(state.plans[0]);
 }catch(error){if(current!==state.request)return;state.plans=[];status(error.message,true);empty('这次没有查到方案','请调整目的地或连接设置后重试。当前不会用示例数据替代查询结果。');}
 finally{if(current===state.request)state.loading=false;}
}
function drawLive(plan){if(provider&&plan&&!provider.draw(plan))status('百度已返回方案，但未提供可绘制的路径。请根据文字方案核实。',true);}
update();
if(window.TRANSIT_CONFIG?.apiEnabled===true&&window.TRANSIT_CONFIG?.baiduAk){connect(window.TRANSIT_CONFIG).catch(error=>status(error.message,true));}

if(window.TRANSIT_CONFIG?.apiEnabled!==true){for(const id of ['connectButton','mapConnect']){const b=document.getElementById(id);b.disabled=true;b.textContent='地图 API 已暂停';b.title='当前仅浏览指南与示例，不发起地图服务请求';}document.querySelector('#mapBottomNote span:nth-child(2)').textContent='仅浏览连接示意；在线地点与路线查询已暂停';}

for(const b of document.querySelectorAll("[data-base]"))b.addEventListener("click",()=>{for(const x of document.querySelectorAll("[data-base]")){x.classList.toggle("selected",x===b);x.setAttribute("aria-pressed",String(x===b));}if(provider&&state.live){provider.setLayer(b.dataset.base);document.querySelector("#baseLayerNote").textContent=b.dataset.base==="city"?"百度城市电子底图":"百度卫星影像与地名标注（非实时遥感）";}else document.querySelector("#baseLayerNote").textContent="API 暂停 · 真实"+(b.dataset.base==="city"?"城市底图":"卫星影像")+"未加载";});

if(window.TRANSIT_CONFIG?.apiEnabled===true){for(const id of ['connectButton','mapConnect'])document.getElementById(id).disabled=false;}

$('#compareCampuses').addEventListener('click',async()=>{if(!provider||!state.live){toast('请先连接百度地图');return;}const trigger=$('#compareCampuses');trigger.disabled=true;const target=getPlace(state.placeId)?.keyword||state.customDestination||destination()?.keyword||destinationName();const box=$('#campusComparison');box.replaceChildren();const stamp=new Date().toLocaleString('zh-CN');for(const origin of campuses){const row=document.createElement('p');row.textContent=origin.name+'：查询中…';box.append(row);try{const result=await provider.query(origin.keyword,target,'time');const best=[...result.plans].sort((a,b)=>a.minutes-b.minutes)[0];row.textContent=origin.name+'：'+formatMinutes(best.minutes)+'，'+best.transfers+'次换乘，步行'+Math.round(best.walk)+'米';}catch(e){row.textContent=origin.name+'：未取得有效方案（'+e.message+'）';}}const note=document.createElement('p');note.className='caption';note.textContent='同一目的地：'+target+'；策略：耗时优先；查询时间：'+stamp+'。四次独立查询非同时测量，预估不作保证。';box.append(note);trigger.disabled=false;});
