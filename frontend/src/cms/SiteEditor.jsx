import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { CmsContext, editorNodes, post, recordKey } from "./state";

function Field({ label, value, onChange, multiline = false }) {
  const props = { "aria-label": label, value: value ?? "", onChange: event => onChange(event.target.value) };
  return <label>{label}{multiline ? <textarea {...props} /> : <input {...props} />}</label>;
}

function ElementForm({ node, record, language, update, select }) {
  const meta = editorNodes.get(node);
  const [draft, setDraft] = useState(record?.settings || {});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  if (!meta) return null;
  const set = (name, value) => setDraft(before => ({ ...before, [name]: value }));
  const extras = draft.additions || [];
  const parent = node.parentElement?.closest("[data-edit-slot]");
  const order = [...new Set([...(draft.order || []).filter(id => meta.siblings.includes(id)), ...meta.siblings])];
  const changeBlock = (i, patch) => set("additions", extras.map((item, j) => i === j ? {...item, ...patch} : item));
  function move(list, index, delta) {
    const copy = [...list];
    [copy[index], copy[index+delta]] = [copy[index+delta], copy[index]];
    return copy;
  }
  async function save(settings) {
    setBusy(true);
    try {
      const result = await post("save", {scope:meta.scope, language, slot:meta.slot, revision:record?.revision || 0, settings});
      update(meta.key, {revision:result.revision, settings});
      setDraft(settings);
      setMessage("Saqlandi.");
    } catch (e) { setMessage(e.message); }
    finally { setBusy(false); }
  }
  async function upload(file, apply) {
    if (!file) return;
    setBusy(true);
    try {
      const data = new FormData();
      data.append("image", file);
      apply((await post("upload", data)).url);
      setMessage("Rasm yuklandi. Joylashtirish uchun saqlang.");
    } catch (e) { setMessage(e.message); }
    finally { setBusy(false); }
  }
  const uploader = apply => <label>Rasm fayli<input type="file" accept="image/png,image/jpeg,image/webp,image/gif"
    onChange={e => upload(e.target.files[0], apply)} /></label>;
  const siblingLabel = id => {
    const el = [...node.querySelectorAll("[data-edit-slot]")].find(el => el.dataset.editSlot === id);
    return (el?.textContent?.trim() || el?.getAttribute("alt") || id.split("/").pop()).slice(0,65);
  };
  return <div className="cms-fields">
    <p>{meta.scope === "global" ? "Barcha sahifalarda" : meta.scope} · {language.toUpperCase()} · {meta.kind}</p>
    {parent && <button onClick={() => select(parent)}>Tashqi elementni tanlash</button>}
    {Object.entries(meta.texts).map(([i, text]) => <Field key={i} label="Matn" multiline
      value={draft.texts?.[i] ?? text} onChange={v => set("texts", {...draft.texts, [i]:v})} />)}
    {meta.rich !== undefined && <Field label="Formatlangan matn (HTML)" multiline value={draft.htmlText ?? meta.rich} onChange={v => set("htmlText",v)} />}
    {meta.kind === "a" && <Field label="Havola manzili" value={draft.href ?? meta.href} onChange={v => set("href",v)} />}
    {meta.placeholder !== undefined && <Field label="Kiritish maydoni matni" value={draft.placeholder ?? meta.placeholder} onChange={v => set("placeholder",v)} />}
    {meta.kind === "iframe" && <Field label="Ichki oynaning manzili" value={draft.src ?? meta.src} onChange={v => set("src",v)} />}
    {meta.icons.map(index => <details key={index}><summary>Belgini almashtirish</summary>
      {uploader(v => set("icons",{...draft.icons,[index]:v}))}
    </details>)}
    {meta.kind === "img" ? <>
      <Field label="Rasm manzili" value={draft.src ?? meta.src} onChange={v => set("src",v)} />
      {uploader(v => set("src",v))}
      <Field label="Rasm tavsifi" value={draft.alt ?? meta.alt} onChange={v => set("alt",v)} />
    </> : <details><summary>Fon rasmi</summary>
      <Field label="Fon rasmi manzili" value={draft.background} onChange={v => set("background",v)} />
      {uploader(v => set("background",v))}
    </details>}
    <label><input type="checkbox" checked={Boolean(draft.hidden)} onChange={e => set("hidden",e.target.checked)} /> Tashrifchilardan yashirish</label>
    {order.length > 1 && <details><summary>Elementlar tartibi</summary>{order.map((id,i) => <div className="cms-sort" key={id}>
      <span>{siblingLabel(id)}</span><button disabled={!i} onClick={() => set("order",move(order,i,-1))}>↑</button>
      <button disabled={i === order.length-1} onClick={() => set("order",move(order,i,1))}>↓</button>
    </div>)}</details>}
    {meta.container && <details><summary>Bo‘limga kontent qo‘shish</summary>
      {extras.map((block,i) => <fieldset key={i}><legend>{i+1}</legend>
        <label>Tur<select aria-label="Tur" value={block.type} onChange={e => changeBlock(i,{type:e.target.value})}>
          <option value="heading">Sarlavha</option><option value="text">Matn</option>
          <option value="link">Menyu havolasi</option><option value="image">Rasm</option>
        </select></label>
        <Field label={block.type === "image" ? "Rasm tavsifi" : "Blok matni"} value={block.text} onChange={v => changeBlock(i,{text:v})} multiline />
        {["image","link"].includes(block.type) && <Field label="Manzil" value={block.url} onChange={v => changeBlock(i,{url:v})} />}
        {block.type === "image" && uploader(v => changeBlock(i,{url:v}))}
        <button disabled={!i} onClick={() => set("additions",move(extras,i,-1))}>↑</button>
        <button disabled={i===extras.length-1} onClick={() => set("additions",move(extras,i,1))}>↓</button>
        <button onClick={() => set("additions",extras.filter((_,j)=>j!==i))}>Blokni olib tashlash</button>
      </fieldset>)}
      <button onClick={() => set("additions",[...extras,{type:"text",text:""}])}>Blok qo‘shish</button>
    </details>}
    <div className="cms-actions"><button disabled={busy} onClick={() => save(draft)}>Saqlash</button>
      <button disabled={busy || !record?.revision} onClick={() => {if (window.confirm("Elementning asl ko‘rinishi tiklansinmi?")) save({})}}>Asliga qaytarish</button></div>
    <p role="status">{message}</p>
  </div>;
}

