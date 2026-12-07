import Link from "next/link";
import { Shell, PageHero, CTA } from "../components";

export const metadata = {
  title: "Surgical Services & Patient Guides in Lahore",
  description: "Explore surgical consultation services and patient guides from Dr. Zain Tayyab Abbas in Lahore, including breast, thyroid, colorectal, general and laparoscopic surgery consultations.",
  alternates: { canonical: "https://drzaintayyab.com/specialties" },
  openGraph: {
    title: "Surgical Specialties & Patient Guides in Lahore",
    description: "Explore surgical consultation services and patient guides from Dr. Zain Tayyab Abbas in Lahore, including surgical oncology, breast and colorectal cancer consultations, general surgery and laparoscopic surgery.",
    url: "https://drzaintayyab.com/specialties",
    type: "website",
    siteName: "Dr. Zain Tayyab Abbas"
  },
  twitter: {
    card: "summary",
    title: "Surgical Consultations & Patient Guides in Lahore | Dr Zain Tayyab Abbas",
    description: "Explore surgical consultation areas and patient guides from Dr. Zain Tayyab Abbas in Lahore, including cancer care, general surgery and related conditions."
  }
};

const data = [
  ["Surgical Oncology Consultation", "Consultation and surgical assessment for cancer-related conditions, with a focus on reviewing diagnosis, pathology, imaging and treatment planning.", "/specialties/surgical-oncology"],
  ["Breast Cancer Surgery Consultation", "Understand breast lump assessment, biopsy and pathology reports, breast cancer surgery discussions and lymph node assessment.", "/specialties/breast-cancer-consultation"],
  ["Colorectal Cancer Consultation", "Information about colorectal and gastrointestinal cancer investigations, pathology review and surgical consultation.", "/specialties/colorectal-cancer-consultation"],
  ["Thyroid & Thyroid Cancer Surgery", "Consultation for thyroid surgery and thyroid cancer surgery, based on individual diagnosis and assessment.", "/specialties/endocrine-surgery"],
  ["General Surgery", "Assessment information for abdominal, hernia, gallbladder, appendix and other general surgical concerns.", "/specialties/general-surgery"],
  ["Advanced Laparoscopic Surgery", "Consultation about minimally invasive surgical options for selected abdominal conditions and individual assessment.", "/specialties/laparoscopic-surgery"],
  ["Gastric Cancer Patient Guide", "Understand stomach cancer investigations, biopsy, staging and treatment planning.", "/specialties/gastric-cancer-information"],
  ["Thyroid Cancer Surgery Consultation", "Learn about thyroid nodules, ultrasound, needle sampling and specialist assessment.", "/specialties/thyroid-cancer-information"],
  ["Ovarian Cancer Surgical Oncology Opinion", "Patient guidance on ovarian masses, imaging, pathology and specialist referral.", "/specialties/ovarian-cancer-information"],
  ["Uterine Cancer Surgery Consultation", "Understand abnormal bleeding, endometrial assessment and appropriate specialist referral.", "/specialties/uterine-cancer-information"],
  ["Testicular Cancer Surgery Consultation", "Guidance on testicular lumps, ultrasound, blood tests and urology assessment.", "/specialties/testicular-cancer-information"],
  ["Oesophageal Cancer Surgical Oncology Opinion", "Learn about swallowing symptoms, endoscopy, biopsy and staging investigations.", "/specialties/esophageal-cancer-information"],
  ["Sarcoma Surgical Oncology Opinion", "Understand soft tissue and bone sarcoma assessment, biopsy planning and specialist teams.", "/specialties/sarcoma-information"],
  ["Gallbladder Surgery Consultation", "Patient guide to gallstones, ultrasound, symptoms and surgical assessment.", "/specialties/gallbladder-surgery-information"],
  ["Hernia Surgery Consultation", "Learn about hernia symptoms, warning signs and repair options.", "/specialties/hernia-information"],
];

function SpecialtyIcon({ index }: { index: number }) {
  const icons = [
    "/images/healthicons/oncology.svg",
    "/images/healthicons/body.svg",
    "/images/healthicons/colon.svg",
    "/images/healthicons/thyroid.svg",
    "/images/healthicons/general-surgery.svg",
    "/images/healthicons/general-surgery.svg",
    "/images/healthicons/stomach.svg",
    "/images/healthicons/thyroid-cancer.svg",
    "/images/healthicons/female-reproductive_system.svg",
    "/images/healthicons/female-reproductive_system.svg",
    "/images/healthicons/testicles.svg",
    "/images/healthicons/oesophagus-cancer.svg",
    "/images/healthicons/bone.svg",
    "/images/healthicons/gallbladder.svg",
    "/images/healthicons/body.svg"
  ];
  if (!icons[index]) return null;
  return <img src={icons[index]} alt="" aria-hidden="true" className="specialty-medical-icon" />;
}

export default function Specialties() {
  return (
    <Shell>
      <main>
        <PageHero eyebrow="Consultation areas & patient education" title="Surgical Consultations & Patient Guides in Lahore" lead="Explore the surgical consultations available with Dr. Zain Tayyab Abbas in Lahore, along with patient guides explaining related conditions, symptoms, investigations and treatment pathways. Guide pages are educational and do not mean that every condition is a dedicated clinic service. Contact the clinic to confirm whether your concern is suitable for consultation." />
        <section className="section section-white specialties-cards-section">
          <div className="container">
            <h2 className="specialties-directory-title">Consultation & Surgical Services</h2>
            <div className="specialties-card-grid">
              {data.map(([title, description, url], index) => (
                <Link className="specialty-tile" href={url} key={url}>
                  <div className="specialty-tile-art" aria-hidden="true">
                    <SpecialtyIcon index={index} />
                  </div>
                  <div className="specialty-tile-copy">
                    <h2>{title}</h2>
                    <p>{description}</p>
                    <span className="specialty-tile-link">Explore <b>↗</b></span>
                  </div>
                </Link>
              ))}
            </div>
            <p className="specialties-cards-note">Some Condition guides and specialist-opinion pages provide educational or referral guidance. They do not imply that every condition or cancer type is a dedicated specialist service.</p>
          </div>
        </section>
        <CTA />
      </main>
    </Shell>
  );
}
