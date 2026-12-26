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
      <img src="/assets/rail.webp" width="1536" height="1024" alt="" loading="lazy" draggable="false"/>
      <div className="cliffs"><i/><i/></div>
      <div className="cab"/>
      <div className="sleepers"><i/><i/></div>
      <div className="headlight"/>
    </div>
    <div className="contrast"/>
  </div>
}

const facts=[
  {num:cities.length,unit:"+",label:"Cities for estimates"},
  {num:services.length,unit:"",label:"Freight services"},
  {num:vehicles.length,unit:"",label:"Truck types"},
  {num:Math.max(...vehicles.map(v=>v.capacity)),unit:" t",label:"Maximum payload"}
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
       <div className="stat-num"><strong>{String(fact.num).padStart(2,"0")}</strong><span>{fact.unit}</span></div>
       <div className="caps">{fact.label}</div>
    </div>)}
  </div>
}

export function useMotion(paused:boolean){
  useEffect(()=>{
    const about=document.getElementById("about")!;
    const lift=document.getElementById("heavy")!;
    const work=document.getElementById("process")!;
    const cable=about.querySelector<HTMLElement>(".lower")!;
    const steps=[...work.querySelectorAll("li")];
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0;
    const draw=()=>{
      frame=0;
      const h=window.innerHeight;
      const box=about.getBoundingClientRect();
      const crane=lift.getBoundingClientRect();
      const area=work.getBoundingClientRect();
      const list=steps.map(step=>step.getBoundingClientRect().top);
      const still=media.matches||paused;
      work.classList.toggle("offscreen",area.top>h||area.bottom<0);
      const fall=still?1:bound((h-box.top)/(h*.55));
      cable.style.transform="translate3d(0,"+(-65*(1-fall)**2)+"%,0)";
      const shift=still?0:bound((h-crane.top)/(h+crane.height))-.5;
      lift.style.setProperty("--shift",(shift*12)+"%");
      const current=still?steps.length-1:Math.max(0,list.filter(top=>top<h*.62).length-1);
      steps.forEach((e,i)=>e.classList.toggle("lit",current>=i));
    };
    const update=()=>{if(!frame)frame=requestAnimationFrame(draw)};
    draw();
    window.addEventListener("resize",update);
    window.addEventListener("scroll",update,{passive:true});
    media.addEventListener("change",update);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",update);window.removeEventListener("resize",update);media.removeEventListener("change",update)};
  },[paused]);
}

const cards=[
  {index:0,icon:Truck,image:0},
  {index:1,icon:Boxes,image:2},
  {index:2,icon:Container,image:1},
  {index:3,icon:TruckElectric,image:3},
  {index:4,icon:Package,image:4},
  {index:5,icon:Route,image:5},
  {index:6,icon:House,image:6},
  {index:7,icon:Warehouse,image:7}
];

export function ServicePhoto({index}:{index:number}){
  const n=cards.find(c=>c.index===index)!.image;
  return <i aria-hidden="true" className="service-photo" style={{
    backgroundImage:"url(/assets/"+(n<4?"dispatch":"distribution")+".webp)",
    backgroundPosition:(n%2?"100%":"0%")+" "+(n%4>1?"100%":"0%")
  }}/>;
}

export function ServiceDeck({onOpen,onQuote}:{onOpen:(index:number)=>void;onQuote:()=>void}){
  const lane=useRef<HTMLDivElement>(null);
  const [edge,endAt]=useState(-1);
  useEffect(()=>{
    const list=lane.current!;
    function measure() {
      endAt(list.scrollLeft<2?-1:list.scrollLeft>=list.scrollWidth-list.clientWidth-2?1:0);
    }
    const sizes=new ResizeObserver(measure);
    sizes.observe(list);
    list.addEventListener("scroll",measure,{passive:true});
    measure();
    return ()=>{sizes.disconnect();list.removeEventListener("scroll",measure)};
  },[]);
  function step(by:number){
    const list=lane.current!;
    const first=list.children[0] as HTMLElement;
    const second=list.children[1] as HTMLElement;
    list.scrollBy({left:by*(second.offsetLeft-first.offsetLeft)});
  }
  return <section className="services wrap" id="services" aria-labelledby="service-title">
    <div className="deck-head">
      <h2 id="service-title" className="title">Our services</h2>
      <div className="steps-controls">
        <button className="round" aria-label="Previous services" disabled={edge===-1} onClick={()=>step(-1)}><ArrowLeft/></button>
        <button className="round" aria-label="Next services" disabled={edge===1} onClick={()=>step(1)}><ArrowRight/></button>
      </div>
    </div>
    <div className="lane" ref={lane}>
      {cards.map(({index,icon:Icon})=>{
        const service=services[index];
        return <button key={index} className="freight-card" onClick={()=>onOpen(index)}>
          <span className="card-art"><ServicePhoto index={index}/></span>
          <span className="card-info">
            <span className="card-icon"><Icon size={24} strokeWidth={1.8}/></span>
            <span className="card-title">{service.title} <ArrowUpRight size={21}/></span>
            <span className="card-detail">{service.text}</span>
          </span>
        </button>
      })}
      <button className="freight-card ship" onClick={onQuote}>
        <Truck size={48} strokeWidth={1.5}/><span>Ready to ship?</span>
        <span>Get a quote <ArrowUpRight size={20}/></span>
      </button>
    </div>
  </section>
}
