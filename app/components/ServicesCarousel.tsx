"use client";

import Link from "next/link";

const services=[
  {number:"01",title:"Surgical Oncology",description:"Assessment and surgical consultation information for cancer-related concerns, with clear discussion of reports and possible next steps.",href:"/specialties/surgical-oncology",image:"https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1400&q=88",alt:"Surgical oncology consultation"},
  {number:"02",title:"Breast Cancer Consultation",description:"Breast lump assessment, review of diagnostic reports and discussion of appropriate treatment options.",href:"/specialties/breast-cancer-consultation",image:"https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=88",alt:"Breast health consultation"},
  {number:"03",title:"Colorectal Cancer Consultation",description:"Consultation information for colorectal and gastrointestinal cancer concerns, investigations and treatment planning.",href:"/specialties/colorectal-cancer-consultation",image:"https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1400&q=88",alt:"Gastrointestinal medical consultation"},
  {number:"04",title:"Endocrine Surgery",description:"Assessment information for selected thyroid and parathyroid conditions, based on individual clinical review.",href:"/specialties/endocrine-surgery",image:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=88",alt:"Endocrine surgery consultation"},
  {number:"05",title:"General Surgery",description:"Surgical assessment information for hernia, gallbladder, appendix and other abdominal concerns.",href:"/specialties/general-surgery",image:"https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1400&q=88",alt:"General surgery hospital environment"}
];

export default function ServicesCarousel(){
  return <section className="cancer-services-section service-stack-section" aria-label="Specialist services">
    <div className="container service-stack-container">
      <div className="cancer-services-heading">
        <span>CONSULTATION AREAS</span>
        <h2>Specialist Services</h2>
        <p>Explore surgical oncology and general surgical consultation information.</p>
      </div>
      <div className="service-stack-list">
        {services.map((service,index)=><div className={`service-stack-item ${index===0?"is-first":""}`} key={service.number} style={{zIndex:index+1}}>
          <article className="service-stack-card">
            <div className="service-stack-copy">
              <span className="service-stack-kicker">SPECIALIST CONSULTATION · {service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link href={service.href}>Explore service <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="service-stack-image">
              <img src={service.image} alt={service.alt} loading={index===0?"eager":"lazy"}/>
              <span>{service.number}</span>
            </div>
          </article>
        </div>)}
      </div>
      <div className="cancer-services-action"><Link href="/specialties">View All Services <span aria-hidden="true">↗</span></Link></div>
    </div>
  </section>;
}
