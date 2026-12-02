import Btns from "../../components/btns/Btns";

import { useContext, useEffect, useState } from "react";
import { IoEyeSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import axios from 'axios';
import AppContext from '../../context/AppContext';

export default function NewsAll() {
    const [activeButton, setActiveButton] = useState(1);

    const buttons = [
        {
            id: 1,
            name_uz: 'Yangiliklar',
            name_ru: 'Новости',
            name_en: 'News',
            link: '/newsAll',
        },
        {
            id: 2,
            name_uz: 'Ommaviy tadbirlar',
            name_ru: 'Публичные мероприятия',
            name_en: 'Public Events',
            link: '/publicNews',
        },
        {
            id: 3,
            name_uz: 'Universitet',
            name_ru: 'Университет',
            name_en: 'University',
            link: '/newsUnversity',
        },
        {
            id: 4,
            name_uz: 'Xalqaro munosabatlar',
            name_ru: 'Международные отношения',
            name_en: 'International Relations',
            link: '/xalqaroNews',
        }
    ];

    const [newsData, setNewsData] = useState([]);
    const [nextPage, setNextPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);
    const [requestedPage, setRequestedPage] = useState({ number: 1 });
    const { leng } = useContext(AppContext);

    useEffect(() => {
        const controller = new AbortController();
        const number = requestedPage.number;
        async function load() {
            try {
                const { data } = await axios.get("/backend/news/yangiliklar/", {
                    params: { page: number }, signal: controller.signal,
                });
                if (controller.signal.aborted) return;
                setNewsData(previous => number === 1 ? data.results : [...previous, ...data.results]);
                setNextPage(data.next ? number + 1 : null);
            } catch {
                if (!controller.signal.aborted) setFailed(true);
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }
        load();
        return () => controller.abort();
    }, [requestedPage]);

    function loadMoreNews() {
        setLoading(true);
        setFailed(false);
        setRequestedPage({ number: nextPage });
    }

    return (
        <div className="newsAll">
            <Btns activeButton={activeButton} setActiveButton={setActiveButton} buttons={buttons} />
            <p className="newsAll_title">
                {leng === 'uz' ? "Ko'proq yangiliklar" : leng === 'ru' ? "Больше новостей" : "More news"}
            </p>
            <div className="newsAll_main">
                {newsData.map((item) => (
                    <div className="moreNews_main_news" key={item.id}>
                        <img src={item.image} alt="" />
                        <Link to={`/news/${item.id}`}>
                            <p className="title">{item[`title_${leng}`]?.slice(0, 100)}...</p>
                        </Link>
                        <div className="date_view">
                            <p>{item.created_at}</p>
                            <span>
                                <IoEyeSharp /> {item.views}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
            {failed && <p role="alert">{{ uz: "Yangiliklarni yuklab bo‘lmadi. Qayta urinib ko‘ring.", ru: "Не удалось загрузить новости. Попробуйте ещё раз.", en: "Could not load news. Please try again." }[leng]}</p>}
            {nextPage !== null && (
                <button className='moreNewsBtn' onClick={loadMoreNews} disabled={loading}>
                    {loading ? (
                        leng === 'uz' ? "Yuklanmoqda..." : leng === 'ru' ? "Загрузка..." : "Loading..."
                    ) : (
                        leng === 'uz' ? "Ko'proq" : leng === 'ru' ? "еще" : "More"
                    )}
                </button>
            )}
        </div>
    );
}
