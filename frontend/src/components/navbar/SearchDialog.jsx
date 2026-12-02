import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const pages = {
  about: "/about", departments: "/department", centers: "/departments", rectorate: "/rektorat",
  rules: "/rules", ethics: "/rulesEtika", charter: "/regulation", fullTime: "/kunduzgi",
  correspondence: "/sirtqi", master: "/magistratura", news: "/newsAll", publicEvents: "/publicNews",
  internationalRelations: "/xalqaroNews", dormitoryTTJ: "/TTJ", onlineAdmission: "/form",
};
const labels = {
  uz: ["Saytdan qidirish", "Kamida ikki belgi kiriting", "Qidirilmoqda…", "Hech narsa topilmadi", "Qidiruv yuklanmadi", "Yopish", "Sahifa", "Maqola"],
  ru: ["Поиск по сайту", "Введите не менее двух символов", "Поиск…", "Ничего не найдено", "Не удалось выполнить поиск", "Закрыть", "Страница", "Статья"],
  en: ["Search the site", "Enter at least two characters", "Searching…", "No results found", "Search unavailable", "Close", "Page", "Article"],
};

export function searchLabel(language) {
  return labels[language][0];
}

export default function SearchDialog({ language, translations, onClose }) {
  const dialog = useRef(null);
  const [input, setInput] = useState("");
  const [response, setResponse] = useState(null);
  const query = input.trim();
  const words = labels[language];
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  useEffect(() => {
    if (query.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({q: query, lang: language});
        const res = await fetch("/backend/search/?" + params, {signal: controller.signal});
        if (!res.ok) throw Error();
        const {results} = await res.json();
        if (!controller.signal.aborted) setResponse({query, language, results});
      } catch {
        if (!controller.signal.aborted) setResponse({query, language, results: [], failed: true});
      }
    }, 200);
    return () => {clearTimeout(timer); controller.abort()};
  }, [query, language]);
  const current = response?.query === query && response.language === language ? response : null;
  const matches = query.length < 2 ? [] : Object.entries(pages)
    .filter(([key]) => translations[key]?.toLowerCase().includes(query.toLowerCase()))
    .map(([key,url]) => ({id:key, kind:"page", title:translations[key], url}));
  const results = [...matches, ...(current?.results || [])];
  const status = query.length < 2 ? words[1] : !current ? words[2] : current.failed ? words[4] : !results.length ? words[3] : "";
  return <dialog className="utu-search" ref={dialog} aria-label={words[0]} onCancel={onClose}
    onKeyDown={event => { if (event.key === "Escape") { event.preventDefault(); onClose(); } }}>
    <header><h2 cmsKey="components/navbar/SearchDialog/title">{words[0]}</h2>
      <button type="button" onClick={onClose} aria-label={words[5]}>×</button></header>
    <input type="search" aria-label={words[0]} maxLength={100} autoFocus value={input}
      onChange={event => setInput(event.target.value)} />
    <p role="status" cmsKey="components/navbar/SearchDialog/status">{status}</p>
    <ul>{results.map(item => <li key={item.kind + ":" + item.id}>
      <Link to={item.url} onClick={onClose}>{item.title}
        <small>{({page:words[6],article:words[7],department:translations.departments})[item.kind] || translations[item.kind]}</small>
      </Link>
    </li>)}</ul>
  </dialog>;
}
