import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  verification: { google: "lE7cpOJf0fQ-GcQuwCliavVz6EJC9HgBzHjZEZgl00s" },
  metadataBase: new URL("https://drzaintayyab.com"),
  title: {
    default: "Dr. Zain Tayyab Abbas | Surgical Oncologist in Lahore",
    template: "%s | Dr. Zain Tayyab Abbas",
  },
  description:
    "Consult Dr. Zain Tayyab Abbas, Surgical Oncologist and General Surgeon in Lahore, Pakistan. Explore specialist surgical services, clinic appointments and online consultation enquiries for patients in Pakistan and overseas.",
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/favicon-48.png", type: "image/png", sizes: "48x48" }, { url: "/favicon.png", type: "image/png", sizes: "192x192" }, { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" }], shortcut: "/favicon-48.png", apple: "/favicon.png" },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: "Dr. Zain Tayyab Abbas",
    title: "Dr. Zain Tayyab Abbas | Surgical Oncologist in Lahore",
    description:
      "Surgical Oncology, General Surgery and specialist consultation information in Lahore, Pakistan, with online consultation enquiries for overseas patients.",
    url: "https://drzaintayyab.com",
    images: [{ url: "/images/IMG-20261126-WA0024.jpg", alt: "Dr. Zain Tayyab Abbas in green surgical scrubs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Zain Tayyab Abbas | Surgical Oncologist in Lahore",
    description:
      "Explore surgical consultation services, clinic appointments and online consultation enquiries.",
    images: ["/images/IMG-20261126-WA0024.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Physician",
        "@id": "https://drzaintayyab.com/#physician",
        name: "Dr. Zain Tayyab Abbas",
        description: "Lahore-based surgeon with FCPS General Surgery and fellowship training in Surgical Oncology and Advanced Laparoscopic Surgery.",
        image: "https://drzaintayyab.com/images/IMG-20261126-WA0024.jpg",
        medicalSpecialty: "https://schema.org/Surgical",
        jobTitle: "Senior Registrar, Surgical Unit 1, Jinnah Hospital Lahore",
        knowsAbout: ["General Surgery", "Surgical Oncology", "Advanced Laparoscopic Surgery"],
        hasCredential: [
          { "@type": "EducationalOccupationalCredential", credentialCategory: "MBBS", recognizedBy: { "@type": "CollegeOrUniversity", name: "University College of Medicine and Dentistry, Lahore" } },
          { "@type": "EducationalOccupationalCredential", credentialCategory: "FCPS (General Surgery)", recognizedBy: { "@type": "Organization", name: "College of Physicians and Surgeons Pakistan" } },
          { "@type": "EducationalOccupationalCredential", credentialCategory: "Fellowship in Surgical Oncology", recognizedBy: { "@type": "Hospital", name: "Shaukat Khanum Memorial Cancer Hospital & Research Centre, Lahore" } },
          { "@type": "EducationalOccupationalCredential", credentialCategory: "Fellowship in Advanced Laparoscopic Surgery" }
        ],
        telephone: "+923705978093",
        url: "https://drzaintayyab.com/",
        sameAs: ["https://oladoc.com/pakistan/lahore/dr/laparoscopic-surgeon/zain-tayyab-abbas/939412"],
        address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
        areaServed: { "@type": "City", name: "Lahore" },
        workLocation: [
          { "@id": "https://drzaintayyab.com/#iqraa-medical-complex" },
          { "@id": "https://drzaintayyab.com/#tayyab-medical-complex" }
        ]
      },
      {
        "@type": "MedicalClinic",
        "@id": "https://drzaintayyab.com/#iqraa-medical-complex",
        name: "Iqraa Medical Complex",
        address: { "@type": "PostalAddress", streetAddress: "New Building, Extension, Block A, Phase 1, Johar Town", addressLocality: "Lahore", addressCountry: "PK" }
      },
      {
        "@type": "MedicalClinic",
        "@id": "https://drzaintayyab.com/#tayyab-medical-complex",
        name: "Tayyab Medical & Dental Complex",
        address: { "@type": "PostalAddress", streetAddress: "Plot 153, Valencia Main Blvd, Block A 2, Valencia Town", addressLocality: "Lahore", addressCountry: "PK" }
      }
    ]
  };

  return (
    <html lang="en-PK">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
      </body>
    </html>
  );
}
