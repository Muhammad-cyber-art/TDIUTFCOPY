import "./portal.css";
import {RanchBanner, sectionImages} from "./RanchHome";
import logo from "./ranch/logomain.svg";
import React from "react";
import {createRoot} from "react-dom/client";
import {BrowserRouter} from "react-router-dom";
import DOMPurify from "dompurify";
import SiteEditor from "../cms/SiteEditor";

const data = JSON.parse(document.getElementById("portal-data").textContent);
const labels = {
  uz: ["Mundarija","Qidirish","Kampus qo‘llanmasi","Ta’lim, yangiliklar va talaba xizmatlarini bir joydan toping.","Bo‘limlar","So‘nggi yangiliklar","Hozircha material e’lon qilinmagan.","Oldingi","Keyingi","Batafsil","Asosiy kontentga o‘tish","Qidiruv natijalari","Natija topilmadi.","Qidiruv uchun kamida ikki belgi kiriting."],
  ru: ["Содержание","Поиск","Справочник кампуса","Программы, новости и студенческие сервисы в одном месте.","Разделы","Последние новости","Материалы пока не опубликованы.","Назад","Далее","Подробнее","К содержанию","Результаты поиска","Ничего не найдено.","Введите не менее двух символов."],
  en: ["Directory","Search","Campus guide","Find study programs, campus news and student services in one place.","Explore","Latest news","Nothing has been published here yet.","Previous","Next","Read more","Skip to content","Search results","No results found.","Enter at least two characters."],
};
const w = labels[data.lang];
const adminMode = new URLSearchParams(location.search).has("editor");
function href(path, changes={}) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const url = new URL(path, location.origin);
  url.searchParams.set("lang", data.lang);
  if (adminMode) url.searchParams.set("editor","1");
  for (const [key,value] of Object.entries(changes)) url.searchParams.set(key,value);
  return url.pathname + url.search + url.hash;
}
const menu = new Map(data.navigation.map(item => [item.path,item.label]));
const mainLinks = ["/kunduzgi","/department","/newsAll","/form"];
function Directory({paths, area}) {
  return <nav className={area==="home"?"directory ranch-tiles":"directory"} aria-label={w[4]} cmsKey={"portal/"+area+"/directory"}>
    {paths.map(path => <a key={path} cmsKey={"portal/"+area+"/link"} cmsItem={path} href={href(path)}>{area==="home" && <img cmsKey="portal/home/tile-image" cmsItem={path} src={sectionImages[path]} alt="" loading="lazy"/>}{menu.get(path)}</a>)}
  </nav>;
}
function Story({item}) {
  const clean = DOMPurify.sanitize(item.text, {ALLOWED_TAGS:["p","br","em","b","strong","i","ol","ul","li"],ALLOWED_ATTR:[]});
  return <article cmsKey="portal/story" cmsItem={item.key}>
    {item.image && <img cmsKey="portal/story/image" cmsItem={item.key} src={item.image} alt={item.title} loading="lazy" />}
    {item.meta && <small cmsKey="portal/story/meta" cmsItem={item.key}>{item.meta}</small>}
    {item.title && <h2 cmsKey="portal/story/title" cmsItem={item.key}>{item.title}</h2>}
    {clean && <div cmsKey="portal/story/body" cmsItem={item.key} className="prose" dangerouslySetInnerHTML={{__html:clean}}/>}
    {item.link && <a cmsKey="portal/story/link" cmsItem={item.key} href={href(item.link)}>{w[9]}</a>}
  </article>;
}
function App() {
  const home = data.section === "" && !data.search;
  const page = data.pager.current;
  const setLanguage = lang => location.assign(href(location.pathname+location.search,{lang}));
  return <SiteEditor language={data.lang} setLanguage={setLanguage}>
    <a cmsKey="portal/shared/skip" className="skip" href="#content">{w[10]}</a>
    <header cmsKey="portal/shared/header" className="mast">
      <img className="ranch-logo" cmsKey="portal/shared/logo" src={logo} alt=""/>
      <a className="brand" cmsKey="portal/shared/brand" href={href("/")}>UTU Ranch</a>
      <details cmsKey="portal/shared/menuContainer" className="menu"><summary cmsKey="portal/shared/menuTitle">{w[0]}</summary><Directory paths={[...menu.keys()]} area="shared/menu"/></details>
      <select cmsKey="portal/shared/language" aria-label="Til / Язык / Language" value={data.lang} onChange={e=>setLanguage(e.target.value)}>
        <option cmsKey="portal/shared/langUz" value="uz">O‘zbekcha</option><option cmsKey="portal/shared/langRu" value="ru">Русский</option><option cmsKey="portal/shared/langEn" value="en">English</option></select>
    </header>
    <main cmsKey="portal/main" id="content">
      {home && <RanchBanner lang={data.lang}/>}
      <section className={home?"hero":"heading"} cmsKey="portal/heading">
        <h1 cmsKey="portal/title">{data.search?w[11]:home?w[2]:data.name}</h1>
        {home && <p cmsKey="portal/description">{w[3]}</p>}
        <form cmsKey="portal/shared/searchForm" className="search" action="/search" role="search">
          <input type="hidden" name="lang" value={data.lang}/>{adminMode && <input type="hidden" name="editor" value="1"/>}
          <input cmsKey="portal/shared/query" name="q" type="search" minLength="2" maxLength="100" required defaultValue={data.query || ""} aria-label={w[1]} placeholder={w[1]}/>
          <button cmsKey="portal/shared/search">{w[1]}</button>
        </form>
      </section>
      {home && <Directory paths={mainLinks} area="home"/>}
      {data.section==="napravleniya" && <Directory paths={["/kunduzgi","/sirtqi","/magistratura"]} area="programs"/>}
      {data.intro.map(item=><Story key={item.key} item={item}/>)}
      {home && <h2 className="subheading" cmsKey="portal/latest">{w[5]}</h2>}
      {data.sortable && data.pager.count>1 && <label cmsKey="portal/sortLabel" className="sort">{({uz:"Tartiblash",ru:"Сортировка",en:"Sort"})[data.lang]} <select cmsKey="portal/sortSelect" value={data.sort} onChange={e=>location.assign(href(location.pathname,{sort:e.target.value}))}>
        <option cmsKey="portal/editorialOrder" value="editorial">{({uz:"Tahririyat tartibi",ru:"Порядок редакции",en:"Editorial order"})[data.lang]}</option><option cmsKey="portal/alphabeticOrder" value="name">A–Z</option>
      </select></label>}
      <section className="cards" cmsKey="portal/list">
        {data.items.map(item=><Story key={item.key} item={item}/>)}
        {!data.items.length && !data.intro.length && <p className="empty" cmsKey="portal/empty">{data.search?(data.query.length<2?w[13]:w[12]):w[6]}</p>}
      </section>
      {data.pager.total>1 && <nav cmsKey="portal/paging" className="paging" aria-label="Pagination">
        {page>1 && <a cmsKey="portal/previous" href={href(location.pathname+location.search,{page:page-1})}>{w[7]}</a>}
        <span cmsKey="portal/pageCount">{page} / {data.pager.total}</span>
        {page<data.pager.total && <a cmsKey="portal/next" href={href(location.pathname+location.search,{page:page+1})}>{w[8]}</a>}
      </nav>}
    </main>
    <footer cmsKey="portal/shared/footer"><a cmsKey="portal/shared/footerBrand" href={href("/")}>UTU Ranch</a><a cmsKey="portal/shared/footerAdmin" href="/admin/">Admin</a></footer>
  </SiteEditor>;
}
createRoot(document.getElementById("root")).render(<BrowserRouter><App/></BrowserRouter>);
