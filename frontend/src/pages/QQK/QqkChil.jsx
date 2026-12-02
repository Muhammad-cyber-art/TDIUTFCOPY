import { useContext, useEffect, useState } from 'react';

import axios, { AxiosError } from 'axios';
import { useParams } from 'react-router-dom';
import DOMPurify from 'dompurify';
import Footer from '../../components/footer/Footer';
import { IoEyeOutline } from "react-icons/io5";
import AppContext from '../../context/AppContext';

export default function QqkChil() {
    const [data, setData] = useState(null);
    const { id } = useParams();
    const {leng} = useContext(AppContext)

    const getData = async () => {
        try {
            const response = await axios.get(`/backend/news/maqolalar/${id}`);
            setData(response.data);
            console.log(response.data);
        } catch (error) {
            if (error instanceof AxiosError) {
                console.error("Error fetching data:", error.message);
            } else {
                console.error("Unexpected error:", error);
            }
        }
    };

    useEffect(() => {
        if (id) {
            getData();
        }
    }, [id]);

    if (!data) {
        return <p cmsKey="pages/QQK/QqkChil/p1">Loading...</p>;
    }

    return (
        <>
            <div cmsKey="pages/QQK/QqkChil/div1" className="QqkChil">
                <p cmsKey="pages/QQK/QqkChil/p2" className="QqkChil_title">{data[`title_${leng}`]}</p>
                <span cmsKey="pages/QQK/QqkChil/span1" className="QqkChil_date">{data.created_at}</span>
                <span cmsKey="pages/QQK/QqkChil/span2" className='QqkChil_view'><IoEyeOutline cmsGraphic />{data.viewers}</span>
                <span cmsKey="pages/QQK/QqkChil/span3" className="lineQqkChil"></span>
                <p cmsKey="pages/QQK/QqkChil/p3"
                    className="QqkChil_text"
                    dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(data[`desc_${leng}`])
                    }}
                ></p>
            </div>
            <Footer />
        </>
    );
}
