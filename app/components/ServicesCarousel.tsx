import Link from "next/link";

const services=[
  {number:"01",title:"Surgical Oncology",description:"Surgical oncology consultation in Lahore for patients seeking assessment of a cancer diagnosis, review of biopsy and imaging reports, and discussion of appropriate surgical options and next steps.",href:"/specialties/surgical-oncology",image:"https://www.uhhospitals.org/-/media/images/for-clinicians/specialties/cancer/banner-surg-onc-med-pro.jpg",alt:"Surgical oncology team preparing and performing cancer surgery in an operating room"},
  {number:"02",title:"Breast Cancer Consultation",description:"Consultation for breast lumps and breast cancer concerns, including clinical assessment, review of diagnostic reports and discussion of suitable treatment options.",href:"/specialties/breast-cancer-consultation",image:"https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=88",alt:"Healthcare professionals in a clinical setting"},
  {number:"03",title:"Colorectal Cancer Consultation",description:"Assessment and consultation information for colorectal and gastrointestinal cancer concerns, with review of available investigations and discussion of treatment planning.",href:"/specialties/colorectal-cancer-consultation",image:"https://medicalsh.com/cdn/shop/articles/rectal-cancer-surgery-colorectal-surgery.png?v=1776061224&width=1920",alt:"Colorectal surgical team performing rectal cancer surgery in an operating room"},
  {number:"04",title:"Endocrine Surgery",description:"Consultation for selected thyroid and parathyroid conditions, including discussion of symptoms, investigation results and whether a surgical opinion may be appropriate.",href:"/specialties/endocrine-surgery",image:"https://assets.clevelandclinic.org/transform/e5982f51-d198-477d-aa18-4c6dac5c2709/thyroid_650x450_jpg",alt:"Medical illustration of the thyroid and parathyroid glands in the neck"},
  {number:"05",title:"General Surgery",description:"General surgery consultation for concerns such as hernia, gallbladder disease, appendicitis and other abdominal conditions, with assessment and explanation of possible next steps.",href:"/specialties/general-surgery",image:"https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1400&q=88",alt:"Hospital operating theatre environment"}
];

export default function ServicesCarousel(){
  return <section className="cancer-services-section service-stack-section" aria-labelledby="specialist-services-heading">
    <div className="container service-stack-container">
      <header className="cancer-services-heading">
        <span>CONSULTATION AREAS IN LAHORE</span>
        <h2 id="specialist-services-heading">Surgical &amp; Specialist Consultation Services</h2>
        <p>Explore consultation information from Dr. Zain Tayyab Abbas, Surgical Oncologist and Advanced Laparoscopic Surgeon in Lahore. Each service page explains the relevant conditions, assessment and possible next steps.</p>
      </header>
      <div className="service-stack-list">
        {services.map((service,index)=><div className={`service-stack-item ${index===0?"is-first":""}`} key={service.number} style={{zIndex:index+1}}>
          <article className="service-stack-card" aria-labelledby={`service-title-${service.number}`}>
            <div className="service-stack-copy">
              <span className="service-stack-kicker">SPECIALIST CONSULTATION · {service.number}</span>
              <h3 id={`service-title-${service.number}`}>{service.title}</h3>
              <p>{service.description}</p>
              <Link href={service.href} aria-label={`Read about ${service.title} consultation in Lahore`}>Explore {service.title} <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="service-stack-image">
              <img src={service.image} alt={service.alt} width={1200} height={900} loading={index===0?"eager":"lazy"} fetchPriority={index===0?"high":"auto"} decoding="async"/>
              <span aria-hidden="true">{service.number}</span>
            </div>
          </article>
        </div>)}
      </div>
      <p className="service-stack-more">For the complete list of consultation areas and patient information, visit the <Link href="/specialties">specialist services page</Link>.</p>
      <div className="cancer-services-action"><Link href="/specialties">View All Specialist Services <span aria-hidden="true">↗</span></Link></div>
    </div>
  </section>;
}
