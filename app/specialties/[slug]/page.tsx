import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, PageHero, CTA } from "../../components";

type FAQ = [string, string];
type Service = {
  title: string; short: string; intro: string; context: string;
  topics: [string, string][]; preparation: string[];
  uniqueTitle: string; uniqueText: string; related: string[]; sources?: [string, string][];
  faqs: FAQ[];
};

const services: Record<string, Service> = {
  "surgical-oncology": {
    title: "Surgical Oncology",
    short: "Surgical oncologist consultation in Lahore for cancer-related assessment, pathology and imaging review, and discussion of surgical treatment options",
    intro: "A surgical oncology consultation helps patients understand whether an operation may form part of their cancer care. Dr. Zain Tayyab Abbas provides Surgical Oncology consultation in Lahore. Patients may seek an opinion after a cancer diagnosis, an abnormal biopsy, a scan finding or a referral for specialist review. The consultation brings together the diagnosis, histopathology, imaging, previous treatment and general health before discussing appropriate next steps. Not every cancer requires surgery, and an operation is not suitable for every patient.",
    context: "Dr. Zain Tayyab Abbas provides surgical oncology consultation in Lahore. Patients can discuss a confirmed cancer diagnosis, an abnormal biopsy or a referral for a surgical opinion. The consultation focuses on understanding the cancer type and location, reviewing available reports and scans, and explaining whether surgery may have a role alongside other treatments. The right plan depends on each patient's diagnosis and overall health.",
    topics: [
      ["What happens during a surgical oncology consultation?", "The surgeon reviews the reason for referral, symptoms, biopsy or histopathology results, imaging, previous operations and any cancer treatment already received. The consultation helps clarify the diagnosis and identify whether surgery, further tests, another specialist opinion or a multidisciplinary discussion may be appropriate."],
      ["How cancer surgery fits into the wider treatment plan", "Surgery is one type of cancer treatment and is most often used for selected solid tumours that can be treated locally. Some patients may also need chemotherapy, radiotherapy, targeted treatment, immunotherapy or other care. The sequence depends on the cancer type, site, stage, pathology and the patient's overall health. Coordination with medical oncology, radiation oncology, radiology and pathology may be important."],
      ["Breast, gastrointestinal and hepatobiliary cancer assessment", "Patients referred with breast, gastrointestinal or hepatobiliary cancer can bring biopsy reports, endoscopy or colonoscopy findings, imaging and previous treatment summaries for review. The consultation can help clarify the diagnosis and whether a surgical opinion or another specialist referral is appropriate."],
      ["Understanding pathology, staging and imaging", "A pathology report helps identify the type of cancer and may include features that influence treatment decisions. Imaging such as CT, MRI, ultrasound or PET may help assess the location and extent of disease, depending on the cancer. A scan or biopsy should not be interpreted in isolation; the clinical history, examination and specialist review all contribute to treatment planning."],
      ["When surgery may not be the first step", "Some cancers are treated initially with medicines or radiotherapy, while others may need surgery first or a combination of treatments. In some situations, an operation may not offer a benefit or may carry unacceptable risk. The treating team should explain the purpose of any proposed operation, reasonable alternatives and how the recommendation relates to the patient's own results."],
      ["Preparing for surgery and recovery discussions", "If an operation is being considered, the team may discuss the intended procedure, anaesthesia, possible risks, expected hospital stay, recovery, wound care and follow-up. Risks vary with the operation and the patient's health. Patients should receive specific pre-operative and discharge instructions from their treating team."]
    ],
    preparation: [
      "Biopsy or histopathology reports, including any addendum or immunohistochemistry results",
      "CT, MRI, ultrasound or PET scan reports and the original images where available",
      "Endoscopy, colonoscopy or other procedure reports relevant to the diagnosis",
      "Previous operation notes, discharge summaries and cancer treatment records",
      "Current medicines, allergies and relevant medical history",
      "Referral letter, oncology summary and a written list of questions, if available"
    ],
    uniqueTitle: "Surgical oncology consultation in Lahore: bring the complete diagnostic record",
    uniqueText: "Cancer decisions are rarely based on one report alone. The biopsy identifies tissue findings, imaging helps assess the extent and location of disease, and previous treatment records explain what has already been tried. Bringing the original reports and images can help the surgeon review the case in context. If some documents are missing, contact the clinic before the appointment to ask which records would be most useful. Do not delay urgent medical care while collecting paperwork.",
    related: ["breast-cancer-consultation", "colorectal-cancer-consultation", "endocrine-surgery", "general-surgery", "clinics"],
    sources: [
      ["National Cancer Institute: Surgery to Treat Cancer", "https://www.cancer.gov/about-cancer/treatment/types/surgery"],
      ["Shaukat Khanum Memorial Cancer Hospital: Surgical Oncology, Lahore", "https://shaukatkhanum.org.pk/clinical-services/surgical-oncology-at-skmchrc-lahore/"]
    ],
    faqs: [
      ["What does a surgical oncologist do?", "A surgical oncologist assesses cancers where surgery may be part of treatment and discusses the role of an operation within the wider cancer care plan. The recommendation depends on the cancer type, site, stage, pathology, imaging and the patient's health."],
      ["When should I book a surgical oncology consultation in Lahore?", "A consultation may be useful after a cancer diagnosis, an abnormal biopsy or a referral for a surgical opinion. Contact the clinic to confirm the current appointment schedule and bring the available diagnostic records."],
      ["Does every cancer patient need surgery?", "No. Some cancers are treated with medicines or radiotherapy, some with surgery, and others with a combination of treatments. The appropriate plan depends on the individual diagnosis and clinical assessment."],
      ["Can I book an appointment before my biopsy report is ready?", "You can contact the clinic to ask whether an appointment is appropriate before the report is available. If a biopsy has already been performed, bring the report when you receive it."],
      ["Which reports should I bring to a surgical oncologist?", "Bring biopsy or histopathology reports, scan reports and images, endoscopy or colonoscopy reports if relevant, previous operation notes, treatment summaries, current medicines and referral letters."],
      ["Will the surgeon review my CT or MRI images?", "Bring both the written radiology report and the original images or access to the imaging portal, if available. The surgeon can advise whether the material is sufficient or whether further review is needed."],
      ["Does surgical oncology treatment involve chemotherapy or radiotherapy?", "Surgical oncology focuses on the role of surgery. Some patients also need medical or radiation oncology input, and the treatment sequence is planned according to the cancer type and stage."],
      ["Can I get a second opinion about a proposed cancer operation?", "You may request a consultation to review the diagnosis, pathology, imaging and proposed treatment. Bring the original records and details of any treatment already received."],
      ["What questions should I ask before cancer surgery?", "Ask about the goal of the operation, expected benefits, important risks, alternatives, whether other treatments are needed before or after surgery, recovery and follow-up."],
      ["Where can I arrange a surgical oncology consultation in Lahore?", "Contact the clinic on WhatsApp at +92 333 4707345 to confirm availability and timings at Iqraa Medical Complex, Johar Town, or Tayyab Medical & Dental Complex, Valencia Town."]
    ]
  },

  "breast-cancer-consultation": {
    title: "Breast Cancer Consultation and Surgery",
    short: "Consult Dr. Zain Tayyab Abbas in Lahore for breast cancer assessment, biopsy review, surgical planning and selected breast cancer procedures in hospital settings.",
    intro: "Dr. Zain Tayyab Abbas provides breast cancer-related surgical consultation in Lahore and performs selected breast cancer procedures in appropriate hospital settings, depending on each patient's diagnosis and treatment needs. Patients may seek assessment for a new breast lump, abnormal breast imaging, a biopsy result or a confirmed breast cancer diagnosis. A consultation may include review of examination findings, ultrasound or mammogram reports, histopathology and previous treatment records. A breast lump does not automatically mean cancer, and the next step depends on clinical assessment.",
    context: "Dr. Zain Tayyab Abbas provides breast cancer assessment, surgical treatment planning and selected breast cancer operations in Lahore. Depending on the case, surgery is arranged at an appropriate hospital; the hospital is selected according to the procedure, available facilities and the patient's clinical needs. His confirmed breast procedure scope includes lumpectomy, mastectomy, breast biopsy, lymph node surgery, oncoplastic surgery and breast reconstruction. Not every procedure is suitable for every patient, and some treatment plans require input from other cancer specialists.",
    topics: [
      ["Breast lump and abnormal breast findings", "A new lump, thickening, nipple change, nipple discharge or change in the skin of the breast should be assessed by a qualified healthcare professional. Many breast changes are not cancer, but symptoms alone cannot reliably identify the cause. Assessment may include medical history, clinical examination and imaging such as ultrasound or diagnostic mammography, depending on the person's age and presentation."],
      ["Breast imaging, biopsy and diagnosis", "Ultrasound, mammography and, in selected situations, MRI can help assess an abnormal area. If imaging or examination identifies a finding that needs tissue diagnosis, a biopsy may be recommended. The type of biopsy depends on the location and features of the finding. A pathologist examines the sample and issues a report. Imaging and biopsy results should be interpreted together with the clinical examination."],
      ["Understanding breast pathology and biomarkers", "If cancer is diagnosed, the pathology report helps identify the cancer type and relevant features. Testing may include oestrogen receptor (ER), progesterone receptor (PR) and HER2; other markers may be considered in selected cases. These findings, together with tumour size, grade, lymph node status and stage, help the cancer team discuss treatment options. Bring the full pathology report, including any additional test results."],
      ["Breast cancer surgery procedures", "Depending on the diagnosis and treatment plan, Dr. Zain's confirmed breast surgery scope includes breast-conserving surgery (lumpectomy), mastectomy, breast biopsy, lymph node surgery, oncoplastic breast surgery and breast reconstruction. The procedure recommended for an individual patient depends on the tumour, imaging and pathology findings, stage, general health and the wider treatment plan. The surgeon should explain the purpose, expected benefits, risks and alternatives before a decision is made."],
      ["Breast-conserving surgery and mastectomy", "Lumpectomy removes the cancer with a margin of surrounding tissue while preserving much of the breast. Mastectomy removes breast tissue and may be considered when breast conservation is not appropriate or when other clinical factors support it. For suitable patients, breast-conserving surgery is commonly followed by radiotherapy. Neither operation is automatically right for everyone; the choice should reflect the diagnosis, clinical evidence and the patient's informed preferences."],
      ["Lymph node surgery and assessment", "Lymph nodes in the armpit may be assessed as part of breast cancer staging. Depending on the findings and treatment plan, this may involve sentinel lymph node biopsy or other axillary lymph node surgery. The extent of lymph node surgery is individualised; not every patient needs the same procedure. Discuss potential benefits and risks, including arm swelling (lymphoedema), discomfort and changes in shoulder movement."],
      ["Oncoplastic breast surgery and reconstruction", "Oncoplastic breast surgery combines cancer removal with techniques intended to help preserve or restore breast shape when clinically appropriate. Breast reconstruction may be considered at the time of mastectomy or later. The suitable approach depends on the cancer treatment plan, the patient's health and preferences, and the reconstructive options available at the treating hospital. The surgeon should explain whether reconstruction is appropriate and whether another specialist should be involved."],
      ["Hospital-based breast surgery in Lahore", "Breast cancer operations are performed in an appropriately equipped hospital rather than an ordinary outpatient consultation room. Dr. Zain's hospital arrangement may vary according to the case. The selected hospital should have facilities appropriate to the planned procedure, including operating theatre, anaesthesia and postoperative support. Patients should confirm the hospital, admission arrangements, expected stay and follow-up plan before surgery."],
      ["Multidisciplinary breast cancer care", "Breast cancer treatment may involve more than one specialty. Depending on the diagnosis, the care team may include a surgical oncologist, medical oncologist, radiation oncologist, radiologist, pathologist and reconstructive specialist. Surgery may be one part of treatment rather than the only treatment. The sequence is planned according to the patient's clinical findings, available evidence and preferences."],
      ["Recovery and follow-up after breast surgery", "Recovery varies with the operation, lymph node procedure, reconstruction, general health and any additional treatment. The surgical team should provide individual instructions for wound care, activity, medication, drains if used, arm movement and follow-up. Fever, increasing redness, worsening swelling, unusual wound discharge or rapidly worsening pain should be reported promptly to the treating team."]
    ],
    preparation: [
      "Breast ultrasound, mammogram or MRI reports and original images, if available",
      "Core needle biopsy, fine needle aspiration or surgical biopsy report",
      "Full histopathology report and ER, PR or HER2 results, if performed",
      "Previous breast or lymph node operation notes and discharge summaries",
      "Records of chemotherapy, radiotherapy, hormone therapy or other treatment, if applicable",
      "Current medicines, allergies, relevant medical history and referral letter",
      "Any previous surgical recommendation and the name of the proposed hospital, if already discussed"
    ],
    uniqueTitle: "Planning breast cancer surgery around the individual diagnosis",
    uniqueText: "A breast operation should be planned using the clinical examination, breast imaging, pathology and the patient's overall health. The consultation should clarify whether the aim is diagnosis, cancer removal, lymph node assessment, breast reshaping or reconstruction. If surgery is recommended, ask which hospital will be used, why the proposed procedure is suitable, what other treatments may be needed and how recovery will be supported. Hospital arrangements can differ between cases, so confirm the location and admission details directly with the clinic.",
    related: ["surgical-oncology", "general-surgery", "clinics"],
    sources: [
      ["National Cancer Institute: How Breast Cancer Is Diagnosed", "https://www.cancer.gov/types/breast/diagnosis"],
      ["National Cancer Institute: Breast Cancer Treatment (PDQ)", "https://www.cancer.gov/types/breast/hp/breast-treatment-pdq"],
      ["National Cancer Institute: Breast Cancer Surgery", "https://www.cancer.gov/types/breast/treatment/surgery"],
      ["World Health Organization: Breast Cancer Fact Sheet", "https://www.who.int/news-room/fact-sheets/detail/breast-Cancer"]
    ],
    faqs: [
      ["When should a breast lump be checked?", "A new, persistent or changing breast lump should be assessed by a qualified healthcare professional. The need for imaging or biopsy depends on the clinical examination, age, medical history and other findings."],
      ["Does every breast lump mean cancer?", "No. Many breast lumps and breast changes are benign. Examination and appropriate investigations are needed to identify the cause; symptoms or touch alone cannot confirm or rule out cancer."],
      ["Which tests are used to assess a breast lump?", "Assessment may include a clinical breast examination, ultrasound and diagnostic mammography. MRI or a biopsy may be recommended in selected cases depending on the findings."],
      ["What breast cancer surgery procedures does Dr. Zain perform?", "His confirmed procedure scope includes lumpectomy, mastectomy, breast biopsy, lymph node surgery, oncoplastic surgery and breast reconstruction. The procedure offered in an individual case depends on the diagnosis, clinical suitability and treatment plan."],
      ["Is lumpectomy better than mastectomy?", "Neither procedure is universally better. For appropriately selected patients, breast-conserving surgery followed by radiotherapy can provide outcomes comparable to mastectomy. Individual suitability must be assessed by the treating team."],
      ["Is lymph node surgery required for every breast cancer patient?", "No. Lymph node assessment and surgery depend on the cancer findings, stage and treatment plan. Some patients may need sentinel lymph node biopsy or another axillary procedure, while others may not need the same intervention."],
      ["What is oncoplastic breast surgery?", "Oncoplastic breast surgery combines removal of cancer with breast-shaping techniques when appropriate. Whether it is suitable depends on the tumour, planned cancer treatment, breast anatomy and the patient's preferences."],
      ["Can breast reconstruction be performed after mastectomy?", "Breast reconstruction may be considered at the time of mastectomy or later. The appropriate approach depends on the cancer treatment plan, general health, available hospital services and the patient's preferences."],
      ["Where does Dr. Zain perform breast cancer surgery in Lahore?", "Hospital arrangements vary according to the case and the procedure required. Contact the clinic to confirm the proposed hospital, facilities, admission arrangements and appointment details before surgery."],
      ["Which reports should I bring to a breast cancer consultation?", "Bring breast ultrasound, mammography or MRI reports and images, biopsy and histopathology reports, ER, PR and HER2 results if performed, previous treatment records, current medicines and relevant medical history."],
      ["How can I arrange a breast cancer consultation in Lahore?", "Contact the clinic on WhatsApp at +92 333 4707345 to confirm the current schedule, appointment availability and location at Iqraa Medical Complex, Johar Town, or Tayyab Medical & Dental Complex, Valencia Town."]
    ]
  },

  "colorectal-cancer-consultation": {
    title: "Colorectal Cancer Surgical Consultation",
    short: "Colorectal cancer surgical consultation in Lahore with Dr. Zain Tayyab Abbas. Review colonoscopy, biopsy, histopathology and staging scans to discuss whether surgery may form part of your care.",
    intro: "A colorectal cancer consultation helps patients understand a diagnosis affecting the colon or rectum and review whether surgery may be part of the treatment plan. Dr. Zain Tayyab Abbas provides surgical oncology consultation in Lahore for patients seeking review of colon or rectal cancer reports, biopsy findings and imaging. The discussion may cover the location of the tumour, stage, previous treatment, general health and whether further specialist input is needed. Not every colorectal cancer follows the same treatment pathway, and an operation is not suitable or necessary in every case.",
    context: "Dr. Zain Tayyab Abbas provides surgical oncology consultation in Lahore for patients seeking an opinion about colon or rectal cancer. The consultation reviews colonoscopy findings, biopsy and histopathology, staging scans, symptoms and previous treatment. Patients can discuss whether an operation may form part of their care, what further assessment may be needed and whether input from other cancer specialists is appropriate.",
    topics: [
      ["Understanding colon and rectal cancer investigations", "Symptoms that should be assessed include blood in the stool, a persistent change in bowel habits such as diarrhoea or constipation, ongoing abdominal discomfort, unexplained weight loss, persistent fatigue or iron-deficiency anaemia. These symptoms can have causes other than cancer, but they should not be ignored or self-diagnosed. Assessment may include a review of medical and family history, clinical examination, colonoscopy or sigmoidoscopy and biopsy for histopathology. CT, pelvic MRI or other imaging may then be used to assess the location and extent of disease. The tests needed for colon cancer may differ from those used for rectal cancer, so the treating team should explain which reports are relevant."],
      ["How the cancer stage influences treatment planning", "Treatment planning considers the tumour's site, depth, lymph node involvement, whether disease has spread elsewhere, pathology findings and the patient's overall health. Rectal cancer may require pelvic MRI and, in some cases, chemotherapy or radiotherapy before surgery. Some colon cancers are treated with surgery first, while other situations require a different sequence. A multidisciplinary team may include surgical, medical and radiation oncology, radiology and pathology specialists."],
      ["When colorectal surgery may be considered", "Surgery may be discussed when a tumour can be removed safely and an operation is expected to form a useful part of treatment. The procedure depends on whether the cancer is in the colon or rectum, its location and extent, previous treatment and the patient's health. Some patients may need treatment before surgery, while selected cases may be managed with other approaches. The surgeon should explain the purpose, likely benefits, risks and alternatives for the individual case."],
      ["Bowel resection and anastomosis", "A bowel resection removes a section of bowel containing disease, along with surrounding tissue and lymph nodes when indicated. In some operations, the remaining bowel ends are joined together; this connection is called an anastomosis. Whether it is safe to create an anastomosis depends on the operation, blood supply, bowel condition, infection or obstruction, previous treatment and the patient's overall health. The surgeon should discuss procedure-specific risks, including the possibility of a leak."],
      ["Understanding a stoma", "A stoma is an opening created surgically to allow stool to leave the body into a pouch. Depending on the operation and clinical circumstances, it may be temporary or permanent. Some patients with colorectal cancer do not need a stoma, while others may need one to protect a bowel connection or because of the location and extent of disease. The possibility should be discussed before surgery whenever it can be anticipated."],
      ["Minimally invasive and open colorectal surgery", "Some colorectal operations can be performed using laparoscopic or other minimally invasive techniques, while others require an open approach. The choice depends on tumour location, disease extent, previous operations, anatomy, patient fitness and surgical judgement. A minimally invasive approach is not automatically appropriate for every patient, and the operation may need to be changed to an open approach if that is safer."],
      ["Follow-up after colorectal cancer treatment", "After treatment, follow-up may include clinical review, blood tests, imaging or colonoscopy at intervals determined by the diagnosis and treatment plan. The purpose is to monitor recovery, check for recurrence and identify any longer-term effects. The treating team should provide an individual surveillance schedule rather than relying on a general timetable."]
    ],
    preparation: [
      "Colonoscopy or sigmoidoscopy report, including photographs if available",
      "Biopsy and complete histopathology reports, including any additional testing",
      "CT, pelvic MRI or other staging scan reports and original images",
      "Previous operation notes, discharge summaries and stoma records, if applicable",
      "Details of chemotherapy, radiotherapy or other cancer treatment already received",
      "Current medicines, allergies, relevant medical history and referral letter"
    ],
    uniqueTitle: "Why colonoscopy, pathology and staging scans should be reviewed together",
    uniqueText: "The colonoscopy report describes where the abnormal area was seen, the biopsy report identifies what was found in the sampled tissue, and staging scans help assess the extent of disease. Each document answers a different question. Bring the original reports and images where possible, including pelvic MRI for rectal cancer if it has been performed. If some results are pending, contact the clinic to ask whether to attend with the records already available.",
    related: ["surgical-oncology", "breast-cancer-consultation", "general-surgery", "laparoscopic-surgery", "clinics"],
    sources: [
      ["World Health Organization: Colorectal Cancer", "https://www.who.int/news-room/fact-sheets/detail/colorectal-cancer/"],
      ["National Cancer Institute: Colon Cancer Treatment (Patient Version)", "https://www.cancer.gov/types/colorectal/patient/colon-treatment-pdq"],
      ["National Cancer Institute: Rectal Cancer Treatment (Patient Version)", "https://www.cancer.gov/types/colorectal/patient/rectal-treatment-pdq"]
    ],
    faqs: [
      ["What is colorectal cancer?", "Colorectal cancer is cancer that begins in the colon or rectum. The exact location, pathology and stage help determine which treatment options may be considered."],
      ["What symptoms should be assessed?", "Symptoms can include blood in the stool, a persistent change in bowel habits, abdominal discomfort, unexplained weight loss or anaemia. These symptoms can have causes other than cancer, but persistent or concerning changes should be assessed by a healthcare professional."],
      ["How is colorectal cancer diagnosed?", "Assessment may include colonoscopy or sigmoidoscopy, biopsy and histopathology. CT, MRI or other imaging may be used to assess the extent of disease, depending on the cancer location and clinical situation."],
      ["What is the difference between colon cancer and rectal cancer?", "Colon cancer starts in the colon, while rectal cancer starts in the rectum. Their investigations and treatment sequences can differ, particularly because rectal cancer may require pelvic MRI and treatment before surgery in selected cases."],
      ["Does every colorectal cancer patient need surgery?", "No. Treatment depends on the cancer's location, stage, biology and the patient's health. Some patients need surgery, some receive chemotherapy or radiotherapy before or instead of an operation, and some need a combination of treatments."],
      ["What is a bowel anastomosis?", "A bowel anastomosis is a surgical connection between two sections of bowel, sometimes created after a diseased segment is removed. Whether it is appropriate depends on the operation and the patient's condition."],
      ["Will I need a stoma after colorectal surgery?", "Not everyone needs a stoma. The possibility depends on the tumour's location, the operation, safety considerations and the patient's condition. If a stoma may be needed, the surgical team should explain whether it is expected to be temporary or permanent."],
      ["Can colorectal cancer surgery be performed laparoscopically?", "Some colorectal operations can be performed laparoscopically, but this is not suitable for every patient or tumour. The approach depends on disease extent, anatomy, previous surgery, patient fitness and the surgeon's assessment."],
      ["What reports should I bring to a colorectal cancer consultation?", "Bring the colonoscopy report, biopsy and histopathology, CT or MRI reports and images, previous treatment records, operation notes, current medicines and referral letter if available."],
      ["How can I arrange a colorectal cancer consultation in Lahore?", "Contact the clinic on WhatsApp at +92 333 4707345 to confirm the current schedule, appointment availability and location at Iqraa Medical Complex, Johar Town, or Tayyab Medical & Dental Complex, Valencia Town."]
    ]
  },

  "endocrine-surgery": {
    title: "Endocrine Surgeon in Lahore",
    short: "Endocrine surgery consultation in Lahore with Dr. Zain Tayyab Abbas for thyroid nodules, goitre, thyroid cancer and selected parathyroid or adrenal concerns. Contact the clinic to confirm appointment suitability.",
    intro: "Dr. Zain Tayyab Abbas provides endocrine surgery consultation in Lahore, with a primary focus on thyroid surgery and thyroid cancer surgery assessment. Patients may seek an opinion for a thyroid nodule, goitre, suspicious biopsy or confirmed thyroid cancer. The page also explains assessment pathways for selected parathyroid, hyperparathyroidism, adrenal gland and endocrine tumour concerns. The consultation reviews symptoms, examination findings, relevant blood tests, ultrasound or other imaging, and cytology or pathology reports where available. Whether a specific operation is appropriate or within the clinic scope is confirmed after review of the individual case.",
    context: "This endocrine surgery page focuses on thyroid conditions for which a surgical opinion may be appropriate, including selected thyroid nodules, goitre and confirmed or suspected thyroid cancer. Many thyroid nodules do not require an operation. The decision to monitor, investigate further or discuss surgery depends on the ultrasound appearance, biopsy findings when indicated, symptoms, thyroid function and the patient's overall clinical picture.",
    topics: [
      ["Thyroid assessment: nodules, goitre and abnormal test results", "A thyroid assessment may include a neck examination, thyroid function blood tests such as TSH and thyroid hormone levels, and a thyroid ultrasound. If the ultrasound or clinical findings indicate that more information is needed, a fine needle aspiration biopsy may be recommended. The decision to biopsy or monitor a nodule depends on its ultrasound features, size, history and clinical context. A blood test or physical examination alone cannot reliably determine whether every thyroid nodule is cancerous."],
      ["Understanding thyroid surgery options", "Thyroid surgery may be considered for selected nodules that are suspicious for cancer, confirmed thyroid cancer, an enlarged thyroid causing pressure or swallowing symptoms, or certain causes of overactive thyroid function. Some nodules can instead be monitored or managed without surgery. The type and extent of any operation depend on the diagnosis, imaging, biopsy findings, thyroid function, patient preferences and the treating team's assessment."],
      ["Parathyroid conditions and calcium imbalance", "The parathyroid glands are small glands near the thyroid that help regulate calcium through parathyroid hormone (PTH). When a parathyroid disorder is suspected, assessment may include blood calcium, PTH, kidney function, vitamin D and, in selected cases, urine calcium testing. The results need to be interpreted together because several conditions can affect calcium or PTH levels."],
      ["When a parathyroid surgical opinion may be needed", "A confirmed diagnosis of primary hyperparathyroidism may warrant discussion with an experienced specialist, particularly when there are symptoms or effects on the kidneys or bones. Ultrasound or other localisation scans may be used to help plan an operation after the biochemical diagnosis has been established; imaging alone does not diagnose hyperparathyroidism. Whether parathyroid surgery is appropriate is an individual decision based on clinical and laboratory findings."],
    ],
    preparation: [
      "Thyroid function tests, including TSH and other results if performed",
      "Thyroid or neck ultrasound report and the actual images",
      "Fine needle aspiration (FNA) or histopathology report, if available",
      "Blood calcium, PTH, vitamin D and kidney function results, if tested",
      "Any urine calcium, sestamibi or other parathyroid scan reports, if performed",
      "Previous specialist letters, medical history and a current list of medicines and supplements"
    ],
    uniqueTitle: "Preparing for an endocrine surgery consultation in Lahore",
    uniqueText: "For thyroid concerns, bring the ultrasound report and images together with thyroid blood tests and any FNA result. For a possible parathyroid condition, bring the calcium and PTH results and any additional tests already requested by your treating doctor. These investigations answer different questions: blood tests help establish the biochemical picture, while imaging may help locate a gland when an operation is being planned. Do not arrange or repeat tests solely because they are listed here; the treating clinician will advise which investigations are relevant to your situation.",
    related: ["thyroid-cancer-information", "surgical-oncology", "general-surgery", "clinics"],
    sources: [
      ["American Thyroid Association: Thyroid Nodules", "https://www.thyroid.org/thyroid-nodules/"],
      ["American Thyroid Association: Thyroid Surgery", "https://www.thyroid.org/thyroid-surgery/"],
      ["American Association of Endocrine Surgeons: Hyperparathyroidism Diagnosis", "https://endocrinediseases.org/parathyroid/hyperparathyroidism-diagnosis/"],
      ["NICE: Primary Hyperparathyroidism - Recommendations", "https://www.nice.org.uk/guidance/ng132/chapter/Recommendations"]
    ],
    faqs: [
      ["What is discussed during an endocrine surgery consultation?", "A surgical opinion may involve reviewing thyroid or parathyroid symptoms, examination findings, blood tests, ultrasound and biopsy results. Contact the clinic first to confirm whether the specific concern falls within its current consultation scope."],
      ["When should I see an endocrine surgeon for a thyroid nodule?", "A specialist opinion may be appropriate when a thyroid nodule is growing, has concerning ultrasound or biopsy findings, causes pressure symptoms, or has been referred for surgical assessment. Many thyroid nodules do not need surgery."],
      ["Does every thyroid nodule need an operation?", "No. Many thyroid nodules are monitored rather than removed. The decision depends on ultrasound features, size, symptoms, biopsy findings when indicated and the overall clinical picture."],
      ["Which tests are useful before a thyroid surgery consultation?", "Useful existing records may include thyroid function tests, a thyroid ultrasound report and images, and a fine needle aspiration or pathology report if one has been performed. The doctor will decide whether any further tests are needed."],
      ["What is a fine needle aspiration biopsy of the thyroid?", "Fine needle aspiration (FNA) uses a thin needle to collect cells from a thyroid nodule for laboratory examination. Whether it is recommended depends on the nodule's ultrasound appearance, size and clinical context."],
      ["What is the difference between the thyroid and parathyroid glands?", "The thyroid produces hormones that help regulate metabolism, while the parathyroid glands produce parathyroid hormone, which helps regulate calcium levels. They are separate glands with different functions."],
      ["What tests help assess a parathyroid problem?", "Assessment may include blood calcium, parathyroid hormone (PTH), kidney function and vitamin D testing. A clinician may request urine calcium or localisation imaging in selected cases, depending on the initial findings."],
      ["Does an abnormal calcium result always mean I need parathyroid surgery?", "No. An abnormal calcium result needs clinical interpretation and may have several causes. A diagnosis is based on the appropriate combination of blood and other investigations, medical history and specialist assessment."],
      ["Can thyroid surgery be considered for a goitre?", "Thyroid surgery may be discussed when an enlarged thyroid causes pressure, difficulty swallowing or breathing, or other clinically significant problems. The need for surgery depends on the cause, symptoms and investigation results."],
      ["How do I book an endocrine surgery consultation in Lahore?", "Contact the clinic on WhatsApp at +92 333 4707345 to confirm the current appointment schedule and location. Consultations are listed at Iqraa Medical Complex in Johar Town and Tayyab Medical & Dental Complex in Valencia Town; confirm timings before travelling."]
    ]
  },
  "general-surgery": {
    title: "General Surgeon Consultation",
    short: "Looking for a general surgeon in Lahore? Consult Dr. Zain Tayyab Abbas for assessment of hernia, gallbladder, appendix and abdominal concerns. Contact the clinic to confirm appointments.",
    intro: "Dr. Zain Tayyab Abbas offers general surgery consultation in Lahore for patients who need a surgeon’s assessment of abdominal, digestive system, abdominal wall or soft-tissue concerns. Patients may seek an opinion about a suspected hernia, gallbladder or appendix problem, persistent abdominal symptoms, a surgical wound or a referral for surgical review. The consultation brings together symptoms, medical history, examination findings and available investigations to explain the likely next steps, including whether further tests, monitoring, a surgical opinion or referral to another specialist is appropriate. The right plan depends on the individual findings.",
    context: "A general surgery consultation is an opportunity to have a surgical concern assessed and understand the next step. Dr. Zain reviews the patient's history, symptoms, examination findings and available reports. Common reasons for seeking an opinion include a possible hernia, gallstones or gallbladder symptoms, suspected appendicitis, abdominal complaints and wound-related concerns. This page describes consultation and assessment; it does not claim that every listed condition or operation is a procedure personally performed by the doctor.",
    topics: [
      ["Abdominal and digestive surgical concerns", "Abdominal pain, swelling, vomiting and changes in bowel habits can have many causes, some of which are not surgical. Assessment begins with the history and examination and may include blood tests, ultrasound, CT or other investigations. The urgency and next steps depend on the symptoms and findings. Sudden severe or rapidly worsening symptoms should be assessed urgently rather than waiting for a routine appointment."],
      ["Hernia assessment and treatment discussion", "A hernia occurs when tissue pushes through a weak area in the surrounding muscle or connective tissue. It may appear as a bulge that becomes more noticeable when standing, coughing or straining. Assessment considers the hernia's location, size, symptoms, examination findings and the patient's health. Some hernias may be monitored, while others may need repair. A suddenly painful, firm or stuck bulge, particularly with vomiting or abdominal swelling, needs urgent medical assessment."],
      ["Gallbladder and gallstone concerns", "Gallstones may be found incidentally or cause episodes of abdominal pain. Ultrasound is commonly used to look for gallstones, and blood tests may be requested when inflammation or bile duct problems are suspected. Not every gallstone requires surgery. If symptoms or complications make treatment necessary, the surgeon can discuss the options and whether gallbladder removal may be appropriate. Severe pain, fever, repeated vomiting or yellowing of the skin or eyes requires urgent medical assessment."],
      ["Appendix and suspected appendicitis", "Appendicitis can cause abdominal pain that may worsen and move towards the lower right side, although symptoms vary and other conditions can cause similar pain. Assessment may include examination, blood tests and imaging. Suspected appendicitis needs prompt medical evaluation because delay can lead to complications. Severe or worsening abdominal pain should not wait for a routine clinic appointment."],
      ["Wound care and post-operative review", "A surgical wound should be assessed in the context of the operation and stage of healing. Increasing redness, swelling, worsening pain, discharge, fever or wound separation may indicate a problem and should be reviewed promptly. Post-operative advice about dressing changes, bathing, activity and follow-up depends on the procedure and the treating team's instructions."],
      ["Open and minimally invasive surgical approaches", "Some general surgical procedures may be performed laparoscopically, while others require an open operation. The approach depends on the condition, anatomy, previous surgery, inflammation, patient health and operative findings. A minimally invasive approach is not suitable in every case, and the safest plan should take priority over incision size."],
      ["Elective and emergency surgical assessment", "Some conditions can be assessed in a planned clinic appointment, while others need urgent or emergency care. Severe or rapidly worsening abdominal pain, persistent vomiting, fainting, significant bleeding, fever with worsening abdominal symptoms, or a painful hernia that cannot be reduced are warning signs. If these occur, seek urgent medical care instead of waiting for a scheduled consultation."]
    ],
    preparation: [
      "Previous consultation notes, referral letters and hospital discharge summaries",
      "Ultrasound, CT or other relevant imaging reports and original images",
      "Blood test results and other investigations already performed",
      "Previous operation notes and details of any implants or mesh, if applicable",
      "Current medicines, supplements, allergies and relevant medical conditions",
      "A short note describing symptoms, when they started and what makes them better or worse"
    ],
    uniqueTitle: "When a general surgery concern needs urgent attention",
    uniqueText: "Some symptoms should not wait for a routine appointment. Seek urgent medical assessment for sudden severe or rapidly worsening abdominal pain, persistent vomiting, fainting, significant bleeding, fever with worsening abdominal symptoms, or a hernia bulge that becomes painful, firm or stuck. Yellowing of the eyes or skin with abdominal pain also needs prompt assessment. This page cannot determine the cause of symptoms or replace emergency evaluation.",
    related: ["laparoscopic-surgery", "hernia-information", "gallbladder-surgery-information", "surgical-oncology", "endocrine-surgery", "clinics"],
    sources: [
      ["NHS: Appendicitis", "https://www.nhs.uk/conditions/appendicitis/"],
      ["NHS: Gallstones", "https://www.nhs.uk/conditions/gallstones/"],
      ["NHS: Hernia", "https://www.nhs.uk/conditions/hernia/"]
    ],
    faqs: [
      ["What conditions does a general surgeon assess?", "General surgery covers a range of conditions involving the abdomen, digestive system, abdominal wall and soft tissues. The exact scope of an appointment depends on the symptoms, examination and referral."],
      ["When should abdominal pain be assessed by a surgeon?", "Persistent or worsening abdominal pain should be assessed by a healthcare professional. Sudden severe pain, pain with repeated vomiting, fainting, fever or bleeding may require urgent medical care."],
      ["What is a hernia?", "A hernia occurs when tissue pushes through a weak area in muscle or connective tissue. A clinician assesses its location, symptoms and whether monitoring or repair should be discussed."],
      ["Do all hernias need surgery?", "Not every hernia requires immediate surgery. The decision depends on the hernia type, symptoms, risk of complications and the patient's overall health. A painful stuck hernia or one associated with vomiting needs urgent assessment."],
      ["Do all gallstones require gallbladder surgery?", "No. Gallstones that cause no symptoms may not need treatment. Management depends on symptoms, complications, ultrasound findings and the patient's health."],
      ["What are the warning signs of appendicitis?", "Appendicitis may cause abdominal pain that worsens or moves to the lower right side, sometimes with nausea, vomiting or fever. Symptoms can vary, and other conditions can look similar, so suspected appendicitis needs prompt medical assessment."],
      ["What is laparotomy?", "Laparotomy is an operation that uses an incision in the abdominal wall to access the abdominal cavity. Whether it is needed depends on the condition and the safest surgical approach."],
      ["Can general surgery be performed laparoscopically?", "Some procedures, such as selected gallbladder, appendix and hernia operations, may be performed laparoscopically. Suitability depends on the diagnosis, anatomy, previous operations, patient health and surgical assessment."],
      ["What should I bring to a general surgery consultation?", "Bring previous medical notes, imaging and laboratory reports, operation records if relevant, a list of medicines and allergies, and a note of your symptoms."],
      ["How can I arrange a general surgery consultation in Lahore?", "Contact the clinic on WhatsApp at +92 333 4707345 to confirm the current schedule, appointment availability and location at Iqraa Medical Complex, Johar Town, or Tayyab Medical & Dental Complex, Valencia Town."]
    ]
  },

  "laparoscopic-surgery": {
    title: "Advanced Laparoscopic Surgery",
    short: "Advanced laparoscopic surgery consultation in Lahore with Dr. Zain Tayyab Abbas, who has fellowship training in advanced laparoscopic surgery. Discuss selected keyhole surgery options, suitability, risks and recovery.",
    intro: "Dr. Zain Tayyab Abbas provides advanced laparoscopic surgery consultation in Lahore. Also called keyhole or minimally invasive surgery, laparoscopy uses a camera and specialised instruments through small incisions to perform selected operations inside the abdomen. Dr. Zain has fellowship training in Advanced Laparoscopic Surgery. During consultation, the diagnosis, previous operations, imaging, medical history and fitness for anaesthesia are reviewed before discussing whether a laparoscopic, open or another treatment approach may be appropriate for the individual patient.",
    context: "This advanced laparoscopic surgery consultation in Lahore helps patients understand whether a minimally invasive approach may be suitable for their condition. Laparoscopy uses a camera and specialised instruments through small incisions, but the appropriate technique depends on the diagnosis, anatomy, previous abdominal operations, overall health and assessment by the surgical and anaesthesia teams. Not every patient or operation is suitable for keyhole surgery, and an open approach may be safer in some circumstances.",
    topics: [
      ["What advanced laparoscopic surgery involves", "A laparoscope is a narrow instrument with a camera and light. It is inserted through a small incision so the surgical team can view the operating area on a monitor. Additional small incisions may be used for instruments. The number and position of incisions depend on the operation. Many procedures require general anaesthesia, with the anaesthesia team assessing each patient's needs."],
      ["Conditions where a laparoscopic approach may be considered", "A minimally invasive approach is used for selected abdominal operations. Depending on the diagnosis, examples can include gallbladder removal, appendicectomy and some hernia repairs. These examples describe procedures for which laparoscopy may be considered in surgical practice; they are not a promise that every case is suitable or that a particular procedure is currently available at a specific clinic or hospital. The surgeon reviews the case and confirms the appropriate pathway."],
      ["Laparoscopic surgery compared with open surgery", "Laparoscopic surgery uses a camera and instruments through smaller incisions, while open surgery uses a larger incision to access the operative area. In suitable cases, smaller incisions may be associated with less wound discomfort, smaller scars or a shorter hospital stay. However, benefits vary and laparoscopy also has risks. Open surgery may be safer or more appropriate for some patients, and an operation may need to be changed to an open approach if this is safest during surgery."],
      ["Assessment before an operation", "The consultation considers the reason for surgery, examination findings, ultrasound or CT reports, previous abdominal operations, current medicines, allergies and other health conditions. Blood tests, anaesthesia review or additional investigations may be requested according to the planned procedure. Bring existing reports and images; do not arrange tests solely because they are mentioned here."],
      ["Recovery, risks and follow-up", "Recovery depends on the operation and the patient's health. Possible complications include bleeding, infection, injury to nearby organs or blood vessels, blood clots and complications related to general anaesthesia. Some patients may need a longer recovery or conversion to open surgery. The treating team should explain procedure-specific risks, wound care, activity restrictions, warning signs and follow-up before discharge."]
    ],
    preparation: [
      "Previous clinic notes, diagnosis and referral letters",
      "Ultrasound, CT or other relevant imaging reports and images",
      "Previous abdominal operation notes and discharge summaries, if applicable",
      "Current medicines, supplements, allergies and known medical conditions",
      "Relevant blood test results and previous anaesthesia records, if available",
      "A list of questions about the proposed operation, alternatives, risks and recovery"
    ],
    uniqueTitle: "Choosing the right surgical approach matters more than incision size",
    uniqueText: "A keyhole approach is not automatically the best option for every patient. The decision should account for the condition being treated, previous surgery, anatomy, other health conditions and the safest way to complete the operation. Ask the surgeon why a laparoscopic approach is being considered, what could lead to open surgery, and what recovery and follow-up may involve. The clinic can confirm whether a specific procedure is within the current service scope.",
    related: ["general-surgery", "hernia-information", "gallbladder-surgery-information", "surgical-oncology", "clinics"],
    sources: [
      ["NHS: Laparoscopy (keyhole surgery)", "https://www.nhs.uk/tests-and-treatments/laparoscopy/"],
      ["SAGES: Patient Information for Diagnostic Laparoscopy", "https://www.sages.org/publications/patient-information/patient-information-for-diagnostic-laparoscopy-from-sages/"],
      ["MedlinePlus: Laparoscopy", "https://medlineplus.gov/lab-tests/laparoscopy/"]
    ],
    faqs: [
      ["What is advanced laparoscopic surgery?", "It is a form of minimally invasive surgery that uses a camera and specialised instruments through small incisions to perform selected operations. The exact technique depends on the procedure and the patient's condition."],
      ["Is laparoscopic surgery the same as keyhole surgery?", "Yes. Laparoscopic surgery is commonly called keyhole surgery because it uses small incisions to insert a camera and surgical instruments."],
      ["Which conditions may be treated laparoscopically?", "Selected gallbladder, appendix and hernia conditions may be suitable for a laparoscopic approach. Suitability depends on the diagnosis, anatomy, previous operations and overall health."],
      ["Is laparoscopic surgery better than open surgery?", "Not in every situation. In suitable cases, smaller incisions may offer benefits, but open surgery can be the safer or more appropriate option for some conditions. The surgeon should explain the options for the individual case."],
      ["Can a laparoscopic operation be changed to open surgery?", "Yes. If the surgeon finds that continuing laparoscopically is not the safest option, the operation may be converted to an open approach. This decision is made to prioritise patient safety."],
      ["Will I need general anaesthesia?", "Many laparoscopic operations are performed under general anaesthesia. The anaesthesia plan depends on the procedure and your health and should be discussed with the anaesthesia team."],
      ["How long does recovery take after laparoscopic surgery?", "Recovery varies according to the operation, individual health and whether complications occur. Your surgical team should provide a procedure-specific estimate and instructions."],
      ["What risks should I discuss before surgery?", "Ask about bleeding, infection, injury to nearby organs or blood vessels, blood clots, anaesthesia risks, the possibility of open surgery and the expected follow-up."],
      ["What reports should I bring to the consultation?", "Bring previous clinic notes, ultrasound or CT reports and images, operation records, medication details, allergies and relevant blood tests if available."],
      ["Where can I arrange an advanced laparoscopic surgery consultation in Lahore?", "Contact the clinic on WhatsApp at +92 333 4707345 to confirm the current appointment schedule, location and availability at Iqraa Medical Complex, Johar Town, or Tayyab Medical & Dental Complex, Valencia Town."]
    ]
  },

  "gastric-cancer-information": {
    title: "Gastric Cancer Patient Guide",
    short: "Stomach cancer patient guide for Lahore: understand endoscopy, biopsy, staging and treatment discussions with a specialist.",
    intro: "Gastric cancer, also called stomach cancer, begins in the lining of the stomach. For patients in Lahore, assessment usually brings together upper GI endoscopy, biopsy, imaging and general health before the treating team discusses an individual care plan.",
    context: "This Lahore-focused patient guide explains stomach (gastric) cancer symptoms, investigations and treatment discussions, including the roles of upper GI endoscopy, biopsy, staging tests and specialist review. It is educational information, not a dedicated stomach cancer treatment-service listing. A suspected or confirmed diagnosis should be assessed through the appropriate gastroenterology, oncology and imaging pathway. Surgery is not required or suitable for every patient, and this page does not promise that a particular procedure is available at either clinic.",
    topics: [
      ["How stomach cancer is investigated", "Upper gastrointestinal (GI) endoscopy allows a specialist to examine the stomach lining and take tissue samples from suspicious areas. A pathologist examines the biopsy to establish the diagnosis. Further tests, which may include CT imaging and other investigations, help the treating team assess the extent of disease and plan the next discussion."],
      ["Why staging and multidisciplinary review matter", "Treatment discussions depend on the tumour location and type, pathology, stage, whether the disease can be removed safely, the patient’s general fitness and personal preferences. The team may discuss surgery, systemic treatment such as chemotherapy, or a sequence of treatments. Gastroenterology, radiology, pathology, medical oncology and surgical specialists may all contribute, depending on the case."],
      ["When stomach cancer surgery may be considered", "For selected patients, an operation to remove part or all of the stomach (gastrectomy) may be discussed as one part of a wider treatment plan. Whether surgery is appropriate depends on staging, tumour location, resectability, expected benefit, overall health and the patient’s informed preferences. Some patients need other treatment approaches instead."],
      ["Preparing for a specialist discussion in Lahore", "Bring the upper GI endoscopy report, biopsy and histopathology results, staging scan reports and images, recent blood tests, previous treatment summaries and a current medication list. Ask which specialists should be involved, whether further tests are needed and what each proposed next step is intended to achieve."]
    ],
    preparation: ["Upper GI endoscopy report and biopsy result", "CT or other staging scan reports and images", "Previous oncology or surgical notes", "Recent blood tests and current medicines", "Discharge summaries and relevant medical history"],
    uniqueTitle: "Keep endoscopy, pathology and staging records together",
    uniqueText: "The endoscopy report records what was seen and where samples were taken; the pathology report describes the sampled tissue; and staging scans help assess the location and extent of disease. Keeping the written reports and original images together helps the treating specialists review the findings in context. If a report or scan is unavailable, contact the clinic or referring team to ask how to obtain it. Do not delay urgent medical care while collecting records.",
    related: ["surgical-oncology", "colorectal-cancer-consultation", "laparoscopic-surgery"],
    sources: [
      ["National Cancer Institute: Stomach Cancer Diagnosis", "https://www.cancer.gov/types/stomach/diagnosis"],
      ["NHS: Stomach Cancer", "https://www.nhs.uk/conditions/stomach-cancer/"]
    ],
    faqs: [
      ["What is gastric cancer?", "Gastric cancer is cancer that starts in the stomach. Diagnosis and treatment planning depend on biopsy findings, tumour location, stage and overall health."],
      ["Which test confirms stomach cancer?", "A biopsy taken during upper GI endoscopy is commonly used to establish the tissue diagnosis. Other tests may be needed to assess the extent of disease."],
      ["Does every patient with gastric cancer need surgery?", "No. Treatment depends on stage, tumour features, health and the expected benefit of an operation. Some patients need other treatments or a different care approach."],
      ["What should I bring to a gastric cancer consultation?", "Bring endoscopy and biopsy reports, staging scans, blood tests, previous treatment records and a current medication list."],
      ["Can treatment include chemotherapy and surgery?", "Some treatment plans combine systemic treatment and surgery. The sequence depends on the individual diagnosis and multidisciplinary assessment."],
      ["Who decides whether an operation is suitable?", "The treating specialists review pathology, imaging, fitness for treatment and the patient's goals before discussing options."],
      ["Is this page a diagnosis or treatment recommendation?", "No. It is general educational information and cannot replace an assessment by the treating clinical team."],
      ["How can I arrange an appointment in Lahore?", "Contact the clinic through the WhatsApp appointment link to confirm the current schedule and availability."]
    ]
  },
  "thyroid-cancer-information": {
    title: "Thyroid Cancer Surgery Consultation",
    short: "Thyroid cancer surgery consultation in Lahore with Dr. Zain Tayyab Abbas for review of ultrasound, biopsy, pathology and staging findings and discussion of an appropriate surgical plan.",
    intro: "Dr. Zain Tayyab Abbas provides thyroid surgery and thyroid cancer surgery in Lahore. Patients with a confirmed thyroid cancer diagnosis or a thyroid nodule requiring a surgical opinion can arrange a consultation to review ultrasound findings, fine needle aspiration or biopsy results, pathology and relevant neck imaging. The recommended operation and its extent depend on the cancer type, tumour features, lymph-node findings, overall health and the wider specialist treatment plan.",
    context: "A thyroid nodule does not automatically mean cancer, and not every nodule needs an operation. For patients with confirmed thyroid cancer or findings that warrant a surgical opinion, Dr. Zain reviews the available investigations and discusses whether surgery is appropriate. Thyroid cancer care may require coordination with endocrinology, pathology, radiology, nuclear medicine or oncology specialists depending on the diagnosis. Hospital arrangements vary by case; contact the clinic to confirm the consultation and proposed treatment pathway.",
    topics: [
      ["Thyroid nodules: assessment and symptoms", "Thyroid nodules are common and may be discovered during a neck examination or incidentally on imaging. Many do not cause symptoms and are not cancer. A clinician considers the nodule's size, growth, consistency, symptoms, medical history and ultrasound appearance to decide whether monitoring or further investigation is appropriate."],
      ["Thyroid ultrasound and cancer risk assessment", "Ultrasound describes a nodule's size, composition, margins, shape and internal features, as well as surrounding thyroid tissue and neck lymph nodes. These details help estimate whether a nodule needs needle sampling or follow-up. Ultrasound cannot confirm cancer on its own; findings should be interpreted with the clinical history and relevant guidance."],
      ["Fine needle aspiration and cytology", "Fine needle aspiration (FNA) uses a thin needle to collect cells from a thyroid nodule for examination by a pathologist. It is often performed with ultrasound guidance when sampling is indicated. The cytology report helps guide whether repeat sampling, monitoring, additional testing or a surgical opinion should be considered. Some samples are non-diagnostic and may need to be repeated."],
      ["Understanding an indeterminate or unclear result", "Not every needle sample gives a clear benign or malignant answer. A result may be indeterminate, atypical or insufficient for diagnosis. The next step depends on the exact cytology category, ultrasound features, nodule size, patient history and local expertise. A clinician may recommend repeat FNA, additional testing, observation or discussion with a specialist."],
      ["Thyroid cancer types and diagnosis", "Thyroid cancer is not a single disease. Papillary and follicular cancers are commonly grouped as differentiated thyroid cancers, while medullary and anaplastic cancers have different characteristics and treatment pathways. Diagnosis and type are established through appropriate pathology and specialist assessment. Treatment planning also considers whether disease is confined to the thyroid or involves nearby lymph nodes or other sites."],
      ["When surgery may be discussed", "Surgery may be considered for confirmed thyroid cancer, selected nodules with concerning or indeterminate findings, compressive symptoms or other specific clinical reasons. The type and extent of surgery depend on the diagnosis, tumour features, size, spread, patient factors and current clinical guidance. Not every thyroid nodule needs surgery."],
      ["Thyroid hormone levels and medication", "Blood tests such as TSH help assess thyroid function, but normal thyroid hormone levels do not rule out thyroid cancer and abnormal levels do not establish it. After some thyroid operations, thyroid hormone replacement may be required. Whether medication is needed depends on the amount of thyroid removed and the patient's remaining thyroid function."],
      ["Follow-up after a thyroid diagnosis", "Follow-up depends on the diagnosis and treatment received. It may include review of symptoms, physical examination, thyroid function tests, ultrasound and other investigations where appropriate. Some patients need input from more than one specialist, such as an endocrinologist, surgeon, pathologist or oncology team. The follow-up plan should be individualised."]
    ],
    preparation: ["Thyroid ultrasound report and original images", "Fine needle aspiration and cytology report, if performed", "TSH and other thyroid blood test results", "Previous neck imaging, biopsy or pathology reports", "Previous specialist letters and details of any thyroid or neck procedures", "Current medicines, allergies and relevant medical history", "A note of symptoms such as voice change, swallowing difficulty, neck pressure or nodule growth"],
    uniqueTitle: "A thyroid nodule does not automatically mean thyroid cancer",
    uniqueText: "Ultrasound describes the appearance of a nodule, while FNA examines sampled cells. Neither should be interpreted without the clinical history and other relevant findings. Many nodules are benign, and some can be monitored. If you have rapidly increasing neck swelling, breathing difficulty or significant swallowing difficulty, seek prompt medical assessment rather than waiting for a routine appointment.",
    related: ["endocrine-surgery", "surgical-oncology", "general-surgery", "clinics"],
    sources: [
      ["American Thyroid Association: Thyroid Nodules", "https://www.thyroid.org/thyroid-nodules/"],
      ["National Cancer Institute: Thyroid Cancer Treatment", "https://www.cancer.gov/types/thyroid/patient/thyroid-treatment-pdq"],
      ["NHS: Thyroid Cancer", "https://www.nhs.uk/conditions/thyroid-cancer/"]
    ],
    faqs: [
      ["Are all thyroid nodules cancerous?", "No. Thyroid nodules are common and most are benign. Assessment depends on ultrasound appearance, clinical history and tests when indicated."],
      ["Can an ultrasound confirm thyroid cancer?", "Ultrasound identifies features that help estimate the risk of a nodule. It cannot confirm cancer by itself. FNA or other assessment may be recommended depending on the findings."],
      ["What is thyroid fine needle aspiration?", "FNA uses a thin needle, often with ultrasound guidance, to collect cells from a thyroid nodule for examination by a pathologist."],
      ["Does every thyroid nodule need a biopsy?", "No. Whether FNA is recommended depends on the nodule's ultrasound features, size, clinical history and applicable guidance."],
      ["What does an indeterminate thyroid biopsy mean?", "It means the sample does not provide a definitive benign or malignant answer. Depending on the category and other findings, a clinician may discuss repeat FNA, further testing, monitoring or a specialist opinion."],
      ["Do normal thyroid blood tests rule out thyroid cancer?", "No. Thyroid function tests such as TSH assess how the gland is working; they do not determine whether a nodule is cancerous."],
      ["Does thyroid cancer always require surgery?", "Treatment depends on the cancer type, size, extent, risk features and individual circumstances. A treating specialist should explain the options after reviewing the diagnosis."],
      ["Will I need thyroid medication after surgery?", "Some patients need thyroid hormone replacement after thyroid surgery, particularly if the whole gland is removed. Medication needs depend on the extent of surgery and remaining thyroid function."],
      ["Which reports should I bring for a thyroid consultation?", "Bring the ultrasound report and images, FNA or pathology results, thyroid blood tests, previous specialist letters and a current medication list."],
      ["Does Dr. Zain provide thyroid cancer surgery in Lahore?", "Yes. Dr. Zain Tayyab Abbas provides thyroid surgery and thyroid cancer surgery. The appropriate operation depends on the confirmed diagnosis, pathology, imaging and individual clinical assessment. Contact the clinic to confirm appointment availability and the hospital arrangement for your case."],
      ["How can I arrange a thyroid assessment in Lahore?", "Contact the clinic on WhatsApp at +92 333 4707345 to confirm the current schedule and whether an appropriate consultation or referral pathway is available."]
    ]
  },
  "ovarian-cancer-information": {
    title: "Ovarian Cancer Surgical Oncology Opinion",
    short: "Referral-based surgical oncology opinion in Lahore for patients with a suspected or confirmed ovarian tumour, after assessment by a gynaecologist or gynaecological oncology team.",
    intro: "Patients with a suspected or confirmed ovarian tumour should first be assessed through an appropriate gynaecology or gynaecological oncology pathway. Where the treating specialist requests a separate surgical oncology opinion, Dr. Zain Tayyab Abbas can review the available diagnosis, pathology and imaging in Lahore and discuss whether a surgical opinion within his documented practice is appropriate. Contact the clinic before booking to confirm referral suitability; this page does not replace gynaecological oncology care.",
    context: "This page supports patients and referring clinicians who are considering whether an additional surgical oncology opinion may be useful after the appropriate gynaecology assessment. Ovarian masses may be benign, borderline or malignant; an ovarian mass does not automatically mean cancer. Diagnosis and primary treatment planning for suspected ovarian cancer should be led by the appropriate gynaecologist or gynaecological oncology team. Any separate surgical oncology review depends on the referral question, confirmed findings and whether it falls within Dr. Zain Tayyab Abbas’s documented surgical practice.",
    topics: [
      ["Symptoms and first specialist assessment", "Persistent bloating, abdominal or pelvic discomfort, early fullness or changes in urinary habits can have many causes. Ongoing or concerning symptoms should be assessed by a qualified clinician, usually through a gynaecology service. Symptoms alone cannot diagnose ovarian cancer."],
      ["Imaging, blood tests and referral", "Pelvic ultrasound and other imaging may help assess an ovarian mass. Blood tests, including tumour markers when clinically indicated, can contribute to evaluation but cannot diagnose ovarian cancer on their own. The treating gynaecology team determines the next investigations and referral pathway."],
      ["Pathology review and a surgical opinion", "The pathology report helps establish the tumour type and relevant features. If a surgical oncology opinion is requested after the gynaecology assessment, bring the complete histopathology report and any available slides or blocks only if the treating team advises; the appropriate review depends on the clinical question."],
      ["Coordinating the specialist team", "Ovarian cancer care is generally coordinated by a gynaecologist or gynaecological oncologist, with radiology, pathology and medical oncology input as needed. A separate surgical oncology opinion may be considered only when requested by the treating team and appropriate to the case."]
    ],
    preparation: ["Pelvic ultrasound, CT or MRI reports and images", "Relevant blood test results", "Previous operation and pathology reports", "Referral letters and treatment summaries", "Current medicines and medical history"],
    uniqueTitle: "When a separate surgical oncology opinion may be appropriate",
    uniqueText: "A surgical oncology opinion is not a substitute for assessment by a gynaecologist or gynaecological oncologist. It may be requested by the treating team to address a specific surgical question after reviewing the diagnosis, imaging, pathology and overall treatment plan. The clinic should confirm whether the referral question falls within Dr. Zain Tayyab Abbas’s practice before an appointment is arranged.",
    related: ["surgical-oncology", "general-surgery", "clinics"],
    sources: [
      ["NHS: Ovarian Cancer Symptoms", "https://www.nhs.uk/conditions/ovarian-cancer/symptoms/"],
      ["Cancer Research UK: Diagnosing Ovarian Cancer", "https://www.cancerresearchuk.org/about-cancer/ovarian-cancer/getting-diagnosed"]
    ],
    faqs: [
      ["Does every ovarian cyst mean cancer?", "No. Many ovarian cysts and masses are benign. Their assessment depends on symptoms, age, imaging and clinical history."],
      ["Which scans are used to assess an ovarian mass?", "Ultrasound is commonly used initially; CT or MRI may be considered depending on the findings and clinical question."],
      ["Can a blood test diagnose ovarian cancer?", "Blood tests may support assessment but cannot independently confirm or exclude ovarian cancer."],
      ["Why is the exact tumour type important?", "Different ovarian tumours behave differently and may require different management. Pathology is important in establishing the diagnosis."],
      ["Which specialist should assess suspected ovarian cancer?", "A gynaecologist should assess an ovarian mass or concerning symptoms. If cancer is suspected, referral to a gynaecological oncology team is generally important so investigation and any operation can be planned by the appropriate specialist team. The exact pathway depends on the findings and local referral arrangements."],
      ["What records should I bring?", "Bring imaging reports and images, blood tests, previous operation notes and any pathology or referral documents."],
      ["Is ovarian cancer treatment always surgery?", "No. Treatment depends on tumour type, stage and the patient's circumstances and may involve more than one treatment modality."],
      ["Can I book a surgical oncology opinion for ovarian cancer?", "First arrange assessment with a gynaecologist or gynaecological oncology team. If that team recommends a separate surgical oncology opinion, contact the clinic on WhatsApp with the referral question and available reports so the team can confirm whether the consultation is appropriate. This page does not advertise a dedicated gynaecology or ovarian cancer treatment service."]
    ]
  },
  "uterine-cancer-information": {
    title: "Uterine Cancer Surgery Consultation",
    short: "Uterine and endometrial cancer surgical consultation in Lahore with Dr. Zain Tayyab Abbas for assessment, review of investigations and surgical treatment planning.",
    intro: "Dr. Zain Tayyab Abbas provides uterine cancer surgical consultation and surgery in Lahore for patients with suspected or confirmed uterine or endometrial cancer. The consultation reviews symptoms, examination findings, ultrasound, hysteroscopy, biopsy and histopathology reports, and staging investigations where available. The appropriate surgical plan depends on the exact cancer type, stage, pathology, overall health and the wider specialist treatment plan.",
    context: "Patients may seek a uterine cancer surgical opinion after abnormal bleeding, an ultrasound or biopsy finding, a confirmed endometrial cancer diagnosis, or a recommendation to consider surgery. Dr. Zain provides surgical consultation and uterine cancer surgery in an appropriate hospital setting. Assessment and treatment planning should be coordinated with the relevant gynaecology or gynaecological oncology team. Hospital arrangements vary by case; contact the clinic to confirm the appointment, hospital and proposed treatment pathway.",
    topics: [
      ["Symptoms that need medical assessment", "Possible symptoms include vaginal bleeding or spotting after menopause, bleeding between periods, unusually heavy periods, a change in vaginal discharge, or persistent pelvic discomfort. Bleeding after menopause should always be assessed. These symptoms can have causes other than cancer, so they need clinical evaluation rather than self-diagnosis."],
      ["Ultrasound, hysteroscopy and endometrial biopsy", "Investigations depend on the symptoms and examination. They may include a transvaginal ultrasound to assess the uterus, hysteroscopy to look inside the uterine cavity, and an endometrial biopsy to collect tissue from the lining. A pathologist examines the tissue to help establish the diagnosis. Ultrasound alone does not confirm or rule out every type of uterine cancer."],
      ["Understanding pathology and cancer type", "The pathology report helps identify the cancer type and relevant features. Most cancers commonly called womb cancer arise from the endometrium, while uterine sarcomas are less common and are different diseases. The distinction matters because investigations and treatment planning may differ. Ask the treating specialist to explain the exact diagnosis and any additional pathology tests."],
      ["Staging and treatment planning", "If cancer is confirmed, the specialist team may recommend MRI, CT, PET or other tests to assess the extent of disease. Treatment depends on the exact tumour type, stage, pathology findings, general health and personal circumstances. Surgery is commonly an important treatment for endometrial cancer, while radiotherapy, chemotherapy, hormone treatment or other medicines may be considered in selected cases. The gynaecological oncology team should explain the recommended plan and alternatives."],
      ["Coordinating surgery with specialist cancer care", "Uterine cancer treatment may involve a gynaecology or gynaecological oncology team alongside radiology, pathology and medical or radiation oncology where needed. Surgical decisions should be based on the confirmed diagnosis, staging and the patient's overall health. The treating team should explain how surgery fits with any additional treatment and follow-up."],
      ["Fertility, menopause and follow-up questions", "Treatment can affect fertility and hormonal health. If future pregnancy is important, raise this with the gynaecology or gynaecological oncology team before treatment begins; options depend on the diagnosis and whether fertility-sparing care is medically appropriate. Ask about recovery, side effects, follow-up visits and symptoms that should be reported."]
    ],
    preparation: ["A record of bleeding, discharge or pelvic symptoms and when they began", "Pelvic or transvaginal ultrasound reports and original images", "Hysteroscopy, endometrial biopsy and histopathology reports", "MRI, CT, PET or other staging reports and original images, if performed", "Previous gynaecology letters, treatment records and referral notes", "Current medicines, allergies and relevant medical history", "Questions about the diagnosis, treatment options, fertility and follow-up"],
    uniqueTitle: "Uterine cancer surgery planning in Lahore",
    uniqueText: "A surgical consultation should review the biopsy and histopathology findings, imaging and staging information before discussing the proposed operation. Ask about the aim of surgery, expected benefits, important risks, alternatives, recovery, and whether additional gynaecology, gynaecological oncology or other cancer-specialist input is needed. Any postmenopausal bleeding still requires prompt medical assessment.",
    related: ["surgical-oncology", "clinics"],
    sources: [
      ["NHS: Womb (Uterus) Cancer Symptoms", "https://www.nhs.uk/conditions/womb-cancer/symptoms/"],
      ["NHS: Womb Cancer Tests and Next Steps", "https://www.nhs.uk/conditions/womb-cancer/tests-and-next-steps/"],
      ["NHS: Womb Cancer Treatment", "https://www.nhs.uk/conditions/womb-cancer/treatment/"],
      ["NCCN Guidelines for Patients: Uterine Cancer (2026)", "https://vicc.org/sites/default/files/2026-09/uterine-patient.pdf"]
    ],
    faqs: [
      ["What is uterine or endometrial cancer?", "Uterine cancer refers to cancers that begin in the uterus. The most common type starts in the lining of the uterus and is called endometrial cancer. Uterine sarcomas are less common and are a different type of disease."],
      ["Is bleeding after menopause a warning sign?", "Yes. Any vaginal bleeding or spotting after menopause should be assessed by a healthcare professional. It can have non-cancer causes, but it should not be ignored."],
      ["What are common symptoms of uterine cancer?", "Symptoms can include bleeding after menopause, bleeding between periods, unusually heavy periods, changes in vaginal discharge or pelvic discomfort. These symptoms do not confirm cancer and need medical assessment."],
      ["How is endometrial cancer diagnosed?", "Assessment may include pelvic examination, transvaginal ultrasound, hysteroscopy and an endometrial biopsy. A pathologist examines the tissue sample to establish the diagnosis."],
      ["Does an ultrasound confirm uterine cancer?", "No. Ultrasound can help assess the uterus, but tissue sampling is often needed to diagnose endometrial cancer. The specialist decides which investigations are appropriate."],
      ["Which specialists may be involved in uterine cancer care?", "A gynaecologist or gynaecological oncologist may coordinate care, alongside other cancer specialists as needed. Dr. Zain provides surgical consultation and surgery; the wider treatment plan should be coordinated with the relevant specialist team."],
      ["What tests may be needed after diagnosis?", "Depending on the pathology and clinical findings, the team may recommend MRI, CT, PET or other investigations to assess the extent of disease and plan treatment."],
      ["Is surgery always required for uterine cancer?", "Treatment depends on the exact cancer type, stage, pathology and the patient's health. Surgery is commonly important for endometrial cancer, but other treatments may be used in selected situations. The specialist team should explain the individual plan."],
      ["Can uterine cancer treatment affect fertility?", "Yes. Some treatments affect the ability to become pregnant. If fertility is important, discuss this with the gynaecology or gynaecological oncology team before treatment. Fertility-sparing options are suitable only for selected cases."],
      ["Does Dr. Zain provide uterine cancer surgery?", "Yes. Dr. Zain Tayyab Abbas provides uterine cancer surgery and surgical consultation in Lahore. The exact operation and treatment plan depend on the diagnosis, stage and individual clinical findings. Care should be coordinated with the appropriate gynaecology or gynaecological oncology specialists."]
    ]
  },
  "testicular-cancer-information": {
    title: "Testicular Cancer Surgery Consultation",
    short: "Testicular cancer surgical consultation in Lahore with Dr. Zain Tayyab Abbas for review of diagnosis, imaging, tumour markers and surgical treatment planning.",
    intro: "Dr. Zain Tayyab Abbas provides surgical consultation and testicular cancer surgery in Lahore for patients with suspected or confirmed testicular cancer. The consultation reviews examination findings, ultrasound, tumour-marker results, histopathology and staging investigations to discuss the appropriate surgical plan and how it fits into the wider cancer treatment pathway. The recommended approach depends on the diagnosis, stage, clinical findings and the patient's individual needs.",
    context: "Patients may seek a testicular cancer surgical opinion for a new testicular mass, an abnormal ultrasound, suspected or confirmed cancer, or review of a proposed operation. Dr. Zain's role is surgical assessment, treatment planning and testicular cancer surgery in an appropriate hospital setting. Testicular cancer care is coordinated with the relevant urology and oncology specialists; patients may need additional input for staging, chemotherapy, fertility preservation or follow-up. Hospital arrangements vary by case, so confirm the proposed hospital, procedure and appointment details with the clinic.",
    topics: [
      ["Symptoms and testicular changes that need assessment", "A lump or swelling in one testicle, a change in size or shape, a feeling of heaviness, or a persistent ache in the lower abdomen or groin should be assessed promptly. Some testicular cancers are painless. These symptoms can also have non-cancer causes, so clinical examination and appropriate investigations are needed."],
      ["Ultrasound and tumour-marker tests", "Assessment commonly includes a testicular ultrasound. Blood tests may include tumour markers such as AFP, beta-hCG and LDH. These results help the treating team assess the condition but are not interpreted in isolation. Bring the original imaging and laboratory reports to the consultation where available."],
      ["Reviewing diagnosis and staging", "If cancer is suspected or confirmed, the team reviews the examination, ultrasound, tumour-marker results, histopathology if available and any staging investigations. Further tests may be recommended depending on the clinical findings. The treatment plan should be based on the complete assessment rather than one test result alone."],
      ["Testicular cancer surgery and treatment planning", "Surgery may form an important part of treatment for testicular cancer. Dr. Zain Tayyab Abbas provides testicular cancer surgery in an appropriate hospital setting. The exact operation and timing depend on the diagnosis, tumour characteristics, staging, previous treatment and the patient's overall health. The surgeon should explain the purpose of the proposed procedure, expected benefits, important risks and alternatives before consent."],
      ["Urology and multidisciplinary cancer care", "Testicular cancer management requires coordination with the appropriate urology and oncology specialists. Depending on the case, the wider team may include urologists, medical oncologists, radiologists and pathologists. Further treatment such as chemotherapy, surveillance or other specialist care is determined by the tumour type, stage and clinical findings; surgery is not the only part of every patient's pathway."],
      ["Fertility and sperm banking discussions", "Some testicular cancer treatments may affect fertility. Patients who may want children should raise fertility preservation and sperm banking with the treating team before treatment where appropriate. Do not delay urgent cancer assessment, but make sure fertility questions are discussed as early as the clinical situation allows."],
      ["Hospital arrangements and recovery", "Testicular cancer surgery is performed in a hospital with appropriate operating, anaesthesia and postoperative facilities. Hospital arrangements may vary according to the patient's needs and the procedure. Recovery and follow-up depend on the operation and the overall treatment plan. Confirm the hospital, admission process, expected stay, postoperative review and contact arrangements with the clinic."]
    ],
    preparation: ["Testicular ultrasound report and original images", "AFP, beta-hCG, LDH and other blood test results, if performed", "Histopathology or biopsy reports, if available", "CT or other staging scan reports and original images, if performed", "Previous urology or oncology clinic letters and referral notes", "Previous operation notes or discharge summaries", "Current medicines, allergies and relevant medical history", "Questions about surgery, fertility preservation and follow-up"],
    uniqueTitle: "Planning testicular cancer surgery around the diagnosis and stage",
    uniqueText: "The surgical plan should take account of the clinical examination, ultrasound, tumour-marker results, pathology and staging information. Ask which operation is proposed, why it is appropriate, what risks and alternatives apply, whether further urology or oncology input is needed, and how fertility and follow-up will be addressed. The hospital and admission arrangements should be confirmed with the clinic before travelling.",
    related: ["surgical-oncology", "general-surgery", "clinics"],
    sources: [
      ["National Cancer Institute: Testicular Cancer Treatment (PDQ)", "https://www.cancer.gov/types/testicular/hp/testicular-treatment-pdq"],
      ["NHS: Testicular Cancer Symptoms", "https://www.nhs.uk/conditions/testicular-cancer/symptoms/"],
      ["NHS: Tests and Next Steps for Testicular Cancer", "https://www.nhs.uk/conditions/testicular-cancer/tests-and-next-steps/"],
      ["Cancer Research UK: Tests for Testicular Cancer", "https://www.cancerresearchuk.org/about-cancer/testicular-cancer/getting-diagnosed/tests"]
    ],
    faqs: [
      ["When should a testicular lump be assessed?", "A new lump, swelling, change in size or persistent discomfort should be assessed promptly. Some testicular cancers are painless, so do not wait for pain to develop."],
      ["What tests are used before testicular cancer surgery?", "Assessment commonly includes clinical examination, testicular ultrasound and blood tests for tumour markers such as AFP, beta-hCG and LDH. Further staging investigations may be recommended depending on the findings."],
      ["Does Dr. Zain Tayyab Abbas provide testicular cancer surgery?", "Yes. Dr. Zain Tayyab Abbas provides surgical consultation and testicular cancer surgery in an appropriate hospital setting. The proposed operation and hospital arrangements are confirmed according to the individual case."],
      ["Is testicular cancer treatment managed by one surgeon alone?", "No. Testicular cancer care may require coordination with urology and oncology specialists. Further treatment and follow-up depend on the tumour type, stage and the patient's clinical needs."],
      ["Will every patient need the same operation?", "No. The recommended procedure depends on the diagnosis, tumour characteristics, staging, previous treatment and overall health. The surgeon should explain the individual plan and alternatives."],
      ["Will I need chemotherapy after surgery?", "Not everyone needs chemotherapy. Further treatment or surveillance depends on the tumour type, stage, pathology and specialist team recommendations."],
      ["Can testicular cancer treatment affect fertility?", "Some treatments may affect fertility. Ask the treating team about sperm banking and fertility preservation before treatment where appropriate."],
      ["Which reports should I bring to the consultation?", "Bring ultrasound images and reports, tumour-marker blood tests, histopathology, staging scans, previous specialist letters, operation notes, medicines and allergies if available."],
      ["Where is testicular cancer surgery performed?", "Surgery is arranged in an appropriate hospital setting. Hospital arrangements vary by case, so contact the clinic to confirm the hospital and admission details."],
      ["What if I have sudden severe testicular pain?", "Seek emergency medical care immediately. Sudden severe testicular pain can indicate testicular torsion, a time-critical condition that should not wait for a routine appointment."],
      ["How can I arrange a testicular cancer surgery consultation in Lahore?", "Contact the clinic on WhatsApp at +92 333 4707345 to confirm appointment availability, the appropriate hospital arrangement and the clinic location."]
    ]
  },
  "esophageal-cancer-information": {
    title: "Oesophageal Cancer Surgical Oncology Opinion",
    short: "Oesophageal cancer surgical oncology opinion in Lahore for review of endoscopy, biopsy and staging records, and discussion of appropriate specialist referral.",
    intro: "Dr. Zain Tayyab Abbas has fellowship training in surgical oncology. Patients with suspected or confirmed oesophageal (food pipe) cancer may contact the clinic to ask whether an additional surgical oncology opinion is appropriate for review of existing endoscopy, biopsy, pathology and imaging records. Oesophageal cancer care often requires a specialist upper gastrointestinal or thoracic cancer team and coordinated input from several disciplines. This page does not claim a dedicated oesophageal cancer surgery service or a complete treatment programme at the clinic.",
    context: "This page is for patients in Lahore seeking information about an additional surgical oncology opinion after suspected or confirmed oesophageal cancer. If the clinic accepts the referral question, a consultation may review the existing diagnosis, endoscopy and biopsy findings, staging scans and recommendations already provided. The team responsible for definitive care may include an upper gastrointestinal or thoracic surgeon, gastroenterologist, medical oncologist, radiation oncologist, radiologist and pathologist. Contact the clinic before travelling to confirm whether this opinion is appropriate; it does not replace care by the specialist team coordinating treatment.",
    topics: [
      ["Symptoms and when to seek assessment", "Progressive difficulty swallowing, food sticking, painful swallowing, unexplained weight loss, persistent vomiting or bleeding symptoms need prompt medical assessment. These symptoms can have causes other than cancer, so they cannot establish a diagnosis on their own. If you cannot swallow liquids or saliva, have breathing difficulty or become dehydrated, seek urgent medical care."],
      ["Endoscopy and tissue diagnosis", "Upper gastrointestinal endoscopy allows a specialist to examine the oesophagus and take tissue samples from a suspicious area. The biopsy is examined by pathology to establish the diagnosis and identify the tumour type. Bring the complete endoscopy and histopathology reports, including any additional pathology tests."],
      ["Staging and treatment planning", "After diagnosis, the treating team may use CT, PET-CT, endoscopic ultrasound or other investigations as appropriate to assess the tumour and whether it has spread. The tests required depend on the tumour location, pathology, clinical findings and the patient's fitness. Treatment decisions should be based on the complete work-up rather than one scan or report."],
      ["Why multidisciplinary specialist care matters", "Oesophageal cancer treatment may involve an upper gastrointestinal or thoracic surgeon, gastroenterologist, medical oncologist, radiation oncologist, radiologist, pathologist, dietitian and supportive-care team. Some patients may need surgery, chemotherapy, radiotherapy, a combined approach or symptom-directed care. The appropriate plan is individualised by the team experienced in this cancer."]
    ],
    preparation: ["Upper GI endoscopy report and biopsy or histopathology report, including any addenda", "CT, PET-CT, MRI or endoscopic ultrasound reports and original images, if performed", "Referral letter and the specific question for an additional surgical opinion", "Previous operation notes, discharge summaries and cancer treatment records", "Recent blood tests, current medicines, allergies and relevant medical history", "Any nutrition, swallowing or dietitian assessment already completed"],
    uniqueTitle: "Oesophageal cancer decisions need coordinated specialist review",
    uniqueText: "The biopsy establishes the tissue diagnosis, while staging investigations help the treating team understand the tumour's extent and discuss treatment options. The sequence may include surgery, systemic treatment, radiotherapy or combined care, depending on the case. If you are seeking an additional opinion, bring the original reports and images and ask which specialist centre will coordinate definitive treatment.",
    related: ["surgical-oncology", "gastric-cancer-information", "colorectal-cancer-consultation", "clinics"],
    sources: [
      ["National Cancer Institute: Treatment of Esophageal Cancer", "https://www.cancer.gov/types/esophageal/treatment"],
      ["American Cancer Society: Treating Esophageal Cancer", "https://www.cancer.org/cancer/types/esophagus-cancer/treating.html"],
      ["NCCN Guidelines for Patients: Esophageal Cancer", "https://www.nccn.org/patients/guidelines/content/PDF/esophageal-patient.pdf"]
    ],
    faqs: [
      ["What is oesophageal cancer?", "Oesophageal cancer is cancer that starts in the oesophagus, the tube that carries food from the throat to the stomach."],
      ["Which symptoms need medical assessment?", "Progressive difficulty swallowing, food sticking, painful swallowing and unexplained weight loss should be assessed promptly. These symptoms can have several causes and do not by themselves confirm cancer."],
      ["How is oesophageal cancer diagnosed?", "Upper gastrointestinal endoscopy with biopsy is commonly used to examine a suspicious area and establish a tissue diagnosis. The pathology report should be reviewed with the clinical findings."],
      ["Why are staging scans and other tests needed?", "Staging investigations help the treating team assess the location and extent of disease and plan appropriate treatment. The tests needed vary by case."],
      ["Does every patient with oesophageal cancer need surgery?", "No. Treatment depends on tumour type, location, stage, overall health and the specialist team's assessment. Options may include surgery, chemotherapy, radiotherapy, combined treatment or supportive care."],
      ["Which specialists may be involved in oesophageal cancer care?", "The team may include an upper gastrointestinal or thoracic surgeon, gastroenterologist, medical oncologist, radiation oncologist, radiologist, pathologist and dietitian."],
      ["Can Dr. Zain provide an additional surgical oncology opinion?", "Dr. Zain Tayyab Abbas has fellowship training in surgical oncology. Contact the clinic first with the referral question and available records to confirm whether an additional opinion is appropriate for his practice. This page does not advertise a dedicated oesophageal cancer surgery service."],
      ["What should I bring for an additional opinion?", "Bring the endoscopy and biopsy reports, pathology addenda, staging scan reports and images, referral letter, previous treatment records and current medicines."],
      ["What if I cannot swallow liquids or saliva?", "Seek urgent medical care immediately, particularly if you have breathing difficulty, dehydration or rapidly worsening symptoms. Do not wait for a routine clinic appointment."]
    ]
  },
  "sarcoma-information": {
    title: "Sarcoma Surgical Oncology Opinion",
    short: "Sarcoma surgical oncology opinion in Lahore for review of existing scans, biopsy and pathology reports, and discussion of appropriate specialist referral.",
    intro: "Dr. Zain Tayyab Abbas has fellowship training in surgical oncology. Patients with a suspected or confirmed sarcoma may contact the clinic to ask whether a surgical oncology opinion is appropriate for review of existing imaging, biopsy or pathology reports and referral planning. Sarcoma diagnosis and treatment should be coordinated through an experienced specialist multidisciplinary sarcoma team; this page does not claim that sarcoma surgery or a complete sarcoma treatment programme is provided at the clinic.",
    context: "This page is for patients in Lahore seeking guidance on the surgical oncology role in a suspected or confirmed bone or soft-tissue sarcoma. A consultation, if accepted by the clinic, is for reviewing the existing diagnosis, imaging, biopsy and pathology findings and discussing whether an additional surgical oncology opinion or referral is appropriate. Sarcoma care is specialised: biopsy and treatment planning should be coordinated by the sarcoma multidisciplinary team responsible for definitive care. Contact the clinic before travelling to confirm whether the case is suitable for review.",
    topics: [
      ["Why a growing lump should be assessed", "A lump that is enlarging, deep, painful or larger than expected should be reviewed by a clinician. Many lumps are benign, but clinical assessment determines whether imaging or referral is needed."],
      ["Imaging and biopsy planning", "MRI or other imaging may be used to define the location and extent of a suspected soft tissue tumour. Biopsy planning is important and should be coordinated with the team that may provide definitive treatment."],
      ["Understanding pathology", "Sarcoma includes many different tumour types. Specialist pathology review can be important because subtype and grade influence treatment planning."],
      ["Multidisciplinary care", "Management may involve sarcoma surgery, medical oncology, radiation oncology, radiology, pathology and rehabilitation. Referral to an experienced specialist team is important."]
    ],
    preparation: ["MRI, CT or other imaging reports and images", "Biopsy and pathology reports, if already performed", "Previous operation notes", "Referral letters and treatment summaries", "Current medicines and relevant medical history"],
    uniqueTitle: "Do not arrange removal of a suspicious lump without a plan",
    uniqueText: "For a suspected sarcoma, the location and route of a biopsy or operation can affect later treatment. Seek specialist advice before an unplanned excision of a deep or enlarging mass.",
    related: ["surgical-oncology", "general-surgery", "clinics"],
    sources: [
      ["NHS: Soft Tissue Sarcoma Symptoms", "https://www.nhs.uk/conditions/soft-tissue-sarcoma/symptoms/"],
      ["Cancer Research UK: Tests for Soft Tissue Sarcoma", "https://www.cancerresearchuk.org/about-cancer/soft-tissue-sarcoma/getting-diagnosed/tests-soft-tissue-sarcoma"]
    ],
    faqs: [
      ["What is a sarcoma?", "A sarcoma is a cancer that begins in bone or soft tissues such as muscle, fat or connective tissue."],
      ["Are all soft tissue lumps sarcomas?", "No. Most lumps are not sarcomas, but a growing or concerning lump should be assessed."],
      ["Which scan is used for a suspected soft tissue sarcoma?", "MRI is often used for soft tissue assessment, while the appropriate imaging depends on the site and clinical question."],
      ["Should a lump be removed before a diagnosis?", "Do not arrange an unplanned removal of a suspicious deep or enlarging lump. Specialist assessment and biopsy planning are important."],
      ["Why is specialist pathology review important?", "Sarcomas include many subtypes, and accurate classification helps guide the treatment plan."],
      ["Who treats sarcoma?", "Care is commonly coordinated by a specialist multidisciplinary team with surgical, oncology, radiology and pathology expertise."],
      ["What should I bring to a consultation?", "Bring all imaging, biopsy results, previous operation notes and referral letters."],
      ["Can this page tell me whether my lump is cancer?", "No. Diagnosis requires individual clinical assessment and appropriate investigations."]
    ]
  },
  "gallbladder-surgery-information": {
    title: "Gallbladder Surgery Consultation",
    short: "Gallbladder surgeon consultation in Lahore for gallstones, gallbladder symptoms and discussion of suitable gallbladder removal options.",
    intro: "Dr. Zain Tayyab Abbas provides gallbladder surgery consultation in Lahore for patients with diagnosed gallstones, recurring upper abdominal pain or suspected gallbladder disease. The consultation reviews symptoms, ultrasound findings, relevant blood tests and medical history to discuss whether observation, further investigation or gallbladder removal may be appropriate. When surgery is considered, the options may include laparoscopic cholecystectomy or an open approach depending on the individual case. Contact the clinic to confirm current procedure and hospital arrangements.",
    context: "Dr. Zain Tayyab Abbas assesses patients with gallstones and gallbladder-related symptoms in Lahore. The consultation may include review of pain episodes, abdominal ultrasound, liver function tests and other relevant investigations. Some gallstones do not need treatment, while recurring symptoms or complications may lead to a discussion about gallbladder removal. Public provider listings include gallbladder surgery and laparoscopic treatment for gallstones; the suitable procedure, current availability and hospital are confirmed with the clinic for each patient.",
    topics: [
      ["What are gallstones?", "Gallstones are hardened deposits that form in the gallbladder. Some people have no symptoms and discover stones during a scan for another reason. Others develop pain when a stone blocks the normal flow of bile. The presence of stones alone does not automatically mean that an operation is required."],
      ["Symptoms of gallbladder disease", "A gallbladder attack commonly causes pain in the upper right or upper middle abdomen. Pain may last from minutes to hours and can be accompanied by nausea or vomiting. Similar symptoms can arise from other conditions, so a clinical assessment is important rather than assuming that every episode of abdominal pain is caused by gallstones."],
      ["Ultrasound, blood tests and further assessment", "Assessment usually starts with the symptom history and physical examination. An abdominal ultrasound is commonly used to look for gallstones. Blood tests, including liver tests, may help identify inflammation or a possible bile duct problem. If the findings suggest a stone in the common bile duct or another diagnosis, additional imaging or specialist assessment may be needed."],
      ["When is gallbladder removal considered?", "If gallstones are not causing symptoms, treatment may not be needed, although individual circumstances can differ. Surgery is commonly discussed when stones cause recurring symptoms or complications such as gallbladder inflammation. The decision should consider the diagnosis, severity and frequency of symptoms, other health conditions and the benefits and risks of treatment."],
      ["Laparoscopic cholecystectomy", "Laparoscopic cholecystectomy removes the gallbladder through several small abdominal incisions using a camera and instruments. It is a commonly used approach. The surgeon explains the intended procedure, anaesthesia, possible risks and expected recovery based on the patient's condition. A laparoscopic operation is not suitable in every situation."],
      ["Open gallbladder surgery and changing the approach", "An open operation uses a larger incision. It may be selected when inflammation, scarring, anatomy or other operative findings make it the safer option. In some cases, a procedure that begins laparoscopically may need to be changed to an open operation. The priority is safe completion of surgery, not avoiding an incision at all costs."],
      ["Stones in the common bile duct", "A stone may move from the gallbladder into the common bile duct and obstruct the flow of bile. This can cause jaundice or other complications. A procedure called ERCP may be used by an appropriately trained specialist to assess and clear a bile duct stone. ERCP does not remove the gallbladder itself; the overall treatment plan depends on the clinical situation."],
      ["Recovery and life after gallbladder removal", "Recovery varies with the surgical approach, the reason for surgery, general health and whether complications occur. Many people can gradually return to normal activities after laparoscopic surgery, while recovery after open surgery generally takes longer. Some people notice temporary changes in bowel habits or food tolerance. Follow the operating team's instructions about wound care, activity, medicines and follow-up."],
      ["Risks and informed consent", "As with any operation, gallbladder removal has potential risks. These can include bleeding, infection, anaesthetic complications, bile leakage or injury to the bile ducts, and the possibility of further treatment. Individual risks vary. Before consenting, ask the surgeon to explain the expected benefits, alternatives, important risks and what would happen if surgery is not performed."]
    ],
    preparation: [
      "Abdominal ultrasound report and images, if available",
      "Liver function tests and other recent blood test results",
      "Previous emergency department notes or hospital discharge summaries",
      "A list of current medicines, supplements and known allergies",
      "Details of pain episodes, including their location, duration and associated symptoms",
      "Relevant medical conditions and previous abdominal operations"
    ],
    uniqueTitle: "When gallbladder symptoms need urgent medical care",
    uniqueText: "Seek urgent medical assessment for sudden or severe abdominal pain, pain with repeated vomiting, fever or chills, or yellowing of the skin or eyes. These symptoms can indicate a complication such as inflammation or bile duct obstruction. Do not wait for a routine clinic appointment if symptoms are severe or rapidly worsening.",
    related: ["general-surgery", "laparoscopic-surgery", "surgical-oncology", "clinics"],
    sources: [
      ["NHS: Gallstones", "https://www.nhs.uk/conditions/gallstones/"],
      ["NIDDK: Treatment for Gallstones", "https://www.niddk.nih.gov/health-information/digestive-diseases/gallstones/treatment/"],
      ["NICE: Gallstone Disease, Diagnosis and Management", "https://www.nice.org.uk/guidance/cg188"]
    ],
    faqs: [
      ["Do all gallstones need surgery?", "No. Gallstones that cause no symptoms often do not need treatment. Surgery may be discussed when stones cause recurring symptoms or complications. The decision depends on individual assessment."],
      ["What are common symptoms of gallstones?", "Gallstones may cause pain in the upper right or upper middle abdomen, sometimes with nausea or vomiting. Symptoms vary, and other conditions can cause similar pain."],
      ["How are gallstones diagnosed?", "Assessment commonly includes a medical history, physical examination, abdominal ultrasound and blood tests. Further tests may be recommended if a bile duct problem or another diagnosis is suspected."],
      ["What is a cholecystectomy?", "Cholecystectomy is an operation to remove the gallbladder. It may be performed laparoscopically or through an open incision, depending on the patient's condition and operative findings."],
      ["Is gallbladder surgery always laparoscopic?", "No. Laparoscopy is commonly used, but open surgery or a change from laparoscopic to open surgery may be safer in some circumstances. The surgeon can explain the approach for an individual case."],
      ["Can I live normally without a gallbladder?", "Yes. The gallbladder stores bile, but it is not essential for life. After removal, bile flows from the liver into the intestine. Some people notice temporary changes in bowel habits or food tolerance."],
      ["What happens if a gallstone blocks the bile duct?", "A blocked bile duct can cause jaundice and other complications. Further tests and a procedure such as ERCP may be needed to clear the duct. Seek prompt medical assessment if jaundice or severe symptoms occur."],
      ["How long does recovery take after gallbladder surgery?", "Recovery varies according to the surgical approach, general health and whether complications occur. Recovery is generally longer after open surgery than after an uncomplicated laparoscopic procedure. Follow the treating team's advice."],
      ["What are the risks of gallbladder removal?", "Potential risks include bleeding, infection, anaesthetic complications, bile leakage and bile duct injury. The likelihood and significance of risks vary, so discuss them with the surgeon before deciding."],
      ["How can I arrange a gallbladder consultation in Lahore?", "Contact the clinic on WhatsApp at +92 333 4707345 to confirm the current schedule, appointment availability and location at Iqraa Medical Complex, Johar Town, or Tayyab Medical & Dental Complex, Valencia Town."]
    ]
  },
  "hernia-information": {
    title: "Hernia Surgery Consultation",
    short: "Hernia surgeon consultation in Lahore with Dr. Zain Tayyab Abbas for assessment of groin, abdominal and incisional hernias and discussion of suitable treatment options.",
    intro: "Dr. Zain Tayyab Abbas provides general and laparoscopic surgery consultation in Lahore for patients with a suspected or diagnosed hernia. Patients may seek an opinion for a groin or abdominal bulge, discomfort with coughing or lifting, a hernia noted on imaging, or a previous hernia that has returned. The consultation reviews the hernia location, symptoms, examination findings, previous operations and overall health to discuss whether monitoring, further assessment or repair should be considered. The appropriate approach is individualised; this page describes consultation and treatment planning and does not imply that every repair technique is offered in every case.",
    context: "A hernia consultation in Lahore can help clarify the type of hernia, whether it needs monitoring or a surgical opinion, and which treatment options may be appropriate. Dr. Zain Tayyab Abbas reviews the patient's symptoms, clinical findings, available ultrasound or CT reports, previous operations and medical history. If repair is being considered, the discussion may include open or laparoscopic approaches, anaesthesia, potential risks and recovery. The specific procedure, hospital arrangement and availability must be confirmed with the clinic for the individual case.",
    topics: [
      ["Common hernia symptoms", "A hernia may appear as a bulge that becomes more noticeable when standing, coughing or straining and may reduce when lying down. Some people experience aching, heaviness, pressure or discomfort, while others have little pain. A new lump should be assessed because not every abdominal or groin lump is a hernia."],
      ["Types and locations of hernias", "Common types include inguinal hernias in the groin, femoral hernias near the upper thigh, umbilical hernias around the navel, incisional hernias at or near a previous surgical incision, and epigastric hernias in the upper abdominal wall. The location and type influence the assessment and treatment discussion."],
      ["Clinical examination and imaging", "Many hernias can be diagnosed through a medical history and physical examination, sometimes with the patient standing or coughing. Ultrasound may help when the diagnosis is uncertain, and CT or other imaging may be considered for complex cases or to assess anatomy. The need for imaging depends on the clinical findings."],
      ["When monitoring or repair may be discussed", "Not every hernia needs immediate surgery. For some people with a minimally symptomatic hernia, a clinician may discuss watchful waiting and explain what symptoms should prompt reassessment. Repair may be considered when a hernia causes pain, affects daily activities, enlarges or carries a concern about complications. The decision depends on the hernia type, symptoms, health and individual risks."],
      ["Open hernia repair", "Open repair uses an incision over or near the hernia. The surgeon returns the protruding tissue to the appropriate position and repairs the weakened area, sometimes using surgical mesh. Whether mesh is appropriate depends on the hernia and the operative plan. The surgeon should explain the expected benefits, risks, alternatives and recovery."],
      ["Laparoscopic and other minimally invasive repair", "Some hernias can be repaired using keyhole surgery through small incisions with a camera and instruments. This approach is not suitable for every hernia or every patient. The choice depends on the hernia type, size, previous operations, anatomy, medical conditions and surgical assessment. A minimally invasive approach does not remove all risks."],
      ["Anaesthesia, recovery and return to activity", "Hernia repair may involve general, regional or local anaesthesia depending on the operation and patient circumstances. Recovery varies with the type of repair, whether it is open or laparoscopic, the person's health and any complications. The treating team provides advice about wound care, pain relief, lifting, work, driving and gradually returning to activity."],
      ["Possible risks and recurrence", "Potential complications include bleeding, infection, fluid collection, persistent pain, injury to nearby structures, mesh-related problems where mesh is used, and recurrence of the hernia. Individual risks differ by hernia type and patient factors. Discuss the specific risks and expected outcomes with the operating surgeon before making a decision."],
      ["When a hernia may be an emergency", "A hernia can become trapped or its blood supply can be compromised. Sudden or worsening pain, a bulge that becomes firm or cannot be pushed back, skin colour change, vomiting, abdominal swelling or inability to pass stool or gas can be warning signs. Seek urgent emergency medical assessment if these occur; do not wait for a routine appointment."]
    ],
    preparation: [
      "Previous ultrasound, CT or other imaging reports and images, if available",
      "Previous hernia repair or abdominal operation notes",
      "Current medicines, supplements and known allergies",
      "Relevant medical conditions, including heart or lung conditions",
      "A note of symptoms, when the bulge appears and whether it changes when lying down",
      "Details of work, exercise or daily activities affected by the hernia"
    ],
    uniqueTitle: "A painful, stuck hernia needs urgent assessment",
    uniqueText: "A hernia bulge that becomes suddenly painful, firm or cannot be pushed back, especially with vomiting, abdominal swelling or inability to pass stool or gas, may indicate a complication. Seek urgent emergency medical care rather than waiting for a scheduled clinic appointment. Do not try to force a painful bulge back into place.",
    related: ["general-surgery", "laparoscopic-surgery", "clinics"],
    sources: [
      ["NHS: Hernia", "https://www.nhs.uk/conditions/hernia/"],
      ["NIDDK: Inguinal Hernia", "https://www.niddk.nih.gov/health-information/digestive-diseases/inguinal-hernia"],
      ["American College of Surgeons: Adult Inguinal and Femoral Groin Hernia Repair", "https://www.facs.org/for-patients/the-day-of-your-surgery/adult-inguinal-and-femoral-groin-hernia-repair/"]
    ],
    faqs: [
      ["What causes a hernia?", "A hernia develops when tissue pushes through a weak area in muscle or connective tissue. Causes and contributing factors vary by hernia type and may include a natural weak area, ageing, previous surgery or increased pressure in the abdomen."],
      ["What are common signs of a hernia?", "A hernia may cause a visible or palpable bulge in the groin, abdomen or near a previous surgical scar. It may become more noticeable with coughing or straining and may be associated with aching or pressure."],
      ["Does every hernia need an operation?", "No. Some minimally symptomatic hernias may be monitored after an individual clinical assessment. Surgery may be discussed for pain, activity limitation, enlargement or concern about complications."],
      ["Can a hernia disappear on its own?", "A hernia in an adult generally does not close or repair itself. Symptoms may vary, and a bulge may become less noticeable when lying down, but medical assessment is still important."],
      ["What is the difference between open and laparoscopic hernia repair?", "Open repair uses an incision near the hernia. Laparoscopic repair uses small incisions, a camera and instruments. The safest suitable approach depends on the hernia type, previous surgery, anatomy and patient factors."],
      ["Is mesh always used in hernia repair?", "No single approach is suitable for every patient. Mesh is used in many repairs, but whether it is appropriate depends on the hernia, operation and clinical circumstances. Discuss the options with the surgeon."],
      ["How long does recovery take after hernia surgery?", "Recovery depends on the type of hernia, open or laparoscopic approach, work and activity demands, general health and whether complications occur. Follow the specific lifting, driving and activity advice provided by the treating team."],
      ["Can exercise make a hernia worse?", "Activity advice depends on the type of hernia and symptoms. Avoid activities that cause significant pain and ask a clinician for guidance on safe movement and lifting while awaiting assessment or recovering from repair."],
      ["What are warning signs of a hernia complication?", "Sudden or worsening pain, a firm or stuck bulge, vomiting, abdominal swelling, skin colour change or inability to pass stool or gas needs urgent emergency medical assessment."],
      ["How can I arrange a hernia consultation in Lahore?", "Contact the clinic on WhatsApp at +92 333 4707345 to confirm the current schedule, appointment availability and location at Iqraa Medical Complex, Johar Town, or Tayyab Medical & Dental Complex, Valencia Town."]
    ]
  },
};

