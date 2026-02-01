
import { useState, useEffect, useCallback } from "react";

// ─── THEME ────────────────────────────────────────────────────
const T = {
  primary: "#1F36D3",
  primaryLight: "#3A52E0",
  primaryGlow: "rgba(31,54,211,0.15)",
  accent: "#F26522",
  bg: "#0C0F1A",
  surface: "#131728",
  surfaceHover: "#1A1F35",
  border: "rgba(31,54,211,0.25)",
  text: "#E8EAF0",
  muted: "#7B82A0",
  green: "#22C55E",
  red: "#EF4444",
  yellow: "#EAAB00",
};

// ─── i18n ─────────────────────────────────────────────────────
const i18n = {
  EN: {
    appTitle: "AEO-RAG Platform",
    live: "Live Demo",
    systemOnline: "System Online",
    // Nav
    navDashboard: "Dashboard", navPipeline: "Pipeline", navContent: "Content",
    navCalendar: "Calendar", navCompetitors: "Competitors", navSettings: "Settings",
    // Dashboard KPIs
    kpiRank: "Avg. SERP Rank", kpiTraffic: "Organic Traffic", kpiCTR: "Click-Through Rate", kpiLeads: "Qualified Leads",
    kpiRankVal: "1st", kpiRankChg: "+35 positions",
    kpiTrafficVal: "4.2k", kpiTrafficChg: "+340% MoM",
    kpiCTRVal: "4.2%", kpiCTRChg: "+4.1% vs baseline",
    kpiLeadsVal: "47", kpiLeadsChg: "+12 this week",
    // Pipeline panel
    ragPipelineLive: "RAG Pipeline — Live", tabAll: "All", tabActive: "Active", tabQueued: "Queued",
    pipeLabels: ["Ingest","Index","Retrieve","Research","Generate","Review","QA","Publish"],
    // Content Queue
    contentQueue: "Content Queue", btnGenerate: "+ Generate",
    qFaq: "FAQ: Islamic Banking Products", qFaqSub: "En + Ar · 6 questions",
    qBlog: "Long-form: Sukuk Investment Guide", qBlogSub: "En · 2,340 words",
    qAudit: "SEO Audit: Wealth Management", qAuditSub: "Competitor gap analysis",
    qEntity: "JSON-LD: Organization Entity", qEntitySub: "schema.org · En + Ar",
    qBest: "Best-Answer: Murabaha Explained", qBestSub: "En · 65 words · cited",
    statusReview: "Human Review", statusGenerated: "Generated", statusApproved: "Approved", statusPending: "Pending",
    // Competitor
    competitorAnalysis: "Competitor Analysis", btnExport: "Export",
    colCompetitor: "Competitor", colRank: "Rank", colAuthority: "Domain Auth.", colSnippets: "Rich Snippets", colTraffic: "Traffic",
    compYou: "Takumi AIX (You)", compFC: "FinanceAI Corp", compIBO: "Islamic Bank Online", compWTS: "WealthTech Solutions",
    richSnippets: "Rich Snippets", contentGaps: "Content Gaps", opportunities: "Opportunities",
    // Review Modal
    reviewTitle: "Human Review — Content Approval",
    reviewType: "FAQ · Bilingual (En + Ar)",
    reviewText: "Islamic banking, also known as Sharia-compliant finance, operates on the principle of risk-sharing rather than interest-based lending. Products such as Murabaha, Ijara, and Musharaka are structured to comply with Quranic principles while providing competitive financial solutions for modern consumers and businesses in the MENA region.",
    reviewGenContent: "Generated Content", reviewCitations: "Source Citations (RAG)", reviewChecklist: "Compliance Checklist",
    checkCitation: "Citation accuracy verified", checkFabricated: "No fabricated claims detected",
    checkRegulatory: "Regulatory language review", checkBilingual: "Bilingual consistency check",
    btnRequestRevision: "Request Revision", btnSaveDraft: "Save Draft", btnApproveSchedule: "Approve & Schedule",
    // Generate Modal
    genTitle: "Generate New Content",
    genType: "Content Type", genTopic: "Topic / Keywords", genLang: "Language", genMode: "Research Mode",
    genTypeFaq: "FAQ Block", genTypeBlog: "Long-form Blog", genTypeAudit: "SEO Audit", genTypeBest: "Best-Answer Summary", genTypeEntity: "JSON-LD Entity",
    genLangEn: "English", genLangAr: "Arabic", genLangBoth: "Bilingual (En + Ar)",
    genModeInternal: "Internal Only", genModeOnline: "Research Online", genModeHybrid: "Hybrid",
    genTopicPlaceholder: "e.g. Islamic banking, Sukuk investments...",
    btnCancel: "Cancel", btnGenerate2: "Generate Content",
    genSuccess: "Content queued successfully!",
    // Pipeline Page
    pipePageTitle: "RAG Pipeline", pipePageSub: "Monitor real-time content processing across all stages",
    pipeCurrentlyProcessing: "Currently Processing", pipeQueuedItems: "Queued Items", pipeTotalGenerated: "Total Generated", pipeAvgTime: "Avg. Processing",
    pipeProcessingItem: "FAQ: Islamic Banking Products", pipeProcessingStage: "Stage 6 of 8 — Human Review",
    pipeQueuedList: ["Sukuk Investment Guide","SEO Audit: Wealth Mgmt","Murabaha Best-Answer","Organization Entity"],
    // Content Page
    contentPageTitle: "Content Library", contentPageSub: "All generated and managed content assets",
    contentSearch: "Search content...", contentFilterAll: "All", contentFilterFaq: "FAQ", contentFilterBlog: "Blog", contentFilterEntity: "Entity",
    contentItemsData: [
      { title: "FAQ: Islamic Banking Products", type: "FAQ", lang: "En + Ar", status: "review", date: "Jan 30, 2026", words: 420 },
      { title: "Long-form: Sukuk Investment Guide", type: "Blog", lang: "En", status: "generated", date: "Jan 29, 2026", words: 2340 },
      { title: "SEO Audit: Wealth Management", type: "Audit", lang: "En", status: "approved", date: "Jan 28, 2026", words: 1800 },
      { title: "JSON-LD: Organization Entity", type: "Entity", lang: "En + Ar", status: "approved", date: "Jan 27, 2026", words: 180 },
      { title: "Best-Answer: Murabaha Explained", type: "Best", lang: "En", status: "pending", date: "Jan 26, 2026", words: 65 },
      { title: "FAQ: Ijara Leasing Options", type: "FAQ", lang: "En + Ar", status: "approved", date: "Jan 25, 2026", words: 380 },
      { title: "Long-form: Wealth Planning for MENA", type: "Blog", lang: "En", status: "approved", date: "Jan 24, 2026", words: 2100 },
    ],
    // Calendar Page
    calendarTitle: "Content Calendar", calendarSub: "Scheduled publishing and content lifecycle",
    calToday: "Today", calThisWeek: "This Week", calThisMonth: "This Month",
    calScheduled: "Scheduled", calDrafts: "Drafts", calPublished: "Published",
    calEvents: [
      { day: 1, title: "FAQ: Islamic Banking", time: "9:00 AM", type: "scheduled" },
      { day: 3, title: "Sukuk Guide (Live)", time: "2:00 PM", type: "published" },
      { day: 5, title: "Wealth Mgmt Audit", time: "11:00 AM", type: "draft" },
      { day: 8, title: "Murabaha Best-Answer", time: "10:00 AM", type: "scheduled" },
      { day: 10, title: "Organization Entity", time: "3:00 PM", type: "scheduled" },
      { day: 14, title: "Ijara FAQ Update", time: "9:00 AM", type: "draft" },
      { day: 18, title: "MENA Wealth Planning", time: "1:00 PM", type: "scheduled" },
    ],
    // Settings Page
    settingsTitle: "Settings", settingsSub: "Platform configuration and preferences",
    settingsGeneral: "General", settingsPipeline: "Pipeline", settingsIntegrations: "Integrations", settingsNotifications: "Notifications",
    settingsDefaultLang: "Default Language", settingsResearchMode: "Research Mode", settingsAutoRefresh: "Auto Content Refresh",
    settingsHumanReview: "Human-in-the-Loop Review", settingsComplianceCheck: "Automated Compliance Check",
    settingsCMSExport: "CMS Export", settingsGSCIntegration: "Google Search Console", settingsGAIntegration: "Google Analytics",
    settingsEmailAlerts: "Email Alerts", settingsRankingDrops: "Ranking Drop Notifications", settingsPerformanceReports: "Weekly Performance Reports",
    settingsRefreshInterval: "Freshness Check Interval", settingsMaxQueue: "Max Queue Size",
    on: "On", off: "Off",
  },
  AR: {
    appTitle: "منصة AEO-RAG",
    live: "عرض حي",
    systemOnline: "النظام متصل",
    navDashboard: "لوحة التحكم", navPipeline: "خط الإنتاج", navContent: "المحتوى",
    navCalendar: "التقويم", navCompetitors: "المنافسون", navSettings: "الإعدادات",
    kpiRank: "متوسط الترتيب", kpiTraffic: "الزيارات العضوية", kpiCTR: "نسبة النقر", kpiLeads: "عملاء مؤهلون",
    kpiRankVal: "الأول", kpiRankChg: "+35 مرتبة",
    kpiTrafficVal: "4.2 آلاف", kpiTrafficChg: "+340% شهريا",
    kpiCTRVal: "4.2%", kpiCTRChg: "+4.1% عن الأساسي",
    kpiLeadsVal: "47", kpiLeadsChg: "+12 هذا الأسبوع",
    ragPipelineLive: "خط إنتاج RAG — حي", tabAll: "الكل", tabActive: "نشط", tabQueued: "في الانتظار",
    pipeLabels: ["استيعاب","فهرسة","استرداد","بحث","توليد","مراجعة","جودة","نشر"],
    contentQueue: "قائمة المحتوى", btnGenerate: "+ توليد",
    qFaq: "أسئلة: المنتجات المصرفية الإسلامية", qFaqSub: "عربي + إنجليزي · 6 أسئلة",
    qBlog: "مقال طويل: دليل استثمار الصكوك", qBlogSub: "إنجليزي · 2,340 كلمة",
    qAudit: "تدقيق SEO: إدارة الثروات", qAuditSub: "تحليل فجوات المنافسين",
    qEntity: "JSON-LD: كيان المنظمة", qEntitySub: "schema.org · عربي + إنجليزي",
    qBest: "إجابة مثلى: المرابحة موضحة", qBestSub: "إنجليزي · 65 كلمة · مستشهد",
    statusReview: "مراجعة بشرية", statusGenerated: "تم التوليد", statusApproved: "معتمد", statusPending: "معلق",
    competitorAnalysis: "تحليل المنافسين", btnExport: "تصدير",
    colCompetitor: "المنافس", colRank: "الترتيب", colAuthority: "سلطة النطاق", colSnippets: "المقتطفات", colTraffic: "الزيارات",
    compYou: "تكوما AIX (أنت)", compFC: "شركة FinanceAI", compIBO: "البنك الإسلامي أونلاين", compWTS: "حلول WealthTech",
    richSnippets: "المقتطفات الغنية", contentGaps: "فجوات المحتوى", opportunities: "الفرص",
    reviewTitle: "مراجعة بشرية — موافقة المحتوى",
    reviewType: "أسئلة · ثنائي اللغة (إنجليزي + عربي)",
    reviewText: "المصرفية الإسلامية، المعروفة أيضاً بالتمويل المتوافق مع الشريعة، تعمل على مبدأ تقاسم المخاطر بدلاً من الإقراض القائم على الفوائد. منتجات مثل المرابحة والإجارة والمشاركة مصممة للامتثال للمبادئ القرآنية مع تقديم حلول مالية تنافسية للمستهلكين والشركات الحديثة في منطقة الشرق الأوسط وشمال أفريقيا.",
    reviewGenContent: "المحتوى المولّد", reviewCitations: "المصادر (RAG)", reviewChecklist: "قائمة الامتثال",
    checkCitation: "تحقق من دقة الاستشهادات", checkFabricated: "لا ادعاءات مصطنعة",
    checkRegulatory: "مراجعة اللغة التنظيمية", checkBilingual: "تحقق من الاتساق ثنائي اللغة",
    btnRequestRevision: "طلب مراجعة", btnSaveDraft: "حفظ مسودة", btnApproveSchedule: "موافقة والجدولة",
    genTitle: "توليد محتوى جديد",
    genType: "نوع المحتوى", genTopic: "الموضوع / الكلمات المفتاحية", genLang: "اللغة", genMode: "وضع البحث",
    genTypeFaq: "كتلة أسئلة", genTypeBlog: "مقال طويل", genTypeAudit: "تدقيق SEO", genTypeBest: "إجابة مختصرة", genTypeEntity: "كيان JSON-LD",
    genLangEn: "إنجليزي", genLangAr: "عربي", genLangBoth: "ثنائي اللغة (إنجليزي + عربي)",
    genModeInternal: "داخلي فقط", genModeOnline: "بحث أونلاين", genModeHybrid: "هجين",
    genTopicPlaceholder: "مثال: المصرفية الإسلامية، استثمار الصكوك...",
    btnCancel: "إلغاء", btnGenerate2: "توليد المحتوى",
    genSuccess: "تم قبول المحتوى بنجاح!",
    pipePageTitle: "خط الإنتاج", pipePageSub: "مراقبة معالجة المحتوى الحي عبر جميع المراحل",
    pipeCurrentlyProcessing: "جاري المعالجة", pipeQueuedItems: "العناصر المنتظرة", pipeTotalGenerated: "إجمالي المولّد", pipeAvgTime: "متوسط الوقت",
    pipeProcessingItem: "أسئلة: المنتجات المصرفية الإسلامية", pipeProcessingStage: "المرحلة 6 من 8 — مراجعة بشرية",
    pipeQueuedList: ["دليل استثمار الصكوك","تدقيق SEO: إدارة الثروات","إجابة المرابحة المختصرة","كيان المنظمة"],
    contentPageTitle: "مكتبة المحتوى", contentPageSub: "جميع أصول المحتوى المولّد والمدار",
    contentSearch: "البحث في المحتوى...", contentFilterAll: "الكل", contentFilterFaq: "أسئلة", contentFilterBlog: "مقالات", contentFilterEntity: "كيانات",
    contentItemsData: [
      { title: "أسئلة: المنتجات المصرفية الإسلامية", type: "FAQ", lang: "عربي + إنجليزي", status: "review", date: "30 يناير 2026", words: 420 },
      { title: "مقال طويل: دليل استثمار الصكوك", type: "Blog", lang: "إنجليزي", status: "generated", date: "29 يناير 2026", words: 2340 },
      { title: "تدقيق SEO: إدارة الثروات", type: "Audit", lang: "إنجليزي", status: "approved", date: "28 يناير 2026", words: 1800 },
      { title: "JSON-LD: كيان المنظمة", type: "Entity", lang: "عربي + إنجليزي", status: "approved", date: "27 يناير 2026", words: 180 },
      { title: "إجابة مثلى: المرابحة موضحة", type: "Best", lang: "إنجليزي", status: "pending", date: "26 يناير 2026", words: 65 },
      { title: "أسئلة: خيارات الإجارة", type: "FAQ", lang: "عربي + إنجليزي", status: "approved", date: "25 يناير 2026", words: 380 },
      { title: "مقال طويل: تخطيط الثروات للشرق الأوسط", type: "Blog", lang: "إنجليزي", status: "approved", date: "24 يناير 2026", words: 2100 },
    ],
    calendarTitle: "تقويم المحتوى", calendarSub: "جدولة النشر وإدارة دورة حياة المحتوى",
    calToday: "اليوم", calThisWeek: "هذا الأسبوع", calThisMonth: "هذا الشهر",
    calScheduled: "مجدول", calDrafts: "مسودات", calPublished: "منشور",
    calEvents: [
      { day: 1, title: "أسئلة: المصرفية الإسلامية", time: "9:00 ص", type: "scheduled" },
      { day: 3, title: "دليل الصكوك (حي)", time: "2:00 م", type: "published" },
      { day: 5, title: "تدقيق إدارة الثروات", time: "11:00 ص", type: "draft" },
      { day: 8, title: "إجابة المرابحة المختصرة", time: "10:00 ص", type: "scheduled" },
      { day: 10, title: "كيان المنظمة", time: "3:00 م", type: "scheduled" },
      { day: 14, title: "تحديث أسئلة الإجارة", time: "9:00 ص", type: "draft" },
      { day: 18, title: "تخطيط الثروات للشرق الأوسط", time: "1:00 م", type: "scheduled" },
    ],
    settingsTitle: "الإعدادات", settingsSub: "إعداد المنصة والتفضيلات",
    settingsGeneral: "عام", settingsPipeline: "خط الإنتاج", settingsIntegrations: "التكاملات", settingsNotifications: "الإشعارات",
    settingsDefaultLang: "اللغة الافتراضية", settingsResearchMode: "وضع البحث", settingsAutoRefresh: "تحديث المحتوى التلقائي",
    settingsHumanReview: "مراجعة بشرية في الحلقة", settingsComplianceCheck: "التحقق من الامتثال التلقائي",
    settingsCMSExport: "تصدير CMS", settingsGSCIntegration: "تكامل Google Search Console", settingsGAIntegration: "تكامل Google Analytics",
    settingsEmailAlerts: "تنبيهات البريد الإلكتروني", settingsRankingDrops: "إشعارات انخفاض الترتيب", settingsPerformanceReports: "تقارير الأداء الأسبوعية",
    settingsRefreshInterval: "فترة التحقق من الطزاجة", settingsMaxQueue: "حجم القائمة الأقصى",
    on: "تشغيل", off: "إيقاف",
  }
};

