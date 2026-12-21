import Link from "next/link";
import {Shell,CTA,PageHero,wa} from "../components";

export const metadata = {
  title: "Surgical Oncologist in Lahore",
  description: "Surgical oncology consultations with Dr. Zain Tayyab Abbas in Lahore. View his qualifications, consultation areas and clinic locations.",
  keywords: ["Surgical Oncologist in Lahore","Cancer Surgeon in Lahore","Surgical Oncology Lahore","Dr Zain Tayyab Abbas","Cancer Surgery Consultation Lahore"],
  alternates: { canonical: "https://drzaintayyab.com/surgical-oncologist-in-lahore" },
  openGraph: {
    title: "Surgical Oncologist in Lahore | Dr. Zain Tayyab Abbas",
    description: "Professional background, surgical oncology consultation information and clinic details in Lahore, Pakistan.",
    url: "https://drzaintayyab.com/surgical-oncologist-in-lahore",
    type: "website"
  }
};

const consultationAreas = [
  {
    title: "Breast conditions",
    text: "Consultation for breast lumps, review of imaging or biopsy reports, and discussion of appropriate next steps.",
    href: "/specialties/breast-cancer-consultation",
    link: "Breast consultation information"
  },
  {
    title: "Gastrointestinal and colorectal conditions",
    text: "Discussion of relevant symptoms, investigation findings, diagnoses and possible surgical care pathways.",
    href: "/specialties/colorectal-cancer-consultation",
    link: "Colorectal consultation information"
  },
  {
    title: "Hepatobiliary conditions",
    text: "Review of available reports and discussion of surgical options for selected liver, gallbladder and biliary conditions.",
    href: "/specialties/gallbladder-surgery-information",
    link: "Gallbladder surgery information"
  },
  {
    title: "Thyroid and endocrine conditions",
    text: "Assessment and consultation for selected thyroid and parathyroid conditions, guided by individual findings.",
    href: "/specialties/endocrine-surgery",
    link: "Endocrine surgery information"
  }
];

const faqs = [
  ["How can I arrange a surgical oncology consultation in Lahore?", "Contact the clinic through WhatsApp or telephone at +92 333 4707345 to confirm the current schedule, appointment availability and suitable clinic location."],
  ["What reports should I bring to my appointment?", "Bring available imaging, biopsy or histopathology reports, laboratory results, previous prescriptions, referral letters and a list of current medicines. If possible, bring the actual reports as well as summaries."],
  ["Can I book a consultation for a second opinion?", "You may contact the clinic to request a consultation to discuss an existing diagnosis, reports and questions about possible treatment options. The appropriate advice depends on the clinical assessment and records available."],
  ["Does every cancer patient need surgery?", "No. Cancer treatment is individualised and may involve surgery, medicines, radiotherapy or a combination. Decisions are made according to the diagnosis, stage, overall health and multidisciplinary recommendations."],
  ["Where are consultations available?", "Consultations are listed at Iqraa Medical Complex, New Building, Extension, Block A, Phase 1, Johar Town, and Tayyab Medical & Dental Complex, Valencia Town, Lahore. Contact the clinic before travelling to confirm timings."]
];

