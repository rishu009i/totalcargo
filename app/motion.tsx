import { useEffect, useRef, useState, useId } from "react";
import {ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Boxes, Container, House, Package, Route, Truck, TruckElectric, Warehouse} from "lucide-react";
import { cities, services, vehicles } from "./catalog";

const bound = (num:number)=> Math.max(0,Math.min(1,num));

export function QuoteSeal({onClick}:{onClick:()=>void}){
  const id=useId();
  return <button className="quote-seal" onClick={onClick} aria-label="Get a quote">
    <svg className="seal-text" viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id={id} d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"/></defs>
      <text><textPath href={"#"+id} textLength={282.7}>GET A QUOTE • GET A QUOTE • </textPath></text>
    </svg>
    <ArrowDownRight strokeWidth={1.7}/>
  </button>
}

// The rocky landscape and sleepers pass under the engine while the camera tracks its cab.
export function Railway(){
  return <div className="railway" aria-hidden="true">
    <div className="land">
      <img src="/assets/rail.webp" width="1536" height="1024" alt="" fetchPriority="high" draggable="false"/>
      <div className="cliffs"><i/><i/></div>
      <div className="cab"/>
      <div className="sleepers"><i/><i/></div>
      <div className="headlight"/>
    </div>
    <div className="contrast"/>
  </div>
}

const facts=[
  {num:cities.length,unit:"",label:"Cities in the calculator"},
  {num:services.length,unit:"",label:"Freight services"},
  {num:vehicles.length,unit:"",label:"Truck types"},
  {num:Math.max(...vehicles.map(v=>v.capacity)),unit:"T",label:"Largest truck capacity"}
];
export function Figures(){
  const el=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const row=el.current!;
    const counts=row.querySelectorAll("strong");
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0;
    const watch=new IntersectionObserver(([e])=>{
      if(!e.isIntersecting) return;
      watch.disconnect();
      const zero=performance.now();
      function paint(now:number){
        const t=motion.matches ? 1:bound((now-zero)/1280);
        counts.forEach((n,i)=>n.textContent=String(Math.round(facts[i].num*(1-(1-t)**3))).padStart(2,"0"));
        if(t<1) frame=requestAnimationFrame(paint);
      }
      frame=requestAnimationFrame(paint);
    },{threshold:.18});
    watch.observe(row);
    return ()=>{watch.disconnect();cancelAnimationFrame(frame)};
  },[]);
  return <div className="figures wrap" ref={el}>
    {facts.map((fact,i)=><div key={fact.label}>
       <div className="stat-num"><strong>{String(fact.num).padStart(2,"0")}</strong><span>{fact.unit || (i===0?"+":".")}</span></div>
       <div className="caps">{fact.label}</div>
    </div>)}
  </div>
}

export function useMotion(){
  useEffect(()=>{
    const find=(id:string)=>document.getElementById(id)!;
    const hero=find("home"),about=find("about"),lift=find("heavy"),work=find("process");
    const intro=hero.querySelector<HTMLElement>(".hero-title")!;
    const cable=about.querySelector<HTMLElement>(".lower")!;
    const steps=[...work.querySelectorAll("li")];
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0;
    const draw=()=>{
      frame=0;
      const h=window.innerHeight;
      const start=hero.getBoundingClientRect(),box=about.getBoundingClientRect();
      const crane=lift.getBoundingClientRect(),list=steps.map(step=>step.getBoundingClientRect().top);
      const still=media.matches;
      if(start.bottom>-80) {
        const progress=bound(-start.top/start.height);
        hero.style.setProperty("--camera",still?"0px":(progress*start.height*.64)+"px");
        intro.style.opacity=String(still?1:bound(1.3-progress*2.45));
      }
      hero.classList.toggle("offscreen",start.bottom<=0);
      if(box.top<h+80 && box.bottom>-120){
        const fall=still?1:bound((h*.75-box.top)/(h*.72));
        const rise=still?0:bound((-box.top-box.height*.3)/(box.height*.6));
        cable.style.transform="translate3d(0,"+(-160*(1-fall)**2-rise*105)+"%,0)";
      }
      if(crane.top<h+90&&crane.bottom>-80){
        const r=still?0:bound((h-crane.top)/(h+crane.height))-.5;
        lift.style.setProperty("--shift",(r*12)+"%");
      }
      let current=0;
      list.forEach((top,i)=>{if(top<h*.59)current=i});
      steps.forEach((e,i)=>{e.classList.toggle("current",current===i);e.classList.toggle("lit",current>=i)});
    };
    const update=()=>{if(!frame) frame=requestAnimationFrame(draw)};
    draw();
    window.addEventListener("resize",update);
    window.addEventListener("scroll",update,{passive:true});
    media.addEventListener("change",update);
    document.fonts.ready.then(update);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",update);window.removeEventListener("resize",update);media.removeEventListener("change",update)};
  },[]);
}

