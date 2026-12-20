import Link from "next/link";
import { Shell, PageHero, wa } from "../components";

export const metadata = {
  title: "Contact & Clinic Locations in Lahore | Dr. Zain Tayyab Abbas",
  description: "Contact Dr. Zain Tayyab Abbas for surgical consultation enquiries in Lahore. View Iqraa Medical Complex Johar Town and Tayyab Medical & Dental Complex Valencia Town details.",
  keywords: ["Dr Zain Tayyab Abbas Contact", "Surgeon Clinic Lahore", "Surgical Oncologist Johar Town", "Surgeon Valencia Town Lahore", "Book Surgical Consultation Lahore"],
  alternates: { canonical: "https://drzaintayyab.com/contact" },
  openGraph: {
    title: "Contact & Clinic Locations in Lahore | Dr. Zain Tayyab Abbas",
    description: "Contact the clinic to confirm appointment availability, timings and consultation location in Lahore.",
    url: "/contact",
    type: "website"
  }
};

export default function Contact() {
  return <Shell><main>
    <PageHero
      eyebrow="Contact · Clinic locations · Lahore"
      title="Contact Dr. Zain Tayyab Abbas"
      lead="For consultation enquiries, appointment availability and clinic directions, contact the clinic directly. Confirm the current schedule and location before travelling."
    />
    <section className="section contact-visual-section">
      <div className="container contact-grid">
        <div className="contact-info-panel">
          <div className="eyebrow">Appointment enquiries</div>
          <h2>Speak with the clinic</h2>
          <p className="large-copy">WhatsApp or telephone the clinic to ask about available appointments, the consultation location and any instructions for your visit.</p>
          <p><strong>Phone / WhatsApp</strong><br/><a href="tel:+923334707345">+92 333 4707345</a></p>
          <a className="button" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp the clinic ↗</a>
          <p><a className="under-link" href="https://maps.app.goo.gl/Sfe3m8t7dCoAuKy47" target="_blank" rel="noopener noreferrer">View Dr. Zain Tayyab Abbas on Google Maps ↗</a></p>
          <p className="small-note">Please do not send emergency requests through WhatsApp. For urgent or life-threatening symptoms, seek emergency medical care.</p>
          <p><Link className="under-link" href="/appointment-booking">Appointment booking instructions ↗</Link></p>
        </div>
        <div className="contact-box">
          <span className="clinic-index">CONSULTATION LOCATIONS</span>
          <h3>01 · Iqraa Medical Complex</h3>
          <p>New Building, Extension, Block A, Phase 1, Johar Town, Lahore, Pakistan.</p>
          <div className="hours"><span>Listed consultation days</span><strong>Monday – Saturday</strong><span>Listed timings</span><strong>5:00 PM – 8:00 PM</strong></div>
          <a className="under-link" href="https://www.google.com/maps/search/?api=1&query=Iqraa+Medical+Complex+Johar+Town+Lahore" target="_blank" rel="noopener noreferrer">Find Iqraa Medical Complex on Google Maps ↗</a>
          <hr/>
          <h3>02 · Tayyab Medical &amp; Dental Complex</h3>
          <p>Plot 153, Valencia Main Blvd, Block A 2, Valencia Town, Lahore, Pakistan.</p>
          <div className="hours"><span>Listed consultation days</span><strong>Monday – Saturday</strong><span>Listed timings</span><strong>9:00 PM – 10:00 PM</strong></div>
          <a className="under-link" href="https://www.google.com/maps/search/?api=1&query=Plot+153%2C+Valencia+Main+Blvd%2C+Block+A+2%2C+Valencia+Town%2C+Lahore" target="_blank" rel="noopener noreferrer">Find Tayyab Medical & Dental Complex on Google Maps ↗</a>
        </div>
      </div>
      <div className="container small-note">Clinic hours are listed for general guidance and may change. Confirm the appointment time and location directly with the clinic before travelling.</div>
    </section>
    <section className="section">
      <div className="container visit-grid">
        <div><div className="eyebrow">Prepare for your visit</div><h2>Bring the relevant medical records</h2><p>Previous prescriptions, referral letters, imaging reports and images, biopsy or histopathology results, laboratory reports and a current medicine list can help make the consultation more useful.</p></div>
        <div className="visit-checks">
          <p><b>✓</b> Previous consultation notes and referrals</p>
          <p><b>✓</b> Imaging and pathology reports, if relevant</p>
          <p><b>✓</b> Current medicines and known allergies</p>
          <p><b>✓</b> Questions and concerns you want to discuss</p>
        </div>
      </div>
    </section>
    <section className="section section-white">
      <div className="container">
        <div className="eyebrow">More information</div>
        <h2>Plan your consultation</h2>
        <p>Review the <Link href="/clinics">clinic locations</Link>, read the <Link href="/appointment-booking">appointment booking instructions</Link> or explore the available <Link href="/specialties">specialist consultation areas</Link>.</p>
      </div>
    </section>
  </main></Shell>;
}
