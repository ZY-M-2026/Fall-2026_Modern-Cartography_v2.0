export const referenceSources={
 scenic:{title:'北京市文旅局 · 北京旅游网景点链接列表',url:'https://whlyj.beijing.gov.cn/ggfw/ly/202511/t20251119_4287815.html'},
 parks:{title:'北京市园林绿化局 · 2026年度公园名录',url:'https://yllhj.beijing.gov.cn/ggfw/bjsggml/bjsgymlzb/202611/P020261112546409067643.pdf'},
 red:{title:'北京市文旅局 · 2026年红色旅游景区（点）',url:'https://whlyj.beijing.gov.cn/zwgk/tzgg/202609/t20260921_4874474.html'},
 resources:{title:'北京市文旅资源名录（参考清单提供，尚未逐项核对）',url:'https://whlyj.beijing.gov.cn/zwgk/zxgs/tjxx/202507/P020250729573817391800.pdf'},
 green:{title:'北京旅游网 · 城市绿心介绍',url:'https://www.visitbeijing.com.cn/article/47Qkis9vRiz'}
};
export const additionalPlaces=[
['olympicpark','北京奥林匹克公园景区','beijingaolinpikegongyuanjingqu','B','山水公园','朝阳区','用公共空间观察奥运场馆与城市生活的连接。','奥运记忆','scenic'],
['canal','北京（通州）大运河文化旅游景区','beijingtongzhoudayunhewenhualvyoujingqu','B','文化古迹','通州区','沿运河认识北京东部的水脉与文化。','运河文化','scenic'],
['ming','明十三陵景区','mingshisanlingjingqu','M','文化古迹','昌平区','把历史建筑与山前地景放在一起阅读。','历史远行','scenic'],
['mutianyu','慕田峪长城景区','mutianyuchangchengjingqu','M','文化古迹','怀柔区','一次面向山野与长城的周末出发。','长城远行','scenic'],
['taoran','陶然亭公园','taorantinggongyuan','T','山水公园','西城区','在亭台与湖边步道之间，安排一段城市慢行。','亭台湖景','parks'],
['zhongshan','中山公园','zhongshangongyuan','Z','山水公园','东城区','从一处历史名园，进入古都公共空间。','历史名园','parks'],
['longtan','龙潭公园','longtangongyuan','L','山水公园','东城区','把湖畔散步作为一次轻量的城市探索。','湖畔慢行','parks'],
['xiangshan','香山公园','xiangshangongyuan','X','山水公园','海淀区','走入山林，按体力与季节安排自己的步行节奏。','山林漫步','parks'],
['yuyuan','玉渊潭公园','yuyuantangongyuan','Y','山水公园','海淀区','从城市水面与林荫步道，寻找日常的松弛感。','水岸散步','parks'],
['botanic','国家植物园（北园）','guojiazhiwuyuanbeiyuan','G','山水公园','海淀区','带着植物观察的好奇心出发，留意季节变化。','自然观察','parks'],
['baiwang','百望山森林公园','baiwangshansenlingongyuan','B','山水公园','海淀区','把山林步行和城市远眺留给一个清爽的周末。','森林步行','parks'],
['yongding','永定河休闲森林公园','yongdinghexiuxiansenlingongyuan','Y','山水公园','石景山区','从京西出发，在林地里放慢脚步。','京西林地','parks'],
['qianmen','前门大街','qianmendajie','Q','城市街区','东城区','沿街观察老城商业与建筑界面的变化。','老城街区','resources'],
['liangma','亮马河风情水岸','liangmahefengqingshuian','L','城市街区','朝阳区','把水岸步行作为认识城市的一条线索。','城市水岸','resources'],
['greenheart','城市绿心森林公园','chengshilvxinsenlingongyuan','C','山水公园','通州区','在城市东部的绿色空间里，安排一场自然观察。','城市绿心','green'],
['redbuilding','新文化运动纪念馆（北大红楼）','xinwenhuayundongjinianguanbeidahonglou','X','主题教育','东城区','以展览与史料为线索，了解新文化运动。','历史研学','red'],
['luxun','北京鲁迅博物馆','beijingluxunbowuguan','B','主题教育','西城区','从文学作品走近作者与时代。','文学研学','red'],
['lidazhao','北京李大钊故居','beijinglidazhaoguju','B','主题教育','西城区','在故居与展陈中，理解人物与历史。','人物记忆','red'],
['xiangshanmemorial','香山革命纪念馆','xiangshangemingjinianguan','X','主题教育','海淀区','以专题展览为起点，开展一次历史学习。','主题研学','red'],
['militarymuseum','中国人民革命军事博物馆','zhongguorenmingemingjunshibowuguan','Z','主题教育','海淀区','通过公开展陈，认识历史与国防教育。','国防教育','red'],
['warresistance','中国人民抗日战争纪念馆','zhongguorenminkangrizhanzhengjinianguan','Z','主题教育','丰台区','在文物与史料中认识抗战历史。','铭记历史','red'],
['jiaozhuanghu','北京焦庄户地道战遗址','beijingjiaozhuanghudidaozhanyizhi','B','主题教育','顺义区','以遗址与纪念陈列为线索理解地方历史。','遗址学习','red'],
['pingxi','平西抗日战争纪念馆','pingxikangrizhanzhengjinianguan','P','主题教育','房山区','沿展陈线索了解平西抗战历史。','历史记忆','red'],
['aviation','中国航空博物馆','zhongguohangkongbowuguan','Z','主题教育','昌平区','结合航空发展与公开展品，开展科技主题学习。','航空研学','red']
].map(r=>({id:r[0],name:r[1],pinyin:r[2],initial:r[3],category:r[4],district:r[5],description:r[6],tag:r[7],source:referenceSources[r[8]].url,sourceTitle:referenceSources[r[8]].title,sourceStatus:r[8]==='resources'?'参考清单来源线索，待逐项校对':'已对照来源名录整理',demoDestination:'',keyword:r[1]}));
