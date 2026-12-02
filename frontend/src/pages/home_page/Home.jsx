import React, { useEffect, useRef, useState, useLayoutEffect, useContext } from 'react';

const title_ru = "/static/media/title_ru.ec167194d510877f47a4c49b607202b9.svg";
const title_en = "/static/media/title_en.9cc83034bf050344c12764859e11cf26.svg";
const title_uz = "/static/media/title_uz.0e4af9578046c22651c3572a876429b4.svg";
const headerUser = "/static/media/userHomeHeader.3f13b181bf59ecdb5223fac8947e577d.svg";
const ranchAfter = "/static/media/ranchAfter7.60370a13c0e25a4af7b0.png";
const ranchBefore = "/static/media/ranchBefore7.d79308645f34a3a23df9.png";
const ranchLogoReft1 = "/static/media/logoRight1.701ec19f51fdaf1b64f2aa51fff6cf22.svg";
const ranchLogoReft2 = "/static/media/logoRight2.a376b4835777eeeefa4553e2e4b03df1.svg";
const ranchLogoReft3 = "/static/media/logoRight3.c7e2f6e670c9d427ebb708ce04df77df.svg";
const operatorSmile = "/static/media/operatorSmail.0a224c369eb7cb76a3ed14b07f3a2efa.svg";
const instagramIcon = "/static/media/instagramIcon.dbcfca19fa1cfe74b003e6e76ec59e1d.svg";
const telegramIcon = "/static/media/telegramIcon.f78eb09486f26adfebdf7000511389ae.svg";
const youtubeIcon = "/static/media/youtubeIcon.b3d40c005cb405f5f21c0e740d08756b.svg";
const mailIcon = "/static/media/mailIcon.a7d210a22e6d0faa77b513d18bb9115f.svg";
import HomeAboutSwiper from '../../components/homeAboutSwiper/HomeAboutSwiper';
const instaEffect = "/static/media/gifInsta.16c47e8e86e4c96d9eb0.gif";
const usernot = "/static/media/userNot.88d721c36cc1387fe369ead3c66ea285.svg";
const newsImg = "/static/media/newsImg.60b58047db3f2e2b6b2b.png";
import { IoEyeSharp } from "react-icons/io5";
const text50 = "/static/media/text.8cbf41b401f12532f27ff99133eb0d01.svg";
const text50Bbg = "/static/media/Subtract.fcbe77438469d319387870e2df185242.svg";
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
const plan_vdImg = "/static/media/plan_vd.306780d2088694322658.png";
const unBg = "/static/media/unBg.c7af3acba4dc731d08f5c1aaba68a502.svg";
const unImg2 = "/static/media/ranchBgDark.59de70c226698291a0cf.png";
const plan1 = "/static/media/plan1.de266218136823878216.png";
const plan2 = "/static/media/plan2.9d5510683e6d22d11fa0.png";
const plan3 = "/static/media/plan3.0127f15bafd3ed503c42.png";
const plan4 = "/static/media/plan4.cf62e0097012d9660c2e.png";
const partnorIMg = "/static/media/partnorImg2.d3186fc0030e262dd7de86332b8b8a21.svg";
import { MdPhonelinkRing } from "react-icons/md";
import { MdMailOutline } from "react-icons/md";
import Footer from '../../components/footer/Footer';
const shoir = "/static/media/shoir2.9220c38350a744394b98.png";
const menu1 = "/static/media/menu.28b3dc9fb33e9e39bf4c687c996d97bd.svg";
const menu2 = "/static/media/Rectangle 3 (2).caaeee3684f3d0926b343cfe82313381.svg";
const menuBg = "/static/media/ranchAfter.5b79317b8bd3251a9c81.png";
const nazadMenu = "/static/media/nazad.ecf4ae5079aa235ea01d3b29f3246904.svg";
const ranchBgRes = "/static/media/BgRanchRes.953b919bf7b9f238c71dca068b0df803.svg";
const ranchRes = "/static/media/ranchRes1.67c2bb4b658dd2536538.png";
import { Link } from 'react-router-dom';

import Loading from '../../components/loading/Loading';
const gif = "/static/media/gif.e9ad6880a54d6fcb5375.png";
import axios from 'axios';
import AppContext from '../../context/AppContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import SwiperCore from 'swiper';
const haqiqat = "/static/media/Haqiqat34.3258b9424a3fa1eab20a.png";
import { RxExit } from "react-icons/rx";
const imgH = "/static/media/da.57298d3226a4fdd9b134.png";
const news_uz = "/static/media/uz.7ee1ae4ed6be05a83024.png";
const news_en = "/static/media/en.3d7971231eaae8092c45.png";
const kepSanat = "/static/media/kepSanta1.862e58c876c0487c50e2.png";

// Swiper modullarini ishga tushirish
SwiperCore.use([Autoplay]);

