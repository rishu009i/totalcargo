"use client";
import { useEffect, useState, useRef } from "react";
import { Phone, ArrowUpRight, Truck, Menu, X, ArrowRight, PackageSearch, Mail, ScanLine, Pause, Play, ArrowUp } from "lucide-react";
import { articles, cities, services, demoId, type Route, type Receipt } from "./catalog";
import { Modal, Calculator, Booking, MessageForm, ThankYou, Tracking, type Channel, type Plan } from "./tools";
import { RouteFields } from "./route-fields";
import { Figures, Railway, useMotion, ServiceDeck, QuoteSeal, ServicePhoto } from "./motion";

function Logo(){
  return <span className="brand">
    <svg viewBox="0 0 42 36" aria-hidden="true" fill="currentColor">
      <path d="M13 1h28l-4.1 9H9zM9 13h28l-4.1 9H5zM5 25h28l-4.1 9H1z"/>
    </svg>
    <span><span className="brand-word">Total<b>cargo</b></span><span className="byline">by Fast Logistics</span></span>
  </span>
}
function WhatsApp(){
  return <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M12 1.3a10.55 10.55 0 0 0-9.1 15.9L1.5 22.7l5.63-1.47A10.56 10.56 0 1 0 12 1.3ZM3.27 11.86A8.75 8.75 0 1 1 7.6 19.4l-.33-.2-3.23.85.86-3.14-.21-.34a8.69 8.69 0 0 1-1.42-4.71ZM8.9 6.98c-.29 0-.63.04-.89.33-.3.32-1.08 1.06-1.08 2.48s1.02 2.86 1.17 3.06c.16.2 2.1 3.22 5.11 4.4 2.53.97 3.05.66 3.61.62.53-.05 1.76-.76 2-1.47.25-.73.25-1.35.18-1.48-.07-.13-.27-.2-.57-.35-.3-.15-1.76-.88-2.02-.96-.27-.1-.47-.16-.67.15-.19.3-.76.96-.92 1.16-.18.2-.34.23-.65.08-.28-.14-1.25-.47-2.38-1.47a9.33 9.33 0 0 1-1.63-2.02c-.18-.3-.02-.46.1-.61.13-.13.31-.34.46-.52.14-.17.19-.29.29-.49.1-.2.05-.38-.02-.52-.08-.16-.65-1.63-.91-2.22-.21-.53-.46-.61-.67-.61z"/>
  </svg>
}
function Photo({n,label}:{n:number;label:string}) {
 return <div role="img" aria-label={label} className={"photo photo"+n}><div/></div>
}

const processSteps=[
  ["Quote","Enter the loading and unloading cities, then compare truck sizes and estimated prices."],
  ["Plan","Choose a truck and share your pickup date, the weight of your load and any handling needs."],
  ["Move","The driver collects your goods. Follow the trip using your shipment reference."],
  ["Deliver","Your receiver checks the goods and confirms the handover at the drop location."]
];
const initialPlan={weight:"1",count:"1",vehicle:0,distance:""};
type Layer = "calculator"|"freight"|"contact"|"enquiry"|"blog"|"tracking"|"track"|"thanks"|"article"|"service"|"booking"|null;
const navigation = [
  ["home","Home"],["about","About"],["services","Our services"],["calculator","Calculate"],["freight","Freight check"],["enquiry","Enquiry"],["blog","Blog"],["contact","Contact us"]
] as const;
type Nav = typeof navigation[number][0]|"tracking";

