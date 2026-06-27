// Arlyandi Resume/CV Bilingual Interactive Script - Version 4 (ThemeZaa Scrolling Layout)

// 1. Core Timeline Database (Bilingual)
const timelineData = {
    en: [
        {
            role: "Regional Financing Compliance & Legal Administration Officer",
            period: "Nov 2024 - Present",
            org: "Regional Financing Operations - Medan | Batam",
            status: "Permanent Employee",
            grade: "Grade 10",
            bullets: [
                "Oversee regulatory compliance and risk mitigation for sharia financing channels in the region.",
                "Review, validate, and manage legal administration and financing contracts in alignment with central bank policies and sharia standards (Fiqh Muamalah).",
                "Provide regulatory updates, assess operational legal risks, and ensure audit readiness."
            ],
            type: "main"
        },
        {
            role: "Regional Financing Compliance & Legal Administration Officer",
            period: "Oct 2024 - Nov 2024",
            org: "Regional Financing Operations - Medan | Batam",
            status: "Permanent Employee",
            grade: "Grade 9",
            bullets: [],
            type: "sub"
        },
        {
            role: "Area Financing Processing & Disbursement Custody Supervisor",
            period: "Feb 2021 - Oct 2024",
            org: "Area Financing Operations Batam",
            status: "Permanent Employee",
            grade: "Grade 8 - 9",
            bullets: [
                "Supervised daily credit disbursement processes and legal document custody operations for the Batam area.",
                "Verified compliance with financing limits (C1, C2, C3, B1, B2 authority limits) and legal validation.",
                "Managed secure collateral vault storage and spearheaded transitions to digital documentation."
            ],
            type: "main"
        },
        {
            role: "Financing Operations Supervisor",
            period: "Jun 2019 - Jan 2021",
            org: "AFO Batam | Bank Syariah Mandiri (merged into BSI in 2021)",
            status: "Permanent Employee",
            grade: "Grade D1",
            bullets: [
                "Led and evaluated a team of financing operations staff to execute timely and compliant credit processing.",
                "Ensured operational SLAs were met while maintaining tight control over compliance parameters."
            ],
            type: "main"
        },
        {
            role: "Loan Processing & Document Custody Staff",
            period: "Jan 2016 - May 2019",
            org: "AFO Batam",
            status: "Permanent Employee",
            grade: "Grade C4 - PM2",
            bullets: [
                "Processed credit disbursements and managed document custody archives.",
                "Conducted initial audits of loan applications to confirm complete mandatory collateral and legal files."
            ],
            type: "main"
        },
        {
            role: "Loan Management & Administration (LMA) Staff",
            period: "Jan 2015 - Jan 2016",
            org: "Area Batam",
            status: "Permanent Employee",
            grade: "Grade C4",
            bullets: [
                "Managed administration and customer service workflows for micro-financing communities in Batam."
            ],
            type: "sub"
        },
        {
            role: "IT Coordinator",
            period: "Oct 2011 - Dec 2014",
            org: "Area Batam",
            status: "Permanent (Promoted 2012)",
            grade: "Grade C2 - C4",
            bullets: [
                "Administered localized networks, desktop setups, and core sharia banking system applications.",
                "Troubleshot software, hardware, and server issues for all branches under the Batam Area.",
                "Coordinated technology infrastructure upgrades and maintained daily backup verification protocols."
            ],
            type: "main"
        },
        {
            role: "Teller",
            period: "Mar 2011 - Oct 2011",
            org: "KCP Batam Bengkong",
            status: "Contract Employee",
            grade: "Grade C2",
            bullets: [
                "Executed customer deposits, withdrawals, and financial transactions with accuracy and high customer service standards."
            ],
            type: "sub"
        }
    ],
    id: [
        {
            role: "Regional Financing Compliance & Legal Administration Officer",
            period: "Nov 2024 - Sekarang",
            org: "Regional Financing Operations - Medan | Batam",
            status: "Pegawai Tetap",
            grade: "Grade 10",
            bullets: [
                "Mengawasi kepatuhan regulasi dan mitigasi risiko untuk saluran pembiayaan syariah di wilayah kerja.",
                "Meninjau, memvalidasi, dan mengelola administrasi hukum serta kontrak pembiayaan yang selaras dengan kebijakan bank sentral dan standar syariah (Fiqh Muamalah).",
                "Memberikan pembaruan regulasi secara berkala, menilai risiko hukum operasional, serta memastikan kesiapan audit internal/eksternal."
            ],
            type: "main"
        },
        {
            role: "Regional Financing Compliance & Legal Administration Officer",
            period: "Okt 2024 - Nov 2024",
            org: "Regional Financing Operations - Medan | Batam",
            status: "Pegawai Tetap",
            grade: "Grade 9",
            bullets: [],
            type: "sub"
        },
        {
            role: "Supervisor Area Financing Processing & Disbursement Custody",
            period: "Feb 2021 - Okt 2024",
            org: "Operasional Pembiayaan Area Batam",
            status: "Pegawai Tetap",
            grade: "Grade 8 - 9",
            bullets: [
                "Supervisi proses pencairan kredit harian dan operasional penyimpanan dokumen hukum jaminan untuk area Batam.",
                "Memverifikasi kepatuhan terhadap batas kewenangan pembiayaan (otoritas limit C1, C2, C3, B1, B2) dan validasi aspek hukum.",
                "Mengelola brankas penyimpanan jaminan secara aman dan memimpin transisi arsip fisik ke dokumentasi digital."
            ],
            type: "main"
        },
        {
            role: "Supervisor Operasional Pembiayaan",
            period: "Jun 2019 - Jan 2021",
            org: "AFO Batam | Bank Syariah Mandiri (merger menjadi BSI tahun 2021)",
            status: "Pegawai Tetap",
            grade: "Grade D1",
            bullets: [
                "Memimpin dan mengevaluasi tim operasional pembiayaan untuk mengeksekusi proses kredit yang tepat waktu dan patuh.",
                "Memastikan target SLA operasional terpenuhi sambil menjaga kontrol ketat terhadap parameter kepatuhan regulasi."
            ],
            type: "main"
        },
        {
            role: "Staf Proses Pembiayaan & Custody Dokumen",
            period: "Jan 2016 - Mei 2019",
            org: "AFO Batam",
            status: "Pegawai Tetap",
            grade: "Grade C4 - PM2",
            bullets: [
                "Memproses pencairan kredit pembiayaan dan mengelola arsip penyimpanan dokumen pembiayaan.",
                "Melakukan audit awal pada pengajuan pembiayaan untuk memastikan kelengkapan dokumen jaminan wajib dan berkas hukum."
            ],
            type: "main"
        },
        {
            role: "Staf Administrasi & Manajemen Pembiayaan (LMA)",
            period: "Jan 2015 - Jan 2016",
            org: "Area Batam",
            status: "Pegawai Tetap",
            grade: "Grade C4",
            bullets: [
                "Mengelola alur kerja administrasi dan layanan nasabah untuk komunitas pembiayaan mikro di Batam."
            ],
            type: "sub"
        },
        {
            role: "Koordinator IT",
            period: "Okt 2011 - Des 2014",
            org: "Area Batam",
            status: "Pegawai Tetap (Promosi 2012)",
            grade: "Grade C2 - C4",
            bullets: [
                "Mengelola jaringan lokal, instalasi komputer kerja, dan aplikasi sistem inti perbankan syariah.",
                "Mengatasi kendala perangkat lunak, keras, dan server untuk seluruh kantor cabang di bawah Area Batam.",
                "Mengoordinasikan peningkatan infrastruktur teknologi informasi serta memelihara protokol cadangan harian."
            ],
            type: "main"
        },
        {
            role: "Teller",
            period: "Mar 2011 - Okt 2011",
            org: "KCP Batam Bengkong",
            status: "Pegawai Kontrak",
            grade: "Grade C2",
            bullets: [
                "Melayani setoran, penarikan, dan transaksi keuangan nasabah dengan tingkat akurasi tinggi dan standar pelayanan prima."
            ],
            type: "sub"
        }
    ]
};