// ─── GLOBAL CSS ───────────────────────────────────────────────
const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,400&display=swap');
  *{margin:0;padding:0;box-sizing:border-box;}
  ::-webkit-scrollbar{width:5px;}
  ::-webkit-scrollbar-track{background:transparent;}
  ::-webkit-scrollbar-thumb{background:${T.border};border-radius:3px;}
  body{font-family:'DM Sans',sans-serif;background:${T.bg};color:${T.text};height:100vh;overflow:hidden;}
  .app-shell{display:flex;height:100vh;}

  /* SIDEBAR */
  .sb{width:64px;background:${T.surface};border-right:1px solid ${T.border};display:flex;flex-direction:column;align-items:center;padding:14px 0;gap:4px;flex-shrink:0;}
  .sb-logo{width:36px;height:36px;background:linear-gradient(135deg,${T.primary},${T.accent});border-radius:9px;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:800;font-size:15px;color:#fff;margin-bottom:16px;box-shadow:0 3px 14px ${T.primaryGlow};cursor:pointer;}
  .sb-nav{display:flex;flex-direction:column;gap:3px;flex:1;}
  .ni{width:42px;height:42px;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .18s;color:${T.muted};position:relative;}
  .ni:hover{background:${T.surfaceHover};color:${T.text};}
  .ni.act{background:${T.primaryGlow};color:${T.primary};}
  .ni.act::before{content:'';position:absolute;left:0;top:50%;transform:translateY(-50%);width:3px;height:20px;background:${T.primary};border-radius:0 3px 3px 0;}
  .ni svg{width:19px;height:19px;}
  .sb-bot{margin-top:auto;display:flex;flex-direction:column;align-items:center;gap:10px;}
  .avatar{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,${T.primary},${T.accent});display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff;font-family:'Syne',sans-serif;cursor:pointer;}
  .tooltip{position:absolute;left:52px;background:${T.surface};border:1px solid ${T.border};color:${T.text};padding:5px 10px;border-radius:7px;font-size:11px;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .15s;z-index:100;box-shadow:0 4px 12px rgba(0,0,0,.3);}
  .ni:hover .tooltip{opacity:1;}

  /* MAIN */
  .main{flex:1;display:flex;flex-direction:column;overflow:hidden;}

  /* TOPBAR */
  .tb{height:58px;border-bottom:1px solid ${T.border};display:flex;align-items:center;justify-content:space-between;padding:0 24px;background:${T.surface};flex-shrink:0;}
  .tb-l{display:flex;align-items:center;gap:10px;}
  .tb-title{font-family:'Syne',sans-serif;font-weight:700;font-size:16px;}
  .tb-badge{background:${T.primaryGlow};color:${T.primary};font-size:9px;font-weight:700;padding:3px 7px;border-radius:20px;letter-spacing:.6px;text-transform:uppercase;border:1px solid ${T.border};}
  .tb-r{display:flex;align-items:center;gap:12px;}
  .lang-wrap{display:flex;background:${T.bg};border-radius:7px;padding:2px;border:1px solid ${T.border};}
  .lang-btn{padding:4px 11px;border-radius:5px;font-size:11px;font-weight:600;cursor:pointer;transition:all .15s;color:${T.muted};border:none;background:transparent;font-family:'DM Sans',sans-serif;}
  .lang-btn.act{background:${T.primary};color:#fff;}
  .status-wrap{display:flex;align-items:center;gap:5px;}
  .sdot{width:7px;height:7px;background:${T.green};border-radius:50%;box-shadow:0 0 7px rgba(34,197,94,.4);animation:pulse 2s infinite;}
  @keyframes pulse{0%,100%{opacity:1;}50%{opacity:.4;}}
  .slabel{font-size:10px;color:${T.green};font-weight:500;}

  /* PAGE CONTENT */
  .page{flex:1;overflow-y:auto;padding:22px 24px;display:flex;flex-direction:column;gap:18px;}

  /* PAGE HEADER */
  .ph{display:flex;justify-content:space-between;align-items:flex-start;}
  .ph-title{font-family:'Syne',sans-serif;font-weight:700;font-size:20px;}
  .ph-sub{font-size:11.5px;color:${T.muted};margin-top:3px;}

  /* KPI ROW */
  .kpi-row{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;}
  .kc{background:${T.surface};border:1px solid ${T.border};border-radius:12px;padding:16px 18px;position:relative;overflow:hidden;transition:border-color .18s,transform .12s;cursor:default;}
  .kc:hover{border-color:${T.primary};transform:translateY(-1px);}
  .kc::before{content:'';position:absolute;top:-24px;right:-24px;width:80px;height:80px;border-radius:50%;opacity:.06;}
  .kc.blue::before{background:${T.primary};}
  .kc.orange::before{background:${T.accent};}
  .kc.green::before{background:${T.green};}
  .kc.red::before{background:${T.red};}
  .kc-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;}
  .kc-label{font-size:10px;color:${T.muted};text-transform:uppercase;letter-spacing:.7px;font-weight:500;}
  .kc-icon{width:28px;height:28px;border-radius:7px;display:flex;align-items:center;justify-content:center;}
  .kc-icon.blue{background:${T.primaryGlow};}
  .kc-icon.orange{background:rgba(242,101,34,.12);}
  .kc-icon.green{background:rgba(34,197,94,.12);}
  .kc-icon.red{background:rgba(239,68,68,.12);}
  .kc-icon svg{width:14px;height:14px;}
  .kc-val{font-family:'Syne',sans-serif;font-size:24px;font-weight:700;line-height:1;}
  .kc-chg{display:flex;align-items:center;gap:4px;margin-top:6px;font-size:10.5px;font-weight:500;color:${T.green};}

  /* PANELS */
  .panel{background:${T.surface};border:1px solid ${T.border};border-radius:12px;overflow:hidden;}
  .ph2{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid ${T.border};}
  .ph2-t{font-family:'Syne',sans-serif;font-weight:600;font-size:13px;display:flex;align-items:center;gap:7px;}
  .dot{width:6px;height:6px;border-radius:50%;}
  .pb{padding:14px 18px;}

  /* TABS */
  .tab-row{display:flex;gap:3px;background:${T.bg};border-radius:7px;padding:2px;border:1px solid ${T.border};}
  .tab{padding:4px 11px;border-radius:5px;font-size:10.5px;font-weight:500;cursor:pointer;transition:all .15s;color:${T.muted};border:none;background:transparent;font-family:'DM Sans',sans-serif;}
  .tab.act{background:${T.primary};color:#fff;}

  /* BUTTONS */
  .btn{padding:5px 12px;border-radius:6px;font-size:11px;font-weight:600;border:none;cursor:pointer;transition:all .15s;font-family:'DM Sans',sans-serif;display:inline-flex;align-items:center;gap:4px;}
  .btn.ghost{background:transparent;color:${T.muted};border:1px solid ${T.border};}
  .btn.ghost:hover{border-color:${T.primary};color:${T.primary};}
  .btn.primary{background:${T.primary};color:#fff;box-shadow:0 2px 8px ${T.primaryGlow};}
  .btn.primary:hover{background:${T.primaryLight};}

  /* PIPELINE STEPS */
  .pipe-steps{display:flex;align-items:center;padding:18px 12px 14px;}
  .ps{display:flex;flex-direction:column;align-items:center;gap:7px;flex:1;position:relative;}
  .ps-c{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;position:relative;z-index:2;transition:all .3s;}
  .ps-c.done{background:${T.green};box-shadow:0 0 10px rgba(34,197,94,.3);}
  .ps-c.act{background:${T.primary};box-shadow:0 0 14px ${T.primaryGlow};animation:sp 1.8s infinite;}
  .ps-c.idle{background:${T.bg};border:2px solid ${T.border};}
  @keyframes sp{0%,100%{box-shadow:0 0 14px ${T.primaryGlow};}50%{box-shadow:0 0 24px rgba(31,54,211,.4);}}
  .ps-l{font-size:8.5px;color:${T.muted};text-align:center;text-transform:uppercase;letter-spacing:.4px;font-weight:500;max-width:56px;line-height:1.3;}
  .ps-conn{position:absolute;top:17px;left:calc(50% + 20px);right:calc(-50% + 20px);height:2px;background:${T.border};z-index:1;}
  .ps-conn.done{background:${T.green};}
  .ps-conn.act{background:linear-gradient(90deg,${T.green},${T.primary});}

  /* QUEUE */
  .qi{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:8px;background:${T.bg};border:1px solid ${T.border};transition:all .15s;cursor:pointer;margin-bottom:6px;}
  .qi:hover{border-color:${T.primary};background:rgba(31,54,211,.04);}
  .qi:last-child{margin-bottom:0;}
  .qi-ico{width:30px;height:30px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;}
  .qi-ico.faq{background:rgba(31,54,211,.12);}
  .qi-ico.blog{background:rgba(242,101,34,.12);}
  .qi-ico.audit{background:rgba(234,171,0,.12);}
  .qi-ico.entity{background:rgba(34,197,94,.12);}
  .qi-ico.best{background:rgba(139,92,246,.12);}
  .qi-meta{flex:1;min-width:0;}
  .qi-name{font-size:11.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .qi-sub{font-size:10px;color:${T.muted};margin-top:1px;}
  .sp2{padding:3px 7px;border-radius:20px;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.3px;white-space:nowrap;}
  .sp2.review{background:rgba(234,171,0,.12);color:${T.yellow};}
  .sp2.generated{background:rgba(31,54,211,.12);color:${T.primary};}
  .sp2.approved{background:rgba(34,197,94,.12);color:${T.green};}
  .sp2.pending{background:${T.bg};color:${T.muted};border:1px solid ${T.border};}

  /* COMPETITOR TABLE */
  .ct{width:100%;border-collapse:collapse;}
  .ct th{text-align:left;font-size:9px;color:${T.muted};text-transform:uppercase;letter-spacing:.5px;font-weight:500;padding:7px 9px;border-bottom:1px solid ${T.border};}
  .ct td{padding:9px;font-size:11.5px;border-bottom:1px solid rgba(255,255,255,.035);}
  .ct tr:last-child td{border-bottom:none;}
  .ct .you-row td{color:${T.green};}
  .bar-w{width:100%;height:5px;background:${T.bg};border-radius:3px;overflow:hidden;}
  .bar-f{height:100%;border-radius:3px;transition:width .5s;}
  .bar-f.p{background:${T.primary};}
  .bar-f.a{background:${T.accent};}
  .bar-f.m{background:${T.muted};}
  .bar-f.g{background:${T.green};}

  /* MODALS */
  .overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);backdrop-filter:blur(3px);z-index:200;display:flex;align-items:center;justify-content:center;animation:fi .18s;}
  @keyframes fi{from{opacity:0;}to{opacity:1;}}
  .modal{background:${T.surface};border:1px solid ${T.border};border-radius:14px;width:500px;max-height:82vh;overflow-y:auto;animation:su .22s cubic-bezier(.34,1.56,.64,1);}
  @keyframes su{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
  .m-top{padding:20px 22px 14px;display:flex;align-items:flex-start;justify-content:space-between;}
  .m-title{font-family:'Syne',sans-serif;font-weight:700;font-size:15px;}
  .m-sub{font-size:10.5px;color:${T.muted};margin-top:2px;}
  .m-close{width:26px;height:26px;border-radius:6px;border:1px solid ${T.border};background:transparent;color:${T.muted};cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:15px;transition:.12s;}
  .m-close:hover{background:${T.bg};color:${T.text};}
  .m-body{padding:0 22px 18px;}
  .m-sec{margin-bottom:16px;}
  .m-sec-l{font-size:9.5px;color:${T.muted};text-transform:uppercase;letter-spacing:.6px;font-weight:500;margin-bottom:7px;}
  .m-block{background:${T.bg};border:1px solid ${T.border};border-radius:8px;padding:12px 14px;font-size:12px;line-height:1.7;color:${T.text};}
  .cit-item{display:flex;align-items:center;gap:7px;padding:7px 9px;background:${T.bg};border:1px solid ${T.border};border-radius:6px;margin-bottom:5px;}
  .cit-n{width:18px;height:18px;border-radius:5px;background:${T.primaryGlow};color:${T.primary};font-size:9px;font-weight:700;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;}
  .cit-url{font-size:10px;color:${T.primary};text-decoration:none;}
  .cit-url:hover{text-decoration:underline;}
  .chk-item{display:flex;align-items:center;gap:7px;font-size:11px;margin-bottom:5px;cursor:pointer;}
  .chk-box{width:16px;height:16px;border-radius:4px;border:1.5px solid ${T.border};display:flex;align-items:center;justify-content:center;transition:.15s;flex-shrink:0;}
  .chk-box.on{background:${T.green};border-color:${T.green};}
  .m-acts{display:flex;gap:8px;justify-content:flex-end;padding:14px 22px 18px;border-top:1px solid ${T.border};}
  .btn-m{padding:7px 16px;border-radius:7px;font-size:11.5px;font-weight:600;border:none;cursor:pointer;transition:all .15s;font-family:'DM Sans',sans-serif;}
  .btn-m.danger{background:rgba(239,68,68,.1);color:${T.red};border:1px solid rgba(239,68,68,.2);}
  .btn-m.danger:hover{background:rgba(239,68,68,.2);}
  .btn-m.sec{background:${T.bg};color:${T.muted};border:1px solid ${T.border};}
  .btn-m.sec:hover{border-color:${T.primary};color:${T.text};}
  .btn-m.ok{background:${T.green};color:#fff;box-shadow:0 2px 10px rgba(34,197,94,.25);}
  .btn-m.ok:hover{background:#16a34a;}
  .btn-m.ok:disabled{opacity:.4;cursor:not-allowed;}

  /* GENERATE MODAL SPECIFIC */
  .form-row{margin-bottom:14px;}
  .form-label{font-size:10px;color:${T.muted};text-transform:uppercase;letter-spacing:.6px;font-weight:500;margin-bottom:6px;display:block;}
  .form-input{width:100%;padding:9px 12px;background:${T.bg};border:1px solid ${T.border};border-radius:8px;color:${T.text};font-size:12px;font-family:'DM Sans',sans-serif;outline:none;transition:border-color .15s;}
  .form-input:focus{border-color:${T.primary};}
  .form-input::placeholder{color:${T.muted};}
  .chip-row{display:flex;flex-wrap:wrap;gap:6px;}
  .chip{padding:6px 12px;border-radius:20px;font-size:11px;font-weight:500;cursor:pointer;transition:all .15s;border:1px solid ${T.border};background:${T.bg};color:${T.muted};font-family:'DM Sans',sans-serif;}
  .chip:hover{border-color:${T.primary};color:${T.primary};}
  .chip.on{background:${T.primaryGlow};border-color:${T.primary};color:${T.primary};}
  .toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:${T.green};color:#fff;padding:10px 22px;border-radius:8px;font-size:12px;font-weight:500;z-index:300;box-shadow:0 4px 16px rgba(34,197,94,.3);animation:toastIn .25s cubic-bezier(.34,1.56,.64,1) forwards, toastOut .3s .8s forwards;}
  @keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(20px);}to{opacity:1;transform:translateX(-50%) translateY(0);}}
  @keyframes toastOut{to{opacity:0;transform:translateX(-50%) translateY(20px);}}

  /* PIPELINE PAGE */
  .pipe-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:18px;}
  .pstat{background:${T.surface};border:1px solid ${T.border};border-radius:10px;padding:14px 16px;text-align:center;}
  .pstat-val{font-family:'Syne',sans-serif;font-size:20px;font-weight:700;color:${T.primary};}
  .pstat-l{font-size:9.5px;color:${T.muted};text-transform:uppercase;letter-spacing:.5px;margin-top:3px;}
  .pipe-detail{display:grid;grid-template-columns:1.2fr 0.8fr;gap:14px;}
  .processing-card{background:${T.bg};border:1px solid ${T.border};border-radius:10px;padding:16px 18px;}
  .proc-header{display:flex;align-items:center;gap:10px;margin-bottom:12px;}
  .proc-dot{width:8px;height:8px;border-radius:50%;background:${T.primary};animation:pulse 1.5s infinite;}
  .proc-title{font-size:12px;font-weight:600;color:${T.text};}
  .proc-stage{font-size:10px;color:${T.muted};margin-top:2px;}
  .queued-list-item{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:7px;background:${T.surface};border:1px solid ${T.border};margin-bottom:5px;font-size:11px;color:${T.text};}
  .queued-list-item:last-child{margin-bottom:0;}
  .q-num{width:20px;height:20px;border-radius:5px;background:${T.bg};border:1px solid ${T.border};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:${T.muted};font-family:'Syne',sans-serif;}

  /* CONTENT PAGE */
  .content-toolbar{display:flex;align-items:center;gap:10px;margin-bottom:14px;}
  .search-box{flex:1;max-width:260px;padding:8px 12px 8px 34px;background:${T.bg};border:1px solid ${T.border};border-radius:8px;color:${T.text};font-size:11.5px;font-family:'DM Sans',sans-serif;outline:none;transition:border-color .15s;background-image:url("data:image/svg+xml,%3Csvg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%237B82A0' stroke-width='2' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cline x1='21' y1='21' x2='16.65' y2='16.65'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:11px center;}
  .search-box:focus{border-color:${T.primary};}
  .search-box::placeholder{color:${T.muted};}
  .content-list-item{display:flex;align-items:center;gap:12px;padding:11px 14px;background:${T.bg};border:1px solid ${T.border};border-radius:9px;margin-bottom:6px;transition:border-color .15s;cursor:pointer;}
  .content-list-item:hover{border-color:${T.primary};}
  .content-list-item:last-child{margin-bottom:0;}
  .cli-ico{width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;}
  .cli-ico.FAQ{background:rgba(31,54,211,.12);}
  .cli-ico.Blog{background:rgba(242,101,34,.12);}
  .cli-ico.Audit{background:rgba(234,171,0,.12);}
  .cli-ico.Entity{background:rgba(34,197,94,.12);}
  .cli-ico.Best{background:rgba(139,92,246,.12);}
  .cli-meta{flex:1;min-width:0;}
  .cli-title{font-size:12px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .cli-info{font-size:10px;color:${T.muted};margin-top:2px;}
  .cli-right{display:flex;align-items:center;gap:8px;flex-shrink:0;}

  /* CALENDAR PAGE */
  .cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:1px;background:${T.border};border-radius:10px;overflow:hidden;border:1px solid ${T.border};}
  .cal-day-h{background:${T.surface};padding:8px 0;text-align:center;font-size:9.5px;color:${T.muted};text-transform:uppercase;letter-spacing:.5px;font-weight:500;}
  .cal-cell{background:${T.bg};min-height:90px;padding:7px;position:relative;}
  .cal-cell.today{background:rgba(31,54,211,.06);}
  .cal-cell.dimmed{opacity:.3;}
  .cal-num{font-size:11px;font-weight:600;color:${T.muted};margin-bottom:4px;}
  .cal-num.today{color:${T.primary};}
  .cal-evt{padding:3px 6px;border-radius:4px;font-size:8.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:2px;line-height:1.4;}
  .cal-evt.scheduled{background:rgba(31,54,211,.15);color:${T.primary};}
  .cal-evt.published{background:rgba(34,197,94,.15);color:${T.green};}
  .cal-evt.draft{background:rgba(234,171,0,.12);color:${T.yellow};}
  .cal-legend{display:flex;gap:14px;margin-top:10px;}
  .cal-legend-item{display:flex;align-items:center;gap:5px;font-size:10px;color:${T.muted};}
  .cal-legend-dot{width:8px;height:8px;border-radius:2px;}

  /* SETTINGS PAGE */
  .settings-grid{display:grid;grid-template-columns:180px 1fr;gap:18px;}
  .settings-nav{display:flex;flex-direction:column;gap:3px;}
  .s-nav-item{padding:8px 12px;border-radius:7px;font-size:12px;cursor:pointer;transition:all .15s;color:${T.muted};font-weight:500;}
  .s-nav-item:hover{background:${T.surfaceHover};color:${T.text};}
  .s-nav-item.act{background:${T.primaryGlow};color:${T.primary};}
  .settings-content{display:flex;flex-direction:column;gap:12px;}
  .settings-section{background:${T.surface};border:1px solid ${T.border};border-radius:10px;overflow:hidden;}
  .settings-section-title{padding:12px 18px;border-bottom:1px solid ${T.border};font-family:'Syne',sans-serif;font-size:12px;font-weight:600;color:${T.text};}
  .setting-row{display:flex;align-items:center;justify-content:space-between;padding:12px 18px;border-bottom:1px solid rgba(255,255,255,.04);}
  .setting-row:last-child{border-bottom:none;}
  .setting-info{flex:1;}
  .setting-label{font-size:12px;color:${T.text};font-weight:500;}
  .setting-desc{font-size:10px;color:${T.muted};margin-top:2px;}
  .toggle{width:38px;height:21px;border-radius:11px;background:${T.bg};border:1px solid ${T.border};position:relative;cursor:pointer;transition:all .2s;flex-shrink:0;}
  .toggle.on{background:${T.primary};border-color:${T.primary};}
  .toggle::after{content:'';position:absolute;top:2px;left:2px;width:15px;height:15px;border-radius:50%;background:#fff;transition:all .2s;box-shadow:0 1px 3px rgba(0,0,0,.2);}
  .toggle.on::after{left:19px;}
  .select-wrap{position:relative;}
  .sel{padding:6px 30px 6px 10px;background:${T.bg};border:1px solid ${T.border};border-radius:7px;color:${T.text};font-size:11px;font-family:'DM Sans',sans-serif;appearance:none;cursor:pointer;outline:none;min-width:130px;}
  .sel:focus{border-color:${T.primary};}
  .sel option{background:${T.surface};color:${T.text};}
`;

// ─── ICONS ────────────────────────────────────────────────────
const Ico = {
  dashboard: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  pipeline: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>,
  content: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  calendar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  competitors: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  settings: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  trending: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  traffic: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  ctr: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  leads: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
};

// ─── MAIN APP ─────────────────────────────────────────────────
export default function App() {
  const [nav, setNav] = useState(0);
  const [lang, setLang] = useState("EN");
  const [showReview, setShowReview] = useState(false);
  const [showGenerate, setShowGenerate] = useState(false);
  const [pipeStep, setPipeStep] = useState(5);
  const [pipeTab, setPipeTab] = useState(0);
  const [toast, setToast] = useState(null); // { msg, type: "ok"|"warn"|"info" }
  const [settingsTab, setSettingsTab] = useState(0);
  const [contentFilter, setContentFilter] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [calView, setCalView] = useState(0);

  // Settings toggles state
  const [toggles, setToggles] = useState({
    humanReview: true, complianceCheck: true, autoRefresh: true,
    cmsExport: true, gsc: true, ga: false,
    emailAlerts: true, rankingDrops: true, perfReports: true,
  });

  const L = i18n[lang];

  // Pipeline animation
  useEffect(() => {
    const iv = setInterval(() => setPipeStep(s => (s >= 7 ? 0 : s + 1)), 2200);
    return () => clearInterval(iv);
  }, []);

  // Toast auto dismiss
  useEffect(() => {
    if (toast) { const t = setTimeout(() => setToast(null), 2200); return () => clearTimeout(t); }
  }, [toast]);

  const toggleSetting = (key) => setToggles(prev => ({ ...prev, [key]: !prev[key] }));

  const navItems = [
    { icon: Ico.dashboard, label: L.navDashboard },
    { icon: Ico.pipeline, label: L.navPipeline },
    { icon: Ico.content, label: L.navContent },
    { icon: Ico.calendar, label: L.navCalendar },
    { icon: Ico.competitors, label: L.navCompetitors },
    { icon: Ico.settings, label: L.navSettings },
  ];

  const competitors = [
    { name: L.compYou, rank: 1, auth: 72, snip: 12, traffic: 4200, isYou: true },
    { name: L.compFC, rank: 3, auth: 58, snip: 4, traffic: 2800 },
    { name: L.compIBO, rank: 7, auth: 44, snip: 2, traffic: 1200 },
    { name: L.compWTS, rank: 12, auth: 31, snip: 1, traffic: 680 },
  ];

  const queueItems = [
    { type: "faq", ico: "❓", name: L.qFaq, sub: L.qFaqSub, status: "review", statusL: L.statusReview },
    { type: "blog", ico: "📝", name: L.qBlog, sub: L.qBlogSub, status: "generated", statusL: L.statusGenerated },
    { type: "audit", ico: "🔍", name: L.qAudit, sub: L.qAuditSub, status: "approved", statusL: L.statusApproved },
    { type: "entity", ico: "🏢", name: L.qEntity, sub: L.qEntitySub, status: "approved", statusL: L.statusApproved },
    { type: "best", ico: "💡", name: L.qBest, sub: L.qBestSub, status: "pending", statusL: L.statusPending },
  ];

  // ─── REVIEW MODAL ───────────────────────────────────────────
  function ReviewModal() {
    const [checks, setChecks] = useState([true, true, false, false]);
    const allOn = checks.every(Boolean);
    const labels = [L.checkCitation, L.checkFabricated, L.checkRegulatory, L.checkBilingual];
    return (
      <div className="overlay" onClick={() => setShowReview(false)}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div className="m-top">
            <div><div className="m-title">{L.reviewTitle}</div><div className="m-sub">{L.reviewType}</div></div>
            <button className="m-close" onClick={() => setShowReview(false)}>✕</button>
          </div>
          <div className="m-body">
            <div className="m-sec">
              <div className="m-sec-l">{L.reviewGenContent}</div>
              <div className="m-block">{L.reviewText}</div>
            </div>
            <div className="m-sec">
              <div className="m-sec-l">{L.reviewCitations}</div>
              {[{ n: 1, url: "takumiaix.com/islamic-banking-overview" }, { n: 2, url: "central-bank.ae/sharia-guidelines-2025.pdf" }, { n: 3, url: "takumiaix.com/products/murabaha" }].map((c, i) => (
                <div className="cit-item" key={i}><div className="cit-n">{c.n}</div><a className="cit-url" href="#">{c.url}</a></div>
              ))}
            </div>
            <div className="m-sec">
              <div className="m-sec-l">{L.reviewChecklist}</div>
              {labels.map((lbl, i) => (
                <div className="chk-item" key={i} onClick={() => setChecks(c => c.map((v, idx) => idx === i ? !v : v))}>
                  <div className={`chk-box ${checks[i] ? "on" : ""}`}>{checks[i] && Ico.check}</div>
                  <span style={{ color: checks[i] ? T.text : T.muted }}>{lbl}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="m-acts">
            <button className="btn-m danger" onClick={() => { setShowReview(false); setToast({ msg: lang === "AR" ? "تم إرسال طلب المراجعة للكاتب" : "Revision requested — sent back to writer", type: "warn" }); }}>{L.btnRequestRevision}</button>
            <button className="btn-m sec" onClick={() => { setShowReview(false); setToast({ msg: lang === "AR" ? "تم حفظ المسودة بنجاح" : "Draft saved successfully", type: "info" }); }}>{L.btnSaveDraft}</button>
            <button className="btn-m ok" disabled={!allOn} onClick={() => { setShowReview(false); setToast({ msg: lang === "AR" ? "تم الموافقة والجدولة بنجاح!" : "Approved & scheduled for publishing!", type: "ok" }); }}>{L.btnApproveSchedule}</button>
          </div>
        </div>
      </div>
    );
  }

  // ─── GENERATE MODAL ─────────────────────────────────────────
  function GenerateModal() {
    const [selType, setSelType] = useState(0);
    const [selLang, setSelLang] = useState(2);
    const [selMode, setSelMode] = useState(0);
    const [topic, setTopic] = useState("");
    const types = [L.genTypeFaq, L.genTypeBlog, L.genTypeAudit, L.genTypeBest, L.genTypeEntity];
    const langs = [L.genLangEn, L.genLangAr, L.genLangBoth];
    const modes = [L.genModeInternal, L.genModeOnline, L.genModeHybrid];
    return (
      <div className="overlay" onClick={() => setShowGenerate(false)}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div className="m-top">
            <div><div className="m-title">{L.genTitle}</div></div>
            <button className="m-close" onClick={() => setShowGenerate(false)}>✕</button>
          </div>
          <div className="m-body">
            <div className="form-row">
              <label className="form-label">{L.genType}</label>
              <div className="chip-row">{types.map((t, i) => <div className={`chip ${selType === i ? "on" : ""}`} key={i} onClick={() => setSelType(i)}>{t}</div>)}</div>
            </div>
            <div className="form-row">
              <label className="form-label">{L.genTopic}</label>
              <input className="form-input" placeholder={L.genTopicPlaceholder} value={topic} onChange={e => setTopic(e.target.value)} />
            </div>
            <div className="form-row">
              <label className="form-label">{L.genLang}</label>
              <div className="chip-row">{langs.map((l, i) => <div className={`chip ${selLang === i ? "on" : ""}`} key={i} onClick={() => setSelLang(i)}>{l}</div>)}</div>
            </div>
            <div className="form-row">
              <label className="form-label">{L.genMode}</label>
              <div className="chip-row">{modes.map((m, i) => <div className={`chip ${selMode === i ? "on" : ""}`} key={i} onClick={() => setSelMode(i)}>{m}</div>)}</div>
            </div>
          </div>
          <div className="m-acts">
            <button className="btn-m sec" onClick={() => setShowGenerate(false)}>{L.btnCancel}</button>
            <button className="btn-m ok" onClick={() => { setShowGenerate(false); setToast({ msg: lang === "AR" ? "تم قبول المحتوى وإضافته للقائمة!" : "Content queued — RAG pipeline started!", type: "ok" }); }}>{L.btnGenerate2}</button>
          </div>
        </div>
      </div>
    );
  }

  // ─── PAGES ──────────────────────────────────────────────────
  // Dashboard
  function Dashboard() {
    const kpis = [
      { label: L.kpiRank, val: L.kpiRankVal, chg: L.kpiRankChg, type: "blue", icon: Ico.trending },
      { label: L.kpiTraffic, val: L.kpiTrafficVal, chg: L.kpiTrafficChg, type: "orange", icon: Ico.traffic },
      { label: L.kpiCTR, val: L.kpiCTRVal, chg: L.kpiCTRChg, type: "green", icon: Ico.ctr },
      { label: L.kpiLeads, val: L.kpiLeadsVal, chg: L.kpiLeadsChg, type: "red", icon: Ico.leads },
    ];
    return (
      <>
        <div className="kpi-row">
          {kpis.map((k, i) => (
            <div className={`kc ${k.type}`} key={i}>
              <div className="kc-top"><span className="kc-label">{k.label}</span><div className={`kc-icon ${k.type}`}>{k.icon}</div></div>
              <div className="kc-val">{k.val}</div>
              <div className="kc-chg">▲ {k.chg}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 16 }}>
          {/* Left col */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="panel">
              <div className="ph2">
                <span className="ph2-t"><span className="dot" style={{ background: T.primary }} />{L.ragPipelineLive}</span>
                <div className="tab-row">{[L.tabAll, L.tabActive, L.tabQueued].map((t, i) => <button className={`tab ${pipeTab === i ? "act" : ""}`} key={i} onClick={() => setPipeTab(i)}>{t}</button>)}</div>
              </div>
              <div className="pipe-steps">
                {L.pipeLabels.map((lbl, i) => {
                  const st = i < pipeStep ? "done" : i === pipeStep ? "act" : "idle";
                  return (
                    <div className="ps" key={i}>
                      <div className={`ps-c ${st}`}>{st === "done" ? Ico.check : <span style={{ color: st === "act" ? "#fff" : T.muted, fontWeight: 700, fontSize: 11, fontFamily: "'Syne',sans-serif" }}>{i + 1}</span>}</div>
                      <span className="ps-l">{lbl}</span>
                      {i < L.pipeLabels.length - 1 && <div className={`ps-conn ${st === "done" ? "done" : st === "act" ? "act" : ""}`} />}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="panel" style={{ flex: 1 }}>
              <div className="ph2">
                <span className="ph2-t"><span className="dot" style={{ background: T.accent }} />{L.contentQueue}</span>
                <button className="btn primary" onClick={() => setShowGenerate(true)}>{L.btnGenerate}</button>
              </div>
              <div className="pb">
                {queueItems.map((item, i) => (
                  <div className="qi" key={i} onClick={() => {
                    if (item.status === "review") setShowReview(true);
                    else if (item.status === "generated") setToast({ msg: lang === "AR" ? `"${item.name}" جاهز للمراجعة البشرية` : `"${item.name}" ready for human review`, type: "info" });
                    else if (item.status === "approved") setToast({ msg: lang === "AR" ? `"${item.name}" معتمد ومجدول للنشر` : `"${item.name}" approved & scheduled`, type: "ok" });
                    else if (item.status === "pending") setToast({ msg: lang === "AR" ? `"${item.name}" في الانتظار — يعتمد على البحث الأولي` : `"${item.name}" pending — awaiting initial research`, type: "warn" });
                  }}>
                    <div className={`qi-ico ${item.type}`}>{item.ico}</div>
                    <div className="qi-meta"><div className="qi-name">{item.name}</div><div className="qi-sub">{item.sub}</div></div>
                    <span className={`sp2 ${item.status}`}>{item.statusL}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Right col - Competitors */}
          <div className="panel" style={{ display: "flex", flexDirection: "column" }}>
            <div className="ph2">
              <span className="ph2-t"><span className="dot" style={{ background: T.green }} />{L.competitorAnalysis}</span>
              <button className="btn ghost" onClick={() => setToast({ msg: lang === "AR" ? "تم تصدير بيانات المنافسين كملف CSV" : "Competitor data exported as CSV", type: "info" })}>{L.btnExport}</button>
            </div>
            <div className="pb" style={{ flex: 1, overflowY: "auto" }}>
              <table className="ct">
                <thead><tr><th>{L.colCompetitor}</th><th>{L.colRank}</th><th>{L.colAuthority}</th><th>{L.colSnippets}</th><th>{L.colTraffic}</th></tr></thead>
                <tbody>
                  {competitors.map((c, i) => (
                    <tr key={i} className={c.isYou ? "you-row" : ""}>
                      <td style={{ fontWeight: 500 }}>{c.name}{c.isYou && <span style={{ fontSize: 8, marginLeft: 5, background: "rgba(34,197,94,.12)", color: T.green, padding: "2px 5px", borderRadius: 8, fontWeight: 700 }}>YOU</span>}</td>
                      <td style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, color: c.isYou ? T.green : T.primary, fontSize: 13 }}>#{c.rank}</td>
                      <td><div style={{ display: "flex", alignItems: "center", gap: 7 }}><div className="bar-w" style={{ width: 60 }}><div className={`bar-f ${c.isYou ? "g" : i === 1 ? "a" : "m"}`} style={{ width: `${(c.auth / 72) * 100}%` }} /></div><span style={{ fontSize: 10, color: T.muted }}>{c.auth}</span></div></td>
                      <td style={{ fontWeight: c.isYou ? 600 : 400 }}>{c.snip}</td>
                      <td style={{ fontWeight: c.isYou ? 600 : 400 }}>{c.traffic.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ padding: "12px 18px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 18 }}>
              {[{ l: L.richSnippets, v: "12", c: T.green }, { l: L.contentGaps, v: "8", c: T.accent }, { l: L.opportunities, v: "23", c: T.primary }].map((s, i) => (
                <div key={i} style={{ flex: 1, textAlign: "center" }}>
                  <div style={{ fontSize: 17, fontFamily: "'Syne',sans-serif", fontWeight: 700, color: s.c }}>{s.v}</div>
                  <div style={{ fontSize: 9, color: T.muted, textTransform: "uppercase", letterSpacing: ".4px", marginTop: 2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

  // Pipeline Page
  function PipelinePage() {
    return (
      <>
        <div className="ph"><div><div className="ph-title">{L.pipePageTitle}</div><div className="ph-sub">{L.pipePageSub}</div></div></div>
        <div className="pipe-stats">
          {[{ v: "1", l: L.pipeCurrentlyProcessing, c: T.primary }, { v: "4", l: L.pipeQueuedItems, c: T.accent }, { v: "47", l: L.pipeTotalGenerated, c: T.green }, { v: "~12s", l: L.pipeAvgTime, c: T.yellow }].map((s, i) => (
            <div className="pstat" key={i}><div className="pstat-val" style={{ color: s.c }}>{s.v}</div><div className="pstat-l">{s.l}</div></div>
          ))}
        </div>
        <div className="panel">
          <div className="ph2"><span className="ph2-t"><span className="dot" style={{ background: T.primary }} />{L.ragPipelineLive}</span></div>
          <div className="pipe-steps">
            {L.pipeLabels.map((lbl, i) => {
              const st = i < pipeStep ? "done" : i === pipeStep ? "act" : "idle";
              return (
                <div className="ps" key={i}>
                  <div className={`ps-c ${st}`}>{st === "done" ? Ico.check : <span style={{ color: st === "act" ? "#fff" : T.muted, fontWeight: 700, fontSize: 11, fontFamily: "'Syne',sans-serif" }}>{i + 1}</span>}</div>
                  <span className="ps-l">{lbl}</span>
                  {i < L.pipeLabels.length - 1 && <div className={`ps-conn ${st === "done" ? "done" : st === "act" ? "act" : ""}`} />}
                </div>
              );
            })}
          </div>
        </div>
        <div className="pipe-detail">
          <div className="panel">
            <div className="ph2"><span className="ph2-t"><span className="dot" style={{ background: T.green }} />{L.pipeCurrentlyProcessing}</span></div>
            <div className="pb">
              <div className="processing-card">
                <div className="proc-header"><div className="proc-dot" /><div><div className="proc-title">{L.pipeProcessingItem}</div><div className="proc-stage">{L.pipeProcessingStage}</div></div></div>
                <div className="pipe-steps" style={{ padding: "12px 0 0" }}>
                  {L.pipeLabels.map((lbl, i) => {
                    const st = i < pipeStep ? "done" : i === pipeStep ? "act" : "idle";
                    return (
                      <div className="ps" key={i}>
                        <div className={`ps-c ${st}`} style={{ width: 28, height: 28 }}>{st === "done" ? Ico.check : <span style={{ color: st === "act" ? "#fff" : T.muted, fontWeight: 700, fontSize: 10, fontFamily: "'Syne',sans-serif" }}>{i + 1}</span>}</div>
                        <span className="ps-l" style={{ fontSize: 7.5 }}>{lbl}</span>
                        {i < L.pipeLabels.length - 1 && <div className={`ps-conn ${st === "done" ? "done" : st === "act" ? "act" : ""}`} style={{ top: 14 }} />}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="panel">
            <div className="ph2"><span className="ph2-t"><span className="dot" style={{ background: T.accent }} />{L.pipeQueuedItems}</span><span style={{ fontSize: 10, color: T.muted }}>{L.pipeQueuedList.length}</span></div>
            <div className="pb">
              {L.pipeQueuedList.map((item, i) => (
                <div className="queued-list-item" key={i}><div className="q-num">{i + 1}</div>{item}</div>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

  // Content Page
  function ContentPage() {
    const typeIcons = { FAQ: "❓", Blog: "📝", Audit: "🔍", Entity: "🏢", Best: "💡" };
    const filtered = L.contentItemsData.filter(item => {
      const matchFilter = contentFilter === "All" || item.type === contentFilter || (contentFilter === "Entity" && item.type === "Entity");
      const matchSearch = searchText === "" || item.title.toLowerCase().includes(searchText.toLowerCase());
      return matchFilter && matchSearch;
    });
    return (
      <>
        <div className="ph">
          <div><div className="ph-title">{L.contentPageTitle}</div><div className="ph-sub">{L.contentPageSub}</div></div>
          <button className="btn primary" onClick={() => setShowGenerate(true)}>{L.btnGenerate}</button>
        </div>
        <div className="content-toolbar">
          <input className="search-box" placeholder={L.contentSearch} value={searchText} onChange={e => setSearchText(e.target.value)} />
          <div className="tab-row">
            {[L.contentFilterAll, L.contentFilterFaq, L.contentFilterBlog, L.contentFilterEntity].map((t, i) => {
              const val = ["All", "FAQ", "Blog", "Entity"][i];
              return <button className={`tab ${contentFilter === val ? "act" : ""}`} key={i} onClick={() => setContentFilter(val)}>{t}</button>;
            })}
          </div>
        </div>
        <div className="panel" style={{ flex: 1 }}>
          <div className="pb">
            {filtered.map((item, i) => (
              <div className="content-list-item" key={i} onClick={() => {
                if (item.status === "review") setShowReview(true);
                else if (item.status === "generated") setToast({ msg: lang === "AR" ? `"${item.title}" جاهز للمراجعة البشرية` : `"${item.title}" ready for human review`, type: "info" });
                else if (item.status === "approved") setToast({ msg: lang === "AR" ? `"${item.title}" — نشر مجدول` : `"${item.title}" — publishing scheduled`, type: "ok" });
                else if (item.status === "pending") setToast({ msg: lang === "AR" ? `"${item.title}" في الانتظار` : `"${item.title}" — pending in queue`, type: "warn" });
              }}>
                <div className={`cli-ico ${item.type}`}>{typeIcons[item.type] || "📄"}</div>
                <div className="cli-meta">
                  <div className="cli-title">{item.title}</div>
                  <div className="cli-info">{item.type} · {item.lang} · {item.words} {lang === "AR" ? "كلمة" : "words"} · {item.date}</div>
                </div>
                <div className="cli-right"><span className={`sp2 ${item.status}`}>{item.status === "review" ? L.statusReview : item.status === "generated" ? L.statusGenerated : item.status === "approved" ? L.statusApproved : L.statusPending}</span></div>
              </div>
            ))}
            {filtered.length === 0 && <div style={{ textAlign: "center", padding: "40px 0", color: T.muted, fontSize: 13 }}>{lang === "AR" ? "لا نتائج" : "No results found"}</div>}
          </div>
        </div>
      </>
    );
  }

  // Calendar Page
  function CalendarPage() {
    const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const daysAr = ["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
    const dayLabels = lang === "AR" ? daysAr : days;
    const cells = [];
    for (let d = 1; d <= 28; d++) cells.push(d);
    return (
      <>
        <div className="ph">
          <div><div className="ph-title">{L.calendarTitle}</div><div className="ph-sub">{L.calendarSub}</div></div>
          <div className="tab-row">{[L.calToday, L.calThisWeek, L.calThisMonth].map((t, i) => <button className={`tab ${calView === i ? "act" : ""}`} key={i} onClick={() => setCalView(i)}>{t}</button>)}</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {/* Legend pills */}
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            {[{ l: L.calScheduled, c: T.primary, bg: "rgba(31,54,211,.12)" }, { l: L.calPublished, c: T.green, bg: "rgba(34,197,94,.12)" }, { l: L.calDrafts, c: T.yellow, bg: "rgba(234,171,0,.12)" }].map((s, i) => (
              <span key={i} style={{ padding: "3px 8px", borderRadius: 12, background: s.bg, color: s.c, fontSize: 9.5, fontWeight: 600 }}>{s.l}</span>
            ))}
          </div>
        </div>
        <div className="cal-grid">
          {dayLabels.map((d, i) => <div className="cal-day-h" key={i}>{d}</div>)}
          {cells.map(d => {
            // Filter: Today=day1 only, ThisWeek=1-7, ThisMonth=all
            const inView = calView === 0 ? d === 1 : calView === 1 ? d <= 7 : true;
            const evt = L.calEvents.find(e => e.day === d);
            const showEvt = evt && inView;
            const isToday = d === 1;
            return (
              <div className={`cal-cell ${isToday ? "today" : ""} ${!inView ? "dimmed" : ""}`} key={d}>
                <div className={`cal-num ${isToday ? "today" : ""}`}>{d}</div>
                {showEvt && <div className={`cal-evt ${evt.type}`} onClick={() => setToast({ msg: lang === "AR" ? `"${evt.title}" مجدول في ${evt.time}` : `"${evt.title}" scheduled for ${evt.time}`, type: "info" })} style={{ cursor: "pointer" }}>{evt.title}<br /><span style={{ opacity: .7 }}>{evt.time}</span></div>}
              </div>
            );
          })}
        </div>
      </>
    );
  }

  // Competitors Page
  function CompetitorsPage() {
    return (
      <>
        <div className="ph">
          <div><div className="ph-title">{L.navCompetitors}</div><div className="ph-sub">{lang === "AR" ? "تحليل شامل لمنافسيك في نتائج البحث" : "Comprehensive analysis of your search competitors"}</div></div>
          <button className="btn ghost" onClick={() => setToast({ msg: lang === "AR" ? "تم تصدير التقرير الكامل كملف CSV" : "Full report exported as CSV", type: "info" })}>{L.btnExport}</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
          {[{ l: L.richSnippets, v: "12", c: T.green, sub: lang === "AR" ? "+3 هذا الأسبوع" : "+3 this week" }, { l: L.contentGaps, v: "8", c: T.accent, sub: lang === "AR" ? "فرص قابلة للاستغلال" : "Actionable opportunities" }, { l: L.opportunities, v: "23", c: T.primary, sub: lang === "AR" ? "كلمات مفتاحية عالية القيمة" : "High-value keywords" }].map((s, i) => (
            <div className="panel" key={i}>
              <div className="pb" style={{ textAlign: "center", padding: "20px 14px" }}>
                <div style={{ fontSize: 28, fontFamily: "'Syne',sans-serif", fontWeight: 700, color: s.c }}>{s.v}</div>
                <div style={{ fontSize: 10, color: T.muted, textTransform: "uppercase", letterSpacing: ".5px", marginTop: 3 }}>{s.l}</div>
                <div style={{ fontSize: 10, color: s.c, marginTop: 4 }}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="panel" style={{ flex: 1 }}>
          <div className="ph2"><span className="ph2-t"><span className="dot" style={{ background: T.green }} />{L.competitorAnalysis}</span></div>
          <div className="pb">
            <table className="ct">
              <thead><tr><th>{L.colCompetitor}</th><th>{L.colRank}</th><th>{L.colAuthority}</th><th>{L.colSnippets}</th><th>{L.colTraffic}</th></tr></thead>
              <tbody>
                {competitors.map((c, i) => (
                  <tr key={i} className={c.isYou ? "you-row" : ""} style={{ cursor: "pointer" }} onClick={() => setToast({ msg: c.isYou ? (lang === "AR" ? "هذا حساب Takumi AIX الخاص بك" : "This is your Takumi AIX account") : (lang === "AR" ? `تحليل "${c.name}" — الترتيب #${c.rank}، السلطة ${c.auth}` : `Analysis of "${c.name}" — Rank #${c.rank}, Authority ${c.auth}`), type: c.isYou ? "ok" : "info" })}>
                    <td style={{ fontWeight: 500 }}>{c.name}{c.isYou && <span style={{ fontSize: 8, marginLeft: 5, background: "rgba(34,197,94,.12)", color: T.green, padding: "2px 5px", borderRadius: 8, fontWeight: 700 }}>YOU</span>}</td>
                    <td style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, color: c.isYou ? T.green : T.primary, fontSize: 13 }}>#{c.rank}</td>
                    <td><div style={{ display: "flex", alignItems: "center", gap: 7 }}><div className="bar-w" style={{ width: 80 }}><div className={`bar-f ${c.isYou ? "g" : i === 1 ? "a" : "m"}`} style={{ width: `${(c.auth / 72) * 100}%` }} /></div><span style={{ fontSize: 10, color: T.muted }}>{c.auth}</span></div></td>
                    <td style={{ fontWeight: c.isYou ? 600 : 400 }}>{c.snip}</td>
                    <td style={{ fontWeight: c.isYou ? 600 : 400 }}>{c.traffic.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  }

  // Settings Page
  function SettingsPage() {
    const sTabs = [L.settingsGeneral, L.settingsPipeline, L.settingsIntegrations, L.settingsNotifications];
    const renderSection = (title, rows) => (
      <div className="settings-section">
        <div className="settings-section-title">{title}</div>
        {rows.map((r, i) => (
          <div className="setting-row" key={i}>
            <div className="setting-info"><div className="setting-label">{r.label}</div>{r.desc && <div className="setting-desc">{r.desc}</div>}</div>
            {r.type === "toggle" ? <div className={`toggle ${toggles[r.key] ? "on" : ""}`} onClick={() => toggleSetting(r.key)} /> :
              r.type === "select" ? <select className="sel" value={r.val} onChange={e => r.onChange(e.target.value)}>{r.options.map((o, j) => <option key={j} value={o.v}>{o.l}</option>)}</select> : null}
          </div>
        ))}
      </div>
    );
    const [defLang, setDefLang] = useState(lang);
    const [resMode, setResMode] = useState("hybrid");
    const [refreshInt, setRefreshInt] = useState("7d");
    const [maxQueue, setMaxQueue] = useState("50");

    const sections = [
      // General
      [
        renderSection(lang === "AR" ? "الإعدادات العامة" : "General Settings", [
          { label: L.settingsDefaultLang, type: "select", val: defLang, onChange: v => { setDefLang(v); setLang(v); }, options: [{ v: "EN", l: "English" }, { v: "AR", l: "العربية" }] },
          { label: L.settingsResearchMode, type: "select", val: resMode, onChange: setResMode, options: [{ v: "internal", l: L.genModeInternal }, { v: "online", l: L.genModeOnline }, { v: "hybrid", l: L.genModeHybrid }] },
          { label: L.settingsAutoRefresh, desc: lang === "AR" ? "تحديث المحتوى القديم تلقائيا" : "Automatically refresh outdated content", type: "toggle", key: "autoRefresh" },
        ]),
      ],
      // Pipeline
      [
        renderSection(lang === "AR" ? "إعدادات خط الإنتاج" : "Pipeline Settings", [
          { label: L.settingsHumanReview, desc: lang === "AR" ? "إلزامي قبل النشر" : "Mandatory before publishing", type: "toggle", key: "humanReview" },
          { label: L.settingsComplianceCheck, desc: lang === "AR" ? "التحقق التلقائي من الاستشهادات" : "Auto-verify citations before review", type: "toggle", key: "complianceCheck" },
          { label: L.settingsRefreshInterval, type: "select", val: refreshInt, onChange: setRefreshInt, options: [{ v: "1d", l: lang === "AR" ? "يوم واحد" : "1 Day" }, { v: "7d", l: lang === "AR" ? "أسبوع واحد" : "1 Week" }, { v: "30d", l: lang === "AR" ? "شهر واحد" : "1 Month" }] },
          { label: L.settingsMaxQueue, type: "select", val: maxQueue, onChange: setMaxQueue, options: [{ v: "10", l: "10" }, { v: "50", l: "50" }, { v: "100", l: "100" }, { v: "unlimited", l: lang === "AR" ? "غير محدود" : "Unlimited" }] },
        ]),
      ],
      // Integrations
      [
        renderSection(lang === "AR" ? "التكاملات" : "Integrations", [
          { label: L.settingsCMSExport, desc: lang === "AR" ? "WordPress, Drupal, Joomla" : "WordPress, Drupal, Joomla", type: "toggle", key: "cmsExport" },
          { label: L.settingsGSCIntegration, desc: lang === "AR" ? "بيانات نتائج البحث الحية" : "Live SERP data via API", type: "toggle", key: "gsc" },
          { label: L.settingsGAIntegration, desc: lang === "AR" ? "تتبع سلوك المستخدم" : "Track user behavior & conversions", type: "toggle", key: "ga" },
        ]),
      ],
      // Notifications
      [
        renderSection(lang === "AR" ? "الإشعارات" : "Notifications", [
          { label: L.settingsEmailAlerts, desc: lang === "AR" ? "تنبيهات فورية عبر البريد" : "Real-time email notifications", type: "toggle", key: "emailAlerts" },
          { label: L.settingsRankingDrops, desc: lang === "AR" ? "تنبيه عند انخفاض الترتيب" : "Alert when rankings drop", type: "toggle", key: "rankingDrops" },
          { label: L.settingsPerformanceReports, desc: lang === "AR" ? "تقرير أسبوعي على البريد" : "Weekly digest via email", type: "toggle", key: "perfReports" },
        ]),
      ],
    ];
    return (
      <>
        <div className="ph"><div><div className="ph-title">{L.settingsTitle}</div><div className="ph-sub">{L.settingsSub}</div></div></div>
        <div className="settings-grid">
          <div className="settings-nav">
            {sTabs.map((t, i) => <div className={`s-nav-item ${settingsTab === i ? "act" : ""}`} key={i} onClick={() => setSettingsTab(i)}>{t}</div>)}
          </div>
          <div className="settings-content">{sections[settingsTab]}</div>
        </div>
      </>
    );
  }

  const pages = [<Dashboard />, <PipelinePage />, <ContentPage />, <CalendarPage />, <CompetitorsPage />, <SettingsPage />];

  return (
    <>
      <style>{globalCss}</style>
      <div className="app-shell">
        {/* Sidebar */}
        <div className="sb">
          <div className="sb-logo" onClick={() => setNav(0)}>DA</div>
          <div className="sb-nav">
            {navItems.map((item, i) => (
              <div className={`ni ${nav === i ? "act" : ""}`} key={i} onClick={() => setNav(i)}>
                {item.icon}
                <span className="tooltip">{item.label}</span>
              </div>
            ))}
          </div>
          <div className="sb-bot"><div className="avatar" title="Salman">S</div></div>
        </div>
        {/* Main */}
        <div className="main">
          <div className="tb">
            <div className="tb-l"><span className="tb-title">{L.appTitle}</span><span className="tb-badge">{L.live}</span></div>
            <div className="tb-r">
              <div className="status-wrap"><div className="sdot" /><span className="slabel">{L.systemOnline}</span></div>
              <div className="lang-wrap">
                <button className={`lang-btn ${lang === "EN" ? "act" : ""}`} onClick={() => setLang("EN")}>EN</button>
                <button className={`lang-btn ${lang === "AR" ? "act" : ""}`} onClick={() => setLang("AR")}>العربية</button>
              </div>
            </div>
          </div>
          <div className="page">{pages[nav]}</div>
        </div>
      </div>
      {/* Modals */}
      {showReview && <ReviewModal />}
      {showGenerate && <GenerateModal />}
      {/* Toast */}
      {toast && <div className="toast" style={{
        background: toast.type === "ok" ? T.green : toast.type === "warn" ? T.accent : T.primary,
        boxShadow: toast.type === "ok" ? "0 4px 16px rgba(34,197,94,.3)" : toast.type === "warn" ? "0 4px 16px rgba(242,101,34,.3)" : "0 4px 16px rgba(31,54,211,.3)"
      }}>{toast.msg}</div>}
    </>
  );
}
