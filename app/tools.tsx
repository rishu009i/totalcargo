import { useState, useEffect, useRef, type ReactNode, type FormEvent } from "react";
import { Calculator as Calc, Check, CircleCheck, Clipboard, Headphones, Info, PackageSearch, Truck, X, Scale, LoaderCircle, Mail } from "lucide-react";
import { currency, roadDistance, services, vehicles, indiaDate, demoId, type Route, type Receipt } from "./catalog";
import { quoteTrucks } from "./freight";
import { RouteFields } from "./route-fields";

export type Channel="Phone"|"WhatsApp"|"Email";
export type Plan={weight:string;count:string;vehicle:number;distance:string};
type Success=(r:Receipt)=>void;

export function Modal({children,close}:{children:ReactNode;close:()=>void}){
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const dialog=ref.current!;
    const title=dialog.querySelector("h2");
    if(title){title.id="modal-title";dialog.setAttribute("aria-labelledby",title.id);}
    dialog.showModal();
    const restore=document.body.style.overflow;
    document.body.style.overflow="hidden";
    return ()=>{document.body.style.overflow=restore;dialog.close()};
  },[]);
  return <dialog ref={ref} aria-label="Totalcargo" onCancel={e=>{e.preventDefault();close()}}
    onClick={e=>{if(e.target===ref.current)close()}}>
      <div className="modal-inner">
        <button type="button" className="close" aria-label="Close" onClick={close}><X size={20}/></button>
        {children}
      </div>
  </dialog>
}

function Heading({icon,title,sub}:{icon:ReactNode;title:string;sub?:string}){
  return <div className="modal-heading"><span className="tool-icon">{icon}</span><div><h2>{title}</h2>{sub&&<p>{sub}</p>}</div></div>
}

const vehicleOptions=vehicles.map((v,i)=><option key={v.name} value={i}>{v.name} · {v.capacity} t</option>);

// Send only distance and weight to the rate API. A slow response for a
// previous route should never replace the current quote.
function useRates(km:number,weight:number) {
  const [rates,setRates]=useState<{key:string;options:ReturnType<typeof quoteTrucks>}>();
  const key=km+"/"+weight;
  useEffect(()=>{
    if(!km)return;
    const controller=new AbortController();
    const timer=setTimeout(async()=>{
      try {
        const response=await fetch("/api/freight",{
          method:"POST",signal:controller.signal,headers:{"Content-Type":"application/json"},
          body:JSON.stringify({distance:km,weight})
        });
        if(!response.ok)return;
        const result=await response.json() as {options:ReturnType<typeof quoteTrucks>};
        if(!controller.signal.aborted && Array.isArray(result.options))setRates({key,options:result.options});
      } catch { /* Keep the instant offline demo estimate. */ }
    },180);
    return ()=>{clearTimeout(timer);controller.abort()};
  },[km,weight,key]);
  return rates?.key===key?rates.options:quoteTrucks(km,weight);
}