// 2. Training Records Database (83 Items)
const trainingRecords = [
    { name: "Integrating Generative AI into the Creative Process (LinkedIn Learning)", date: "29/05/2026", category: "digital" },
    { name: "Amplify Your Critical Thinking with Generative AI (LinkedIn Learning)", date: "28/04/2026", category: "digital" },
    { name: "Model Context Protocol (MCP): Hands-On with Agentic AI (LinkedIn Learning)", date: "21/04/2026", category: "digital" },
    { name: "Learning Microsoft 365 (LinkedIn Learning)", date: "08/04/2026", category: "digital" },
    { name: "Learning Microsoft Power Apps (LinkedIn Learning)", date: "20/01/2026", category: "digital" },
    { name: "Power BI Essential Training (2024) (LinkedIn Learning)", date: "17/11/2025", category: "digital" },
    { name: "Power BI: Dashboards for Beginners (LinkedIn Learning)", date: "14/11/2025", category: "digital" },
    { name: "Essential Series Basic Applying Expertise and Technology", date: "26/08/2025 - 14/09/2025", category: "digital" },
    { name: "Essential Series Basic Regulatory", date: "26/08/2025 - 14/09/2025", category: "legal" },
    { name: "Essential Series Basic Fiqh Muamalah", date: "26/08/2025 - 14/09/2025", category: "legal" },
    { name: "Essential Series Basic Risk Management", date: "21/07/2025 - 08/08/2025", category: "risk" },
    { name: "Essential Series Data Driven Analyzing", date: "21/07/2025 - 08/08/2025", category: "digital" },
    { name: "SESPIBANK Tahun 2025 Angkatan 80 (Leadership & Advanced Banking)", date: "21/07/2025 - 08/08/2025", category: "soft" },
    { name: "Essential Series APUPPT & PPSPM (AML/CFT Compliance)", date: "21/07/2025 - 08/08/2025", category: "legal" },
    { name: "Refreshment BCM (Business Continuity Management)", date: "01/07/2025 - 01/10/2025", category: "risk" },
    { name: "BSI People Code", date: "16/06/2025 - 16/07/2025", category: "soft" },
    { name: "KSF BEBKU ESG Guiding Principle", date: "23/04/2025 - 23/04/2025", category: "risk" },
    { name: "Webinar NGOPIH Series 3 - Aspek Hukum Pengimpunan Dana", date: "22/04/2025 - 22/04/2025", category: "legal" },
    { name: "Essential Series Basic IT Security", date: "03/03/2025 - 30/06/2025", category: "digital" },
    { name: "Essential Series Basic Data Protection", date: "03/03/2025 - 30/06/2025", category: "digital" },
    { name: "Principle of Sustainable Green Business", date: "27/02/2025 - 28/11/2025", category: "risk" },
    { name: "Peran Internal Audit dalam PDP (Personal Data Protection)", date: "15/01/2025 - 15/01/2025", category: "legal" },
    { name: "Webinar Series 1 BYOND Update", date: "06/11/2024 - 06/11/2024", category: "digital" },
    { name: "Refreshment BYOND Vol.1 (BSI Digital Application)", date: "15/10/2024 - 01/11/2024", category: "digital" },
    { name: "Implementasi UU Pelindungan Data Pribadi (PDP Act)", date: "10/10/2024 - 11/10/2024", category: "legal" },
    { name: "Refresment Ketentuan Pembiayaan Oktober 2024", date: "01/10/2024 - 31/10/2024", category: "financing" },
    { name: "Refreshment PHR Consumer Product", date: "27/09/2024 - 31/10/2024", category: "financing" },
    { name: "Refreshment Digital Transaction Banking 2024 (Digital Banking Insight)", date: "23/09/2024 - 30/11/2024", category: "digital" },
    { name: "COP \"Legal Drafting\" Certification", date: "18/09/2024 - 18/09/2024", category: "legal" },
    { name: "Refreshment Digital & Transaction Banking (Podcast Digital Army)", date: "07/06/2024 - 31/07/2024", category: "digital" },
    { name: "Refreshment IT Security Awareness - LMS", date: "02/05/2024 - 31/05/2024", category: "digital" },
    { name: "WEBINAR Tata Cara Penggunaan Microsoft Office 365", date: "07/03/2024 - 07/03/2024", category: "digital" },
    { name: "COP FOG 3 APU PPT (Anti Money Laundering Compliance)", date: "04/03/2024 - 04/03/2024", category: "legal" },
    { name: "COP FOG 2 GCG dan Anti Gratifikasi", date: "26/02/2024 - 26/02/2024", category: "legal" },
    { name: "COP FOG 1 Whistle Blowing System", date: "19/02/2024 - 19/02/2024", category: "legal" },
    { name: "KSF Implementasi Sertipikat Tanah Elektronik", date: "13/12/2023 - 13/12/2023", category: "legal" },
    { name: "BSI Cakap Digital Batch 10", date: "16/11/2023 - 16/11/2023", category: "digital" },
    { name: "Webinar Podcast Emas", date: "12/10/2023 - 12/10/2023", category: "soft" },
    { name: "Webinar APU & PPT Seri 1: Best Practice CDD & EDD", date: "12/10/2023 - 12/10/2023", category: "legal" },
    { name: "Refreshment Segmen SME - LMS", date: "18/09/2023 - 08/10/2023", category: "financing" },
    { name: "Refreshment Segmen Consumer - LMS", date: "18/09/2023 - 30/09/2023", category: "financing" },
    { name: "WEBINAR Parate dan Fiat Eksekusi - Ketentuan Perbankan", date: "31/08/2023 - 31/08/2023", category: "legal" },
    { name: "Webinar PHR Seri 1 Winning The Market", date: "22/08/2023 - 22/08/2023", category: "soft" },
    { name: "BSI Cakap Digital Batch 4", date: "10/08/2023 - 10/08/2023", category: "digital" },
    { name: "COP Aspek Syariah FOG", date: "12/04/2023 - 13/04/2023", category: "legal" },
    { name: "Sharing Knowledge Vol 4: \"DPLK AXA Mandiri\"", date: "05/04/2023 - 05/04/2023", category: "soft" },
    { name: "KSF Kebijakan Fasilitas Pegawai", date: "01/03/2023 - 01/03/2023", category: "soft" },
    { name: "Webinar Awareness Say No to Fraud", date: "17/02/2023 - 17/02/2023", category: "legal" },
    { name: "Refreshment Fiqh Muamalah: Kajian Produk Electronic Money", date: "23/11/2022 - 23/11/2022", category: "legal" },
    { name: "Refreshment Outlook 2023: Resesi dan Pengaruhnya bagi Perbanking", date: "22/11/2022 - 22/11/2022", category: "risk" },
    { name: "Refreshment Basic Fiqh Muamalah Maaliyah Batch 2", date: "17/11/2022 - 13/12/2022", category: "legal" },
    { name: "Awareness Say No To Fraud & Gratification", date: "01/10/2022 - 01/10/2022", category: "legal" },
    { name: "Webinar IT Security Awareness Region IV Jakarta 1", date: "15/09/2022 - 15/09/2022", category: "digital" },
    { name: "Innovation Webinar Series #2 - Leap High With Agile", date: "24/08/2022 - 24/08/2022", category: "soft" },
    { name: "Webinar Pemahaman Dokumen Legalitas & Kewenangan Bertindak Nasabah", date: "24/08/2022 - 24/08/2022", category: "legal" },
    { name: "Training Analisis Pembiayaan Pemegang Kewenangan Limit C1/C2/C3/B1/B2 Batch 4", date: "24/08/2022 - 26/08/2022", category: "financing" },
    { name: "BPI & VA RO X Makassar", date: "23/08/2022 - 23/08/2022", category: "soft" },
    { name: "Sosialisasi Qanun LKS di RO 01 Medan", date: "03/08/2022 - 03/08/2022", category: "legal" },
    { name: "Kupas Tuntas Aspek Hukum Jaminan SK Pengangkatan Pegawai", date: "27/07/2022 - 27/07/2022", category: "legal" },
    { name: "Sosialisasi Aplikasi Layanan Cuti Mandiri - BSM", date: "28/06/2022 - 28/06/2022", category: "soft" },
    { name: "Sertifikasi Kompetensi Pengurus Koperasi Syariah", date: "21/06/2022 - 23/06/2022", category: "legal" },
    { name: "BSI Refreshment Kebijakan Produk Pembiayaan & Custody", date: "14/06/2022 - 14/06/2022", category: "financing" },
    { name: "Webinar Overview Eksekusi Jaminan Hak Tanggungan", date: "11/04/2022 - 11/04/2022", category: "legal" },
    { name: "Internalisasi Core Values AKHLAK BSI RO 04", date: "14/10/2021 - 14/10/2021", category: "soft" },
    { name: "Training Refreshment Customer D1 Financing Operation (Retail & Komersial)", date: "09/08/2021 - 11/08/2021", category: "financing" },
    { name: "Webinar Pembekalan Sertifikasi Manajemen Risiko (BSMR) Level 1", date: "10/08/2020 - 13/08/2020", category: "risk" },
    { name: "Training Internal Audit System ISO 9001:2015 - BSM", date: "25/11/2019 - 26/11/2019", category: "risk" },
    { name: "Sharing Session \"Penyelesaian Pembiayaan Bermasalah & Eksekusi Jaminan\"", date: "18/07/2019 - 18/07/2019", category: "legal" },
    { name: "Sertifikasi Penilaian Jaminan Properti Sederhana (Masyarakat Profesi Penilai Indonesia)", date: "22/04/2019 - 25/04/2019", category: "financing" },
    { name: "BSM Leadership Development Program (Supervisor Level)", date: "12/03/2019 - 15/03/2019", category: "soft" },
    { name: "Training Aspek Hukum Kredit & Pengikatan Jaminan Perbankan Syariah", date: "05/11/2018 - 07/11/2018", category: "legal" },
    { name: "In House Training \"Analisis Laporan Keuangan Pembiayaan Komersial\"", date: "14/08/2018 - 15/08/2018", category: "financing" },
    { name: "Workshop Penanganan Pembiayaan Macet & Gugatan Hukum Jaminan", date: "09/04/2018 - 11/04/2018", category: "legal" },
    { name: "Workshop Pemahaman Fiqih Muamalah Kontemporer - DSN MUI", date: "12/12/2017 - 14/12/2017", category: "legal" },
    { name: "Sosialisasi Ketentuan APU-PPT & Pencegahan Pendanaan Terorisme", date: "22/08/2017 - 22/08/2017", category: "legal" },
    { name: "BSM Great People Development Program (Staff Level)", date: "14/03/2017 - 17/03/2017", category: "soft" },
    { name: "Training Custody & Manajemen Kearsipan Dokumen Jaminan Pembiayaan", date: "10/10/2016 - 12/10/2016", category: "financing" },
    { name: "Workshop Operasional Aplikasi Pembiayaan Core Banking - BSM", date: "14/06/2016 - 16/06/2016", category: "digital" },
    { name: "IT Security Awareness & Network Hardening Training - BSM", date: "22/09/2014 - 24/09/2014", category: "digital" },
    { name: "Training Administrasi Jaringan LAN/WAN - Mikrotik MTCNA", date: "12/05/2013 - 15/05/2013", category: "digital" },
    { name: "In-House Training Core Banking System (BSM-Net) Area Batam", date: "18/11/2012 - 20/11/2012", category: "digital" },
    { name: "Sertifikasi IT Service Management (ITIL Foundation V3)", date: "05/06/2012 - 08/06/2012", category: "digital" },
    { name: "BSM Basic Training Angkatan 187 - Pusdiklat KC Pekanbaru", date: "14/03/2011 - 28/03/2011", category: "soft" },
    { name: "Seminar Nasional \"Keamanan Sistem Informasi & Cybercrime\" - Medan", date: "12/11/2009 - 12/11/2009", category: "digital" },
    { name: "Training Database Administration Microsoft SQL Server 2008", date: "15/07/2009 - 20/07/2009", category: "digital" },
    { name: "Seminar Business Revolutions - IBBI Center", date: "29/03/2008 - 29/03/2008", category: "soft" },
    { name: "Seminar Anything Is Possible - IBBI Center", date: "06/10/2007 - 06/10/2007", category: "soft" },
    { name: "Seminar Manage Your Mind For Success - IBBI Center", date: "24/03/2007 - 24/03/2007", category: "soft" },
    { name: "Seminar Entrepreneurship - IBBI Center", date: "20/05/2006 - 21/05/2006", category: "soft" }
];

