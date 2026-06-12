/**
 * ==========================================================================
 * ONLINE CV GENERATOR - APP LOGIC & RENDERING ENGINE
 * ==========================================================================
 */

// SVG Placeholder Avatar in Base64 (to render a professional profile image by default)
const DEFAULT_AVATAR = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='%2364748b'><circle cx='50' cy='35' r='20'/><path d='M20,80 C20,60 30,55 50,55 C70,55 80,60 80,80 Z'/></svg>";

// APP STATE
const state = {
    // Current UI configuration
    ui: {
        region: 'usa',       // 'usa', 'canada', 'europe', 'asia'
        purpose: 'job',      // 'job', 'study'
        style: 'classic',    // 'classic', 'modern', 'creative'
        accentColor: '#4f46e5',
        zoom: 1.0,
        theme: 'light-theme',
        jobCategory: 'it',
        studyCategory: 'phd',
        sections: {
            summary: true,
            experience: true,
            education: true,
            skills: true,
            languages: true,
            projects: true,
            certifications: true,
            research: true,
            publications: true
        },
        sectionOrder: ['summary', 'experience', 'education', 'skills', 'languages', 'projects', 'certifications', 'research', 'publications'],
        sectionNames: {
            summary: 'Summary',
            experience: 'Experience',
            education: 'Education',
            skills: 'Skills',
            languages: 'Languages',
            projects: 'Projects',
            certifications: 'Certifications',
            research: 'Research',
            publications: 'Publications'
        }
    },
    // The CV Content Data (Loaded with Job data by default)
    data: {
        personal: {
            name: '',
            title: '',
            email: '',
            phone: '',
            location: '',
            website: '',
            linkedin: '',
            dob: '',
            nationality: '',
            gender: '',
            marital: '',
            summary: '',
            photo: '' // Base64
        },
        experience: [],
        education: [],
        skills: {
            technical: '',
            soft: ''
        },
        languages: [],
        projects: [],
        certifications: []
    }
};

// MOCK DATA SETS
const mockData = {
    job: {
        personal: {
            name: "Johnathan Doe",
            title: "Principal Cloud Systems Architect",
            email: "johnathan.doe@globaltech.com",
            phone: "+1 (555) 019-2834",
            location: "San Francisco, CA",
            website: "https://johndoe.dev",
            linkedin: "linkedin.com/in/johnathandoe",
            dob: "1990-05-15",
            nationality: "American",
            gender: "Male",
            marital: "Single",
            photo: DEFAULT_AVATAR,
            summary: "Enterprise Software Architect with 8+ years of experience directing the development of scalable cloud architectures, high-performance APIs, and distributed microservices. Proven track record of improving system uptime to 99.99% and reducing cloud hosting costs by 30%. Passionate about mentoring engineering teams and advocating for clean code practices."
        },
        experience: [
            {
                id: 'exp-1',
                title: "Principal Cloud Architect",
                subtitle: "CloudWave Technologies • Full-time",
                meta: "Jan 2023 - Present",
                desc: "Led architectural redesign of a legacy monolithic platform into AWS microservices, improving platform throughput by 140%. Managed a team of 12 senior engineers, delivering 4 critical product releases ahead of schedule. Implemented automated CI/CD pipelines using GitHub Actions, reducing deployment errors by 45%."
            },
            {
                id: 'exp-2',
                title: "Senior Software Engineer",
                subtitle: "InnovateSoft Corp • Full-time",
                meta: "Mar 2019 - Dec 2022",
                desc: "Designed and developed a real-time analytics dashboard processing 50M+ events daily using Node.js and Redis. Reduced database query latency by 60% through query optimization and strategic indexing. Collaborated closely with product managers to deliver features that increased user engagement by 15%."
            }
        ],
        education: [
            {
                id: 'edu-1',
                title: "Stanford University",
                subtitle: "Master of Science in Computer Science (Distributed Systems)",
                meta: "2017 - 2019",
                desc: "GPA: 3.9/4.0. Completed advanced research thesis on high-throughput consensus protocols in multi-region cloud networks."
            },
            {
                id: 'edu-2',
                title: "University of California, Berkeley",
                subtitle: "Bachelor of Science in Electrical Engineering & Computer Science",
                meta: "2013 - 2017",
                desc: "Graduated with Honors. Recipient of the Engineering Merit Scholarship."
            }
        ],
        skills: {
            technical: "Systems Design, AWS Cloud, Kubernetes, Node.js, Python, Go, PostgreSQL, Redis, GraphQL, CI/CD Architecture",
            soft: "Technical Leadership, Agile Methodologies, Cross-Functional Collaboration, Public Speaking, Mentorship"
        },
        languages: [
            { id: 'lang-1', name: "English", level: "Native / Bilingual", cefr: "C2" },
            { id: 'lang-2', name: "Spanish", level: "Professional Working", cefr: "B2" }
        ],
        projects: [
            {
                id: 'proj-1',
                title: "HyperScale API Gateway",
                subtitle: "High-performance API gateway built in Go",
                meta: "2024",
                desc: "Designed an open-source API gateway that handles 10k+ requests per second with sub-millisecond latency. Starred by over 2,500 developers on GitHub."
            },
            {
                id: 'proj-2',
                title: "Distributed Log-Consensus Engine",
                subtitle: "Academic implementation of Raft Consensus Protocol",
                meta: "2022",
                desc: "Created a consensus library in Python to study network partitioning recovery metrics and database replication latency."
            }
        ],
        certifications: [
            { id: 'cert-1', title: "AWS Certified Solutions Architect - Professional", subtitle: "Amazon Web Services", meta: "2024" },
            { id: 'cert-2', title: "Certified Kubernetes Administrator (CKA)", subtitle: "The Linux Foundation", meta: "2023" }
        ]
    },
    study: {
        personal: {
            name: "Clara Vance",
            title: "Ph.D. Candidate in Computational Biology",
            email: "clara.vance@academia.edu",
            phone: "+1 (617) 555-0142",
            location: "Boston, MA",
            website: "https://claravance.research.io",
            linkedin: "linkedin.com/in/claravance",
            dob: "1997-11-22",
            nationality: "French",
            gender: "Female",
            marital: "Single",
            photo: DEFAULT_AVATAR,
            summary: "Highly motivated researcher with a background in bioinformatics, genomics, and deep learning. Seeking a post-doctoral research fellowship in machine learning applications to structural biology. Author of 3 peer-reviewed publications with a strong foundation in statistical modeling."
        },
        experience: [
            {
                id: 'exp-1',
                title: "Graduate Research Assistant",
                subtitle: "Harvard Medical School (Genetics Department)",
                meta: "Sep 2021 - Present",
                desc: "Developed a deep learning model predicting RNA-protein binding affinity, improving prediction accuracy by 15%. Analyzed large-scale single-cell RNA-seq datasets (100k+ cells) to identify cell-state transition pathways. Co-authored research findings published in Nature Communications."
            },
            {
                id: 'exp-2',
                title: "Teaching Fellow (Introduction to Bioinformatics)",
                subtitle: "Harvard University • Computer Science Department",
                meta: "Sep 2022 - Jan 2023",
                desc: "Conducted bi-weekly recitations for 45 undergraduate students. Graded exams, designed coding assignments in Python, and hosted weekly office hours to assist struggling students."
            }
        ],
        education: [
            {
                id: 'edu-1',
                title: "Harvard University",
                subtitle: "Ph.D. in Computational Biology & Bioinformatics",
                meta: "2020 - Present",
                desc: "Expected graduation: May 2027. Cumulative GPA: 3.95/4.00. Advisor: Dr. Richard Feynman. Research focus: deep neural network modeling of transcription factor binding sites."
            },
            {
                id: 'edu-2',
                title: "Massachusetts Institute of Technology (MIT)",
                subtitle: "Bachelor of Science in Computer Science and Molecular Biology",
                meta: "2016 - 2020",
                desc: "GPA: 4.9/5.0. Elected to Phi Beta Kappa. Completed Senior Thesis on CRISPR off-target prediction using sequence alignment algorithms."
            }
        ],
        skills: {
            technical: "Python (PyTorch, NumPy, Pandas, Scikit-Learn), R (Bioconductor), Bash scripting, Nextflow, Git, HPC (SLURM), PyMOL, DNA-Seq, RNA-Seq",
            soft: "Scientific Writing, Grant Proposal Preparation, Seminar Presentation, Team Mentorship, Curriculum Design"
        },
        languages: [
            { id: 'lang-1', name: "French", level: "Native Speaker", cefr: "C2" },
            { id: 'lang-2', name: "English", level: "Full Professional", cefr: "C2" },
            { id: 'lang-3', name: "German", level: "Intermediate", cefr: "B1" }
        ],
        projects: [
            {
                id: 'proj-1',
                title: "Vance C., et al. \"Deep Learning Approaches to RNA-Protein Interactions.\"",
                subtitle: "Published in Nature Communications",
                meta: "2024",
                desc: "Co-first author. Explores the application of transformer networks to binding affinity prediction, showing state-of-the-art results on benchmark datasets."
            },
            {
                id: 'proj-2',
                title: "Vance C., & Smith J. \"Single-cell transcriptomics reveals novel cell lineages.\"",
                subtitle: "Published in Journal of Genomics",
                meta: "2023",
                desc: "Presented at the Annual Computational Biology Symposium. Evaluated spatial transcriptomic maps of mammalian lung tissues."
            }
        ],
        certifications: [
            { id: 'cert-1', title: "National Science Foundation (NSF) Graduate Fellowship", subtitle: "Awarded for excellence in computational biosciences", meta: "2021" },
            { id: 'cert-2', title: "Best Poster Award", subtitle: "International Society for Computational Biology (ISCB)", meta: "2023" }
        ]
    }
};

