"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, ChevronDown, CircleDollarSign, ExternalLink, ImageOff, Languages, Leaf, MapPin, MessageCircle, PackageCheck, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@frontend/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@frontend/components/ui/dialog";
import type { Catalog, FarmSettings, Locale, Vegetable } from "@shared/types";

type StorefrontProps = { catalog: Catalog; isDemo: boolean };

const farmGoogleMapsUrl = "https://www.google.com/maps/@13.622752,100.6285815,7a,89.8y,287.01h,80.24t/data=!3m7!1e1!3m5!1snbTI7JxtQbzPn8jqUR91IQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D9.759880096783547%26panoid%3DnbTI7JxtQbzPn8jqUR91IQ%26yaw%3D287.00702712922214!7i16384!8i8192?entry=ttu&g_ep=EgoyMDI2MTAwNi4wIKXMDSoASAFQAw%3D%3D";
const farmMapEmbedUrl = "https://www.google.com/maps?q=13.622752,100.6285815&z=15&output=embed";

type ModelContext = {
  registerTool: (tool: {
    name: string;
    title: string;
    description: string;
    inputSchema: object;
    annotations: { readOnlyHint: true; untrustedContentHint: false };
    execute: () => unknown;
  }, options: { signal: AbortSignal }) => void | Promise<void>;
};

const copy = {
  th: {
    heroTitle: "ผักไฮโดรโปนิกส์\nจาก KENDO FARM", heroDescription: "เก็บสดจากรางปลูกทุกเช้า ดูผักที่พร้อมขายวันนี้ แล้วทัก LINE เพื่อนัดรับหรือจัดส่ง", explore: "ดูผักที่พร้อมขาย", trustOne: "ปลูกแบบไฮโดรโปนิกส์", trustTwo: "เก็บสดทุกเช้า", trustThree: "ราคาโปร่งใส", storyEyebrow: "เรื่องราวจากสวน", storyTitle: "ปลูกจริง เก็บจริง ส่งต่อความสด", storyDescription: "ภาพจากโรงเรือน KENDO FARM ในทุกช่วงของการดูแลผัก", today: "เก็บสดวันนี้", todayTitle: "ผักที่พร้อมขายวันนี้", todayDescription: "ตรวจสอบราคาและจำนวนคงเหลือ แล้วติดต่อฟาร์มผ่าน LINE", updated: "อัปเดตล่าสุด", bagsLeft: "เหลือ", bags: "ถุง", bahtPerBag: "บาท / ถุง", ready: "พร้อมจัดส่ง", chatPersonal: "เปิดโปรไฟล์ LINE", chatOfficial: "ทัก LINE เรื่องผักนี้", lineMissing: "กำลังตั้งค่า LINE", emptyTitle: "สวนกำลังเตรียมรอบใหม่", emptyDescription: "วันนี้ยังไม่มีผักพร้อมขาย ลองกลับมาใหม่เร็ว ๆ นี้นะ", demo: "นี่คือรายการตัวอย่าง — เข้าหลังบ้านเพื่อใส่ผักจริง", footer: "ปลูกด้วยความใส่ใจ ส่งต่อความสดถึงคุณ", farm: "สวนผักไฮโดรโปนิกส์", contactTitle: "ติดต่อคุณปิ๋ม", contactDescription: "สอบถามผักสดและนัดรับ/จัดส่ง", phoneLabel: "โทรหาเรา", locationTitle: "ตำแหน่งสวน", locationDescription: "เปิดแผนที่และดูภาพ Street View", openMap: "เปิด Google Maps", coordinates: "13.622752, 100.6285815", contactMessage: (name: string) => `สวัสดีค่ะ/ครับ สนใจผัก ${name} ของ KENDO FARM ค่ะ/ครับ`,
  },
  en: {
    heroTitle: "Hydroponic greens\nfrom KENDO FARM", heroDescription: "Harvested fresh each morning. Browse today's stock and message us on LINE to arrange pickup or delivery.", explore: "Browse today's stock", trustOne: "Hydroponically grown", trustTwo: "Harvested each morning", trustThree: "Clear, fair prices", storyEyebrow: "FROM OUR FARM", storyTitle: "Grown here. Harvested here. Shared fresh.", storyDescription: "Real moments from the KENDO FARM greenhouse.", today: "TODAY'S HARVEST", todayTitle: "Vegetables available today", todayDescription: "Check current prices and stock, then contact the farm through LINE.", updated: "Last updated", bagsLeft: "Only", bags: "bags left", bahtPerBag: "THB / bag", ready: "READY TO SHIP", chatPersonal: "Open LINE profile", chatOfficial: "Ask about this on LINE", lineMissing: "LINE is being set up", emptyTitle: "The garden is preparing a new round", emptyDescription: "There are no vegetables ready today. Please check back soon.", demo: "Sample inventory — visit the dashboard to add your live vegetables.", footer: "Grown with care, shared fresh with you.", farm: "HYDROPONIC GARDEN", contactTitle: "Contact Khun Pim", contactDescription: "Ask about fresh vegetables and pickup or delivery.", phoneLabel: "Call the farm", locationTitle: "Farm location", locationDescription: "Open the map and Street View.", openMap: "Google Maps", coordinates: "13.622752, 100.6285815", contactMessage: (name: string) => `Hello! I'm interested in ${name} from KENDO FARM.`,
  },
} as const;