const localPatientNotes: Record<string, string> = {
  "surgical-oncology": "For a cancer surgery opinion in Lahore, bring the biopsy or pathology report, staging scans and the actual scan images where available. If chemotherapy or radiotherapy has already been discussed, bring those notes too so the surgical question can be considered in the wider treatment plan.",
  "breast-cancer-consultation": "For a breast consultation or surgery discussion in Lahore, bring breast ultrasound or mammogram reports and images, biopsy and histopathology reports, ER, PR or HER2 results if available, and previous treatment records. Dr. Zain performs selected breast procedures in appropriate hospitals; confirm the hospital and admission arrangements with the clinic for your case.",
  "colorectal-cancer-consultation": "For a colon or rectal cancer opinion in Lahore, bring colonoscopy and biopsy reports, CT or MRI reports and images, and any previous treatment summaries. The exact tumour site and stage influence which specialist opinions and treatment discussions may be needed.",
  "endocrine-surgery": "For a thyroid or parathyroid consultation in Lahore, bring your existing ultrasound images and reports, thyroid function tests, FNA or pathology results if available, and calcium or PTH results if tested. Do not repeat tests solely for the appointment; the doctor can advise which investigations are relevant.",
  "general-surgery": "For a general surgery consultation in Lahore, bring a brief timeline of your symptoms, current medicines and allergies, relevant blood tests, ultrasound or CT reports and the original scan images if available. Bring previous operation notes or discharge summaries when relevant. Sudden severe or rapidly worsening abdominal pain, collapse, persistent vomiting, significant bleeding or a painful stuck hernia needs urgent medical assessment rather than a routine clinic appointment.",
  "laparoscopic-surgery": "If you are seeking an opinion about keyhole surgery in Lahore, bring the diagnosis, previous operation notes and relevant imaging. Laparoscopy is suitable for selected conditions and patients; the safest approach may be open surgery or a change of plan during an operation.",
  "gastric-cancer-information": "For suspected or confirmed stomach cancer, a Lahore-based surgical opinion should be coordinated with the appropriate gastroenterology, oncology and imaging teams. Bring the endoscopy and biopsy reports, staging scans and treatment recommendations; this educational page does not mean every stomach cancer case is suitable for surgery at these clinics.",
  "thyroid-cancer-information": "For a thyroid cancer surgery consultation in Lahore, bring the ultrasound report and images, FNA or biopsy and cytology/pathology reports, thyroid blood tests, neck imaging and any previous thyroid or neck operation notes. A nodule alone does not mean surgery is required; the decision depends on the full diagnosis and clinical assessment.",
  "ovarian-cancer-information": "A suspected ovarian cancer needs assessment by the appropriate gynaecology or gynaecological oncology team. If a surgical oncology opinion is requested in Lahore, bring pelvic ultrasound or CT/MRI reports, blood test results and any pathology. This page is educational and is not a substitute for specialist referral.",
  "uterine-cancer-information": "Abnormal bleeding, particularly after menopause, should be assessed by a gynaecology service. For a further surgical opinion in Lahore, bring ultrasound findings, endometrial sampling or biopsy reports and any imaging. The appropriate specialist pathway depends on the confirmed diagnosis and pathology.",
  "testicular-cancer-information": "For a testicular cancer surgery consultation in Lahore, bring your ultrasound, tumour-marker results, histopathology and staging scans if available. Contact the clinic before travelling to confirm appointment availability, the proposed hospital arrangement and which specialist reports are needed. Sudden severe testicular pain needs immediate emergency assessment.",
  "esophageal-cancer-information": "For suspected or confirmed oesophageal cancer, bring the endoscopy and biopsy reports, pathology addenda, staging scan reports and original images, referral letter and previous treatment summaries. Contact the clinic before travelling to confirm whether an additional surgical oncology opinion is appropriate. Definitive care should remain coordinated by the specialist upper gastrointestinal or thoracic cancer team. If you cannot swallow liquids or saliva or have breathing difficulty, seek urgent medical care.",
  "sarcoma-information": "For a suspected or confirmed sarcoma, bring the MRI or CT images, biopsy and pathology material, previous operation notes and referral letters. The clinic must confirm in advance whether an additional surgical oncology opinion is appropriate. Sarcoma biopsy and definitive treatment should remain coordinated by the responsible specialist sarcoma multidisciplinary team; do not arrange unplanned removal of a suspicious mass.",
  "gallbladder-surgery-information": "For recurring upper abdominal pain or known gallstones, bring the ultrasound report and images, liver function tests if performed, and details of previous attacks. Fever, jaundice or severe persistent pain needs prompt medical assessment and may require emergency care rather than a routine appointment.",
  "hernia-information": "For a hernia assessment in Lahore, note when the bulge appears, whether it changes when lying down and which activities cause discomfort. Bring previous scan reports and operation notes. A painful, firm or stuck bulge with vomiting or abdominal swelling needs emergency assessment."
};

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return { title: "Surgical Consultation in Lahore" };
  const titles: Record<string, string> = {
    "surgical-oncology": "Surgical Oncology in Lahore",
    "breast-cancer-consultation": "Breast Cancer Surgeon in Lahore | Dr. Zain Tayyab Abbas",
    "colorectal-cancer-consultation": "Colorectal Cancer Surgeon Consultation in Lahore | Dr. Zain Tayyab Abbas",
    "endocrine-surgery": "Endocrine & Thyroid Surgeon Consultation in Lahore | Dr. Zain Tayyab Abbas",
    "general-surgery": "General Surgeon in Lahore | Dr. Zain Tayyab Abbas",
    "laparoscopic-surgery": "Advanced Laparoscopic Surgery in Lahore | Dr. Zain Tayyab Abbas",
    "gastric-cancer-information": "Gastric Cancer Patient Guide | Dr. Zain Tayyab Abbas",
    "thyroid-cancer-information": "Thyroid Cancer Surgeon in Lahore | Surgery Consultation | Dr. Zain Tayyab Abbas",
    "ovarian-cancer-information": "Ovarian Cancer Surgical Oncology Opinion in Lahore | Dr. Zain Tayyab Abbas",
    "uterine-cancer-information": "Uterine Cancer Surgeon in Lahore | Surgery Consultation | Dr. Zain Tayyab Abbas",
    "testicular-cancer-information": "Testicular Cancer Surgeon in Lahore | Surgery Consultation | Dr. Zain Tayyab Abbas",
    "esophageal-cancer-information": "Oesophageal Cancer Surgical Oncology Opinion in Lahore | Dr. Zain Tayyab Abbas",
    "sarcoma-information": "Sarcoma Surgical Oncology Opinion in Lahore | Dr. Zain Tayyab Abbas",
    "gallbladder-surgery-information": "Gallbladder Surgeon Consultation in Lahore | Dr. Zain Tayyab Abbas",
    "hernia-information": "Hernia Surgeon Consultation in Lahore | Dr. Zain Tayyab Abbas"
  };
  const description = service.short;
  const title = titles[slug] ?? service.title + " in Lahore";
  const canonical = "https://drzaintayyab.com/specialties/" + slug;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      siteName: "Dr. Zain Tayyab Abbas"
    },
    twitter: {
      card: "summary",
      title,
      description
    }
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services[slug];
  const educationalOnly = slug.endsWith("-information") && slug !== "thyroid-cancer-information" && slug !== "ovarian-cancer-information" && slug !== "sarcoma-information" && slug !== "esophageal-cancer-information" && slug !== "testicular-cancer-information" && slug !== "uterine-cancer-information";
  const specialistSearchCopy: Record<string, [string, string]> = {
    "breast-cancer-consultation": ["How to choose the best breast cancer surgeon in Lahore", "When comparing breast cancer surgeons in Lahore, ask about relevant breast surgery training, experience with the diagnosis, review of imaging and biopsy results, and the range of appropriate options. Dr. Zain Tayyab Abbas's confirmed breast procedures include lumpectomy, mastectomy, lymph-node surgery, biopsy, oncoplastic surgery and reconstruction. The suitable approach depends on the individual diagnosis and multidisciplinary treatment plan; this page does not claim a universal ranking."],
    "colorectal-cancer-consultation": ["Choosing a colorectal cancer surgeon in Lahore", "Patients looking for a colorectal cancer surgeon in Lahore should ask how colonoscopy, biopsy, histopathology and staging scans will be reviewed, whether surgery is appropriate, and which specialist team will coordinate treatment. A consultation can help clarify the surgical question and next steps. The recommended plan depends on the cancer site, stage and individual findings."],
    "endocrine-surgery": ["Looking for the best endocrine surgeon in Lahore?", "If you are comparing options for an endocrine surgeon in Lahore, look for relevant thyroid and endocrine surgery experience, careful review of ultrasound, thyroid function tests and biopsy findings, a clear explanation of whether surgery is needed, and an honest discussion of risks, alternatives and follow-up. Dr. Zain Tayyab Abbas provides endocrine surgery consultation with a primary focus on thyroid surgery and thyroid cancer surgery assessment. Parathyroid or adrenal operations are not claimed as routine services; contact the clinic to confirm whether an individual case is within his current operative scope. This information helps patients assess suitability and is not a claim of a universal or independently verified ranking."],
    "general-surgery": ["How to choose the best general surgeon in Lahore", "When comparing general surgeons in Lahore, consider relevant qualifications, experience with the condition being assessed, clear explanations of non-surgical and surgical options, hospital arrangements, risks and follow-up. Dr. Zain Tayyab Abbas provides general surgery consultations; the appropriate treatment and any procedure depend on individual assessment and confirmation of suitability."],
    "thyroid-cancer-information": ["How to choose a thyroid cancer surgeon in Lahore", "Patients considering thyroid cancer surgery should ask how the ultrasound, biopsy and pathology findings affect the proposed plan, what surgical options are appropriate, and how the surgeon coordinates care and follow-up. Dr. Zain Tayyab Abbas provides thyroid cancer surgery consultations. The specific operation and treatment pathway depend on the individual case."],
    "gallbladder-surgery-information": ["How to choose the best gallbladder surgeon in Lahore", "When looking for a gallbladder surgeon in Lahore, ask whether your symptoms and ultrasound findings support surgery, what alternatives or further tests may be needed, where a procedure would take place, and what risks and recovery to expect. A consultation with Dr. Zain Tayyab Abbas can assess gallbladder concerns and discuss suitable next steps; the final plan depends on clinical findings."],
    "hernia-information": ["How to choose the best hernia surgeon in Lahore", "Patients comparing hernia surgeons should ask about assessment of the hernia type and location, whether surgery is recommended, which approach may be suitable, the risks of repair, recovery expectations and follow-up. Dr. Zain Tayyab Abbas offers hernia surgery consultation in Lahore. The appropriate technique and treatment plan must be decided after individual examination; no particular repair technique is claimed on this page."],
    "surgical-oncology": ["How to choose the best surgical oncologist in Lahore", "Patients comparing surgical oncologists should look for relevant specialist training, experience with the cancer type, careful review of pathology and imaging, clear discussion of treatment alternatives, and coordination with the wider cancer team. The right specialist depends on the diagnosis and the role surgery may have in the individual treatment plan."],
    "laparoscopic-surgery": ["How to choose the best laparoscopic surgeon in Lahore", "Ask whether a minimally invasive approach is suitable for your specific diagnosis, what alternatives are available, and how the surgeon will manage risks or the possibility of changing to an open operation. Previous surgery, anatomy and general health can affect the safest approach."],
    "sarcoma-information": ["How to choose the best sarcoma surgeon in Lahore", "Sarcoma care should be planned by an experienced multidisciplinary team with the right tumour-specific surgical, oncology, radiology and pathology expertise. Ask how biopsy placement, pathology review, staging and treatment sequencing will be coordinated, and which centre will provide definitive care. A surgical oncology opinion can be one part of that pathway; it does not replace the specialist sarcoma team."],
    "esophageal-cancer-information": ["Choosing an oesophageal cancer surgical opinion in Lahore", "Oesophageal cancer care should be coordinated by a specialist upper gastrointestinal or thoracic cancer team. Ask which centre will coordinate definitive treatment, how endoscopy and pathology will be reviewed, and whether surgery is appropriate alongside other treatments. Arrange an additional surgical oncology opinion only after the clinic confirms that the referral question is within the doctor practice."],
    "uterine-cancer-information": ["How to choose the best uterine cancer surgeon in Lahore", "When searching for the best uterine cancer surgeon in Lahore, patients should look for relevant surgical experience, careful review of biopsy and histopathology, appropriate staging, clear explanation of the proposed operation, risks, alternatives and recovery, and coordination with the gynaecology or gynaecological oncology team. The right plan depends on the cancer type, stage and individual clinical findings; this page does not claim a universal ranking."],
    "testicular-cancer-information": ["How to choose the best testicular cancer surgeon in Lahore", "When searching for the best testicular cancer surgeon in Lahore, patients should compare relevant surgical experience, understanding of the diagnosis and stage, the proposed operation, hospital facilities, risks, alternatives and follow-up. Testicular cancer care also needs coordination with the appropriate urology and oncology specialists. Ask how staging, fertility preservation and any further treatment will be addressed. The right surgeon and treatment plan depend on the tumour type, stage and individual clinical findings; this page does not claim a universal ranking."]
  };
  if (!service) notFound();

  const linkLabels: Record<string, string> = {
    "surgical-oncology": "Surgical oncology consultation",
    "breast-cancer-consultation": "breast cancer consultation",
    "colorectal-cancer-consultation": "colorectal cancer consultation",
    "endocrine-surgery": "endocrine surgery consultation",
    "general-surgery": "general surgery consultation",
    "gallbladder-surgery-information": "gallbladder surgery consultation",
    "hernia-information": "hernia assessment and repair information",
    "thyroid-cancer-information": "thyroid cancer surgery consultation",
    "gastric-cancer-information": "stomach cancer patient information",
    "ovarian-cancer-information": "ovarian cancer surgical oncology opinion",
    "uterine-cancer-information": "uterine cancer patient information",
    "testicular-cancer-information": "testicular cancer patient information",
    "esophageal-cancer-information": "oesophageal cancer patient information",
    "sarcoma-information": "sarcoma surgical oncology opinion",
    "laparoscopic-surgery": "advanced laparoscopic surgery consultation",
    "clinics": "clinic locations and timings"
  };

  if (slug === "breast-cancer-consultation") {
    const breastFaqs = [
      service.faqs[0], service.faqs[3], service.faqs[4],
      service.faqs[5], service.faqs[6], service.faqs[8], service.faqs[10]
    ];
    const procedures = [
      ["Lumpectomy", "Removal of the cancer with a margin of surrounding tissue while preserving much of the breast, when suitable."],
      ["Mastectomy", "Removal of breast tissue when this is the appropriate option for the diagnosis and treatment plan."],
      ["Breast biopsy", "Removal of a tissue sample to help establish or clarify a diagnosis when indicated."],
      ["Lymph node surgery", "Assessment or surgery involving lymph nodes in the armpit as part of an individual treatment plan."],
      ["Oncoplastic breast surgery", "Cancer surgery combined with breast-shaping techniques when clinically appropriate."],
      ["Breast reconstruction", "Reconstruction may be considered at the time of mastectomy or later, depending on the case."]
    ];
    const nanoServices = [
      ["Breast cancer consultation in Lahore", "A focused surgical opinion for a new diagnosis, an abnormal report or a referral to discuss whether breast surgery may form part of care."],
      ["Breast surgeon consultation", "Assessment with a surgeon for breast symptoms, imaging findings, biopsy results and questions about surgical options."],
      ["Breast lump evaluation", "Clinical assessment of a new breast lump, thickening or other change, with advice on whether imaging or tissue diagnosis is needed."],
      ["Breast cancer second opinion", "Review of an existing diagnosis or proposed operation using available imaging, histopathology and previous treatment records."],
      ["Breast ultrasound and mammogram review", "Review of breast imaging reports and available images alongside examination findings; additional imaging is advised only when clinically indicated."],
      ["Breast biopsy and histopathology review", "Discussion of biopsy findings and the pathology report to clarify the diagnosis and relevant next steps."],
      ["ER, PR and HER2 report review", "Explanation of available breast cancer biomarker results and how they contribute to treatment planning with the wider cancer team."],
      ["Breast cancer staging and surgical planning", "Review of tumour details, lymph node findings and available staging investigations to discuss whether an operation is appropriate."],
      ["Breast-conserving surgery consultation", "Discussion of whether lumpectomy may be suitable, including the role of clear margins and any additional treatment recommended by the cancer team."],
      ["Mastectomy consultation", "Assessment of when mastectomy may be considered, its purpose, alternatives and whether reconstruction should also be discussed."],
      ["Breast lymph node surgery consultation", "Discussion of axillary lymph node assessment or surgery where indicated by the diagnosis and individual treatment plan."],
      ["Oncoplastic breast surgery consultation", "Discussion of cancer removal with breast-shaping techniques when the tumour, anatomy and treatment plan make this approach appropriate."],
      ["Breast reconstruction consultation", "Discussion of reconstruction at the time of mastectomy or at a later stage, subject to clinical suitability and hospital-based specialist availability."],
      ["Male breast lump assessment", "Assessment of a breast lump or change in men, with appropriate examination and investigation advice; a lump does not automatically mean cancer."]
    ];
    return (
      <Shell>
        <main>
          <PageHero
            eyebrow="Breast cancer surgery · Lahore"
            title="Breast Cancer Surgeon in Lahore"
            lead="Dr. Zain Tayyab Abbas provides breast cancer surgical consultation and performs selected breast procedures in appropriate hospital settings. Patients can seek an opinion for a breast lump, abnormal imaging, biopsy findings or a breast cancer diagnosis. The recommended next step depends on clinical examination, imaging, pathology and the patient's individual treatment needs."
          />
          <section className="section specialty-detail-section">
            <div className="container content-grid specialty-detail-grid">
              <article className="prose specialty-article">
                <div className="specialty-article-kicker">BREAST SURGERY SERVICES <span>·</span> LAHORE</div>
                <h2 className="specialty-section-title">Breast cancer consultation and surgical planning</h2>
                <p>The consultation brings together your symptoms, examination findings, breast imaging and biopsy or histopathology results. If cancer has been diagnosed, the surgeon reviews the pathology and available treatment records to discuss whether an operation may be appropriate and how it fits into the wider cancer care plan. A breast lump does not automatically mean cancer, and not every patient needs surgery.</p>

                <h2 className="specialty-section-title">When to seek a breast assessment</h2>
                <p>Arrange a clinical assessment if you notice a new breast lump or thickening, a change in breast size or shape, nipple inversion or unusual discharge, persistent skin changes such as dimpling or redness, or a new lump in the armpit. Breast pain can have many causes and does not by itself mean cancer, but persistent or concerning changes should be checked. Assessment may include examination and appropriate imaging or biopsy depending on the findings.</p>

                <h2 className="specialty-section-title">Breast procedures performed</h2>
                <p>Dr. Zain's confirmed breast procedure scope includes the following procedures. The suitable option depends on the diagnosis, tumour features, stage, general health and the overall treatment plan.</p>
                <ul>
                  {procedures.map(([name, detail]) => <li key={name}><strong>{name}:</strong> {detail}</li>)}
                </ul>

                <h2 className="specialty-section-title">Breast cancer services and related consultation areas in Lahore</h2>
                <p>This breast cancer service page brings related patient needs together under one clinical pathway: breast symptom assessment, diagnostic report review, surgical opinion and discussion of appropriate breast procedures. These are consultation topics within the service, not a promise that every investigation or treatment is performed at the clinic. Procedures are arranged in a suitable hospital when indicated.</p>
                <ul>
                  {nanoServices.map(([name, detail]) => <li key={name}><strong>{name}:</strong> {detail}</li>)}
                </ul>

                <h2 className="specialty-section-title">How the consultation helps</h2>
                <ul>
                  <li>Review a new breast lump, breast change or abnormal imaging result</li>
                  <li>Discuss biopsy and histopathology findings, including ER, PR and HER2 results when available</li>
                  <li>Understand whether breast-conserving surgery, mastectomy or lymph node assessment may be relevant</li>
                  <li>Discuss oncoplastic options or reconstruction where appropriate</li>
                  <li>Clarify whether input from medical oncology, radiation oncology or another specialist is also needed</li>
                </ul>

                <h2 className="specialty-section-title">What to bring to your appointment</h2>
                <ul>
                  {service.preparation.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p>Bring the original scan images as well as the written reports, if available. If some reports are pending, contact the clinic to ask whether you should attend with the records you already have.</p>

                <h2 className="specialty-section-title">Hospital-based breast cancer surgery in Lahore</h2>
                <p>Breast cancer operations are arranged in an appropriately equipped hospital, not in the outpatient consultation room. Dr. Zain's hospital arrangement varies according to the case, procedure and clinical requirements. Before surgery, confirm the selected hospital, admission arrangements, facilities, expected stay and follow-up plan with the treating team.</p>

                <h2 className="specialty-section-title">Request a breast cancer consultation</h2>
                <p>Contact the clinic to confirm appointment availability, the current schedule and which Lahore clinic location to visit. If you have already received a diagnosis, you can share the referral and investigation details with the clinic when enquiring.</p>
                <p><a className="button" href="https://wa.me/923334707345">WhatsApp to request an appointment ↗</a></p>
                <p><Link href="/clinics">Clinic locations and timings</Link> · <Link href="/appointment-booking">Appointment information</Link> · <Link href="/specialties/surgical-oncology">Surgical oncology consultation</Link></p>
                <p className="small-note">Breast cancer care may require a multidisciplinary team. Chemotherapy and radiotherapy are provided by the relevant oncology specialists; this page describes Dr. Zain's confirmed breast surgical consultation and procedure scope. The appropriate plan is determined after individual assessment.</p>
              </article>
              <aside className="contact-aside specialty-appointment-card">
                <span className="clinic-index">BREAST SURGERY CONSULTATION</span>
                <h3>Arrange an appointment</h3>
                <p>Contact the clinic to confirm availability, timings and the appropriate location before travelling.</p>
                <a className="button" href="https://wa.me/923334707345">WhatsApp +92 333 4707345 ↗</a>
                <hr />
                <strong>Clinic locations</strong>
                <p>Iqraa Medical Complex, New Building, Extension, Block A, Phase 1, Johar Town, Lahore</p>
                <p>Tayyab Medical &amp; Dental Complex, Plot 153, Valencia Main Boulevard, Block A 2, Valencia Town, Lahore</p>
                <Link className="under-link" href="/clinics">View clinic timings ↗</Link>
              </aside>
            </div>
          </section>

          <section className="section specialty-detail-section">
            <div className="container prose specialty-article">
              <h2 className="specialty-section-title">How to choose the best breast cancer surgeon in Lahore</h2>
              <p>A suitable breast cancer surgeon should review the examination, breast imaging and pathology together, explain breast-conserving surgery and mastectomy when relevant, and discuss lymph node procedures or reconstruction only where appropriate. Ask about hospital arrangements and how the surgical plan fits with oncology care. No single online ranking can determine the right surgeon for every patient.</p>
            </div>
          </section>

          <CTA />

          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
            "@context":"https://schema.org",
            "@type":"Service",
            "name":"Breast Cancer Consultation and Surgery in Lahore",
            "serviceType":"Breast cancer surgical consultation, breast lump assessment, breast biopsy review and surgical planning",
            "description":"Breast cancer assessment and surgical consultation with Dr. Zain Tayyab Abbas in Lahore. The service includes review of breast symptoms, imaging, biopsy and pathology findings, and discussion of suitable surgical options. Procedures are arranged in an appropriate hospital when indicated.",
            "url":"https://drzaintayyab.com/specialties/breast-cancer-consultation",
            "provider":{
              "@type":"Physician",
              "name":"Dr. Zain Tayyab Abbas",
              "medicalSpecialty":"Surgical Oncology"
            },
            "areaServed":{"@type":"City","name":"Lahore","address":{"@type":"PostalAddress","addressLocality":"Lahore","addressRegion":"Punjab","addressCountry":"PK"}},
            "hasOfferCatalog":{
              "@type":"OfferCatalog",
              "name":"Breast cancer consultation areas",
              "itemListElement":nanoServices.map(([name,detail],index)=>({
                "@type":"Offer",
                "itemOffered":{"@type":"Service","name":name,"description":detail},
                "position":index+1
              }))
            }
          })}} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
            "@context":"https://schema.org",
            "@type":"FAQPage",
            "mainEntity":breastFaqs.map(([question,answer])=>({
              "@type":"Question",
              "name":question,
              "acceptedAnswer":{"@type":"Answer","text":answer}
            }))
          })}} />
          <section className="section faq-section specialty-faq-section">
            <div className="container">
              <div className="eyebrow">Frequently asked questions</div>
              <h2>Breast cancer surgery consultation in Lahore</h2>
              <div className="faq-list">
                {breastFaqs.map(([question,answer]) => (
                  <details key={question}>
                    <summary>{question}<span>＋</span></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
      </Shell>
    );
  }




  if (slug === "hernia-information") {
    const herniaFaqs = [
      ["When should I see a hernia surgeon in Lahore?", "Arrange a consultation for a new or enlarging groin or abdominal bulge, discomfort with coughing or lifting, a hernia identified on imaging, or symptoms after a previous repair. Contact the clinic first to confirm that the appointment is appropriate and available."],
      ["Does every hernia need surgery?", "No. Some minimally symptomatic hernias may be monitored after an individual assessment. Repair may be discussed when a hernia causes pain, affects daily activities, enlarges or has features that raise concern about complications."],
      ["What happens during a hernia consultation?", "The surgeon reviews the location and history of the bulge, symptoms, previous operations, medical conditions and available imaging. An examination may be performed, and the doctor discusses whether monitoring, further tests or a surgical opinion is appropriate."],
      ["What types of hernia can be assessed?", "A consultation may assess inguinal, femoral, umbilical, incisional and epigastric hernias. The exact diagnosis and treatment options depend on examination and, when needed, imaging."],
      ["What is the difference between open and laparoscopic hernia repair?", "Open repair uses an incision near the hernia. Laparoscopic repair uses small incisions, a camera and instruments. Neither approach is suitable for everyone; the choice depends on hernia type, anatomy, previous surgery, health and surgical assessment."],
      ["Is mesh always used for hernia repair?", "No. Mesh is commonly used in many hernia repairs, but the decision depends on the hernia, the planned operation and individual clinical factors. Discuss the benefits, risks and alternatives with the operating surgeon."],
      ["Which reports should I bring to a hernia appointment?", "Bring ultrasound or CT reports and images if available, previous hernia or abdominal operation notes, current medicines, allergy information and a note of symptoms and activities affected."],
      ["What are emergency warning signs of a hernia?", "Sudden or worsening pain, a firm or stuck bulge, skin colour change, vomiting, abdominal swelling or inability to pass stool or gas can indicate a serious complication. Seek emergency medical care immediately rather than waiting for a routine appointment."],
      ["How can I book a hernia consultation in Lahore?", "WhatsApp the clinic at +92 333 4707345 to confirm appointment availability, the current schedule and the correct clinic location before travelling."]
    ];
    return (
      <Shell>
        <main>
          <PageHero
            eyebrow="Hernia consultation · General and laparoscopic surgery · Lahore"
            title="Hernia Surgeon Consultation in Lahore"
            lead="Dr. Zain Tayyab Abbas provides consultation for patients with suspected or diagnosed groin, abdominal and incisional hernias. The appointment focuses on confirming the likely hernia type, reviewing symptoms and reports, and discussing whether monitoring, further assessment or repair may be appropriate."
          />
          <section className="section specialty-detail-section">
            <div className="container content-grid specialty-detail-grid">
              <article className="prose specialty-article">
                <div className="specialty-article-kicker">HERNIA CONSULTATION <span>·</span> LAHORE</div>
                <h2 className="specialty-section-title">Hernia assessment and treatment planning</h2>
                <p>A hernia develops when tissue pushes through a weak area in muscle or connective tissue. It may appear as a lump in the groin, abdomen or near a previous surgical incision. During consultation, the doctor reviews when the bulge appears, whether it changes with standing or coughing, any discomfort, previous surgery and other health conditions. Not every hernia needs an immediate operation.</p>
                <h2 className="specialty-section-title">When to seek a hernia consultation</h2>
                <ul>
                  <li>A new lump or bulge in the groin, abdomen or around an old operation scar</li>
                  <li>A bulge that becomes more noticeable when standing, coughing or lifting</li>
                  <li>Aching, heaviness, pressure or discomfort during daily activities</li>
                  <li>A hernia identified on an ultrasound or CT scan</li>
                  <li>Persistent symptoms or concerns after a previous hernia repair</li>
                </ul>
                <p>A new lump should be assessed because not every groin or abdominal swelling is a hernia. The clinician may recommend examination and, if the diagnosis is uncertain, ultrasound or other imaging.</p>
                <h2 className="specialty-section-title">Types of hernia assessed</h2>
                <ul>
                  <li><strong>Inguinal hernia:</strong> a bulge in the groin</li>
                  <li><strong>Femoral hernia:</strong> a bulge near the upper thigh or groin</li>
                  <li><strong>Umbilical hernia:</strong> a bulge around the navel</li>
                  <li><strong>Incisional hernia:</strong> a bulge at or near a previous surgical incision</li>
                  <li><strong>Epigastric hernia:</strong> a bulge in the upper abdominal wall</li>
                </ul>
                <h2 className="specialty-section-title">Hernia treatment options and surgical approach</h2>
                <p>Depending on the hernia type, symptoms and individual risk, the discussion may include watchful waiting, open repair or a laparoscopic approach. Some minimally symptomatic hernias can be monitored with advice about symptoms that need reassessment. Repair may be considered when pain, enlargement, activity limitation or the risk of complications makes intervention appropriate. The safest approach depends on the hernia, previous operations, anatomy, general health and surgical assessment.</p>
                <p>If an operation is being considered, ask about the proposed technique, whether mesh may be used, anaesthesia, expected recovery, restrictions on lifting and the hospital where care would take place. The exact procedure and hospital arrangement must be confirmed for the individual case.</p>
                <h2 className="specialty-section-title">What the consultation covers</h2>
                <ul>
                  <li>Review of the bulge, discomfort and how symptoms change with activity</li>
                  <li>Assessment of previous abdominal or hernia operations</li>
                  <li>Review of ultrasound, CT or other reports and images where available</li>
                  <li>Discussion of monitoring, further investigation or possible repair</li>
                  <li>Explanation of relevant risks, alternatives and recovery questions if surgery is considered</li>
                </ul>
                <h2 className="specialty-section-title">When a hernia may be an emergency</h2>
                <p>Sudden or worsening pain, a bulge that becomes firm or cannot be pushed back, skin colour change, vomiting, abdominal swelling or inability to pass stool or gas may indicate a trapped hernia or another serious complication. Seek emergency medical care immediately. Do not wait for a routine appointment or try to force a painful bulge back into place.</p>
                <h2 className="specialty-section-title">What to bring to your appointment</h2>
                <ul>{service.preparation.map((item) => <li key={item}>{item}</li>)}</ul>
                <p>Bring original scan images as well as written reports if available. Do not delay urgent assessment while collecting records.</p>
                <h2 className="specialty-section-title">Request a hernia consultation in Lahore</h2>
                <p>Contact the clinic to confirm whether the consultation is suitable for your concern, current appointment availability and which location to visit. The clinic can also clarify whether a particular repair option is within the current service arrangement.</p>
                <p><a className="button" href="https://wa.me/923334707345">WhatsApp to request an appointment ↗</a></p>
                <p><Link href="/clinics">Clinic locations and timings</Link> · <Link href="/appointment-booking">Appointment information</Link> · <Link href="/specialties/general-surgery">General surgery consultation</Link> · <Link href="/specialties/laparoscopic-surgery">Advanced laparoscopic surgery consultation</Link></p>
                <p className="small-note">This page describes hernia assessment and consultation. It does not promise that every hernia type or repair technique is offered in every case. The appropriate treatment and hospital arrangement are confirmed after individual assessment.</p>
              </article>
              <aside className="contact-aside specialty-appointment-card">
                <span className="clinic-index">HERNIA CONSULTATION</span>
                <h3>Arrange an appointment</h3>
                <p>Contact the clinic to confirm suitability, availability, timings and the appropriate location before travelling.</p>
                <a className="button" href="https://wa.me/923334707345">WhatsApp +92 333 4707345 ↗</a>
                <hr />
                <strong>Clinic locations</strong>
                <p>Iqraa Medical Complex, New Building, Extension, Block A, Phase 1, Johar Town, Lahore</p>
                <p>Tayyab Medical &amp; Dental Complex, Valencia Town, Lahore</p>
                <Link className="under-link" href="/clinics">View clinic timings ↗</Link>
              </aside>
            </div>
          </section>
          <section className="section specialty-detail-section">
            <div className="container prose specialty-article">
              <h2 className="specialty-section-title">How to choose the best hernia surgeon in Lahore</h2>
              <p>When comparing hernia surgeons, ask about experience assessing your particular hernia type, whether monitoring or repair is appropriate, the reasons for recommending open or laparoscopic repair, mesh-related considerations, hospital arrangements and follow-up. The best choice is the surgeon who can assess your individual case and explain the options clearly; this page does not claim a universal ranking.</p>
            </div>
          </section>

          <CTA />
          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
            "@context":"https://schema.org",
            "@type":"FAQPage",
            "mainEntity":herniaFaqs.map(([question,answer])=>({
              "@type":"Question",
              "name":question,
              "acceptedAnswer":{"@type":"Answer","text":answer}
            }))
          })}} />
          <section className="section faq-section specialty-faq-section">
            <div className="container">
              <div className="eyebrow">Frequently asked questions</div>
              <h2>Hernia consultation in Lahore</h2>
              <div className="faq-list">
                {herniaFaqs.map(([question,answer]) => (
                  <details key={question}>
                    <summary>{question}<span>＋</span></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
      </Shell>
    );
  }

  if (slug === "gallbladder-surgery-information") {
    const gallbladderFaqs = [
      ["When should I see a gallbladder surgeon in Lahore?", "Arrange a consultation if you have recurring pain in the upper right or upper middle abdomen, gallstones on ultrasound, or a referral for gallbladder surgery. Contact the clinic first to confirm appointment availability and the current service arrangements."],
      ["Does every gallstone need gallbladder surgery?", "No. Gallstones that cause no symptoms often do not need treatment. Surgery may be discussed for recurring symptoms or complications, based on the diagnosis, ultrasound findings, general health and individual risks."],
      ["What happens during a gallbladder consultation?", "The surgeon reviews the history and pattern of pain, associated symptoms, medical conditions, medicines, ultrasound findings and relevant blood tests. The consultation helps determine whether observation, further tests or a discussion about surgery is appropriate."],
      ["What is laparoscopic gallbladder surgery?", "Laparoscopic cholecystectomy removes the gallbladder through small abdominal incisions using a camera and instruments. It is commonly used when suitable, but the safest approach depends on the patient's condition and operative findings."],
      ["Can gallbladder surgery be performed as open surgery?", "Yes. Open surgery may be appropriate in some circumstances, and an operation that begins laparoscopically may need to be changed to an open approach for safety. The surgeon explains the reason and options for the individual case."],
      ["What tests should I bring to a gallbladder surgery consultation?", "Bring your abdominal ultrasound report and images, liver function tests and other recent blood results, previous emergency or hospital records, current medicines and details of your pain episodes."],
      ["What are warning signs of a gallbladder complication?", "Severe or persistent abdominal pain, fever or chills, repeated vomiting, or yellowing of the skin or eyes needs urgent medical assessment. Do not wait for a routine appointment if these symptoms occur."],
      ["How long is recovery after gallbladder removal?", "Recovery varies with the surgical approach, general health and whether complications occur. Recovery is usually longer after open surgery than after an uncomplicated laparoscopic operation. Follow the operating team's instructions."],
      ["What are the risks of gallbladder removal?", "Potential risks include bleeding, infection, anaesthetic complications, bile leakage and bile duct injury. Individual risks vary, so discuss the expected benefits, alternatives and risks with the operating surgeon before consenting."],
      ["How can I book a gallbladder surgery consultation in Lahore?", "WhatsApp the clinic at +92 333 4707345 to confirm appointment availability, current timings, the appropriate clinic location and whether the proposed procedure can be arranged for your case."]
    ];
    return (
      <Shell>
        <main>
          <PageHero
            eyebrow="Gallbladder surgery consultation · General and laparoscopic surgery · Lahore"
            title="Gallbladder Surgeon Consultation in Lahore"
            lead="Dr. Zain Tayyab Abbas provides consultation for patients with gallstones, recurring gallbladder pain or suspected gallbladder disease. The appointment reviews symptoms, ultrasound and blood test findings, and whether gallbladder removal may be appropriate. The procedure and hospital arrangement are confirmed for each individual case."
          />
          <section className="section specialty-detail-section">
            <div className="container content-grid specialty-detail-grid">
              <article className="prose specialty-article">
                <div className="specialty-article-kicker">GALLBLADDER SURGERY CONSULTATION <span>·</span> LAHORE</div>
                <h2 className="specialty-section-title">Gallstone and gallbladder assessment</h2>
                <p>Gallstones may cause no symptoms, or they may lead to repeated episodes of pain in the upper right or upper middle abdomen, sometimes with nausea or vomiting. Similar symptoms can have other causes, so assessment should consider the full history, examination and investigation results rather than assuming that every abdominal pain episode is due to gallstones.</p>
                <h2 className="specialty-section-title">When to seek a gallbladder surgeon's opinion</h2>
                <ul>
                  <li>Gallstones identified on an abdominal ultrasound</li>
                  <li>Repeated pain in the upper right or upper middle abdomen</li>
                  <li>Episodes of pain associated with nausea or vomiting</li>
                  <li>A previous emergency visit or hospital admission for suspected gallbladder inflammation</li>
                  <li>A referral to discuss gallbladder removal or another treatment option</li>
                </ul>
                <h2 className="specialty-section-title">What the consultation covers</h2>
                <ul>
                  <li>Review of pain episodes, associated symptoms and relevant medical history</li>
                  <li>Review of ultrasound findings and liver function or other blood tests, if available</li>
                  <li>Assessment of whether the symptoms and investigations are consistent with gallstone disease</li>
                  <li>Discussion of observation, further investigations or whether gallbladder removal may be appropriate</li>
                  <li>Explanation of the proposed approach, relevant risks, alternatives and recovery if surgery is considered</li>
                </ul>
                <h2 className="specialty-section-title">Laparoscopic gallbladder removal (cholecystectomy)</h2>
                <p>Laparoscopic cholecystectomy removes the gallbladder through small abdominal incisions using a camera and surgical instruments. It is a commonly used approach when clinically suitable. Dr. Zain's public provider listings include gallbladder surgery and laparoscopic treatment for gallstones; patients should contact the clinic to confirm the current procedure arrangement, operating hospital and suitability for their case.</p>
                <p>Open surgery may be safer in some circumstances, including certain cases involving inflammation, scarring or difficult anatomy. An operation that starts laparoscopically may also need to be changed to an open approach if this is the safer option. The final decision depends on the clinical assessment and operative findings.</p>
                <h2 className="specialty-section-title">When a gallbladder problem may be urgent</h2>
                <p>Seek urgent medical assessment for severe or persistent abdominal pain, fever or chills, repeated vomiting, or yellowing of the skin or eyes. These symptoms can indicate inflammation, infection or a blocked bile duct. Do not wait for a routine clinic appointment if symptoms are severe or rapidly worsening.</p>
                <h2 className="specialty-section-title">What to bring to your appointment</h2>
                <ul>{service.preparation.map((item) => <li key={item}>{item}</li>)}</ul>
                <p>Bring the actual ultrasound images as well as the written report if available. Do not delay urgent medical care while collecting records.</p>
                <h2 className="specialty-section-title">Request a gallbladder surgery consultation in Lahore</h2>
                <p>Contact the clinic before travelling to confirm appointment availability, the correct location and whether the proposed procedure can be arranged for your case. Hospital arrangements may vary according to the procedure and individual clinical needs.</p>
                <p><a className="button" href="https://wa.me/923334707345">WhatsApp to request an appointment ↗</a></p>
                <p><Link href="/clinics">Clinic locations and timings</Link> · <Link href="/appointment-booking">Appointment information</Link> · <Link href="/specialties/general-surgery">General surgery consultation</Link> · <Link href="/specialties/laparoscopic-surgery">Advanced laparoscopic surgery consultation</Link></p>
                <p className="small-note">Not every gallstone requires surgery, and not every patient is suitable for a laparoscopic approach. The decision, procedure and hospital arrangement are confirmed after individual assessment.</p>
              </article>
              <aside className="contact-aside specialty-appointment-card">
                <span className="clinic-index">GALLBLADDER SURGERY CONSULTATION</span>
                <h3>Arrange an appointment</h3>
                <p>WhatsApp the clinic to confirm suitability, availability, timings and the appropriate location before travelling.</p>
                <a className="button" href="https://wa.me/923334707345">WhatsApp +92 333 4707345 ↗</a>
                <hr />
                <strong>Clinic locations</strong>
                <p>Iqraa Medical Complex, New Building, Extension, Block A, Phase 1, Johar Town, Lahore</p>
                <p>Tayyab Medical &amp; Dental Complex, Valencia Town, Lahore</p>
                <Link className="under-link" href="/clinics">View clinic timings ↗</Link>
              </aside>
            </div>
          </section>
          <section className="section specialty-detail-section">
            <div className="container prose specialty-article">
              <h2 className="specialty-section-title">How to choose the best gallbladder surgeon in Lahore</h2>
              <p>When comparing gallbladder surgeons, ask whether the diagnosis and ultrasound findings support surgery, whether a laparoscopic or open approach is appropriate, how complications or a change in approach would be managed, which hospital would be used and what follow-up is provided. The right surgeon should explain the benefits, alternatives and individual risks clearly; no online ranking can determine the best choice for every patient.</p>
            </div>
          </section>
          <CTA />
          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
            "@context":"https://schema.org",
            "@type":"FAQPage",
            "mainEntity":gallbladderFaqs.map(([question,answer])=>({
              "@type":"Question",
              "name":question,
              "acceptedAnswer":{"@type":"Answer","text":answer}
            }))
          })}} />
          <section className="section faq-section specialty-faq-section">
            <div className="container">
              <div className="eyebrow">Frequently asked questions</div>
              <h2>Gallbladder surgery consultation in Lahore</h2>
              <div className="faq-list">
                {gallbladderFaqs.map(([question,answer]) => (
                  <details key={question}>
                    <summary>{question}<span>＋</span></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
      </Shell>
    );
  }

  if (slug === "endocrine-surgery") {
    const endocrineFaqs = [
      ["What does an endocrine surgeon assess?", "An endocrine surgery consultation may review thyroid conditions and, where appropriate, selected parathyroid, calcium-balance, adrenal gland or endocrine tumour concerns. The doctor reviews the diagnosis, symptoms, examination and available investigations to decide whether a surgical opinion or another specialist pathway is appropriate."],
      ["When should I see an endocrine surgeon for a thyroid nodule?", "A specialist opinion may be appropriate when a thyroid nodule has concerning ultrasound or biopsy findings, is growing, causes pressure or swallowing symptoms, or has been referred for surgical assessment. Many thyroid nodules do not need surgery."],
      ["Does every thyroid nodule need an operation?", "No. Many thyroid nodules are monitored rather than removed. The decision depends on ultrasound features, size, symptoms, biopsy findings when indicated and the overall clinical picture."],
      ["What is the difference between thyroidectomy and total thyroidectomy?", "Thyroidectomy is a general term for an operation to remove part or all of the thyroid gland. Total thyroidectomy means removing the entire thyroid gland. The appropriate extent depends on the diagnosis, clinical findings and discussion of benefits and risks."],
      ["When is thyroid cancer surgery considered?", "Surgery may be considered for selected thyroid cancers after review of the cancer type, ultrasound, biopsy or pathology, extent of disease and the patient's health. The recommended operation and any additional treatment are individualised."],
      ["Can goitre require thyroid surgery?", "Surgery may be discussed when an enlarged thyroid causes pressure, difficulty swallowing or breathing, or other clinically significant problems. The need for an operation depends on the cause, symptoms and investigation results."],
      ["What is hyperparathyroidism and when might surgery be discussed?", "Hyperparathyroidism involves excess parathyroid hormone and may be associated with abnormal blood calcium. Assessment can include calcium, PTH, kidney function and vitamin D results. Surgery may be considered in selected cases after the biochemical diagnosis and clinical indications are reviewed."],
      ["What should I know about parathyroid surgery?", "Parathyroid surgery may be considered for selected parathyroid disorders, including some cases of primary hyperparathyroidism. Blood tests establish the diagnosis; ultrasound or other localisation imaging may help plan an operation but does not diagnose the condition by itself."],
      ["Does an adrenal gland tumour always need surgery?", "No. Adrenal findings vary, and not every adrenal nodule or tumour requires an operation. Assessment may involve imaging, hormone tests and review by the relevant specialists. The next step depends on the tumour's features, hormone activity and the patient's health."],
      ["What is endocrine tumour surgery?", "Endocrine tumour surgery refers to operations for selected tumours arising in hormone-producing glands such as the thyroid, parathyroid or adrenal glands. The treatment pathway depends on the tumour's origin, pathology, hormone activity, imaging and individual clinical assessment."],
      ["Which reports should I bring to an endocrine surgery consultation?", "Bring thyroid ultrasound reports and images, thyroid function tests such as TSH, any fine needle aspiration (FNA) or histopathology report, and—if relevant—calcium, PTH, vitamin D, kidney function, adrenal hormone test or adrenal imaging results. Do not repeat tests solely for the appointment."],
      ["How do I book an endocrine surgeon consultation in Lahore?", "Contact the clinic on WhatsApp at +92 333 4707345 to confirm the current appointment schedule, the suitability of the concern and the location. Consultations are listed at Iqraa Medical Complex in Johar Town and Tayyab Medical & Dental Complex in Valencia Town; confirm timings before travelling."]
    ];
    return (
      <Shell>
        <main>
          <PageHero
            eyebrow="Endocrine surgery · Thyroid, parathyroid and adrenal assessment · Lahore"
            title="Endocrine Surgeon Consultation in Lahore"
            lead="Dr. Zain Tayyab Abbas provides endocrine surgery consultation in Lahore, primarily focused on thyroid surgery and thyroid cancer assessment. Patients may also contact the clinic about selected parathyroid, hyperparathyroidism, adrenal gland or endocrine tumour concerns so the team can confirm whether the case is suitable for consultation or requires another specialist pathway."
          />
          <section className="section specialty-detail-section">
            <div className="container content-grid specialty-detail-grid">
              <article className="prose specialty-article">
                <div className="specialty-article-kicker">THYROID SURGERY CONSULTATION <span>·</span> LAHORE</div>
                <h2 className="specialty-section-title">Thyroid surgery consultation in Lahore</h2>
                <p>A consultation may be useful when a thyroid nodule, enlarged thyroid or test result has led to a referral for a surgical opinion. Dr. Zain reviews the clinical history, neck examination findings, thyroid function tests, ultrasound and biopsy or pathology reports where available. The discussion helps clarify whether monitoring, further assessment or surgery may be appropriate. A thyroid nodule does not automatically mean cancer and does not always require an operation.</p>
                <h2 className="specialty-section-title">Endocrine surgery services and assessment in Lahore</h2>
                <p>The following service topics help patients understand the endocrine conditions and procedures that may be discussed during a specialist consultation. The main focus of this page is thyroid surgery. Parathyroid and adrenal concerns require review of the relevant reports first; contact the clinic to confirm whether a particular case is within the doctor's current operative scope or needs coordinated referral.</p>
                <ul>
                  <li><strong>Thyroid Surgery:</strong> assessment of thyroid conditions where monitoring, further testing or an operation may be considered, based on ultrasound, thyroid function and biopsy findings.</li>
                  <li><strong>Thyroidectomy:</strong> discussion of partial or complete thyroid removal for selected thyroid conditions, with the extent of surgery guided by diagnosis and clinical findings.</li>
                  <li><strong>Total Thyroidectomy:</strong> assessment for cases where complete removal of the thyroid gland may be recommended, including selected thyroid cancers or other clinically significant conditions.</li>
                  <li><strong>Thyroid Cancer Surgery:</strong> review of biopsy or pathology, ultrasound and disease extent to discuss whether surgery forms part of an individual thyroid cancer treatment plan.</li>
                  <li><strong>Thyroid Nodule Evaluation:</strong> clinical review of thyroid lumps or nodules, ultrasound features, thyroid blood tests and fine needle aspiration (FNA) results where indicated. Many nodules do not require surgery.</li>
                  <li><strong>Goiter Surgery:</strong> assessment of an enlarged thyroid when it causes pressure, swallowing or breathing symptoms, or has other findings that may warrant a surgical opinion.</li>
                  <li><strong>Parathyroid Surgery:</strong> review of diagnosed parathyroid disorders, calcium and parathyroid hormone (PTH) results, and relevant localisation imaging when an operation is being considered.</li>
                  <li><strong>Hyperparathyroidism Surgery:</strong> assessment of selected cases of overactive parathyroid glands, using biochemical results and clinical indications to determine whether surgery should be discussed.</li>
                  <li><strong>Adrenal Gland Surgery:</strong> review of adrenal masses or suspected hormone-producing adrenal conditions alongside imaging and hormone test results; not every adrenal finding requires surgery.</li>
                  <li><strong>Endocrine Tumor Surgery:</strong> assessment and treatment-planning discussion for selected tumours involving endocrine glands, with the pathway based on tumour origin, pathology, hormone activity and staging.</li>
                </ul>


                <h2 className="specialty-section-title">Thyroid conditions that may need a surgical opinion</h2>
                <ul>
                  <li><strong>Thyroid nodules:</strong> review of ultrasound features, growth, symptoms and biopsy findings where available</li>
                  <li><strong>Goitre or enlarged thyroid:</strong> assessment when enlargement causes pressure, swallowing difficulty or other significant symptoms</li>
                  <li><strong>Suspicious thyroid biopsy:</strong> discussion of cytology or histopathology results and the next appropriate step</li>
                  <li><strong>Confirmed thyroid cancer:</strong> surgical consultation and discussion of the role and extent of an operation within the individual care plan</li>
                </ul>

                <h2 className="specialty-section-title">Thyroid cancer surgery and treatment planning</h2>
                <p>When thyroid cancer is diagnosed or strongly suspected, the surgical discussion depends on the cancer type, biopsy or pathology findings, ultrasound, extent of disease and the patient's health. The appropriate operation, if needed, is individualised. Some patients need surgery, while others may require additional assessment or a different management approach. The treating team should explain the expected benefits, risks, alternatives and follow-up requirements.</p>

                <h2 className="specialty-section-title">What the consultation covers</h2>
                <ul>
                  <li>Review of symptoms, medical history and previous thyroid treatment</li>
                  <li>Examination findings and review of thyroid ultrasound images and report</li>
                  <li>Review of TSH and other thyroid function results already available</li>
                  <li>Review of FNA, cytology or histopathology reports where performed</li>
                  <li>Discussion of whether monitoring, further investigation or thyroid surgery should be considered</li>
                </ul>

                <h2 className="specialty-section-title">When to seek prompt medical assessment</h2>
                <p>Seek prompt medical assessment for a rapidly enlarging neck swelling, new or worsening difficulty swallowing, persistent voice change or breathing difficulty. Severe breathing difficulty requires emergency care rather than a routine clinic appointment.</p>

                <h2 className="specialty-section-title">What to bring to your appointment</h2>
                <ul>
                  <li>Thyroid or neck ultrasound report and original images</li>
                  <li>Thyroid function tests, including TSH and other results if performed</li>
                  <li>FNA, cytology or histopathology report, if available</li>
                  <li>Previous specialist letters, operation notes or treatment summaries</li>
                  <li>Current medicines and relevant medical history</li>
                </ul>
                <p>Bring the tests you already have; do not arrange or repeat investigations solely because they appear on this list. The clinician can advise which additional tests, if any, are relevant.</p>

                <h2 className="specialty-section-title">Request a thyroid surgery consultation in Lahore</h2>
                <p>Contact the clinic to confirm appointment availability, the current schedule and which Lahore location to visit. If you have an ultrasound, biopsy report or thyroid cancer diagnosis, mention it when enquiring.</p>
                <p><a className="button" href="https://wa.me/923334707345">WhatsApp to request an appointment ↗</a></p>
                <p><Link href="/clinics">Clinic locations and timings</Link> · <Link href="/appointment-booking">Appointment information</Link> · <Link href="/specialties/thyroid-cancer-information">Thyroid cancer and nodule information</Link> · <Link href="/specialties/surgical-oncology">Surgical oncology consultation</Link></p>
                <p className="small-note">This page describes thyroid surgery consultation. It does not mean every thyroid nodule requires surgery or that a particular operation is suitable for every patient. The recommendation depends on individual assessment.</p>
              </article>
              <aside className="contact-aside specialty-appointment-card">
                <span className="clinic-index">THYROID SURGERY CONSULTATION</span>
                <h3>Arrange an appointment</h3>
                <p>Contact the clinic to confirm availability, timings and the appropriate location before travelling.</p>
                <a className="button" href="https://wa.me/923334707345">WhatsApp +92 333 4707345 ↗</a>
                <hr />
                <strong>Clinic locations</strong>
                <p>Iqraa Medical Complex, New Building, Extension, Block A, Phase 1, Johar Town, Lahore</p>
                <p>Tayyab Medical &amp; Dental Complex, Plot 153, Valencia Main Boulevard, Block A 2, Valencia Town, Lahore</p>
                <Link className="under-link" href="/clinics">View clinic timings ↗</Link>
              </aside>
            </div>
          </section>

          <section className="section specialty-detail-section">
            <div className="container prose specialty-article">
              <h2 className="specialty-section-title">How to choose the best thyroid surgeon in Lahore</h2>
              <p>For a thyroid surgery opinion, look for a surgeon who reviews ultrasound findings, thyroid function tests and biopsy or cytology results together, explains whether monitoring or surgery is appropriate, and discusses the benefits and risks of the proposed operation. A thyroid nodule does not automatically require surgery.</p>
            </div>
          </section>

          <CTA />

          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
            "@context":"https://schema.org",
            "@type":"FAQPage",
            mainEntity:endocrineFaqs.map(([question,answer])=>({
              "@type":"Question",
              name:question,
              acceptedAnswer:{"@type":"Answer",text:answer}
            }))
          })}} />
          <section className="section faq-section specialty-faq-section">
            <div className="container">
              <div className="eyebrow">Frequently asked questions</div>
              <h2>Endocrine surgeon consultation in Lahore</h2>
              <div className="faq-list">
                {endocrineFaqs.map(([question,answer]) => (
                  <details key={question}>
                    <summary>{question}<span>＋</span></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
      </Shell>
    );
  }

  if (slug === "general-surgery") {
    const generalFaqs = [
      service.faqs[0], service.faqs[1], service.faqs[3],
      service.faqs[4], service.faqs[8], service.faqs[9]
    ];
    return (
      <Shell>
        <main>
          <PageHero
            eyebrow="General surgery consultation · Lahore"
            title="General Surgeon in Lahore"
            lead="Dr. Zain Tayyab Abbas provides general surgery consultation in Lahore for assessment of hernia, gallbladder, appendix and other abdominal or soft-tissue concerns. Bring your symptoms, previous reports and referral details for an individual surgical opinion."
          />
          <section className="section specialty-detail-section">
            <div className="container content-grid specialty-detail-grid">
              <article className="prose specialty-article">
                <div className="specialty-article-kicker">GENERAL SURGERY CONSULTATION <span>·</span> LAHORE</div>
                <h2 className="specialty-section-title">General surgical assessment in Lahore</h2>
                <p>Patients may book a consultation for a new or ongoing concern that may need surgical assessment. The appointment starts with the symptoms, medical history and examination, followed by review of relevant blood tests and imaging. The aim is to explain what the findings may mean and whether further investigation, monitoring, treatment discussion or another specialist referral is appropriate.</p>

                <h2 className="specialty-section-title">Common reasons to seek a general surgeon's opinion</h2>
                <ul>
                  <li><strong>Hernia or abdominal wall lump:</strong> assessment of a bulge, discomfort or symptoms that change with coughing, lifting or straining</li>
                  <li><strong>Gallbladder and gallstone concerns:</strong> review of abdominal pain, ultrasound findings or a previous diagnosis of gallstones</li>
                  <li><strong>Appendix and lower abdominal pain:</strong> advice on whether symptoms and investigations need urgent or further assessment</li>
                  <li><strong>Other abdominal or digestive symptoms:</strong> review of persistent symptoms and whether a surgical opinion is needed</li>
                  <li><strong>Surgical wound concerns:</strong> assessment of a wound problem or a question following an operation</li>
                </ul>
                <p>These concerns can have different causes, and not all require an operation. Suspected appendicitis and severe or worsening abdominal symptoms need prompt medical assessment, not a routine appointment.</p>

                <h2 className="specialty-section-title">What the consultation covers</h2>
                <ul>
                  <li>Review of symptoms, medical history, medicines and previous operations</li>
                  <li>Clinical assessment of the concern and review of available reports</li>
                  <li>Discussion of whether blood tests, ultrasound, CT or another investigation may be needed</li>
                  <li>Explanation of suitable next steps, including monitoring, treatment discussion or referral where appropriate</li>
                  <li>Discussion of whether a separate specialist or hospital-based assessment is needed</li>
                </ul>

                <h2 className="specialty-section-title">When to seek urgent medical care</h2>
                <p>Do not wait for a routine clinic appointment if you have sudden severe or rapidly worsening abdominal pain, repeated vomiting, fainting, significant bleeding, fever with worsening abdominal symptoms, yellowing of the eyes or skin with abdominal pain, or a painful, firm hernia bulge that cannot be pushed back. Seek urgent medical assessment.</p>

                <h2 className="specialty-section-title">What to bring to your appointment</h2>
                <ul>
                  {service.preparation.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p>Bring both the written imaging report and the original images if available. If you have already been assessed at a hospital, bring the discharge summary and any treatment advice you received.</p>

                <h2 className="specialty-section-title">Arrange a general surgery consultation in Lahore</h2>
                <p>Contact the clinic to confirm appointment availability, the current schedule and which location is suitable for your visit. If you have a referral or recent scan, mention it when enquiring.</p>
                <p><a className="button" href="https://wa.me/923334707345">WhatsApp to request an appointment ↗</a></p>
                <p><Link href="/clinics">Clinic locations and timings</Link> · <Link href="/appointment-booking">Appointment information</Link> · <Link href="/specialties/laparoscopic-surgery">Advanced laparoscopic surgery consultation</Link> · <Link href="/specialties/surgical-oncology">Surgical oncology consultation</Link></p>
                <p className="small-note">This page describes general surgery consultation and assessment. It does not guarantee that a particular operation or technique will be offered. Any treatment decision depends on the diagnosis, clinical findings, available facilities and the patient's individual needs.</p>
              </article>
              <aside className="contact-aside specialty-appointment-card">
                <span className="clinic-index">GENERAL SURGERY CONSULTATION</span>
                <h3>Arrange an appointment</h3>
                <p>Contact the clinic to confirm availability, timings and the appropriate location before travelling.</p>
                <a className="button" href="https://wa.me/923334707345">WhatsApp +92 333 4707345 ↗</a>
                <hr />
                <strong>Clinic locations</strong>
                <p>Iqraa Medical Complex, New Building, Extension, Block A, Phase 1, Johar Town, Lahore</p>
                <p>Tayyab Medical &amp; Dental Complex, Plot 153, Valencia Main Boulevard, Block A 2, Valencia Town, Lahore</p>
                <Link className="under-link" href="/clinics">View clinic timings ↗</Link>
              </aside>
            </div>
          </section>

          <section className="section specialty-detail-section">
            <div className="container prose specialty-article">
              <h2 className="specialty-section-title">How to choose the best general surgeon in Lahore</h2>
              <p>When choosing a general surgeon, consider whether the surgeon regularly assesses the type of problem you have, reviews relevant investigations, explains non-surgical and surgical options, and is clear about the hospital and follow-up arrangements if an operation is advised. The right choice depends on the condition and your individual needs.</p>
            </div>
          </section>

          <CTA />

          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
            "@context":"https://schema.org",
            "@type":"FAQPage",
            mainEntity:generalFaqs.map(([question,answer])=>({
              "@type":"Question",
              name:question,
              acceptedAnswer:{"@type":"Answer",text:answer}
            }))
          })}} />
          <section className="section faq-section specialty-faq-section">
            <div className="container">
              <div className="eyebrow">Frequently asked questions</div>
              <h2>General surgeon consultation in Lahore</h2>
              <div className="faq-list">
                {generalFaqs.map(([question,answer]) => (
                  <details key={question}>
                    <summary>{question}<span>＋</span></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
      </Shell>
    );
  }

  if (slug === "colorectal-cancer-consultation") {
    const colorectalFaqs = [
      service.faqs[1], service.faqs[2], service.faqs[3],
      service.faqs[4], service.faqs[6], service.faqs[8], service.faqs[9]
    ];
    return (
      <Shell>
        <main>
          <PageHero
            eyebrow="Colorectal cancer surgical consultation · Lahore"
            title="Colorectal Cancer Surgeon Consultation in Lahore"
            lead="Dr. Zain Tayyab Abbas provides surgical oncology consultation in Lahore for patients with a colon or rectal cancer diagnosis, biopsy findings or a referral for a surgical opinion. The consultation reviews the tumour location, colonoscopy and pathology findings, staging scans and previous treatment to discuss whether surgery may have a role in the individual care plan."
          />
          <section className="section specialty-detail-section">
            <div className="container content-grid specialty-detail-grid">
              <article className="prose specialty-article">
                <div className="specialty-article-kicker">COLORECTAL CANCER CONSULTATION <span>·</span> LAHORE</div>
                <h2 className="specialty-section-title">Colon and rectal cancer surgical consultation</h2>
                <p>Patients may request a consultation after a colonoscopy or biopsy identifies a suspicious area, after receiving a colorectal cancer diagnosis, or when their treating team recommends a surgical opinion. The discussion is based on the exact site of the cancer, histopathology, staging investigations, previous treatment and general health. Not every patient needs an operation, and treatment decisions may involve other cancer specialists.</p>

                <h2 className="specialty-section-title">When to seek a colorectal assessment</h2>
                <p>Arrange medical assessment for blood in the stool, a persistent change in bowel habits, ongoing abdominal discomfort, unexplained weight loss or iron-deficiency anaemia. These symptoms can have causes other than cancer and do not establish a diagnosis by themselves. If you already have a colonoscopy, biopsy or scan result, bring it for review. Severe abdominal pain, repeated vomiting, heavy bleeding or inability to pass stool or gas needs urgent medical assessment rather than a routine appointment.</p>

                <h2 className="specialty-section-title">What the consultation covers</h2>
                <ul>
                  <li>Review of colonoscopy or sigmoidoscopy findings and the exact location of the abnormal area</li>
                  <li>Review of biopsy and histopathology reports</li>
                  <li>Discussion of CT, pelvic MRI or other staging scans, where relevant</li>
                  <li>Consideration of whether a surgical opinion or further specialist assessment is appropriate</li>
                  <li>Discussion of how surgery may fit alongside medical oncology or radiation oncology treatment, if required</li>
                </ul>

                <h2 className="specialty-section-title">Colon cancer and rectal cancer need individual planning</h2>
                <p>Colon and rectal cancers can require different investigations and treatment sequences. The location and extent of the tumour, pathology, lymph node findings, any spread elsewhere and the patient's health all influence the plan. Some rectal cancers may need treatment before an operation; other cases follow a different sequence. The appropriate team should explain the purpose, expected benefits, risks and alternatives of each proposed step.</p>

                <h2 className="specialty-section-title">Surgical options and treatment coordination</h2>
                <p>When surgery is being considered, the consultation can help clarify the surgical question, the information needed to make a decision and whether further specialist input is required. The type and timing of any operation depend on the individual diagnosis and multidisciplinary treatment plan. Possible issues to discuss with the treating team may include bowel resection, whether a bowel connection is appropriate, the possibility of a temporary or permanent stoma, and whether an open or minimally invasive approach is suitable. This page describes consultation and treatment planning; it does not promise that a particular operation or technique will be offered in every case.</p>

                <h2 className="specialty-section-title">What to bring to your appointment</h2>
                <ul>
                  {service.preparation.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p>Bring the original scan images as well as the written reports, if available. For rectal cancer, include pelvic MRI reports and images if this investigation has been performed. If some reports are pending, contact the clinic to ask whether you should attend with the records already available.</p>

                <h2 className="specialty-section-title">Hospital arrangements and specialist care</h2>
                <p>If an operation is considered appropriate, the hospital and arrangements depend on the case, planned procedure and clinical requirements. Confirm the proposed hospital, admission details, facilities and follow-up plan with the treating team. Colorectal cancer care may also involve medical oncology, radiation oncology, radiology, pathology and other specialists.</p>

                <h2 className="specialty-section-title">Request a colorectal cancer consultation in Lahore</h2>
                <p>Contact the clinic to confirm appointment availability, the current schedule and which Lahore clinic location to visit. If you have a diagnosis or referral, you can share the colonoscopy, biopsy and imaging details when enquiring.</p>
                <p><a className="button" href="https://wa.me/923334707345">WhatsApp to request an appointment ↗</a></p>
                <p><Link href="/clinics">Clinic locations and timings</Link> · <Link href="/appointment-booking">Appointment information</Link> · <Link href="/specialties/surgical-oncology">Surgical oncology consultation</Link> · <Link href="/specialties/laparoscopic-surgery">Advanced laparoscopic surgery consultation</Link></p>
                <p className="small-note">This page describes a surgical oncology consultation and does not replace an individual assessment. The appropriate treatment pathway depends on the cancer site, stage, pathology and overall health. Chemotherapy and radiotherapy decisions should be coordinated with the relevant oncology specialists.</p>
              </article>
              <aside className="contact-aside specialty-appointment-card">
                <span className="clinic-index">COLORECTAL CANCER CONSULTATION</span>
                <h3>Arrange an appointment</h3>
                <p>Contact the clinic to confirm availability, timings and the appropriate location before travelling.</p>
                <a className="button" href="https://wa.me/923334707345">WhatsApp +92 333 4707345 ↗</a>
                <hr />
                <strong>Clinic locations</strong>
                <p>Iqraa Medical Complex, New Building, Extension, Block A, Phase 1, Johar Town, Lahore</p>
                <p>Tayyab Medical &amp; Dental Complex, Plot 153, Valencia Main Boulevard, Block A 2, Valencia Town, Lahore</p>
                <Link className="under-link" href="/clinics">View clinic timings ↗</Link>
              </aside>
            </div>
          </section>

          <section className="section specialty-detail-section">
            <div className="container prose specialty-article">
              <h2 className="specialty-section-title">How to choose the best colorectal cancer surgeon in Lahore</h2>
              <p>When comparing surgeons for a colorectal cancer opinion, consider relevant surgical oncology training, review of colonoscopy and pathology findings, interpretation of staging scans, and access to a multidisciplinary treatment plan. The appropriate specialist and treatment sequence depend on the tumour site, stage and individual clinical needs.</p>
            </div>
          </section>

          <CTA />

          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
            "@context":"https://schema.org",
            "@type":"FAQPage",
            mainEntity:colorectalFaqs.map(([question,answer])=>({
              "@type":"Question",
              name:question,
              acceptedAnswer:{"@type":"Answer",text:answer}
            }))
          })}} />
          <section className="section faq-section specialty-faq-section">
            <div className="container">
              <div className="eyebrow">Frequently asked questions</div>
              <h2>Colorectal cancer surgeon consultation in Lahore</h2>
              <div className="faq-list">
                {colorectalFaqs.map(([question,answer]) => (
                  <details key={question}>
                    <summary>{question}<span>＋</span></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
      </Shell>
    );
  }

  if (slug === "thyroid-cancer-information") {
    return (
      <Shell>
        <main>
          <PageHero
            eyebrow="Thyroid cancer surgery · Lahore"
            title="Thyroid Cancer Surgeon in Lahore"
            lead="Dr. Zain Tayyab Abbas provides thyroid surgery and thyroid cancer surgery in Lahore. Consultation includes review of ultrasound, biopsy or cytology, pathology and relevant neck imaging to discuss whether an operation is appropriate and what the surgical plan may involve."
          />
          <section className="section specialty-detail-section">
            <div className="container content-grid specialty-detail-grid">
              <article className="prose specialty-article">
                <div className="specialty-article-kicker">THYROID SURGERY SERVICES <span>·</span> LAHORE</div>
                <h2 className="specialty-section-title">Thyroid cancer consultation and surgical planning</h2>
                <p>The consultation reviews the diagnosis, thyroid ultrasound, fine needle aspiration (FNA) or biopsy findings, pathology and any neck imaging. If cancer is confirmed, the surgeon discusses whether an operation is appropriate and how the proposed surgery fits into the wider treatment plan. The type and extent of surgery depend on the cancer type, tumour features, lymph-node findings and individual clinical circumstances.</p>

                <h2 className="specialty-section-title">When to seek a thyroid surgical opinion</h2>
                <p>A surgical opinion may be appropriate after a thyroid cancer diagnosis, a suspicious or indeterminate biopsy result, a thyroid nodule with concerning clinical or imaging features, or symptoms caused by pressure in the neck. Many thyroid nodules are benign, and not every nodule requires surgery. The decision should follow a review of the complete clinical findings.</p>

                <h2 className="specialty-section-title">Investigations reviewed before surgery</h2>
                <ul>
                  <li>Thyroid ultrasound findings and original images</li>
                  <li>Fine needle aspiration (FNA), cytology or biopsy reports</li>
                  <li>Pathology findings and any additional test results, if available</li>
                  <li>Neck imaging and lymph-node assessment, where performed</li>
                  <li>Thyroid function tests and relevant medical history</li>
                </ul>
                <p>Ultrasound and blood tests help inform assessment but do not independently establish every thyroid cancer diagnosis. The treating team interprets them alongside cytology, pathology and the clinical examination.</p>

                <h2 className="specialty-section-title">Thyroid cancer surgery in a hospital setting</h2>
                <p>Thyroid operations are arranged in an appropriate hospital, not in the outpatient consultation room. The recommended procedure and its extent depend on the diagnosis and clinical findings. Dr. Zain's hospital arrangement varies according to the case and clinical requirements. Before proceeding, confirm the proposed hospital, admission arrangements, expected recovery and follow-up plan with the treating team.</p>

                <h2 className="specialty-section-title">Coordinating thyroid cancer treatment</h2>
                <p>Some patients need input from endocrinology, pathology, radiology, nuclear medicine or oncology specialists. The need for additional treatment and follow-up depends on the cancer type, stage and operation findings. The surgical plan should be coordinated with the relevant specialists where required.</p>

                <h2 className="specialty-section-title">What to bring to your consultation</h2>
                <ul>
                  <li>Thyroid ultrasound report and original images</li>
                  <li>FNA, cytology, biopsy and histopathology reports</li>
                  <li>CT or other neck imaging reports and images, if performed</li>
                  <li>Thyroid function test results and previous specialist letters</li>
                  <li>Previous thyroid or neck operation notes, if applicable</li>
                  <li>Current medicines, allergies and relevant medical history</li>
                </ul>

                <h2 className="specialty-section-title">Request a thyroid cancer surgery consultation in Lahore</h2>
                <p>Contact the clinic to confirm appointment availability, the current schedule and which Lahore clinic location to visit. If you already have a biopsy or cancer diagnosis, share the relevant reports with the clinic when enquiring.</p>
                <p><a className="button" href="https://wa.me/923334707345">WhatsApp to request an appointment ↗</a></p>
                <p><Link href="/clinics">Clinic locations and timings</Link> · <Link href="/appointment-booking">Appointment information</Link> · <Link href="/specialties/endocrine-surgery">Thyroid and endocrine surgery</Link></p>
                <p className="small-note">A thyroid nodule does not automatically mean cancer or require surgery. The appropriate plan depends on clinical examination, imaging and pathology. Seek urgent medical care for breathing difficulty or rapidly worsening neck swelling.</p>
              </article>
              <aside className="contact-aside specialty-appointment-card">
                <span className="clinic-index">THYROID SURGERY APPOINTMENTS</span>
                <h3>Arrange a thyroid surgery consultation</h3>
                <p>Contact the clinic to confirm the current schedule, appointment availability and the appropriate clinic location. Have your ultrasound and biopsy or pathology reports available.</p>
                <a className="button" href="https://wa.me/923334707345">WhatsApp +92 333 4707345 ↗</a>
                <hr />
                <strong>Clinic locations</strong>
                <p>Iqraa Medical Complex, New Building, Extension, Block A, Phase 1, Johar Town, Lahore, Pakistan</p>
                <p>Tayyab Medical &amp; Dental Complex, Plot 153, Valencia Main Boulevard, Block A 2, Valencia Town, Lahore, Pakistan</p>
                <Link className="under-link" href="/clinics">View clinic timings ↗</Link>
              </aside>
            </div>
          </section>

          <section className="section specialty-detail-section">
            <div className="container prose specialty-article">
              <h2 className="specialty-section-title">How to choose the best thyroid cancer surgeon in Lahore</h2>
              <p>When comparing thyroid cancer surgeons, consider relevant thyroid surgery experience, careful review of ultrasound and pathology, explanation of the proposed operation and its alternatives, discussion of risks and recovery, and coordination with endocrinology and other specialists when needed. Ask which hospital will provide the operation and how follow-up will be arranged. The right surgeon and treatment plan depend on the individual diagnosis; this page does not claim a universal ranking.</p>
            </div>
          </section>

          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
            "@context":"https://schema.org",
            "@type":"FAQPage",
            "mainEntity":service.faqs.map(([question,answer])=>({
              "@type":"Question",
              "name":question,
              "acceptedAnswer":{"@type":"Answer","text":answer}
            }))
          })}} />
          <section className="section faq-section specialty-faq-section">
            <div className="container">
              <div className="eyebrow">Frequently asked questions</div>
              <h2>Thyroid cancer surgery consultation</h2>
              <div className="faq-list">
                {service.faqs.map(([question,answer]) => (
                  <details key={question}>
                    <summary>{question}<span>＋</span></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
      </Shell>
    );
  }

  if (slug === "ovarian-cancer-information") {
    return (
      <Shell>
        <main>
          <PageHero
            eyebrow="Surgical oncology consultation · Lahore"
            title="Ovarian Cancer Surgical Oncology Opinion in Lahore"
            lead="If a gynaecologist or gynaecological oncologist has recommended an additional surgical oncology opinion, Dr. Zain Tayyab Abbas can review the referral question and available reports. Contact the clinic first to confirm that the requested opinion is appropriate for his practice."
          />
          <section className="section specialty-detail-section">
            <div className="container content-grid specialty-detail-grid">
              <article className="prose specialty-article">
                <div className="specialty-article-kicker">CONSULTATION INFORMATION <span>·</span> LAHORE</div>
                <h2 className="specialty-section-title">When to request a surgical oncology opinion</h2>
                <p>Suspected ovarian cancer should first be assessed by a gynaecologist or gynaecological oncology team. If your treating specialist wants an additional opinion on a specific surgical question, the clinic can review the referral details and confirm whether an appointment with Dr. Zain Tayyab Abbas is suitable.</p>

                <h2 className="specialty-section-title">What to bring to the consultation</h2>
                <ul>
                  <li>Referral letter and the specific question from your treating specialist</li>
                  <li>Pelvic ultrasound, CT or MRI reports and available images</li>
                  <li>Blood test and tumour-marker results, if requested by your treating team</li>
                  <li>Histopathology and previous operation reports, if available</li>
                  <li>Current medicines and a brief medical history</li>
                </ul>

                <h2 className="specialty-section-title">What happens next?</h2>
                <p>The consultation focuses on the referral question, existing investigations and whether a further surgical opinion within the doctor's documented practice is appropriate. Your gynaecologist or gynaecological oncologist remains responsible for coordinating ovarian cancer assessment and treatment planning.</p>

                <h2 className="specialty-section-title">Request an appointment in Lahore</h2>
                <p>Before travelling, send the referral letter and available reports to the clinic so the team can confirm suitability, appointment availability and the correct location.</p>
                <p><a className="button" href="https://wa.me/923334707345">WhatsApp to check referral suitability ↗</a></p>
                <p><Link href="/clinics">Clinic locations and timings</Link> · <Link href="/appointment-booking">Appointment information</Link> · <Link href="/specialties/surgical-oncology">Surgical oncology consultation</Link></p>
                <p className="small-note">This is a referral-based surgical oncology opinion, not a dedicated gynaecology or ovarian cancer treatment service. Suspected ovarian cancer requires assessment by the appropriate gynaecology or gynaecological oncology team. In an emergency, seek urgent medical care.</p>
              </article>
              <aside className="contact-aside specialty-appointment-card">
                <span className="clinic-index">REFERRAL-BASED CONSULTATION</span>
                <h3>Check suitability before booking</h3>
                <p>Send the referral letter and investigation reports to confirm whether this surgical oncology opinion is appropriate.</p>
                <a className="button" href="https://wa.me/923334707345">WhatsApp +92 333 4707345 ↗</a>
                <hr />
                <strong>Clinic locations</strong>
                <p>Iqraa Medical Complex, Johar Town, Lahore</p>
                <p>Tayyab Medical &amp; Dental Complex, Valencia Town, Lahore</p>
                <Link className="under-link" href="/clinics">View clinic timings ↗</Link>
              </aside>
            </div>
          </section>

          <section className="section specialty-detail-section">
            <div className="container prose specialty-article">
              <h2 className="specialty-section-title">Choosing a surgical oncology opinion for ovarian cancer in Lahore</h2>
              <p>Ovarian cancer assessment and treatment should be led by a gynaecologist or gynaecological oncologist. If the treating team requests an additional surgical oncology opinion, confirm that the referral question is within the surgeon's scope and bring the pathology and imaging records. This consultation does not replace specialist gynaecological oncology care.</p>
            </div>
          </section>

          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
            "@context":"https://schema.org",
            "@type":"FAQPage",
            "mainEntity":service.faqs.slice(4).map(([question,answer])=>({
              "@type":"Question",
              "name":question,
              "acceptedAnswer":{"@type":"Answer","text":answer}
            }))
          })}} />
          <section className="section faq-section specialty-faq-section">
            <div className="container">
              <div className="eyebrow">Frequently asked questions</div>
              <h2>Ovarian cancer surgical oncology opinion</h2>
              <div className="faq-list">
                {service.faqs.slice(4).map(([question,answer]) => (
                  <details key={question}>
                    <summary>{question}<span>＋</span></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
      </Shell>
    );
  }

  return (
    <Shell>
      <main>
        <PageHero eyebrow={educationalOnly ? "Patient information · Lahore" : "Clinical consultation · Lahore"} title={service.title + (educationalOnly ? "" : " in Lahore")} lead={service.intro} />
        <section className="section specialty-detail-section">
          <div className="container content-grid specialty-detail-grid">
            <article className="prose specialty-article">
              <div className="specialty-article-kicker">PATIENT GUIDE <span>·</span> LAHORE</div>
              <h2 className="specialty-section-title">Understanding the condition and your care options</h2>
              <p>{service.context}</p>
              <h3>{slug === "breast-cancer-consultation" ? "Breast symptoms, diagnosis and assessment" : "Symptoms, diagnosis and assessment"}</h3>
              <p>{service.topics[0][1]}</p>
              <h3>{slug === "breast-cancer-consultation" ? "Breast imaging, biopsy and treatment planning" : "Treatment options and next steps"}</h3>
              <p>{service.topics[1][1]}</p>
              <h2 className="specialty-section-title">What patients should know</h2>
              <h3>{service.topics[2][0]}</h3>
              <p>{service.topics[2][1]}</p>
              <h3>{service.topics[3][0]}</h3>
              <p>{service.topics[3][1]}</p>
              {service.topics.slice(4).map(([heading, body]) => (
                <div key={heading}>
                  <h3>{heading}</h3>
                  <p>{body}</p>
                </div>
              ))}
              <h2 className="specialty-section-title">Preparing for your consultation</h2>
              <h3>Records and reports to bring</h3>
              <ul>{service.preparation.map((item) => <li key={item}>{item}</li>)}</ul>
              <h3>Questions to discuss with the doctor</h3>
              <ul>
                <li>What does my diagnosis or investigation result mean?</li>
                <li>Are further tests or specialist opinions needed?</li>
                <li>What options are relevant to my individual condition?</li>
                <li>What are the expected benefits, risks and follow-up requirements?</li>
              </ul>
              <h2 className="specialty-section-title">{service.uniqueTitle}</h2>
              <h3>Why this information is relevant</h3>
              <p>{service.uniqueText}</p>
              <h3>How to use this information during your appointment</h3>
              <p>Use these points to organise your reports and questions before meeting the doctor. The consultation should focus on your own diagnosis, findings and preferences.</p>
              {service.sources && (
                <>
                  <h2 className="specialty-section-title">Trusted medical information</h2>
                  <p>For further reading, these recognised medical organisations provide patient guidance and clinical information relevant to this consultation:</p>
                  <ul>{service.sources.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a></li>)}</ul>
                </>
              )}
              <h2 className="specialty-section-title">Consultation and specialist care in Lahore</h2>
              {educationalOnly ? (
                <>
                  <h3>Using this guide to plan the next step</h3>
                  <p>This page is educational information for readers in Lahore and elsewhere in Pakistan. It does not mean that every cancer type described here is a dedicated service provided at either clinic. If you have a new symptom, scan finding or confirmed diagnosis, arrange assessment with the relevant specialist. If a surgical oncology opinion is requested, bring the original reports and images so the referral question and next steps can be discussed.</p>
                  <h3>Clinic locations for an appropriate consultation</h3>
                  <p>For a consultation that is within Dr. Zain Tayyab Abbas's documented surgical practice, contact the team first to confirm whether the appointment is appropriate, the current schedule and which clinic to attend. The listed locations are Iqraa Medical Complex in Johar Town and Tayyab Medical &amp; Dental Complex in Valencia Town, Lahore.</p>
                </>
              ) : (
                <>
                  <h3>Arranging a surgical consultation in Lahore</h3>
                  <p>Patients considering this consultation can contact the clinic before travelling to confirm the current appointment schedule, location and whether the consultation fits their concern. Bring previous prescriptions, laboratory results, pathology reports and imaging reports. Where scans are available, bring the actual images as well as the written report.</p>
                  <h3>Clinic locations</h3>
                  <p>Consultations are listed at Iqraa Medical Complex, Johar Town, and Tayyab Medical &amp; Dental Complex, Valencia Town, Lahore. Contact the clinic to confirm the correct location and current appointment availability before visiting.</p>
                </>
              )}
              <p><Link href="/clinics">View clinic addresses and timings</Link> or <Link href="/appointment-booking">read how to prepare for an appointment</Link>. For general cancer-related surgical assessment, see <Link href="/specialties/surgical-oncology">surgical oncology consultation in Lahore</Link>.</p>
              <p>{localPatientNotes[slug] ?? "Bring relevant medical records and imaging to an appointment, and contact the clinic before travelling to confirm the appropriate service and current schedule."}</p>
              <h2>Related clinical information</h2>
              <h3>Explore connected consultation topics</h3>
              <p>Explore related areas to understand how different surgical consultations connect. Each patient's care pathway is based on their own clinical findings.</p>
              <h3>Clinic locations and appointment information</h3>
              <p>Check the <Link href="/clinics">clinic locations and timings</Link> before requesting an appointment.</p>
              <ul>{service.related.map((item) => <li key={item}><Link href={item === "research" || item === "clinics" ? "/" + item : "/specialties/" + item}>{linkLabels[item] ?? item}</Link></li>)}</ul>
              {slug === "breast-cancer-consultation" && (
                <div className="related-reading">
                  <h3>Related patient guide</h3>
                  <p><Link href="/blog/private-clinic-vs-hospital-cancer-centre-for-surgery-in-lahore">Private Clinic vs Hospital Cancer Centre for Surgery in Lahore</Link></p>
                  <p>Understand how a private surgical consultation and hospital-based cancer care can work together.</p>
                </div>
              )}
              <p className="small-note">This page provides general patient information and does not replace an individual medical assessment, diagnosis or treatment. Not every condition described is a dedicated clinic service, and a procedure may not be suitable for every patient. In an emergency, seek urgent medical care.</p>
            </article>
            <aside className="contact-aside specialty-appointment-card">
              <span className="clinic-index">{educationalOnly ? "PATIENT GUIDANCE" : "APPOINTMENTS"}</span>
              <h3>{educationalOnly ? "Finding the right specialist" : "Arrange a consultation"}</h3>
              <p>{educationalOnly ? "This page is general educational information. Contact your treating doctor or an appropriate specialist service for individual assessment and referral advice." : "Contact the clinic to confirm the current appointment schedule, location and availability."}</p>
              {!educationalOnly && <a className="button" href="https://wa.me/923334707345">WhatsApp +92 333 4707345 ↗</a>}
              <hr />
              <strong>Clinic locations</strong>
              <p>Iqraa Medical Complex, New Building, Extension, Block A, Phase 1, Johar Town, Lahore, Pakistan</p>
              <p>Tayyab Medical &amp; Dental Complex, Plot 153, Valencia Main Boulevard, Block A 2, Valencia Town, Lahore, Pakistan</p>
              <Link className="under-link" href="/clinics">View clinic timings ↗</Link>
            </aside>
          </div>
        </section>

        {slug === "breast-cancer-consultation" && <CTA />}

        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
          "@context":"https://schema.org",
          "@type":"FAQPage",
          "mainEntity":service.faqs.map(([question,answer])=>({
            "@type":"Question",
            "name":question,
            "acceptedAnswer":{"@type":"Answer","text":answer}
          }))
        })}} />
        {!educationalOnly && specialistSearchCopy[slug] && (
          <section className="section specialty-detail-section">
            <div className="container prose specialty-article">
              <h2 className="specialty-section-title">{specialistSearchCopy[slug][0]}</h2>
              <p>{specialistSearchCopy[slug][1]}</p>
            </div>
          </section>
        )}

        <section className="section faq-section specialty-faq-section">
          <div className="container">
            <div className="eyebrow">Frequently asked questions</div>
            <h2>Common questions about {service.title.toLowerCase()}</h2>
            <div className="faq-list">
              {service.faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<span>＋</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}
