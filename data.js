// 校区与地点名称是查询词；x/y仅为首页概念插画的版式位置，不是地理坐标。
export const campuses = [
  {id:'yanqi',name:'雁栖湖校区',short:'雁栖湖',code:'YQ',x:.72,y:.15,keyword:'中国科学院大学雁栖湖校区'},
  {id:'olympic',name:'奥运村校区',short:'奥运村',code:'AY',x:.56,y:.47,keyword:'中国科学院大学奥运村校区'},
  {id:'zhongguan',name:'中关村校区',short:'中关村',code:'ZG',x:.30,y:.59,keyword:'中国科学院大学中关村校区'},
  {id:'yuquan',name:'玉泉路校区',short:'玉泉路',code:'YQ·W',x:.16,y:.79,keyword:'中国科学院大学玉泉路校区'}
];
export const destinations = [
  ...campuses.map(c=>({...c,category:'校区',desc:'跨校区学习与交流'})),
  {id:'south',name:'北京南站',short:'北京南站',x:.57,y:.88,category:'车站',desc:'离京列车接驳',keyword:'北京南站'},
  {id:'west',name:'北京西站',short:'北京西站',x:.33,y:.84,category:'车站',desc:'离京列车接驳',keyword:'北京西站'},
  {id:'beijing',name:'北京站',short:'北京站',x:.78,y:.75,category:'车站',desc:'离京列车接驳',keyword:'北京站'},
  {id:'park',name:'奥林匹克森林公园',short:'奥森公园',x:.49,y:.34,category:'休闲',desc:'给周末一点绿色',keyword:'奥林匹克森林公园南园南门'},
  {id:'summer',name:'颐和园',short:'颐和园',x:.17,y:.42,category:'休闲',desc:'一段留给湖山的时间',keyword:'颐和园东宫门'}
];
export const hubs = [{id:'huairou',x:.74,y:.32,label:'接驳节点'},{id:'north',x:.65,y:.47,label:''},{id:'center',x:.55,y:.66,label:'城市连接'}];
export const modeLabels={bus:'公交',metro:'地铁',rail:'铁路',walk:'步行'};
export function getCampus(id){return campuses.find(c=>c.id===id)||campuses[0];}
export function getDestination(id){return destinations.find(d=>d.id===id);}
export function formatMinutes(n){const m=Math.round(n);return m>=60?`${Math.floor(m/60)}小时${m%60?`${m%60}分`:''}`:`${m}分钟`;}