// TEMPLATE PRESETS (24 Visual Designs)
const TEMPLATE_PRESETS = [
    // Classic Category
    { id: 'classic-clean', name: 'Classic Clean', style: 'classic-clean', category: 'Classic', accentColor: '#1e293b', fontFamily: "'Lora', Georgia, serif", headerBg: '#ffffff', textColor: '#1e293b', description: 'Traditional white layout with serif typography' },
    { id: 'classic-executive', name: 'Executive Suite', style: 'classic-executive', category: 'Classic', accentColor: '#b8860b', fontFamily: "'Playfair Display', Georgia, serif", headerBg: '#1e3a5f', textColor: '#1e293b', description: 'Navy header with gold accent details' },
    { id: 'classic-traditional', name: 'Traditional', style: 'classic-traditional', category: 'Classic', accentColor: '#000000', fontFamily: "'Lora', 'Times New Roman', serif", headerBg: '#ffffff', textColor: '#000000', description: 'Timeless black and white design' },
    { id: 'classic-formal', name: 'Formal Academic', style: 'classic-formal', category: 'Classic', accentColor: '#374151', fontFamily: "'Roboto', sans-serif", headerBg: '#374151', textColor: '#1f2937', description: 'Structured layout for academic use' },
    // Modern Category
    { id: 'modern-minimal', name: 'Modern Minimal', style: 'modern-minimal', category: 'Modern', accentColor: '#6366f1', fontFamily: "'Inter', sans-serif", headerBg: '#f1f5f9', textColor: '#334155', description: 'Clean sans-serif with subtle accents' },
    { id: 'modern-tech', name: 'Tech Professional', style: 'modern-tech', category: 'Modern', accentColor: '#06b6d4', fontFamily: "'Inter', 'Roboto', sans-serif", headerBg: '#0f172a', textColor: '#e2e8f0', description: 'Dark theme with cyan highlights' },
    { id: 'modern-gradient', name: 'Gradient Flow', style: 'modern-gradient', category: 'Modern', accentColor: '#8b5cf6', fontFamily: "'Inter', sans-serif", headerBg: 'linear-gradient(135deg, #7c3aed, #2563eb)', textColor: '#1e293b', description: 'Purple-blue gradient header band' },
    { id: 'modern-sleek', name: 'Sleek & Sharp', style: 'modern-sleek', category: 'Modern', accentColor: '#18181b', fontFamily: "'Montserrat', sans-serif", headerBg: '#18181b', textColor: '#18181b', description: 'Monochrome with bold typography' },
    { id: 'modern-metro', name: 'Metro UI', style: 'modern-metro', category: 'Modern', accentColor: '#0284c7', fontFamily: "'Inter', sans-serif", headerBg: '#0284c7', textColor: '#1e293b', description: 'Flat colors with card-based sections' },
    { id: 'modern-nordic', name: 'Nordic Clean', style: 'modern-nordic', category: 'Modern', accentColor: '#64748b', fontFamily: "'Inter', sans-serif", headerBg: '#e0f2fe', textColor: '#334155', description: 'Pastel blue minimalist design' },
    // Creative Category
    { id: 'creative-bold', name: 'Bold Impact', style: 'creative-bold', category: 'Creative', accentColor: '#dc2626', fontFamily: "'Montserrat', sans-serif", headerBg: '#dc2626', textColor: '#1e293b', description: 'Vibrant red with large typography' },
    { id: 'creative-artistic', name: 'Artistic Flair', style: 'creative-artistic', category: 'Creative', accentColor: '#0d9488', fontFamily: "'Playfair Display', serif", headerBg: '#0d9488', textColor: '#1e293b', description: 'Teal and coral decorative style' },
    { id: 'creative-startup', name: 'Startup Vibe', style: 'creative-startup', category: 'Creative', accentColor: '#059669', fontFamily: "'Montserrat', sans-serif", headerBg: '#059669', textColor: '#1e293b', description: 'Emerald green modern layout' },
    { id: 'creative-portfolio', name: 'Portfolio Style', style: 'creative-portfolio', category: 'Creative', accentColor: '#22d3ee', fontFamily: "'Inter', sans-serif", headerBg: '#1e1b4b', textColor: '#e2e8f0', description: 'Dark background with neon accents' },
    { id: 'creative-designer', name: "Designer's Choice", style: 'creative-designer', category: 'Creative', accentColor: '#ec4899', fontFamily: "'Montserrat', sans-serif", headerBg: '#ec4899', textColor: '#1e293b', description: 'Pink and magenta playful layout' },
    // Minimal Category
    { id: 'minimal-line', name: 'Line Accent', style: 'minimal-line', category: 'Minimal', accentColor: '#4f46e5', fontFamily: "'Inter', sans-serif", headerBg: '#ffffff', textColor: '#334155', description: 'Thin colored line dividers' },
    { id: 'minimal-dot', name: 'Dot Grid', style: 'minimal-dot', category: 'Minimal', accentColor: '#6366f1', fontFamily: "'Inter', sans-serif", headerBg: '#ffffff', textColor: '#334155', description: 'Dotted section separators' },
    { id: 'minimal-space', name: 'Whitespace', style: 'minimal-space', category: 'Minimal', accentColor: '#94a3b8', fontFamily: "'Inter', sans-serif", headerBg: '#ffffff', textColor: '#475569', description: 'Ultra-clean generous spacing' },
    { id: 'minimal-mono', name: 'Monochrome', style: 'minimal-mono', category: 'Minimal', accentColor: '#000000', fontFamily: "'Inter', sans-serif", headerBg: '#ffffff', textColor: '#000000', description: 'Strict black and white palette' },
    // Elegant Category
    { id: 'elegant-serif', name: 'Elegant Serif', style: 'elegant-serif', category: 'Elegant', accentColor: '#92400e', fontFamily: "'Playfair Display', Georgia, serif", headerBg: '#fef9ef', textColor: '#292524', description: 'Cream background with Playfair Display' },
    { id: 'elegant-luxury', name: 'Luxury Gold', style: 'elegant-luxury', category: 'Elegant', accentColor: '#d4a017', fontFamily: "'Playfair Display', serif", headerBg: '#111111', textColor: '#d4a017', description: 'Black background with gold text' },
    { id: 'elegant-royal', name: 'Royal Blue', style: 'elegant-royal', category: 'Elegant', accentColor: '#1e40af', fontFamily: "'Playfair Display', serif", headerBg: '#1e3a8a', textColor: '#1e293b', description: 'Deep blue sidebar accent' },
    // Professional Category
    { id: 'professional-corporate', name: 'Corporate Standard', style: 'professional-corporate', category: 'Professional', accentColor: '#1d4ed8', fontFamily: "'Roboto', sans-serif", headerBg: '#1d4ed8', textColor: '#1e293b', description: 'Blue corporate structured layout' },
    { id: 'professional-consulting', name: 'Consulting Pro', style: 'professional-consulting', category: 'Professional', accentColor: '#ea580c', fontFamily: "'Roboto', 'Inter', sans-serif", headerBg: '#292524', textColor: '#1c1917', description: 'Charcoal with orange accent' },
];

// PRE-WRITTEN OBJECTIVES & SUMMARIES
const JOB_OBJECTIVES = {
    it: "Results-driven IT professional with extensive experience in software development, cloud architecture, and system optimization. Proven ability to deliver scalable solutions that drive business growth and improve operational efficiency.",
    doctor: "Compassionate and board-certified medical professional with a strong clinical background in patient care, diagnostics, and treatment planning. Committed to evidence-based medicine and improving patient outcomes through innovative approaches.",
    engineer: "Detail-oriented engineer with expertise in design, analysis, and project management. Skilled in applying engineering principles to solve complex problems and deliver cost-effective solutions on time and within budget.",
    teacher: "Passionate educator with a proven track record of fostering inclusive learning environments and improving student achievement. Experienced in curriculum development, differentiated instruction, and leveraging technology for enhanced learning outcomes.",
    sales: "Dynamic sales professional with a consistent record of exceeding revenue targets and building long-term client relationships. Expert in consultative selling, market analysis, and strategic account management.",
    finance: "Analytical finance professional with deep expertise in financial modeling, risk assessment, and regulatory compliance. Adept at optimizing financial performance and providing actionable insights to drive strategic decision-making.",
    legal: "Meticulous legal professional with strong research, drafting, and advocacy skills. Experienced in contract negotiation, regulatory compliance, and corporate governance with a commitment to ethical practice.",
    design: "Innovative designer with a keen eye for aesthetics and user experience. Proficient in industry-standard tools and methodologies, with a portfolio demonstrating creative problem-solving and brand storytelling.",
    marketing: "Strategic marketing professional with expertise in digital campaigns, content strategy, and brand development. Data-driven approach to optimizing ROI and building engaged audiences across multiple channels.",
    hr: "People-focused HR professional skilled in talent acquisition, employee engagement, and organizational development. Proven ability to align human capital strategies with business objectives and foster positive workplace cultures."
};

const STUDY_OBJECTIVES = {
    bachelor: "Motivated undergraduate student seeking to apply academic knowledge and extracurricular experience to a challenging role. Eager to contribute fresh perspectives and develop professionally in a dynamic environment.",
    masters: "Graduate student with specialized knowledge and research experience seeking to leverage advanced analytical and problem-solving skills. Committed to contributing to innovative projects and continuous professional development.",
    phd: "Dedicated researcher with deep expertise in my field of study, seeking to advance academic knowledge through rigorous investigation and collaboration. Experienced in research design, statistical data analysis, and academic writing.",
    other: "Academic professional with diverse scholarly experience seeking opportunities to apply interdisciplinary knowledge and research methodologies to real-world challenges."
};

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    // Load default data
    loadStateFromMock('job');
    
    // Setup UI listeners
    setupEventListeners();
    
    // Render the initial UI
    applyAcademicCategoryFiltering();
    syncFormInputsFromState();
    updateEditorControlsVisibility();
    renderTemplateGallery();
    initAddCustomSectionHandler();
    renderCV();
    
    // Init Lucide Icons
    lucide.createIcons();
});

// LOAD DATA FROM MOCK
function loadStateFromMock(type) {
    state.data = JSON.parse(JSON.stringify(mockData[type]));
    state.ui.purpose = type;
}

