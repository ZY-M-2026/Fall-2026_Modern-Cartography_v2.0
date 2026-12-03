import {campuses,destinations,hubs} from './data.js?v=20261203-course';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
export class Network {
  constructor(root,{hero=false,onSelect=()=>{}}={}){
    this.root=root;this.hero=hero;this.onSelect=onSelect;this.origin='yanqi';this.destination='zhongguan';this.reachable=null;this.zoom=1;
    this.plane=root.querySelector('.diagram-plane');this.canvas=root.querySelector('canvas');this.ctx=this.canvas.getContext('2d');this.nodes=root.querySelector('.map-nodes');
    this.renderNodes();this.observer=new ResizeObserver(()=>this.draw());this.observer.observe(root);this.draw();
  }
  point(p,w,h){return {x:p.x*w,y:p.y*h};}
  find(id){return [...destinations,...hubs].find(n=>n.id===id);}
  renderNodes(){
    this.nodes.replaceChildren();
    for(const d of destinations){
      const b=document.createElement(this.hero?'a':'button');
      b.className='map-node'+(campuses.some(c=>c.id===d.id)?' campus-node':'');
      b.style.left=`${d.x*100}%`;b.style.top=`${d.y*100}%`;b.dataset.id=d.id;
      if(this.hero)b.href=`map.html?destination=${d.id}`;else{b.type='button';b.addEventListener('click',()=>this.onSelect(d.id));}
      const mark=document.createElement('span');mark.className='node-mark';
      const label=document.createElement('span');label.className='node-label';label.textContent=d.short;
      b.append(mark,label);b.setAttribute('aria-label',`${d.name}${this.hero?'，查看出行地图':'，选择目的地'}`);this.nodes.append(b);
    }
    this.updateClasses();
  }
  updateClasses(){for(const b of this.nodes.children){const id=b.dataset.id;b.classList.toggle('is-origin',id===this.origin);b.classList.toggle('is-selected',id===this.destination&&id!==this.origin);b.classList.toggle('is-dimmed',this.reachable!==null&&!this.reachable.has(id)&&id!==this.origin);if(!this.hero)b.setAttribute('aria-pressed',String(id===this.destination));}}
  update({origin=this.origin,destination=this.destination,reachable=null}={}){this.origin=origin;this.destination=destination;this.reachable=reachable;this.updateClasses();this.draw();}
  setZoom(delta){this.zoom=Math.max(.8,Math.min(1.7,this.zoom+delta));this.plane.style.transform=`scale(${this.zoom})`;}
  reset(){this.zoom=1;this.plane.style.transform='';}
  routePoints(id){
    const a=this.find(this.origin),b=this.find(id);
    if(!a||!b)return [];
    if(this.origin==='yanqi')return [a,hubs[0],hubs[1],...(b.y>.58?[hubs[2]]:[]),b];
    if(id==='yanqi')return [a,hubs[2],hubs[1],hubs[0],b];
    return [a,...((Math.abs(a.x-b.x)>.2||Math.abs(a.y-b.y)>.3)?[hubs[2]]:[]),b];
  }
  strokePath(points,color,width,dashed=false){const c=this.ctx;const {width:w,height:h}=this.root.getBoundingClientRect();c.beginPath();points.forEach((p,i)=>{const xy=this.point(p,w,h);if(!i)c.moveTo(xy.x,xy.y);else c.lineTo(xy.x,xy.y);});c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.setLineDash(dashed?[6,7]:[]);c.stroke();c.setLineDash([]);}
  draw(){
    const {width:w,height:h}=this.root.getBoundingClientRect();if(!w||!h)return;const dpr=Math.min(devicePixelRatio||1,2);this.canvas.width=Math.round(w*dpr);this.canvas.height=Math.round(h*dpr);const c=this.ctx;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
    const dark=this.hero;
    // 抽象纹理，不使用真实地形、行政边界或未经许可的底图。
    c.lineWidth=.7;for(let k=0;k<26;k++){c.beginPath();for(let i=0;i<=130;i++){const x=i/130*w;const y=h*(.10+k*.025)+Math.sin(i*.032+k*.17)*h*.08+Math.sin(i*.076+k*.32)*h*.035; i?c.lineTo(x,y):c.moveTo(x,y);}c.strokeStyle=dark?`rgba(141,187,174,${.05+(k%3)*.015})`:'rgba(78,123,115,.075)';c.stroke();}
    c.fillStyle=dark?'rgba(180,219,204,.20)':'rgba(38,86,81,.17)';for(let x=20;x<w;x+=27){for(let y=20;y<h;y+=27){c.beginPath();c.arc(x,y,.65,0,Math.PI*2);c.fill();}}
    const neutral=dark?'rgba(173,205,195,.16)':'rgba(104,139,127,.18)';for(const d of destinations){if(d.id===this.origin)continue;const active=this.reachable?.has(d.id);this.strokePath(this.routePoints(d.id),active?'rgba(67,137,116,.55)':neutral,active?2.5:1.8);}
    // 铁路仅作为方式衔接的概念表达，不宣称存在特定运营线路。
    this.strokePath([this.find('yanqi'),{x:.92,y:.45},this.find('beijing')],dark?'rgba(226,177,118,.42)':'rgba(192,143,87,.38)',1.6,true);
    if(this.destination&&this.destination!==this.origin&&this.reachable===null){const p=this.routePoints(this.destination);if(p.length>1){this.strokePath(p,dark?'rgba(208,237,157,.15)':'rgba(44,121,104,.10)',13);this.strokePath(p,dark?'#cce995':'#3f806e',3);const xy=this.point(p[Math.min(1,p.length-1)],w,h);c.beginPath();c.arc(xy.x,xy.y,4,0,Math.PI*2);c.fillStyle=dark?'#cce995':'#3f806e';c.fill();}}
    for(const hub of hubs){const xy=this.point(hub,w,h);c.beginPath();c.arc(xy.x,xy.y,3,0,Math.PI*2);c.fillStyle=dark?'#6e998c':'#a3b7a6';c.fill();}
    this.root.classList.toggle('motion-reduced',reduced);
  }
}
