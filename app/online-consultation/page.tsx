import Link from "next/link";
import { Shell, PageHero, wa } from "../components";

export const metadata = {
  title: "Online Consultation for Overseas Patients | Dr. Zain Tayyab Abbas",
  description:
    "Request an online surgical consultation with Dr. Zain Tayyab Abbas from Pakistan, the UAE or overseas. Contact the clinic to confirm eligibility, consultation format and appointment arrangements.",
  keywords: [
    "Dr Zain Tayyab Abbas online consultation",
    "online surgical consultation Pakistan",
    "online surgeon consultation UAE",
    "surgical oncologist online consultation",
    "online consultation for overseas Pakistanis",
  ],
  alternates: { canonical: "https://drzaintayyab.com/online-consultation" },
  openGraph: {
    title: "Online Consultation for Pakistan & Overseas Patients | Dr. Zain Tayyab Abbas",
    description:
      "Contact the clinic to enquire about remote consultation arrangements from the UAE and other countries.",
    url: "/online-consultation",
    type: "website",
  },
};

export default function OnlineConsultation() {
  return (
    <Shell>
      <main>
        <PageHero
          eyebrow="Online consultation · Pakistan & overseas"
          title="Online Surgical Consultation with Dr. Zain Tayyab Abbas"
          lead="Patients living in Pakistan, the United Arab Emirates and other countries can contact the clinic to enquire about an online consultation. The clinic will confirm whether a remote appointment is suitable, the available format and the next steps."
        />
        <section className="section section-white">
          <div className="container content-grid">
            <article className="prose">
              <div className="eyebrow">Remote consultation enquiries</div>
              <h2>Consultation enquiries from anywhere</h2>
              <p>
                If you are unable to visit Lahore in person, you can contact the clinic to ask about arranging a remote consultation with Dr. Zain Tayyab Abbas. Enquiries are welcome from patients across Pakistan, the UAE and other overseas locations.
              </p>
              <h2>Who may enquire?</h2>
              <ul>
                <li>Patients in the UAE who want to discuss a surgical or cancer-related diagnosis.</li>
                <li>Overseas Pakistanis seeking a specialist opinion about existing medical reports.</li>
                <li>Patients elsewhere in Pakistan who cannot conveniently travel to Lahore.</li>
                <li>Patients seeking to understand whether an in-person examination or further investigations are needed.</li>
              </ul>
              <h2>How to request an online consultation</h2>
              <ol>
                <li>Message the clinic on WhatsApp and mention your current country and preferred contact time.</li>
                <li>Briefly explain the reason for consultation and ask which reports are needed.</li>
                <li>Share medical documents only through the channel and process confirmed by the clinic.</li>
                <li>Confirm the appointment, consultation format, fee (if applicable), time zone and payment arrangements directly with the clinic.</li>
              </ol>
              <h2>Medical reports to prepare</h2>
              <p>
                Depending on your concern, the clinic may ask you to prepare previous consultation notes, biopsy or histopathology reports, imaging reports, laboratory results, medication details and a summary of previous treatment. Do not delay urgent medical care while arranging an online appointment.
              </p>
              <h2>What an online consultation can and cannot do</h2>
              <p>
                A remote consultation may help the doctor review the information you provide, discuss possible next steps and advise whether an in-person examination or further assessment is needed. An online discussion cannot replace a physical examination, emergency assessment or investigations when these are clinically necessary. The doctor will determine whether your case can be assessed remotely.
              </p>
              <h2>Patients in the UAE</h2>
              <p>
                Patients based in Dubai, Abu Dhabi, Sharjah and other parts of the UAE can contact the clinic to enquire about remote consultation arrangements. Please state your emirate and time zone so the clinic can discuss suitable scheduling. No UAE clinic or in-person service is implied by this online enquiry page.
              </p>
              <h2>In-person consultations in Lahore</h2>
              <p>
                Dr. Zain Tayyab Abbas also receives patients at clinics in Lahore, Pakistan. If an in-person visit is recommended, contact the clinic to confirm the current location and appointment schedule. See the <Link href="/clinics">Lahore clinic details</Link> or <Link href="/appointment-booking">appointment booking instructions</Link>.
              </p>
              <h2>Important safety information</h2>
              <p>
                WhatsApp messages and online appointment requests are not an emergency service. If you have severe or rapidly worsening symptoms, significant bleeding, difficulty breathing, fainting or another emergency, seek urgent medical care locally rather than waiting for an online reply.
              </p>
            </article>
            <aside className="contact-aside">
              <span className="clinic-index">REQUEST AN ONLINE CONSULTATION</span>
              <h3>Contact the clinic</h3>
              <p>Ask about remote appointment availability, consultation format, required reports and arrangements for your country and time zone.</p>
              <a className="button" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp +92 370 5978093 ↗</a>
              <hr />
              <strong>Useful links</strong>
              <p><Link href="/specialties">Explore consultation specialties</Link></p>
              <p><Link href="/about">Dr. Zain Tayyab Abbas's profile</Link></p>
              <p><Link href="/contact">Contact and clinic locations</Link></p>
              <hr />
              <strong>Before booking</strong>
              <p>Confirm the consultation format, fee, time zone, payment method and suitability directly with the clinic.</p>
            </aside>
          </div>
        </section>
      </main>
    </Shell>
  );
}
