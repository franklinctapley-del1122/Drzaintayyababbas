import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://drzaintayyab.com";
  const paths = [
    "",
    "/surgical-oncologist-in-lahore",
    "/online-consultation",
    "/blog",
    "/blog/surgical-oncology-consultation",
    "/blog/cancer-second-opinion-lahore",
    "/blog/private-clinic-vs-hospital-cancer-centre-for-surgery-in-lahore",
    "/blog/breast-self-assessment",
    "/blog/thyroid-nodules-assessment",
    "/blog/colorectal-consultation-preparation",
    "/blog/when-to-have-a-hernia-assessed",
    "/blog/prepare-for-surgical-consultation",
    "/about",
    "/specialties",
    "/specialties/surgical-oncology",
    "/specialties/endocrine-surgery",
    "/specialties/general-surgery",
    "/specialties/laparoscopic-surgery",
    "/specialties/breast-cancer-consultation",
    "/specialties/colorectal-cancer-consultation",
    "/specialties/gastric-cancer-information",
    "/specialties/thyroid-cancer-information",
    "/specialties/ovarian-cancer-information",
    "/specialties/uterine-cancer-information",
    "/specialties/testicular-cancer-information",
    "/specialties/esophageal-cancer-information",
    "/specialties/sarcoma-information",
    "/specialties/gallbladder-surgery-information",
    "/specialties/hernia-information",
    "/research",
    "/clinics",
    "/appointment-booking",
    "/gallery",
    "/contact",
  ];

  return paths.map((path) => ({
    url: base + path,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/online-consultation" ? 0.9 : path.startsWith("/specialties/") ? 0.8 : 0.7,
  }));
}