const heroPhoto = { src: "/farm/greenhouse-harvest.png", alt: "Wide view of the KENDO FARM hydroponic greenhouse" } as const;

function textFor(vegetable: Vegetable, locale: Locale) {
  return locale === "th" ? { name: vegetable.nameTh, description: vegetable.descriptionTh } : { name: vegetable.nameEn, description: vegetable.descriptionEn };
}

function lineUrl(lineId: string, accountType: "personal" | "official", message: string) {
  const normalizedId = lineId.trim();
  if (!normalizedId) return null;
  if (accountType === "personal") {
    return `https://line.me/R/ti/p/~${encodeURIComponent(normalizedId.replace(/^@/, ""))}`;
  }
  return `https://line.me/R/oaMessage/${encodeURIComponent(normalizedId)}/?${encodeURIComponent(message)}`;
}

function lineMessage(settings: FarmSettings, locale: Locale, name: string) {
  const fallback = locale === "th" ? `สวัสดีค่ะ/ครับ สนใจผัก ${name} ของ KENDO FARM ค่ะ/ครับ` : `Hello! I am interested in ${name} from KENDO FARM.`;
  const template = (locale === "th" ? settings.lineMessageTh : settings.lineMessageEn).trim() || fallback;
  return template.split("{name}").join(name);
}

function formatUpdated(updatedAt: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "th" ? "th-TH" : "en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Bangkok" }).format(new Date(updatedAt));
}

function formatPrice(price: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "th" ? "th-TH" : "en-US", { style: "currency", currency: "THB", maximumFractionDigits: 0 }).format(price);
}

