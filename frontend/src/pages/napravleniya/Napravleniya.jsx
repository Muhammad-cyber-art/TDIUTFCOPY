import React, { useContext } from 'react';
const garphLine = "/static/media/garphLine.816f204608a859c6e3239993f627954a.svg";
const monyIcon = "/static/media/money.3aa5be4ba28f9e70b241d75001b16f4f.svg";
const manageUserIcon = "/static/media/manageUser.b24294bd5127574789e5b0deccaa48e6.svg";
const marketingIcon = "/static/media/marketingIcon.49b05b4c0777681d90de0f1ac1da2053.svg";
const golobalIcon = "/static/media/globalIcon.b40153ca24c48ea7c8c947f172afe06b.svg";
const headIcon = "/static/media/miyaIcon.da1e80904040ba37d81ddc5419beeb3e.svg";
const CalIcon = "/static/media/Calculate.90000776e2e2b6f45cf2ab21ecf6805c.svg";
const KiICon = "/static/media/KiIcon.67b4629690af6b28edd64cb0a6d266f8.svg";
const KbiIcon = "/static/media/KbIIcon.75c50d22e9c7446475492f68f27d942c.svg";
const SetIcon = "/static/media/setIcon.d660b56e0aea3ae45f3aaa67babedb24.svg";
const CarIcon = "/static/media/carIcon.b2dd913abd3e52bce8d2afa1838743cc.svg";
const BookIcon = "/static/media/bookIcon.daecd3e91568fa73ce4d94281c56ead0.svg";
const BankIcon = "/static/media/bankIcon.b811bcfc96860691f3fc1ce7d6863e51.svg";
const enrgyIcon = "/static/media/enrgyIcon.9adfb62378f08475491b92bf6c9514f0.svg";
const masterSetIcon = "/static/media/masterSet.615b63fe77f1a8e1d571e38d1ed033b5.svg";
const arrowBoxIcon = "/static/media/arrowBoxIcon.8de549e76b85259712291c5d04a314f9.svg";
const BollIcon = "/static/media/bollIcon.a40011a7b0799e477e3d525c29d67f90.svg";
const MenuBookIcon = "/static/media/menuBook.429b233c683352037094a9d1f29c7a75.svg";

import AppContext from '../../context/AppContext';

export default function Napravlenya() {
    const textYonalish = [
        {
            "code": "603.01",
            "ru": "Экономика",
            "en": "Economics",
            "uz": "Iqtisodiyot",
            "icon": garphLine
        },
        {
            "code": "6041030",
            "ru": "Бухгалтерский учёт и аудит",
            "en": "Accounting and Auditing",
            "uz": "Buxgalteriya hisobi va audit",
            "icon": monyIcon
        },
        {
            "code": "60310300",
            "ru": "Управление",
            "en": "Management",
            "uz": "Menejment",
            "icon": manageUserIcon
        },
        {
            "code": "603.02",
            "ru": "Маркетинг",
            "en": "Marketing",
            "uz": "Marketing",
            "icon": marketingIcon
        },
        {
            "code": null,
            "ru": "Русский язык в группах других языков",
            "en": "Russian Language in Other Language Groups",
            "uz": "O’zga tili guruhlarda rus tili",
            "icon": golobalIcon
        },
        {
            "code": null,
            "ru": "Психология и педагогика дошкольного образования",
            "en": "Preschool Education Psychology and Pedagogy",
            "uz": "Maktabgacha ta’lim psixologiyasi va pedagogikasi",
            "icon": headIcon
        },
        {
            "code": null,
            "ru": "Бухгалтерский учёт и аудит",
            "en": "Accounting and Auditing",
            "uz": "Buxgalteriya hisobi va audit",
            "icon": CalIcon
        },
        {
            "code": null,
            "ru": "Компьютерная инженерия",
            "en": "Computer Engineering",
            "uz": "Kompyuter injiniringi",
            "icon": KiICon
        },
        {
            "code": null,
            "ru": "Инжиниринг кибербезопасности",
            "en": "Cybersecurity Engineering",
            "uz": "Kibervafvsizlik injiniringi",
            "icon": KbiIcon
        },
        {
            "code": null,
            "ru": "Технология машиностроения, оборудование и автоматизация",
            "en": "Machine Building Technology, Manufacturing and Automation",
            "uz": "Mashinasozlik texnologiyasi, ishlab chiqarish va avtomatlashtirish",
            "icon": SetIcon
        },
        {
            "code": null,
            "ru": "Оборудование и технология машиностроения",
            "en": "Transport Vehicle Engineering",
            "uz": "Transport vositalari muhandisligi",
            "icon": CarIcon
        },
        {
            "code": null,
            "ru": "Начальное образование",
            "en": "Primary Education",
            "uz": "Boshlang’ich ta’lim",
            "icon": BookIcon
        },
        {
            "code": null,
            "ru": "Банковское дело и аудит",
            "en": "Banking and Auditing",
            "uz": "Bank ishi va auditi",
            "icon": BankIcon
        },
        {
            "code": null,
            "ru": "Электроэнергетика",
            "en": "Electric Power Engineering",
            "uz": "Elektr energetikasi",
            "icon": enrgyIcon
        },
        {
            "code": null,
            "ru": "Инженерия транспортных средств",
            "en": "Transport Vehicle Engineering",
            "uz": "Transport vositalari muhandisligi",
            "icon": masterSetIcon
        },
        {
            "code": null,
            "ru": "Логистика",
            "en": "Logistics",
            "uz": "Logistikasi",
            "icon": arrowBoxIcon
        },
        {
            "code": null,
            "ru": "Спортивная деятельность (бокс)",
            "en": "Sports Activity (Boxing)",
            "uz": "Sport faoliyati (boks)",
            "icon": BollIcon
        },
        {
            "code": null,
            "ru": "Педагогика и психология",
            "en": "Pedagogy and Psychology",
            "uz": "Pedagogika va psixologiya",
            "icon": MenuBookIcon
        }
    ];

    const { leng } = useContext(AppContext);

    return (
        <div cmsKey="pages/napravleniya/Napravleniya/div1" className="napravleniya">
            <p cmsKey="pages/napravleniya/Napravleniya/p1" className="study_title">{leng == 'uz' ? "TA’LIM YOʻNALISHLARI" : leng == 'ru' ? "НАПРАВЛЕНИЯ ОБУЧЕНИЯ" : "FIELDS OF STUDY" }</p>
            <div cmsKey="pages/napravleniya/Napravleniya/div2" className="study_btnAnim_line2">
                {textYonalish.map((item, index) => (
                    <button cmsKey="pages/napravleniya/Napravleniya/button1" cmsItem={[(item?.id ?? item?.code ?? index)].join(".")} key={index}>
                        <img cmsKey="pages/napravleniya/Napravleniya/img1" cmsItem={[(item?.id ?? item?.code ?? index)].join(".")} src={item.icon} alt={item.ru} />
                        {item[leng]}
                    </button>
                ))}
            </div>
        </div>
    );
}