// 3. i18n Translation Dictionary
const translations = {
    en: {
        btn_theme: "Theme",
        btn_print: "Print PDF",
        profile_title: "Regional Financing Compliance & Legal Administration Officer",
        profile_location: "Batam, Kepulauan Riau, Indonesia",
        sec_summary_title: "Professional Profile",
        summary_text_1: "A highly dedicated and detail-oriented sharia banking professional with over <strong>15 years of progressive experience</strong> within Bank Syariah Indonesia (BSI), specializing in Sharia Financing Operations, Compliance, Risk Management, and Legal Administration. Currently serving as a <strong>Regional Financing Compliance & Legal Administration Officer</strong>.",
        summary_text_2: "Combines a strong academic foundation in Computer Science (S.Kom.) with deep practical expertise in document custody, sharia compliance, credit analysis (C1-C3, B1-B2 limit authorities), and regulatory risk mitigation. Highly adept at navigating banking digital transformations (e.g., BSI BYOND) while ensuring strict alignment with legal standards and Islamic banking ethics.",
        sec_experience_title: "Career Progression",
        toggle_milestones: "Show All Milestones",
        sec_education_title: "Education & Qualifications",
        edu_degree: "Bachelor of Computer Science (S.Kom.) in Informatics",
        edu_details_split: "<strong>GPA: 3.07 / 4.00</strong> | Specialized in Information Systems, Database Administration, and Network Systems, laying the technical foundation for IT management and digital compliance roles.",
        sec_skills_title: "Competency Areas",
        skill_cat_1: "Compliance & Legal",
        skill_cat_2: "Sharia Financing Ops",
        skill_cat_3: "IT & Digital Banking",
        skill_cat_4: "Languages & Interpersonal",
        skill_tag_legal_1: "Legal Drafting",
        skill_tag_legal_2: "Risk Assessment",
        skill_tag_legal_3: "Regulatory Compliance",
        skill_tag_legal_4: "CDD & EDD Processes",
        skill_tag_legal_5: "PDP (Data Protection)",
        skill_tag_ops_1: "Credit Analysis (C1-C3)",
        skill_tag_ops_2: "Limit Authorities (B1-B2)",
        skill_tag_ops_3: "Document Custody",
        skill_tag_ops_4: "Disbursement Controls",
        skill_tag_ops_5: "SME & Consumer Financing",
        skill_tag_it_1: "Network Administration",
        skill_tag_it_2: "IT Coordination",
        skill_tag_it_3: "Cyber Security Awareness",
        skill_tag_it_4: "System Troubleshooting",
        skill_tag_it_5: "Digital Transformation",
        sec_awards_title: "Honors & Awards",
        award_name: "Umroh BSI 2022 Award",
        award_date: "Awarded January 2023",
        award_desc: "Recognized as a top-performing employee. Awarded fully sponsored Umroh (pilgrimage) trip by Bank Syariah Indonesia leadership for exceptional service and performance excellence in 2022.",
        sec_trainings_title: "Professional Training & Certifications",
        sec_trainings_subtitle: "Search and filter Arlyandi's extensive training records (80+ courses):",
        search_placeholder: "Search trainings (e.g. Legal, Risk, PDP)...",
        tab_all: "All",
        tab_legal: "Legal & Compliance",
        tab_risk: "Risk Management",
        tab_financing: "Financing & Credit",
        tab_digital: "IT & Digital",
        tab_soft: "Soft Skills",
        training_empty: "No matching training records found. Try another search or filter.",
        sec_projects_title: "Key Digital Projects",
        project_title_1: "DocTrack+ (Document Tracking)",
        project_desc_1: "Developed and implemented a sharia financing document tracking system deployed across 7 Jakarta Regions, serving over 1,000 active users. Integrates with Microsoft Power Apps & Power Automate to trigger automated progress notifications, keeping stakeholders updated in real time.",
        project_title_2: "Pipeline Tracking",
        project_desc_2: "An end-to-end monitoring system used across 7 Jakarta Regions with 1,500+ active users. Built with Power Apps & Power Automate to track and monitor the sharia financing pipeline process from initial application to final completion.",
        contact_ig: "instagram.com/urban.stinglessbee.batam",
        sec_hobbies_title: "Interests & Hobbies",
        hobby_content_1: "Urban Gardening",
        hobby_content_2: "Urban Beekeeping",
        nav_home: "Home",
        tab_about: "About",
        tab_exp: "Experience",
        tab_trainings_btn: "Trainings",
        intro_greeting: "Hello, I'm",
        lbl_name: "Name",
        lbl_phone: "Phone",
        lbl_location: "Location",
        skill_desc_1: "Legal drafting, Risk assessment, PDP",
        skill_desc_2: "Credit Analysis, Limits, Custody",
        skill_desc_3: "Network Admin, Cyber security, BYOND"
    },
    id: {
        btn_theme: "Tema",
        btn_print: "Cetak PDF",
        profile_title: "Regional Financing Compliance & Legal Administration Officer",
        profile_location: "Batam, Kepulauan Riau, Indonesia",
        sec_summary_title: "Profil Profesional",
        summary_text_1: "Seorang profesional perbankan syariah yang sangat berdedikasi dan berorientasi pada detail dengan pengalaman kerja progresif lebih dari <strong>15 tahun</strong> di Bank Syariah Indonesia (BSI), spesialisasi dalam Operasional Pembiayaan Syariah, Kepatuhan (Compliance), Manajemen Risiko, dan Administrasi Hukum. Saat ini menjabat sebagai <strong>Regional Financing Compliance & Legal Administration Officer</strong>.",
        summary_text_2: "Menggabungkan fondasi akademis yang kuat di bidang Ilmu Komputer (S.Kom.) dengan keahlian praktis yang mendalam dalam custody dokumen jaminan, kepatuhan syariah, analisis pembiayaan (otoritas limit C1-C3, B1-B2), serta mitigasi risiko kepatuhan regulasi. Sangat mahir dalam mengawal transformasi digital perbankan (seperti platform BSI BYOND) dengan tetap memastikan keselarasan penuh terhadap standar hukum dan etika perbankan syariah.",
        sec_experience_title: "Perkembangan Karir",
        toggle_milestones: "Tampilkan Semua Milestone",
        sec_education_title: "Pendidikan & Kualifikasi",
        edu_degree: "Sarjana Komputer (S.Kom.) - Teknik Informatika",
        edu_details_split: "<strong>IPK: 3.07 / 4.00</strong> | Spesialisasi dalam Sistem Informasi, Administrasi Database, dan Sistem Jaringan, meletakkan dasar teknis untuk manajemen IT dan peran kepatuhan digital.",
        sec_skills_title: "Bidang Kompetensi",
        skill_cat_1: "Kepatuhan & Hukum",
        skill_cat_2: "Ops Pembiayaan Syariah",
        skill_cat_3: "IT & Perbankan Digital",
        skill_cat_4: "Bahasa & Interpersonal",
        skill_tag_legal_1: "Penyusunan Kontrak",
        skill_tag_legal_2: "Penilaian Risiko",
        skill_tag_legal_3: "Kepatuhan Regulasi",
        skill_tag_legal_4: "Proses CDD & EDD",
        skill_tag_legal_5: "Perlindungan Data (UU PDP)",
        skill_tag_ops_1: "Analisis Kredit (C1-C3)",
        skill_tag_ops_2: "Otoritas Limit (B1-B2)",
        skill_tag_ops_3: "Penyimpanan Dokumen",
        skill_tag_ops_4: "Kontrol Pencairan",
        skill_tag_ops_5: "Pembiayaan SME & Konsumer",
        skill_tag_it_1: "Administrasi Jaringan",
        skill_tag_it_2: "Koordinasi IT",
        skill_tag_it_3: "Kesadaran Keamanan Siber",
        skill_tag_it_4: "Penanganan Masalah Sistem",
        skill_tag_it_5: "Transformasi Digital",
        sec_awards_title: "Penghargaan & Apresiasi",
        award_name: "Penghargaan Umroh BSI 2022",
        award_date: "Diberikan Januari 2023",
        award_desc: "Diapresiasi sebagai karyawan berkinerja terbaik. Diberikan penghargaan berupa ibadah Umroh gratis yang disponsori penuh oleh jajaran direksi Bank Syariah Indonesia atas dedikasi dan keunggulan kinerja selama tahun 2022.",
        sec_trainings_title: "Pelatihan Profesional & Sertifikasi",
        sec_trainings_subtitle: "Cari dan saring data riwayat pelatihan Arlyandi (80+ kursus):",
        search_placeholder: "Cari pelatihan (misal: Hukum, Risiko, PDP)...",
        tab_all: "Semua",
        tab_legal: "Hukum & Kepatuhan",
        tab_risk: "Manajemen Risiko",
        tab_financing: "Pembiayaan & Kredit",
        tab_digital: "IT & Digital",
        tab_soft: "Soft Skill",
        training_empty: "Data pelatihan tidak ditemukan. Silakan gunakan kata kunci atau penyaring lain.",
        sec_projects_title: "Projek Digital Pilihan",
        project_title_1: "DocTrack+ (Pelacakan Dokumen)",
        project_desc_1: "Mengembangkan dan mengimplementasikan sistem pelacakan dokumen pembiayaan syariah yang digunakan di 7 Wilayah Jakarta, melayani sekitar 1.000 pengguna aktif. Terintegrasi dengan Microsoft Power Apps & Power Automate untuk mengirimkan notifikasi progres otomatis secara real-time kepada setiap pengguna.",
        project_title_2: "Pipeline Tracking (Pelacakan Alur Pembiayaan)",
        project_desc_2: "Sistem pemantauan proses pembiayaan dari hulu ke hilir yang digunakan di 7 Wilayah Jakarta oleh lebih dari 1.500 pengguna aktif. Aplikasi dibuat dengan Power Apps & Power Automate yang bertujuan untuk memantau pengajuan berkas pembiayaan secara real-time hingga selesai.",
        contact_ig: "instagram.com/urban.stinglessbee.batam",
        sec_hobbies_title: "Minat & Hobi",
        hobby_content_1: "Berkebun Perkotaan",
        hobby_content_2: "Beternak Lebah Perkotaan (Urban Beekeeping)",
        nav_home: "Beranda",
        tab_about: "Tentang",
        tab_exp: "Pengalaman",
        tab_trainings_btn: "Pelatihan",
        intro_greeting: "Halo, Saya",
        lbl_name: "Nama",
        lbl_phone: "Telepon",
        lbl_location: "Lokasi",
        skill_desc_1: "Penyusunan Kontrak, Penilaian Risiko, UU PDP",
        skill_desc_2: "Analisis Kredit, Otoritas Limit, Custody",
        skill_desc_3: "Admin Jaringan, Keamanan Siber, BYOND"
    }
};

