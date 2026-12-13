import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { PrismaService } from './prisma.service';

export const INITIAL_PROJECTS = [
  {
    id: 'dento-care',
    num: '01',
    name: 'dento-care',
    title: 'Dento Care Dental Clinic',
    category: 'HEALTHCARE & DENTAL CLINIC',
    liveUrl: 'https://www.dentocareofficial.com',
    displayUrl: 'https://www.dentocareofficial.com',
    githubUrl: 'https://github.com/nessentialscode/dento-care.git',
    mobileImg: '/assets/projects/dentocare_mobile.jpg',
    desktopImg: '/assets/projects/dentocare_desktop.png',
    desktopFullImg: '/assets/projects/fullpage/dentocare_desktop_full.png',
    tags: JSON.stringify(['HEALTHCARE', 'DENTAL CLINIC', 'UI/UX DESIGN', 'NEXT.JS', 'TAILWIND', 'RESPONSIVE']),
    colorBox: '#1d63c6',
    description: 'Comprehensive dental clinic web platform featuring instant appointment scheduling, interactive service catalog, emergency care information, and treatment showcase.',
    problem: 'Traditional dental clinic patients often struggle with opaque pricing, cumbersome phone-only scheduling, and lack of visual clarity regarding dental procedures.',
    solution: 'Engineered a modern web portal featuring instantaneous digital appointment booking, categorized treatment cards, transparent service information, and direct WhatsApp triage.',
    architecture: JSON.stringify([
      'Next.js framework for fast server-side rendering and search engine indexation.',
      'Mobile-first responsive layout tailored for fast smartphone scheduling.',
      'Accessible keyboard-navigable forms and WCAG AA contrast compliance.',
      'Optimized lightweight asset delivery with Vercel Edge caching.'
    ])
  },
  {
    id: 'smile-dentos',
    num: '02',
    name: 'Smile-Dentos',
    title: 'Smile Dentos Family Dental Care',
    category: 'FAMILY DENTAL CLINIC',
    liveUrl: 'https://www.smiledentos.com',
    displayUrl: 'https://www.smiledentos.com',
    githubUrl: 'https://github.com/nessentialscode/Smile_Dentos.git',
    mobileImg: '/assets/projects/smiledentos_mobile.jpg',
    desktopImg: '/assets/projects/smiledentos_desktop.png',
    desktopFullImg: '/assets/projects/fullpage/smiledentos_desktop_full.png',
    tags: JSON.stringify(['DENTAL CARE', 'RESPONSIVE WEB', 'APPOINTMENTS', 'LOCAL BUSINESS', 'MODERN CSS']),
    colorBox: '#0097a7',
    description: 'Modern family dental care portal with online booking, doctor profiles, multi-branch clinic information, and direct WhatsApp consultation integration.',
    problem: 'Multi-branch dental practices require effortless location switching, branch-specific working hours, and doctor credentials to foster patient trust.',
    solution: 'Designed an approachable, clean brand interface highlighting specialized orthodontic and paediatric dental care with localized contact channels.',
    architecture: JSON.stringify([
      'Pure vanilla web performance with high Lighthouse scores and zero framework overhead.',
      'Interactive branch selector with Google Maps directions integration.',
      'WhatsApp direct deep-linking for zero-friction consultation requests.',
      'Full semantic schema markup for local dental clinic SEO visibility.'
    ])
  },
  {
    id: 'al-shahama',
    num: '03',
    name: 'al-shahama-eye-hospital',
    title: 'Al Shahama Eye Hospital',
    category: 'OPHTHALMOLOGY & MEDICAL',
    liveUrl: 'https://al-shahama-eye-hospital.vercel.app/',
    displayUrl: 'https://al-shahama-eye-hospital.vercel.app/',
    githubUrl: 'https://github.com/nessentialscode/al-shahama-eye-hospital.git',
    mobileImg: '/assets/projects/alshahama_mobile.jpg',
    desktopImg: '/assets/projects/alshahama_desktop.jpg',
    desktopFullImg: '/assets/projects/fullpage/alshahama_desktop_full.png',
    tags: JSON.stringify(['MEDICAL', 'EYE HOSPITAL', 'CLINICAL SERVICES', 'VERCEL', 'HIGH ACCESSIBILITY']),
    colorBox: '#d32f2f',
    description: 'Advanced ophthalmology and eye care hospital website with department directories, specialist ophthalmologist profiles, diagnostic equipment guides, and clinical inquiry channels.',
    problem: 'Specialized eye hospitals require high-contrast readability, accessible typography for visually impaired visitors, and comprehensive clinical technology explanations.',
    solution: 'Crafted an accessible, medically rigorous digital presence detailing cataract, retina, glaucoma, and paediatric ophthalmic care with seamless appointment dispatch.',
    architecture: JSON.stringify([
      'High-contrast clinical palette tailored for optimal visual legibility.',
      'Comprehensive doctor directories with qualifications and surgical specialties.',
      'Continuous deployment via Vercel Edge with zero downtime updates.',
      'Structured accessibility audit passed for screen readers and magnification.'
    ])
  },
  {
    id: 'naturals-salon',
    num: '04',
    name: 'naturals-salon',
    title: 'Naturals Salon & Spa',
    category: 'BEAUTY & WELLNESS PLATFORM',
    liveUrl: 'https://naturals-salon-theta.vercel.app/',
    displayUrl: 'https://naturals-salon-theta.vercel.app/',
    githubUrl: 'https://github.com/nessentialscode/naturals-salon.git',
    mobileImg: '/assets/projects/naturals_mobile.jpg',
    desktopImg: '/assets/projects/naturals_desktop.png',
    desktopFullImg: '/assets/projects/fullpage/naturals_desktop_full.png',
    tags: JSON.stringify(['BEAUTY & SALON', 'SKINCARE', 'EDITORIAL DESIGN', 'CONSULTATION', 'HIGH FASHION']),
    colorBox: '#6a1b9a',
    description: 'Editorial luxury beauty and aesthetic skincare clinic platform with personalized treatment plans, consultation booking, bridal packages, and modern typography.',
    problem: 'Aesthetic salons and premium spas struggle to stand out among generic booking templates and lack editorial, magazine-grade visual storytelling.',
    solution: 'Engineered a high-fashion, typography-driven website layout showcasing aesthetic bridal transformations, treatment menus, and seasonal beauty packages.',
    architecture: JSON.stringify([
      'Editorial magazine layout with fluid type scales and luxury whitespace rhythm.',
      'Interactive visual treatment catalog with price breakdowns and duration guides.',
      'Smooth scroll interactions and responsive image loading pipeline.',
      'Direct WhatsApp and Instagram consultation booking triggers.'
    ])
  }
];