export default function Home() {

    const { leng } = useContext(AppContext);

    // loader
    const [loading, setLoading] = useState(true);

    // Function to pre-load images
    const preloadImages = (imageSources) => {
        return new Promise((resolve, reject) => {
            let loadedImages = 0;
            const totalImages = imageSources.length;

            imageSources.forEach((src) => {
                const img = new Image();
                img.src = src;
                img.onload = () => {
                    loadedImages += 1;
                    if (loadedImages === totalImages) {
                        resolve();
                    }
                };
                img.onerror = reject;
            });
        });
    };

    useEffect(() => {
        const images = [
            title_ru,
            headerUser,
            // add all other image sources here
        ];

        preloadImages(images)
            .then(() => setLoading(false))
            .catch((error) => console.error('Error loading images:', error));
    }, []);

    // scroll effect fixed title
    const [scrollStatus, setScrollStatus] = useState(false);
    const [scrollStatus2, setScrollStatus2] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY || window.pageYOffset;
            setScrollStatus(scrollPosition >= 40);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY || window.pageYOffset;
            setScrollStatus2(scrollPosition >= 460);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const [scrollPosition, setScrollPosition] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollPosition(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const calculateColor = (index) => {
        const position = 4200 + 200 * index;
        return scrollPosition > position ? '#f56100' : 'black';
    };

    // Matn
    const newsTitle = leng == 'ru' ? "Новости" : leng == 'en' ? "News" : "Yangilik"
    const newTitle2 = leng == 'ru' ? "Планы - 2030" : leng == 'en' ? "Plans - 2030" : "Rejalar - 2030"

    const [scrollPosition2, setScrollPosition2] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollPosition2(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const calculateColor2 = (index) => {
        const position = 8800 + 65 * index;
        return scrollPosition2 > position ? '#f56100' : 'white';
    };

    // marquee
    const marqueeContainerRef = useRef(null);
    const marqueeContentRef = useRef(null);

    useLayoutEffect(() => {
        const marqueeContent = marqueeContentRef.current;
        const marqueeContainer = marqueeContainerRef.current;

        if (marqueeContent && marqueeContainer) {
            const containerWidth = marqueeContainer.offsetWidth;
            const contentWidth = marqueeContent.scrollWidth;

            // Ensure text width is twice the container width
            if (contentWidth < containerWidth * 2) {
                marqueeContent.innerHTML += marqueeContent.innerHTML;
            }
        }
    }, []);

    // right menu ON || OFF function
    const [btnClassStatus, setClassStatus] = useState('noneBtn');
    const [openMenu, setOpenMenu] = useState(false);
    const [openStudentMenu, setOpenStudentMenu] = useState(false);

    useEffect(() => {
        let timer;
        if (!openMenu && !openStudentMenu) {
            timer = setTimeout(() => {
                setClassStatus('');
            }, 1000);
        } else {
            setClassStatus('noneBtn');
        }
        return () => clearTimeout(timer);
    }, [openMenu, openStudentMenu]);

    const closeRightStudentMenu = () => setOpenStudentMenu(false);
    const closeMenu = () => setOpenMenu(false);

    const [newsData, setNewsData] = useState([])
    const getNewsData = async () => {
        const response = await axios.get(`/backend/news/yangiliklar/`);
        setNewsData(response.data.results)
    }

    const [dataPartNor, setDataPartNor] = useState([])
    const getPartnor = async () => {
        const response = await axios.get(`/backend/api/hamkorlar/`);
        setDataPartNor(response.data)
    }

    const [images, setImages] = useState([]);

    const getImages = async () => {
        try {
            const response = await axios.get(`/backend/api/homecontent/`);
            setImages(response.data);
        } catch (error) {
            console.error("Error fetching images:", error);
        } finally {
            setLoading(false); // Set loading to false whether successful or not
        }
    };

    useEffect(() => {
        getImages();
        getPartnor()
        getNewsData()
    }, []);

    if (loading) {
        return <Loading /> // Render loading indicator if still loading
    }

    // lenguage

    const translations = {
        'ru': {
            university: "Университет",
            about: "Об Университете",
            departments: "Факультеты",
            centers: "Центры и Отделы",
            rectorate: "Ректорат",
            rules: "Кодекс внутреннего трудового порядка университета",
            ethics: "Кодекс поведения",
            charter: "Устав Университета",
            abutrient: "Абитуриент",
            fullTime: "Очное направление образования",
            fullTimeCourse: "Название курсов очного обучения (срок обучения 4 года)",
            correspondence: "Заочное направление образования",
            onlineAdmission: "Онлайн подача документов",
            master: "Магистратура",
            library: "Онлайн библиотека",
            jurnal: "Научный электронный журнал университета",
            weHave: "У нас",
            teachers: "Профессиональных Учителей",
            popularFields: "Востребованных Направлений",
            coolStudents: "Крутых Студентов",
            studentLife: "Жизнь студентов",
            onlineAdmissionTitle: "Онлайн подача документов",
            onlineAdmissionPrompt: "Готовитесь к поступлению в университет? Заполните форму прямо сейчас и начните свой путь к высшему образованию.",
            submissionDocuments: "Подача документов",
            resources: "Ресурсы",
            eLibrary: "Электронная библиотека",
            fieldsOfStudy: "НАПРАВЛЕНИЯ ОБУЧЕНИЯ",
            moreNews: "Больше новостей",
            details: "Подробно",
            newCampusDevelopment: "Создание новых учебных корпусов и общежитий. Расширение кампуса для улучшения условий обучения и проживания студентов.",
            sportsInfrastructure: "Развитие спортивной инфраструктуры. Построение современных спортивных комплексов и площадок для содействия физическому развитию студентов.",
            advancedTechLearning: "Внедрение передовых технологий обучения. Использование виртуальной реальности и искусственного интеллекта для создания инновационных образовательных программ.",
            internationalCooperation: "Расширение международного сотрудничества. Увеличение числа программ обмена и двойных дипломов с ведущими мировыми университетами.",
            partners: "Наши Партнеры",
            news: "Новости",
            publicEvents: "Публичные мероприятия",
            internationalRelations: "Международные отношения",
            loginToAccess: "Войдите в систему для доступа",
            login: "Войти"
        },
        'uz': {
            university: "Universitet",
            about: "Universitet haqida",
            departments: "Kafedralar",
            centers: "Markaz va bo'limlar",
            rectorate: "Rektorat",
            rules: "Universitet ichki mehnat tartib qoidalar",
            ethics: "Universitet odob-axloq qoidalari",
            charter: "Universitet nizomi",
            abutrient: "Abituriyent",
            fullTime: "Kunduzgi ta'lim yo'nalishlari",
            fullTimeCourse: "Kunduzgi ta'lim yo'nalishlari nomi (o'qish muddati 4 yil)",
            correspondence: "Sirtqi ta'lim yo'nalishlari",
            onlineAdmission: "Onlayn ariza topshirish",
            master: "Magistratura",
            library: "Onlayn kutubxona",
            jurnal: "Universitet ilmiy elektron jurnali",
            weHave: "Bizda",
            teachers: "Professional o'qituvchilar",
            popularFields: "Talabgor yo'nalishlar",
            coolStudents: "Ajoyib talabalar",
            studentLife: "Talabalar hayoti",
            onlineAdmissionTitle: "Hujjatlarni onlayn topshirish",
            onlineAdmissionPrompt: "Universitetga kirishga tayyormisiz? Hoziroq shaklni to'ldiring va oliy ta'limga sayohatingizni boshlang.",
            submissionDocuments: "Hujjatlarni topshirish",
            resources: "Resurslar",
            eLibrary: "Elektron kutubxona",
            fieldsOfStudy: "TA'LIM YO'NALISHLARI",
            moreNews: "Ko'proq yangiliklar",
            details: "Batafsil",
            newCampusDevelopment: "Yangi o'quv binolari va yotoqxonalarni barpo etish. Talabalarning o'qish va yashash sharoitlarini yaxshilash maqsadida kampusni kengaytirish.",
            sportsInfrastructure: "Sport infratuzilmasini rivojlantirish. O'quvchilarning jismoniy rivojlanishiga ko'maklashish maqsadida zamonaviy sport majmualari va maydonchalari barpo etilmoqda.",
            advancedTechLearning: "Ta'limning ilg'or texnologiyalarini joriy etish. Innovatsion ta'lim dasturlarini yaratish uchun virtual haqiqat va sun'iy intellektdan foydalanish.",
            internationalCooperation: "Xalqaro hamkorlikni kengaytirish. Dunyoning yetakchi universitetlari bilan almashinuv va qo'sh diplom dasturlari sonini ko'paytirish.",
            partners: "Bizning hamkorlar",
            news: "Yangiliklar",
            publicEvents: "Ommaviy tadbirlar",
            internationalRelations: "Xalqaro munosabatlar",
            loginToAccess: "Ko'rish uchun tizimga kiring",
            login: "Kirish"
        },
        'en': {
            university: "University",
            about: "About University",
            departments: "Faculties",
            centers: "Centers and other departments",
            rectorate: "University Rectorate",
            rules: "BEHAVIORAL CODE",
            ethics: "BEHAVIORAL CODE",
            charter: "University charter",
            abutrient: "Applicant",
            fullTime: "Full-time education programs",
            fullTimeCourse: "Name of full-time courses (4 years of study)",
            correspondence: "Correspondence education programs",
            onlineAdmission: "Online admission",
            master: "Master's degree",
            library: "Online library",
            jurnal: "University scientific e-journal",
            weHave: "We have",
            teachers: "Professional teachers",
            popularFields: "Popular areas of study",
            coolStudents: "Cool Students",
            studentLife: "Students' life",
            onlineAdmissionTitle: "Online submission of documents",
            onlineAdmissionPrompt: "Are you preparing to enter university? Fill out the form now and start your journey to higher education.",
            submissionDocuments: "Submission of documents",
            resources: "Resources",
            eLibrary: "E-library",
            fieldsOfStudy: "FIELDS OF STUDY",
            moreNews: "More news",
            details: "More detail",
            newCampusDevelopment: "Creation of new academic buildings and dormitories. Expansion of the campus to improve the conditions for students to study and live.",
            sportsInfrastructure: "Development of sports infrastructure. Construction of modern sports complexes and grounds to promote physical development of students.",
            advancedTechLearning: "Implementation of advanced learning technologies. Using virtual reality and artificial intelligence to create innovative educational programs.",
            internationalCooperation: "Expansion of international cooperation. Increase in the number of exchange programs and double degrees with leading world universities.",
            partners: "Our Partners",
            news: "News",
            publicEvents: "Public events",
            internationalRelations: "International relations",
            loginToAccess: "Log in to the system for access",
            login: "Log In"
        }
    }

    const currentTranslations = translations[leng];

    // translate НАПРАВЛЕНИЯ

    const textYonalish = [
        [
            {
                "code": "603.01",
                "ru": "Экономика",
                "en": "Economy",
                "uz": "Iqtisodiyot",
                "icon": garphLine // Tasvir manbasi
            },
            {
                "code": "6041030",
                "ru": "Бухгалтерский учёт",
                "en": "Accounting",
                "uz": "Buxgalteriya hisobi",
                "icon": monyIcon
            },
            {
                "code": "60310300",
                "ru": "Менеджмент",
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
                "ru": "Филология и обучение языкам",
                "en": "Philology and Teaching Languages",
                "uz": "Filologiya va tillarni o'qitish",
                "icon": golobalIcon
            }
        ],
        [
            {
                "code": null,
                "ru": "Дошкольное образование",
                "en": "Preschool education",
                "uz": "Maktabgacha ta'lim",
                "icon": headIcon
            },
            {
                "code": null,
                "ru": "Математика",
                "en": "Mathematics",
                "uz": "Matematika",
                "icon": CalIcon
            },
            {
                "code": null,
                "ru": "Компьютерная инженерия",
                "en": "Computer engineering",
                "uz": "Kompyuter injiniringi",
                "icon": KiICon
            }
        ],
        [
            {
                "code": null,
                "ru": "Инженерия кибербезопасности",
                "en": "Cyber Security engineering",
                "uz": "Kiberxavfsizlik injiniringi",
                "icon": KbiIcon
            },
            {
                "code": null,
                "ru": "Технологические машины и оборудование",
                "en": "Technological machines and equipment",
                "uz": "Texnologik mashinalar va jihozlar",
                "icon": SetIcon
            }
        ], [
            {
                "code": null,
                "ru": "Начальное образование",
                "en": "Primary education",
                "uz": "Boshlang'ich ta'lim",
                "icon": BookIcon
            },
            {
                "code": null,
                "ru": "Банковское дело",
                "en": "Banking",
                "uz": "Bank ishi",
                "icon": BankIcon
            },
            {
                "code": null,
                "ru": "Энергетическая инженерия",
                "en": "Energy engineering",
                "uz": "Energetika muhandisligi",
                "icon": enrgyIcon
            }
        ],
        [
            {
                "code": null,
                "ru": "Транспортное машиностроение",
                "en": "Vehicle Engineering",
                "uz": "Transport vositalari muhandisligi",
                "icon": masterSetIcon
            },
            {
                "code": null,
                "ru": "Логистика",
                "en": "Logistics",
                "uz": "Logistika",
                "icon": arrowBoxIcon
            },
            {
                "code": null,
                "ru": "Спортивная деятельность",
                "en": "Sports activities",
                "uz": "Sport faoliyati",
                "icon": BollIcon
            },
            {
                "code": null,
                "ru": "Физическая культура",
                "en": "Physical culture",
                "uz": "Jismoniy madaniyat",
                "icon": BollIcon
            }
        ], [
            {
                "code": null,
                "ru": "Лечебное дело",
                "en": "General medicine",
                "uz": "Davolash ishi",
                "icon": MenuBookIcon
            },
            {
                "code": null,
                "ru": "Стоматология",
                "en": "Stomatology",
                "uz": "Stomatologiya",
                "icon": MenuBookIcon
            },
            {
                "code": null,
                "ru": "Педиатрия",
                "en": "Pediatrics",
                "uz": "Pediatriya ishi",
                "icon": MenuBookIcon
            },
            {
                "code": null,
                "ru": "Городское строительство и дизайн",
                "en": "Urban construction and design",
                "uz": "Shahar qurilishi va loyihalash",
                "icon": MenuBookIcon
            },
            {
                "code": null,
                "ru": "Архитектура",
                "en": "Architecture",
                "uz": "Arxitektura",
                "icon": MenuBookIcon
            }
        ]
    ];

    return loading ? <Loading /> : (
        <>
            <div className={"rightMenu"}>
                <div className="rightMenuStudent" style={{ transform: openStudentMenu ? 'translateX(-100vw)' : null }}>
                    <button className={openMenu ? 'noneBtn' : btnClassStatus}>
                        <img src={menu2} alt="" />
                        <span onClick={() => setOpenStudentMenu(true)}>{leng == 'uz' ? "Talabalar" : leng == 'ru' ? "Студенты" : "Students"}</span>
                    </button>
                    <div className="rightMenuStudent_menu">
                        <div className="rightMenuStudent_menu_info">
                            <div className="rightMenuStudent_menu_info_left">
                                <h1>{currentTranslations.loginToAccess}</h1>
                                <Link to={"https://student.utu-ranch.uz/dashboard/login"}>
                                    <button>{currentTranslations.login}</button>
                                </Link>
                            </div>
                            <div className="rightMenuStudent_menu_info_right">
                                <img src={gif} alt="" />
                            </div>
                        </div>
                        <button onClick={closeRightStudentMenu} className={openStudentMenu ? 'rightMenuCloseBtn btnAnim' : 'rightMenuCloseBtn noneBtn'}>
                            <img src={nazadMenu} alt="" />
                            <span><RxExit /></span>
                        </button>
                    </div>
                </div>
                <div className="rightMenuMenu" style={{ transform: openMenu ? 'translateX(-110vw)' : 'translateX(0vw)' }}>
                    <button className={openStudentMenu ? 'noneBtn' : btnClassStatus}>
                        <img src={menu1} alt="" />
                        <span onClick={() => setOpenMenu(true)}>{leng == 'uz' ? "Menyu" : leng == 'ru' ? "Меню" : "Menu"}</span>
                    </button>
                    <div style={{ display: openStudentMenu ? 'none' : openMenu ? '' : '' }} className="rightMenuMenu_menu">
                        <img src={menuBg} alt="" />
                        <div className="rightMenuMenu_menu_menus">
                            <ul>
                                <span>{currentTranslations.news}</span>
                                <Link to={'/newsAll'}><li>{currentTranslations.news}</li></Link>
                                <Link to={'/publicNews'}><li>{currentTranslations.publicEvents}</li></Link>
                                <Link to={'/newsUnversity'}><li>{currentTranslations.university}</li></Link>
                                <Link to={'/xalqaroNews'}><li>{currentTranslations.internationalRelations}</li></Link>
                            </ul>
                            <ul>
                                <span>{currentTranslations.university}</span>
                                <Link to={'/about'}><li>{currentTranslations.about}</li></Link>
                                <Link to={'/department'}><li>{currentTranslations.departments}</li></Link>
                                <Link to={'/departments'}><li>{currentTranslations.centers}</li></Link>
                                <Link to={'/rektorat'}><li>{currentTranslations.rectorate}</li></Link>
                                <Link to={'/rules'}><li>{currentTranslations.rules}</li></Link>
                                <Link to={'/rulesEtika'}><li>{currentTranslations.ethics}</li></Link>
                                <Link to={'/regulation'}><li>{currentTranslations.charter}</li></Link>
                                <Link to={'/tashkiliytuzilmasi'}><li>{leng == 'uz' ? "Universitet tashkiliy tuzilmasi" : leng == 'ru' ? "Cтруктура Университета" : "Structure of the University"}</li></Link>
                                <Link to={"/Vacancies"} > <li>{leng == "uz" ? "Vakansiyalar" : leng == "ru" ? "Вакансии" : "Vacancies"} </li> </Link>
                            </ul>
                            <ul>
                                <span>{currentTranslations.abutrient}</span>
                                <Link to={'/kunduzgi'}><li>{currentTranslations.fullTime}</li></Link>
                                <Link to={'https://qabul.utu-ranch.uz'}><li>{currentTranslations.onlineAdmission}</li></Link>
                            </ul>
                            <ul>
                                <span>HEMIS</span>
                                <Link to={'https://student.utu-ranch.uz'}><li>HEMIS</li></Link>
                            </ul>
                            <ul>
                                <span>{currentTranslations.master}</span>
                                <Link to={'/magistratura'}><li>{currentTranslations.master}</li></Link>
                            </ul>
                            <ul>
                                <span>{currentTranslations.resources}</span>
                                <Link to={'https://edu.utu-ranch.uz/'}><li>{currentTranslations.eLibrary}</li></Link>
                                <Link to={'https://ranchjournal.uz/'}><li>{currentTranslations.jurnal}</li></Link>
                            </ul>
                            <ul>
                                <span>{leng == 'uz' ? "E'lonlar" : leng == 'ru' ? "Объявления" : "Announcements"}</span>
                                <Link to={`/elonlar`}><li>{leng == 'uz' ? "E'lonlar" : leng == 'ru' ? "Объявления" : "Announcements"}</li></Link>
                                <Link to={'/qqk'}><li>{leng == 'uz' ? "Maqolalar" : leng == 'ru' ? "Статьи" : "Articles"}</li></Link>
                            </ul>
                        </div>
                        <button onClick={closeMenu} className={openMenu ? 'rightMenuCloseBtn btnAnim' : 'rightMenuCloseBtn noneBtn'}>
                            <img src={nazadMenu} alt="" />
                            <span><RxExit /></span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="Home">
                <div class="Home_title_png">
                    <img className={leng == 'uz' ? "imgtop" : leng == 'en' ? "imgtop" : "imgRus"} src={leng == 'uz' ? haqiqat : leng == 'ru' ? title_ru : title_en} alt="Title Image" />
                </div>
                <div className="Home_Images">
                    <div className="Home_Images_userImg">
                        <img src={shoir} alt="User" />
                        {/* <img className='kepSantaimg' src={kepSanat} alt="" /> */}
                    </div>
                    <div className="Home_Images_ranchImage">
                        <div className="Home_Images_ranchImage_after">
                            <img src={ranchAfter} alt="Building Daytime" />
                        </div>
                        <div className="Home_Images_ranchImage_before">
                            <img src={ranchBefore} alt="Building Nighttime" />
                        </div>
                    </div>
                    <div className="Home_Images_logo">
                        <img src={ranchLogoReft1} alt="" />
                        <img src={ranchLogoReft2} alt="" />
                        <img src={ranchLogoReft3} alt="" />
                    </div>
                </div>
                <div className="headerContact">
                    <div className="headerContact_contact">
                        <div className="headerContact_contact_phone">
                            <img src={operatorSmile} alt="" />
                            <p>(62) 227 77 72</p>
                        </div>
                        <div className="headerContact_contact_mIcon">
                            <a href="https://www.instagram.com/utu_ranch?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="><img src={instagramIcon} alt="" /></a>
                            <a href="https://t.me/UTU_Ranch"><img src={telegramIcon} alt="" /></a>
                            <a href="https://youtube.com/@uturanch?si=K0lmi49i4JRO74uc"><img src={youtubeIcon} alt="" /></a>
                            <a href="mailto:university@utu-ranch.uz"><img src={mailIcon} alt="" /></a>
                        </div>
                    </div>
                    <div className="headerContact_line"></div>
                </div>
            </div>
            <div className="home_about_Con">
                <div className="home_about">
                    <p className="home_about_title">{currentTranslations.weHave}</p>
                    <div className="home_about_about">
                        <div className="home_about_about_left">
                            <img src={ranchLogoReft1} alt="" />
                            <img src={ranchLogoReft2} alt="" />
                            <img src={ranchLogoReft3} alt="" />
                        </div>
                        <div className="home_about_about_main">
                            <div>
                                <span>180</span>
                                <p className='home_about_about_main_thin'>{currentTranslations.teachers}</p>
                            </div>
                            <div>
                                <span>40  </span>
                                <p className='home_about_about_main_thin'>{currentTranslations.popularFields}</p>
                            </div>
                            <div>
                                <span>7 124</span>
                                <p className='home_about_about_main_thin'>{currentTranslations.coolStudents}</p>
                            </div>
                        </div>
                        <div className="home_about_about_right">
                            <img src={ranchLogoReft1} alt="" />
                            <img src={ranchLogoReft2} alt="" />
                            <img src={ranchLogoReft3} alt="" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="homeSwiper">
                <p>{currentTranslations.studentLife}</p>
                {
                    images.length > 0 ? (
                        <HomeAboutSwiper item={images[0].contenttable} />
                    ) : null
                }
            </div>
            <Link className='instaLink' to={'https://www.instagram.com/utu_ranch?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=='}>
                <div className="instaAnimation">
                    <img src={instaEffect} alt="" />
                    <img src={instagramIcon} alt="" />
                    <p>@utu-ranch</p>
                </div>
            </Link>
            <div className="home_zyafka">
                <div className="home_zyafka_box">
                    <div className="home_zyafka_box_rigth">
                        <img src={usernot} alt="" />
                    </div>
                    <div className="home_zyafka_box_left">
                        <div className="home_zyafka_box_left_texts">
                            <p>{currentTranslations.onlineAdmissionTitle}</p>
                            <p>{currentTranslations.onlineAdmissionPrompt}</p>
                        </div>
                        <Link to={'https://qabul.utu-ranch.uz'}>
                            <button>{currentTranslations.submissionDocuments}</button>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="resurce">
                <div className="resurce_con">
                    <p className="resurce_title">{currentTranslations.resources}</p>
                    <div className="resurce_boxes">
                        <div className="resurce_boxes_top">
                            <Link to={"https://student.utu-ranch.uz/dashboard/login"}>
                                <div className="resurce_boxes_top_box">
                                    <p>HEMIS</p>
                                    <img src="https://s3-alpha-sig.figma.com/img/512a/0505/509eebbaea4c6cfe063aeabf29f2af94?Expires=1721001600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=eQAvSF74ZHcQmtmUyACkLCRO~Lq2ezXcnj6upmxAL6p3drCAbqlwJ2aRnMIoJpooGeSqdgcWq7EpXMHdov6Pf3F0cFuOjVi2GxiGK4KH9Vb3NmraBaZBMhHCKgG9fRuD5~yVbt~OTVS-UJOu8G6yzyQz7t4ngwFypSAJuUqo9wsCLiGn1~SoIWlXWKSvHDBqLj0kKVVjVhR~FFp1KtMAeIM7qyqxo-vmCwE4Ns2DrK7P4YML4FfM2qN7HLDLzor1GXsqe9YJ5SjTOrchz9xKRJsySqFmTWhigi1s7DHpbvLgRUs9MkiOZgUlZ-cgUwZ9l0GnwRR~B4R31SrWLtwihw__" alt="" />
                                </div>
                            </Link>
                            <Link to={"https://edu.utu-ranch.uz/"}>
                                <div className="resurce_boxes_top_box">
                                    <p>{currentTranslations.eLibrary}</p>
                                </div>
                            </Link>
                            <Link to={"https://ranchjournal.uz/"}>
                                <div className="resurce_boxes_top_box">
                                    <p>{leng == 'uz' ? "Universitet ilmiy elektron jurnali" : leng == 'ru' ? "Научный электронный журнал университета" : "University scientific e-journal"}</p>
                                </div>
                            </Link>
                        </div>
                        {/* <div className="resurce_boxes_bottom">
                            <div className="resurce_boxes_bottom_box skoroBlur">
                                <h4>{leng == 'uz' ? "Tez Orada" : leng == 'ru' ? "Cкоро" : "Soon"}</h4>
                                <p>Cкачать контракт</p>
                            </div>
                            <div className="resurce_boxes_bottom_box skoroBlur">
                                <h4>{leng == 'uz' ? "Tez Orada" : leng == 'ru' ? "Cкоро" : "Soon"}</h4>
                                <p>Письмо с подтверждением</p>
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>
            <div className="newsTop">
                <div className="newsTopTitle">
                    <img className={leng == 'uz' ? "uznewsimg" : leng == 'ru' ? "runewsimg" : "ennewsimg"} src={leng == 'uz' ? news_uz : leng == 'ru' ? text50 : news_en} alt="" />
                    <img src={text50Bbg} alt="" />
                </div>
            </div>
            <div className="news">
                <div className="sticky-element">
                    {/* Matn harflarini ajratib olish */}
                    {Array.from(newsTitle).map((char, index) => (
                        <span
                            key={index}
                            style={{
                                WebkitTextFillColor: calculateColor(index),
                                transition: 'color 0.3s ease-out',
                            }}
                        >
                            {char}
                        </span>
                    ))}
                </div>
                <Link to={'/newsAll'}><button className='newsBtn'>{currentTranslations.moreNews}</button></Link>
                <div className="news_content">
                    <div className="news_content_boxes">
                        {newsData && newsData[0] ? (
                            <Link to={`/news/${newsData[0].id}`}>
                                <img
                                    src={newsData[0].image}
                                    alt={newsData[0][`title_${leng}`]}
                                />

                            </Link>
                        ) : (
                            <img src="NoneImg" alt="No Image Available" />
                        )}
                        <p className="news_content_boxes_title">
                            {newsData && newsData[0] ? newsData[0][`title_${leng}`] : 'Default Title'}
                        </p>
                        <div className="news_content_boxes_footer">
                            <span>{newsData && newsData[0] ? newsData[0].created_at : "none date"}</span>
                            <span><IoEyeSharp />{newsData && newsData[0] ? newsData[0].views : null}</span>
                        </div>
                    </div>

                    <div className="news_content_boxes">
                        {newsData && newsData[1] ? (
                            <Link to={`/news/${newsData[1].id}`}>
                                <img src={newsData[1].image} alt={newsData[1].title_uz} />
                            </Link>
                        ) : (
                            <img src="NoneImg" alt="No Image Available" />
                        )}
                        <p className="news_content_boxes_title">
                            {newsData && newsData[1] ? newsData[1][`title_${leng}`] : 'Default Title'}
                        </p>
                        <div className="news_content_boxes_footer">
                            <span>{newsData && newsData[1] ? newsData[1].created_at : "none date"}</span>
                            <span><IoEyeSharp />{newsData && newsData[1] ? newsData[1].views : null}</span>
                        </div>
                    </div>
                    <div className="news_content_boxes">
                        {newsData && newsData[2] ? (
                            <Link to={`/news/${newsData[2].id}`}>
                                <img src={newsData[2].image} alt={newsData[2].title_uz} />
                            </Link>
                        ) : (
                            <img src="NoneImg" alt="No Image Available" />
                        )}
                        <p className="news_content_boxes_title">
                            {newsData && newsData[2] ? newsData[2][`title_${leng}`] : 'Default Title'}
                        </p>
                        <div className="news_content_boxes_footer">
                            <span>{newsData && newsData[2] ? newsData[2].created_at : "none date"}</span>
                            <span><IoEyeSharp />{newsData && newsData[2] ? newsData[2].views : null}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="study">
                <p className="study_title">{currentTranslations.fieldsOfStudy}</p>
                <div className="study_btnAnim">
                    {textYonalish.map((group, groupIndex) => (
                        <div key={groupIndex} className={`study_btnAnim_line${groupIndex % 2 === 0 ? '' : '_R'}`}>
                            {group.map((item, itemIndex) => (
                                <button key={itemIndex}>
                                    <img src={item.icon} alt="" />
                                    {item[leng]}
                                </button>
                            ))}
                        </div>
                    ))}
                </div>
                <Link className="study_btnBottm" to={'/napravleniya'}><button>{currentTranslations.details}</button></Link>
            </div>
            <div className="plan">
                <div className="plan_video">
                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/sy8lpKZPkp8" // to'g'ri 'embed' URL format
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; clipboard-write; picture-in-picture"
                        allowFullScreen
                        rel='0'
                    ></iframe>
                </div>
                <div className="plan_imageUn">
                    <img src={unBg} alt="" />
                    <img src={ranchBgRes} alt="" />
                    <img src={unImg2} alt="" />
                    <img src={ranchRes} alt="" />
                </div>
                <div className="plan_indfos">
                    <div className="plan_indfos_boxes">
                        <div className="plan_indfos_box">
                            <div className="plan_indfos_box_left">
                                <h1>01</h1>
                                <p>{currentTranslations.newCampusDevelopment}</p>
                            </div>
                            <div className="plan_indfos_box_right">
                                <img src={plan1} alt="" />
                                <img src={plan2} alt="" />
                                <img src={plan3} alt="" />
                                <img src={plan4} alt="" />
                            </div>
                        </div>
                        <div className="plan_indfos_box">
                            <div className="plan_indfos_box_left">
                                <h1>02</h1>
                                <p>{currentTranslations.sportsInfrastructure}</p>
                            </div>
                            <div className="plan_indfos_box_right">
                                <img src={plan2} alt="" />
                                <img src={plan1} alt="" />
                                <img src={plan3} alt="" />
                                <img src={plan4} alt="" />
                            </div>
                        </div>
                        <div className="plan_indfos_box">
                            <div className="plan_indfos_box_left">
                                <h1>03</h1>
                                <p>{currentTranslations.advancedTechLearning}</p>
                            </div>
                            <div className="plan_indfos_box_right">
                                <img src={plan3} alt="" />
                                <img src={plan1} alt="" />
                                <img src={plan2} alt="" />
                                <img src={plan4} alt="" />
                            </div>
                        </div>
                        <div className="plan_indfos_box">
                            <div className="plan_indfos_box_left">
                                <h1>04</h1>
                                <p>{currentTranslations.internationalCooperation}</p>
                            </div>
                            <div className="plan_indfos_box_right">
                                <img src={plan4} alt="" />
                                <img src={plan1} alt="" />
                                <img src={plan2} alt="" />
                                <img src={plan3} alt="" />
                            </div>
                        </div>
                    </div>
                    <div className="plan_indfos_right">
                        {Array.from(newTitle2).map((char, index) => (
                            <span
                                key={index}
                                style={{
                                    WebkitTextFillColor: calculateColor2(index),
                                    transition: 'color 0.3s ease-out',
                                }}
                            >
                                {char}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
            <div className="partnor">
                <p className="partnor_title">{currentTranslations.partners}</p>
                <Swiper
                    spaceBetween={30}  // Slaydlar orasidagi masofa
                    slidesPerView={3}  // Bir vaqtning o'zida ko'rsatiladigan slaydlar soni
                    autoplay={{
                        delay: 1000,    // Slaydlar orasidagi vaqt (ms)
                        disableOnInteraction: false,
                    }}
                    loop={true} // Cheksiz aylanish
                    breakpoints={{
                        // Responsivlik uchun sozlamalar
                        640: {
                            slidesPerView: 1,
                            spaceBetween: 10,
                        },
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        1024: {
                            slidesPerView: 7,
                            spaceBetween: 30,
                        },
                    }}
                >
                    {dataPartNor.map((item, index) => (
                        <SwiperSlide key={index}>
                            <Link to={item.url_link}>
                                <img src={item.image} alt={item.name} />
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
            <div className="footer">
                <div className="map">
                    <div className="mapForm">
                        <p className="mapForm_title">{leng == 'uz' ? "Aloqa" : leng == 'ru' ? "Связаться" : "Contact"}</p>
                        <a href=""><button><MdPhonelinkRing /> (62) 227 77 72</button></a>
                        <a href=""><button><MdMailOutline /> university@utu-ranch.uz</button></a>
                        <div className="mapForm_info">
                            <p>{leng == 'uz' ? "Ish kunlari:" : leng == 'ru' ? "Рабочие дни:" : "Working days:"}</p>
                            <p>{leng == 'uz' ? "Dushanba - Shanba:" : leng == 'ru' ? "Понедельник - Суббота:" : "Monday - Saturday:"} 9:00 - 18:00</p>
                            <p>{leng == 'uz' ? "Yakshanba: dam olish" : leng == 'ru' ? "Воскресенье: Отдых" : "Sunday: Rest"}</p>
                        </div>
                    </div>
                    <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3Ac563d5ce2683af91dc5c32336920c183457c2dd841d04e5d4c2e6e76d86c2e11&amp;source=constructor" width="1140" height="600" frameborder="0"></iframe>
                </div>
                <Footer />
            </div>
        </>
    );
}
