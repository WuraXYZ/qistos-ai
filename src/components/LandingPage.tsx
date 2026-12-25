"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Languages,
  Lock,
  Plug,
  Scale,
  Sparkles,
  Terminal,
  UserCheck,
  X,
  Building2,
  Landmark,
  Briefcase,
  Truck,
  Repeat,
  Home,
} from "lucide-react";
import { QistosPrototype } from "./QistosPrototype";
import { CurrencyProvider } from "./CurrencyProvider";

const COPY = {
  en: {
    brand: "Qistos",
    nav: {
      how: "How it works",
      intel: "Intelligence",
      dev: "Developers",
      pricing: "Pricing",
      portal: "Business portal",
      demo: "Book a demo",
    },
    hero: {
      title: "Ethical recovery, built for Islamic finance",
      subtitle:
        "Qistos automates early-warning detection, bilingual WhatsApp restructuring, and Shariah-compliant follow-up—so teams recover cash flow without compounding riba.",
      ctaPrimary: "Book a demo",
      ctaSecondary: "Open full demo",
      trustLead: "Designed for",
      trustItems: [
        "AAOIFI SS No. 3 & 8",
        "0% Compounding Riba",
        "Arabic & English Native",
      ],
    },
    how: {
      eyebrow: "How ethical recovery works",
      title: "Built for Shariah compliance from the first message.",
      subtitle:
        "Conventional collections break in Islamic finance because they rely on compounding penalties and pressure scripts. Qistos replaces them with calm, structured resolution.",
      pillars: [
        {
          title: "Connect your systems",
          body: "Ingest overdue Murabaha, Ijarah, and B2B invoices automatically from your ERP, core banking, or Claims API—no spreadsheets sent by hand.",
        },
        {
          title: "Right channel & language",
          body: "Tailor Arabic or English outreach across WhatsApp, SMS, email, and voice based on tenure, payment history, and preferred timing.",
        },
        {
          title: "A zero-riba plan that fits",
          body: "Offer self-serve payment links and installment resets locked at the original price. Ta'widh stays capped at actual cost; Gharamah routes to charity.",
        },
        {
          title: "A person when it matters",
          body: "Genuine hardship (Inzar ila Maysarah) pauses reminders immediately. Suspected willful delay (Mumatil) escalates to caseworkers with full context.",
        },
      ],
    },
    intel: {
      eyebrow: "Qistos Intelligence",
      title: "AI spots the signal. Your team makes the call.",
      subtitle:
        "Qistos monitors tenure, late-payment drift, and incoming replies—then proposes one concrete Shariah-checked action. Nothing high-stakes reaches a customer without an explicit Approve or Reject.",
      link: "Open the business portal",
      signalBadge: "Human Approval Required",
      cardTitle: "38-month clean SME client showing 14-day payment drift",
      cardBody:
        "Al-Noor Cold Chain WLL requested a 3-month split after a verified Hamad Port clearance delay. Recommended mitigation: lock the original Murabaha price (0% compounding fee) and send a bilingual confirmation link.",
      fiqhLabel: "Fiqh reference:",
      fiqhText:
        "AAOIFI Shariah Standard No. 8 §5/6 — Rescheduling without increasing the locked Murabaha price.",
      approve: "Approve & send",
      reject: "Reject",
      approvedMsg: "Approved — WhatsApp offer queued and hash-logged to audit trail.",
      rejectedMsg: "Rejected — Held back for manual officer follow-up.",
      reset: "Reset",
    },
    dev: {
      eyebrow: "Developer Surface",
      title: "Claims API and MCP server out of the box.",
      subtitle:
        "Submit single or batch Murabaha receivables over REST, or connect internal assistants via Model Context Protocol (MCP).",
      cta: "Test live API & MCP",
    },
    pricing: {
      eyebrow: "Pricing",
      title: "No fixed costs to get started.",
      subtitle:
        "Run a controlled 30-day pilot with zero upfront software licensing. Revenue aligns strictly with recovered principal—never late penalties or Gharamah.",
      cards: [
        {
          label: "Setup fee",
          value: "QAR 0",
          desc: "Connect your ledger or upload a pilot batch of overdue invoices at no cost.",
        },
        {
          label: "Subscription fee",
          value: "QAR 0",
          desc: "No recurring seat fee while we prove recovery lift and DSO reduction together.",
        },
        {
          label: "Per-case submission",
          value: "QAR 0",
          desc: "Submit Murabaha, Ijarah, or B2B trade claims freely—pay only on results.",
        },
      ],
    },
    industries: {
      title: "Tailored for Shariah-first teams",
      items: [
        "Islamic Banks",
        "Murabaha SMEs",
        "Microfinance",
        "Halal B2B Trade",
        "Ijarah Leasing",
        "Takaful & Plans",
      ],
    },
    cta: {
      title: "Recover cash flow without compromising Shariah.",
      subtitle:
        "Launching pilots across Qatar and WANA. Book a 20-minute walkthrough or explore the full business portal now.",
      primary: "Book a demo",
      secondary: "Open business portal",
    },
    footer: {
      tagline: "Shariah-Compliant Receivables & Restructuring",
      portal: "Business portal",
      api: "API & MCP",
      demo: "Book a demo",
      city: "Doha, Qatar",
    },
    modal: {
      eyebrow: "Qistos Demo",
      title: "Book a walkthrough",
      subtitle: "See how Qistos plugs into your Murabaha or B2B receivables workflow in 20 minutes.",
      name: "Full name",
      email: "Work email",
      company: "Institution / Company",
      focus: "Portfolio focus",
      notes: "Notes (optional)",
      notesPh: "Monthly overdue volume or ERP stack...",
      submit: "Request demo",
      submitting: "Submitting...",
      openPortal: "Open business portal",
      close: "Close",
      options: [
        "Murabaha SME Lending",
        "Islamic Bank Retail / Auto",
        "Ijarah Leasing",
        "Halal B2B Trade Credit",
        "Islamic Microfinance",
      ],
    },
  },
  ar: {
    brand: "قسطاس",
    nav: {
      how: "كيف يعمل",
      intel: "الذكاء التشغيلي",
      dev: "المطورون",
      pricing: "التسعير",
      portal: "بوابة الأعمال",
      demo: "احجز عرضاً",
    },
    hero: {
      title: "تحصيل أخلاقي صُمّم خصيصاً للتمويل الإسلامي",
      subtitle:
        "يُؤتمت قسطاس رصد مؤشرات التأخر المبكر وإعادة الجدولة عبر واتساب بالعربية والإنجليزية والمتابعة المتوافقة مع الشريعة — دون أي فوائد ربوية مركبة.",
      ctaPrimary: "احجز عرضاً",
      ctaSecondary: "جرّب البوابة",
      trustLead: "متوافق مع",
      trustItems: [
        "معايير أيوفي رقم 3 و 8",
        "0% فوائد ربوية مركبة",
        "العربية والإنجليزية أصلاً",
      ],
    },
    how: {
      eyebrow: "كيف يعمل التحصيل الأخلاقي",
      title: "التزام شرعي مدمج منذ الرسالة الأولى.",
      subtitle:
        "تفشل أساليب التحصيل التقليدية في التمويل الإسلامي لاعتمادها على الغرامات المركبة والضغط. يستبدلها قسطاس بتسوية هادئة ومنظمة.",
      pillars: [
        {
          title: "اربط أنظمتك بسهولة",
          body: "استورد فواتير المرابحة والإجارة والتمويل التجاري تلقائياً من نظام ERP أو الواجهة البرمجية دون جداول يدوية.",
        },
        {
          title: "القناة واللغة المناسبة",
          body: "خصص رسائل العربية أو الإنجليزية عبر واتساب والرسائل النصية والبريد والصوت بناءً على تاريخ العميل وسلوك السداد.",
        },
        {
          title: "خطة بدون ربا تناسب العميل",
          body: "وفّر روابط سداد ذاتية وخيارات تقسيط بسعر العقد الأصلي. يبقى التعويض بحد التكلفة الفعلية وتُوجّه الغرامات للخير.",
        },
        {
          title: "الإنسان عندما يهم الأمر",
          body: "يُوقف الإعسار الحقيقي (الإنظار إلى ميسرة) التذكيرات فوراً، بينما تُحال حالات المماطلة المحتملة للموظف المختص بكامل السياق.",
        },
      ],
    },
    intel: {
      eyebrow: "ذكاء قسطاس",
      title: "الذكاء يرصد المؤشر. وفريقك يتخذ القرار.",
      subtitle:
        "يراقب قسطاس انتظام السداد والردود الواردة ثم يقترح إجراءً واحداً مدققاً شرعياً. لا تُرسل أي رسالة حساسة للعميل قبل الموافقة الصريحة.",
      link: "افتح بوابة الأعمال",
      signalBadge: "بانتظار موافقة الموظف",
      cardTitle: "عميل منتظم منذ 38 شهراً يظهر تأخراً لمدة 14 يوماً",
      cardBody:
        "طلبت شركة النور لسلاسل التبريد تقسيم القسط على 3 أشهر بعد تأخر شحنة في ميناء حمد. الإجراء المقترح: تثبيت سعر المرابحة الأصلي (0% رسوم مركبة) وإرسال رابط تأكيد ثنائي اللغة.",
      fiqhLabel: "المرجع الفقهي:",
      fiqhText: "معيار أيوفي الشرعي رقم 8 (5/6) — إعادة الجدولة دون زيادة في ثمن المرابحة المثبت.",
      approve: "اعتماد وإرسال",
      reject: "رفض",
      approvedMsg: "تم الاعتماد — أُدرج عرض واتساب ووُثّق في سجل التدقيق المشفر.",
      rejectedMsg: "تم الرفض — أُبقي الملف للمتابعة اليدوية.",
      reset: "إعادة",
    },
    dev: {
      eyebrow: "واجهة المطورين",
      title: "واجهة Claims API وخادم MCP جاهزان.",
      subtitle:
        "أرسل مطالبات المرابحة الفردية أو الجماعية عبر REST، أو اربط مساعدي فريقك الداخليين عبر بروتوكول MCP.",
      cta: "اختبر API و MCP الآن",
    },
    pricing: {
      eyebrow: "التسعير",
      title: "بدون تكاليف ثابتة للبدء.",
      subtitle:
        "نفّذ تجربة عملية لمدة 30 يوماً دون رسوم ترخيص مسبقة. يرتبط نموذج الإيراد بأصل المبلغ المسترد فقط — لا بالغرمات أبداً.",
      cards: [
        {
          label: "رسوم التأسيس",
          value: "0 ر.ق",
          desc: "اربط دفاترك أو ارفع دفعة تجريبية من الفواتير المتأخرة دون أي تكلفة.",
        },
        {
          label: "رسوم الاشتراك",
          value: "0 ر.ق",
          desc: "لا توجد رسوم مقاعد متكررة أثناء إثبات تحسن الاسترداد وخفض أيام التحصيل.",
        },
        {
          label: "تقديم الملف",
          value: "0 ر.ق",
          desc: "أرسل مطالبات المرابحة والإجارة والتجارة بحرية — الدفع على النتائج فقط.",
        },
      ],
    },
    industries: {
      title: "مصمم لفرق التمويل المتوافق مع الشريعة",
      items: [
        "البنوك الإسلامية",
        "تمويل المرابحة",
        "التمويل الأصغر",
        "التجارة الحلال B2B",
        "التأجير التمويلي",
        "التكافل والاشتراكات",
      ],
    },
    cta: {
      title: "استرد سيولتك دون التنازل عن أحكام الشريعة.",
      subtitle:
        "نطلق تجارب عملية في قطر والمنطقة. احجز عرضاً لمدة 20 دقيقة أو استكشف بوابة الأعمال الكاملة الآن.",
      primary: "احجز عرضاً",
      secondary: "افتح بوابة الأعمال",
    },
    footer: {
      tagline: "استرداد وإعادة جدولة متوافقة مع الشريعة",
      portal: "بوابة الأعمال",
      api: "API و MCP",
      demo: "احجز عرضاً",
      city: "الدوحة، قطر",
    },
    modal: {
      eyebrow: "عرض قسطاس",
      title: "احجز جولة مباشرة",
      subtitle: "شاهد كيف يندمج قسطاس مع سير عمل المرابحة والذمم المدينة في 20 دقيقة.",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني للعمل",
      company: "المؤسسة / الشركة",
      focus: "نوع المحفظة",
      notes: "ملاحظات (اختياري)",
      notesPh: "حجم المتأخرات الشهري أو نظام ERP...",
      submit: "إرسال الطلب",
      submitting: "جارٍ الإرسال...",
      openPortal: "افتح بوابة الأعمال",
      close: "إغلاق",
      options: [
        "تمويل المرابحة للشركات الصغيرة",
        "تمويل الأفراد / السيارات الإسلامي",
        "التأجير التمويلي (الإجارة)",
        "ائتمان التجارة الحلال B2B",
        "التمويل الأصغر الإسلامي",
      ],
    },
  },
} as const;

