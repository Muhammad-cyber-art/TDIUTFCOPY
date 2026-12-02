import Btns from "../../components/btns/Btns";

import { useContext, useEffect, useState } from "react";
import { IoEyeSharp } from "react-icons/io5";

const newsImg = "/static/media/news.f085d328691afcd80e28.png";
const newsImg2 = "/static/media/news2.8d897ad50f4a5125cf2d.png";
const newsImg3 = "/static/media/news3.40b3796627f4aa275288.png";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import DOMPurify from "dompurify";
import RandomNews from "./RandomNews";
import AppContext from "../../context/AppContext";

export default function News() {
  const [activeButton, setActiveButton] = useState(1);
  const [newsData, setNewsData] = useState([]);
  const [error, setError] = useState(null);
  const { id } = useParams();

  const { leng } = useContext(AppContext)

  const text = 'К 1 ИЮНЯ «МЕЖДУНАРОДНОМУ ДНЮ ЗАЩИТЫ ДЕТЕЙ» ПРЕПОДАВАТЕЛИ КАФЕДРЫ ПЕДАГОГИКИ И ФИЛОЛОГИИ ПО ИНИЦИАТИВЕ РОЗМЕТОВОЙ С.В., ПРЕДСЕДАТЕЛЯ КОМИТЕТА ЖЕНЩИН ТЕХНОЛОГИЧЕСКОГО УНИВЕРСИТЕТА УРГЕНЧ-РАНЧ';

  const buttons = [
    { id: 1, name_uz: 'Yangiliklar', name_ru: 'Новости', name_en: 'News', link: '/newsAll' },
    { id: 2, name_uz: 'Ommaviy tadbirlar', name_ru: 'Публичные мероприятия', name_en: 'Public Events', link: '/publicNews' },
    { id: 3, name_uz: 'Universitet', name_ru: 'Университет', name_en: 'University', link: '/newsUnversity' },
    { id: 4, name_uz: 'Xalqaro munosabatlar', name_ru: 'Международные отношения', name_en: 'International Relations', link: '/xalqaroNews' }
  ];
  
  useEffect(() => {
    const getNewsData = async () => {
      try {
        const response = await axios.get(`/backend/news/yangiliklar/${id}/`);
        const data = response.data;

        // If data is not an array, convert it to one
        setNewsData(Array.isArray(data) ? data : [data]);
      } catch (error) {
        setError('Failed to fetch news data.');
      }
    };

    getNewsData();
  }, [id]);

  if (error) {
    return <div cmsKey="pages/news/News/div1">{error}</div>;
  }

  if (!Array.isArray(newsData) || newsData.length === 0) {
    return <div cmsKey="pages/news/News/div2">Loading...</div>;
  }

  return (
    <div cmsKey="pages/news/News/div3" className="news_page">
      <Btns activeButton={activeButton} setActiveButton={setActiveButton} buttons={buttons} />
      {newsData.map((item, cmsIndex0) => (
        <div cmsKey="pages/news/News/div4" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className="news_page_main" key={item.id}>
          <div cmsKey="pages/news/News/div5" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className="news_page_main_news">
            <img cmsKey="pages/news/News/img1" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} src={item.image || 'path/to/default/image.png'} alt={item.title_uz || 'No Image'} />
            <h4 cmsKey="pages/news/News/h41" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className="title">{item[`title_${leng}`]}</h4>
            <div cmsKey="pages/news/News/div6" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className="date_view">
              <p cmsKey="pages/news/News/p1" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}>{item.created_at}</p>
              <span cmsKey="pages/news/News/span1" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}><IoEyeSharp cmsGraphic />{item.views}</span>
            </div>
            <p cmsKey="pages/news/News/p2" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item[`desc_${leng}`])}} className="desc"></p>
          </div>
        </div>
      ))}
      <RandomNews />
    </div>
  );
}
