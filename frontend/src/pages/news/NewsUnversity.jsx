import Btns from "../../components/btns/Btns";

import { useState } from "react";
import { IoEyeSharp } from "react-icons/io5";

const newsImg = "/static/media/news.f085d328691afcd80e28.png";
const newsImg2 = "/static/media/news2.8d897ad50f4a5125cf2d.png";
const newsImg3 = "/static/media/news3.40b3796627f4aa275288.png";

import { Link } from "react-router-dom";
const newUn = "/static/media/newUn.53f14a762b728dfaa793.png";
import RandomNews from "./RandomNews";

export default function NewsUnversity() {
  const [activeButton, setActiveButton] = useState(3);

  const buttons = [
    {
      id: 1,
      name_uz: 'Yangiliklar',     // O'zbek tilida
      name_ru: 'Новости',         // Rus tilida
      name_en: 'News',            // Ingliz tilida
      link: '/newsAll',
  },
  {
      id: 2,
      name_uz: 'Ommaviy tadbirlar',  // O'zbek tilida
      name_ru: 'Публичные мероприятия',  // Rus tilida
      name_en: 'Public Events',          // Ingliz tilida
      link: '/publicNews',
  },
  {
      id: 3,
      name_uz: 'Universitet',     // O'zbek tilida
      name_ru: 'Университет',     // Rus tilida
      name_en: 'University',      // Ingliz tilida
      link: '/newsUnversity',
  },
  {
      id: 4,
      name_uz: 'Xalqaro munosabatlar',  // O'zbek tilida
      name_ru: 'Международные отношения',  // Rus tilida
      name_en: 'International Relations',  // Ingliz tilida
      link: '/xalqaroNews',
  }
  ]

  // text length
  const [text, setText] = useState('К 1 ИЮНЯ «МЕЖДУНАРОДНОМУ ДНЮ ЗАЩИТЫ ДЕТЕЙ» ПРЕПОДАВАТЕЛИ КАФЕДРЫ ПЕДАГОГИКИ И ФИЛОЛОГИИ ПО ИНИЦИАТИВЕ РОЗМЕТОВОЙ С.В., ПРЕДСЕДАТЕЛЯ КОМИТЕТА ЖЕНЩИН ТЕХНОЛОГИЧЕСКОГО УНИВЕРСИТЕТА УРГЕНЧ-РАНЧ');

  return (
    <div cmsKey="pages/news/NewsUnversity/div1" className="news_page">
      <Btns activeButton={activeButton} setActiveButton={setActiveButton} buttons={buttons} />
      <div cmsKey="pages/news/NewsUnversity/div2" className="news_page_main">
        <div cmsKey="pages/news/NewsUnversity/div3" className="news_page_main_news">
          <img cmsKey="pages/news/NewsUnversity/img1" src={newUn} alt="" />
          <h4 cmsKey="pages/news/NewsUnversity/h41" className="title">
            К 1 ИЮНЯ «МЕЖДУНАРОДНОМУ ДНЮ ЗАЩИТЫ ДЕТЕЙ» ПРЕПОДАВАТЕЛИ КАФЕДРЫ ПЕДАГОГИКИ И ФИЛОЛОГИИ ПО ИНИЦИАТИВЕ РОЗМЕТОВОЙ С.В., ПРЕДСЕДАТЕЛЯ КОМИТЕТА ЖЕНЩИН ТЕХНОЛОГИЧЕСКОГО УНИВЕРСИТЕТА УРГЕНЧ-РАНЧ
          </h4>
          <div cmsKey="pages/news/NewsUnversity/div4" className="date_view">
            <p cmsKey="pages/news/NewsUnversity/p1">10/06/24</p>
            <span cmsKey="pages/news/NewsUnversity/span1"><IoEyeSharp cmsGraphic />162</span>
          </div>
          <p cmsKey="pages/news/NewsUnversity/p2" className="desc">
            По случаю праздника «Международный день защиты детей» 1 июня по инициативе С. Розметовой, председателя Комитета женщин Технологического университета Ургенч-Ранч, преподавателей кафедры педагогики и Филолог Н.Мадрахимова, Н.Джаббаровы посетили специализированные дошкольные образовательные организации №22 и №37 города Ургенча, где вручили праздничные подарки обучающимся там детям.

            ✅Ранч – университет больших возможностей!
          </p>
        </div>
      </div>
      <RandomNews />
    </div>
  );
}