export default function Home(){
  const [layer,show]=useState<Layer>(null);
  const [menu,toggleMenu]=useState(false);
  const [paused,pause]=useState(false);
  const [section,setSection]=useState("home");
  const [reference,refChange]=useState("");
  const [route,move]=useState<Route>({from:"",to:""});
  const [plan,setPlan]=useState<Plan>(initialPlan);
  const [service,selectService]=useState(0);
  const [article,read]=useState(0);
  const [preferred,chooseChannel]=useState<Channel>("Phone");
  const [receipt,setReceipt]=useState<Receipt|null>(null);
  const [prior,setPrior]=useState<Layer>(null);
  const header=useRef<HTMLElement>(null);
  const openMenu=useRef<HTMLButtonElement>(null);
  useMotion(paused);
  useEffect(()=>{
    const blocks=["home","services","about"].map(id=>document.getElementById(id)!);
    function active(){
      const current=blocks.find(el=>{
        const rect=el.getBoundingClientRect();
        return rect.top <= window.innerHeight*.3 && rect.bottom > window.innerHeight*.3;
      });
      setSection(current?.id??"");
    }
    active();
    window.addEventListener("scroll",active,{passive:true});
    return ()=>window.removeEventListener("scroll",active);
  },[]);
  useEffect(()=>{
    const escape=(e:KeyboardEvent)=>{if(e.key==="Escape"&&menu){toggleMenu(false);openMenu.current?.focus()}};
    const outside=(e:Event)=>{if(!header.current?.contains(e.target as Node))toggleMenu(false)};
    document.addEventListener("keydown",escape);
    document.addEventListener("pointerdown",outside);
    return ()=>{document.removeEventListener("keydown",escape);document.removeEventListener("pointerdown",outside)};
  },[menu]);
  function changeRoute(value:Route){move(value);setPlan(p=>({...p,distance:""}))}
  function contact(channel:Channel){chooseChannel(channel);show("contact")}
  function submit(r:Receipt){setReceipt(r);refChange(r.reference);show("thanks")}
  function check(ref:string){refChange(ref); show("track")}
  function navigate(id:Nav){
    toggleMenu(false);
    if(id==="contact"){contact("Phone");return}
    if(id==="home"||id==="about"||id==="services"){
      document.getElementById(id)?.scrollIntoView({block:"start"});return;
    }
    if(id==="enquiry")chooseChannel("Email");
    show(id);
  }
  function quote(i:number,p:Plan) {setPrior(layer);selectService(i);setPlan(p);show("booking")}
  const estimate=()=>navigate("calculator");
  const trackButton=<button className="track-btn caps" onClick={()=>navigate("tracking")}><ScanLine size={19}/>Track shipment</button>;
  return <div className={"site"+(paused?" paused":"")}>
    <header className={"site-head"+(menu?" expanded":"")} ref={header}>
      <div className="wrap header-row">
        <a href="#home" aria-label="Totalcargo home" onClick={e=>{e.preventDefault();navigate("home")}}><Logo/></a>
        <nav id="nav" aria-label="Main navigation">
          {navigation.map(([id,label])=><button key={id} aria-current={section===id?"location":undefined} className="caps" onClick={()=>navigate(id)}>{label}</button>)}
        </nav>
        {trackButton}
        <button className="menu-btn" ref={openMenu} aria-label={menu?"Close navigation":"Open navigation"} aria-controls="nav" aria-expanded={menu} onClick={()=>toggleMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      </div>
    </header>
    <main>
      <section id="home" className="hero" aria-labelledby="headline">
        <div className="wrap hero-content">
          <div className="hero-copy">
            <h1 id="headline">Book a truck<br/>across <span>India.<svg viewBox="0 0 174 16" aria-hidden="true" preserveAspectRatio="none">
              <path d="M3 12 Q78 -1 170 8" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none" pathLength="1"/>
            </svg></span></h1>
            <p>Compare freight rates across {cities.length} cities.</p>
          </div>
          <div className="hero-scene">
            <img src="/assets/totalcargo.webp" width="1672" height="941" fetchPriority="high"
              alt="A white Totalcargo truck with a blue container on a highway near Mumbai" draggable="false"/>
          </div>
          <form className="route-card" aria-label="Plan your shipment" onSubmit={e=>{e.preventDefault();estimate()}}>
            <h2><Truck aria-hidden="true" size={26}/>Need a full truck?</h2>
            <RouteFields route={route} change={changeRoute}/>
            <button type="submit" className="primary">Get price estimate <ArrowRight size={20}/></button>
          </form>
        </div>
        <button className="pause" type="button" onClick={()=>pause(!paused)} aria-label={paused?"Play animations":"Pause animations"} title={paused?"Play animations":"Pause animations"}>{paused?<Play/>:<Pause/>}</button>
      </section>
      <ServiceDeck onOpen={i=>{selectService(i);show("service")}} onQuote={estimate}/>
      <section id="about" className="about">
        <div className="wrap about-block">
          <div className="about-copy">
            <div className="kicker">About us</div>
            <h2 className="title">Freight by Fast Logistics</h2>
            <p>Totalcargo is the truck booking platform from Fast Logistics. Plan a local delivery for a few cartons or reserve an entire truck for an intercity shipment.</p>
            <p>Compare truck sizes and freight costs, choose a pickup time and keep track of your request with one reference number.</p>
            <button className="action" onClick={()=>navigate("freight")}>Compare freight rates <ArrowRight size={19}/></button>
          </div>
          <div className="suspension" aria-hidden="true">
            <div className="lower"><div className="rig">
              <i/><i/><img alt="" width="1254" height="1254" draggable="false" loading="lazy" src="/assets/box.webp"/>
            </div></div>
          </div>
        </div>
        <Figures/>
      </section>
      <section id="heavy" className="crane" aria-label="Heavy cargo">
        <img src="/assets/skycrane.webp" width="1922" height="818" alt="Orange crane lifting hook against the morning sky" loading="lazy"/>
        <div className="wrap crane-copy">
          <h2 className="title">Moving heavy cargo?</h2>
          <QuoteSeal onClick={estimate}/>
          <button className="action" onClick={()=>{selectService(3);show("service")}}>Explore heavy transport <ArrowUpRight size={19}/></button>
        </div>
      </section>
      <section id="process" className="process">
        <div className="wrap process-content">
          <div className="how">
            <Railway/>
            <h2 className="title">How it works</h2>
            <p>Four steps from a freight estimate to the final handover.</p>
            <button className="start caps" onClick={estimate}>Start a shipment <span><ArrowUpRight size={19}/></span></button>
          </div>
          <ol>{processSteps.map(([step,text],i)=><li key={step}><span className="caps">0{i+1}</span><h3>{step}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>
      <div className="ticker" aria-hidden="true">
        {[0,1].map(i=><div key={i}>{["Road freight","Container","Truckload","Heavy cargo","Last mile"].map(label=><span key={label}>{label}<i/></span>)}</div>)}
      </div>
    </main>
    <footer id="contact">
      <div className="wrap">
        <div className="closeout">
          <div>
            <h2 className="title">Let’s move your freight.</h2>
            <p>Tell us where your goods need to go and when.</p>
          </div>
          <button className="action" onClick={()=>navigate("contact")}>Contact us <ArrowUpRight size={19}/></button>
        </div>
        <div className="footer-grid">
          <a aria-label="Totalcargo home" href="#home"><Logo/></a>
          <div className="foot-links">{navigation.slice(1,7).map(([to,label])=><button className="caps" key={to} onClick={()=>navigate(to)}>{label}</button>)}
          <button className="caps" onClick={()=>navigate("tracking")}>Tracking</button></div>
          <div className="contact-icons">
            <button className="round" title="Phone" aria-label="Contact by phone" onClick={()=>contact("Phone")}><Phone size={20}/></button>
            <button className="round" title="WhatsApp" aria-label="Contact by WhatsApp" onClick={()=>contact("WhatsApp")}><WhatsApp/></button>
            <button className="round" title="Email" aria-label="Contact by email" onClick={()=>contact("Email")}><Mail size={21}/></button>
          </div>
        </div>
        <div className="copyright"><span>© 2026 Fast Logistics. All rights reserved.</span><button className="caps" onClick={()=>navigate("home")}>Back to top <ArrowUp size={16}/></button></div>
      </div>
    </footer>
    {layer && <Modal key={layer} close={()=>show(null)}>
      {layer==="tracking"&&<>
        <div className="modal-heading"><span className="tool-icon"><PackageSearch/></span><h2>Track shipment</h2></div>
        <form onSubmit={e=>{e.preventDefault();check(reference.trim())}}>
          <div className="tracking-fields">
            <label className="tracking-input"><ScanLine/><input required maxLength={30} pattern=".*\S.*" autoComplete="off" placeholder="Enter tracking ID or reference" aria-label="Tracking ID or reference" value={reference} onChange={e=>refChange(e.target.value)}/></label>
            <div>Try a sample ID <button className="sample" type="button" onClick={()=>check(demoId)}>{demoId}</button></div>
          </div>
          <button className="primary">Track now</button>
        </form>
      </>}
      {layer==="blog"&&<>
        <h2>From the blog</h2>
        <div className="articles">{articles.map((a,i)=><button key={a.title} onClick={()=>{read(i);show("article")}}>
          <Photo n={a.image} label={a.category}/><div className="article-copy"><span>{a.category}</span><h3>{a.title}</h3></div><ArrowRight size={18}/>
        </button>)}</div>
      </>}
      {(layer==="calculator"||layer==="freight") && <Calculator compare={layer==="freight"} route={route} change={changeRoute} plan={plan} update={setPlan} choose={p=>quote(p.vehicle===2?2:p.vehicle===3?3:0,p)} switchTab={()=>show(layer==="freight"?"calculator":"freight")}/>}
      {layer==="service" && <>
        <div className="service-focus"><ServicePhoto index={service}/></div>
        <h2>{services[service].title}</h2><p>{services[service].intro}</p>
        <div className="detail"><h3>Best for</h3><p>{services[service].suitable}</p><h3>What to include</h3><p>{services[service].tip}</p></div>
        <button className="primary" onClick={()=>quote(service,{...plan,vehicle:services[service].vehicle,count:"1",weight:"1"})}>Request a quote</button>
      </>}
      {layer==="article" && <article>
        <Photo n={articles[article].image} label={articles[article].category}/>
        <span className="category">{articles[article].category}</span><h2>{articles[article].title}</h2>
        {articles[article].paragraphs.map(([title,body])=><div className="paragraph" key={title}><h3>{title}</h3><p>{body}</p></div>)}
        <button className="primary" onClick={()=>show("calculator")}>Calculate freight</button>
      <button className="secondary" onClick={()=>show("blog")}>All articles</button>
      </article>}
      {layer==="booking" && <Booking plan={plan} route={route} service={service} onSuccess={submit} goBack={()=>show(prior)} />}
      {(layer==="enquiry"||layer==="contact") && <MessageForm kind={layer==="enquiry"?"Enquiry":"Contact"} channel={preferred} success={submit}/>}
      {layer==="thanks"&&receipt&& <ThankYou receipt={receipt} track={()=>check(receipt.reference)}/>}
      {layer==="track"&& <Tracking id={reference} back={()=>{refChange("");show("tracking")}}/>}
    </Modal>}
  </div>
}
