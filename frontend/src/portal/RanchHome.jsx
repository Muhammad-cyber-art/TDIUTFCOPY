import React, {useState} from "react";
import day from "./ranch/ranchAfter7.webp";
import night from "./ranch/ranchBefore7.webp";
import portrait from "./ranch/shoir2.webp";
import uz from "./ranch/Haqiqat34.webp";
import ru from "./ranch/title_ru.svg";
import en from "./ranch/title_en.svg";
import arc1 from "./ranch/logoRight1.svg";
import arc2 from "./ranch/logoRight2.svg";
import arc3 from "./ranch/logoRight3.svg";
import study from "./ranch/plan1.webp";
import departments from "./ranch/plan2.webp";
import news from "./ranch/plan3.webp";
import admissions from "./ranch/plan4.webp";

const words = {
  uz: ["Kunduz", "Tun", "Universitet binosi"],
  ru: ["День", "Ночь", "Здание университета"],
  en: ["Day", "Night", "University building"],
};
export function RanchBanner({lang}) {
  const [dark, setDark] = useState(false);
  const [dayLabel, nightLabel, campus] = words[lang];
  return <section className="ranch-scene" cmsKey="portal/ranch/banner" aria-label={campus}>
    <div className="ranch-arcs" aria-hidden="true">
      {[arc1,arc2,arc3].map((src,i)=><img key={src} cmsKey="portal/ranch/arc" cmsItem={i} src={src} alt=""/>)}
    </div>
    <img className="ranch-lettering" cmsKey="portal/ranch/lettering" src={{uz,ru,en}[lang]} alt="UTU Ranch"/>
    <img className="ranch-building" cmsKey="portal/ranch/day" src={day} alt={campus}/>
    <img className={'ranch-building ranch-night'+(dark?' active':'')} cmsKey="portal/ranch/night" src={night} alt=""/>
    <img className="ranch-portrait" cmsKey="portal/ranch/portrait" src={portrait} alt=""/>
    <div className="ranch-switch">
      <button type="button" cmsKey="portal/ranch/day-label" aria-pressed={!dark} onClick={()=>setDark(false)}>{dayLabel}</button>
      <button type="button" cmsKey="portal/ranch/night-label" aria-pressed={dark} onClick={()=>setDark(true)}>{nightLabel}</button>
    </div>
  </section>;
}

export const sectionImages = {"/kunduzgi":study,"/department":departments,"/newsAll":news,"/form":admissions};
