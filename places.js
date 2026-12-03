import {additionalPlaces} from './additional-places.js?v=20261203-course';
// 来源为地点资料核对，顺序为本作品编辑推荐，不是官方/平台热度排名。
const sources={classic:'https://www.visitbeijing.com.cn/article/4ETMX3xmOQa',streets:'https://www.visitbeijing.com.cn/article/4Np3L2aTGpK',free:'https://www.visitbeijing.com.cn/article/4GGPpKU5zce',olympic:'https://www.visitbeijing.com.cn/article/4RyWEpwaHdj',list:'https://www.visitbeijing.com.cn/article/4E0Iksp9FHq'};
const rows=[
 ['palace','故宫博物院','gugongbowuyuan','G','文化古迹','东城区','红墙与宫殿之间，读一段城市历史。','经典北京','classic'],
 ['tiantan','天坛公园','tiantangongyuan','T','文化古迹','东城区','从祈年殿的建筑秩序，感受中轴线的另一面。','建筑漫游','classic'],
 ['summer','颐和园','yiheyuan','Y','山水公园','海淀区','把昆明湖与长廊，留给一个慢下来的下午。','湖畔散步','classic','summer'],
 ['badaling','八达岭长城','badalingchangcheng','B','文化古迹','延庆区','走向山脊上的城墙，提前核对往返交通。','山间远行','classic'],
 ['shichahai','什刹海','shichahai','S','城市街区','西城区','沿水岸与胡同，发现城市生活的细部。','水岸街巷','classic'],
 ['yuanming','圆明园','yuanmingyuan','Y','山水公园','海淀区','在园林遗址与水面之间，留一段安静的步行。','园林遗址','classic'],
 ['beihai','北海公园','beihaigongyuan','B','山水公园','西城区','沿湖散步，从不同角度看白塔。','白塔湖景','classic'],
 ['nationalmuseum','中国国家博物馆','zhongguoguojiabowuguan','Z','艺术展馆','东城区','在展厅里，把课本中的历史重新看一遍。','展馆看展','free'],
 ['798','798艺术区','qijiubayishuqu','Q','艺术展馆','朝阳区','工业空间与当代艺术，在街区里相遇。','艺术街区','streets'],
 ['shougang','首钢园','shougangyuan','S','城市街区','石景山区','在工业遗存之间，发现城市更新的尺度。','工业风景','streets'],
 ['park','奥林匹克森林公园','aolinpikesenlingongyuan','A','山水公园','朝阳区','给周末留一点绿色，给自己留一段慢行。','自然放松','olympic','park'],
 ['nanluo','南锣鼓巷','nanluoguxiang','N','城市街区','东城区','沿胡同肌理漫步，注意街巷生活与通行秩序。','胡同漫游','free'],
 ['jingshan','景山公园','jingshangongyuan','J','山水公园','西城区','登高换一个角度，感受古都的空间轴线。','登高远眺','classic'],
 ['gongwang','恭王府','gongwangfu','G','文化古迹','西城区','从府邸与花园，读懂另一种北京院落。','府邸园林','classic'],
 ['yonghe','雍和宫','yonghegong','Y','文化古迹','东城区','观看古建筑细节，尊重现场参观要求。','古建细节','classic'],
 ['sanlitun','三里屯太古里','sanlituntaiguli','S','城市街区','朝阳区','把城市建筑、街角与咖啡，串成一段漫游。','都市街区','streets'],
 ['longfu','隆福寺街区','longfusijiequ','L','城市街区','东城区','在老城与新空间的交界处，停下来看看。','新旧之间','streets'],
 ['wangfujing','王府井','wangfujing','W','城市街区','东城区','一条城市商业街，也是一段步行观察路线。','城市日常','list'],
 ['yandai','烟袋斜街','yandaixiejie','Y','城市街区','西城区','沿短短一条街，寻找老北京街巷的转折。','街巷细节','list'],
 ['dongjiao','东交民巷','dongjiaominxiang','D','城市街区','东城区','在街道的建筑立面中，观察城市历史的层次。','建筑街拍','free'],
 ['archaeology','中国考古博物馆','zhongguokaogubowuguan','Z','艺术展馆','朝阳区','从考古视角，理解文物背后的生活与时代。','考古发现','olympic'],
 ['craft','中国工艺美术馆','zhongguogongyimeishuguan','Z','艺术展馆','朝阳区','用一个展览的时间，走近工艺与非遗。','工艺与非遗','olympic'],
 ['scientist','中国科学家博物馆','zhongguokexuejiabowuguan','Z','艺术展馆','朝阳区','从科学家的物件与故事，认识科研的日常。','科学故事','olympic']
];
const existingPlaces=rows.map((r,i)=>({id:r[0],name:r[1],pinyin:r[2],initial:r[3],category:r[4],district:r[5],description:r[6],tag:r[7],source:sources[r[8]],demoDestination:r[9]||'',rank:i+1,keyword:r[1]==='故宫博物院'?'故宫博物院午门':r[1]}));
export const places=[...existingPlaces,...additionalPlaces].map((p,i)=>({...p,rank:i+1,sourceTitle:p.sourceTitle||'北京旅游网 · 地点参考资料',sourceStatus:p.sourceStatus||'原有精选资料整理',checkedAt:'2026-12-01',visitTip:p.category==='主题教育'?'建议先查官方参观与预约要求，学习活动请提前核实接待规则。':p.category==='山水公园'?'结合天气与体力安排步行；具体入口与开放信息请向公园核实。':p.category==='城市街区'?'尊重居民生活与现场拍摄规则；水岸和街区范围不等同于单一入口。':'出发前核实预约、开放与入场信息；大型景区需确定具体参观片区。'}));
export const districts=['全部区域',...new Set(places.map(p=>p.district))];
export const getPlace=id=>places.find(p=>p.id===id);
export const categories=['全部类型','文化古迹','山水公园','城市街区','艺术展馆','主题教育'];
export function filterPlaces({query='',category='全部类型',letter='',sort='rank',district='全部区域'}={}){
 const q=query.trim().toLowerCase().replace(/\s+/g,'');
 return places.filter(p=>(district==='全部区域'||p.district===district)&&(category==='全部类型'||p.category===category)&&(!letter||p.initial===letter)&&(!q||(p.name+p.pinyin+p.district+p.tag).toLowerCase().includes(q))).sort(sort==='alpha'?(a,b)=>a.pinyin.localeCompare(b.pinyin,'en')||a.rank-b.rank:(a,b)=>a.rank-b.rank);
}
