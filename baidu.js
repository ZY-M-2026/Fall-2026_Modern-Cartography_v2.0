// 只在百度官方底图中展示百度查询结果，不转换为其他平台坐标或离线缓存。
let sdkPromise;
export function loadBaidu(ak){
 if(window.TRANSIT_CONFIG?.apiEnabled!==true)return Promise.reject(new Error('地图 API 已暂停。'));
 if(window.BMap?.Map)return Promise.resolve(window.BMap);
 if(sdkPromise)return sdkPromise;
 sdkPromise=new Promise((resolve,reject)=>{
  const s=document.createElement('script');let timer;
  const done=error=>{clearTimeout(timer);delete window.__ucasBaiduReady;if(error){sdkPromise=null;s.remove();reject(error);}else resolve(window.BMap);};
  window.__ucasBaiduReady=()=>done(window.BMap?.Map?null:new Error('百度地图没有正确初始化，请检查 AK 与服务权限。'));
  s.src=`https://api.map.baidu.com/api?v=3.0&ak=${encodeURIComponent(ak)}&callback=__ucasBaiduReady`;
  s.onerror=()=>done(new Error('百度地图加载失败，请检查网络与 Referer 白名单。'));
  timer=setTimeout(()=>done(new Error('百度地图加载超时，请检查 AK、网络、服务权限与白名单。')),18000);document.head.append(s);
 });return sdkPromise;
}
function within(promise,ms,message){let timer;return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error(message)),ms);})]).finally(()=>clearTimeout(timer));}
function poi(keyword){return within(new Promise((resolve,reject)=>{const search=new BMap.LocalSearch('北京市',{onSearchComplete(result){const p=result?.getPoi?.(0);if(search.getStatus()===window.BMAP_STATUS_SUCCESS&&p?.point){if(p.city&&!/北京/.test(p.city)){reject(new Error('地点检索落在北京范围之外，请换一个更明确的目的地。'));return;}resolve(p);}else reject(new Error('没有找到“'+keyword+'”，请检查名称、AK 权限或配额。'));}});search.search(keyword);}),12000,'地点检索超时，请稍后重试。');}
export class BaiduTransit{
 constructor(container){this.map=new BMap.Map(container,{enableMapClick:true});this.map.setCurrentCity?.('北京市');this.map.centerAndZoom('北京市',11);this.map.enableScrollWheelZoom(true);this.map.enableAutoResize();this.map.setMinZoom(8);this.map.setMaxZoom(19);this.map.addControl(new BMap.ScaleControl());this.overlays=[];}
 async query(origin,destination,policy){
  const [start,end]=await Promise.all([poi(origin),poi(destination)]);
  const policies={time:window.BMAP_TRANSIT_POLICY_LEAST_TIME,transfer:window.BMAP_TRANSIT_POLICY_LEAST_TRANSFER,walk:window.BMAP_TRANSIT_POLICY_LEAST_WALKING};
  const result=await within(new Promise((resolve,reject)=>{const transit=new BMap.TransitRoute('北京市',{policy:policies[policy],pageCapacity:5,onSearchComplete(r){if(transit.getStatus()===window.BMAP_STATUS_SUCCESS&&r?.getNumPlans?.()>0)resolve(r);else reject(new Error('百度未返回可用公交方案，请检查地点、服务权限、白名单或配额。'));}});transit.search(start.point,end.point);}),18000,'公交方案查询超时，请稍后重试。');
  const plans=[];for(let i=0;i<result.getNumPlans();i++){const p=result.getPlan(i);let walk=0;for(let k=0;k<p.getNumRoutes();k++)walk+=Number(p.getRoute(k).getDistance(false))||0;
   const legs=[],modes=[],paths=[];
   for(let k=0;k<p.getNumTotal();k++){const part=p.getTotal(k);let mode='walk',label='步行衔接';
    if(typeof part.title==='string'){mode=part.type===window.BMAP_LINE_TYPE_SUBWAY?'metro':part.type===window.BMAP_LINE_TYPE_TRAIN?'rail':'bus';label=part.title;const on=part.getGetOnStop?.()?.title,off=part.getGetOffStop?.()?.title;if(on&&off)label+=` · ${on} 至 ${off}`;if(modes[modes.length-1]!==mode)modes.push(mode);}else{label=`步行 ${Math.round(Number(part.getDistance(false))||0)} m`;}
    legs.push({mode,label});const points=part.getPath?.()||[];if(points.length)paths.push({mode,points});
   }
   const minutes=Number(p.getDuration(false))/60;if(!Number.isFinite(minutes)||minutes<0)continue;
   plans.push({id:'baidu-'+i,minutes,transfers:Math.max(0,p.getNumLines()-1),walk,modes:modes.length?modes:['walk'],legs,paths,start:start.point,end:end.point});
  }
  if(!plans.length)throw new Error('百度未返回有效的方案耗时，请换一个目的地重试。');
  return {plans,resolvedOrigin:start.title,resolvedDestination:end.title};
 }
 clear(){for(const overlay of this.overlays)this.map.removeOverlay(overlay);this.overlays=[];}
 draw(plan){this.clear();const points=[];for(const segment of plan.paths||[]){const color=segment.mode==='walk'?'#666666':segment.mode==='rail'?'#d55e00':segment.mode==='metro'?'#0072b2':'#009e73';const line=new BMap.Polyline(segment.points,{strokeColor:color,strokeWeight:segment.mode==='walk'?3:6,strokeOpacity:.88,strokeStyle:segment.mode==='walk'?'dashed':'solid'});this.map.addOverlay(line);this.overlays.push(line);points.push(...segment.points);}
  for(const point of [plan.start,plan.end]){if(!point)continue;const marker=new BMap.Marker(point);this.map.addOverlay(marker);this.overlays.push(marker);if(!points.length)points.push(point);}
  if(points.length)this.map.setViewport(points,{margins:[110,50,60,50]});return !!plan.paths?.length;
 }
 resize(){this.map.enableAutoResize();}
 setLayer(layer){this.map.setMapType(layer==='satellite'?window.BMAP_HYBRID_MAP:window.BMAP_NORMAL_MAP);}
 zoomIn(){this.map.zoomIn();}zoomOut(){this.map.zoomOut();}
}
