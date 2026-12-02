import Btns from '../../components/btns/Btns';
import { useContext, useEffect, useState } from 'react';

import axios from 'axios';
import DOMPurify from 'dompurify';
import Loading from '../../components/loading/Loading';
import AppContext from '../../context/AppContext';
import Footer from '../../components/footer/Footer';

export default function Rules() {
    const [activeButton, setActiveButton] = useState(5);

    const buttons = [
        {
            id: 1,
            name_uz: 'Universitet haqida',
            name_ru: 'Об Университете',
            name_en: 'About University',
            link: '/about',
        },
        {
            id: 2,
            name_uz: 'Kafedralar',
            name_ru: 'Факультеты',
            name_en: 'Faculties',
            link: '/department',
        },
        {
            id: 3,
            name_uz: 'Markaz va boʻlimlar',
            name_ru: 'Центры и Отделы',
            name_en: 'Centers and other departments',
            link: '/departments',
        },
        {
            id: 4,
            name_uz: 'Rektorat',
            name_ru: 'Ректорат',
            name_en: 'University Rectorate',
            link: '/rektorat',
        },
        {
            id: 5,
            name_uz: 'Universitet ichki mehnat tartib qoidalar',
            name_ru: 'Кодекс внутреннего трудового порядка университета',
            name_en: 'BEHAVIORAL CODE',
            link: '/rules',
        },
        {
            id: 6,
            name_uz: 'Universitet odob-axloq qoidalari',
            name_ru: 'Кодекс поведения',
            name_en: 'BEHAVIORAL CODE',
            link: '/rulesEtika',
        },
        {
            id: 7,
            name_uz: 'Universitet nizomi',
            name_ru: 'Устав Университета',
            name_en: 'University charter',
            link: '/regulation',
        },
        {
            id: 8,
            name_uz: "Universitet tashkiliy tuzilmasi",
            name_ru: "Cтруктура Университета",
            name_en: "Structure of the University",
            link: "/tashkiliytuzilmasi"
        }
    ]

    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true); // Loading state
    const { leng } = useContext(AppContext);

    const getData = async () => {
        try {
            const response = await axios.get(`/backend/category/universitetichkitartibqonunlari/`);
            setData(response.data);
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false); // Set loading to false after data is fetched or if an error occurs
        }
    }

    useEffect(() => {
        getData();
    }, []);

    if (loading) {
        return <Loading />; // Render loading indicator while data is being fetched
    }

    return (
        <>
            <div cmsKey="pages/rules/Rules/div1" className="rules">
                <Btns activeButton={activeButton} setActiveButton={setActiveButton} buttons={buttons} />
                {
                    data.map((item, cmsIndex0) => (
                        <p cmsKey="pages/rules/Rules/p1" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className='rulesmaintext' dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item[`descriptions_${leng}`]) }}></p>
                    ))
                }
            </div>
            <Footer />
        </>
    )
}
