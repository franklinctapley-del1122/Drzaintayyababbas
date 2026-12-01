import {Shell,PageHero,CTA} from "../components";

export const metadata = {
  title: "Research & Publications",
  description: "Explore selected peer-reviewed research publications co-authored by Dr. Zain Tayyab Abbas, with PubMed records and DOI links.",
  openGraph: { title: "Research & Publications | Dr. Zain Tayyab Abbas", description: "Selected peer-reviewed research publications and indexed records.", url: "/research", type: "website" },
  alternates: { canonical: "https://drzaintayyab.com/research" },
};

const papers = [
  {
    date: "December 2024 · Cureus",
    title: "Incidence, Clinicopathological Features, and Outcomes of Signet Ring Colorectal Carcinoma: A Retrospective Study",
    citation: "Zubair M, Akhtar MAB, Tayyab Z, et al. Cureus. 2024;16(12):e74916. Published December 1, 2024. Zain Tayyab is listed as the third author.",
    doi: "https://doi.org/10.7759/cureus.74916",
    pubmed: "https://pubmed.ncbi.nlm.nih.gov/39742196/",
  },
  {
    date: "July 2024 · Cureus",
    title: "Performing Routine Appendectomy in Mucinous Borderline Ovarian Tumours: An Experience of 15 Years From a Cancer Centre",
    citation: "Habib M, Azam Khalil K, Tayyab Z, et al. Cureus. 2024;16(7):e65580. Published July 28, 2024. Zain Tayyab is listed as the third author.",
    doi: "https://doi.org/10.7759/cureus.65580",
    pubmed: "https://pubmed.ncbi.nlm.nih.gov/39192897/",
  },
];

export default function Research() {
  return (
    <Shell>
      <main>
        <PageHero
          eyebrow="Academic work"
          title="Research & publications"
          lead="Selected peer-reviewed publications co-authored by Dr. Zain Tayyab Abbas, with links to their indexed records."
        />
        <section className="section section-white">
          <div className="container">
            <p className="large-copy">
              The professional CV also lists research topics involving breast cancer, colorectal and small bowel tumours, neuroendocrine tumours, ovarian tumours, surgical site infection, appendectomy, gallstone disease and laparoscopic versus open cholecystectomy. The publications below have been checked against their PubMed records.
            </p>
          </div>
          <div className="container papers">
            {papers.map((paper, i) => (
              <article className="paper" key={paper.doi}>
                <span className="clinic-index">PUBLICATION 0{i + 1} · {paper.date}</span>
                <h2>{paper.title}</h2>
                <p>{paper.citation}</p>
                <a className="under-link" href={paper.pubmed} target="_blank" rel="noreferrer">View PubMed record ↗</a>
                <p><a className="under-link" href={paper.doi} target="_blank" rel="noreferrer">View DOI / journal publication ↗</a></p>
              </article>
            ))}
          </div>
          <div className="container small-note">
            Publication titles, dates, journal details and author order are taken from the linked PubMed records. Please use those records for the definitive citation and full author list.
          </div>
        </section>
        <CTA />
      </main>
    </Shell>
  );
}