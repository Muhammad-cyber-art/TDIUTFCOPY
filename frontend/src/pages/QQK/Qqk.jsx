import { useContext, useEffect, useState } from 'react'

import axios from 'axios';
import DOMPurify from 'dompurify'
import { Link } from 'react-router-dom';
import AppContext from '../../context/AppContext';

export default function Qqk() {

    const [data, setData] = useState([]);
    const getData = async () => {
        const response = await axios.get(`/backend/news/maqolalar/`);
        setData(response.data)
    }

    useEffect(() => {
        getData()
    }, [])

    const {leng} = useContext(AppContext)

    return (
        <>
            <div cmsKey="pages/QQK/Qqk/div1" className="qqk_con">
                <p cmsKey="pages/QQK/Qqk/p1" className="qqkTtitle">{leng == 'uz' ? "Maqolalar" : leng == 'ru' ? "Статьи" : "Articles"}</p>
                <div cmsKey="pages/QQK/Qqk/div2" className="qqkBoxs">
                    {
                        data.map((item, cmsIndex0) => (
                            <Link cmsKey="pages/QQK/Qqk/Link1" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} to={`/qqk/${item.id}`}>
                                <div cmsKey="pages/QQK/Qqk/div3" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className="qqkBox">
                                    <p cmsKey="pages/QQK/Qqk/p2" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className="qqkBoxs_title">{item[`title_${leng}`]}</p>
                                    <span cmsKey="pages/QQK/Qqk/span1" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item[`desc_${leng}`].substring(0, 299) + "...") }}></span>
                                    <span cmsKey="pages/QQK/Qqk/span2" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}>{item.created_at}</span>
                                </div>
                            </Link>
                        ))
                    }
                </div>
            </div>
        </>
    )
}