export function Storefront({ catalog, isDemo }: StorefrontProps) {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") return "th";
    const saved = window.localStorage.getItem("kendo-locale");
    return saved === "th" || saved === "en" ? saved : "th";
  });
  const [selectedImage, setSelectedImage] = useState<{ url: string; name: string } | null>(null);
  const text = copy[locale];
  const latest = useMemo(() => catalog.vegetables.reduce((value, item) => item.updatedAt > value ? item.updatedAt : value, catalog.settings.updatedAt), [catalog]);

  useEffect(() => {
    const context = (document as Document & { modelContext?: ModelContext }).modelContext;
    if (!context) return;
    const controller = new AbortController();
    void Promise.resolve(context.registerTool({
      name: "get_todays_hydroponic_harvest",
      title: "Get today's KENDO FARM harvest",
      description: "Read the vegetable varieties currently shown as available in the KENDO FARM storefront.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: true, untrustedContentHint: false },
      execute: () => ({
        updatedAt: catalog.settings.updatedAt,
        vegetables: catalog.vegetables.map((item) => ({ nameTh: item.nameTh, nameEn: item.nameEn, priceBaht: item.priceBaht, stockBags: item.stockBags })),
      }),
    }, { signal: controller.signal })).catch(() => undefined);
    return () => controller.abort();
  }, [catalog]);

  function changeLocale(next: Locale) {
    setLocale(next);
    window.localStorage.setItem("kendo-locale", next);
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[var(--farm-canvas)] text-[var(--farm-ink)]">
      <header className="absolute inset-x-0 top-0 z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-5 sm:px-10 lg:px-14">
        <a className="flex items-center gap-3 text-white" href="#top" aria-label="KENDO FARM home">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/30 bg-white/15 shadow-lg backdrop-blur"><Leaf aria-hidden="true" className="h-5 w-5 fill-[var(--farm-leaf)] text-[var(--farm-leaf)]" /></span>
          <span><strong className="block text-sm tracking-[0.2em]">KENDO FARM</strong><span className="block text-[10px] font-medium tracking-[0.15em] text-white/70">{text.farm}</span></span>
        </a>
        <div className="flex items-center gap-2 rounded-2xl border border-white/20 bg-[var(--farm-forest-shadow)]/45 p-1.5 shadow-lg backdrop-blur">
          <Languages aria-hidden="true" className="ml-2 h-4 w-4 text-[var(--farm-leaf)]" />
          {(["th", "en"] as const).map((value) => <button key={value} type="button" aria-pressed={locale === value} onClick={() => changeLocale(value)} className={`min-h-11 min-w-11 rounded-xl px-3 py-2 text-xs font-bold transition ${locale === value ? "bg-[var(--farm-leaf-bright)] text-[var(--farm-ink)]" : "text-white/80 hover:text-white"}`}>{value === "th" ? "ไทย" : "EN"}</button>)}
        </div>
      </header>

      <section id="top" className="relative isolate min-h-[680px] overflow-hidden bg-[var(--farm-forest-deep)] sm:min-h-[720px]">
        <img src={heroPhoto.src} alt={heroPhoto.alt} className="absolute inset-0 h-full w-full object-cover object-center saturate-[1.12]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,35,26,.96)_0%,rgba(4,35,26,.82)_30%,rgba(4,35,26,.28)_68%,rgba(4,35,26,.12)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(246,242,232,.96)_0%,rgba(246,242,232,0)_18%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[var(--farm-canvas)] to-transparent" />
        <div className="relative mx-auto flex min-h-[680px] w-full max-w-[1440px] items-center px-5 pb-16 pt-28 sm:min-h-[720px] sm:px-10 sm:pt-32 lg:px-14">
          <div className="-translate-x-1 max-w-[17rem] text-white sm:-translate-x-2 sm:max-w-lg">
            <h1 className="whitespace-pre-line break-normal max-w-none font-display text-4xl font-black leading-[1.05] tracking-[-.04em] sm:max-w-[15ch] sm:text-6xl sm:leading-[1.02] lg:text-7xl">{text.heroTitle}</h1>
            <p className="mt-5 max-w-none break-normal text-sm leading-6 text-white/90 sm:mt-6 sm:max-w-sm sm:text-lg sm:leading-7">{text.heroDescription}</p>
            <Button asChild className="mt-8 h-13 w-fit max-w-full whitespace-normal rounded-2xl bg-[var(--farm-leaf-bright)] px-4 text-sm font-extrabold text-[var(--farm-ink)] shadow-[0_12px_30px_rgba(177,220,51,.25)] hover:bg-white sm:px-6"><a href="#harvest"><span className="min-w-0 break-normal whitespace-normal">{text.explore}</span><ArrowRight aria-hidden="true" className="ml-2 h-4 w-4 shrink-0" /></a></Button>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-12 grid w-[calc(100%-2.5rem)] max-w-5xl grid-cols-1 rounded-[1.75rem] border border-[var(--farm-line-soft)] bg-[var(--farm-panel-soft)] p-3 shadow-[0_18px_50px_rgba(27,62,46,.12)] sm:grid-cols-3 sm:p-4">
        {[[ShieldCheck, text.trustOne], [Sparkles, text.trustTwo], [CircleDollarSign, text.trustThree]].map(([Icon, label], index) => { const FeatureIcon = Icon as typeof ShieldCheck; return <div key={label as string} className={`flex items-center gap-3 rounded-2xl px-4 py-3 ${index < 2 ? "sm:border-r sm:border-[var(--farm-line-soft)]" : ""}`}><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--farm-leaf-soft)] text-[var(--farm-forest)]"><FeatureIcon aria-hidden="true" className="h-5 w-5" /></span><span className="text-sm font-bold text-[var(--farm-copy-strong)]">{label as string}</span></div>; })}
      </section>

      <section id="harvest" className="mx-auto max-w-[1440px] px-5 pb-20 pt-20 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--farm-line)] pb-8 sm:flex-row sm:items-end"><div><p className="text-xs font-black tracking-[0.2em] text-[var(--farm-olive)]">{text.today}</p><h2 className="mt-3 text-3xl font-black tracking-[-.04em] text-[var(--farm-ink)] sm:text-4xl">{text.todayTitle}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[var(--farm-copy)] sm:text-base">{text.todayDescription}</p></div><p className="flex items-center gap-2 text-sm font-semibold text-[var(--farm-copy)]"><MapPin aria-hidden="true" className="h-4 w-4 text-[var(--farm-olive)]" /> {text.updated}: {formatUpdated(latest, locale)}</p></div>
        {isDemo && <p className="mt-6 rounded-2xl border border-dashed border-[var(--farm-leaf-soft)] bg-[var(--farm-success-bg)] px-4 py-3 text-sm font-medium text-[var(--farm-success-ink)]">{text.demo}</p>}
        {catalog.vegetables.length ? <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {catalog.vegetables.map((vegetable, index) => {
            const item = textFor(vegetable, locale); const chatUrl = lineUrl(catalog.settings.lineOfficialId, catalog.settings.lineAccountType, lineMessage(catalog.settings, locale, item.name)); const chatLabel = catalog.settings.lineAccountType === "official" ? text.chatOfficial : text.chatPersonal; const accent = ["var(--farm-leaf)", "var(--farm-accent-pink)", "var(--farm-accent-amber)", "var(--farm-accent-green)"][index % 4];
            return <article key={vegetable.id} className="group relative overflow-hidden rounded-[1.5rem] border border-[var(--farm-line-soft)] bg-[var(--farm-panel)] p-5 shadow-[0_8px_24px_rgba(27,62,46,.06)] transition duration-300 motion-reduce:transform-none motion-reduce:transition-none hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(27,62,46,.14)]"><div className="absolute right-0 top-0 h-28 w-28 -translate-y-8 translate-x-8 rounded-full opacity-65" style={{ backgroundColor: accent }} /><div className="relative -mx-5 -mt-5 mb-5 h-56 overflow-hidden rounded-t-[1.5rem] bg-[var(--farm-surface-muted)]">{vegetable.imageUrl ? <button type="button" aria-label={locale === "th" ? `ดูรูป ${item.name} แบบเต็ม` : `View full photo of ${item.name}`} onClick={() => setSelectedImage({ url: vegetable.imageUrl!, name: item.name })} className="block h-full w-full cursor-pointer focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--farm-forest)]"><img src={vegetable.imageUrl} alt={`${item.name} at KENDO FARM`} loading="lazy" className="h-full w-full object-cover saturate-[1.08] transition duration-500 motion-reduce:transform-none motion-reduce:transition-none group-hover:scale-105" /></button> : <div className="grid h-full place-items-center text-center text-[var(--farm-copy)]" role="img" aria-label={locale === "th" ? `ไม่มีรูป ${item.name}` : `No photo for ${item.name}`}><div><ImageOff aria-hidden="true" className="mx-auto h-10 w-10 text-[var(--farm-olive)]" /><span className="mt-2 block text-sm font-semibold">{locale === "th" ? "ยังไม่มีรูป" : "No photo yet"}</span></div></div>}<span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--farm-forest)]/90 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-[var(--farm-leaf-bright)] shadow-lg"><Check aria-hidden="true" className="h-3 w-3" /> {text.ready}</span></div><div className="relative"><h3 className="break-words text-2xl font-black tracking-[-.035em] text-[var(--farm-ink)]">{item.name}</h3><p className="mt-2 min-h-12 break-words text-sm leading-5 text-[var(--farm-copy)]">{item.description}</p></div><div className="relative mt-5 flex items-end justify-between gap-3 border-t border-[var(--farm-line-soft)] pt-4"><div><p className="text-2xl font-black tracking-[-.04em] text-[var(--farm-forest)]">{formatPrice(vegetable.priceBaht, locale)}</p><p className="text-xs font-semibold text-[var(--farm-copy)]">{text.bahtPerBag}</p></div><p className="rounded-xl bg-[var(--farm-success-bg)] px-2.5 py-2 text-xs font-extrabold text-[var(--farm-success-ink)]">{text.bagsLeft} {vegetable.stockBags} {text.bags}</p></div>{chatUrl ? <Button asChild className="relative mt-5 h-11 w-full rounded-xl bg-[var(--farm-green-cta)] text-sm font-extrabold text-white hover:bg-[var(--farm-green-cta-hover)]"><a href={chatUrl} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" className="mr-2 h-4 w-4" />{chatLabel} <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" /></a></Button> : <Button disabled className="relative mt-5 h-11 w-full rounded-xl bg-[var(--farm-surface-muted)] text-sm font-bold text-[var(--farm-copy)]"><MessageCircle aria-hidden="true" className="mr-2 h-4 w-4" />{text.lineMissing}</Button>}</article>;
          })}
        </div> : <div className="mt-10 rounded-[1.75rem] border border-dashed border-[var(--farm-line-soft)] bg-[var(--farm-panel-soft)] px-6 py-16 text-center"><PackageCheck aria-hidden="true" className="mx-auto h-10 w-10 text-[var(--farm-olive)]" /><h3 className="mt-4 text-xl font-black text-[var(--farm-copy-strong)]">{text.emptyTitle}</h3><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--farm-copy)]">{text.emptyDescription}</p></div>}
      </section>

      <footer className="border-t border-[var(--farm-line)] bg-[var(--farm-surface)] px-4 py-6 sm:px-8 sm:py-7 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-3 lg:grid-cols-[.85fr_1.15fr]">
          <div className="rounded-[1.35rem] bg-[var(--farm-forest)] p-4 text-white shadow-[0_12px_28px_rgba(27,62,46,.14)] sm:p-5">
            <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--farm-leaf-soft)] text-[var(--farm-forest)]"><Leaf aria-hidden="true" className="h-5 w-5 fill-current" /></span><div><p className="text-sm font-black tracking-[.16em]">{locale === "th" ? catalog.settings.farmNameTh : catalog.settings.farmNameEn}</p><p className="mt-0.5 text-[11px] text-white/65">{text.farm}</p></div></div>
            <div className="mt-5"><p className="text-[11px] font-black tracking-[.16em] text-[var(--farm-leaf)]">{text.contactTitle}</p><p className="mt-1 text-sm leading-5 text-white/70">{text.contactDescription}</p><a href="tel:+66819311520" className="mt-3 inline-flex items-center gap-2.5 rounded-xl border border-[var(--farm-leaf)]/35 bg-[var(--farm-forest-shadow)] px-3.5 py-2.5 transition hover:bg-[var(--farm-forest)]"><Phone aria-hidden="true" className="h-4 w-4 text-[var(--farm-leaf)]" /><span><span className="block text-[11px] font-semibold text-white/65">{text.phoneLabel}</span><span className="block text-base font-black tracking-[.06em]">081-931-1520</span></span></a></div>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/65"><p>{text.footer}</p><a href="/admin" className="inline-flex items-center gap-1 font-semibold text-[var(--farm-leaf)] hover:text-white">{locale === "th" ? "สำหรับผู้ดูแล" : "For the farm team"} <ChevronDown aria-hidden="true" className="h-3 w-3 -rotate-90" /></a></div>
          </div>
          <div className="relative min-h-[220px] overflow-hidden rounded-[1.35rem] border border-[var(--farm-line-soft)] bg-[var(--farm-leaf-soft)] shadow-[0_12px_28px_rgba(27,62,46,.1)] sm:min-h-[240px]">
            <iframe title={text.locationTitle} src={farmMapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
            <div className="absolute inset-x-3 bottom-3 flex flex-col gap-2 rounded-xl border border-white/60 bg-[var(--farm-panel)]/95 p-3 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:justify-between"><div><p className="flex items-center gap-1.5 text-sm font-black text-[var(--farm-copy-strong)]"><MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[var(--farm-olive)]" /> {text.locationTitle}</p><p className="mt-0.5 text-[11px] font-semibold text-[var(--farm-copy)]">{text.coordinates}</p><p className="mt-0.5 text-[11px] text-[var(--farm-copy)]">{text.locationDescription}</p></div><a href={farmGoogleMapsUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[var(--farm-forest)] px-3 py-2 text-[11px] font-black text-white transition hover:bg-[var(--farm-forest)]"><ExternalLink aria-hidden="true" className="h-3 w-3" />{text.openMap}</a></div>
          </div>
        </div>
      </footer>
      <Dialog open={selectedImage !== null} onOpenChange={(open) => { if (!open) setSelectedImage(null); }}>
        <DialogContent showCloseButton={false} aria-describedby={undefined} className="flex h-[100dvh] w-screen max-w-none items-center justify-center border-0 bg-transparent p-12 shadow-none sm:max-w-none" onClick={() => setSelectedImage(null)}>
          <DialogTitle className="sr-only">{selectedImage?.name}</DialogTitle>
          <button type="button" onClick={() => setSelectedImage(null)} aria-label={locale === "th" ? "ปิดรูป" : "Close photo"} className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><span aria-hidden="true" className="block text-3xl leading-none">×</span></button>
          {selectedImage && <img src={selectedImage.url} alt={selectedImage.name} className="max-h-full max-w-full object-contain" onClick={(event) => event.stopPropagation()} />}
        </DialogContent>
      </Dialog>
    </main>
  );
}
