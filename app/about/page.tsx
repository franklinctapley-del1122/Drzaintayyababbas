import Image from "next/image";
import Link from "next/link";
import { Shell, PageHero, CTA } from "../components";

export const metadata = {
  title: "About Dr. Zain Tayyab Abbas | Specialist Surgeon in Lahore",
  description: "Meet Dr. Zain Tayyab Abbas, FCPS General Surgeon in Lahore, with fellowships in Surgical Oncology and Advanced Laparoscopic Surgery. Book a consultation.",
  openGraph: { title: "About Dr. Zain Tayyab Abbas | Surgeon in Lahore", description: "Professional profile, qualifications and specialist training of Dr. Zain Tayyab Abbas in Lahore, Pakistan.", url: "/about", type: "profile", images: [{ url: "/images/dr-zain-tayyab-abbas-main.webp", width: 1200, height: 630, alt: "Dr. Zain Tayyab Abbas" }] },
  alternates: { canonical: "https://drzaintayyab.com/about" },
};

export default function About() {
  return (
    <Shell>
      <main>
        <PageHero eyebrow="Meet your surgeon" title="About Dr. Zain Tayyab Abbas" lead="MBBS · FCPS (General Surgery) · Fellowship in Surgical Oncology · Fellowship in Advanced Laparoscopic Surgery" />
        <section className="section section-white">
          <div className="container profile-grid">
            <div className="profile-image">
              <Image src="/images/dr-zain-tayyab-abbas-main.webp" alt="Dr. Zain Tayyab Abbas, specialist surgeon in Lahore" fill sizes="(max-width: 800px) 100vw, 40vw" style={{ objectFit: "cover", objectPosition: "center 22%" }} />
            </div>
            <div>
              <div className="eyebrow">Meet Dr. Zain Tayyab Abbas</div>
              <h2>Specialist Surgeon in Lahore</h2>
              <p className="large-copy">Dr. Zain Tayyab Abbas is a Lahore-based surgeon providing consultations in Surgical Oncology, Endocrine Surgery, General Surgery and Advanced Laparoscopic Surgery. He holds an MBBS degree and FCPS in General Surgery, with fellowship training in Surgical Oncology and Advanced Laparoscopic Surgery.</p>
              <p>His specialist training in Surgical Oncology includes training at Shaukat Khanum Memorial Cancer Hospital & Research Centre, Lahore. His clinical interests include the assessment and surgical management of breast, gastrointestinal and other cancer-related conditions, as well as common and complex general surgical problems.</p>
              <p>Dr. Abbas aims to help patients understand their condition, diagnostic findings and available treatment options. Each consultation is guided by the patient's symptoms, medical history and individual clinical needs.</p>
              <div className="fact-list">
                <div><span>Qualifications</span><strong>MBBS · FCPS (General Surgery)</strong></div>
                <div><span>Specialist fellowships</span><strong>Surgical Oncology · Advanced Laparoscopic Surgery</strong></div>
                <div><span>Consultation specialties</span><strong>Surgical Oncology · Endocrine Surgery · General Surgery</strong></div>
                <div><span>Consultation location</span><strong>Lahore, Pakistan</strong></div>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="eyebrow">Qualifications & specialist training</div>
            <h2>Medical Qualifications</h2>
            <div className="related-grid">
              <article className="related-card"><strong>MBBS</strong><span>University College of Medicine and Dentistry, Lahore</span></article>
              <article className="related-card"><strong>FCPS (General Surgery)</strong><span>College of Physicians and Surgeons Pakistan</span></article>
              <article className="related-card"><strong>Fellowship in Surgical Oncology</strong><span>Shaukat Khanum Memorial Cancer Hospital & Research Centre, Lahore</span></article>
              <article className="related-card"><strong>Fellowship in Advanced Laparoscopic Surgery</strong><span>Specialist training in minimally invasive surgical techniques</span></article>
            </div>
          </div>
        </section>
        <section className="section section-white">
          <div className="container">
            <div className="eyebrow">Areas of consultation</div>
            <h2>Surgical Specialties</h2>
            <div className="related-grid">
              <article className="related-card"><strong>Surgical Oncology</strong><span>Consultation for suspected or diagnosed cancers and cancer-related surgical conditions.</span></article>
              <article className="related-card"><strong>Breast Cancer Consultation</strong><span>Assessment of breast lumps, suspicious breast changes and breast cancer-related concerns.</span></article>
              <article className="related-card"><strong>Colorectal Cancer Consultation</strong><span>Surgical evaluation for conditions affecting the colon and rectum.</span></article>
              <article className="related-card"><strong>Endocrine Surgery</strong><span>Consultation for surgical conditions involving endocrine glands, including thyroid-related concerns.</span></article>
              <article className="related-card"><strong>Advanced Laparoscopic Surgery</strong><span>Consultation about minimally invasive procedures, where clinically appropriate.</span></article>
              <article className="related-card"><strong>General Surgery</strong><span>Consultation for hernias, gallbladder disease, appendicitis and other surgical conditions.</span></article>
            </div>
            <p><Link className="under-link" href="/specialties">Explore all specialist services ↗</Link></p>
          </div>
        </section>
        <section className="section">
          <div className="container two-col">
            <div><div className="eyebrow">Patient-centred care</div><h2>A Clear and Individual Approach to Surgical Care</h2></div>
            <div>
              <p>Every patient and surgical condition is different. A consultation includes listening to the patient's concerns, reviewing relevant medical records and investigations, and discussing suitable next steps.</p>
              <p>Depending on the condition, patients may be advised to bring previous medical records, biopsy or pathology reports, laboratory results, imaging and a current list of medicines. This information can help support a more informed clinical discussion.</p>
            </div>
          </div>
        </section>
        <section className="section section-white">
          <div className="container two-col">
            <div><div className="eyebrow">Appointments in Lahore</div><h2>Visit Dr. Zain Tayyab Abbas</h2></div>
            <div>
              <p>Patients looking for a specialist surgeon in Lahore can contact the clinic to arrange a consultation in Johar Town or Valencia Town. Please confirm appointment availability and timings before visiting.</p>
              <div className="fact-list">
                <div><span>Johar Town</span><strong>Iqraa Medical Complex · 5:00 PM – 8:00 PM</strong></div>
                <div><span>Valencia Town</span><strong>Tayyab Medical & Dental Complex · 9:00 PM – 10:00 PM</strong></div>
                <div><span>Appointments</span><strong>+92 370 5978093</strong></div>
              </div>
              <p><a className="under-link" href="https://wa.me/923705978093">WhatsApp for Appointments ↗</a></p>
              <Link className="under-link" href="/specialties">Explore all surgical specialties ↗</Link>
            </div>
          </div>
        </section>
        <CTA />
        <p className="small-note container">Website information is for general educational purposes and does not replace an individual medical assessment, diagnosis or treatment. Consultation availability and clinic timings may change; please confirm with the clinic.</p>
      </main>
    </Shell>
  );
}