export function LandingPage() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [gateDecision, setGateDecision] = useState<"pending" | "approved" | "rejected">("pending");
  const [demoOpen, setDemoOpen] = useState(false);

  // Book a demo form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [portfolioType, setPortfolioType] = useState("Murabaha SME Lending");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const t = COPY[lang];
  const isAr = lang === "ar";
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const openDemo = () => {
    setSubmittedMsg(null);
    setFormError(null);
    setDemoOpen(true);
  };

  const handleBookDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    try {
      const res = await fetch("/api/v1/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, portfolioType, notes }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFormError(json?.error || "Could not submit your request.");
        return;
      }
      setSubmittedMsg(
        isAr
          ? "تم استلام طلبكم — سيتواصل فريقنا خلال 24 ساعة لترتيب العرض المباشر."
          : json.message || "Demo request received. We'll be in touch within 24 hours."
      );
      setName("");
      setEmail("");
      setCompany("");
      setNotes("");
    } catch {
      setFormError(isAr ? "حدث خطأ في الاتصال. حاول مجدداً." : "Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const pillarIcons = [Plug, Languages, Scale, UserCheck];
  const industryIcons = [Landmark, Building2, Briefcase, Truck, Home, Repeat];

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className={`min-h-screen bg-[#f9fbfa] text-[#0f1f1b] ${isAr ? "font-arabic" : ""}`}
    >
      {/* Persistent Fixed Navbar (stays visible on scroll like Audun) */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#101820] font-arabic text-base font-bold text-[#2dd4a7]">
                ق
              </div>
              <span className="text-lg font-semibold tracking-tight text-[#101820]">{t.brand}</span>
            </a>
            <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
              <a href="#how-it-works" className="transition hover:text-[#101820]">{t.nav.how}</a>
              <a href="#intelligence" className="transition hover:text-[#101820]">{t.nav.intel}</a>
              <a href="#developers" className="transition hover:text-[#101820]">{t.nav.dev}</a>
              <a href="#pricing" className="transition hover:text-[#101820]">{t.nav.pricing}</a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/demo"
              className="hidden rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 sm:inline-flex"
            >
              {t.nav.portal}
            </Link>
            <button
              onClick={openDemo}
              className="inline-flex items-center rounded-lg bg-[#2dd4a7] px-4 py-2 text-xs font-semibold text-[#0c1a16] shadow-xs transition hover:bg-[#22c498]"
            >
              {t.nav.demo}
            </button>
            <button
              onClick={() => setLang((l) => (l === "en" ? "ar" : "en"))}
              aria-label="Toggle language"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white"
            >
              <Languages className="h-3.5 w-3.5 text-emerald-700" />
              <span>{lang === "en" ? "العربية" : "EN"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Wrapper with frosted diagonal mint/teal/sage ribbed glass */}
      <div className="relative overflow-hidden border-b border-slate-200/70 pt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, #f8faf9 0%, #eef5f2 24%, #bfeadf 40%, #8cdbc8 48%, #d9efe8 58%, #f6f8f7 76%, #e7f0ed 100%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "repeating-linear-gradient(155deg, rgba(255,255,255,0.65) 0px, rgba(255,255,255,0.65) 28px, rgba(16,185,129,0.06) 28px, rgba(16,185,129,0.06) 54px, rgba(15,23,42,0.03) 54px, rgba(15,23,42,0.03) 62px)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f9fbfa] to-transparent"
        />

        <section className="relative z-10 mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 md:pt-14 md:pb-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-6">
              <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#101820] sm:text-5xl lg:text-[52px]">
                {t.hero.title}
              </h1>
              <p className="max-w-md text-base leading-relaxed text-slate-700 sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={openDemo}
                  className="group inline-flex items-center overflow-hidden rounded-lg bg-[#101820] text-sm font-medium text-white shadow-sm transition hover:bg-[#1a2633]"
                >
                  <span className="px-5 py-3">{t.hero.ctaPrimary}</span>
                  <span className="flex h-11 w-11 items-center justify-center bg-[#2dd4a7] text-[#101820] transition group-hover:bg-[#3ee0b4]">
                    <DirArrow className="h-4 w-4" />
                  </span>
                </button>
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white/80 px-4 py-3 text-sm font-medium text-slate-800 backdrop-blur transition hover:bg-white"
                >
                  {t.hero.ctaSecondary}
                </Link>
              </div>
            </div>

            {/* Right Interactive Tablet/Desktop Prototype (always LTR chrome inside frame) */}
            <div dir="ltr" className="lg:col-span-7">
              <CurrencyProvider>
                <QistosPrototype onBookDemo={openDemo} />
              </CurrencyProvider>

              {/* Customer-facing Trust Row */}
              <div
                dir={isAr ? "rtl" : "ltr"}
                className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 lg:justify-start lg:px-3"
              >
                <span className="text-slate-500">{t.hero.trustLead}</span>
                {t.hero.trustItems.map((item) => (
                  <span key={item} className="font-semibold text-slate-800">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
            {t.how.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
            {t.how.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.how.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.how.pillars.map((item, idx) => {
            const Icon = pillarIcons[idx];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 transition hover:border-emerald-300 hover:shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-[#101820]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Qistos Intelligence */}
      <section id="intelligence" className="border-y border-slate-200/70 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 md:py-24">
          <div className="lg:col-span-5 space-y-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" /> {t.intel.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
              {t.intel.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.intel.subtitle}
            </p>
            <div className="pt-2">
              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
              >
                {t.intel.link} <DirArrow className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#f8faf9] p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-emerald-700">SIGNAL · ACT-901</span>
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
                  {t.intel.signalBadge}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-semibold text-[#101820]">{t.intel.cardTitle}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t.intel.cardBody}</p>

              <div className="mt-4 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs text-slate-700">
                <strong className="text-amber-800">{t.intel.fiqhLabel}</strong> {t.intel.fiqhText}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {gateDecision === "pending" ? (
                  <>
                    <button
                      onClick={() => setGateDecision("approved")}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#101820] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2dd4a7]" /> {t.intel.approve}
                    </button>
                    <button
                      onClick={() => setGateDecision("rejected")}
                      className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                      {t.intel.reject}
                    </button>
                  </>
                ) : (
                  <div className="flex w-full items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900">
                    <span>{gateDecision === "approved" ? `✓ ${t.intel.approvedMsg}` : t.intel.rejectedMsg}</span>
                    <button
                      onClick={() => setGateDecision("pending")}
                      className="underline text-emerald-800 hover:text-emerald-950"
                    >
                      {t.intel.reset}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Developers */}
      <section id="developers" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              <Terminal className="h-3.5 w-3.5" /> {t.dev.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
              {t.dev.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">{t.dev.subtitle}</p>
          </div>
          <Link
            href="/demo"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            {t.dev.cta} <DirArrow className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div dir="ltr" className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl bg-[#101820] p-6 text-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#2dd4a7]">
              <span>POST /api/v1/claims</span>
              <span className="text-slate-400">REST</span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">{`{
  "entityName": "Pearl Solar Trading WLL",
  "contractType": "Murabaha",
  "overdueAmountQAR": 29500,
  "overdueDays": 11,
  "preferredLang": "ar"
}`}</pre>
          </div>

          <div className="overflow-hidden rounded-2xl bg-[#101820] p-6 text-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono text-amber-300">
              <span>POST /api/v1/mcp</span>
              <span className="text-slate-400">JSON-RPC 2.0</span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">{`{
  "method": "tools/call",
  "params": {
    "name": "propose_restructure",
    "arguments": { "overdueAmountQAR": 42500, "months": 3 }
  }
}`}</pre>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-y border-slate-200/70 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">{t.pricing.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
              {t.pricing.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">{t.pricing.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.pricing.cards.map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200/80 bg-[#f9fbfa] p-6">
                <div className="text-xs font-medium text-slate-500">{item.label}</div>
                <div className="mt-2 text-3xl font-semibold tracking-tight text-[#101820]">{item.value}</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-[#101820] sm:text-3xl">
          {t.industries.title}
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {t.industries.items.map((label, idx) => {
            const Icon = industryIcons[idx];
            return (
              <div
                key={label}
                className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-6 text-center"
              >
                <Icon className="h-5 w-5 text-emerald-700" />
                <span className="text-xs font-medium text-slate-700">{label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="rounded-3xl bg-[#101820] px-6 py-14 text-center text-white sm:px-12">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-[#2dd4a7]">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            {t.cta.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">{t.cta.subtitle}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={openDemo}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2dd4a7] px-6 py-3 text-sm font-semibold text-[#101820] transition hover:bg-[#3ee0b4]"
            >
              {t.cta.primary} <DirArrow className="h-4 w-4" />
            </button>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              {t.cta.secondary}
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/70 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-xs text-slate-500 sm:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#101820] font-arabic text-[11px] font-bold text-[#2dd4a7]">
              ق
            </span>
            <span className="font-semibold text-[#101820]">{t.brand}</span>
            <span>·</span>
            <span>{t.footer.tagline}</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/demo" className="hover:text-[#101820]">{t.footer.portal}</Link>
            <a href="#developers" className="hover:text-[#101820]">{t.footer.api}</a>
            <button onClick={openDemo} className="hover:text-[#101820]">{t.footer.demo}</button>
            <span>{t.footer.city}</span>
          </div>
        </div>
      </footer>

      {/* Book a Demo Modal */}
      {demoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101820]/50 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
            <button
              onClick={() => setDemoOpen(false)}
              aria-label="Close modal"
              className={`absolute top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800 ${
                isAr ? "left-4" : "right-4"
              }`}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
              {t.modal.eyebrow}
            </div>
            <h3 className="mt-1 text-xl font-semibold text-[#101820]">{t.modal.title}</h3>
            <p className="mt-1 text-xs text-slate-500">{t.modal.subtitle}</p>

            {submittedMsg ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-700" />
                <p className="mt-2 text-sm font-medium text-emerald-950">{submittedMsg}</p>
                <div className="mt-4 flex justify-center gap-2">
                  <Link
                    href="/demo"
                    className="rounded-lg bg-[#101820] px-4 py-2 text-xs font-semibold text-white"
                  >
                    {t.modal.openPortal}
                  </Link>
                  <button
                    onClick={() => setDemoOpen(false)}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800"
                  >
                    {t.modal.close}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookDemo} className="mt-5 space-y-3.5 text-xs">
                <div>
                  <label className="font-medium text-slate-700">{t.modal.name}</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isAr ? "خالد المنصوري" : "Khalid Al-Mansoori"}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700">{t.modal.email}</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="khalid@company.qa"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700">{t.modal.company}</label>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={isAr ? "شركة النور للتمويل" : "Al-Noor Finance WLL"}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700">{t.modal.focus}</label>
                  <select
                    value={portfolioType}
                    onChange={(e) => setPortfolioType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-emerald-600 focus:outline-none"
                  >
                    {t.modal.options.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-medium text-slate-700">{t.modal.notes}</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.modal.notesPh}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                {formError && <p className="text-xs text-rose-600">{formError}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-[#101820] py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
                >
                  {submitting ? t.modal.submitting : t.modal.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
