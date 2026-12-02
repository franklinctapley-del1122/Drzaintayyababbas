"use client";

import Image from "next/image";
import {useEffect,useState} from "react";
import {wa} from "../components";

const slides=[
  {src:"/images/Dr.%20Zain%20Tayyab%20Abbas%20Surgical%20Oncology%20Banner1.webp",alt:"Dr. Zain Tayyab Abbas, surgical oncologist in Lahore, featured in the homepage banner"},
  {src:"/images/IMG-20261126-WA0024.jpg",alt:"Dr. Zain Tayyab Abbas wearing green surgical scrubs"},
  {src:"/images/unnamed%20(4).webp",alt:"Surgical oncology care at Dr. Zain Tayyab Abbas clinic"},
  {src:"/images/file_000000006cf88211849a3b77ef72c585.png",alt:"Surgical oncology patient care and consultation"}
];

export default function HeroBanner(){
  const [active,setActive]=useState(0);
  const next=()=>setActive(v=>(v+1)%slides.length);
  const prev=()=>setActive(v=>(v+slides.length-1)%slides.length);
  useEffect(()=>{
    const timer=window.setInterval(()=>setActive(v=>(v+1)%slides.length),9000);
    return ()=>window.clearInterval(timer);
  },[]);
  return <section className={`home-hero premium-hero reference-hero ${active===0?"hero-image-only":""}`}>
    <div className="reference-hero-image" aria-label="Clinic and surgical oncology photographs">
      {slides.map((slide,index)=><Image key={slide.src} className={`hero-banner-slide hero-banner-slide-${index+1} ${index===active?"is-active":""}`} src={slide.src} alt={slide.alt} fill sizes="100vw" priority={index===0} loading={index===0?"eager":"lazy"} quality={78} style={{objectFit:"cover",objectPosition:"center 42%",transform:undefined}}/>)}
    </div>
    <div className="container reference-hero-inner"><div className="hero-copy">
      <div className="eyebrow">Dr. Zain Tayyab Abbas · Lahore</div>
      <h1>Surgical Oncologist<br/><em>in Lahore</em></h1>
      <p className="hero-lead">Consult Dr. Zain Tayyab Abbas for surgical oncology, general surgery and advanced laparoscopic surgery assessment in Lahore, Pakistan.</p><p className="hero-credentials">MBBS · FCPS (General Surgery) · Fellowship in Surgical Oncology · Fellowship in Advanced Laparoscopic Surgery</p>
      <div className="hero-actions"><a className="button" href={wa}>Book Appointment</a></div>
    </div></div>
    <button type="button" className="reference-hero-arrow reference-hero-prev" onClick={prev} aria-label="Previous banner image">‹</button>
    <button type="button" className="reference-hero-arrow reference-hero-next" onClick={next} aria-label="Next banner image">›</button>
    <div className="reference-hero-dots" aria-label="Choose banner image">{slides.map((slide,index)=><button key={slide.src} type="button" onClick={()=>setActive(index)} className={index===active?"is-active":""} aria-label={`Show banner image ${index+1}`} aria-pressed={index===active}/>)}</div>
  </section>;
}
