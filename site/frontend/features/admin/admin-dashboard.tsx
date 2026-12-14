"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ImagePlus, Leaf, LoaderCircle, LogOut, Pencil, Plus, Save, Settings2, ShieldCheck, Sprout, Trash2, TriangleAlert, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@frontend/components/ui/button";
import { Input } from "@frontend/components/ui/input";
import { Textarea } from "@frontend/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@frontend/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@frontend/components/ui/alert-dialog";
import { Toaster } from "@frontend/components/ui/sonner";
import { api } from "@frontend/lib/api-client";
import { ImageCropDialog } from "./image-crop-dialog";
import type { Catalog, FarmSettings, Locale, Vegetable } from "@shared/types";

type Session = { id: string; email: string };
type Draft = Omit<Vegetable, "id" | "updatedAt">;

const emptyDraft: Draft = { nameTh: "", nameEn: "", descriptionTh: "", descriptionEn: "", priceBaht: 45, stockBags: 0, displayOrder: 1, imageUrl: null };

const copy = {
  th: {
    eyebrow: "พื้นที่ผู้ดูแล", title: "สวัสดีทีมสวน", subtitle: "จัดผัก ราคา และจำนวนคงเหลือ แล้วหน้าร้านจะเปลี่ยนทันที", signIn: "เข้าสู่หลังบ้าน", email: "อีเมลผู้ดูแล", password: "รหัสผ่าน", enter: "เข้าสู่ระบบ", reset: "ส่งลิงก์ตั้งรหัสใหม่", resetSent: "ส่งลิงก์ตั้งรหัสผ่านใหม่แล้ว", setup: "ยังไม่ได้เชื่อมระบบหลังบ้าน", setupDesc: "เพิ่มค่า Supabase และอีเมลผู้ดูแลในตัวแปรลับของเว็บไซต์ก่อนเริ่มใช้งาน", inventory: "รายการผัก", inventoryDesc: "สินค้าที่เหลือ 0 ถุงจะไม่แสดงให้ลูกค้าเห็น", add: "เพิ่มผัก", starter: "เพิ่มรายการตัวอย่าง", settings: "ตั้งค่าฟาร์ม", save: "บันทึก", cancel: "ยกเลิก", edit: "แก้ไข", delete: "ลบ", deleteTitle: "ลบรายการผักนี้?", deleteDesc: "รายการจะหายจากหลังบ้านและหน้าร้านทันที", confirmDelete: "ลบรายการ", fieldNameTh: "ชื่อผัก (ไทย)", fieldNameEn: "ชื่อผัก (English)", fieldDescTh: "รายละเอียด (ไทย)", fieldDescEn: "Description (English)", price: "ราคา (บาท/ถุง)", stock: "จำนวนคงเหลือ (ถุง)", order: "ลำดับแสดงผล", image: "รูปผัก", imagePick: "เลือกรูปจากเครื่อง", imageRemove: "เอารูปออก", imageHelp: "รูปจะถูกย่อและเก็บไปกับรายการผัก ไม่ต้องใช้พื้นที่เพิ่ม", farmTh: "ชื่อฟาร์ม (ไทย)", farmEn: "Farm name (English)", lineType: "ประเภทบัญชี LINE", linePersonal: "LINE ส่วนตัว (เปิดโปรไฟล์)", lineOfficial: "LINE Official Account (เติมข้อความอัตโนมัติ)", line: "LINE ID", lineHelp: "LINE ส่วนตัวจะเปิดโปรไฟล์ ส่วน Official Account จะเติมข้อความชื่อผักให้ลูกค้าอัตโนมัติ", lineMessageTh: "ข้อความอัตโนมัติ (ไทย)", lineMessageEn: "ข้อความอัตโนมัติ (English)", lineMessageHelp: "ใช้ {name} แทนชื่อผัก ระบบจะแทนชื่อให้อัตโนมัติเมื่อเปิด LINE", signedIn: "เข้าสู่ระบบแล้ว", logout: "ออกจากระบบ", live: "แสดงหน้าร้าน", hidden: "ซ่อนจากหน้าร้าน", error: "เกิดข้อผิดพลาด", imageError: "ไม่สามารถอ่านรูปนี้ได้", demo: "ยังไม่มีข้อมูลในฐานข้อมูล", demoDesc: "เพิ่มตัวอย่าง 4 รายการเพื่อเริ่มแก้ไขได้ทันที", formTitle: "แก้ไขรายการผัก", newTitle: "เพิ่มผักใหม่", saveVegetable: "บันทึกรายการผัก", created: "บันทึกข้อมูลสำเร็จ", deleted: "ลบรายการสำเร็จ", seeded: "เพิ่มรายการตัวอย่างสำเร็จ", bags: "ถุง",
  },
  en: {
    eyebrow: "FARM TEAM", title: "Hello, garden team", subtitle: "Update vegetables, prices, and stock. The shop changes right away.", signIn: "Sign in to the dashboard", email: "Admin email", password: "Password", enter: "Sign in", reset: "Send password reset link", resetSent: "Password reset link sent.", setup: "The dashboard is not connected yet", setupDesc: "Add the Supabase values and approved farm emails to this site's secret environment settings.", inventory: "Vegetable inventory", inventoryDesc: "Items with zero bags are hidden from customers.", add: "Add vegetable", starter: "Add starter vegetables", settings: "Farm settings", save: "Save changes", cancel: "Cancel", edit: "Edit", delete: "Delete", deleteTitle: "Delete this vegetable?", deleteDesc: "It will disappear from both the dashboard and the public shop right away.", confirmDelete: "Delete vegetable", fieldNameTh: "Vegetable name (Thai)", fieldNameEn: "Vegetable name (English)", fieldDescTh: "Description (Thai)", fieldDescEn: "Description (English)", price: "Price (THB / bag)", stock: "Stock remaining (bags)", order: "Display order", image: "Vegetable photo", imagePick: "Choose a photo", imageRemove: "Remove photo", imageHelp: "The photo is resized and stored with this vegetable; no extra storage service is needed.", farmTh: "Farm name (Thai)", farmEn: "Farm name (English)", lineType: "LINE account type", linePersonal: "Personal LINE (open profile)", lineOfficial: "LINE Official Account (prefill message)", line: "LINE ID", lineHelp: "Personal LINE opens the profile; an Official Account can prefill the vegetable message.", lineMessageTh: "Auto message (Thai)", lineMessageEn: "Auto message (English)", lineMessageHelp: "Use {name} for the vegetable name. It will be replaced automatically when LINE opens.", signedIn: "Signed in", logout: "Sign out", live: "Visible in shop", hidden: "Hidden from shop", error: "Something went wrong", imageError: "This image could not be read", demo: "Your D1 database is empty", demoDesc: "Add four editable starter vegetables to begin.", formTitle: "Edit vegetable", newTitle: "Add a vegetable", saveVegetable: "Save vegetable", created: "Saved successfully", deleted: "Deleted successfully", seeded: "Starter vegetables added", bags: "bags",
  },
} as const;

