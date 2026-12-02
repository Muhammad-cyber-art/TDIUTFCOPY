import Btns from "../../components/btns/Btns";
import { useContext, useEffect, useState } from "react";

import AppContext from "../../context/AppContext";
import axios from "axios";
import Footer from "../../components/footer/Footer";

export default function Sirtqi() {

    // btn set
    const [activeButton, setActiveButton] = useState(2);

    const buttons = [
        {
            id: 1,
            name_uz: 'Kunduzgi ta’lim yoʻnalishlari',
            name_ru: 'Очное направление образования',
            name_en: 'Full-time education programs',
            link: '/kunduzgi',
        }, 
        {
            id: 5,
            name_uz: 'Onlayn ariza topshirish',
            name_ru: 'Онлайн подача документов',
            name_en: 'Online admission',
            link: 'https://qabul.utu-ranch.uz',
        }
    ]

    // const data = [
    //     {
    //         "code": "60410500",
    //         "program": "Bank ishi va auditi",
    //         "price": "16 016 000"
    //     },
    //     {
    //         "code": "60110500",
    //         "program": "Boshlang'ich ta'lim",
    //         "price": "12 936 000"
    //     },
    //     {
    //         "code": "60410100",
    //         "program": "Buxgalteriya hisobi va audit (tarmoqlar va sohalar bo'yicha)",
    //         "price": "12 936 000"
    //     },
    //     {
    //         "code": "60710600",
    //         "program": "Elektr energetikasi (Tarmoqlar va yo'nalishlar bo'yicha)",
    //         "price": "14 560 000"
    //     },
    //     {
    //         "code": "60310100",
    //         "program": "Iqtisodiyot (tarmoqlar va sohalar bo'yicha)",
    //         "price": "12 936 000"
    //     },
    //     {
    //         "code": "60612100",
    //         "program": "Kiberxavfsizlik injiniringi",
    //         "price": "16 363 648"
    //     },
    //     {
    //         "code": "60610500",
    //         "program": "Kompyuter injiniringi (AT-Servis)",
    //         "price": "16 363 648"
    //     },
    //     {
    //         "code": "60610500",
    //         "program": "Kompyuter injiniringi (Axborot xavfsizligi)",
    //         "price": "16 363 648"
    //     },
    //     {
    //         "code": "60610500",
    //         "program": "Kompyuter injiniringi (Multimedia texnologiyalari)",
    //         "price": "16 363 648"
    //     },
    //     {
    //         "code": "60610500",
    //         "program": "Kompyuter injiniringi (Kompyuter injiniringi)",
    //         "price": "16 363 648"
    //     },
    //     {
    //         "code": "60110300",
    //         "program": "Maktabgacha ta'lim psixologiyasi va pedagogikasi",
    //         "price": "12 040 000"
    //     },
    //     {
    //         "code": "60412500",
    //         "program": "Marketing (tarmoqlar va sohalar bo'yicha)",
    //         "price": "12 936 000"
    //     },
    //     {
    //         "code": "60720800",
    //         "program": "Mashinasozlik texnologiyasi, mashinasozlik ishlab chiqarishini jixozlash va avtomatlashtirish",
    //         "price": "14 610 400"
    //     },
    //     {
    //         "code": "60411200",
    //         "program": "Menejment (tarmoqlar va sohalar bo'yicha)",
    //         "price": "12 936 000"
    //     },
    //     {
    //         "code": "61010300",
    //         "program": "Sport faoliyati (boks)",
    //         "price": "14 560 000"
    //     },
    //     {
    //         "code": "61010300",
    //         "program": "Sport faoliyati (erkin kurash)",
    //         "price": "14 560 000"
    //     },
    //     {
    //         "code": "61010300",
    //         "program": "Sport faoliyati (futbol)",
    //         "price": "14 560 000"
    //     },
    //     {
    //         "code": "61010300",
    //         "program": "Sport faoliyati (voleybol)",
    //         "price": "14 560 000"
    //     },
    //     {
    //         "code": "61010300",
    //         "program": "Sport faoliyati (yengil atletika)",
    //         "price": "14 560 000"
    //     },
    //     {
    //         "code": "61040100",
    //         "program": "Transport Logistikasi (Transport turlari bo'yicha)",
    //         "price": "14 560 000"
    //     },
    //     {
    //         "code": "60712500",
    //         "program": "Transport vositalari muhandisligi (Turlari bo'yicha)",
    //         "price": "14 560 000"
    //     }
    // ]

    const [apiData, setApiData] = useState([])

    const getYonalish = async () => {
        const response = await axios.get(`/backend/category/yonalishlar-sirtqi/`);
        setApiData(response.data);
    }

    useEffect(() => {
        getYonalish()
    }, [])

    const { leng } = useContext(AppContext)

    return (
        <>
            <div cmsKey="pages/Yonalishlar/Sirtqi/div1" className="yonalish">
                <Btns activeButton={activeButton} setActiveButton={setActiveButton} buttons={buttons} />
                <div cmsKey="pages/Yonalishlar/Sirtqi/div2" className="categoryYonlish">
                    <h2 cmsKey="pages/Yonalishlar/Sirtqi/h21" className="categoryYonlish_title">{leng == 'uz' ? "Sirtqi taʻlim yoʻnalishlari" : leng == 'ru' ? "Направления заочной формы обучения" : "Correspondence Education Academic Programs"}</h2>
                    <div cmsKey="pages/Yonalishlar/Sirtqi/div3" className="categoryYonlish_lists">
                        <div cmsKey="pages/Yonalishlar/Sirtqi/div4" className="categoryYonlish_lists_list">
                            <span cmsKey="pages/Yonalishlar/Sirtqi/span1">{leng == 'uz' ? "Yo'nalish kodi" : leng == 'ru' ? "Код направление" : "Academic program code"}</span>
                            <span cmsKey="pages/Yonalishlar/Sirtqi/span2">{leng == 'uz' ? "Yo'nalishlar nomi" : leng == 'ru' ? "Hаправления" : "Academic Programs"}</span>
                            <span cmsKey="pages/Yonalishlar/Sirtqi/span3">{leng == 'uz' ? "Shartnoma narxi" : leng == 'ru' ? "Сумма контракта" : "Tuition fee"}</span>
                        </div>
                        {
                            apiData.map((item, cmsIndex0) => (
                                <div cmsKey="pages/Yonalishlar/Sirtqi/div5" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className="categoryYonlish_lists_list">
                                    <span cmsKey="pages/Yonalishlar/Sirtqi/span4" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}>{item.code}</span>
                                    <span cmsKey="pages/Yonalishlar/Sirtqi/span5" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}>{item[`name_${leng}`]}</span>
                                    <span cmsKey="pages/Yonalishlar/Sirtqi/span6" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}>{item.price} {leng == 'uz' ? "so'm" : leng == 'ru' ? 'сум' : "uzs"}</span>
                                </div>
                            ))
                        }
                    </div>
                </div>
                {
                    leng == 'uz' ? (
                        <div cmsKey="pages/Yonalishlar/Sirtqi/div6" className="eslatma">
                            <p cmsKey="pages/Yonalishlar/Sirtqi/p1">Eslatma: Ikkinchi mutaxassislikga barcha yo'nalishlar bo'yicha 2 kursdan qabul qilinadi (2024-2025 o'quv yilida ochilgan yo'nalishlaridan tashqari).</p>
                            <p cmsKey="pages/Yonalishlar/Sirtqi/p2">*60110400 - Boshlang'ich ta'lim va 60111200 -Jismoniy madaniyat yo'nalishining sirtqi ta'lim shakliga hujjat topshirish uchun kamida 5 yillik pedagogik stajga ega bo'lish talab qilinadi. **60730900 - Shahar qurilish va loyihalash va 60730100 - Arxitektura yo'nalishlarning sirtqi ta'lim shakliga talabalar imtihon asosida qabul qilinadi</p>
                        </div>
                    ) : leng == 'ru' ? (
                        <div cmsKey="pages/Yonalishlar/Sirtqi/div7" className="eslatma">
                            <p cmsKey="pages/Yonalishlar/Sirtqi/p3">ПРИМЕЧАНИЕ: На вторую специальность прием по всем направлением осуществляется со второго курса.</p>
                            <p cmsKey="pages/Yonalishlar/Sirtqi/p4">- *60110400 – Для подачи документов на заочное направление обучения «Начальное образование», требуется как минимум, наличие пятилетнего педагогического стажа.</p>
                        </div>
                    ) :
                        (
                            <div cmsKey="pages/Yonalishlar/Sirtqi/div8" className="eslatma">
                                <p cmsKey="pages/Yonalishlar/Sirtqi/p5">Admission to the second specialty begins from the 2nd year for all fields (except for those newly opened in the 2024-2025 academic year).</p>
                                <p cmsKey="pages/Yonalishlar/Sirtqi/p6">A minimum of 5 years of pedagogical experience is required to apply for the correspondence education program in 60110400 - Primary Education and 60111200 - Physical Education Students applying for the correspondence program in 60730900 - Urban Planning and Design and 60730100 - Architecture are admitted based on examination results.</p>
                            </div>
                        )
                }
            </div>
            <Footer />
        </>
    )
}