export function Calculator({compare,route,change,plan,update,choose,switchTab}:{
  compare:boolean;route:Route;change:(v:Route)=>void;plan:Plan;update:(p:Plan)=>void;choose:(p:Plan)=>void;switchTab:()=>void;
}){
  const calculated=roadDistance(route.from,route.to);
  const [editingEmpty,setEditingEmpty]=useState(false);
  const km=editingEmpty ? 0 : Number(plan.distance || calculated);
  const weight=Number(plan.weight);
  const full=!!(route.from.trim()&&route.to.trim());
  const valid=!!(full&&km>=1&&km<=10000&&weight>=0.01&&weight<=3000);
  const options=useRates(valid?km:0,weight);
  const selected=plan.vehicle;
  const chosen=options.find(o=>o.index===selected);
  const qty=chosen?.qty??101;
  const [showHelp,setShowHelp]=useState(false);
  function request(i:number){
    const option=options.find(o=>o.index===i);
    if(option)choose({...plan,vehicle:i,count:String(option.qty),distance:String(km)});
  }
  return <>
    <Heading title={compare?"Freight check":"Freight calculator"} icon={compare?<Scale/>:<Calc/>}/>
    <form className="calc-form" onSubmit={e=>{e.preventDefault();if(valid&&qty<=100)request(selected)}}>
      <RouteFields route={route} change={change}/>
      <div className="form-grid">
        <label>Distance (km)<input type="number" inputMode="decimal" required min="1" max="10000" step="any" placeholder="Road distance" value={editingEmpty?"":plan.distance||(calculated||"")} onChange={e=>{setEditingEmpty(!e.target.value);update({...plan,distance:e.target.value})}} onBlur={()=>setEditingEmpty(false)}
          onFocus={e=>e.target.select()} /></label>
        <label>Total load (tonnes)<input type="number" inputMode="decimal" placeholder="e.g. 1.5" required step=".01" min=".01" max="3000" value={plan.weight} onChange={e=>update({...plan,weight:e.target.value})}/></label>
        {!compare&&<label className="wide">Truck type and capacity<select value={selected} onChange={e=>update({...plan,vehicle:Number(e.target.value)})}>{vehicleOptions}</select></label>}
      </div>
      {full&&calculated>0&&!plan.distance&&!editingEmpty&&<p className="tip">{route.from.trim().toLowerCase()===route.to.trim().toLowerCase()?"Local trip shown at 15 km.":"Distance is approximate."} You can edit it above.</p>}
      {full&&calculated>0&&plan.distance&&Number(plan.distance)!==calculated&&<p className="tip"><button className="text-btn" type="button" onClick={()=>update({...plan,distance:""})}>Use estimated distance ({calculated} km)</button></p>}
      {valid&&compare&&<>
        <div className="comparison-title">Select an option to request a quote</div>
        <div className="comparison">{options.map(v=><button key={v.name} type="button" onClick={()=>request(v.index)}>
          <Truck size={24}/><span><strong>{v.name}</strong><small>{v.qty} × {v.capacity} t</small></span><b>{currency(v.price)}</b>
        </button>)}</div>
      </>}
      {!valid&&<div className="empty"><Info size={19}/>{!full?"Enter both cities for a freight estimate.":!km||km>10000||km<1?"Enter a road distance from 1 to 10,000 km or choose cities from the list.":"Enter a load from 0.01 to 3,000 tonnes."}</div>}
      {valid&&!compare&&(qty>100?<div className="empty">Select a larger vehicle for this load.</div>:<div className="estimate" aria-live="polite">
          <div><strong>Estimated freight</strong><span>{qty} × {vehicles[selected].name} · {km.toLocaleString("en-IN")} km</span></div>
          <b>{currency(chosen?.price??0)}</b>
      </div>)}
      <p className="disclaimer">Demo rates only. Tolls, taxes and handling are excluded. <button type="button" className="text-btn" aria-expanded={showHelp} onClick={()=>setShowHelp(!showHelp)}>{showHelp?"Hide details":"How it works"}</button></p>
      {showHelp&&<div className="formula">Each truck costs a base fare plus a per-kilometre charge. We round the truck count up to cover the total load.
        {vehicles.filter((v,i)=>compare||i===selected).map(v=><div key={v.name}>{v.name} · {currency(v.base)} + {currency(v.rate)}/km</div>)}
        Estimated routes use straight-line distance plus 22%, with a 5 km minimum and a 15 km local trip allowance.</div>}
      {!compare&&<button className="primary" disabled={!valid||qty>100}>Request a quote</button>}
      <button type="button" className="secondary" onClick={switchTab}>{compare?"Open calculator":"Compare truck options"}</button>
    </form>
  </>
}
const localKey=(ref:string)=>"totalcargo.receipt."+ref;
const temporary=new Map<string, Receipt>();

function loadReceipt(ref:string) {
  const inMemory=temporary.get(ref);
  if(inMemory)return inMemory;
  if(!/^TC[A-F0-9]{12}$/.test(ref))return;
  try{
    const receipt=JSON.parse(localStorage.getItem(localKey(ref))||"null");
    if(receipt?.reference===ref && receipt.local===true && typeof receipt.status==="string"
      && ["Quote","Enquiry","Contact"].includes(receipt.kind) && Number.isFinite(receipt.createdAt))
      return receipt as Receipt;
  }catch{/* Browser storage is optional. */}
}

function useRequest(done:Success){
  const [busy,wait]=useState(false);
  const [error,fail]=useState("");
  async function save(form:HTMLFormElement,values:object){
    if(busy)return;
    wait(true);fail("");
    try{
      const res=await fetch("/api/requests",{method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...Object.fromEntries(new FormData(form)), ...values})});
      const data=await res.json() as Receipt & {error?:string};
      if(!res.ok){fail(data.error||"Check your details and try again.");return}
      if(data.local) {
        temporary.set(data.reference,data);
        try {localStorage.setItem(localKey(data.reference),JSON.stringify(data))}
        catch {/* Retain this reference for this tab when storage is disabled. */}
      }
      done(data);
    }catch{fail("We could not reach Totalcargo. Check your connection and try again.")}
    finally{wait(false)}
  }
  return {busy,error,save};
}

