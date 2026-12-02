import { useState } from "react";
import Btns from "../../components/btns/Btns";
const image1 = "/static/media/янги Устав UTU_RANCH 15.11.23 (2)_page-0001.a89e3c7811848dd4995a.jpg";
const image2 = "/static/media/янги Устав UTU_RANCH 15.11.23 (2)_page-0002.3de940a810f33df18aba.jpg";
const image3 = "/static/media/янги Устав UTU_RANCH 15.11.23 (2)_page-0003.bf0eaa28f591b6b311e3.jpg";
const image4 = "/static/media/янги Устав UTU_RANCH 15.11.23 (2)_page-0004.d0dd54619c235383bfcb.jpg";
const image5 = "/static/media/янги Устав UTU_RANCH 15.11.23 (2)_page-0005.4107039e2ad7acd9bbe7.jpg";
const image6 = "/static/media/янги Устав UTU_RANCH 15.11.23 (2)_page-0006.c85909d228bd1aa9cf87.jpg";
const image7 = "/static/media/янги Устав UTU_RANCH 15.11.23 (2)_page-0007.52a6836b22109b3f12b4.jpg";
const image8 = "/static/media/янги Устав UTU_RANCH 15.11.23 (2)_page-0008.57b7c7319a15aa4928de.jpg";
const image9 = "/static/media/янги Устав UTU_RANCH 15.11.23 (2)_page-0009.3d55f46edb1efd4da036.jpg";
const image10 = "/static/media/янги Устав UTU_RANCH 15.11.23 (2)_page-0010.cd9775ab3310bf58b039.jpg";

import Footer from "../../components/footer/Footer";

export default function Regulation() {

    // btn set
    const [activeButton, setActiveButton] = useState(7);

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

    return (
        <>
            <div cmsKey="pages/Regulation/Regulation/div1" className="ustav">
                <Btns activeButton={activeButton} setActiveButton={setActiveButton} buttons={buttons} />
                <div cmsKey="pages/Regulation/Regulation/div2" className="ustavImgs">
                    <img cmsKey="pages/Regulation/Regulation/img1" src={image1} alt="" />
                    <img cmsKey="pages/Regulation/Regulation/img2" src={image2} alt="" />
                    <img cmsKey="pages/Regulation/Regulation/img3" src={image3} alt="" />
                    <img cmsKey="pages/Regulation/Regulation/img4" src={image4} alt="" />
                    <img cmsKey="pages/Regulation/Regulation/img5" src={image5} alt="" />
                    <img cmsKey="pages/Regulation/Regulation/img6" src={image6} alt="" />
                    <img cmsKey="pages/Regulation/Regulation/img7" src={image7} alt="" />
                    <img cmsKey="pages/Regulation/Regulation/img8" src={image8} alt="" />
                    <img cmsKey="pages/Regulation/Regulation/img9" src={image9} alt="" />
                    <img cmsKey="pages/Regulation/Regulation/img10" src={image10} alt="" />
                </div>
            </div>
            <Footer />
        </>
    )
}