export const INITIAL_ARTICLES = [
  {
    id: 'qaradawi-literary-study',
    index: '01',
    date: '2024',
    category: 'RESEARCH PAPER',
    categoryKey: 'research-paper',
    readTime: 'ARABIC • 48 PAGES',
    language: 'Arabic',
    pageCount: 48,
    pdf: '/assets/writings/yusuf-al-qaradawi-literary-study.pdf',
    title: 'تمثيل أدبي لأعمال يوسف القرضاوي مع التركيز الخاص على قصيدته "الملحمة النونية" ومسرحيته "عالم وطاغية"',
    titleHtml: 'تمثيل أدبي لأعمال يوسف القرضاوي مع التركيز الخاص على قصيدته "الملحمة النونية" ومسرحيته "عالم وطاغية"',
    titleEn: "Literary Representation of the Works of Yusuf al-Qaradawi: A Special Focus on His Poem 'Al-Malhama Al-Nuniyya' and His Play 'Alim wa Taghiya'",
    excerpt: 'دراسة تحليلية ونقدية تتناول التمثيل الأدبي للشيخ الدكتور يوسف القرضاوي في قصائده ومسرحياته، مع التركيز على البلاغة والأسلوب الفني في قصيدته "الملحمة النونية" ومسرحيته "عالم وطاغية".',
    content: `<div lang="ar" dir="rtl" class="article-arabic-col">
      <div class="reader-meta-box">
        <p><strong>الباحث:</strong> محمد جاسم بن محمد &bull; <strong>تحت إشراف:</strong> فضيلة الأستاذ مصطفى الهدوي</p>
        <p><strong>المؤسسة:</strong> قسم اللغة العربية وآدابها، كلية دار العلوم للدعوة الإسلامية، توتا، كيرالا (جامعة دار الهدى الإسلامية) &bull; 2024</p>
      </div>
      <div class="reader-pdf-action-card" lang="en" dir="ltr">
        <div class="reader-pdf-action-text">
          <strong>ORIGINAL ACADEMIC DISSERTATION</strong><br>
          <span>Complete 48-page Arabic research thesis in PDF format.</span>
        </div>
        <a href="/assets/writings/yusuf-al-qaradawi-literary-study.pdf" target="_blank" rel="noopener noreferrer" class="reader-pdf-btn">
          <span>OPEN PDF DOCUMENT</span>
          <span>&nearr;</span>
        </a>
      </div>
      <h3>ملخص البحث</h3>
      <p>يهدف هذا البحث إلى دراسة التمثيل الأدبي للدكتور يوسف القرضاوي في قصائده ومسرحياته، كنموذج رائد يجمع بين الأصالة الإسلامية والوظيفة الدعوية، وبين الفكر الديني والإبداع الأدبي الرصين. ويتناول البحث بالتحليل المنهجي عن البلاغة والأسلوب الفني في أعماله الشعرية والمسرحية، مع التركيز على قصيدته "الملحمة النونية" ومسرحيته "عالم وطاغية"، للكشف عن البنية الخطابية والرمزية في الأدب الإسلامي المعاصر.</p>
      <blockquote>"إن الأدب الإسلامي الهادف ليس مجرد تنميق لفظي أو محاكاة شكلية، بل هو تعبير وجداني صادق ينبثق من العقيدة ويحمل هموم الأمة الإنسانية وقضايا التحرر والعدالة."</blockquote>
      <h3>إشكالية البحث ومنهجيته</h3>
      <p>تنطلق الدراسة من التساؤل الجوهري: كيف استطاع الشيخ القرضاوي توظيف الأشكال الأدبية من شعر عمودي ومسرح حواري لخدمة الرؤية الفكرية والدعوية دون الإخلال بالمقاييس الجمالية والفنية؟ وقد اعتمد الباحث على المنهج التحليلي الوصفي والمنهج التاريخي في معالجة النصوص الأدبية، منطلقاً من رؤية نقدية توازن بين جماليات النص وأبعاده الدلالية.</p>
      <h3>محاور الأطروحة وأبوابها الرئيسية</h3>
      <ul>
        <li><strong>الباب الأول: سيرة الشيخ يوسف القرضاوي:</strong> نشأته العلمية في الأزهر الشريف، مسيرته التعليمية والدعوية، وأثره في الفكر الإسلامي المعاصر.</li>
        <li><strong>الباب الثاني: مجالات إسهاماته الفكرية:</strong> الفقه والفتوى، الاقتصاد الإسلامي ومناهضة الربا، والأبعاد الاجتماعية في مؤلفاته.</li>
        <li><strong>الباب الثالث: المنهج الأدبي والشعري:</strong>
          <ul>
            <li>تحليل قصيدة <em>"الملحمة النونية"</em>: أغراضها الشعرية، البناء الموسيقي والوزني، والصور البلاغية والرمزية.</li>
            <li>تحليل مسرحية <em>"عالم وطاغية"</em>: الصراع الدرامي بين الحق والسلطة الجائرة، البلاغة الحوارية، وتجسيد موقف العالم الرباني سعيد بن جبير أمام الحجاج بن يوسف الثقفي.</li>
          </ul>
        </li>
      </ul>
      <h3>خاتمة ونتائج الدراسة</h3>
      <p>خلص البحث إلى أن التجربة الأدبية عند القرضاوي تمثل امتداداً طبيعياً لرسالته الفكرية؛ حيث وظف القافية النونية والأوزان الشعرية الحماسية لاستنهاض الوعي الجمعي، بينما وظف الدراما المسرحية كمنبر أخلاقي يرسخ مبادئ التضحية والحرية والكرامة الإنسانية في وجه الطغيان.</p>
    </div>`
  },
  {
    id: 'islamic-stock-market-analysis',
    index: '02',
    date: '15 OCT 2026',
    category: 'RESEARCH PAPER',
    categoryKey: 'research-paper',
    readTime: 'ENGLISH • 8 PAGES',
    language: 'English',
    pageCount: 8,
    pdf: '/assets/writings/islamic-stock-market-analysis.pdf',
    title: "Analysing Stock Market in Islamic Shari'a",
    titleHtml: "Analysing Stock Market in Islamic Shari'a",
    excerpt: "An analytical inquiry into stock market investments under Islamic jurisprudence (Mu'amalat), examining IPO mechanisms, digital trading, demand-and-supply dynamics, and the core Shari'a prohibitions of Riba (interest) and Gharar (excessive risk).",
    content: `<div class="reader-meta-box">
      <p><strong>Author:</strong> Muhammed Jasim TM &bull; <strong>Institution:</strong> Darul Uloom Islamic Da'wa College / Darul Huda Islamic University</p>
      <p><strong>Subject:</strong> Islamic Commercial Jurisprudence (Fiqh al-Mu'amalat) &bull; Contemporary Financial Markets</p>
    </div>
    <div class="reader-pdf-action-card">
      <div class="reader-pdf-action-text">
        <strong>COMPLETE RESEARCH PAPER</strong><br>
        <span>Original 8-page analytical study in PDF format.</span>
      </div>
      <a href="/assets/writings/islamic-stock-market-analysis.pdf" target="_blank" rel="noopener noreferrer" class="reader-pdf-btn">
        <span>OPEN PDF DOCUMENT</span>
        <span>&nearr;</span>
      </a>
    </div>
    <h3>Introduction & Contemporary Market Realities</h3>
    <p>Stock market investment has become a defining economic mechanism of contemporary society. Modern investors utilize capital markets to maximize returns and diversify portfolios. However, within Islamic commercial jurisprudence (Mu'amalat), every financial transaction must be evaluated through legal doctrines to establish its legitimacy.</p>
    <p>Islamic commercial law operates under a cardinal foundational maxim: <em>"Anything other than what is explicitly forbidden is permissible; an evidentiary basis is required for any transaction to be declared prohibited (Haram)."</em></p>
    <blockquote>"In Islamic finance, capital is not an autonomous reproductive agent; wealth must be generated through legitimate risk-sharing, physical asset backing, and equitable economic enterprise."</blockquote>
    <h3>The Dual Pillars of Shari'a Prohibition</h3>
    <p>When examining modern equities and secondary markets, scholars identify two major exclusionary barriers:</p>
    <ul>
      <li><strong>1. Riba (Usury / Interest):</strong> Strictly prohibited across all primary Qur'anic sources. Financial instruments that assure fixed interest returns regardless of operational performance violate Islamic economic justice by divorcing reward from commercial liability (<em>al-ghunm bi-l-ghurm</em>).</li>
      <li><strong>2. Gharar (Excessive Ambiguity / Speculation):</strong> Pertains to contracts marked by severe asymmetry, deceit, unquantifiable uncertainty, or nonexistent underlying assets. Purely speculative instruments designed to extract wealth without productive contribution fall under this stricture.</li>
    </ul>
    <h3>Primary Market (IPO) vs. Secondary Market Dynamics</h3>
    <p>Initial Public Offerings (IPOs) allow registered corporations to mobilize public equity into enterprise capital. When an enterprise represents tangible assets, operational services, and ethical business activities, equity participation constitutes valid co-ownership (<em>Musharakah</em>).</p>
    <p>However, secondary market trading introduces complexities. Modern electronic trading models are often driven by algorithmic demand manipulation and artificial volatility rather than fundamental corporate valuations. Trading structures that force automated squaring or margin liquidations contravene the Shari'a requirement of mutual bilateral consent (<em>Taradi</em>) at the exact moment of contract execution.</p>
    <h3>Analysis of Questionable Trading Practices</h3>
    <ul>
      <li><strong>Day Trading & Auto-Squaring:</strong> Day trading algorithms frequently force position closures before settlement has occurred, conflicting with possession (<em>Qabd</em>) doctrines.</li>
      <li><strong>Futures & Derivatives:</strong> Contracts where both counter-values are deferred and no physical delivery is intended represent speculative risk transfers rather than genuine commercial exchanges.</li>
      <li><strong>Short Selling:</strong> Selling equities without authentic ownership contradicts the direct prophetic prohibition: <em>"Do not sell what you do not possess."</em></li>
    </ul>
    <h3>Conclusion & Practical Guidelines</h3>
    <p>Equity investment remains allowable under Shari'a when governed by rigorous ethical screening: verifying that the company's core business is Halal, debt-to-equity ratios remain within permissible tolerances, interest income is strictly cleansed, and speculation is replaced with genuine long-term capital participation.</p>`
  },
  {
    id: 'machine-learning-islamic-finance',
    index: '03',
    date: '15 OCT 2026',
    category: 'RESEARCH PAPER',
    categoryKey: 'research-paper',
    readTime: 'ENGLISH • 18 PAGES',
    language: 'English',
    pageCount: 18,
    pdf: '/assets/writings/machine-learning-islamic-finance.pdf',
    title: 'Leveraging Machine Learning in Islamic Finance: Practical Applications, Theoretical Consideration and Real-World Case Studies',
    titleHtml: 'Leveraging Machine Learning in Islamic Finance:<br>Practical Applications, Theoretical Consideration and<br>Real-World Case Studies',
    excerpt: "Investigating the integration of Machine Learning and Artificial Intelligence into Islamic banking, risk management, and algorithmic trading, examining practical case studies including Bank Islam Malaysia and Wahed Invest while maintaining Shari'a compliance.",
    content: `<div class="reader-meta-box">
      <p><strong>Author:</strong> Muhammed Jasim TM &bull; <strong>Institution:</strong> Darul Uloom Islamic Da'wa College / Darul Huda Islamic University</p>
      <p><strong>Field:</strong> Artificial Intelligence & Machine Learning &bull; Islamic Financial Engineering</p>
    </div>
    <div class="reader-pdf-action-card">
      <div class="reader-pdf-action-text">
        <strong>COMPLETE RESEARCH PAPER</strong><br>
        <span>Original 18-page comprehensive research paper in PDF format.</span>
      </div>
      <a href="/assets/writings/machine-learning-islamic-finance.pdf" target="_blank" rel="noopener noreferrer" class="reader-pdf-btn">
        <span>OPEN PDF DOCUMENT</span>
        <span>&nearr;</span>
      </a>
    </div>
    <h3>Abstract & Research Motivation</h3>
    <p>This paper examines the integration of Machine Learning (ML) and Artificial Intelligence (AI) into Islamic banking and financial institutions. By investigating real-world case studies and algorithmic trading mechanisms, the research demonstrates how automated computational systems can optimize Islamic financial operations without compromising Shari'a authenticity, interest (Riba) prohibitions, or excessive ambiguity (Gharar).</p>
    <blockquote>"The core objective of modern Islamic financial engineering is not to replicate conventional finance with Arabic terminology, but to harness cutting-edge computational power to advance equitable, transparent, and ethically grounded economic ecosystems."</blockquote>
    <h3>Foundational Alignment: AI and Islamic Legal Values</h3>
    <p>Machine Learning enables computational systems to extract patterns, generate predictive inferences, and optimize decisions from empirical datasets without explicit procedural programming. Within Islamic jurisprudence, technology is inherently neutral; its ethical validity depends on its application and outcomes (<em>al-umuru bi-maqasidiha</em>).</p>
    <p>When applied to financial governance, ML models can directly advance the higher objectives of Islamic law (<em>Maqasid al-Shari'a</em>) by preventing fraud, mitigating systemic default risks, and improving accessibility for underserved demographics.</p>
    <h3>Key Operational Vectors</h3>
    <ul>
      <li><strong>Automated Risk Scoring:</strong> Predictive classification algorithms evaluate creditworthiness without relying on predatory interest schedules, enabling authentic profit-and-loss sharing contracts (<em>Mudarabah</em> and <em>Musharakah</em>).</li>
      <li><strong>Continuous Fraud Detection:</strong> Real-time neural anomaly detection scans payment streams to flag suspicious transactions, money laundering, and regulatory breaches instantaneously.</li>
      <li><strong>Conversational Banking (CaIFE):</strong> The deployment of specialized chatbots like CaIFE (Chatbot as Islamic Finance Expert) delivers instantaneous, Shari'a-compliant advisory to retail customers around the clock.</li>
    </ul>
    <h3>Empirical Case Studies</h3>
    <h4>1. Bank Islam Malaysia Berhad</h4>
    <p>Bank Islam Malaysia pioneered the integration of machine learning algorithms within its customer journey and risk assessment pipelines. By deploying ML models across credit analysis, the institution substantially reduced default forecasting error rates while maintaining complete Shari'a compliance across retail and SME portfolios.</p>
    <h4>2. Wahed Invest (Global Robo-Advisory)</h4>
    <p>Wahed Invest revolutionized Islamic wealth management by creating an automated robo-advisory platform. Its algorithms continuously screen global equity indices against Shari'a criteria (eliminating non-compliant debt thresholds, weapon manufacturing, tobacco, and interest-bearing revenues), automatically rebalancing diversified client portfolios with minimal transaction friction.</p>
    <h3>Algorithmic Trading & Ethical Safeguards</h3>
    <p>While Machine Learning offers unprecedented trading speed, high-frequency algorithmic models present ethical hazards under Islamic jurisprudence. Automated squaring systems and predatory high-frequency trading (HFT) risk violating mutual satisfaction (<em>Taradi</em>) requirements. The paper proposes structural algorithmic constraints to ensure execution transparently aligns with Shari'a trading doctrines.</p>
    <h3>Conclusion</h3>
    <p>Machine Learning is not merely an efficiency driver; it is an architectural catalyst for the next era of Islamic finance. By uniting rigorous computational methodologies with the ethical foundations of Islamic jurisprudence, financial institutions can deliver transparent, resilient, and inclusive financial services to the global economy.</p>`
  },
  {
    id: 'usual-dawn',
    index: '04',
    date: 'OCTOBER 2024',
    category: 'FEATURE',
    categoryKey: 'feature',
    readTime: 'ENGLISH • 2 MIN READ',
    language: 'English',
    title: 'Usual Dawn',
    titleHtml: 'Usual Dawn',
    excerpt: 'I opened my red eyes to take out blanket over my thighs and tightened my dhoti and get up to wear my hanging clothes and sat for a cat nap. Then I stretched my paralyzed hands for a brush in poor condition and moved with last gang...',
    content: `<div class="reader-meta-box">
      <p><strong>Author:</strong> Muhammed Jasim TM &bull; <strong>Format:</strong> Feature Essay / Vignette</p>
      <p><strong>Subject:</strong> Morning Reflections &bull; Hostel Life &amp; Routine</p>
    </div>
    <div class="reader-prose-text">
      <p>I opened my red eyes to take out blanket over my thighs and tightened my dhoti and get up to wear my hanging clothes and sat for a cat nap. Then I stretched my paralyzed hands for a brush in poor condition and moved with last gang, being between lazy queuing and sleeping over corners of a beam for brushing my dirty yellow slabs.</p>
      <p>Then I took my straight way to quarter opened uncleaned toilet for peeing, but it left my purified ablution as no need. It forced me to get into open bathroom for cool spiritual ablution and to avoid sleepy subh. “Subh” makes a day more colorful and spiritual.</p>
    </div>`
  },
  {
    id: 'imaginary-campus',
    index: '05',
    date: 'OCTOBER 2024',
    category: 'FEATURE',
    categoryKey: 'feature',
    readTime: 'ENGLISH • 3 MIN READ',
    language: 'English',
    title: 'Imaginary Campus',
    titleHtml: 'Imaginary Campus',
    excerpt: 'After a quiet-long COVID wave, I was appointed to painted campus. I wandered through coloured rectangular rocks, over a slim slipper to leave my luggage and took a sight through lack of paint on walls of campus...',
    content: `<div class="reader-meta-box">
      <p><strong>Author:</strong> Muhammed Jasim TM &bull; <strong>Format:</strong> Feature Essay / Memoir</p>
      <p><strong>Subject:</strong> Campus Revival &bull; Post-COVID Reflections &amp; Art</p>
    </div>
    <div class="reader-prose-text">
      <p>After a quiet-long COVID wave, I was appointed to painted campus. I wandered through coloured rectangular rocks, over a slim slipper to leave my luggage and took a sight through lack of paint on walls of campus.</p>
      <p>But I can't believe my hazy eyes, and I wipe over my eyes for a clear sight, and my brain forces me to believe that committee were assigned for a new active committee between the covid-wave which shakes the whole world.</p>
      <p>Then my close-knit bae shows me an exotic painting on the right wall of the drowned secondary block. I slipped into a dream world of art without my permission. I can't get away from fantasy.</p>
      <p>At a gutted ancient block, it was fully reconstructed for a science lab, and the committee reconstructed the pre-planned wide campus. I thought it was a theatre attached to my eyelid.</p>
    </div>`
  },
  {
    id: 'rest-is-history-2023',
    index: '06',
    date: '2023',
    category: 'POEM',
    categoryKey: 'poem',
    readTime: 'ENGLISH • POETRY',
    language: 'English',
    title: 'Rest is History, 2023',
    titleHtml: 'Rest is History, 2023',
    excerpt: 'My 18th age torn the late year / To achieve rights of seasons / By freezing seasonal Hitler / And Mussolini / With a temporary barrier...',
    content: `<div class="reader-poem-container">
      <div class="reader-meta-box">
        <p><strong>Author:</strong> Muhammed Jasim TM &bull; <strong>Year:</strong> 2023</p>
        <p><strong>Form:</strong> Free Verse &bull; Historical &amp; Political Reflection</p>
      </div>
      <div class="poem-verse-block">
        <span class="poem-line">My 18th age torn the late year</span>
        <span class="poem-line">To achieve rights of seasons</span>
        <span class="poem-line">By freezing seasonal Hitler</span>
        <span class="poem-line">And Mussolini</span>
        <span class="poem-line">With a temporary barrier!</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">Forgive to telestial,</span>
        <span class="poem-line">For overwhelming celestial.</span>
        <span class="poem-line">Russia suppressed over Ukraine,</span>
        <span class="poem-line">Breathing Ukrainian air</span>
        <span class="poem-line">Year like decades</span>
        <span class="poem-line">Four years history</span>
        <span class="poem-line">Gonna repeat through</span>
        <span class="poem-line">Middle East of Asia,</span>
        <span class="poem-line">To sculpture a new history,</span>
        <span class="poem-line">And Messi pecked on Holy WC!</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">Partition of crowned queen</span>
        <span class="poem-line">Over eight steady decades,</span>
        <span class="poem-line">And Charles takeover,</span>
        <span class="poem-line">Brazil gained black pearl</span>
        <span class="poem-line">And lost after eight decades</span>
        <span class="poem-line">Of fertility!</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">All are drowned in his dignity</span>
        <span class="poem-line">To be unconcreted fault</span>
        <span class="poem-line">Its feeling won't let me sleep,</span>
        <span class="poem-line">But that will last for never.</span>
      </div>
    </div>`
  },
  {
    id: 'temporary-route',
    index: '07',
    date: '2023',
    category: 'POEM',
    categoryKey: 'poem',
    readTime: 'ENGLISH • POETRY',
    language: 'English',
    title: 'Temporary Route',
    titleHtml: 'Temporary Route',
    excerpt: "Usual partition of souls / With few odd hours / Agreement / Doesn't bother me / About partitioned spirits...",
    content: `<div class="reader-poem-container">
      <div class="reader-meta-box">
        <p><strong>Author:</strong> Muhammed Jasim TM</p>
        <p><strong>Form:</strong> Verse &bull; Meditations on Separation &amp; Mortality</p>
      </div>
      <div class="poem-verse-block">
        <span class="poem-line">Usual partition of souls</span>
        <span class="poem-line">With few odd hours</span>
        <span class="poem-line">Agreement</span>
        <span class="poem-line">Doesn't bother me</span>
        <span class="poem-line">About partitioned spirits</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">My bloody hands to</span>
        <span class="poem-line">Lay and yield hands</span>
        <span class="poem-line">And can't hold my soul</span>
        <span class="poem-line">To own</span>
        <span class="poem-line">My soulmates partition</span>
        <span class="poem-line">Causes to wrapping me</span>
        <span class="poem-line">In a funeral shroud.</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">And my dead hold me up.</span>
        <span class="poem-line">But heartbroken guardians</span>
        <span class="poem-line">Drown to ledge of hell.</span>
        <span class="poem-line">Stream from eyes can't</span>
        <span class="poem-line">Stagnant before wet.</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">But I already divorced!</span>
        <span class="poem-line">For a groom to get</span>
        <span class="poem-line">Citizenship in god’s chamber</span>
        <span class="poem-line">But my partition digs an unfilled</span>
        <span class="poem-line">Pitch in my family.</span>
      </div>
    </div>`
  },
  {
    id: 'monsoon',
    index: '08',
    date: '2023',
    category: 'POEM',
    categoryKey: 'poem',
    readTime: 'ENGLISH • POETRY',
    language: 'English',
    title: 'Monsoon',
    titleHtml: 'Monsoon',
    excerpt: "Bulks of clouds / Dictatoring king of planets. / To stop for a new charity / And suppressing. / But weaken Sun can't...",
    content: `<div class="reader-poem-container">
      <div class="reader-meta-box">
        <p><strong>Author:</strong> Muhammed Jasim TM</p>
        <p><strong>Form:</strong> Free Verse &bull; Nature, Deluge &amp; Sky</p>
      </div>
      <div class="poem-verse-block">
        <span class="poem-line">Bulks of clouds</span>
        <span class="poem-line">Dictatoring king of planets.</span>
        <span class="poem-line">To stop for a new charity</span>
        <span class="poem-line">And suppressing.</span>
        <span class="poem-line">But weaken Sun can't</span>
        <span class="poem-line">Peek through ugly clouds.</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">Water level in ponds</span>
        <span class="poem-line">Like population in India.</span>
        <span class="poem-line">And hold on public</span>
        <span class="poem-line">Assets.</span>
        <span class="poem-line">Sea waves teleport to</span>
        <span class="poem-line">Yard waves.</span>
        <span class="poem-line">For illegal access to</span>
        <span class="poem-line">Private world.</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">And foist to accept</span>
        <span class="poem-line">Your weakness</span>
        <span class="poem-line">Pillion of fish riders visit</span>
        <span class="poem-line">Like guest and settle like couples</span>
        <span class="poem-line">But that'll last for never.</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">Store to emit its dignity</span>
        <span class="poem-line">To reflect all the shadow.</span>
        <span class="poem-line">For end of Sun's tolerance.</span>
        <span class="poem-line">Reason for dry throat.</span>
      </div>
    </div>`
  },
  {
    id: 'labour-on-duty',
    index: '09',
    date: '2023',
    category: 'POEM',
    categoryKey: 'poem',
    readTime: 'ENGLISH • POETRY',
    language: 'English',
    title: 'Labour On Duty',
    titleHtml: 'Labour On Duty',
    excerpt: "Innocent Nights are over to / Slavery of skimpy wages. / Bathed organs were failed / Under hot tired sweats...",
    content: `<div class="reader-poem-container">
      <div class="reader-meta-box">
        <p><strong>Author:</strong> Muhammed Jasim TM</p>
        <p><strong>Form:</strong> Social Poetry &bull; Toil, Sweat &amp; Subsistence</p>
      </div>
      <div class="poem-verse-block">
        <span class="poem-line">Innocent Nights are over to</span>
        <span class="poem-line">Slavery of skimpy wages.</span>
        <span class="poem-line">Bathed organs were failed</span>
        <span class="poem-line">Under hot tired sweats.</span>
        <span class="poem-line">With warts on palms</span>
        <span class="poem-line">And spread toes!</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">Heavy heads without wit</span>
        <span class="poem-line">But sanly kit!</span>
        <span class="poem-line">Closed tunnels on</span>
        <span class="poem-line">Shaved hands like intruder.</span>
        <span class="poem-line">But still blood calm</span>
        <span class="poem-line">Like introvert.</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">Still hands handle</span>
        <span class="poem-line">Like extrovert!</span>
        <span class="poem-line">Bare soles are usual</span>
        <span class="poem-line">Than free hands.</span>
        <span class="poem-line">Marked streams to heaven</span>
        <span class="poem-line">Are like barren lands!</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">It want pure drops</span>
        <span class="poem-line">To deforestation.</span>
        <span class="poem-line">Like they want skimpy</span>
        <span class="poem-line">Fees for rude nights.</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">Their hollow skulls aren’t</span>
        <span class="poem-line">Store for family's rent</span>
        <span class="poem-line">Between famine's marriage</span>
        <span class="poem-line">And struggling to conjoin</span>
        <span class="poem-line">Two ends of life!</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">But, still pulling end</span>
        <span class="poem-line">Repel to other end.</span>
        <span class="poem-line">In front of clueless putt.</span>
      </div>
    </div>`
  },
  {
    id: 'pendulum',
    index: '10',
    date: '2023',
    category: 'POEM',
    categoryKey: 'poem',
    readTime: 'ENGLISH • POETRY',
    language: 'English',
    title: 'Pendulum',
    titleHtml: 'Pendulum',
    excerpt: "Just take a look to reality / Still it is faking up! / But your expectations / Still veiled your sight / To step up...",
    content: `<div class="reader-poem-container">
      <div class="reader-meta-box">
        <p><strong>Author:</strong> Muhammed Jasim TM</p>
        <p><strong>Form:</strong> Philosophical Poetry &bull; Time, Motion &amp; Decay</p>
      </div>
      <div class="poem-verse-block">
        <span class="poem-line">Just take a look to reality</span>
        <span class="poem-line">Still it is faking up!</span>
        <span class="poem-line">But your expectations</span>
        <span class="poem-line">Still veiled your sight</span>
        <span class="poem-line">To step up.</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">Time now speeding up</span>
        <span class="poem-line">But you still with vintage</span>
        <span class="poem-line">Eruptions were stagnated.</span>
        <span class="poem-line">After more deep decades</span>
        <span class="poem-line">Still hanging same</span>
        <span class="poem-line">Without handing your own</span>
        <span class="poem-line">Time!</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">Still on pentagon pace thrones</span>
        <span class="poem-line">Want to escape before</span>
        <span class="poem-line">Tear me to attached pieces</span>
        <span class="poem-line">Skin to Born! Do you?</span>
        <span class="poem-stanza-break"></span>
        <span class="poem-line">Did you ever blame your</span>
        <span class="poem-line">100 px width and 50px radius</span>
        <span class="poem-line">Self-killer!</span>
        <span class="poem-line">If didn't, it will!</span>
        <span class="poem-line">Will divorce you to adapt.</span>
        <span class="poem-line">Time-tamer...</span>
        <span class="poem-line">Then you beg for..</span>
      </div>
    </div>`
  },
  {
    id: 'culinary-legacy-indian-arabian-cuisines',
    index: '11',
    date: 'OCTOBER 2024',
    category: 'ESSAY',
    categoryKey: 'essay',
    readTime: 'ENGLISH • 4 MIN READ',
    language: 'English',
    title: 'Culinary Legacy: Evolution of Indian and Arabian Cuisines',
    titleHtml: 'Culinary Legacy: Evolution of Indian and Arabian Cuisines',
    excerpt: "The immigrants' foods were brought by Muslims. Refined and courtly etiquette of both group and individual dining—basically sharing food in fellows. Then they revolutionised simple Indian food...",
    content: `<div class="reader-meta-box">
      <p><strong>Author:</strong> Muhammed Jasim TM &bull; <strong>Format:</strong> Critical Cultural Essay</p>
      <p><strong>Subject:</strong> Culinary History &bull; Indian &amp; Arabian Gastronomic Synthesis</p>
    </div>
    <div class="reader-prose-text">
      <p>The immigrants' foods were brought by Muslims. Refined and courtly etiquette of both group and individual dining—basically sharing food in fellows. Then they revolutionised simple Indian food. Items native to India were enriched with nuts, raisins, saffron and aromatic herbs.</p>
      <h3 class="essay-subheading">Immigration from Foreign</h3>
      <p>The arrival of the Muslims in India between the 10th and 11th centuries gave birth to foods which enriched with nuts, raisins, saffron and aromatic herbs.</p>
      <p>Basically, merchantism led them to gloomy India as well as they share their culture through their presence. Slowly, gracefully, beautifully, deliciously, elegantly, amazingly it started to flourish. In order to be healthy and holy, people recommended those Arabian food for secure future.</p>
      <p>Additionally, Mandi was taken from Arabic word "nada" which means "dew" due to the tenderness of the meat.</p>
      <h3 class="essay-subheading">Role of Religion</h3>
      <p>Religion has a huge role to play in determining the way foods enters and influences a particular nation. However, arrival of Muslims through the seas for sales and propagations.</p>
      <p>Then, they live for propagate their religion and its ideologies throughout the nation. Then, their routines were attracted by foods and culture was widen among commoners and it simplify to open the doors of propagation.</p>
      <p>Commonly, Arabian foods in Middle Eastern cuisine is one of the healthiest. It incorporates lean proteins, healthy fats, vegetables and grains into almost every dish. Then, they prefer it for their secure future and healthy atmosphere. Still, India is adopting cultures from west and other strange cultures. It becomes endanger to India's own culture.</p>
      <h3 class="essay-subheading">Conclusion</h3>
      <p>Adopting culture was increased throughout these years. Donators were implementing their culture for their presence or dominance in whole nations. Differing culture in single nation can feel more and better cultures and tastes.</p>
    </div>`
  },
  {
    id: 'grass-over-the-tomp',
    index: '12',
    date: 'OCTOBER 2024',
    category: 'SHORT STORY',
    categoryKey: 'short-story',
    readTime: 'ENGLISH • 3 MIN READ',
    language: 'English',
    title: 'Grass over the tomp',
    titleHtml: 'Grass over the tomp',
    excerpt: 'He lurched through a narrow opening into a spaceship in his worst situation. Emitted fire, defeated the gravity and penetrated through air to vacuum space with stars and planets...',
    content: `<div class="reader-meta-box">
      <p><strong>Author:</strong> Muhammed Jasim TM &bull; <strong>Format:</strong> Narrative Short Fiction</p>
      <p><strong>Subject:</strong> Sci-Fi &bull; Loss, Multiverse &amp; Earthbound Cemetery</p>
    </div>
    <div class="reader-prose-text">
      <p>He lurched through a narrow opening into a spaceship in his worst situation. Emitted fire, defeated the gravity and penetrated through air to vacuum space with stars and planets. He wrapped by emotions and his palms slipped from steering.</p>
      <p>Still, fire pushing on its back and roam through splendor of sun. After a while, guide led me to a vacuum space, then a hint comes from my toe to brain - without stars and planets-, I seem like paralyzed situation, and I feel like my hazy eyes were going to wink, but I stretched my eyes with my weakened hands. But my pupil enclosed by darkness. I tried to peek through transparent glass, but darkness overcame me.</p>
      <p>A narrow hidden hole pulled me to multiverse, like commoners pull closer to hug in Eid. I slipped into the vacuum and wandered for a couple of minutes for an entrance to Milky Way. But vivid vacuum spread all over my sight after a perplexity roam.</p>
      <p>A hole which reproduce dark to light, it pulled me to its breast, but I didn't need a horror journey from hole to hole. I tried to defeat its attractional power or its gravity, but its gravity pulled me like soldiers pull the criminal to prison.</p>
      <p>God send an angel on me to led me to the way of hope. I saw the vacuum space with stars and planets, with fainty mind. I roam to find the planet of life. After a couple of odd seconds, I find it glowing by water and land.</p>
      <p>I rushed straight to my daughter's tomb, but attacking waves lurched on me. But I can't give up after a great battle. I landed the spaceship near my arrack bottle and mixture. Then I trot to the cemetery, my eyes attracted to “an old tomb conquered by grass”.</p>
    </div>`
  }
];

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(private readonly prisma: PrismaService) {}

  async onApplicationBootstrap() {
    await this.seedProjects();
    await this.seedArticles();
    await this.seedScores();
  }

  private async seedProjects() {
    const count = await this.prisma.project.count();
    if (count === 0) {
      this.logger.log('Seeding initial project showcase database...');
      for (const project of INITIAL_PROJECTS) {
        await this.prisma.project.create({ data: project });
      }
      this.logger.log(`Successfully seeded ${INITIAL_PROJECTS.length} projects.`);
    }
  }

  private async seedArticles() {
    const count = await this.prisma.article.count();
    if (count === 0) {
      this.logger.log('Seeding initial writings archive database...');
      for (const article of INITIAL_ARTICLES) {
        await this.prisma.article.create({ data: article });
      }
      this.logger.log(`Successfully seeded ${INITIAL_ARTICLES.length} articles.`);
    }
  }

  private async seedScores() {
    const count = await this.prisma.dinoScore.count();
    if (count === 0) {
      await this.prisma.dinoScore.create({
        data: {
          playerName: 'LEGO Champion',
          score: 980
        }
      });
    }
  }
}
