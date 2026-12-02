import Image from "next/image";
import Link from "next/link";
import {Shell,CTA,wa} from "./components";
import ExperienceCounter from "./components/ExperienceCounter";
import HeroBanner from "./components/HeroBanner";
import ServicesCarousel from "./components/ServicesCarousel";

export const metadata={
  title:"Surgical Oncologist in Lahore",
  description:"Meet Dr. Zain Tayyab Abbas, Surgical Oncologist in Lahore. View his qualifications, consultation areas and clinic locations.",
  keywords:["Dr Zain Tayyab Abbas","Surgical Oncologist in Lahore","Cancer Surgeon Lahore","Breast Cancer Consultation Lahore","Thyroid and Parathyroid Consultation Lahore","Surgical Oncologist Johar Town"],
  alternates:{canonical:"https://drzaintayyab.com/"},
  openGraph:{title:"Surgical Oncologist in Lahore | Dr. Zain Tayyab Abbas",description:"Consult Dr. Zain Tayyab Abbas for surgical oncology, general surgery and advanced laparoscopic surgery consultations in Lahore, Pakistan.",url:"/",type:"website",images:[{url:"/images/IMG-20261126-WA0024.jpg",alt:"Dr. Zain Tayyab Abbas in green surgical scrubs"}]},
  twitter:{card:"summary_large_image",title:"Surgical Oncologist in Lahore | Dr. Zain Tayyab Abbas",description:"Surgical oncology, general surgery and advanced laparoscopic surgery consultations in Lahore, Pakistan.",images:["/images/IMG-20261126-WA0024.jpg"]}
};

const specialties=[
  ["01","Surgical Oncology","Cancer-related surgical assessment and treatment planning.","/specialties/surgical-oncology","✳"],
  ["02","Breast Cancer Consultation","Consultation for breast lumps, review of biopsy and imaging reports, and discussion of appropriate next steps.","/specialties/breast-cancer-consultation","♡"],
  ["03","Colorectal Cancer Consultation","Consultation to review colorectal and gastrointestinal symptoms, investigation findings and available treatment pathways.","/specialties/colorectal-cancer-consultation","◎"],
  ["04","Endocrine Surgery","Consultation for selected thyroid and parathyroid conditions, based on individual assessment.","/specialties/endocrine-surgery","◇"],
  ["05","General Surgery","Assessment for abdominal, hernia, gallbladder and appendix concerns.","/specialties/general-surgery","＋"],
  ["06","Laparoscopic Surgery Information","Assessment and consultation about minimally invasive surgical approaches for selected conditions.","/specialties/laparoscopic-surgery","⌕"]
];
const focus=[
  ["Breast conditions","Breast lump assessment, diagnostic reports and discussion of treatment options.","/specialties/breast-cancer-consultation"],
  ["Colorectal conditions","Consultation for patients with colorectal symptoms, diagnoses or referral questions.","/specialties/colorectal-cancer-consultation"],
  ["Thyroid & parathyroid conditions","Endocrine surgery consultation for selected thyroid and parathyroid conditions, guided by clinical assessment.","/specialties/endocrine-surgery"],
  ["General surgical concerns","Hernia, gallbladder, appendix and other common general surgery topics.","/specialties/general-surgery"]
];
const faqs=[
  ["What should I bring to my first appointment?","Bring previous prescriptions, imaging, biopsy and laboratory reports, current medication details and referral documents if available."],
  ["Do I need an appointment before visiting?","Yes. Please contact the clinic number to confirm the latest schedule and appointment availability before travelling."],
  ["Are all cancer treatments performed by the surgeon?","Cancer care is often multidisciplinary. The appropriate plan may involve medical oncology, radiation oncology, pathology, radiology and other specialists."],
  ["Can I get a second opinion?","You may request a consultation to discuss your diagnosis, reports and available treatment options. Bring copies of relevant records."]
];

function SectionHead({kicker,title,desc}:{kicker:string,title:string,desc?:string}) {
  return <div className="premium-section-head"><div className="eyebrow">{kicker}</div><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>;
}

