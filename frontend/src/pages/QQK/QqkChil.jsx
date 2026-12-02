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
        return <p>Loading...</p>;
    }

    return (
        <>
            <div className="QqkChil">
                <p className="QqkChil_title">{data[`title_${leng}`]}</p>
                <span className="QqkChil_date">{data.created_at}</span>
                <span className='QqkChil_view'><IoEyeOutline />{data.viewers}</span>
                <span className="lineQqkChil"></span>
                <p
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
