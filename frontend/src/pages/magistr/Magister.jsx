import Btns from "../../components/btns/Btns";
import { useContext, useEffect, useState } from "react";
import AppContext from "../../context/AppContext";
import Footer from "../../components/footer/Footer";
import axios from "axios";

export default function Magister() {

    // btn set
    const [activeButton, setActiveButton] = useState(1);

    const buttons = [
        {
            id: 1,
            name_uz: "Magistratura",
            name_ru: 'Магистратура',
            name_en: "Master's degree",
            link: '/magistratura',
        },
    ]

    const [data , setData] = useState([])
    const getData = async () => {
        const response = await axios.get(`/backend/category/yonalishlar-magister/`);
        setData(response.data)
    } 
    useEffect(() => {
        getData()
    }, [])

    const { leng } = useContext(AppContext)

    return (
        <>
            <div cmsKey="pages/magistr/Magister/div1" className="yonalish">
                <Btns activeButton={activeButton} setActiveButton={setActiveButton} buttons={buttons} />
                <div cmsKey="pages/magistr/Magister/div2" className="categoryYonlish">
                    <h2 cmsKey="pages/magistr/Magister/h21" className="categoryYonlish_title">{leng == 'uz' ? "Magistratura" : leng == 'ru' ? "Магистратура" : "Master's degree"}</h2>
                    <div cmsKey="pages/magistr/Magister/div3" className="categoryYonlish_lists">
                        <div cmsKey="pages/magistr/Magister/div4" className="categoryYonlish_lists_list">
                            <span cmsKey="pages/magistr/Magister/span1">{leng == 'uz' ? "Yo'nalish kodi" : leng == 'ru' ? "Код направление" : "Academic program code"}</span>
                            <span cmsKey="pages/magistr/Magister/span2">{leng == 'uz' ? "Yo'nalishlar nomi" : leng == 'ru' ? "Hаправления" : "Academic Programs"}</span>
                            <span cmsKey="pages/magistr/Magister/span3">{leng == 'uz' ? "Shartnoma narxi" : leng == 'ru' ? "Сумма контракта" : "Tuition fee"}</span>
                        </div>
                        {
                            data.map((item, cmsIndex0) => (
                                <div cmsKey="pages/magistr/Magister/div5" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} className="categoryYonlish_lists_list">
                                    <span cmsKey="pages/magistr/Magister/span4" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}>{item.code}</span>
                                    <span cmsKey="pages/magistr/Magister/span5" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}>{item[`name_${leng}`]}</span>
                                    <span cmsKey="pages/magistr/Magister/span6" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}>{item.price} {leng == 'uz' ? "so'm" : leng == 'ru' ? 'сум' : "uzs"}</span>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