export default function SiteEditor({ language, setLanguage, children }) {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  const [requested] = useState(() => new URLSearchParams(location.search).has("editor"));
  const [records, setRecords] = useState(new Map());
  const [editing, setEditing] = useState(false);
  const [choices, setChoices] = useState([]);
  const [dockLeft, setDockLeft] = useState(false);
  const [pages, setPages] = useState([]);
  const [picking, setPicking] = useState(true);
  const [node, select] = useState(null);
  const [issue, setIssue] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    fetch("/backend/editor/config/?" + new URLSearchParams({path, lang:language}), {signal:controller.signal})
      .then(res => {if (!res.ok) throw Error(); return res.json()})
      .then(data => {
        setRecords(new Map(data.elements.map(row => [recordKey(row.scope,row.language,row.slot),row])));
        setEditing(requested && data.editable);
        setPages(data.pages || []);
        if (requested && !data.editable) setIssue("Tahrirlash uchun vakolatli hisob bilan kiring.");
      }).catch(() => {if (!controller.signal.aborted && requested) setIssue("Tahrir sozlamalari yuklanmadi.")});
    return () => controller.abort();
  }, [requested, path, language]);
  useEffect(() => { select(null) }, [path, language]);
  useEffect(() => {
    if (!editing || !picking) return;
    document.body.classList.add("cms-picking");
    function pick(event) {
      if (event.target.closest(".cms-panel")) return;
      const target = event.target.closest("[data-edit-slot]");
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      select(target);
    }
    document.addEventListener("click",pick,true);
    return () => {document.removeEventListener("click",pick,true);document.body.classList.remove("cms-picking")};
  }, [editing,picking]);
  useEffect(() => {
    node?.setAttribute("data-edit-selected","");
    return () => node?.removeAttribute("data-edit-selected");
  },[node]);
  function update(key, row) {setRecords(before => new Map(before).set(key,row))}
  const meta = node && editorNodes.get(node);
  return <CmsContext.Provider value={{records, editing, path, language}}>
    {children}
    {issue && <aside className="cms-panel">{issue} <a href="/admin/editor/">Admin panel</a></aside>}
    {editing && <aside className="cms-panel" style={dockLeft ? {left:12,right:"auto"} : undefined} aria-label="Sayt muharriri" onClick={e => e.stopPropagation()}>
      <header><strong>Sayt muharriri</strong><a href="/admin/">Admin panel</a></header>
      <details><summary>Sahifa, til va panel joyi</summary>
        <label>Sahifa<select aria-label="Sahifa" value={path} onChange={event => location.assign(event.target.value+"?editor=1&lang="+language)}>
          {[...new Set([path,...pages])].map(page => <option key={page}>{page}</option>)}
        </select></label>
        <label>Til<select aria-label="Til" value={language} onChange={event => setLanguage(event.target.value)}>
          <option value="uz">O‘zbekcha</option><option value="ru">Русский</option><option value="en">English</option>
        </select></label>
        <button onClick={() => setDockLeft(!dockLeft)}>{dockLeft ? "Panelni o‘ngga olish" : "Panelni chapga olish"}</button>
      </details>
      <button aria-pressed={picking} onClick={() => {setPicking(!picking);select(null)}}>{picking ? "Sahifa bo‘ylab yurish" : "Element tanlash"}</button>
      {picking && <details onToggle={e => {
        if (e.currentTarget.open) setChoices([...document.querySelectorAll("[data-edit-slot]")].filter(el => editorNodes.has(el)));
      }}><summary>Ro‘yxatdan element tanlash</summary>
        <select aria-label="Sahifa elementlari" value="" onChange={e => select(choices[Number(e.target.value)])}>
          <option value="">Elementni tanlang</option>{choices.map((el,i) =>
            <option key={i} value={i}>{el.tagName.toLowerCase()} · {(el.textContent?.trim() || el.getAttribute("alt") || el.dataset.editSlot).slice(0,72)}</option>)}
        </select>
      </details>}
      {picking && !meta && <p>Tahrirlash uchun sahifadagi elementni bosing.</p>}
      {meta && <ElementForm key={meta.key} node={node} record={records.get(meta.key)} language={language} update={update} select={select} />}
    </aside>}
  </CmsContext.Provider>;
}
