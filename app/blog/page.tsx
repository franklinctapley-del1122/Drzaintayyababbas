import Link from "next/link";
import { Shell, CTA } from "../components";

export const metadata = {
  title: "Patient Education Blog | Surgical & Cancer Care Lahore",
  description: "Read patient-friendly guides from Dr. Zain Tayyab Abbas about surgical oncology, breast health, thyroid conditions, colorectal health, hernias and preparing for a surgical consultation.",
  keywords: ["Patient Education Blog Lahore", "Surgical Oncology Articles", "Breast Health Information", "Thyroid Nodule Guide", "Colorectal Health", "Surgical Consultation Preparation"],
  alternates: { canonical: "https://drzaintayyab.com/blog" },
  openGraph: {
    title: "Patient Education Blog | Dr. Zain Tayyab Abbas",
    description: "Patient-friendly educational guides about surgical oncology, breast health, thyroid conditions and general surgery.",
    url: "https://drzaintayyab.com/blog",
    type: "website"
  }
};

const articles = [
  { category: "Breast Health", read: "Patient guide", title: "Breast self-assessment: how to check your breasts and recognize early changes", excerpt: "Understand breast awareness, notice unusual changes and learn when to seek a professional assessment.", href: "/blog/breast-self-assessment", tone: "blog-art-breast", tag: "Breast awareness" },
  { category: "Cancer Care", read: "Comparison guide", title: "Private Clinic vs Hospital Cancer Centre for Surgery in Lahore", excerpt: "Compare specialist access, hospital facilities, multidisciplinary care and practical questions before choosing where to seek cancer surgery advice.", href: "/blog/private-clinic-vs-hospital-cancer-centre-for-surgery-in-lahore", tone: "blog-art-oncology", tag: "Cancer care options" },
  { category: "Cancer Care", read: "Patient guide", title: "How to Get a Cancer Second Opinion in Lahore, Step by Step", excerpt: "Learn which records and pathology slides to collect, which specialist to consult and how to compare treatment recommendations.", href: "/blog/cancer-second-opinion-lahore", tone: "blog-art-oncology", tag: "Second opinion" },
  { category: "Surgical Oncology", read: "Patient guide", title: "Understanding a surgical oncology consultation", excerpt: "What to expect during an appointment, which reports may be useful and how treatment discussions are approached.", href: "/blog/surgical-oncology-consultation", tone: "blog-art-oncology", tag: "Cancer care" },
  { category: "Endocrine Surgery", read: "Patient guide", title: "Thyroid nodules: understanding the assessment", excerpt: "Learn about common investigations used to evaluate thyroid nodules and when specialist review may be recommended.", href: "/blog/thyroid-nodules-assessment", tone: "blog-art-thyroid", tag: "Thyroid" },
  { category: "Colorectal Health", read: "Patient guide", title: "Preparing for a colorectal specialist appointment", excerpt: "A checklist of medical history, symptoms and reports that can help make a consultation more useful.", href: "/blog/colorectal-consultation-preparation", tone: "blog-art-colorectal", tag: "Colorectal" },
  { category: "General Surgery", read: "Patient guide", title: "When should a hernia be assessed by a surgeon?", excerpt: "An introduction to hernias, common symptoms and why an individual clinical assessment matters.", href: "/blog/when-to-have-a-hernia-assessed", tone: "blog-art-general", tag: "General surgery" },
  { category: "Patient Resources", read: "Checklist", title: "What to bring to your surgical consultation", excerpt: "A simple preparation list covering previous prescriptions, imaging, pathology and laboratory reports.", href: "/blog/prepare-for-surgical-consultation", tone: "blog-art-checklist", tag: "Appointments" }
];

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Patient Education Blog | Dr. Zain Tayyab Abbas",
  description: "General patient education about surgical oncology, breast health, endocrine surgery and general surgical conditions.",
  url: "https://drzaintayyab.com/blog",
  inLanguage: "en",
  publisher: { "@type": "Organization", name: "Dr. Zain Tayyab Abbas - Patient Education" },
  blogPost: articles.map((article) => ({
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    url: "https://drzaintayyab.com" + article.href
  }))
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://drzaintayyab.com/" },
    { "@type": "ListItem", position: 2, name: "Patient Education Blog", item: "https://drzaintayyab.com/blog" }
  ]
};