export default function SurgicalOncologistLahorePage() {
  return (
    <Shell>
      <main className="surgical-landing">
        <PageHero
          eyebrow="Surgical Oncology · Lahore, Pakistan"
          title="Surgical Oncologist in Lahore"
          lead="Consultation information, professional background and clinic details for patients seeking a surgical oncology assessment with Dr. Zain Tayyab Abbas."
        />

        <section className="section section-white surgical-profile-section">
          <div className="container">
            <div className="premium-section-head">
              <div className="eyebrow">Meet the surgeon</div>
              <h2>Dr. Zain Tayyab Abbas</h2>
              <p>MBBS · FCPS (General Surgery) · Fellowship in Surgical Oncology · Fellowship in Advanced Laparoscopic Surgery</p>
            </div>
            <div className="doctor-about-column surgical-profile-card">
              <p>Dr. Zain Tayyab Abbas is a Lahore-based surgeon with postgraduate training in General Surgery and fellowship training in Surgical Oncology at Shaukat Khanum Memorial Cancer Hospital &amp; Research Centre, Lahore. He completed his MBBS at University College of Medicine and Dentistry, Lahore, and FCPS in General Surgery through the College of Physicians and Surgeons Pakistan.</p>
              <p>He currently serves as Senior Registrar, Surgical Unit 1, Jinnah Hospital, Lahore. His clinical experience includes the assessment and surgical management of general surgical conditions and oncological cases, including breast, gastrointestinal and hepatobiliary malignancies.</p>
              <p>A consultation provides an opportunity to review the patient's history and available investigations, discuss relevant options and identify whether further assessment or input from another specialist is appropriate.</p>
              <Link className="under-link" href="/about">View professional profile ↗</Link>
            </div>
          </div>
        </section>

        <section className="section surgical-focus-section">
          <div className="container">
            <div className="premium-section-head">
              <div className="eyebrow">Consultation focus</div>
              <h2>Surgical oncology consultation areas</h2>
              <p>The areas below describe topics that may be discussed during an appointment. The suitability of any investigation or treatment depends on an individual clinical assessment.</p>
            </div>
            <div className="approach-grid surgical-focus-grid">
              {consultationAreas.map((item, index) => (
                <article key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <Link className="under-link" href={item.href}>{item.link} ↗</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-white surgical-cancer-services-section">
          <div className="container">
            <div className="premium-section-head">
              <div className="eyebrow">Cancer-specific consultation areas</div>
              <h2>Cancer surgery consultation services in Lahore</h2>
              <p>Patients can contact the clinic for an assessment of the cancer types listed below. Dr. Zain Tayyab Abbas can review available reports, explain relevant surgical options and discuss whether surgery, additional specialist input or a multidisciplinary treatment plan is appropriate. The recommended care depends on the diagnosis, stage and individual clinical assessment.</p>
            </div>
            <div className="approach-grid surgical-cancer-services-grid">
              <article><span>01</span><h3>Breast Cancer Surgery</h3><p>Consultation for breast cancer diagnosis, imaging and biopsy review, and discussion of appropriate breast cancer treatment and surgical options.</p><Link className="under-link" href="/specialties/breast-cancer-consultation">Breast cancer consultation ↗</Link></article>
              <article><span>02</span><h3>Rectal Cancer Surgery</h3><p>Assessment of rectal cancer with review of colonoscopy, MRI, CT and biopsy reports, followed by discussion of suitable treatment options.</p><Link className="under-link" href="/specialties/colorectal-cancer-consultation">Colorectal cancer consultation ↗</Link></article>
              <article><span>03</span><h3>Anal Canal Cancer Surgery</h3><p>Consultation for anal canal cancer, including review of biopsy and staging investigations and discussion of the appropriate care pathway.</p><Link className="under-link" href="/specialties/colorectal-cancer-consultation">Colorectal cancer consultation ↗</Link></article>
              <article><span>04</span><h3>Sigmoid Colon Cancer Surgery</h3><p>Evaluation of sigmoid colon cancer with review of colonoscopy, imaging and histopathology, and discussion of possible surgical management.</p><Link className="under-link" href="/specialties/colorectal-cancer-consultation">Colorectal cancer consultation ↗</Link></article>
              <article><span>05</span><h3>Descending Colon Cancer Surgery</h3><p>Consultation for cancer affecting the descending colon, with review of diagnostic reports and discussion of suitable treatment options.</p><Link className="under-link" href="/specialties/colorectal-cancer-consultation">Colorectal cancer consultation ↗</Link></article>
              <article><span>06</span><h3>Transverse Colon Cancer Surgery</h3><p>Assessment of transverse colon cancer, including review of colonoscopy, CT scans and biopsy reports to guide treatment discussions.</p><Link className="under-link" href="/specialties/colorectal-cancer-consultation">Colorectal cancer consultation ↗</Link></article>
              <article><span>07</span><h3>Small Bowel Cancer Surgery</h3><p>Consultation for small intestine tumours, with review of imaging and pathology findings and discussion of appropriate surgical options.</p></article>
              <article><span>08</span><h3>Appendiceal Cancer Surgery</h3><p>Evaluation of appendiceal tumours and review of available imaging and histopathology to discuss the next steps in care.</p></article>
              <article><span>09</span><h3>Gastric Cancer Surgery</h3><p>Consultation for stomach cancer, including review of endoscopy, biopsy and staging reports and discussion of suitable treatment options.</p><Link className="under-link" href="/specialties/gastric-cancer-information">Gastric cancer information ↗</Link></article>
              <article><span>10</span><h3>Pancreatic Cancer Surgery</h3><p>Assessment of pancreatic tumours with review of imaging and biopsy findings, and discussion of treatment suitability and specialist care pathways.</p></article>
              <article><span>11</span><h3>Thyroid Cancer Surgery</h3><p>Consultation for thyroid cancer and thyroid nodules, including review of ultrasound, biopsy and other relevant reports.</p><Link className="under-link" href="/specialties/endocrine-surgery">Thyroid and endocrine surgery ↗</Link></article>
              <article><span>12</span><h3>Parathyroid Cancer Surgery</h3><p>Assessment of suspected or diagnosed parathyroid malignancy, with review of laboratory, imaging and pathology findings.</p><Link className="under-link" href="/specialties/endocrine-surgery">Thyroid and endocrine surgery ↗</Link></article>
              <article><span>13</span><h3>Tongue Cancer Surgery</h3><p>Consultation for tongue cancer, including review of biopsy and staging reports and discussion of appropriate head and neck cancer care.</p></article>
              <article><span>14</span><h3>Testicular Cancer Surgery</h3><p>Evaluation of testicular tumours, with review of ultrasound, tumour marker and pathology reports and discussion of suitable specialist management.</p><Link className="under-link" href="/specialties/testicular-cancer-information">Testicular cancer information ↗</Link></article>
              <article><span>15</span><h3>Renal Cancer Surgery</h3><p>Consultation for renal cancer and kidney tumours, including review of imaging and pathology reports and discussion of appropriate treatment options.</p></article>
              <article><span>16</span><h3>Kidney Cancer Surgery</h3><p>Consultation for kidney cancer, with review of scan and biopsy reports and clear discussion of suitable treatment options and next steps.</p></article>
            </div>
            <p className="section-note">A consultation does not mean that every cancer type or operation is suitable for every patient. Treatment recommendations and operative arrangements are confirmed after review of the individual case.</p>
          </div>
        </section>

        <section className="section section-white surgical-visit-section">
          <div className="container visit-grid surgical-visit-grid">
            <div>
              <div className="eyebrow">Prepare for your visit</div>
              <h2>What to bring to a consultation</h2>
              <p>Having relevant records available can help make the discussion more focused.</p>
              <a className="button" href={wa}>Confirm an appointment ↗</a>
            </div>
            <div className="visit-checks surgical-checklist">
              <p><b>✓</b> Biopsy or histopathology reports, if available</p>
              <p><b>✓</b> CT, MRI, ultrasound or other imaging reports and films</p>
              <p><b>✓</b> Recent laboratory results and previous prescriptions</p>
              <p><b>✓</b> Current medicines, allergies and relevant medical history</p>
              <p><b>✓</b> Referral documents and questions you would like to discuss</p>
            </div>
          </div>
        </section>

        <section className="section clinic-section surgical-clinics-section">
          <div className="container">
            <div className="premium-section-head">
              <div className="eyebrow">Clinic locations</div>
              <h2>Surgical oncology consultations in Lahore</h2>
              <p>Please contact the clinic before travelling to confirm the latest appointment schedule and availability.</p>
            </div>
            <div className="clinic-grid surgical-clinic-grid">
              <article className="clinic-card premium-clinic">
                <span className="clinic-index">01 · JOHAR TOWN</span>
                <h3>Iqraa Medical Complex</h3>
                <p>New Building, Extension, Block A, Phase 1, Johar Town, Lahore, Pakistan.</p>
                <strong>Monday – Saturday · 5:00 PM – 8:00 PM</strong>
              </article>
              <article className="clinic-card premium-clinic">
                <span className="clinic-index">02 · VALENCIA TOWN</span>
                <h3>Tayyab Medical &amp; Dental Complex</h3>
                <p>Valencia Town, Lahore, Pakistan.</p>
                <strong>Monday – Saturday · 9:00 PM – 10:00 PM</strong>
              </article>
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html:JSON.stringify({
            "@context":"https://schema.org",
            "@type":"FAQPage",
            "mainEntity":faqs.map(([question,answer])=>({
              "@type":"Question",
              "name":question,
              "acceptedAnswer":{"@type":"Answer","text":answer}
            }))
          })}}
        />
        <section className="section faq-section surgical-faq-section">
          <div className="container">
            <div className="premium-section-head">
              <div className="eyebrow">Patient information</div>
              <h2>Frequently asked questions</h2>
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<span>＋</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-white surgical-related-section">
          <div className="container">
            <div className="premium-section-head">
              <div className="eyebrow">Explore related information</div>
              <h2>More about surgical care</h2>
              <p>Read more about the consultation process and related areas of care.</p>
            </div>
            <div className="approach-grid surgical-related-grid">
              <article><h3>Surgical oncology</h3><p>Overview of surgical oncology services and patient information.</p><Link className="under-link" href="/specialties/surgical-oncology">Explore surgical oncology ↗</Link></article>
              <article><h3>Preparing for consultation</h3><p>Practical guidance on organising your medical records and questions.</p><Link className="under-link" href="/blog/prepare-for-surgical-consultation">Read the patient guide ↗</Link></article>
              <article><h3>Clinic locations</h3><p>Find the clinic details and appointment contact information.</p><Link className="under-link" href="/clinics">View clinic locations ↗</Link></article>
              <article><h3>Contact the clinic</h3><p>Confirm the current schedule and appointment availability.</p><a className="under-link" href={wa}>WhatsApp the clinic ↗</a></article>
            </div>
          </div>
        </section>
        <CTA />
      </main>
    </Shell>
  );
}
