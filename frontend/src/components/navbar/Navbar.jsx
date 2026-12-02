const logo = "/static/media/ranchLogo.1eb0c0349fd7f8618d6e6e26e7a8a161.svg";
import { MdArrowDropDown } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa6";
import SearchDialog, { searchLabel } from "./SearchDialog";
import { MdSearch } from "react-icons/md";
const userIcon = "/static/media/userLogin.274ae05b0e599ce3b98a533e5d1bdd6b.svg";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const uzFlag = "/static/media/uzFlag.0b9d6fe9c18854556b04.png";
const ruFlag = "/static/media/ruFlag.143e2d2b10c45cd59e9e.png";
const enFLag = "/static/media/enFlag.b9a2ba74e5f8a55977e7.png";

export default function Navbar({ leng, setLeng }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const translations = {
    ru: {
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
      onlineAdmissionPrompt:
        "Готовитесь к поступлению в университет? Заполните форму прямо сейчас и начните свой путь к высшему образованию.",
      submissionDocuments: "Подача документов",
      resources: "Ресурсы",
      eLibrary: "Электронная библиотека",
      fieldsOfStudy: "НАПРАВЛЕНИЯ ОБУЧЕНИЯ",
      moreNews: "Больше новостей",
      details: "Подробно",
      newCampusDevelopment:
        "Создание новых учебных корпусов и общежитий. Расширение кампуса для улучшения условий обучения и проживания студентов.",
      sportsInfrastructure:
        "Развитие спортивной инфраструктуры. Построение современных спортивных комплексов и площадок для содействия физическому развитию студентов.",
      advancedTechLearning:
        "Внедрение передовых технологий обучения. Использование виртуальной реальности и искусственного интеллекта для создания инновационных образовательных программ.",
      internationalCooperation:
        "Расширение международного сотрудничества. Увеличение числа программ обмена и двойных дипломов с ведущими мировыми университетами.",
      partners: "Наши Партнеры",
      news: "Новости",
      publicEvents: "Публичные мероприятия",
      internationalRelations: "Международные отношения",
      loginToAccess: "Войдите в систему для доступа",
      publicServices: "Общественные услуги",
      dormitoryTTJ: "Студенческое общежитие",
      womenCommittee: "Комитет женщин",
      youngPsychClub: "Клуб молодых психологов",
    },
    uz: {
      university: "Universitet",
      about: "Universitet haqida",
      departments: "Kafedralar",
      centers: "Markaz va boʻlimlar",
      rectorate: "Rektorat",
      rules: "Universitet ichki mehnat tartib qoidalar",
      ethics: "Universitet odob-axloq qoidalari",
      charter: "Universitet nizomi",
      abutrient: "Abituriyent",
      fullTime: "Kunduzgi ta’lim yoʻnalishlari",
      fullTimeCourse:
        "Kunduzgi ta’lim yoʻnalishlari nomi (oʻqish muddati 4 yil)",
      correspondence: "Sirtqi taʻlim yoʻnalishlari",
      onlineAdmission: "Onlayn ariza topshirish",
      master: "Magistratura",
      library: "Onlayn kutubxona",
      jurnal: "Universitet ilmiy elektron jurnali",
      weHave: "Bizda",
      teachers: "Professional oʻqituvchilar",
      popularFields: "Talabgor yoʻnalishlar",
      coolStudents: "Ajoyib talabalar",
      studentLife: "Talabalar hayoti",
      onlineAdmissionPrompt:
        "Universitetga kirishga tayyormisiz? Hoziroq shaklni toʻldiring va oliy taʼlimga sayohatingizni boshlang.",
      submissionDocuments: "Hujjatlarni topshirish",
      resources: "Resurslar",
      eLibrary: "Elektron kutubxona",
      fieldsOfStudy: "TA’LIM YOʻNALISHLARI",
      moreNews: "Koʻproq yangiliklar",
      details: "Batafsil",
      newCampusDevelopment:
        "Yangi o'quv binolari va yotoqxonalarni barpo etish. Talabalarning o‘qish va yashash sharoitlarini yaxshilash maqsadida kampusni kengaytirish.",
      sportsInfrastructure:
        "Sport infratuzilmasini rivojlantirish. O‘quvchilarning jismoniy rivojlanishiga ko‘maklashish maqsadida zamonaviy sport majmualari va maydonchalari barpo etilmoqda.",
      advancedTechLearning:
        "Ta’limning ilg’or texnologiyalarini joriy etish. Innovatsion ta’lim dasturlarini yaratish uchun virtual haqiqat va sun’iy intellektdan foydalanish.",
      internationalCooperation:
        "Xalqaro hamkorlikni kengaytirish. Dunyoning yetakchi universitetlari bilan almashinuv va qoʻsh diplom dasturlari sonini koʻpaytirish.",
      partners: "Bizning hamkorlar",
      news: "Yangiliklar",
      publicEvents: "Ommaviy tadbirlar",
      internationalRelations: "Xalqaro munosabatlar",
      loginToAccess: "Koʻrish uchun tizimga kiring",
      publicServices: "Jamoat xizmatlari",
      dormitoryTTJ: "Talabalar turar joyi",
      womenCommittee: "Xotin-qizlar qo‘mitasi",
      youngPsychClub: "Yosh psixologlar klubi",
    },
    en: {
      university: "University",
      about: "About University",
      departments: "Faculties",
      centers: "Centers and other departments",
      rectorate: "University Rectorate",
      rules: "BEHAVIORAL CODE",
      ethics: "University Code of Conduct",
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
      onlineAdmissionPrompt:
        "Are you preparing to enter university? Fill out the form now and start your journey to higher education.",
      submissionDocuments: "Submission of documents",
      resources: "Resources",
      eLibrary: "E-library",
      fieldsOfStudy: "FIELDS OF STUDY",
      moreNews: "More news",
      details: "More detail",
      newCampusDevelopment:
        "Creation of new academic buildings and dormitories. Expansion of the campus to improve the conditions for students to study and live.",
      sportsInfrastructure:
        "Development of sports infrastructure. Construction of modern sports complexes and grounds to promote physical development of students.",
      advancedTechLearning:
        "Implementation of advanced learning technologies. Using virtual reality and artificial intelligence to create innovative educational programs.",
      internationalCooperation:
        "Expansion of international cooperation. Increase in the number of exchange programs and double degrees with leading world universities.",
      partners: "Our Partners",
      news: "News",
      publicEvents: "Public events",
      internationalRelations: "International relations",
      loginToAccess: "Log in to the system for access",
      publicServices: "Public services",
      dormitoryTTJ: "Student dormitory",
      womenCommittee: "Women’s committee",
      youngPsychClub: "Young psychologists club",
    },
  };

  const currentTranslations = translations[leng];

  // Event listener to close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".menu_drop")) {
        setIsOpen(0);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const handleLanguageChange = (lang) => {
    setLoading(true); // Show loading spinner
    setTimeout(() => {
      setLeng(lang); // Set the selected language
      setIsMenuOpen(false); // Close the menu
      setLoading(false); // Hide loading spinner
    }, 1000); // Simulated delay
  };

  const languageLabels = {
    uz: "O‘zbekcha",
    ru: "Русский",
    en: "English",
  };

  // if (loading) {
  //     return <Loading />;
  // }

  return (
    <nav cmsKey="components/navbar/Navbar/nav1">
      <div cmsKey="components/navbar/Navbar/div1" className="nav_left">
        <Link cmsKey="components/navbar/Navbar/Link1" to={"/"}>
          <img cmsKey="components/navbar/Navbar/img1" src={logo} alt="Logo" />
        </Link>
      </div>
      <div cmsKey="components/navbar/Navbar/div2" className="nav_right">
        <div cmsKey="components/navbar/Navbar/div3" className="menu_drops">
          <div cmsKey="components/navbar/Navbar/div4" className="menu_drop">
            <button cmsKey="components/navbar/Navbar/button1"
              onClick={() => setIsOpen(isOpen !== 1 ? 1 : 0)}
              className="menu_drop_btn1"
            >
              <p cmsKey="components/navbar/Navbar/p1">{currentTranslations.university}</p>
              <MdArrowDropDown cmsGraphic />
            </button>
            {isOpen === 1 && (
              <div cmsKey="components/navbar/Navbar/div5" className="menu_panel">
                <Link cmsKey="components/navbar/Navbar/Link2" to={"/about"}>
                  <button cmsKey="components/navbar/Navbar/button2" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p2">{currentTranslations.about}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link3" to={"/department"}>
                  <button cmsKey="components/navbar/Navbar/button3" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p3">{currentTranslations.departments}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link4" to={"/departments"}>
                  <button cmsKey="components/navbar/Navbar/button4" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p4">{currentTranslations.centers}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link5" to={"/rektorat"}>
                  <button cmsKey="components/navbar/Navbar/button5" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p5">{currentTranslations.rectorate}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link6" to={"/rules"}>
                  <button cmsKey="components/navbar/Navbar/button6" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p6">{currentTranslations.rules}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link7" to={"/rulesEtika"}>
                  <button cmsKey="components/navbar/Navbar/button7" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p7">{currentTranslations.ethics}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link8" to={"/regulation"}>
                  <button cmsKey="components/navbar/Navbar/button8" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p8">{currentTranslations.charter}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link9" to={"/tashkiliytuzilmasi"}>
                  <button cmsKey="components/navbar/Navbar/button9" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p9">
                      {leng == "uz"
                        ? "Universitet tashkiliy tuzilmasi"
                        : leng == "ru"
                        ? "Cтруктура Университета"
                        : "Structure of the University"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link10" to={"/qoidalar"}>
                  <button cmsKey="components/navbar/Navbar/button10" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p10">
                      {leng == "uz"
                        ? "Ta’lim tog‘risidagi hujjatlar"
                        : leng == "ru"
                        ? "Документы об образовании"
                        : "Educational documents"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link11"
                  to={"/Vacancies"}
                >
                  <button cmsKey="components/navbar/Navbar/button11" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p11">
                      {leng == "uz"
                        ? "Vakansiyalar"
                        : leng == "ru"
                        ? "Вакансии"
                        : "Vacancies"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link12" to={"/newsAll"}>
                  <button cmsKey="components/navbar/Navbar/button12" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p12">
                      {leng == "uz"
                        ? "Yangiliklar"
                        : leng == "ru"
                        ? "Новости"
                        : "News"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>

                {/* Jamoat xizmatlari - child submenu */}
                <div cmsKey="components/navbar/Navbar/div6"
                  className="submenu_parent"
                  onMouseEnter={() => setSubOpen(true)}
                  onMouseLeave={() => setSubOpen(false)}
                >
                  <button cmsKey="components/navbar/Navbar/button13">
                    <p cmsKey="components/navbar/Navbar/p13">{currentTranslations.publicServices}</p>
                    <MdArrowDropDown cmsGraphic />
                  </button>
                  {subOpen && (
                    <div cmsKey="components/navbar/Navbar/div7" className="submenu_right">
                      <Link cmsKey="components/navbar/Navbar/Link13" to={"/TTJ"}>
                        <button cmsKey="components/navbar/Navbar/button14" onClick={() => { setIsOpen(0); setSubOpen(false); }}>
                          <p cmsKey="components/navbar/Navbar/p14">{currentTranslations.dormitoryTTJ}</p>
                          <FaArrowRight cmsGraphic />
                        </button>
                      </Link>
                      <Link cmsKey="components/navbar/Navbar/Link14" to={"/XQQ"}>
                        <button cmsKey="components/navbar/Navbar/button15" onClick={() => { setIsOpen(0); setSubOpen(false); }}>
                          <p cmsKey="components/navbar/Navbar/p15">{currentTranslations.womenCommittee}</p>
                          <FaArrowRight cmsGraphic />
                        </button>
                      </Link>
                      <Link cmsKey="components/navbar/Navbar/Link15" to={"/YPK"}>
                        <button cmsKey="components/navbar/Navbar/button16" onClick={() => { setIsOpen(0); setSubOpen(false); }}>
                          <p cmsKey="components/navbar/Navbar/p16">{currentTranslations.youngPsychClub}</p>
                          <FaArrowRight cmsGraphic />
                        </button>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          <div cmsKey="components/navbar/Navbar/div8" className="menu_drop">
            <button cmsKey="components/navbar/Navbar/button17"
              onClick={() => setIsOpen(isOpen !== 2 ? 2 : 0)}
              className="menu_drop_btn1"
            >
              <p cmsKey="components/navbar/Navbar/p17">{currentTranslations.abutrient}</p>
              <MdArrowDropDown cmsGraphic />
            </button>
            {isOpen === 2 && (
              <div cmsKey="components/navbar/Navbar/div9">
                {/* <Link to={"/fakultet"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Kafedralar"
                        : leng == "ru"
                        ? "Факультеты"
                        : "Faculties"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link> */}
                <Link cmsKey="components/navbar/Navbar/Link16" to={"/kunduzgi"}>
                  <button cmsKey="components/navbar/Navbar/button18" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p18">{currentTranslations.fullTime}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link17" to={"https://qabul.utu-ranch.uz/"}>
                  <button cmsKey="components/navbar/Navbar/button19" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p19">{currentTranslations.onlineAdmission}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div cmsKey="components/navbar/Navbar/div10" className="menu_drop">
            <button cmsKey="components/navbar/Navbar/button20"
              onClick={() => setIsOpen(isOpen !== 3 ? 3 : 0)}
              className="menu_drop_btn1"
            >
              <p cmsKey="components/navbar/Navbar/p20">{currentTranslations.master}</p>
              <MdArrowDropDown cmsGraphic />
            </button>
            {isOpen === 3 && (
              <div cmsKey="components/navbar/Navbar/div11">
                <Link cmsKey="components/navbar/Navbar/Link18" to={"/magistratura"}>
                  <button cmsKey="components/navbar/Navbar/button21" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p21">{currentTranslations.master}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link19"
                  to={
                    "https://docs.google.com/forms/d/e/1FAIpQLSc-46WYp8t2Q2IWAZSd19tW_hJigel2FhzFIdX2pFdxkA-FGQ/viewform?usp=header"
                  }
                >
                  <button cmsKey="components/navbar/Navbar/button22" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p22">
                      {leng == "uz"
                        ? "Magistratura uchun so‘rovnoma"
                        : leng == "ru"
                        ? "Опросник для магистратуры"
                        : "Survey for Master's degree"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div cmsKey="components/navbar/Navbar/div12" className="menu_drop">
            <button cmsKey="components/navbar/Navbar/button23"
              onClick={() => setIsOpen(isOpen !== 4 ? 4 : 0)}
              className="menu_drop_btn1"
            >
              <p cmsKey="components/navbar/Navbar/p23">{currentTranslations.resources}</p>
              <MdArrowDropDown cmsGraphic />
            </button>
            {isOpen === 4 && (
              <div cmsKey="components/navbar/Navbar/div13">
                <Link cmsKey="components/navbar/Navbar/Link20" to={"https://edu.utu-ranch.uz"}>
                  <button cmsKey="components/navbar/Navbar/button24" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p24">{currentTranslations.library}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link21" to={"https://ranchjournal.uz"}>
                  <button cmsKey="components/navbar/Navbar/button25" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p25">{currentTranslations.jurnal}</p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div cmsKey="components/navbar/Navbar/div14" className="menu_drop">
            <button cmsKey="components/navbar/Navbar/button26"
              onClick={() => setIsOpen(isOpen !== 5 ? 5 : 0)}
              className="menu_drop_btn1"
            >
              <p cmsKey="components/navbar/Navbar/p26">
                {leng == "uz"
                  ? "E'lonlar"
                  : leng == "ru"
                  ? "Объявления"
                  : "Announcements"}
              </p>
              <MdArrowDropDown cmsGraphic />
            </button>
            {isOpen === 5 && (
              <div cmsKey="components/navbar/Navbar/div15">
                <Link cmsKey="components/navbar/Navbar/Link22" to={"https://tdkongre.com/en/"}>
                  <button cmsKey="components/navbar/Navbar/button27" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p27">
                      {leng == "uz"
                        ? "Konferensiya"
                        : leng == "ru"
                        ? "Конференция"
                        : "Conference"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link23" to={"/elonlar"}>
                  <button cmsKey="components/navbar/Navbar/button28" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p28">
                      {leng == "uz"
                        ? "E'lonlar"
                        : leng == "ru"
                        ? "Объявления"
                        : "Announcements"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link24" to={"/qqk"}>
                  <button cmsKey="components/navbar/Navbar/button29" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p29">
                      {leng == "uz"
                        ? "Maqolalar"
                        : leng == "ru"
                        ? "Статьи"
                        : "Articles"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div cmsKey="components/navbar/Navbar/div16" className="menu_drop">
            <button cmsKey="components/navbar/Navbar/button30"
              onClick={() => setIsOpen(isOpen !== 6 ? 6 : 0)}
              className="menu_drop_btn1"
            >
              <p cmsKey="components/navbar/Navbar/p30">
                {leng == "uz"
                  ? "Xalqaro hamkorlik"
                  : leng == "ru"
                  ? "Международное сотрудничество"
                  : "International Cooperation"}
              </p>
              <MdArrowDropDown cmsGraphic />
            </button>
            {isOpen === 6 && (
              <div cmsKey="components/navbar/Navbar/div17">
                <Link cmsKey="components/navbar/Navbar/Link25" to={"https://international.utu-ranch.uz/mobility"}>
                  <button cmsKey="components/navbar/Navbar/button31" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p31">
                      {leng == "uz"
                        ? "Xalqaro hamkorlik"
                        : leng == "ru"
                        ? "Международное сотрудничество"
                        : "International Cooperation"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div cmsKey="components/navbar/Navbar/div18" className="menu_drop">
            <button cmsKey="components/navbar/Navbar/button32"
              onClick={() => setIsOpen(isOpen !== 7 ? 7 : 0)}
              className="menu_drop_btn1"
            >
              <p cmsKey="components/navbar/Navbar/p32">
                {leng == "uz"
                  ? "So'rovnomalar"
                  : leng == "ru"
                  ? "Опросы"
                  : "Survey for students"}
              </p>
              <MdArrowDropDown cmsGraphic />
            </button>
            {isOpen === 7 && (
              <div cmsKey="components/navbar/Navbar/div19">
                <Link cmsKey="components/navbar/Navbar/Link26" to={"https://docs.google.com/forms/d/e/1FAIpQLSflIDfeD-tyQ70reZTWFnoY7Ne-za3sy7RvMdlUnk50EbVFow/viewform?usp=header"}>
                  <button cmsKey="components/navbar/Navbar/button33" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p33">
                      {leng == "uz"
                        ? "Iqtisodiyot fakulteti"
                        : leng == "ru"
                        ? "Факультет экономики"
                        : "Economics Faculty"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link27" to={"https://docs.google.com/forms/d/e/1FAIpQLSdM9_vEUyRSfzkxx1mu117XZjcBKLh86rI2qE51AkMcEjlK_Q/viewform?usp=header"}>
                  <button cmsKey="components/navbar/Navbar/button34" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p34">
                      {leng == "uz"
                        ? "Pedagogika va filologiya fakulteti"
                        : leng == "ru"
                        ? "Факультет педагогики и филологии"
                        : "Faculty of Pedagogy and Philology"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link28" to={"https://docs.google.com/forms/d/e/1FAIpQLScnVUuIE-ugnp2qJQDiKoIRpxPNgd1VNeZfANgzt5LC8LXS-w/viewform?usp=header"}>
                  <button cmsKey="components/navbar/Navbar/button35" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p35">
                      {leng == "uz"
                        ? "Innovatsion texnologiyalar fakulteti"
                        : leng == "ru"
                        ? "Факультет инновационных технологий"
                        : "Faculty of Innovative Technologies"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link29" to={"https://docs.google.com/forms/d/1wEC8lwRm7Dajeh4Vtz5RUB8Nv4vRmdkWBuUMeJKb5AI/edit?pli=1"}>
                  <button cmsKey="components/navbar/Navbar/button36" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p36">
                      {leng == "uz"
                        ? "Tibbyot fanlari fakulteti 1"
                        : leng == "ru"
                        ? "Факультет инновационных технологий 1"
                        : "Faculty of Medical Sciences 1"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
                <Link cmsKey="components/navbar/Navbar/Link30" to={"https://docs.google.com/forms/d/e/1FAIpQLSfn5FON1hghOofpZ-XVoVBnpN4wuszp48BriY0YSX0VUhdxSQ/viewform?usp=header"}>
                  <button cmsKey="components/navbar/Navbar/button37" onClick={() => setIsOpen(0)}>
                    <p cmsKey="components/navbar/Navbar/p37">
                      {leng == "uz"
                        ? "Tibbiyot fanlari fakulteti 2"
                        : leng == "ru"
                        ? "Факультет инновационных технологий 2"
                        : "Faculty of Medical Sciences 2"}
                    </p>
                    <FaArrowRight cmsGraphic />
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>

        <div cmsKey="components/navbar/Navbar/div20" className="search">
          <button cmsKey="components/navbar/Navbar/button38" aria-label={searchLabel(leng)} aria-haspopup="dialog" onClick={() => setSearchOpen(true)}>
            <MdSearch cmsGraphic />
          </button>
          {searchOpen && <SearchDialog language={leng} translations={currentTranslations} onClose={() => setSearchOpen(false)} />}
        </div>

        <div cmsKey="components/navbar/Navbar/div21" className="langugeSelect">
          <button cmsKey="components/navbar/Navbar/button39" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <p cmsKey="components/navbar/Navbar/p38">{languageLabels[leng]}</p> <MdArrowDropDown cmsGraphic />
          </button>
          {isMenuOpen && (
            <div cmsKey="components/navbar/Navbar/div22" className="langugeSelect_menu">
              <button cmsKey="components/navbar/Navbar/button40" onClick={() => handleLanguageChange("uz")}>
                <img cmsKey="components/navbar/Navbar/img2" />
                O‘zbekcha <img cmsKey="components/navbar/Navbar/img3" src={uzFlag} alt="" />{" "}
              </button>
              <button cmsKey="components/navbar/Navbar/button41" onClick={() => handleLanguageChange("ru")}>
                <img cmsKey="components/navbar/Navbar/img4" src="" />
                Русский <img cmsKey="components/navbar/Navbar/img5" src={ruFlag} alt="" />{" "}
              </button>
              <button cmsKey="components/navbar/Navbar/button42" onClick={() => handleLanguageChange("en")}>
                <img cmsKey="components/navbar/Navbar/img6" />
                English <img cmsKey="components/navbar/Navbar/img7" src={enFLag} alt="" />{" "}
              </button>
            </div>
          )}
        </div>
        <Link cmsKey="components/navbar/Navbar/Link31" to={"https://student.utu-ranch.uz/dashboard/login"}>
          <button cmsKey="components/navbar/Navbar/button43" className="login">
            <p cmsKey="components/navbar/Navbar/p39">
              {leng === "uz"
                ? "Kirish"
                : leng === "ru"
                ? "Bойти"
                : leng === "en"
                ? "Login"
                : null}
            </p>
            <div cmsKey="components/navbar/Navbar/div23">
              <img cmsKey="components/navbar/Navbar/img8" src={userIcon} alt="User Icon" />
            </div>
          </button>
        </Link>
      </div>
    </nav>
  );
}
// test
