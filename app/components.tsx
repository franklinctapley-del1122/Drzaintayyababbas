"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
export const wa="https://wa.me/923334707345";
const links=[["Home","/"],["About","/about"],["Specialties","/specialties"],["Online Consultation","/online-consultation"],["Blog","/blog"],["Research","/research"],["Clinics","/clinics"],["Contact","/contact"],["Book Appointment","/appointment-booking"]];
const specialtyLinks=[["Surgical Oncology","/specialties/surgical-oncology"],["Breast Cancer Consultation","/specialties/breast-cancer-consultation"],["Colorectal Cancer Consultation","/specialties/colorectal-cancer-consultation"],["Endocrine Surgery","/specialties/endocrine-surgery"],["General Surgery","/specialties/general-surgery"],["Advanced Laparoscopy","/specialties/laparoscopic-surgery"],["Gastric Cancer Information","/specialties/gastric-cancer-information"],["Thyroid Cancer Information","/specialties/thyroid-cancer-information"],["Ovarian Cancer Information","/specialties/ovarian-cancer-information"],["Uterine Cancer Information","/specialties/uterine-cancer-information"],["Testicular Cancer Information","/specialties/testicular-cancer-information"],["Esophageal Cancer Information","/specialties/esophageal-cancer-information"],["Sarcoma Information","/specialties/sarcoma-information"],["Gallbladder Surgery Information","/specialties/gallbladder-surgery-information"],["Hernia Information","/specialties/hernia-information"]];
export function Header(){
 const [menuOpen,setMenuOpen]=useState(false);
 const [specialtiesOpen,setSpecialtiesOpen]=useState(false);
 return <>
 <div className="doctor-topbar"><div className="container doctor-topbar-inner"><a href="tel:+923334707345">+92 333 4707345</a><span className="doctor-topbar-separator">/</span><a href="https://wa.me/923334707345">WhatsApp Appointments</a></div></div>
 <header className="site-header doctor-reference-header">
  <div className="doctor-identity-row"><div className="container doctor-identity-inner">
   <Link className="doctor-identity-brand" href="/"><span className="doctor-identity-monogram">ZA</span><span className="doctor-identity-copy"><strong>Dr. Zain Tayyab Abbas</strong><small>MBBS · FCPS (General Surgery)</small><em>Fellowship in Surgical Oncology</em><em>Fellowship in Advanced Laparoscopic Surgery</em></span></Link>
   <div className="doctor-header-contact"><div className="doctor-header-contact-icon">☏</div><div><small>Call Today</small><a href="tel:+923334707345">+92 333 4707345</a></div></div>
   <div className="doctor-header-hours"><div className="doctor-header-contact-icon">◷</div><div><small>Clinic Hours</small><strong>5:00 PM – 8:00 PM</strong><span>Johar Town · 9:00 PM – 10:00 PM Valencia</span></div></div>
  </div></div>
  <div className="doctor-nav-row"><div className="container nav">
   <button className="mobile-menu-toggle" type="button" aria-label={menuOpen?"Close navigation":"Open navigation"} aria-expanded={menuOpen} aria-controls="primary-site-navigation" onClick={()=>setMenuOpen(v=>!v)}><span></span><span></span><span></span></button>
   <nav id="primary-site-navigation" className={menuOpen?"is-open":""} aria-label="Main navigation">{links.map(([n,u])=>n==="Specialties"?<div className="nav-dropdown" key={u}><div className="nav-dropdown-row"><Link className="nav-dropdown-trigger" href={u} onClick={()=>setMenuOpen(false)}>Cancer Care</Link><button type="button" className="mobile-submenu-toggle" aria-label="Toggle cancer care submenu" aria-expanded={specialtiesOpen} aria-controls="mobile-specialties-submenu" onClick={()=>setSpecialtiesOpen(v=>!v)}>⌄</button></div><div id="mobile-specialties-submenu" className={specialtiesOpen?"nav-dropdown-menu is-open":"nav-dropdown-menu"}><Link href={u} className="nav-dropdown-all" onClick={()=>setMenuOpen(false)}>All Services</Link>{specialtyLinks.map(([label,path])=><Link key={path} href={path} onClick={()=>setMenuOpen(false)}>{label}</Link>)}</div></div>:<Link key={u} href={u} onClick={()=>setMenuOpen(false)}>{n==="Clinics"?"Clinic Locations":n==="Blog"?"Blog":n}</Link>)}</nav>
   <Link className="button button-small nav-booking" href="/appointment-booking">Book Appointment</Link>
  </div></div>
 </header>
 </>;
}
export function Footer(){return <footer className="footer"><div className="container footer-grid"><div><Link className="brand brand-footer" href="/"><span className="brand-mark">ZA</span><span>Dr. Zain Tayyab Abbas<small>SURGICAL ONCOLOGY · ENDOCRINE · ADVANCED LAPAROSCOPIC SURGERY</small></span></Link><p>Professional surgical consultations in Lahore, Pakistan.</p></div><div><h2>Explore</h2>{links.slice(1).map(([n,u])=><Link key={u} href={u}>{n}</Link>)}</div><div><h2>Specialist Services</h2>{specialtyLinks.slice(0,6).map(([n,u])=><Link key={u} href={u}>{n}</Link>)}<Link className="footer-all-services" href="/specialties">View all specialist services ↗</Link></div><div><h2>Appointments</h2><a href={wa}>+92 333 4707345</a><p>Iqraa Medical Complex · Johar Town<br/>Tayyab Medical & Dental Complex · Valencia Town</p><h2 className="footer-social-heading">Follow Us</h2><a href="https://maps.app.goo.gl/Sfe3m8t7dCoAuKy47" target="_blank" rel="noopener noreferrer">Google Business Profile ↗</a><a className="footer-facebook-link" href="https://www.facebook.com/share/1FwEknAc2g/" target="_blank" rel="noopener noreferrer" aria-label="Visit Dr. Zain Tayyab Abbas Facebook page">f&nbsp; Facebook Page ↗</a></div></div><div className="container copyright"><span>© {new Date().getFullYear()} Dr. Zain Tayyab Abbas</span><span>Website information is general and does not replace medical advice or consultation.</span></div></footer>}
export function Shell({children}:{children:React.ReactNode}){return <><Header/>{children}<Footer/></>}
export function PageHero({eyebrow,title,lead}:{eyebrow:string,title:string,lead:string}){
 const pathname=usePathname();
 const specialtyNames=Object.fromEntries(specialtyLinks.map(([name,path])=>[path,name]));
 const fixedNames:Record<string,string>={"/about":"About","/specialties":"Specialties","/blog":"Blog","/research":"Research","/clinics":"Clinic Locations","/contact":"Contact"};
 const parts=pathname.split("/").filter(Boolean);
 const parentPath=parts.length>1?"/"+parts[0]:null;
 const parentName=parentPath?(fixedNames[parentPath]|| (parentPath==="/specialties"?"Specialties":parentPath==="/blog"?"Blog":parts[0].replace(/-/g," ").replace(/\b\w/g,x=>x.toUpperCase()))):null;
 const currentName=specialtyNames[pathname]||fixedNames[pathname]||title;
 const crumbs=[{name:"Home",url:"/"},...(parentPath?[{name:parentName||"Section",url:parentPath}]:[]),{name:currentName,url:pathname}];
 const schema={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":crumbs.map((item,index)=>({"@type":"ListItem","position":index+1,"name":item.name,"item":"https://drzaintayyab.com"+item.url}))};
 return <section className="page-hero"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><nav className="site-breadcrumb" aria-label="Breadcrumb">{crumbs.map((item,index)=><span key={item.url}>{index>0&&<span className="breadcrumb-separator" aria-hidden="true">/</span>}{index===crumbs.length-1?<span aria-current="page">{item.name}</span>:<Link href={item.url}>{item.name}</Link>}</span>)}</nav><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{lead}</p></div></section>
}
export function CTA(){return <section className="cta-band"><div className="container cta-inner"><div><div className="eyebrow">Appointments in Lahore</div><h2>Discuss your consultation with the clinic.</h2><p>Contact the appointment number to confirm availability and timings.</p></div><a className="button button-white" href={wa}>WhatsApp +92 333 4707345 ↗</a></div></section>}