// SETUP EVENT LISTENERS
function setupEventListeners() {
    // Header controls
    document.getElementById('template-region').addEventListener('change', (e) => {
        state.ui.region = e.target.value;
        updateEditorControlsVisibility();
        renderCV();
    });

    document.getElementById('template-purpose').addEventListener('change', (e) => {
        const purpose = e.target.value;
        loadStateFromMock(purpose);
        
        // Show/hide category groups
        const jobCatGroup = document.getElementById('group-job-category');
        const studyCatGroup = document.getElementById('group-study-category');
        if (purpose === 'job') {
            jobCatGroup.classList.remove('hidden');
            studyCatGroup.classList.add('hidden');
            state.ui.jobCategory = document.getElementById('job-category').value;
            state.data.personal.summary = JOB_OBJECTIVES[state.ui.jobCategory] || '';
        } else {
            jobCatGroup.classList.add('hidden');
            studyCatGroup.classList.remove('hidden');
            state.ui.studyCategory = document.getElementById('study-category').value;
            state.data.personal.summary = STUDY_OBJECTIVES[state.ui.studyCategory] || '';
        }
        
        applyAcademicCategoryFiltering();
        syncFormInputsFromState();
        updateEditorLabels();
        updateEditorControlsVisibility();
        renderCV();
    });

    // Job Field selector change
    document.getElementById('job-category').addEventListener('change', (e) => {
        state.ui.jobCategory = e.target.value;
        state.data.personal.summary = JOB_OBJECTIVES[state.ui.jobCategory] || '';
        document.getElementById('personal-summary').value = state.data.personal.summary;
        renderCV();
    });

    // Study Level selector change
    document.getElementById('study-category').addEventListener('change', (e) => {
        state.ui.studyCategory = e.target.value;
        state.data.personal.summary = STUDY_OBJECTIVES[state.ui.studyCategory] || '';
        document.getElementById('personal-summary').value = state.data.personal.summary;
        applyAcademicCategoryFiltering();
        renderEditorTabs();
        renderCV();
    });

    document.getElementById('theme-color').addEventListener('input', (e) => {
        state.ui.accentColor = e.target.value;
        document.documentElement.style.setProperty('--cv-accent', state.ui.accentColor);
    });



    // Theme Toggle
    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
        const body = document.body;
        if (body.classList.contains('dark-theme')) {
            body.classList.replace('dark-theme', 'light-theme');
            state.ui.theme = 'light-theme';
        } else {
            body.classList.replace('light-theme', 'dark-theme');
            state.ui.theme = 'dark-theme';
        }
    });

    // Reset Data
    document.getElementById('btn-reset').addEventListener('click', () => {
        if(confirm("Are you sure you want to clear all data? This will reset the form.")) {
            // Clear inputs
            state.data = {
                personal: { name: '', title: '', email: '', phone: '', location: '', website: '', linkedin: '', dob: '', nationality: '', gender: '', marital: '', summary: '', photo: '' },
                experience: [],
                education: [],
                skills: { technical: '', soft: '' },
                languages: [],
                projects: [],
                certifications: []
            };
            syncFormInputsFromState();
            renderCV();
        }
    });

    // Export PDF
    document.getElementById('btn-print').addEventListener('click', () => {
        window.print();
    });

    // Export JSON
    document.getElementById('btn-export-json').addEventListener('click', () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.data, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `cv_${state.ui.region}_${state.ui.purpose}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
    });

    // Import JSON File
    const fileInput = document.getElementById('file-import-json');
    document.getElementById('btn-import-json-trigger').addEventListener('click', () => {
        fileInput.click();
    });
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const parsedData = JSON.parse(event.target.result);
                // Simple validation
                if (parsedData.personal && parsedData.skills) {
                    state.data = parsedData;
                    syncFormInputsFromState();
                    renderCV();
                    alert("CV Draft loaded successfully!");
                } else {
                    alert("Invalid JSON format. Make sure it is a valid CV backup.");
                }
            } catch(e) {
                alert("Failed to parse JSON file.");
            }
        };
        reader.readAsText(file);
    });

    // Zoom Controls
    document.getElementById('btn-zoom-in').addEventListener('click', () => {
        state.ui.zoom = Math.min(state.ui.zoom + 0.1, 1.5);
        updateZoom();
    });
    document.getElementById('btn-zoom-out').addEventListener('click', () => {
        state.ui.zoom = Math.max(state.ui.zoom - 0.1, 0.5);
        updateZoom();
    });
    document.getElementById('btn-fit-width').addEventListener('click', () => {
        fitToWidth();
    });

    // Personal Info Input Bindings
    const personalInputs = ['name', 'title', 'email', 'phone', 'location', 'website', 'linkedin', 'dob', 'nationality', 'gender', 'marital', 'summary'];
    personalInputs.forEach(field => {
        document.getElementById(`personal-${field}`).addEventListener('input', (e) => {
            state.data.personal[field] = e.target.value;
            renderCV();
        });
    });

    // Photo Uploader
    const photoInput = document.getElementById('personal-photo-input');
    const photoPreview = document.getElementById('personal-photo-preview');
    const photoPlaceholder = document.getElementById('photo-placeholder');
    const btnRemovePhoto = document.getElementById('btn-remove-photo');

    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const base64 = event.target.result;
                state.data.personal.photo = base64;
                photoPreview.src = base64;
                photoPreview.classList.remove('hidden');
                photoPlaceholder.classList.add('hidden');
                btnRemovePhoto.classList.remove('hidden');
                renderCV();
            };
            reader.readAsDataURL(file);
        }
    });

    btnRemovePhoto.addEventListener('click', () => {
        state.data.personal.photo = '';
        photoInput.value = '';
        photoPreview.classList.add('hidden');
        photoPlaceholder.classList.remove('hidden');
        btnRemovePhoto.classList.add('hidden');
        renderCV();
    });

    // Skills Inputs Bindings
    document.getElementById('skills-technical').addEventListener('input', (e) => {
        state.data.skills.technical = e.target.value;
        renderCV();
    });
    document.getElementById('skills-soft').addEventListener('input', (e) => {
        state.data.skills.soft = e.target.value;
        renderCV();
    });

    // Add list items
    document.getElementById('btn-add-experience').addEventListener('click', () => addRepeaterItem('experience'));
    document.getElementById('btn-add-education').addEventListener('click', () => addRepeaterItem('education'));
    document.getElementById('btn-add-language').addEventListener('click', () => addRepeaterItem('languages'));
    document.getElementById('btn-add-project').addEventListener('click', () => addRepeaterItem('projects'));
    document.getElementById('btn-add-certification').addEventListener('click', () => addRepeaterItem('certifications'));

    // Gallery toggle
    document.getElementById('btn-toggle-gallery').addEventListener('click', () => {
        const container = document.getElementById('template-gallery-container');
        const chevron = document.getElementById('gallery-chevron');
        container.classList.toggle('hidden');
        if (container.classList.contains('hidden')) {
            chevron.setAttribute('data-lucide', 'chevron-down');
        } else {
            chevron.setAttribute('data-lucide', 'chevron-up');
        }
        lucide.createIcons();
    });

    // Section manager toggle
    document.getElementById('btn-toggle-manager').addEventListener('click', () => {
        const body = document.getElementById('manager-body');
        const chevron = document.getElementById('manager-chevron');
        body.classList.toggle('hidden');
        if (body.classList.contains('hidden')) {
            chevron.setAttribute('data-lucide', 'chevron-down');
        } else {
            chevron.setAttribute('data-lucide', 'chevron-up');
        }
        lucide.createIcons();
    });

}

// SYNC FORM INPUTS FROM STATE
function syncFormInputsFromState() {
    const personal = state.data.personal;
    
    // UI selectors sync
    document.getElementById('template-region').value = state.ui.region || 'usa';
    document.getElementById('template-purpose').value = state.ui.purpose || 'job';
    
    const styleSelect = document.getElementById('template-style');
    if (styleSelect) {
        styleSelect.value = state.ui.style || 'classic';
    }
    
    // Personal fields
    document.getElementById('personal-name').value = personal.name || '';
    document.getElementById('personal-title').value = personal.title || '';
    document.getElementById('personal-email').value = personal.email || '';
    document.getElementById('personal-phone').value = personal.phone || '';
    document.getElementById('personal-location').value = personal.location || '';
    document.getElementById('personal-website').value = personal.website || '';
    document.getElementById('personal-linkedin').value = personal.linkedin || '';
    document.getElementById('personal-dob').value = personal.dob || '';
    document.getElementById('personal-nationality').value = personal.nationality || '';
    document.getElementById('personal-gender').value = personal.gender || '';
    document.getElementById('personal-marital').value = personal.marital || '';
    document.getElementById('personal-summary').value = personal.summary || '';
    
    // Photo Preview Sync
    const photoPreview = document.getElementById('personal-photo-preview');
    const photoPlaceholder = document.getElementById('photo-placeholder');
    const btnRemovePhoto = document.getElementById('btn-remove-photo');
    
    if (personal.photo) {
        photoPreview.src = personal.photo;
        photoPreview.classList.remove('hidden');
        photoPlaceholder.classList.add('hidden');
        btnRemovePhoto.classList.remove('hidden');
    } else {
        photoPreview.src = '';
        photoPreview.classList.add('hidden');
        photoPlaceholder.classList.remove('hidden');
        btnRemovePhoto.classList.add('hidden');
    }

    // Skills sync
    document.getElementById('skills-technical').value = state.data.skills.technical || '';
    document.getElementById('skills-soft').value = state.data.skills.soft || '';

    // Categories sync
    const jobCatGroup = document.getElementById('group-job-category');
    const studyCatGroup = document.getElementById('group-study-category');
    if (state.ui.purpose === 'job') {
        if (jobCatGroup) jobCatGroup.classList.remove('hidden');
        if (studyCatGroup) studyCatGroup.classList.add('hidden');
    } else {
        if (jobCatGroup) jobCatGroup.classList.add('hidden');
        if (studyCatGroup) studyCatGroup.classList.remove('hidden');
    }
    
    const jobCatSelect = document.getElementById('job-category');
    if (jobCatSelect) jobCatSelect.value = state.ui.jobCategory || 'it';
    
    const studyCatSelect = document.getElementById('study-category');
    if (studyCatSelect) studyCatSelect.value = state.ui.studyCategory || 'phd';
    
    // Render all repeater lists in the editor
    renderRepeaterListEditor('experience');
    renderRepeaterListEditor('education');
    renderRepeaterListEditor('languages');
    renderRepeaterListEditor('projects');
    renderRepeaterListEditor('certifications');

    // Render section manager and dynamic editor tabs
    renderSectionManager();
    renderEditorTabs();
}

// UPDATE ZOOM
function updateZoom() {
    const cvPage = document.getElementById('cv-page');
    cvPage.style.setProperty('--cv-scale', state.ui.zoom);
    document.getElementById('zoom-level').innerText = `${Math.round(state.ui.zoom * 100)}%`;
}

// FIT TO WIDTH
function fitToWidth() {
    const wrapper = document.querySelector('.canvas-wrapper');
    const cvPage = document.getElementById('cv-page');
    const wrapperWidth = wrapper.clientWidth - 80; // margins
    const cvWidth = 793; // 210mm in pixels (~96 DPI)
    state.ui.zoom = Math.round((wrapperWidth / cvWidth) * 10) / 10;
    updateZoom();
}

// DYNAMIC LABELS FOR JOB VS STUDY
function updateEditorLabels() {
    const isStudy = state.ui.purpose === 'study';
    
    // Update the values in state.ui.sectionNames first so dynamic tabs use them
    state.ui.sectionNames.experience = isStudy ? 'Academic & Research' : 'Experience';
    state.ui.sectionNames.projects = isStudy ? 'Publications & References' : 'Projects';
    
    // Still update the title elements if they exist
    const expTitle = document.getElementById('exp-title');
    const projTitle = document.getElementById('proj-title');
    if (expTitle) expTitle.innerText = isStudy ? 'Academic & Research Experience' : 'Professional Experience';
    if (projTitle) projTitle.innerText = isStudy ? 'Publications & Academic References' : 'Projects & Portfolio';
}

// DYNAMIC CONTROLS VISIBILITY BASE ON TEMPLATE & PURPOSE
function updateEditorControlsVisibility() {
    const region = state.ui.region;
    
    // Show/hide photo uploader
    const photoContainer = document.getElementById('photo-upload-container');
    if (region === 'usa' || region === 'canada') {
        photoContainer.classList.add('hidden');
    } else {
        photoContainer.classList.remove('hidden');
    }

    // Show/hide demographic details
    document.querySelectorAll('.demographic-field').forEach(el => {
        const visibleIn = el.dataset.visibleIn.split(',');
        if (visibleIn.includes(region)) {
            el.classList.remove('hidden');
        } else {
            el.classList.add('hidden');
        }
    });

    // Show/hide language notice for Europe
    const langNote = document.querySelector('.language-note');
    if (region === 'europe') {
        langNote.classList.remove('hidden');
    } else {
        langNote.classList.add('hidden');
    }
}

// REPEATER EDITOR RENDERING
function renderRepeaterListEditor(type) {
    const container = document.getElementById(`${type}-list`);
    container.innerHTML = '';
    const items = state.data[type];
    
    items.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'repeater-card';
        card.dataset.index = index;
        
        let fieldsHtml = '';
        if (type === 'experience' || type === 'education') {
            fieldsHtml = `
                <div class="form-grid">
                    <div class="form-group col-span-2">
                        <label>${type === 'experience' ? 'Job Title / Role' : 'School / Institution'}</label>
                        <input type="text" value="${item.title || ''}" oninput="updateRepeaterField('${type}', ${index}, 'title', this.value)" placeholder="${type === 'experience' ? 'Senior Developer' : 'Harvard University'}">
                    </div>
                    <div class="form-group">
                        <label>${type === 'experience' ? 'Company / Employer' : 'Degree / Program'}</label>
                        <input type="text" value="${item.subtitle || ''}" oninput="updateRepeaterField('${type}', ${index}, 'subtitle', this.value)" placeholder="${type === 'experience' ? 'Google LLC' : 'B.S. in Computer Science'}">
                    </div>
                    <div class="form-group">
                        <label>Duration / Dates</label>
                        <input type="text" value="${item.meta || ''}" oninput="updateRepeaterField('${type}', ${index}, 'meta', this.value)" placeholder="2020 - Present or Jan 2018 - Dec 2022">
                    </div>
                    <div class="form-group col-span-2">
                        <label>${type === 'experience' ? 'Key Contributions (One bullet point per line)' : 'GPA / Honors / Thesis details'}</label>
                        <textarea rows="3" oninput="updateRepeaterField('${type}', ${index}, 'desc', this.value)" placeholder="${type === 'experience' ? 'Led design of API backend.\nManaged 4 engineers.' : 'GPA: 3.9/4.0. Completed thesis.'}">${item.desc || ''}</textarea>
                    </div>
                </div>
            `;
        } else if (type === 'languages') {
            const cefrSelect = state.ui.region === 'europe' ? `
                <div class="form-group">
                    <label>CEFR Level</label>
                    <select class="styled-select" onchange="updateRepeaterField('languages', ${index}, 'cefr', this.value)">
                        <option value="A1" ${item.cefr === 'A1' ? 'selected' : ''}>A1 (Beginner)</option>
                        <option value="A2" ${item.cefr === 'A2' ? 'selected' : ''}>A2 (Elementary)</option>
                        <option value="B1" ${item.cefr === 'B1' ? 'selected' : ''}>B1 (Intermediate)</option>
                        <option value="B2" ${item.cefr === 'B2' ? 'selected' : ''}>B2 (Upper Intermediate)</option>
                        <option value="C1" ${item.cefr === 'C1' ? 'selected' : ''}>C1 (Advanced)</option>
                        <option value="C2" ${item.cefr === 'C2' ? 'selected' : ''}>C2 (Mastery)</option>
                    </select>
                </div>
            ` : '';

            fieldsHtml = `
                <div class="form-grid">
                    <div class="form-group">
                        <label>Language</label>
                        <input type="text" value="${item.name || ''}" oninput="updateRepeaterField('languages', ${index}, 'name', this.value)" placeholder="Spanish">
                    </div>
                    <div class="form-group">
                        <label>Proficiency / Label</label>
                        <input type="text" value="${item.level || ''}" oninput="updateRepeaterField('languages', ${index}, 'level', this.value)" placeholder="Fluent / Native / Intermediate">
                    </div>
                    ${cefrSelect}
                </div>
            `;
        } else if (type === 'projects') {
            const isStudy = state.ui.purpose === 'study';
            fieldsHtml = `
                <div class="form-grid">
                    <div class="form-group col-span-2">
                        <label>${isStudy ? 'Publication / Reference Name' : 'Project Title'}</label>
                        <input type="text" value="${item.title || ''}" oninput="updateRepeaterField('projects', ${index}, 'title', this.value)" placeholder="${isStudy ? 'Vance C., et al. "Deep Learning Approaches"' : 'My Portfolio Web App'}">
                    </div>
                    <div class="form-group">
                        <label>${isStudy ? 'Publisher / Journal / Institution' : 'Sub-heading / Technologies'}</label>
                        <input type="text" value="${item.subtitle || ''}" oninput="updateRepeaterField('projects', ${index}, 'subtitle', this.value)" placeholder="${isStudy ? 'Nature Communications' : 'React, Node.js, Webpack'}">
                    </div>
                    <div class="form-group">
                        <label>Year / Date</label>
                        <input type="text" value="${item.meta || ''}" oninput="updateRepeaterField('projects', ${index}, 'meta', this.value)" placeholder="2024">
                    </div>
                    <div class="form-group col-span-2">
                        <label>Short Description</label>
                        <textarea rows="3" oninput="updateRepeaterField('projects', ${index}, 'desc', this.value)" placeholder="Details about outcomes or research findings">${item.desc || ''}</textarea>
                    </div>
                </div>
            `;
        } else if (type === 'certifications') {
            fieldsHtml = `
                <div class="form-grid">
                    <div class="form-group col-span-2">
                        <label>Certification / Honor / Award Title</label>
                        <input type="text" value="${item.title || ''}" oninput="updateRepeaterField('certifications', ${index}, 'title', this.value)" placeholder="AWS Certified Architect">
                    </div>
                    <div class="form-group">
                        <label>Issuing Organization</label>
                        <input type="text" value="${item.subtitle || ''}" oninput="updateRepeaterField('certifications', ${index}, 'subtitle', this.value)" placeholder="Amazon Web Services">
                    </div>
                    <div class="form-group">
                        <label>Date</label>
                        <input type="text" value="${item.meta || ''}" oninput="updateRepeaterField('certifications', ${index}, 'meta', this.value)" placeholder="2023">
                    </div>
                </div>
            `;
        }
        
        card.innerHTML = `
            <div class="repeater-card-header">
                <span class="repeater-card-title">${type} #${index + 1}</span>
                <div class="repeater-card-actions">
                    <button type="button" onclick="moveRepeaterItem('${type}', ${index}, -1)" title="Move Up"><i data-lucide="chevron-up"></i></button>
                    <button type="button" onclick="moveRepeaterItem('${type}', ${index}, 1)" title="Move Down"><i data-lucide="chevron-down"></i></button>
                    <button type="button" class="btn-card-delete" onclick="deleteRepeaterItem('${type}', ${index})" title="Delete"><i data-lucide="trash-2"></i></button>
                </div>
            </div>
            ${fieldsHtml}
        `;
        
        container.appendChild(card);
    });
    
    // Create Lucide Icons for dynamic buttons
    lucide.createIcons();
}

// UPDATE REPEATER FIELD IN STATE
window.updateRepeaterField = (type, index, field, value) => {
    state.data[type][index][field] = value;
    renderCV();
};

// ADD REPEATER ITEM
function addRepeaterItem(type) {
    const defaultItem = { id: `${type}-${Date.now()}` };
    if (type === 'languages') {
        defaultItem.name = '';
        defaultItem.level = '';
        defaultItem.cefr = 'B2';
    } else {
        defaultItem.title = '';
        defaultItem.subtitle = '';
        defaultItem.meta = '';
        defaultItem.desc = '';
    }
    
    state.data[type].push(defaultItem);
    renderRepeaterListEditor(type);
    renderCV();
}

// DELETE REPEATER ITEM
window.deleteRepeaterItem = (type, index) => {
    state.data[type].splice(index, 1);
    renderRepeaterListEditor(type);
    renderCV();
};

// MOVE REPEATER ITEM
window.moveRepeaterItem = (type, index, direction) => {
    const list = state.data[type];
    const targetIndex = index + direction;
    if (targetIndex >= 0 && targetIndex < list.length) {
        const temp = list[index];
        list[index] = list[targetIndex];
        list[targetIndex] = temp;
        renderRepeaterListEditor(type);
        renderCV();
    }
};


// ==========================================================================
// DYNAMIC CV RENDERING ENGINE
// Generates output HTML inside `#cv-page` based on templates & purpose
// ==========================================================================
function renderCV() {
    const page = document.getElementById('cv-page');
    const { region, purpose } = state.ui;
    const personal = state.data.personal;
    
    // Update classes on A4 canvas
    page.className = `cv-page template-${region} purpose-${purpose} style-${state.ui.style}`;
    
    // Render Layout wrapper
    if (region === 'usa') {
        page.innerHTML = renderUsaTemplate(personal, purpose);
    } else if (region === 'canada') {
        page.innerHTML = renderCanadaTemplate(personal, purpose);
    } else if (region === 'europe') {
        page.innerHTML = renderEuropeTemplate(personal, purpose);
    } else if (region === 'asia') {
        page.innerHTML = renderAsiaTemplate(personal, purpose);
    }
}

// Helper to format text lists into HTML bullet points
function formatDescription(desc) {
    if (!desc) return '';
    const lines = desc.split('\n').filter(line => line.trim() !== '');
    if (lines.length > 1) {
        return `<ul>${lines.map(line => `<li>${line.replace(/^[•\-\*\s]+/, '')}</li>`).join('')}</ul>`;
    }
    return desc;
}

// USA TEMPLATE RENDERER
function renderUsaTemplate(personal, purpose) {
    const isStudy = purpose === 'study';
    const sectionsHtml = state.ui.sectionOrder.map(key => renderTemplateSection(key, 'usa', isStudy)).join('');
    return `
        <div class="cv-header">
            <div class="cv-name">${personal.name || 'Your Name'}</div>
            <div class="cv-title">${personal.title || ''}</div>
            <div class="cv-contact">
                ${personal.email ? `<span>${personal.email}</span>` : ''}
                ${personal.phone ? `<span>${personal.phone}</span>` : ''}
                ${personal.location ? `<span>${personal.location}</span>` : ''}
                ${personal.website ? `<span>${personal.website}</span>` : ''}
                ${personal.linkedin ? `<span>${personal.linkedin}</span>` : ''}
            </div>
        </div>
        ${sectionsHtml}
    `;
}

// CANADA TEMPLATE RENDERER
function renderCanadaTemplate(personal, purpose) {
    const isStudy = purpose === 'study';
    const sectionsHtml = state.ui.sectionOrder.map(key => renderTemplateSection(key, 'canada', isStudy)).join('');
    return `
        <div class="cv-header">
            <div class="cv-name">${personal.name || 'Your Name'}</div>
            <div class="cv-title">${personal.title || ''}</div>
            <div class="cv-contact">
                ${personal.email ? `<div class="cv-contact-item"><i data-lucide="mail"></i> <span>${personal.email}</span></div>` : ''}
                ${personal.phone ? `<div class="cv-contact-item"><i data-lucide="phone"></i> <span>${personal.phone}</span></div>` : ''}
                ${personal.location ? `<div class="cv-contact-item"><i data-lucide="map-pin"></i> <span>${personal.location}</span></div>` : ''}
                ${personal.website ? `<div class="cv-contact-item"><i data-lucide="globe"></i> <span>${personal.website}</span></div>` : ''}
                ${personal.linkedin ? `<div class="cv-contact-item"><i data-lucide="linkedin"></i> <span>${personal.linkedin}</span></div>` : ''}
            </div>
        </div>
        ${sectionsHtml}
    `;
}

// EUROPE TEMPLATE RENDERER (Split layout: Sidebar + Main)
function renderEuropeTemplate(personal, purpose) {
    const isStudy = purpose === 'study';
    
    // Sidebar components
    const photoHtml = personal.photo ? `
        <div class="cv-photo-wrapper">
            <img src="${personal.photo}" alt="Profile Photo">
        </div>
    ` : '';

    const detailsHtml = `
        <div class="cv-sidebar-contact">
            <div class="sidebar-section-title">Contact</div>
            ${personal.email ? `<div class="cv-sidebar-contact-item"><i data-lucide="mail"></i><span>${personal.email}</span></div>` : ''}
            ${personal.phone ? `<div class="cv-sidebar-contact-item"><i data-lucide="phone"></i><span>${personal.phone}</span></div>` : ''}
            ${personal.location ? `<div class="cv-sidebar-contact-item"><i data-lucide="map-pin"></i><span>${personal.location}</span></div>` : ''}
            ${personal.website ? `<div class="cv-sidebar-contact-item"><i data-lucide="globe"></i><span>${personal.website}</span></div>` : ''}
            ${personal.linkedin ? `<div class="cv-sidebar-contact-item"><i data-lucide="linkedin"></i><span>${personal.linkedin}</span></div>` : ''}
            
            <!-- Demographics (Standard for Europe) -->
            ${(personal.dob || personal.nationality) ? `
                <div class="sidebar-section-title" style="margin-top: 4mm;">Personal Info</div>
                ${personal.dob ? `<div class="cv-sidebar-contact-item"><strong>DOB:</strong> <span>${personal.dob}</span></div>` : ''}
                ${personal.nationality ? `<div class="cv-sidebar-contact-item"><strong>Nationality:</strong> <span>${personal.nationality}</span></div>` : ''}
            ` : ''}
        </div>
    `;

    // Sidebar sections logic (skills, languages)
    let sidebarSectionsHtml = '';
    state.ui.sectionOrder.forEach(key => {
        if ((key === 'skills' || key === 'languages') && state.ui.sections[key]) {
            if (key === 'languages' && state.data.languages.length > 0) {
                sidebarSectionsHtml += `
                    <div>
                        <div class="sidebar-section-title">${state.ui.sectionNames.languages || 'Languages'}</div>
                        <div class="cefr-grid">
                            ${state.data.languages.map(lang => `
                                <div class="cefr-item">
                                    <span class="cefr-name">${lang.name}</span>
                                    <span class="cefr-level">${lang.cefr || 'B2'}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
            if (key === 'skills' && (state.data.skills.technical || state.data.skills.soft)) {
                sidebarSectionsHtml += `
                    <div>
                        <div class="sidebar-section-title">${state.ui.sectionNames.skills || 'Skills'}</div>
                        <div class="cv-tags">
                            ${state.data.skills.technical ? state.data.skills.technical.split(',').map(s => `<span class="cv-tag">${s.trim()}</span>`).join('') : ''}
                            ${state.data.skills.soft ? state.data.skills.soft.split(',').map(s => `<span class="cv-tag" style="background-color: #f1f5f9;">${s.trim()}</span>`).join('') : ''}
                        </div>
                    </div>
                `;
            }
        }
    });

    // Main column sections (all other sections)
    const mainSectionsHtml = state.ui.sectionOrder
        .filter(key => key !== 'skills' && key !== 'languages')
        .map(key => renderTemplateSection(key, 'europe', isStudy))
        .join('');

    return `
        <!-- SIDEBAR -->
        <aside class="cv-sidebar">
            ${photoHtml}
            <div>
                <div class="sidebar-name">${personal.name || 'Your Name'}</div>
                <div class="sidebar-title">${personal.title || ''}</div>
            </div>
            
            ${detailsHtml}
            ${sidebarSectionsHtml}
        </aside>

        <!-- MAIN CONTENT -->
        <main class="cv-main">
            ${mainSectionsHtml}
        </main>
    `;
}

// ASIA TEMPLATE RENDERER (Grid table styled)
function renderAsiaTemplate(personal, purpose) {
    const isStudy = purpose === 'study';
    const photoSrc = personal.photo || DEFAULT_AVATAR;
    const sectionsHtml = state.ui.sectionOrder.map(key => renderTemplateSection(key, 'asia', isStudy)).join('');
    
    return `
        <!-- HEADER GRID BOX -->
        <div class="cv-header-grid">
            <div class="header-left">
                <div class="cv-name">${personal.name || 'Your Name'}</div>
                <div class="cv-title">${personal.title || ''}</div>
                
                <div class="demographics-table">
                      ${personal.dob ? `
                          <span class="demographics-label">Date of Birth:</span>
                          <span class="demographics-value">${personal.dob}</span>
                      ` : ''}
                      ${personal.nationality ? `
                          <span class="demographics-label">Nationality:</span>
                          <span class="demographics-value">${personal.nationality}</span>
                      ` : ''}
                      ${personal.gender ? `
                          <span class="demographics-label">Gender:</span>
                          <span class="demographics-value">${personal.gender}</span>
                      ` : ''}
                      ${personal.marital ? `
                          <span class="demographics-label">Marital Status:</span>
                          <span class="demographics-value">${personal.marital}</span>
                      ` : ''}
                </div>
            </div>
            <div class="header-right-photo">
                <img src="${photoSrc}" alt="Avatar">
            </div>
        </div>

        <!-- CONTACT INFO -->
        <div class="cv-contact">
            ${personal.email ? `<div class="cv-contact-item"><i data-lucide="mail"></i> <span>${personal.email}</span></div>` : ''}
            ${personal.phone ? `<div class="cv-contact-item"><i data-lucide="phone"></i> <span>${personal.phone}</span></div>` : ''}
            ${personal.location ? `<div class="cv-contact-item"><i data-lucide="map-pin"></i> <span>${personal.location}</span></div>` : ''}
        </div>

        ${sectionsHtml}
    `;
}

// RENDER GENERAL TEMPLATE SECTIONS DYNAMICALLY
function renderTemplateSection(key, region, isStudy) {
    const personal = state.data.personal;
    const displayName = state.ui.sectionNames[key] || key;
    
    if (state.ui.sections[key] === false) return '';

    if (key === 'summary') {
        if (!personal.summary) return '';
        if (region === 'asia') {
            return `
            <div class="cv-section section-summary">
                <div class="cv-section-title">${displayName}</div>
                <div style="font-size: 9pt; line-height: 1.4; padding: 2mm 3mm;">${personal.summary}</div>
            </div>
            `;
        }
        return `
        <div class="cv-section section-summary">
            <div class="cv-section-title">${displayName}</div>
            <div class="cv-item-desc">${personal.summary}</div>
        </div>
        `;
    }

    if (key === 'experience') {
        if (state.data.experience.length === 0) return '';
        if (region === 'asia') {
            return `
            <div class="cv-section section-experience">
                <div class="cv-section-title">${displayName}</div>
                ${state.data.experience.map(item => `
                    <div class="cv-item-grid">
                        <div class="cv-item-grid-meta">
                            <span>${item.meta}</span>
                        </div>
                        <div class="cv-item-grid-content">
                            <span class="cv-item-title">${item.title}</span>
                            <div class="cv-item-subtitle">${item.subtitle}</div>
                            <div class="cv-item-desc">${formatDescription(item.desc)}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
            `;
        }
        if (region === 'europe') {
            return `
            <div class="cv-section section-experience">
                <div class="cv-section-title">${displayName}</div>
                ${state.data.experience.map(item => `
                    <div class="cv-item">
                        <div class="cv-item-header">
                            <span class="cv-item-title">${item.title}</span>
                            <span class="cv-item-meta">${item.meta}</span>
                        </div>
                        <div class="cv-item-subtitle">${item.subtitle}</div>
                        <div class="cv-item-desc">${formatDescription(item.desc)}</div>
                    </div>
                `).join('')}
            </div>
            `;
        }
        return `
        <div class="cv-section section-experience">
            <div class="cv-section-title">${displayName}</div>
            ${state.data.experience.map(item => `
                <div class="cv-item">
                    <div class="cv-item-header">
                        <div>
                            <span class="cv-item-title">${item.title}</span>, 
                            <span class="cv-item-subtitle">${item.subtitle}</span>
                        </div>
                        <span class="cv-item-meta">${item.meta}</span>
                    </div>
                    <div class="cv-item-desc">${formatDescription(item.desc)}</div>
                </div>
            `).join('')}
        </div>
        `;
    }

    if (key === 'education') {
        if (state.data.education.length === 0) return '';
        if (region === 'asia') {
            return `
            <div class="cv-section section-education">
                <div class="cv-section-title">${displayName}</div>
                ${state.data.education.map(item => `
                    <div class="cv-item-grid">
                        <div class="cv-item-grid-meta">
                            <span>${item.meta}</span>
                        </div>
                        <div class="cv-item-grid-content">
                            <span class="cv-item-title">${item.title}</span>
                            <div class="cv-item-subtitle">${item.subtitle}</div>
                            ${item.desc ? `<div class="cv-item-desc">${item.desc}</div>` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
            `;
        }
        if (region === 'europe') {
            return `
            <div class="cv-section section-education">
                <div class="cv-section-title">${displayName}</div>
                ${state.data.education.map(item => `
                    <div class="cv-item">
                        <div class="cv-item-header">
                            <span class="cv-item-title">${item.title}</span>
                            <span class="cv-item-meta">${item.meta}</span>
                        </div>
                        <div class="cv-item-subtitle">${item.subtitle}</div>
                        ${item.desc ? `<div class="cv-item-desc">${item.desc}</div>` : ''}
                    </div>
                `).join('')}
            </div>
            `;
        }
        return `
        <div class="cv-section section-education">
            <div class="cv-section-title">${displayName}</div>
            ${state.data.education.map(item => `
                <div class="cv-item">
                    <div class="cv-item-header">
                        <div>
                            <span class="cv-item-title">${item.title}</span>, 
                            <span class="cv-item-subtitle">${item.subtitle}</span>
                        </div>
                        <span class="cv-item-meta">${item.meta}</span>
                    </div>
                    ${item.desc ? `<div class="cv-item-desc">${item.desc}</div>` : ''}
                </div>
            `).join('')}
        </div>
        `;
    }

    if (key === 'skills') {
        const hasSkills = state.data.skills.technical || state.data.skills.soft;
        if (!hasSkills) return '';
        if (region === 'europe') return ''; // Sidebar handles it

        if (region === 'canada') {
            return `
            <div class="cv-section section-skills">
                <div class="cv-section-title">${displayName}</div>
                <div class="cv-tags">
                    ${state.data.skills.technical ? state.data.skills.technical.split(',').map(s => `<span class="cv-tag">${s.trim()}</span>`).join('') : ''}
                    ${state.data.skills.soft ? state.data.skills.soft.split(',').map(s => `<span class="cv-tag" style="border-color: #cbd5e1;">${s.trim()}</span>`).join('') : ''}
                </div>
            </div>
            `;
        }

        if (region === 'asia') {
            return `
            <div class="cv-section section-skills">
                <div class="cv-section-title">${displayName}</div>
                <div style="padding: 2mm 3mm; display: flex; flex-direction: column; gap: 2mm;">
                    ${state.data.skills.technical ? `<div style="font-size: 9pt;"><strong>Core Skills:</strong> ${state.data.skills.technical}</div>` : ''}
                    ${state.data.skills.soft ? `<div style="font-size: 9pt;"><strong>Interpersonal:</strong> ${state.data.skills.soft}</div>` : ''}
                </div>
            </div>
            `;
        }

        return `
        <div class="cv-section section-skills">
            <div class="cv-section-title">${displayName}</div>
            ${state.data.skills.technical ? `
                <div class="cv-item-desc"><strong>Technical Skills:</strong> ${state.data.skills.technical}</div>
            ` : ''}
            ${state.data.skills.soft ? `
                <div class="cv-item-desc" style="margin-top: 1mm;"><strong>Soft Skills:</strong> ${state.data.skills.soft}</div>
            ` : ''}
        </div>
        `;
    }

    if (key === 'languages') {
        if (state.data.languages.length === 0) return '';
        if (region === 'europe') return ''; // Sidebar handles it

        if (region === 'asia') {
            return `
            <div class="cv-section section-languages">
                <div class="cv-section-title">${displayName}</div>
                <div style="padding: 2mm 3mm; font-size: 9pt;">
                    <strong>Languages:</strong> ${state.data.languages.map(l => `${l.name} (${l.level})`).join(', ')}
                </div>
            </div>
            `;
        }

        return `
        <div class="cv-section section-languages">
            <div class="cv-section-title">${displayName}</div>
            <div class="cv-item-desc">
                ${state.data.languages.map(lang => `${lang.name} (${lang.level})`).join(', ')}
            </div>
        </div>
        `;
    }

    if (key === 'certifications') {
        if (state.data.certifications.length === 0) return '';
        if (region === 'asia') {
            return `
            <div class="cv-section section-certifications">
                <div class="cv-section-title">${displayName}</div>
                ${state.data.certifications.map(item => `
                    <div class="cv-item-grid">
                        <div class="cv-item-grid-meta">
                            <span>${item.meta}</span>
                        </div>
                        <div class="cv-item-grid-content">
                            <strong style="font-size: 9.5pt;">${item.title}</strong>
                            ${item.subtitle ? `<div style="font-size: 8.5pt; color: var(--cv-text-light);">${item.subtitle}</div>` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
            `;
        }
        if (region === 'europe') {
            return `
            <div class="cv-section section-certifications">
                <div class="cv-section-title">${displayName}</div>
                ${state.data.certifications.map(item => `
                    <div class="cv-item" style="margin-bottom: 2mm;">
                        <div class="cv-item-header" style="margin-bottom: 0;">
                            <div><strong>${item.title}</strong>${item.subtitle ? ` — ${item.subtitle}` : ''}</div>
                            <span class="cv-item-meta">${item.meta}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
            `;
        }
        return `
        <div class="cv-section section-certifications">
            <div class="cv-section-title">${displayName}</div>
            ${state.data.certifications.map(item => `
                <div class="cv-item" style="margin-bottom: 2mm;">
                    <div class="cv-item-header" style="margin-bottom: 0;">
                        <div>
                            <strong>${item.title}</strong>
                            ${item.subtitle ? ` — ${item.subtitle}` : ''}
                        </div>
                        <span class="cv-item-meta">${item.meta}</span>
                    </div>
                </div>
            `).join('')}
        </div>
        `;
    }

    if (key === 'projects' || key === 'research' || key === 'publications') {
        return renderProjectsSectionByType(key, isStudy, state.ui.studyCategory, region);
    }

    if (key.startsWith('custom_')) {
        const content = (state.data.customSections && state.data.customSections[key]) || '';
        if (!content.trim()) return '';

        if (region === 'asia') {
            return `
            <div class="cv-section section-${key}">
                <div class="cv-section-title">${displayName}</div>
                <div style="font-size: 9pt; line-height: 1.4; padding: 2mm 3mm;">${formatDescription(content)}</div>
            </div>
            `;
        }

        return `
        <div class="cv-section section-${key}">
            <div class="cv-section-title">${displayName}</div>
            <div class="cv-item-desc">${formatDescription(content)}</div>
        </div>
        `;
    }

    return '';
}

// RENDER PROJECTS & RESEARCH / PUBLICATIONS SECTIONS BY TYPE
function renderProjectsSectionByType(key, isStudy, studyCategory, region) {
    const projects = state.data.projects || [];
    if (projects.length === 0) return '';

    const isPhD = isStudy && (studyCategory === 'phd' || studyCategory === 'other');
    
    const formatItem = (item) => {
        if (region === 'usa') {
            return `
                <div class="cv-item">
                    <div class="cv-item-header">
                        <div>
                            <span class="cv-item-title">${item.title}</span> 
                            ${item.subtitle ? `— <span class="cv-item-subtitle">${item.subtitle}</span>` : ''}
                        </div>
                        <span class="cv-item-meta">${item.meta || ''}</span>
                    </div>
                    ${item.desc ? `<div class="cv-item-desc">${item.desc}</div>` : ''}
                </div>
            `;
        } else if (region === 'canada') {
            return `
                <div class="cv-item">
                    <div class="cv-item-header">
                        <div>
                            <span class="cv-item-title">${item.title}</span>
                            ${item.subtitle ? `<div class="cv-item-subtitle">${item.subtitle}</div>` : ''}
                        </div>
                        <span class="cv-item-meta">${item.meta || ''}</span>
                    </div>
                    ${item.desc ? `<div class="cv-item-desc">${item.desc}</div>` : ''}
                </div>
            `;
        } else if (region === 'europe') {
            return `
                <div class="cv-item">
                    <div class="cv-item-header">
                        <span class="cv-item-title">${item.title}</span>
                        <span class="cv-item-meta">${item.meta || ''}</span>
                    </div>
                    ${item.subtitle ? `<div class="cv-item-subtitle">${item.subtitle}</div>` : ''}
                    ${item.desc ? `<div class="cv-item-desc">${item.desc}</div>` : ''}
                </div>
            `;
        } else if (region === 'asia') {
            return `
                <div class="cv-item-grid">
                    <div class="cv-item-grid-meta">
                        <span>${item.meta || ''}</span>
                    </div>
                    <div class="cv-item-grid-content">
                        <span class="cv-item-title">${item.title}</span>
                        ${item.subtitle ? `<div class="cv-item-subtitle">${item.subtitle}</div>` : ''}
                        ${item.desc ? `<div class="cv-item-desc">${item.desc}</div>` : ''}
                    </div>
                </div>
            `;
        }
        return '';
    };

    const isPublicationItem = (item) => {
        if (!item.subtitle) return false;
        const sub = item.subtitle.toLowerCase();
        return sub.includes('publish') || sub.includes('journal') || sub.includes('press') || sub.includes('proceeding') || sub.includes('conference') || sub.includes('symposium');
    };

    if (isPhD) {
        if (key === 'research') {
            const research = projects.filter(p => !isPublicationItem(p));
            if (research.length === 0) return '';
            return `
                <div class="cv-section section-research">
                    <div class="cv-section-title">${state.ui.sectionNames.research || 'Research Projects'}</div>
                    ${research.map(formatItem).join('')}
                </div>
            `;
        }
        if (key === 'publications') {
            const publications = projects.filter(isPublicationItem);
            if (publications.length === 0) return '';
            return `
                <div class="cv-section section-publications">
                    <div class="cv-section-title">${state.ui.sectionNames.publications || 'Publications & Research'}</div>
                    ${publications.map(formatItem).join('')}
                </div>
            `;
        }
    } else {
        if (key === 'projects') {
            const title = state.ui.sectionNames.projects || (isStudy ? 'Coursework & Projects' : (region === 'asia' ? 'Projects & Achievements' : (region === 'canada' ? 'Featured Projects' : 'Projects & Portfolio')));
            return `
                <div class="cv-section section-projects">
                    <div class="cv-section-title">${title}</div>
                    ${projects.map(formatItem).join('')}
                </div>
            `;
        }
    }

    return '';
}

// RENDER TEMPLATE PRESETS GALLERY (20+ layout options)
function renderTemplateGallery() {
    const grid = document.getElementById('template-grid');
    if (!grid) return;
    grid.innerHTML = '';
    
    TEMPLATE_PRESETS.forEach(preset => {
        const card = document.createElement('div');
        card.className = `template-card ${state.ui.style === preset.style ? 'active' : ''}`;
        card.setAttribute('title', preset.description);
        
        let previewHtml = '';
        if (preset.id.includes('europe') || preset.id.includes('royal')) {
            // side sidebar layout
            previewHtml = `
                <div class="mini-cv side-sidebar">
                    <div class="mini-sidebar" style="background-color: ${preset.accentColor}; opacity: 0.85;"></div>
                    <div class="mini-main">
                        <div class="mini-line header" style="background-color: ${preset.accentColor}; width: 60%;"></div>
                        <div class="mini-line" style="width: 80%;"></div>
                        <div class="mini-line" style="width: 90%;"></div>
                        <div class="mini-line" style="width: 70%;"></div>
                    </div>
                </div>
            `;
        } else if (preset.id.includes('asia') || preset.id.includes('metro') || preset.id.includes('formal')) {
            // grid table layout
            previewHtml = `
                <div class="mini-cv grid-table">
                    <div class="mini-line header" style="background-color: ${preset.accentColor}; margin-bottom: 1px;"></div>
                    <div class="mini-grid-row">
                        <div class="mini-grid-cell col1" style="background-color: ${preset.accentColor}; opacity: 0.3;"></div>
                        <div class="mini-grid-cell"></div>
                    </div>
                    <div class="mini-grid-row">
                        <div class="mini-grid-cell col1" style="background-color: ${preset.accentColor}; opacity: 0.3;"></div>
                        <div class="mini-grid-cell"></div>
                    </div>
                    <div class="mini-grid-row">
                        <div class="mini-grid-cell col1" style="background-color: ${preset.accentColor}; opacity: 0.3;"></div>
                        <div class="mini-grid-cell"></div>
                    </div>
                </div>
            `;
        } else if (preset.id.includes('dot') || preset.id.includes('line') || preset.id.includes('creative')) {
            // timeline layout
            previewHtml = `
                <div class="mini-cv timeline-layout">
                    <div class="mini-line header" style="background-color: ${preset.accentColor};"></div>
                    <div class="mini-timeline-row">
                        <div class="mini-dot" style="background-color: ${preset.accentColor};"></div>
                        <div class="mini-line content"></div>
                    </div>
                    <div class="mini-timeline-row">
                        <div class="mini-dot" style="background-color: ${preset.accentColor};"></div>
                        <div class="mini-line content"></div>
                    </div>
                    <div class="mini-timeline-row">
                        <div class="mini-dot" style="background-color: ${preset.accentColor};"></div>
                        <div class="mini-line content"></div>
                    </div>
                </div>
            `;
        } else {
            // standard layout
            let headerBgStyle = preset.headerBg;
            const isDarkBg = preset.id.includes('tech') || preset.id.includes('portfolio') || preset.id.includes('luxury');
            const pageBgColor = isDarkBg ? '#1e1b4b' : '#f8fafc';
            const headerLineColor = isDarkBg ? '#ffffff' : preset.accentColor;
            
            previewHtml = `
                <div class="mini-cv" style="background-color: ${pageBgColor}; border-color: ${isDarkBg ? '#2d2d5f' : '#e2e8f0'};">
                    <div class="mini-line header" style="background-color: ${headerLineColor}; width: 85%;"></div>
                    <div class="mini-line" style="width: 90%; background-color: ${isDarkBg ? '#4b5563' : '#cbd5e1'}"></div>
                    <div class="mini-line" style="width: 75%; background-color: ${isDarkBg ? '#4b5563' : '#cbd5e1'}"></div>
                    <div class="mini-line" style="width: 80%; background-color: ${isDarkBg ? '#4b5563' : '#cbd5e1'}"></div>
                </div>
            `;
        }

        card.innerHTML = `
            ${previewHtml}
            <span class="template-card-name">${preset.name}</span>
        `;
        
        card.addEventListener('click', () => {
            state.ui.style = preset.style;
            state.ui.accentColor = preset.accentColor;
            
            // Sync theme tone color picker input
            const tonePicker = document.getElementById('theme-color');
            if (tonePicker) {
                tonePicker.value = preset.accentColor;
            }
            document.documentElement.style.setProperty('--cv-accent', preset.accentColor);
            
            renderTemplateGallery();
            renderCV();
        });
        
        grid.appendChild(card);
    });
}

// ACADEMIC FILTERING LOGIC
function applyAcademicCategoryFiltering() {
    const isStudy = state.ui.purpose === 'study';
    const studyCategory = state.ui.studyCategory;
    
    const toggleResearch = document.getElementById('toggle-research');
    const togglePublications = document.getElementById('toggle-publications');
    const projTitle = document.getElementById('proj-title');
    
    if (isStudy) {
        if (studyCategory === 'bachelor' || studyCategory === 'masters') {
            // Uncheck and disable research/publications
            state.ui.sections.research = false;
            state.ui.sections.publications = false;
            
            if (toggleResearch) {
                toggleResearch.checked = false;
                toggleResearch.disabled = true;
                toggleResearch.closest('.toggle-control').style.opacity = '0.5';
            }
            if (togglePublications) {
                togglePublications.checked = false;
                togglePublications.disabled = true;
                togglePublications.closest('.toggle-control').style.opacity = '0.5';
            }
            
            // Rename labels in state
            state.ui.sectionNames.projects = 'Coursework & Projects';
            if (projTitle) projTitle.innerText = 'Coursework & Projects';
        } else {
            // PHD / Other: Enable all sections
            if (toggleResearch) {
                toggleResearch.disabled = false;
                toggleResearch.closest('.toggle-control').style.opacity = '1';
            }
            if (togglePublications) {
                togglePublications.disabled = false;
                togglePublications.closest('.toggle-control').style.opacity = '1';
            }
            
            // Rename labels in state
            state.ui.sectionNames.projects = 'Research & Publications';
            if (projTitle) projTitle.innerText = 'Research & Publications';
        }
    } else {
        // Job purpose: enable all sections, restore standard names
        if (toggleResearch) {
            toggleResearch.disabled = false;
            toggleResearch.closest('.toggle-control').style.opacity = '1';
        }
        if (togglePublications) {
            togglePublications.disabled = false;
            togglePublications.closest('.toggle-control').style.opacity = '1';
        }
        state.ui.sectionNames.projects = 'Projects';
        if (projTitle) projTitle.innerText = 'Projects & Portfolio';
    }
}

// Render the Active Sections Manager inside `#section-manager-list`
function renderSectionManager() {
    const container = document.getElementById('section-manager-list');
    if (!container) return;
    container.innerHTML = '';

    const list = state.ui.sectionOrder;
    list.forEach((key, index) => {
        const isFirst = index === 0;
        const isLast = index === list.length - 1;
        const isChecked = state.ui.sections[key] !== false;
        const isCustom = key.startsWith('custom_');
        const isRenaming = state.ui.renamingSectionKey === key;
        const displayName = state.ui.sectionNames[key] || key;

        const card = document.createElement('div');
        card.className = 'section-manager-item';

        card.innerHTML = `
            <div class="section-manager-item-left">
                <div class="section-reorder-buttons">
                    <button type="button" class="btn-reorder" onclick="moveSection('${key}', -1)" ${isFirst ? 'disabled' : ''} title="Move Up">
                        <i data-lucide="chevron-up"></i>
                    </button>
                    <button type="button" class="btn-reorder" onclick="moveSection('${key}', 1)" ${isLast ? 'disabled' : ''} title="Move Down">
                        <i data-lucide="chevron-down"></i>
                    </button>
                </div>
                <label class="toggle-control">
                    <input type="checkbox" id="toggle-${key}" ${isChecked ? 'checked' : ''} onchange="toggleSectionVisibility('${key}')">
                    <span class="toggle-slider"></span>
                </label>
                ${isRenaming ? `
                    <div class="section-rename-wrapper">
                        <input type="text" class="section-rename-input" id="input-rename-${key}" value="${displayName}" onkeydown="if(event.key==='Enter')confirmRenameSection('${key}', this.value); if(event.key==='Escape')cancelRenameSection('${key}')">
                    </div>
                ` : `
                    <span class="section-manager-name">${displayName}</span>
                `}
            </div>
            <div class="section-manager-item-actions">
                ${isRenaming ? `
                    <button type="button" class="btn-manager-action confirm" onclick="confirmRenameSection('${key}', document.getElementById('input-rename-${key}').value)" title="Confirm"><i data-lucide="check"></i></button>
                    <button type="button" class="btn-manager-action cancel" onclick="cancelRenameSection('${key}')" title="Cancel"><i data-lucide="x"></i></button>
                ` : `
                    <button type="button" class="btn-manager-action rename" onclick="startRenameSection('${key}')" title="Rename"><i data-lucide="pencil"></i></button>
                    ${isCustom ? `
                        <button type="button" class="btn-manager-action delete" onclick="deleteCustomSection('${key}')" title="Delete"><i data-lucide="trash-2"></i></button>
                    ` : ''}
                `}
            </div>
        `;

        container.appendChild(card);
    });

    lucide.createIcons();
}

// Render the text editors for active custom sections in `#custom-sections-editor-list`
function renderCustomSectionsEditor() {
    const container = document.getElementById('custom-sections-editor-list');
    if (!container) return;
    container.innerHTML = '';

    const activeTab = state.ui.activeTab;
    if (!activeTab || !activeTab.startsWith('custom_')) return;

    state.data.customSections = state.data.customSections || {};
    const displayName = state.ui.sectionNames[activeTab] || activeTab;
    const textValue = state.data.customSections[activeTab] || '';

    const card = document.createElement('div');
    card.className = 'custom-section-card';

    card.innerHTML = `
        <div class="custom-section-card-header">
            <span class="custom-section-card-title">${displayName}</span>
        </div>
        <div class="form-group">
            <label>Section Content (One bullet point or paragraph per line)</label>
            <textarea rows="4" oninput="updateCustomSectionText('${activeTab}', this.value)" placeholder="Enter content for this section...">${textValue}</textarea>
        </div>
    `;

    container.appendChild(card);
}

// Section Action Handlers
window.moveSection = (key, direction) => {
    const list = state.ui.sectionOrder;
    const index = list.indexOf(key);
    if (index === -1) return;

    const targetIndex = index + direction;
    if (targetIndex >= 0 && targetIndex < list.length) {
        const temp = list[index];
        list[index] = list[targetIndex];
        list[targetIndex] = temp;
        
        renderSectionManager();
        renderEditorTabs();
        renderCV();
    }
};

window.toggleSectionVisibility = (key) => {
    state.ui.sections[key] = !state.ui.sections[key];
    renderEditorTabs();
    if (state.ui.activeTab === key && !state.ui.sections[key]) {
        window.switchEditorTab('personal');
    }
    renderCV();
};

window.startRenameSection = (key) => {
    state.ui.renamingSectionKey = key;
    renderSectionManager();
    // Auto-focus input
    setTimeout(() => {
        const input = document.getElementById(`input-rename-${key}`);
        if (input) {
            input.focus();
            input.select();
        }
    }, 50);
};

window.confirmRenameSection = (key, newName) => {
    if (newName && newName.trim()) {
        state.ui.sectionNames[key] = newName.trim();
        
        // Sync title elements inside tab content panels
        if (key === 'experience') {
            const title = document.getElementById('exp-title');
            if (title) title.innerText = newName.trim();
        } else if (key === 'projects') {
            const title = document.getElementById('proj-title');
            if (title) title.innerText = newName.trim();
        }
    }
    state.ui.renamingSectionKey = null;
    renderSectionManager();
    renderEditorTabs();
    if (key.startsWith('custom_') && state.ui.activeTab === key) {
        renderCustomSectionsEditor();
    }
    renderCV();
};

window.cancelRenameSection = (key) => {
    state.ui.renamingSectionKey = null;
    renderSectionManager();
};

window.deleteCustomSection = (key) => {
    if (confirm("Are you sure you want to delete this custom section? All its data will be lost.")) {
        // Remove from sectionOrder
        state.ui.sectionOrder = state.ui.sectionOrder.filter(k => k !== key);
        // Remove from sectionNames
        delete state.ui.sectionNames[key];
        // Remove from sections active status
        delete state.ui.sections[key];
        // Remove from data customSections
        if (state.data.customSections) {
            delete state.data.customSections[key];
        }
        
        if (state.ui.activeTab === key) {
            state.ui.activeTab = 'personal';
        }
        
        renderSectionManager();
        renderEditorTabs();
        window.switchEditorTab(state.ui.activeTab);
        renderCV();
    }
};

window.updateCustomSectionText = (key, value) => {
    state.data.customSections = state.data.customSections || {};
    state.data.customSections[key] = value;
    renderCV();
};

// Initialise the click handler for Add Custom Section button
function initAddCustomSectionHandler() {
    const btn = document.getElementById('btn-add-custom-section');
    if (!btn) return;
    
    // Remove existing listener (by replacing node, or just attach once)
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    
    newBtn.addEventListener('click', () => {
        window.promptAddCustomSection();
    });
}

// Global Custom Section prompt and creation logic
window.promptAddCustomSection = () => {
    const name = prompt("Enter a name for the new custom section (e.g. Hobbies, Publications, Referees):");
    if (name && name.trim()) {
        const sanitizedName = name.trim();
        const key = 'custom_' + sanitizedName.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_' + Date.now();
        
        state.ui.sections[key] = true;
        state.ui.sectionNames[key] = sanitizedName;
        state.ui.sectionOrder.push(key);
        
        state.data.customSections = state.data.customSections || {};
        state.data.customSections[key] = 'Enter your custom content here...';
        
        renderSectionManager();
        window.switchEditorTab(key);
        renderCV();
        
        // Focus and select the newly added textarea
        setTimeout(() => {
            const editorList = document.getElementById('custom-sections-editor-list');
            if (editorList) {
                const textareas = editorList.querySelectorAll('textarea');
                if (textareas.length > 0) {
                    const lastTextarea = textareas[textareas.length - 1];
                    lastTextarea.focus();
                    lastTextarea.select();
                }
            }
        }, 100);
        
        return key;
    }
    return null;
};

// Dynamic Editor Tabs Rendering
function renderEditorTabs() {
    const nav = document.querySelector('.editor-tabs');
    if (!nav) return;
    nav.innerHTML = '';

    // Ensure state.ui.activeTab is set
    if (!state.ui.activeTab) {
        state.ui.activeTab = 'personal';
    }

    // Ensure activeTab is valid (e.g. if its section was toggled off, reset to 'personal')
    const isValidTab = state.ui.activeTab === 'personal' || (
        state.ui.sectionOrder.includes(state.ui.activeTab) &&
        state.ui.sections[state.ui.activeTab] !== false &&
        state.ui.activeTab !== 'research' &&
        state.ui.activeTab !== 'publications'
    );
    if (!isValidTab) {
        state.ui.activeTab = 'personal';
    }

    // 1. Personal Info Tab (Always visible, key = 'personal')
    const personalBtn = document.createElement('button');
    personalBtn.className = `tab-btn ${state.ui.activeTab === 'personal' ? 'active' : ''}`;
    personalBtn.dataset.tab = 'personal';
    personalBtn.innerHTML = `<i data-lucide="user"></i> <span>Personal Info</span>`;
    personalBtn.addEventListener('click', () => window.switchEditorTab('personal'));
    nav.appendChild(personalBtn);

    // 2. Render tabs for each active section in sectionOrder (excluding research and publications)
    state.ui.sectionOrder.forEach(key => {
        if (key === 'research' || key === 'publications') return;
        if (state.ui.sections[key] === false) return;

        const displayName = state.ui.sectionNames[key] || key;
        let iconName = 'file-text';
        if (key === 'summary') iconName = 'align-left';
        else if (key === 'experience') iconName = 'briefcase';
        else if (key === 'education') iconName = 'graduation-cap';
        else if (key === 'skills') iconName = 'award';
        else if (key === 'languages') iconName = 'languages';
        else if (key === 'projects') iconName = 'folder-git';
        else if (key === 'certifications') iconName = 'scroll';
        else if (key.startsWith('custom_')) iconName = 'bookmark';

        const tabBtn = document.createElement('button');
        tabBtn.className = `tab-btn ${state.ui.activeTab === key ? 'active' : ''}`;
        tabBtn.dataset.tab = key;
        tabBtn.innerHTML = `<i data-lucide="${iconName}"></i> <span>${displayName}</span>`;
        tabBtn.addEventListener('click', () => window.switchEditorTab(key));
        nav.appendChild(tabBtn);
    });

    // 3. Add Section Button
    const addSectionBtn = document.createElement('button');
    addSectionBtn.className = 'tab-btn add-section-tab-btn';
    addSectionBtn.style.color = 'var(--accent-color)';
    addSectionBtn.innerHTML = `<i data-lucide="plus-circle"></i> <span>Add Section</span>`;
    addSectionBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.promptAddCustomSection();
    });
    nav.appendChild(addSectionBtn);

    lucide.createIcons();
    
    // Set the actual tab page contents to match the current active tab
    window.switchEditorTab(state.ui.activeTab, true);
}

// Switches tab content visibility
window.switchEditorTab = (key, skipRedraw = false) => {
    state.ui.activeTab = key;

    if (!skipRedraw) {
        renderEditorTabs();
    }

    // Hide all main content tab containers
    const tabContainers = ['personal', 'experience', 'education', 'skills', 'projects', 'custom'];
    tabContainers.forEach(id => {
        const el = document.getElementById(`tab-${id}`);
        if (el) el.classList.remove('active');
    });

    // Sub-container element helper variables
    const personalDetails = document.getElementById('personal-details-container');
    const summaryInputs = document.getElementById('summary-inputs-container');
    const skillsInputs = document.getElementById('skills-inputs-container');
    const languagesInput = document.getElementById('languages-input-container');
    const skillsLangDivider = document.getElementById('skills-lang-divider');
    const projectsInput = document.getElementById('projects-input-container');
    const certificationsInput = document.getElementById('certifications-input-container');
    const projectsCertDivider = document.getElementById('projects-cert-divider');

    // Show correct parent container and switch visibility of sub-containers
    if (key === 'personal') {
        document.getElementById('tab-personal')?.classList.add('active');
        personalDetails?.classList.remove('hidden');
        summaryInputs?.classList.add('hidden');
    }
    else if (key === 'summary') {
        document.getElementById('tab-personal')?.classList.add('active');
        personalDetails?.classList.add('hidden');
        summaryInputs?.classList.remove('hidden');
    }
    else if (key === 'experience') {
        document.getElementById('tab-experience')?.classList.add('active');
    }
    else if (key === 'education') {
        document.getElementById('tab-education')?.classList.add('active');
    }
    else if (key === 'skills') {
        document.getElementById('tab-skills')?.classList.add('active');
        skillsInputs?.classList.remove('hidden');
        languagesInput?.classList.add('hidden');
        skillsLangDivider?.classList.add('hidden');
    }
    else if (key === 'languages') {
        document.getElementById('tab-skills')?.classList.add('active');
        skillsInputs?.classList.add('hidden');
        languagesInput?.classList.remove('hidden');
        skillsLangDivider?.classList.add('hidden');
    }
    else if (key === 'projects') {
        document.getElementById('tab-projects')?.classList.add('active');
        projectsInput?.classList.remove('hidden');
        certificationsInput?.classList.add('hidden');
        projectsCertDivider?.classList.add('hidden');
    }
    else if (key === 'certifications') {
        document.getElementById('tab-projects')?.classList.add('active');
        projectsInput?.classList.add('hidden');
        certificationsInput?.classList.remove('hidden');
        projectsCertDivider?.classList.add('hidden');
    }
    else if (key.startsWith('custom_')) {
        document.getElementById('tab-custom')?.classList.add('active');
        renderCustomSectionsEditor();
    }
};

