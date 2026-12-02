import { Link } from "react-router-dom";
import { IoEyeSharp } from 'react-icons/io5'
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import AppContext from "../../context/AppContext";

export default function RandomNews() {

    const [newsData, setNewsData] = useState([])
    const getNewsData = async () => {
        const response = await axios.get(`/backend/news/yangiliklar/`);
        setNewsData(response.data.results)
    }

    useEffect(() => {
        getNewsData()
    }, [])

    const { leng } = useContext(AppContext);

    return (
        <>
            <div cmsKey="pages/news/RandomNews/div1" className="moreNews">
                <div cmsKey="pages/news/RandomNews/div2" className="moreNews_header">
                    <h1 cmsKey="pages/news/RandomNews/h11">{leng == 'uz' ? "KO'PROQ YANGILIKLAR" : leng == 'ru' ? "Больше новостей" : "MORE NEWS"}</h1>
                    <Link cmsKey="pages/news/RandomNews/Link1" to={"/newsAll"}><button cmsKey="pages/news/RandomNews/button1">{leng == 'uz' ? "Yana" : leng == 'ru' ? "Все" : "All"}</button></Link>
                </div>
                <div cmsKey="pages/news/RandomNews/div3" className="moreNews_main">
                    {
                        newsData.slice(0, 5).map((item, cmsIndex0) => (
                            <div cmsKey="pages/news/RandomNews/div4" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className="moreNews_main_news" key={item.id}>
                                <img cmsKey="pages/news/RandomNews/img1" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} src={item.image} alt="" />
                                <Link cmsKey="pages/news/RandomNews/Link2" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} to={`/news/${item.id}`}><p cmsKey="pages/news/RandomNews/p1" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className="title">{item[`title_${leng}`].slice(0, 100)}...</p></Link>
                                <div cmsKey="pages/news/RandomNews/div5" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className="date_view">
                                    <p cmsKey="pages/news/RandomNews/p2" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}>{item.created_at}</p>
                                    <span cmsKey="pages/news/RandomNews/span1" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}><IoEyeSharp cmsGraphic />{item.views}</span>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}