function toDraft(vegetable: Vegetable): Draft {
  const { id: _id, updatedAt: _updatedAt, ...draft } = vegetable;
  return draft;
}

export function AdminDashboard() {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") return "th";
    const saved = window.localStorage.getItem("kendo-locale");
    return saved === "th" || saved === "en" ? saved : "th";
  });
  const [session, setSession] = useState<Session | null>(null);
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [status, setStatus] = useState<"loading" | "signed-out" | "setup">("loading");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [cropSource, setCropSource] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [settings, setSettings] = useState<Omit<FarmSettings, "updatedAt"> | null>(null);
  const [busy, setBusy] = useState(false);
  const text = copy[locale];

  function showSuccess(message: string) {
    setNotice(message);
    setError("");
    toast.success(message);
  }

  function showError(reason: unknown) {
    const message = reason instanceof Error ? reason.message : text.error;
    setError(message);
    setNotice("");
    toast.error(message);
  }

  async function loadDashboard() {
    const data = await api<Catalog>("/api/admin/catalog");
    setCatalog(data);
    setSettings({ farmNameTh: data.settings.farmNameTh, farmNameEn: data.settings.farmNameEn, lineOfficialId: data.settings.lineOfficialId, lineAccountType: data.settings.lineAccountType, lineMessageTh: data.settings.lineMessageTh, lineMessageEn: data.settings.lineMessageEn });
  }

  useEffect(() => {
    api<{ user: Session }>("/api/admin/session")
      .then(async ({ user }) => { setSession(user); await loadDashboard(); setStatus("signed-out"); })
      .catch((reason: Error) => { setStatus(reason.message.includes("configured") ? "setup" : "signed-out"); });
  }, []);

  function switchLocale(next: Locale) {
    setLocale(next);
    window.localStorage.setItem("kendo-locale", next);
  }

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = "";
    if (!file || !draft) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      showError(new Error(text.imageError));
      return;
    }
    setBusy(true);
    setError("");
    try {
      const source = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Unable to read the image."));
        reader.readAsDataURL(file);
      });
      await new Promise<void>((resolve, reject) => {
        const image = new window.Image();
        image.onload = () => resolve();
        image.onerror = () => reject(new Error(text.imageError));
        image.src = source;
      });
      setCropSource(source);
    } catch {
      showError(new Error(text.imageError));
    } finally {
      setBusy(false);
    }
  }

  async function signIn(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    try {
      await api("/api/admin/session", { method: "POST", body: JSON.stringify({ email, password }) });
      const nextSession = await api<{ user: Session }>("/api/admin/session");
      setSession(nextSession.user); await loadDashboard(); setPassword(""); showSuccess(text.signedIn);
    } catch (reason) { showError(reason); }
    finally { setBusy(false); }
  }

  async function resetPassword() {
    setBusy(true); setError(""); setNotice("");
    try { await api("/api/admin/password-reset", { method: "POST", body: JSON.stringify({ email }) }); showSuccess(text.resetSent); }
    catch (reason) { showError(reason); }
    finally { setBusy(false); }
  }

  async function saveVegetable(event: FormEvent) {
    event.preventDefault(); if (!draft) return; setBusy(true); setError("");
    try {
      const path = editingId ? `/api/admin/vegetables/${editingId}` : "/api/admin/vegetables";
      await api(path, { method: editingId ? "PATCH" : "POST", body: JSON.stringify(draft) });
      await loadDashboard(); setDraft(null); setEditingId(null); showSuccess(text.created);
    } catch (reason) { showError(reason); }
    finally { setBusy(false); }
  }

  async function removeVegetable(id: string) {
    setBusy(true); setError("");
    try { await api(`/api/admin/vegetables/${id}`, { method: "DELETE" }); await loadDashboard(); showSuccess(text.deleted); }
    catch (reason) { showError(reason); }
    finally { setBusy(false); }
  }

  async function seedCatalog() {
    setBusy(true); setError("");
    try { const data = await api<Catalog>("/api/admin/starter-catalog", { method: "POST" }); setCatalog(data); setSettings({ farmNameTh: data.settings.farmNameTh, farmNameEn: data.settings.farmNameEn, lineOfficialId: data.settings.lineOfficialId, lineAccountType: data.settings.lineAccountType, lineMessageTh: data.settings.lineMessageTh, lineMessageEn: data.settings.lineMessageEn }); showSuccess(text.seeded); }
    catch (reason) { showError(reason); }
    finally { setBusy(false); }
  }

  async function saveSettings(event: FormEvent) {
    event.preventDefault(); if (!settings) return; setBusy(true); setError("");
    try { const saved = await api<FarmSettings>("/api/admin/settings", { method: "PATCH", body: JSON.stringify(settings) }); setSettings({ farmNameTh: saved.farmNameTh, farmNameEn: saved.farmNameEn, lineOfficialId: saved.lineOfficialId, lineAccountType: saved.lineAccountType, lineMessageTh: saved.lineMessageTh, lineMessageEn: saved.lineMessageEn }); await loadDashboard(); showSuccess(text.created); }
    catch (reason) { showError(reason); }
    finally { setBusy(false); }
  }

  async function logout() {
    setBusy(true);
    try { await api("/api/admin/session", { method: "DELETE" }); setSession(null); setCatalog(null); setStatus("signed-out"); }
    catch (reason) { showError(reason); }
    finally { setBusy(false); }
  }

  const field = (key: keyof Draft, label: string, kind: "input" | "textarea" = "input", type = "text") => {
    const props = { value: String(draft?.[key] ?? ""), maxLength: key === "nameTh" || key === "nameEn" ? 80 : key === "descriptionTh" || key === "descriptionEn" ? 240 : undefined, onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setDraft((current) => current ? { ...current, [key]: type === "number" ? Number(event.target.value) : event.target.value } : current), required: true };
    const inputField = <label className="block min-w-0 text-sm font-bold text-[var(--farm-copy-strong)]"><span className="mb-2 block">{label}</span>{kind === "textarea" ? <Textarea {...props} /> : <Input {...props} type={type} min={type === "number" ? 0 : undefined} max={type === "number" ? key === "displayOrder" ? 10000 : 100000 : undefined} />}</label>;
    if (key !== "displayOrder") return inputField;
    return <><>{inputField}</><div className="space-y-2 rounded-2xl border border-dashed border-[var(--farm-line-soft)] bg-[var(--farm-surface-muted)] p-4 md:col-span-2"><div className="flex items-center gap-2 text-sm font-bold text-[var(--farm-copy-strong)]"><ImagePlus className="h-4 w-4" />{text.image}</div>{draft?.imageUrl ? <div className="relative overflow-hidden rounded-xl border border-[var(--farm-line-soft)] bg-white"><img src={draft.imageUrl} alt={text.image} className="h-44 w-full object-cover" /><Button type="button" variant="outline" size="sm" onClick={() => setDraft((current) => current ? { ...current, imageUrl: null } : current)} className="absolute right-3 top-3 bg-white/90"><X /> {text.imageRemove}</Button></div> : <div className="grid h-36 place-items-center rounded-xl border border-[var(--farm-line-soft)] bg-white text-center text-sm text-[var(--farm-copy)]"><div><ImagePlus className="mx-auto mb-2 h-7 w-7 text-[var(--farm-olive)]" /><p>{text.imagePick}</p></div></div>}<Input aria-label={text.imagePick} type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => void handleImageChange(event)} disabled={busy} /><p className="text-xs leading-5 text-[var(--farm-copy)]">{text.imageHelp}</p></div></>;
  };

  return <main className="min-h-screen bg-[var(--farm-canvas)] px-4 py-5 text-[var(--farm-ink)] sm:px-8 sm:py-8">
    <Toaster position="bottom-right" richColors closeButton />
    <div className="mx-auto max-w-6xl">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] bg-[var(--farm-forest)] px-5 py-4 text-white shadow-lg sm:px-7">
        <Link href="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-[var(--farm-leaf-soft)] text-[var(--farm-forest)]"><Leaf className="h-5 w-5 fill-current" /></span><span><strong className="block tracking-[.15em]">KENDO FARM</strong><span className="text-xs text-white/70">{text.eyebrow}</span></span></Link>
        <div className="flex items-center gap-3"><div className="rounded-xl bg-white/10 p-1"><button type="button" aria-pressed={locale === "th"} onClick={() => switchLocale("th")} className={`min-h-11 min-w-11 rounded-lg px-2.5 py-1.5 text-xs font-bold ${locale === "th" ? "bg-[var(--farm-leaf-bright)] text-[var(--farm-ink)]" : "text-white/75"}`}>ไทย</button><button type="button" aria-pressed={locale === "en"} onClick={() => switchLocale("en")} className={`min-h-11 min-w-11 rounded-lg px-2.5 py-1.5 text-xs font-bold ${locale === "en" ? "bg-[var(--farm-leaf-bright)] text-[var(--farm-ink)]" : "text-white/75"}`}>EN</button></div>{session && <Button variant="ghost" onClick={logout} className="min-h-11 text-white hover:bg-white/10 hover:text-white"><LogOut /> {text.logout}</Button>}</div>
      </header>

      {status === "loading" && <div className="grid min-h-80 place-items-center"><LoaderCircle className="h-8 w-8 animate-spin text-[var(--farm-olive)]" /></div>}
      {status === "setup" && <section className="mx-auto max-w-xl rounded-[1.5rem] border border-[var(--farm-line-soft)] bg-[var(--farm-warning-bg)] p-8 text-center"><TriangleAlert className="mx-auto h-9 w-9 text-[var(--farm-warning)]" /><h1 className="mt-4 text-2xl font-black">{text.setup}</h1><p className="mt-3 leading-6 text-[var(--farm-copy)]">{text.setupDesc}</p></section>}
      {status === "signed-out" && !session && <section className="mx-auto max-w-md rounded-[1.5rem] border border-[var(--farm-line-soft)] bg-[var(--farm-panel)] p-6 shadow-[0_16px_40px_rgba(27,62,46,.1)] sm:p-8"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--farm-leaf-soft)] text-[var(--farm-forest)]"><ShieldCheck /></div><h1 className="mt-5 text-3xl font-black tracking-[-.04em]">{text.signIn}</h1><p className="mt-2 text-sm leading-6 text-[var(--farm-copy)]">{text.subtitle}</p><form onSubmit={signIn} className="mt-6 space-y-4"><label className="block text-sm font-bold"><span className="mb-2 block">{text.email}</span><Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" /></label><label className="block text-sm font-bold"><span className="mb-2 block">{text.password}</span><Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="current-password" /></label>{error && <p className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>}{notice && <p className="rounded-xl bg-[var(--farm-success-bg)] p-3 text-sm font-medium text-[var(--farm-success-ink)]">{notice}</p>}<Button disabled={busy} className="h-11 w-full rounded-xl bg-[var(--farm-forest)] font-bold">{busy && <LoaderCircle className="animate-spin" />}{text.enter}</Button></form><button type="button" disabled={!email || busy} onClick={resetPassword} className="mt-4 min-h-11 w-full rounded-lg px-3 text-sm font-bold text-[var(--farm-olive)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farm-forest)]">{text.reset}</button></section>}

      {session && catalog && <div className="space-y-7"><section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-black tracking-[.18em] text-[var(--farm-olive)]">{text.signedIn}: {session.email}</p><h1 className="mt-2 text-4xl font-black tracking-[-.05em]">{text.title}</h1><p className="mt-2 text-[var(--farm-copy)]">{text.subtitle}</p></div><Button onClick={() => { setDraft({ ...emptyDraft, displayOrder: catalog.vegetables.length + 1 }); setEditingId(null); setNotice(""); }} className="h-11 rounded-xl bg-[var(--farm-forest)] font-bold"><Plus /> {text.add}</Button></section>
        <section className="grid gap-7 lg:grid-cols-[1.3fr_.7fr]"><div className="rounded-[1.5rem] border border-[var(--farm-line-soft)] bg-[var(--farm-panel)] p-5 shadow-sm sm:p-6"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-black tracking-[.15em] text-[var(--farm-olive)]">{text.inventory.toUpperCase()}</p><h2 className="mt-2 text-2xl font-black">{text.inventory}</h2><p className="mt-1 text-sm text-[var(--farm-copy)]">{text.inventoryDesc}</p></div><Sprout className="h-8 w-8 text-[var(--farm-olive)]" /></div>{catalog.vegetables.length === 0 ? <div className="mt-7 rounded-2xl border border-dashed border-[var(--farm-leaf-soft)] bg-[var(--farm-surface-muted)] p-6"><h3 className="font-black">{text.demo}</h3><p className="mt-1 text-sm text-[var(--farm-copy)]">{text.demoDesc}</p><Button onClick={seedCatalog} disabled={busy} className="mt-4 rounded-xl bg-[var(--farm-forest)]">{text.starter}</Button></div> : <div className="mt-6 space-y-3">{catalog.vegetables.map((vegetable) => <div key={vegetable.id} className="flex flex-col gap-3 rounded-2xl border border-[var(--farm-line-soft)] p-4 sm:flex-row sm:items-center sm:justify-between"><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-black">{locale === "th" ? vegetable.nameTh : vegetable.nameEn}</h3><span className={`rounded-full px-2.5 py-1 text-[11px] font-black ${vegetable.stockBags > 0 ? "bg-[var(--farm-success-bg)] text-[var(--farm-success-ink)]" : "bg-[var(--farm-danger-bg)] text-[var(--farm-danger-ink)]"}`}>{vegetable.stockBags > 0 ? text.live : text.hidden}</span></div><p className="mt-1 text-sm text-[var(--farm-copy)]">฿{vegetable.priceBaht.toLocaleString()} · {vegetable.stockBags} {text.bags ?? "bags"}</p></div><div className="flex gap-2"><Button variant="outline" size="sm" className="min-h-11 flex-1 sm:flex-none" onClick={() => { setDraft(toDraft(vegetable)); setEditingId(vegetable.id); setNotice(""); }}><Pencil /> {text.edit}</Button><AlertDialog><AlertDialogTrigger asChild><Button variant="outline" size="sm" className="min-h-11 flex-1 border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800 sm:flex-none"><Trash2 /> {text.delete}</Button></AlertDialogTrigger><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>{text.deleteTitle}</AlertDialogTitle><AlertDialogDescription>{text.deleteDesc}</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>{text.cancel}</AlertDialogCancel><AlertDialogAction variant="destructive" onClick={() => removeVegetable(vegetable.id)}>{text.confirmDelete}</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog></div></div>)}</div>}</div>
          <aside className="rounded-[1.5rem] border border-[var(--farm-line-soft)] bg-[var(--farm-panel)] p-5 shadow-sm sm:p-6"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--farm-leaf-soft)] text-[var(--farm-forest)]"><Settings2 className="h-5 w-5" /></span><h2 className="text-xl font-black">{text.settings}</h2></div>{settings && <form onSubmit={saveSettings} className="mt-6 space-y-4"><label className="block text-sm font-bold"><span className="mb-2 block">{text.farmTh}</span><Input value={settings.farmNameTh} onChange={(event) => setSettings({ ...settings, farmNameTh: event.target.value })} required /></label><label className="block text-sm font-bold"><span className="mb-2 block">{text.farmEn}</span><Input value={settings.farmNameEn} onChange={(event) => setSettings({ ...settings, farmNameEn: event.target.value })} required /></label><label className="block text-sm font-bold"><span className="mb-2 block">{text.lineType}</span><Select value={settings.lineAccountType} onValueChange={(lineAccountType) => setSettings({ ...settings, lineAccountType: lineAccountType as FarmSettings["lineAccountType"] })}><SelectTrigger className="min-h-11 w-full bg-white"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="personal">{text.linePersonal}</SelectItem><SelectItem value="official">{text.lineOfficial}</SelectItem></SelectContent></Select></label><label className="block text-sm font-bold"><span className="mb-2 block">{text.line}</span><Input placeholder={settings.lineAccountType === "official" ? "@kendofarm" : "kendozaza14271"} value={settings.lineOfficialId} onChange={(event) => setSettings({ ...settings, lineOfficialId: event.target.value })} /></label><p className="text-xs leading-5 text-[var(--farm-copy)]">{text.lineHelp}</p>{settings.lineAccountType === "official" && <div className="space-y-4 rounded-2xl border border-[var(--farm-line-soft)] bg-[var(--farm-surface-muted)] p-4"><div><p className="text-sm font-black text-[var(--farm-copy-strong)]">{text.lineMessageTh}</p><Textarea className="mt-2 bg-white" value={settings.lineMessageTh} onChange={(event) => setSettings({ ...settings, lineMessageTh: event.target.value })} maxLength={300} rows={3} /></div><div><p className="text-sm font-black text-[var(--farm-copy-strong)]">{text.lineMessageEn}</p><Textarea className="mt-2 bg-white" value={settings.lineMessageEn} onChange={(event) => setSettings({ ...settings, lineMessageEn: event.target.value })} maxLength={300} rows={3} /></div><p className="text-xs leading-5 text-[var(--farm-copy)]">{text.lineMessageHelp}</p></div>}<Button disabled={busy} className="min-h-11 w-full rounded-xl bg-[var(--farm-forest)]"><Save /> {text.save}</Button></form>}</aside>
        </section>
        {draft && <section className="rounded-[1.5rem] border border-[var(--farm-line-soft)] bg-[var(--farm-panel)] p-5 shadow-sm sm:p-6"><div className="flex items-center justify-between gap-4"><div><p className="text-xs font-black tracking-[.15em] text-[var(--farm-olive)]">{editingId ? text.formTitle.toUpperCase() : text.newTitle.toUpperCase()}</p><h2 className="mt-2 text-2xl font-black">{editingId ? text.formTitle : text.newTitle}</h2></div><Button variant="ghost" onClick={() => { setDraft(null); setEditingId(null); }}>{text.cancel}</Button></div><form onSubmit={saveVegetable} className="mt-6 grid gap-5 md:grid-cols-2">{field("nameTh", text.fieldNameTh)}{field("nameEn", text.fieldNameEn)}{field("descriptionTh", text.fieldDescTh, "textarea")}{field("descriptionEn", text.fieldDescEn, "textarea")}{field("priceBaht", text.price, "input", "number")}{field("stockBags", text.stock, "input", "number")}{field("displayOrder", text.order, "input", "number")}<div className="flex items-end"><Button disabled={busy} className="min-h-11 w-full rounded-xl bg-[var(--farm-forest)] font-bold"><Save /> {text.saveVegetable}</Button></div></form></section>}
      </div>}
    </div>
    {cropSource && draft && <ImageCropDialog source={cropSource} locale={locale} card={draft} onCancel={() => setCropSource(null)} onError={() => { setCropSource(null); showError(new Error(text.imageError)); }} onConfirm={(imageUrl) => { setDraft((current) => current ? { ...current, imageUrl } : current); setCropSource(null); }} />}
  </main>;
}