export default function BlogPage() {
  return <Shell><main className="blog-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(blogSchema)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema)}}/>
    <section className="blog-hero"><div className="container blog-hero-grid"><div className="blog-hero-copy"><div className="eyebrow">Patient education journal · Lahore</div><h1>Clear information.<br/><em>More confident conversations.</em></h1><p>Explore accessible guides about surgical oncology, breast health, endocrine surgery and general surgical conditions. These resources can help you prepare informed questions for conversations with your healthcare team.</p><div className="blog-hero-meta"><span>MEDICAL EDUCATION</span><i/> <span>GENERAL PATIENT INFORMATION</span></div></div><div className="blog-hero-art" aria-hidden="true"><div className="blog-orbit blog-orbit-one"/><div className="blog-orbit blog-orbit-two"/><div className="blog-hero-symbol">+</div><div className="blog-hero-note"><span>READ · LEARN · PREPARE</span><strong>Patient-first<br/>health information</strong></div></div></div></section>
    <section className="blog-intro"><div className="container blog-intro-inner"><div><span className="eyebrow">Explore health topics</span><h2>Health information, explained simply.</h2></div><p>These articles provide general educational information. They do not replace a consultation, diagnosis, screening recommendation or treatment advice from a qualified healthcare professional.</p></div></section>
    <section className="blog-listing"><div className="container"><div className="blog-listing-head"><div><span className="eyebrow">Browse the library</span><h2>Patient guides and resources</h2></div><span className="blog-count">{String(articles.length).padStart(2,"0")} ARTICLES</span></div><div className="blog-category-list" aria-label="Topics covered in the patient education library">{["Surgical Oncology","Breast Health","Endocrine Surgery","Colorectal Health","General Surgery","Patient Resources"].map((category)=><span className="blog-category" key={category}>{category}</span>)}</div><div className="blog-card-grid">{articles.map((a,i)=><article className="blog-card" key={a.href}><Link href={a.href} className={"blog-card-art "+a.tone} aria-label={"Read "+a.title}><span className="blog-card-index">{String(i+1).padStart(2,"0")}</span>{i===0 || a.href === "/blog/private-clinic-vs-hospital-cancer-centre-for-surgery-in-lahore" || a.href === "/blog/surgical-oncology-consultation" || a.href === "/blog/cancer-second-opinion-lahore" || a.href === "/blog/thyroid-nodules-assessment" ? <img className="blog-card-cover-image" src={a.href === "/blog/private-clinic-vs-hospital-cancer-centre-for-surgery-in-lahore" ? "/images/Private%20Clinic%20vs%20Hospital%20Cancer%20Centre.webp" : a.href === "/blog/thyroid-nodules-assessment" ? "/images/file_00000000870882118ed74aa9e2fde791.png" : a.href === "/blog/cancer-second-opinion-lahore" ? "/images/Lahore%20Cancer%20Second%20Opinion%20Guide.webp" : i===0 ? "/images/file_0000000001bc8211ab422f0824e461ed.png" : "/images/file_00000000302c8211976d7af899c2483d.png"} alt={a.title + " cover"} loading="lazy"/> : <span className="blog-art-mark">{i===1?"♡":i===2?"◇":i===3?"◎":i===4?"＋":"✓"}</span>}<span className="blog-art-caption">DR. ZAIN TAYYAB ABBAS <b>·</b> LAHORE</span></Link><div className="blog-card-body"><div className="blog-card-meta"><span>{a.category}</span><span>{a.read}</span></div><h3><Link href={a.href}>{a.title}</Link></h3><p>{a.excerpt}</p><Link className="blog-read-link" href={a.href}>Read patient guide <b>↗</b></Link></div></article>)}</div></div></section>
    <section className="blog-disclaimer"><div className="container blog-disclaimer-inner"><span className="blog-disclaimer-icon">i</span><div><strong>Important medical information</strong><p>Articles on this website are for general education. They do not establish a doctor–patient relationship and should not be used to self-diagnose or delay urgent medical care. Diagnosis and treatment decisions require an individual assessment by an appropriate healthcare professional.</p></div></div></section>
    <CTA/>
  </main></Shell>;
}
