import Link from "next/link";
import { Shell, PageHero, wa } from "../components";

export const metadata = {
  title: "Book a Surgical Consultation in Lahore | Dr. Zain Tayyab Abbas",
  description: "Request an appointment with Dr. Zain Tayyab Abbas in Lahore. Contact the clinic on WhatsApp to confirm availability, consultation location and timings.",
  keywords: ["Book Surgeon Appointment Lahore", "Surgical Consultation Lahore", "Dr Zain Tayyab Abbas Appointment", "Cancer Surgeon Appointment Lahore"],
  alternates: { canonical: "https://drzaintayyab.com/appointment-booking" },
  openGraph: {
    title: "Book an Appointment in Lahore | Dr. Zain Tayyab Abbas",
    description: "Contact the clinic to confirm appointment availability and consultation timings in Johar Town or Valencia Town, Lahore.",
    url: "/appointment-booking",
    type: "website"
  }
};

export default function AppointmentBooking() {
  return <Shell><main>
    <PageHero eyebrow="Appointments · Lahore" title="Book a Surgical Consultation in Lahore" lead="To request an appointment with Dr. Zain Tayyab Abbas, contact the clinic on WhatsApp. The clinic can confirm the current schedule, available appointment time and the most suitable consultation location before you travel." />
    <section className="section section-white">
      <div className="container content-grid">
        <article className="prose">
          <div className="eyebrow">How to arrange a visit</div>
          <h2>Request an appointment in three steps</h2>
          <ol>
            <li><strong>Send a WhatsApp message.</strong> Contact the clinic at +92 370 5978093 and mention that you would like to request a consultation.</li>
            <li><strong>Share the relevant details.</strong> You can mention the reason for the consultation and whether you have previous reports or a referral. Do not send emergency or time-critical concerns through a routine booking message.</li>
            <li><strong>Confirm before travelling.</strong> Ask the clinic to confirm the appointment time, location and any instructions for your visit.</li>
          </ol>
          <h2>Choose a consultation location</h2>
          <h3>Iqraa Medical Complex · Johar Town</h3>
          <p>New Building, Extension, Block A, Phase 1, Johar Town, Lahore, Pakistan.</p>
          <p><strong>Listed clinic hours:</strong> Monday to Saturday, 5:00 PM – 8:00 PM.</p>
          <h3>Tayyab Medical &amp; Dental Complex · Valencia Town</h3>
          <p>Plot 153, Valencia Main Blvd, Block A 2, Valencia Town, Lahore, Pakistan.</p>
          <p><strong>Listed clinic hours:</strong> Monday to Saturday, 9:00 PM – 10:00 PM.</p>
          <p>Schedules may change. Confirm the current availability and location directly with the clinic before travelling.</p>
          <h2>What to bring to your consultation</h2>
          <ul>
            <li>Previous prescriptions, consultation notes and referral letters, if available.</li>
            <li>Relevant ultrasound, CT, MRI or other imaging reports and images.</li>
            <li>Biopsy, histopathology and laboratory reports, where relevant.</li>
            <li>A list of current medicines, supplements and allergies.</li>
            <li>Details of previous operations, hospital admissions and relevant medical conditions.</li>
            <li>A short list of questions or concerns you would like to discuss.</li>
          </ul>
          <h2>Which consultation should I request?</h2>
          <p>If you are unsure which service is relevant, briefly describe the reason for your visit when contacting the clinic. You can also review the <Link href="/specialties">specialist consultation areas</Link> or the <Link href="/clinics">clinic locations and timings</Link>.</p>
          <h2>Important medical information</h2>
          <p>Appointment messages are for routine scheduling only and do not provide a diagnosis or emergency assessment. If you have severe or rapidly worsening symptoms, difficulty breathing, significant bleeding, fainting or another emergency, seek urgent medical care rather than waiting for a reply or appointment.</p>
        </article>
        <aside className="contact-aside">
          <span className="clinic-index">REQUEST AN APPOINTMENT</span>
          <h3>Contact the clinic</h3>
          <p>Use WhatsApp to ask about the current appointment schedule, available times and clinic location.</p>
          <a className="button" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp +92 370 5978093 ↗</a>
          <hr />
          <strong>Clinic locations</strong>
          <p>Iqraa Medical Complex<br />Johar Town, Lahore</p>
          <p>Tayyab Medical &amp; Dental Complex<br />Valencia Town, Lahore</p>
          <Link className="under-link" href="/clinics">View clinic details ↗</Link>
          <hr />
          <strong>Before travelling</strong>
          <p>Please confirm the appointment time and location directly with the clinic.</p>
        </aside>
      </div>
    </section>
  </main></Shell>;
}
