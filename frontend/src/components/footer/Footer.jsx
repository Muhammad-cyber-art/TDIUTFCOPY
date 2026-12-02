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
        <footer cmsKey="components/footer/Footer/footer1" id="footer">
            <div cmsKey="components/footer/Footer/div1" className="footerCon">
                <img cmsKey="components/footer/Footer/img1" src={footerLogo} alt="Ranch logo" className="footer-logo" />

                <h1 cmsKey="components/footer/Footer/h11" className="footer_h1_menu">{currentTranslations.university}</h1>
                <ul cmsKey="components/footer/Footer/ul1" className="footerUl">
                    <Link cmsKey="components/footer/Footer/Link1" to={'/about'}><li cmsKey="components/footer/Footer/li1">{currentTranslations.about}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link2" to={'/department'}><li cmsKey="components/footer/Footer/li2">{currentTranslations.departments}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link3" to={'/departments'}><li cmsKey="components/footer/Footer/li3">{currentTranslations.centers}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link4" to={'/rektorat'}><li cmsKey="components/footer/Footer/li4">{currentTranslations.rectorate}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link5" to={'/rules'}><li cmsKey="components/footer/Footer/li5">{currentTranslations.rules}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link6" to={'/rulesEtika'}><li cmsKey="components/footer/Footer/li6">{currentTranslations.ethics}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link7" to={'/regulation'}><li cmsKey="components/footer/Footer/li7">{currentTranslations.charter}</li></Link>
                </ul>

                <h1 cmsKey="components/footer/Footer/h12" className="footer_h1_menu">{currentTranslations.news}</h1>
                <ul cmsKey="components/footer/Footer/ul2" className="footerUl">
                    <Link cmsKey="components/footer/Footer/Link8" to={'/newsAll'}><li cmsKey="components/footer/Footer/li8">{currentTranslations.news}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link9" to={'/publicNews'}><li cmsKey="components/footer/Footer/li9">{currentTranslations.publicEvents}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link10" to={'/newsUnversity'}><li cmsKey="components/footer/Footer/li10">{currentTranslations.university}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link11" to={'/xalqaroNews'}><li cmsKey="components/footer/Footer/li11">{currentTranslations.internationalRelations}</li></Link>
                </ul>

                <h1 cmsKey="components/footer/Footer/h13" className="footer_h1_menu">{currentTranslations.abutrient}</h1>
                <ul cmsKey="components/footer/Footer/ul3" className="footerUl">
                    <Link cmsKey="components/footer/Footer/Link12" to={'/kunduzgi'}><li cmsKey="components/footer/Footer/li12">{currentTranslations.fullTime}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link13" to={'https://qabul.utu-ranch.uz'}><li cmsKey="components/footer/Footer/li13">{currentTranslations.onlineAdmission}</li></Link>
                </ul>

                <h1 cmsKey="components/footer/Footer/h14" className="footer_h1_menu">{currentTranslations.resources}</h1>
                <ul cmsKey="components/footer/Footer/ul4" className="footerUl">
                    <Link cmsKey="components/footer/Footer/Link14" to={'https://edu.utu-ranch.uz/'}><li cmsKey="components/footer/Footer/li14">{currentTranslations.library}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link15" to={'https://ranchjournal.uz/'}><li cmsKey="components/footer/Footer/li15">{leng == 'uz' ? "Universitet ilmiy elektron jurnali" : leng == 'ru' ? "Научный электронный журнал университета" : "University scientific e-journal"}</li></Link>
                </ul>

                <h1 cmsKey="components/footer/Footer/h15" className="footer_h1_menu">{leng == 'uz' ? "E'lonlar" : leng == 'ru' ? "Объявления" : "Announcements"}</h1>
                <ul cmsKey="components/footer/Footer/ul5" className="footerUl">
                    <Link cmsKey="components/footer/Footer/Link16" to={'/elonlar'}><li cmsKey="components/footer/Footer/li16">{leng == 'uz' ? "E'lonlar" : leng == 'ru' ? "Объявления" : "Announcements"}</li></Link>
                    <Link cmsKey="components/footer/Footer/Link17" to={'/qqk'}><li cmsKey="components/footer/Footer/li17">{leng == 'uz' ? "Maqolalar" : leng == 'ru' ? "Статьи" : "Articles"}</li></Link>
                </ul>
            </div>
            <div cmsKey="components/footer/Footer/div2" className='fixpost'>
                <div cmsKey="components/footer/Footer/div3" className="footer-store-links">
                    <div cmsKey="components/footer/Footer/div4" className='btnApp'>
                        <a cmsKey="components/footer/Footer/a1" href="#">
                            <img cmsKey="components/footer/Footer/img2" src={googlePlay} alt="Google Play Store" className="store-link" />
                        </a>
                        <a cmsKey="components/footer/Footer/a2" href="#">
                            <img cmsKey="components/footer/Footer/img3" src={AppleStore} alt="Apple App Store" className="store-link" />
                        </a>
                    </div>
                    <div cmsKey="components/footer/Footer/div5" className="store-links2">
                        <img cmsKey="components/footer/Footer/img4" src={PhoneNumber} alt="phone number" />
                        <Link cmsKey="components/footer/Footer/Link18" to={'https://www.instagram.com/utu_ranch/'}>
                            <img cmsKey="components/footer/Footer/img5" src={instaFooter} alt="Instagram" />
                        </Link>
                        <Link cmsKey="components/footer/Footer/Link19" to={'https://t.me/UTU_Ranch'}>
                            <img cmsKey="components/footer/Footer/img6" src={telegramFooter} alt="Telegram" />
                        </Link>
                        <Link cmsKey="components/footer/Footer/Link20" to={'https://www.youtube.com/@uturanch'}>
                            <img cmsKey="components/footer/Footer/img7" src={youtubeFooter} alt="YouTube" />
                        </Link>
                        <Link cmsKey="components/footer/Footer/Link21" to={'https://mail.google.com/mail/u/0/#search/university%40utu-ranch.uz'}>
                            <img cmsKey="components/footer/Footer/img8" src={emailFooter} alt="Email" />
                        </Link>
                    </div>
                </div>
                <hr cmsKey="components/footer/Footer/hr1" id='hrborder' />
            </div>
        </footer>
    );
}