const cards=[
  {index:0,tag:"Full load",icon:Truck,image:0},
  {index:2,tag:"Container",icon:Container,image:1},
  {index:5,tag:"Road",icon:Route,image:5},
  {index:1,tag:"Part load",icon:Boxes,image:2},
  {index:3,tag:"Oversized",icon:TruckElectric,image:3},
  {index:7,tag:"Contract",icon:Warehouse,image:7},
  {index:6,tag:"Relocation",icon:House,image:6},
  {index:4,tag:"Local",icon:Package,image:4}
];
export function ServicePhoto({index}:{index:number}){
  const n=cards.find(c=>c.index===index)!.image;
  return <i aria-hidden="true" className="service-photo" style={{
    backgroundImage:"url(/assets/"+(n<4?"dispatch":"distribution")+".webp)",
    backgroundPosition:(n%2?"100%":"0%")+" "+(n%4>1?"100%":"0%")
  }}/>;
}

export function ServiceDeck({onOpen,onQuote}:{onOpen:(index:number)=>void;onQuote:()=>void}){
  const section=useRef<HTMLElement>(null);
  const lane=useRef<HTMLDivElement>(null);
  const [spot,highlight]=useState(1);
  const [hover,peek]=useState<number|null>(null);
  const [edge,endAt]=useState(-1);
  const layout=useRef({stride:0,range:0,pinned:false,offset:0,travel:0});
  useEffect(()=>{
    const outer=section.current!,list=lane.current!;
    const media=window.matchMedia("(min-width: 900px) and (min-height: 595px) and (prefers-reduced-motion: no-preference)");
    let frame=0;
    function paint(){
      frame=0;
      const {stride,range,pinned,travel}=layout.current;
      const progress=pinned?bound(-outer.getBoundingClientRect().top/travel):bound(list.scrollLeft/range);
      const off=progress*range;
      layout.current.offset=off;
      if(pinned) list.scrollLeft=off;
      endAt(off<2?-1:off>range-2?1:0);
      highlight(Math.min(cards.length,Math.floor((off+list.clientWidth*.5)/stride)));
      outer.style.setProperty("--completion",String(.1+progress*.9));
    }
    function update(){if(!frame)frame=requestAnimationFrame(paint)}
    function measure(){
      const pinned=media.matches;
      const children=list.children;
      const stride=(children[1] as HTMLElement).offsetLeft-(children[0] as HTMLElement).offsetLeft;
      const range=Math.max(1,list.scrollWidth-list.clientWidth);
      const travel=Math.round(range*.64);
      outer.style.setProperty("--length",pinned?travel+"px":"0px");
      layout.current={stride,range,pinned,offset:0,travel};
      update();
    }
    const sizes=new ResizeObserver(measure);
    sizes.observe(list);
    measure();
    media.addEventListener("change",measure);
    list.addEventListener("scroll",update,{passive:true});
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",measure);
    return ()=>{sizes.disconnect();media.removeEventListener("change",measure);list.removeEventListener("scroll",update);window.removeEventListener("scroll",update);window.removeEventListener("resize",measure);cancelAnimationFrame(frame)};
  },[]);
  function jump(goal:number,immediate=false){
    const {range,pinned,travel}=layout.current;
    const p=bound(goal/range);
    const behavior=immediate?"instant" as const:"auto" as const;
    if(pinned){
      const top=section.current!.getBoundingClientRect().top+window.scrollY;
      window.scrollTo({top:top+travel*p,behavior});
    }else lane.current!.scrollTo({left:p*range,behavior});
  }
  function step(by:number){
    const {offset,stride}=layout.current;
    jump(offset+by*stride);
  }
  function reveal(i:number){
    const {stride,offset,pinned}=layout.current;
    const width=lane.current!.clientWidth;
    if(pinned&&(stride*i<offset-.5||stride*(i+1)>offset+width))jump(stride*i-(width-stride)*.5,true);
  }
  return <section className="services" id="services" ref={section}>
    <div className="stage">
      <div className="deck-head wrap">
        <div><div className="kicker">Our services</div><h2 className="title">What we move</h2></div>
        <div className="steps-controls">
          <div className="progress"><i/></div>
          <button className="round" aria-label="Previous services" disabled={edge===-1} onClick={()=>step(-1)}><ArrowLeft/></button>
          <button className="round" aria-label="Next services" disabled={edge===1} onClick={()=>step(1)}><ArrowRight/></button>
        </div>
      </div>
      <div className="lane" ref={lane} onPointerLeave={()=>peek(null)}>
        {cards.map(({index,tag,icon:Icon},i)=>{
          const service=services[index];
          return <button key={index} onClick={()=>onOpen(index)}
            onPointerEnter={e=>{if(e.pointerType==="mouse")peek(i)}}
            onFocus={e=>{if(e.target.matches(":focus-visible"))reveal(i)}}
            className={"freight-card"+((hover??spot)===i?" illuminated":"")}>
            <ServicePhoto index={index}/>
            <div className="tag"><span>0{i+1} / {tag}</span><span className="round"><ArrowUpRight/></span></div>
            <div className="card-info"><Icon strokeWidth={1.6}/><h3>{service.title}</h3><p>{service.text}</p></div>
          </button>})}
        <button className="freight-card ship" onFocus={e=>{if(e.target.matches(":focus-visible"))reveal(cards.length)}} onClick={onQuote}>
          <div className="tag">Get a quote</div>
          <h3>Ready to<br/>ship?</h3><span className="round"><ArrowUpRight/></span>
        </button>
      </div>
    </div>
  </section>
}
