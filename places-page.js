import {categories,places,filterPlaces,districts} from './places.js?v=20261203-course';
import {getCampus} from './data.js?v=20261203-course';
const $=s=>document.querySelector(s);const params=new URLSearchParams(location.search);
const state={district:districts.includes(params.get('district'))?params.get('district'):'全部区域',campus:getCampus(params.get('campus')).id,query:params.get('q')||'',category:categories.includes(params.get('category'))?params.get('category'):'全部类型',letter:/^[A-Z]$/.test(params.get('letter')||'')?params.get('letter'):'',sort:params.get('sort')==='alpha'?'alpha':'rank'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const d of districts){const o=document.createElement('option');o.value=d;o.textContent=d;$('#districtSelect').append(o);}$('#districtSelect').value=state.district;
$('#districtSelect').addEventListener('change',e=>{state.district=e.target.value;render();});
$('#tripCampus').value=state.campus;$('#placeSearch').value=state.query;
for(const category of categories){const b=document.createElement('button');b.type='button';b.textContent=category;b.dataset.category=category;b.addEventListener('click',()=>{state.category=category;render();});$('#categoryButtons').append(b);}
for(const letter of ['',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']){const b=document.createElement('button');b.type='button';b.textContent=letter||'全部';b.dataset.letter=letter;b.addEventListener('click',()=>{state.letter=letter;if(letter)state.sort='alpha';render();});$('#letterButtons').append(b);}
function render(){
 const list=filterPlaces(state);$('#placeRows').replaceChildren();$('#placeCount').textContent=`找到 ${list.length} / ${places.length} 个精选地点`;
 $('#noPlaces').hidden=list.length>0;$('.places-table-wrap').hidden=!list.length;$('#sequenceHeading').textContent=state.sort==='alpha'?'字母':'推荐序';
 $('#rankingNote').textContent=state.sort==='alpha'?'按地点名称的汉语拼音排序；数字开头的“798艺术区”以“七九八”的拼音归入 Q。资料核对：2026-12-01。':'推荐排行为本作品编辑整理的浏览顺序，不代表游客量、平台评分或实时热度排名。资料核对：2026-12-01。';
 for(const p of list){const tr=document.createElement('tr');tr.dataset.place=p.id;tr.innerHTML=`<td class="place-order">${state.sort==='alpha'?p.initial:String(p.rank).padStart(2,'0')}</td><td class="place-name"><strong>${esc(p.name)}</strong><small>${esc(p.pinyin)}</small><a class="place-source" href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">查看原始来源</a><span class="source-meta">${esc(p.sourceTitle)}<br>${esc(p.sourceStatus)} · ${esc(p.checkedAt)}</span></td><td><span class="place-category">${esc(p.category)}</span><span class="place-district">${esc(p.district)}</span></td><td class="place-description"><span>${esc(p.tag)}</span><p>${esc(p.description)}</p><details><summary>行前提示与位置说明</summary><p>${esc(p.visitTip)}<br>地址、坐标及具体出入口待逐项校对；当前未调用地图服务定位。</p></details></td><td><a class="plan-place" href="map.html?campus=${encodeURIComponent(state.campus)}&place=${encodeURIComponent(p.id)}" aria-label="从${esc(getCampus(state.campus).name)}前往${esc(p.name)}">设为目的地</a></td>`;$('#placeRows').append(tr);}
 for(const b of document.querySelectorAll('[data-category]')){const selected=b.dataset.category===state.category;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));}
 for(const b of document.querySelectorAll('[data-letter]')){const selected=b.dataset.letter===state.letter;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));}
 for(const b of document.querySelectorAll('[data-sort]')){const selected=b.dataset.sort===state.sort;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));}
 const u=new URL(location.href);u.search='';u.searchParams.set('campus',state.campus);if(state.query)u.searchParams.set('q',state.query);if(state.district!=='全部区域')u.searchParams.set('district',state.district);if(state.category!=='全部类型')u.searchParams.set('category',state.category);if(state.letter)u.searchParams.set('letter',state.letter);u.searchParams.set('sort',state.sort);history.replaceState(null,'',u);
}
$('#tripCampus').addEventListener('change',e=>{state.campus=getCampus(e.target.value).id;render();});
$('#placeSearch').addEventListener('input',e=>{state.query=e.target.value;render();});
$('#filterForm').addEventListener('submit',e=>{e.preventDefault();state.query=$('#placeSearch').value;render();});
for(const b of document.querySelectorAll('[data-sort]'))b.addEventListener('click',()=>{state.sort=b.dataset.sort;render();});
$('#clearFilters').addEventListener('click',()=>{state.district='全部区域';$('#districtSelect').value='全部区域';state.query='';state.category='全部类型';state.letter='';$('#placeSearch').value='';render();});render();