function Contacts({company=false}:{company?:boolean}){
  return <>
    <label>Full name<input required pattern=".*\S.*" maxLength={100} name="name" autoComplete="name" placeholder="Your name"/></label>
    <label>Mobile number<input name="phone" required maxLength={20} type="tel" autoComplete="tel" placeholder="10-digit mobile number"
      pattern="(?:\+?91[\s\-]?)?[6-9](?:[\s\-]?[0-9]){9}" title="Enter a 10-digit Indian mobile number, optionally starting with +91"/></label>
    <label>Email<input required name="email" type="email" maxLength={200} autoComplete="email" placeholder="name@example.com"/></label>
    {company&&<label>Company (optional)<input name="company" maxLength={150} autoComplete="organization" placeholder="Company name"/></label>}
  </>
}

function Save({error,busy,children}:{error:string;busy:boolean;children:ReactNode}){
 return <>
   <p className="disclaimer"><Info size={16}/>Demo form. Use sample details. No message will be sent to a dispatcher.</p>
   {error&&<div className="error" role="alert">{error}</div>}
   <button className="primary" type="submit" disabled={busy}>{busy?<><LoaderCircle className="spin" size={20}/>Saving…</>:children}</button>
 </>
}

export function Booking({plan,route,service,onSuccess,goBack}:{plan:Plan;route:Route;service:number;onSuccess:Success;goBack:()=>void}){
 const {save,error,busy}=useRequest(onSuccess);
 const [vehicle,setVehicle]=useState(plan.vehicle);
 const [weight,setWeight]=useState(plan.weight);
 const [count,setCount]=useState(plan.count);
 const [kind,setKind]=useState(service);
 const [date,setDate]=useState("");
 const [time,setTime]=useState("");
 const [timeError,alertTime]=useState(false);
 const over=Number(weight)>Number(count)*vehicles[vehicle].capacity;
 function submit(e:FormEvent<HTMLFormElement>){
   e.preventDefault();
   if(over)return;
   if(Date.parse(date+"T"+time+":00+05:30")<Date.now()){alertTime(true);return}
   save(e.currentTarget,{kind:"Quote",service:services[kind].title,vehicle:vehicles[vehicle].name});
 }
 return <>
   <Heading title="Request a quote" icon={<Truck/>}/>
   <form onSubmit={submit}>
     <h3>Shipment details</h3>
     <div className="form-grid">
       <label className="wide">Service<select value={kind} onChange={e=>{const next=Number(e.target.value);setKind(next);setVehicle(services[next].vehicle)}}>{services.map((s,i)=><option key={s.title} value={i}>{s.title}</option>)}</select></label>
       <label>Pickup location<input maxLength={100} name="from" required defaultValue={route.from} placeholder="City or address"/></label>
       <label>Drop location<input maxLength={100} name="to" required defaultValue={route.to} placeholder="City or address"/></label>
       <label>Pickup date<input name="date" type="date" min={indiaDate()} required value={date} onChange={e=>{setDate(e.target.value);alertTime(false)}}/></label>
       <label>Pickup time (IST)<input name="time" type="time" required value={time} onChange={e=>{setTime(e.target.value);alertTime(false)}}/></label>
       {timeError&&<div className="error wide" role="alert">Select a pickup time in the future.</div>}
       <label>Truck type<select value={vehicle} onChange={e=>setVehicle(Number(e.target.value))}>{vehicleOptions}</select></label>
       <label>Number of trucks<input name="count" type="number" min="1" max="100" required value={count} onChange={e=>setCount(e.target.value)}/></label>
       <label>Total load (tonnes)<input name="weight" type="number" min=".01" step=".01" max="3000" value={weight} onChange={e=>setWeight(e.target.value)} required/></label>
       <label>Goods type<input required name="goods" maxLength={300} placeholder="e.g. Furniture"/></label>
       {over&&<div className="error wide">You’ll need at least {Math.ceil(Number(weight)/vehicles[vehicle].capacity)} of these trucks. Increase the count or choose a larger truck.</div>}
     </div>
     <h3 className="form-title">Contact details</h3>
     <div className="form-grid"><Contacts company/></div>
     <Save error={error} busy={busy||over}>Submit quote request</Save>
     <button className="secondary" type="button" onClick={goBack}>Back</button>
   </form>
 </>
}

