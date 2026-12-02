import React, { useContext, useEffect, useState } from 'react';

import Btns from '../../components/btns/Btns';
const researchAndLearn = "/static/media/researchAndLearn.dc471dea283418940ae3.gif";
import { Link } from 'react-router-dom';
const logoTop = "/static/media/logoBax.ff407799169d901643e0292acc31db1a.svg";
const logoMain = "/static/media/logomain.c5d570b1129f5a8640109953fbef1073.svg";
import DOMPurify from 'dompurify';
import axios from 'axios';
import AppContext from '../../context/AppContext';
import Footer from '../../components/footer/Footer';

export default function About() {

    // btn set
    const [activeButton, setActiveButton] = useState(1);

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

    const [aboutData, setAboutData] = useState([])

    const getAboutData = async () => {
        try {
            const response = await axios.get('/backend/category/obuniversitet/');
            setAboutData(response.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    }

    useEffect(() => {
        getAboutData();
    }, []);

    // lenguage

    const { leng } = useContext(AppContext)

    return (
        <>
        <div cmsKey="pages/about_page/About/div1" className="aboutPage">
            <Btns activeButton={activeButton} setActiveButton={setActiveButton} buttons={buttons} />
            {
                aboutData.map((item, index) => (
                    <div cmsKey="pages/about_page/About/div2" cmsItem={[(item?.id ?? item?.code ?? index)].join(".")} key={index} className="aboutPage_main">
                        <div cmsKey="pages/about_page/About/div3" cmsItem={[(item?.id ?? item?.code ?? index)].join(".")} className="aboutPage_main_logo">
                            <img cmsKey="pages/about_page/About/img1" cmsItem={[(item?.id ?? item?.code ?? index)].join(".")} src={logoTop} alt="Logo Top" />
                            <img cmsKey="pages/about_page/About/img2" cmsItem={[(item?.id ?? item?.code ?? index)].join(".")} src={logoMain} alt="Logo Main" />
                        </div>
                        <div cmsKey="pages/about_page/About/div4" cmsItem={[(item?.id ?? item?.code ?? index)].join(".")} className="aboutPage_main_title">
                            <p cmsKey="pages/about_page/About/p1" cmsItem={[(item?.id ?? item?.code ?? index)].join(".")}>{item[`title_${leng}`]}</p>
                            {/* <p>{leng == 'uz' ? "(rektor bayonoti)" : leng == 'ru' ? "(заявление ректора)" : "(rector's statement)"}</p> */}
                        </div>
                        <p cmsKey="pages/about_page/About/p2" cmsItem={[(item?.id ?? item?.code ?? index)].join(".")} className='aboutPage_info' dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item[`desc_${leng}`]) }}></p>
                    </div>
                ))
            }
        </div>
        <Footer />
        </>
    );
}