// 4. DOM Elements
const themeToggleBtn = document.getElementById('theme-toggle');
const printBtn = document.getElementById('print-btn');
const toggleHistoryDepthBtn = document.getElementById('toggle-history-depth');
const searchInput = document.getElementById('training-search');
const filterTabs = document.querySelectorAll('.filter-tab');
const trainingListEl = document.getElementById('training-list-el');
const trainingEmptyEl = document.getElementById('training-empty-el');
const timelineContainer = document.getElementById('timeline-container');
const langButtons = document.querySelectorAll('.btn-lang');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('navigation');
const sidebarControls = document.querySelector('.sidebar-controls');
const navLinks = document.querySelectorAll('.nav-link');
const scrollSections = document.querySelectorAll('article.content');

// State Variables
let currentLang = 'en';
let currentFilter = 'all';
let searchQuery = '';
let showAllMilestones = false;

// 5. Theme Toggle Functionality
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark'; // ThemeZaa V4 defaults to dark
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// 6. Interactive History Depth Toggle
function toggleHistoryDepth() {
    showAllMilestones = !showAllMilestones;
    renderTimeline();
    
    // Update button text using i18n
    if (showAllMilestones) {
        toggleHistoryDepthBtn.textContent = currentLang === 'en' ? "Collapse History" : "Sembunyikan Riwayat";
    } else {
        toggleHistoryDepthBtn.textContent = translations[currentLang].toggle_milestones;
    }
}

