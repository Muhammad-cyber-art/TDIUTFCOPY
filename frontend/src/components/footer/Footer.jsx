import React, { useContext } from 'react';

const footerLogo = "/static/media/footerLogo.6ed1e4b8fa46cd55803a32e5a6313b9b.svg";
const AppleStore = "/static/media/applestore.a00c0b7d931d4072ee7686271ee3adaa.svg";
const googlePlay = "/static/media/googleplay.87e01868cd80867980b8f31254fd6ad0.svg";
const PhoneNumber = "/static/media/phoneNumber.024c92b2d1a3de52be80d59286145403.svg";
const instaFooter = "/static/media/instaFooter.41646793cda3580fb7070d23d4480f28.svg";
const telegramFooter = "/static/media/telegramFooter.f06ede36c583007019468485e692116d.svg";
const youtubeFooter = "/static/media/youtubeFooter.50d228eb99191d741034dfdb5bffbd63.svg";
const emailFooter = "/static/media/emailFooter.0b6cda09a96e634498284f76f5bdd3a1.svg";
import { Link } from 'react-router-dom';
import AppContext from '../../context/AppContext';

export default function Footer() {

    const { leng } = useContext(AppContext);

    const translations = {
        'ru': {
            university: "Университет",
            about: "Об Университете",
            departments: "Факультеты",
            centers: "Центры и Отделы",
            rectorate: "Ректорат",
            rules: "Кодекс внутреннего трудового порядка университета",
            ethics: "Кодекс этики",
            charter: "Устав Университета",
            abutrient: "Абитуриент",
            news: "Новости",
            publicEvents: "Публичные мероприятия",
            internationalRelations: "Международные отношения",
            fullTime: "Очное направление образования",
            correspondence: "Заочное направление образования",
            onlineAdmission: "Онлайн подача документов",
            resources: "Ресурсы",
            library: "Онлайн библиотека",
        },
        'uz': {
            university: "Universitet",
            about: "Universitet haqida",
            departments: "Kafedralar",
            centers: "Markaz va bo'limlar",
            rectorate: "Rektorat",
            rules: "Universitet ichki mehnat tartib qoidalar",
            ethics: "Axloq kodeksi",
            charter: "Universitet nizomi",
            abutrient: "Abituriyent",
            news: "Yangiliklar",
            publicEvents: "Ommaviy tadbirlar",
            internationalRelations: "Xalqaro munosabatlar",
            fullTime: "Kunduzgi ta'lim yo'nalishlari",
            correspondence: "Sirtqi ta'lim yo'nalishlari",
            onlineAdmission: "Onlayn ariza topshirish",
            resources: "Resurslar",
            library: "Onlayn kutubxona",
        },
        'en': {
            university: "University",
            about: "About University",
            departments: "Faculties",
            centers: "Centers and other departments",
            rectorate: "University Rectorate",
            rules: "BEHAVIORAL CODE",
            ethics: "Code of Ethics",
            charter: "University charter",
            abutrient: "Applicant",
            news: "News",
            publicEvents: "Public events",
            internationalRelations: "International relations",
            fullTime: "Full-time education programs",
            correspondence: "Correspondence education programs",
            onlineAdmission: "Online admission",
            resources: "Resources",
            library: "E-library",
        }
    }

    const currentTranslations = translations[leng];

    return (
        <footer id="footer">
            <div className="footerCon">
                <img src={footerLogo} alt="Ranch logo" className="footer-logo" />

                <h1 className="footer_h1_menu">{currentTranslations.university}</h1>
                <ul className="footerUl">
                    <Link to={'/about'}><li>{currentTranslations.about}</li></Link>
                    <Link to={'/department'}><li>{currentTranslations.departments}</li></Link>
                    <Link to={'/departments'}><li>{currentTranslations.centers}</li></Link>
                    <Link to={'/rektorat'}><li>{currentTranslations.rectorate}</li></Link>
                    <Link to={'/rules'}><li>{currentTranslations.rules}</li></Link>
                    <Link to={'/rulesEtika'}><li>{currentTranslations.ethics}</li></Link>
                    <Link to={'/regulation'}><li>{currentTranslations.charter}</li></Link>
                </ul>

                <h1 className="footer_h1_menu">{currentTranslations.news}</h1>
                <ul className="footerUl">
                    <Link to={'/newsAll'}><li>{currentTranslations.news}</li></Link>
                    <Link to={'/publicNews'}><li>{currentTranslations.publicEvents}</li></Link>
                    <Link to={'/newsUnversity'}><li>{currentTranslations.university}</li></Link>
                    <Link to={'/xalqaroNews'}><li>{currentTranslations.internationalRelations}</li></Link>
                </ul>

                <h1 className="footer_h1_menu">{currentTranslations.abutrient}</h1>
                <ul className="footerUl">
                    <Link to={'/kunduzgi'}><li>{currentTranslations.fullTime}</li></Link> 
                    <Link to={'https://qabul.utu-ranch.uz'}><li>{currentTranslations.onlineAdmission}</li></Link>
                </ul>

                <h1 className="footer_h1_menu">{currentTranslations.resources}</h1>
                <ul className="footerUl">
                    <Link to={'https://edu.utu-ranch.uz/'}><li>{currentTranslations.library}</li></Link>
                    <Link to={'https://ranchjournal.uz/'}><li>{leng == 'uz' ? "Universitet ilmiy elektron jurnali" : leng == 'ru' ? "Научный электронный журнал университета" : "University scientific e-journal"}</li></Link>
                </ul>

                <h1 className="footer_h1_menu">{leng == 'uz' ? "E'lonlar" : leng == 'ru' ? "Объявления" : "Announcements"}</h1>
                <ul className="footerUl">
                    <Link to={'/elonlar'}><li>{leng == 'uz' ? "E'lonlar" : leng == 'ru' ? "Объявления" : "Announcements"}</li></Link>
                    <Link to={'/qqk'}><li>{leng == 'uz' ? "Maqolalar" : leng == 'ru' ? "Статьи" : "Articles"}</li></Link>
                </ul>
            </div>
            <div className='fixpost'>
                <div className="footer-store-links">
                    <div className='btnApp'>
                        <a href="#">
                            <img src={googlePlay} alt="Google Play Store" className="store-link" />
                        </a>
                        <a href="#">
                            <img src={AppleStore} alt="Apple App Store" className="store-link" />
                        </a>
                    </div>
                    <div className="store-links2">
                        <img src={PhoneNumber} alt="phone number" />
                        <Link to={'https://www.instagram.com/utu_ranch/'}>
                            <img src={instaFooter} alt="Instagram" />
                        </Link>
                        <Link to={'https://t.me/UTU_Ranch'}>
                            <img src={telegramFooter} alt="Telegram" />
                        </Link>
                        <Link to={'https://www.youtube.com/@uturanch'}>
                            <img src={youtubeFooter} alt="YouTube" />
                        </Link>
                        <Link to={'https://mail.google.com/mail/u/0/#search/university%40utu-ranch.uz'}>
                            <img src={emailFooter} alt="Email" />
                        </Link>
                    </div>
                </div>
                <hr id='hrborder' />
            </div>
        </footer>
    );
}