export function MessageForm({kind,channel,success}:{kind:"Contact"|"Enquiry";channel:Channel;success:Success}){
  const {save,busy,error}=useRequest(success);
  return <>
    <Heading title={kind==="Enquiry"?"Send an enquiry":"Contact us"} icon={kind==="Enquiry"?<Mail/>:<Headphones/>}/>
    <form onSubmit={e=>{e.preventDefault();save(e.currentTarget,{kind})}}>
      <div className="form-grid">
        <Contacts/>
        <label>Preferred contact<select name="preferred" defaultValue={channel}><option>Phone</option><option>WhatsApp</option><option>Email</option></select></label>
        <label className="wide">Subject<input maxLength={120} required name="subject" placeholder="What can we help with?"/></label>
        <label className="wide">Message<textarea name="message" required maxLength={1800} rows={4} placeholder={kind==="Enquiry"?"Describe the route, cargo and pickup date…":"Write your message…"}/></label>
      </div>
      <Save busy={busy} error={error}>{kind==="Enquiry"?"Submit enquiry":"Submit message"}</Save>
    </form>
  </>;
}

export function ThankYou({receipt,track}:{receipt:Receipt;track:()=>void}){
 const [copied,copy]=useState(false);
 return <div className="success">
   <CircleCheck size={56} color="#0aa37d"/>
   <h2>{receipt.kind==="Quote"?"Quote request saved":receipt.kind==="Enquiry"?"Enquiry saved":"Message saved"}</h2>
   <p>Keep your reference number to check the status in Tracking{receipt.local?" on this browser":""}.</p>
   <div className="ref-number">{receipt.reference}<button onClick={()=>navigator.clipboard.writeText(receipt.reference).then(()=>copy(true)).catch(()=>window.prompt("Copy your reference",receipt.reference))} aria-label="Copy reference number">{copied?<Check/>:<Clipboard size={20}/>}</button></div>
   <p className="disclaimer">This demo saved your reference. No booking was made or message sent externally.</p>
   <button className="primary" onClick={track}>Check status</button>
 </div>
}

export function Tracking({id,back}:{id:string;back:()=>void}){
 const key=id.replace(/[\s-]/g,"").toUpperCase();
 const sample=key===demoId;
 const [item,update]=useState<Receipt|null>(null);
 const [error,fail]=useState("");
 useEffect(()=>{
   if(sample)return;
   const receipt=loadReceipt(key);
   if(receipt){update(receipt);return}
   const controller=new AbortController();
   fetch("/api/requests?ref="+encodeURIComponent(key),{signal:controller.signal,cache:"no-store"}).then(async res=>{
      if(!res.ok){fail(res.status===404?"No matching reference. Check the number and try again.":"Tracking is unavailable. Please try again.");return}
      update(await res.json());
   }).catch(()=>{if(!controller.signal.aborted)fail("Tracking is unavailable. Please try again.")});
   return ()=>controller.abort();
 },[key,sample]);
 return <>
   <Heading title={sample?"Track shipment":"Request status"} icon={<PackageSearch/>}/>
   <p className="tracking-meta">{sample?"Sample tracking ID":"Reference"} <b>{key}</b></p>
   {sample?<><div className="trip"><strong>Delhi to Mumbai</strong><span>In transit</span></div>
     <ol className="timeline">
     {["Truck booked","Picked up in Delhi","In transit via Jaipur","Out for delivery","Delivered"].map((step,i)=><li key={step} className={i<=2?"complete":""}><i>{i<=2&&<Check size={14}/>}</i>{step}</li>)}
     </ol>
     <p className="disclaimer">This sample shows how a shipment progresses. Live GPS tracking is not connected.</p></>:
     error?<div className="error" role="alert">{error}</div>:
     item?<><div className="trip"><strong>{item.kind}</strong><span>{item.status}</span></div>
      <p>Saved on {new Date(item.createdAt).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Kolkata"})} IST.</p>
      <p className="disclaimer">This is a saved demo request. It does not schedule a pickup or dispatch a vehicle.</p></>:<p className="loading"><LoaderCircle className="spin"/>Checking status…</p>}
   <button className="secondary" onClick={back}>Check another reference</button>
 </>
}