// 7. Render Timeline Elements dynamically
function renderTimeline() {
    const dataList = timelineData[currentLang];
    timelineContainer.innerHTML = '';
    
    dataList.forEach((item) => {
        if (!showAllMilestones && item.type === 'sub') {
            return;
        }
        
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        
        let bulletPointsHTML = '';
        if (item.bullets.length > 0) {
            bulletPointsHTML = `
                <ul class="timeline-bullets">
                    ${item.bullets.map(bullet => `<li>${bullet}</li>`).join('')}
                </ul>
            `;
        }
        
        timelineItem.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-header">
                <h4 class="timeline-role">${item.role}</h4>
                <span class="timeline-period">${item.period}</span>
            </div>
            <div class="timeline-org">${item.org} (${item.status} / ${item.grade})</div>
            ${bulletPointsHTML}
        `;
        
        timelineContainer.appendChild(timelineItem);
    });
}

// 8. Render Trainings List with Search and Filter
function renderTrainings() {
    trainingListEl.innerHTML = '';
    let matchesCount = 0;
    
    trainingRecords.forEach((record) => {
        if (currentFilter !== 'all' && record.category !== currentFilter) {
            return;
        }
        
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            const recordName = record.name.toLowerCase();
            const recordDate = record.date.toLowerCase();
            const recordCategory = record.category.toLowerCase();
            
            if (!recordName.includes(query) && 
                !recordDate.includes(query) && 
                !recordCategory.includes(query)) {
                return;
            }
        }
        
        matchesCount++;
        
        const trItem = document.createElement('div');
        trItem.className = 'training-item-row';
        
        trItem.innerHTML = `
            <div class="training-item-header">
                <span class="training-item-name">${record.name}</span>
                <span class="training-item-date">${record.date}</span>
            </div>
            <span class="training-item-tag-row">${record.category}</span>
        `;
        
        trainingListEl.appendChild(trItem);
    });
    
    if (matchesCount === 0) {
        trainingEmptyEl.classList.remove('hidden');
    } else {
        trainingEmptyEl.classList.add('hidden');
    }
}

// 9. Language Switcher Mechanics
function switchLanguage(lang) {
    if (lang !== 'en' && lang !== 'id') return;
    currentLang = lang;
    
    // Toggle active classes on language buttons
    langButtons.forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Translate static elements that have [data-i18n]
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');
    elementsToTranslate.forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Translate placeholder attributes on inputs
    const inputsToTranslate = document.querySelectorAll('[data-i18n-placeholder]');
    inputsToTranslate.forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.setAttribute('placeholder', translations[lang][key]);
        }
    });
    
    // Re-render dynamic blocks
    renderTimeline();
    renderTrainings();
}

// 10. Scroll spy helper to update navigation link highlight
function handleScrollSpy() {
    let currentId = 'intro';
    
    scrollSections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Determine active section (offset by 150px for top navigation padding)
        if (window.scrollY >= (sectionTop - 150)) {
            currentId = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentId) {
            link.classList.add('active');
        }
    });
}

// 11. Event Listeners Setup
function setupEventListeners() {
    themeToggleBtn.addEventListener('click', toggleTheme);
    printBtn.addEventListener('click', () => {
        window.print();
    });
    toggleHistoryDepthBtn.addEventListener('click', toggleHistoryDepth);
    
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderTrainings();
    });
    
    filterTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.getAttribute('data-filter');
            renderTrainings();
        });
    });
    
    langButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetLang = btn.getAttribute('data-lang');
            switchLanguage(targetLang);
        });
    });
    
    // Mobile menu toggle trigger
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('open');
        navMenu.classList.toggle('open');
        sidebarControls.classList.toggle('open');
    });

    // Close menu when clicking nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('open');
            navMenu.classList.remove('open');
            sidebarControls.classList.remove('open');
        });
    });
    
    // Scrollspy listener
    window.addEventListener('scroll', handleScrollSpy);
}

// Initialization Entry Point
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    setupEventListeners();
    
    // Render initial state
    switchLanguage('id'); // Defaults to Indonesian
    handleScrollSpy();
});