export default function Home(){
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer }
    }))
  };
 return <Shell><main>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(homeFaqSchema)}}/>
  {/* 01 */}
  <HeroBanner/>
  {/* 02 */}
  <section className="credential-strip"><div className="container strip-grid"><div><span>QUALIFICATION</span><strong>MBBS · FCPS General Surgery</strong></div><div><span>CONSULTATION AREAS</span><strong>Surgical Oncology · General Surgery · Advanced Laparoscopic Surgery</strong></div><div><span>LOCATION</span><strong>Lahore, Pakistan</strong></div></div></section>
  {/* 04 */}
  <section className="doctor-intro-showcase"><div className="container">
    <div className="doctor-intro-heading"><span>MEET YOUR SURGEON</span><p>MBBS · FCPS (General Surgery) · Fellowship in Surgical Oncology · Fellowship in Advanced Laparoscopic Surgery</p><h2>Dr. Zain Tayyab Abbas <em>Surgical Oncologist &amp; Advanced Laparoscopic Surgeon</em></h2></div>
    <div className="doctor-intro-grid">
      <div className="doctor-experience-column"><ExperienceCounter/><h3>Clinical &amp; Surgical Experience</h3><p>His professional journey includes postgraduate surgical training and clinical appointments at Jinnah Hospital, Sir Ganga Ram Hospital, Indus Hospital and the University of Lahore Teaching Hospital, followed by fellowship training in Surgical Oncology at Shaukat Khanum Memorial Cancer Hospital &amp; Research Centre.</p><Link className="under-link" href="/about">Explore full professional profile ↗</Link><br/><Link className="under-link" href="/surgical-oncologist-in-lahore">Surgical Oncologist in Lahore — consultation details ↗</Link></div>
      <div className="doctor-portrait"><Image src="/images/dr-zain-tayyab-abbas-main.webp" alt="Dr. Zain Tayyab Abbas" fill sizes="(max-width: 800px) 90vw, 28vw" style={{objectFit:"cover",objectPosition:"center 20%"}}/></div>
      <div className="doctor-about-column"><h3>ABOUT DR. ZAIN TAYYAB ABBAS</h3><p>Dr. Zain Tayyab Abbas is a Lahore-based surgeon with qualifications in General Surgery and fellowship training in Surgical Oncology. He completed his MBBS at University College of Medicine and Dentistry, Lahore, and obtained FCPS in General Surgery from the College of Physicians and Surgeons Pakistan in 2019. He subsequently completed a Fellowship in Surgical Oncology at Shaukat Khanum Memorial Cancer Hospital &amp; Research Centre, Lahore, from 2023 to 2025.</p><p>His clinical experience includes the assessment and surgical management of general surgical conditions and oncological cases, including breast, gastrointestinal and hepatobiliary malignancies. His operative practice and training include procedures such as laparotomy, hernia repair, appendectomy, cholecystectomy, mastectomy, lymph node dissection and other oncological resections. He is also involved in clinical teaching, research and audit work, and multidisciplinary cancer-care pathways.</p><p>He currently serves as Senior Registrar, Surgical Unit 1, Jinnah Hospital, Lahore. His consultation interests include Surgical Oncology and Endocrine Surgery, with an emphasis on careful assessment, evidence-informed decisions and clear discussion of treatment options.</p><div className="doctor-focus-mark"><span>✚</span><b>SURGICAL ONCOLOGY</b><small>GENERAL SURGERY · ENDOCRINE SURGERY · LAHORE</small></div></div>
    </div>
  </div></section>
  {/* Professional credentials and clinical background */}
  {/* Specialist services carousel */}
  <ServicesCarousel/>
  {/* 05 */}
  <section className="section premium-approach"><div className="container"><SectionHead kicker="The consultation experience" title="A considered approach to every patient" desc="A clear consultation helps patients understand the next step without unrealistic promises or unnecessary confusion."/><div className="approach-grid"><article><span>01</span><h3>Listen & understand</h3><p>Discuss symptoms, medical history, concerns and the reason for referral.</p></article><article><span>02</span><h3>Review the evidence</h3><p>Consider available examination findings, imaging, pathology and laboratory reports.</p></article><article><span>03</span><h3>Explain options</h3><p>Discuss appropriate next steps, possible approaches and when another specialist is needed.</p></article><article><span>04</span><h3>Plan follow-up</h3><p>Clarify the recommended follow-up and what information the patient should keep.</p></article></div></div></section>
  {/* Patient feedback from independent appointment platforms */}
  <section className="section patient-reviews-section">
    <div className="container">
      <div className="section-heading"><div><div className="eyebrow">Patient feedback</div><h2>Experiences shared by patients</h2><p className="reviews-intro">Public feedback from independent appointment platforms. Ratings and review counts can change over time.</p></div></div>
      <div className="patient-review-grid">
        <article className="patient-review-card">
          <div className="review-platform">oladoc · Verified patient feedback</div>
          <div className="review-rating"><strong>4.6/5</strong><span>48 reviews</span></div>
          <div className="review-stars" aria-label="4.6 out of 5 stars">★★★★★</div>
          <blockquote>“He nice, caring and explaining each and every question.”</blockquote>
          <p className="review-attribution">Anonymous verified patient · Published on oladoc</p>
          <a href="https://oladoc.com/pakistan/lahore/dr/laparoscopic-surgeon/zain-tayyab-abbas/939412" target="_blank" rel="noopener noreferrer">Read patient reviews on oladoc ↗</a>
        </article>
        <article className="patient-review-card">
          <div className="review-platform">Google · Google Business Profile</div>
          <div className="review-rating"><strong>Google Reviews</strong><span>Iqraa Medical Complex · Johar Town</span></div>
          <p className="review-current-note">View the current Google rating and patient feedback directly on the Google Business Profile.</p>
          <blockquote>Read feedback shared by patients on the Google Business Profile for Dr. Zain Tayyab Abbas.</blockquote>
          <p className="review-attribution">Google Business Profile · Iqraa Medical Complex, Lahore</p>
          <a href="https://maps.app.goo.gl/xFE5oPY5ThHMyjmz9" target="_blank" rel="noopener noreferrer">Read patient reviews on Google ↗</a>
        </article>
        <article className="patient-review-card">
          <div className="review-platform">Marham · Patient reviews</div>
          <div className="review-rating"><strong>5.0/5</strong><span>13 reviews</span></div>
          <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote>Patients have described their visits as a “Great Experience” and positively rated the clinic experience.</blockquote>
          <p className="review-attribution">Summary of patient feedback published on Marham</p>
          <a href="https://www.marham.pk/doctors/lahore/general-surgeon/asst-prof-dr-zain-tayyab-abbas/reviews" target="_blank" rel="noopener noreferrer">Read patient reviews on Marham ↗</a>
        </article>
      </div>
    </div>
  </section>
  {/* 12 */}
  <section className="section clinic-section"><div className="container"><div className="section-heading"><div><div className="eyebrow">Visit the clinics</div><h2>Consultations in Lahore</h2></div><Link className="under-link" href="/clinics">Full clinic details ↗</Link></div><div className="clinic-grid"><article className="clinic-card premium-clinic location-photo"><img className="clinic-location-photo" src="/images/about-building.JPG" alt="Iqraa Medical Complex building in Johar Town, Lahore" loading="lazy"/><span className="clinic-index">01 · JOHAR TOWN</span><h3>Iqraa Medical Complex</h3><p>New Building, Extension, Block A, Phase 1, Johar Town, Lahore, Pakistan.</p><strong>Monday – Saturday · 5:00 PM – 8:00 PM</strong></article><article className="clinic-card premium-clinic location-photo"><img className="clinic-location-photo" src="/images/unnamed%20(3).webp" alt="Tayyab Medical and Dental Complex in Valencia Town, Lahore" loading="lazy"/><span className="clinic-index">02 · VALENCIA TOWN</span><h3>Tayyab Medical & Dental Complex</h3><p>Plot 153, Valencia Main Blvd, Block A 2, Valencia Town, Lahore, Pakistan.</p><strong>Monday – Saturday · 9:00 PM – 10:00 PM</strong></article></div></div></section>
  {/* 13 */}
  <section className="section section-white"><div className="container visit-grid"><div><SectionHead kicker="Plan your visit" title="Before you come to the clinic" desc="A little preparation can make your consultation more useful."/><a className="button" href={wa}>Confirm appointment ↗</a></div><div className="visit-checks"><p><b>✓</b> Previous prescriptions and medical history</p><p><b>✓</b> Imaging, biopsy and laboratory reports</p><p><b>✓</b> Current medicines and allergies list</p><p><b>✓</b> Written questions or concerns you want to discuss</p></div></div></section>
  {/* 14 */}
  <section className="premium-final-cta"><div className="container final-cta-inner"><div><div className="eyebrow eyebrow-light">Appointments · Lahore</div><h2>Have a question about arranging a consultation?</h2><p>Contact the clinic to confirm availability, timings and the most suitable location.</p></div><a className="button button-white" href={wa}>WhatsApp +92 370 5978093 ↗</a></div></section>
  <section className="section faq-section"><div className="container"><SectionHead kicker="Frequently asked questions" title="Helpful answers before booking"/><div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span>＋</span></summary><p>{a}</p></details>)}</div></div></section>
  <section className="home-blogs"><div className="container"><div className="home-blogs-heading"><h2>Blogs</h2><p>Expert insights and helpful articles for better understanding.</p></div><div className="home-blog-grid">
    <article className="home-blog-card"><Link href="/blog/cancer-second-opinion-lahore" className="home-blog-image"><img src="/images/Lahore%20Cancer%20Second%20Opinion%20Guide.webp" alt="How to Get a Cancer Second Opinion in Lahore, Step by Step" loading="lazy"/></Link><div className="home-blog-content"><h3><Link href="/blog/cancer-second-opinion-lahore">How to Get a Cancer Second Opinion in Lahore, Step by Step</Link></h3><span>Patient guide · Cancer Care</span><Link className="home-blog-read" href="/blog/cancer-second-opinion-lahore">Read article ↗</Link></div></article>
    
    <article className="home-blog-card"><Link href="/blog/surgical-oncology-consultation" className="home-blog-image"><img src="/images/file_00000000302c8211976d7af899c2483d.png" alt="Dr. Zain Tayyab Abbas surgical oncology consultation patient guide cover"/></Link><div className="home-blog-content"><h3><Link href="/blog/surgical-oncology-consultation">Understanding a Surgical Oncology Consultation</Link></h3><span>Patient guide · Surgical Oncology</span><Link className="home-blog-read" href="/blog/surgical-oncology-consultation">Read article ↗</Link></div></article>
    <article className="home-blog-card"><Link href="/blog/thyroid-nodules-assessment" className="home-blog-image"><img src="/images/file_00000000870882118ed74aa9e2fde791.png" alt="A patient-friendly guide to thyroid nodules and investigations" loading="lazy"/></Link><div className="home-blog-content"><h3><Link href="/blog/thyroid-nodules-assessment">Thyroid Nodule Tests & Diagnosis: A Patient Guide</Link></h3><span>Patient guide · Endocrine Surgery</span><Link className="home-blog-read" href="/blog/thyroid-nodules-assessment">Read article ↗</Link></div></article>
  </div><div className="home-blogs-action"><Link href="/blog">View all Blogs</Link></div></div></section>

  {/* 16 */}
  <section className="section clinical-gallery"><div className="container"><div className="clinical-gallery-heading"><div><div className="eyebrow">Clinical & professional gallery</div><h2>Inside the practice of surgical care</h2><p>Illustrative views of operating theatres, surgical teams and the environment of modern operative care.</p></div><Link className="button gallery-button" href="/gallery">View Gallery ↗</Link></div><div className="clinical-gallery-grid"><figure><img src="https://srm-hospitals.s3.ap-south-1.amazonaws.com/Speciality-images/General-Surgery.webp" alt="Surgeons performing an operation beneath operating theatre lights" loading="lazy"/><figcaption>Surgical team at work</figcaption></figure><figure><img src="https://media.fluke.com/eeb5ef91-63a7-4e96-aa34-b108002cb02d_original__size.jpg" alt="Surgeons working around a patient in a modern operating theatre" loading="lazy"/><figcaption>Operating theatre environment</figcaption></figure><figure><img src="https://www.hopkinsmedicine.org/-/media/images/articles/2018/07/geriatric-surgery-640x640.jpeg" alt="Operating room team working together during surgery" loading="lazy"/><figcaption>Coordinated surgical care</figcaption></figure><figure><img src="https://static.wixstatic.com/media/04b70ad4e4af4a9290c1769bf2b63030.jpg/v1/fit/w_2500%2Ch_1330%2Cal_c/04b70ad4e4af4a9290c1769bf2b63030.jpg" alt="Surgical team preparing and performing an operation" loading="lazy"/><figcaption>Teamwork in the operating room</figcaption></figure><figure><img src="https://www.kghvisakhapatnam.org/admin/upload/Surgical%20Oncology.webp" alt="Surgical team performing an operation in a hospital theatre" loading="lazy"/><figcaption>Surgical oncology theatre</figcaption></figure><figure><img src="https://www.clinicbarcelona.org/uploads/media/default/0021/72/3130ca282b7cb8b37fa7dec95a9fa207953da8bd.jpg" alt="Surgeons and assistants working together during an operation" loading="lazy"/><figcaption>Modern operative care</figcaption></figure></div></div></section>
 </main></Shell>
}
