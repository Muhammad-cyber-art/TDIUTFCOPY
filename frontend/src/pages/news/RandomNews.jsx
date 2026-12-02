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
            <div className="moreNews">
                <div className="moreNews_header">
                    <h1>{leng == 'uz' ? "KO'PROQ YANGILIKLAR" : leng == 'ru' ? "Больше новостей" : "MORE NEWS"}</h1>
                    <Link to={"/newsAll"}><button>{leng == 'uz' ? "Yana" : leng == 'ru' ? "Все" : "All"}</button></Link>
                </div>
                <div className="moreNews_main">
                    {
                        newsData.slice(0, 5).map(item => (
                            <div className="moreNews_main_news" key={item.id}>
                                <img src={item.image} alt="" />
                                <Link to={`/news/${item.id}`}><p className="title">{item[`title_${leng}`].slice(0, 100)}...</p></Link>
                                <div className="date_view">
                                    <p>{item.created_at}</p>
                                    <span><IoEyeSharp />{item.views}</span>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}
