const logo = "/static/media/ranchLogo.1eb0c0349fd7f8618d6e6e26e7a8a161.svg";
import { MdArrowDropDown } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa6";
import { MdSearch } from "react-icons/md";
const userIcon = "/static/media/userLogin.274ae05b0e599ce3b98a533e5d1bdd6b.svg";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const uzFlag = "/static/media/uzFlag.0b9d6fe9c18854556b04.png";
const ruFlag = "/static/media/ruFlag.143e2d2b10c45cd59e9e.png";
const enFLag = "/static/media/enFlag.b9a2ba74e5f8a55977e7.png";

export default function Navbar({ leng, setLeng }) {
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
    <nav>
      <div className="nav_left">
        <Link to={"/"}>
          <img src={logo} alt="Logo" />
        </Link>
      </div>
      <div className="nav_right">
        <div className="menu_drops">
          <div className="menu_drop">
            <button
              onClick={() => setIsOpen(isOpen !== 1 ? 1 : 0)}
              className="menu_drop_btn1"
            >
              <p>{currentTranslations.university}</p>
              <MdArrowDropDown />
            </button>
            {isOpen === 1 && (
              <div className="menu_panel">
                <Link to={"/about"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.about}</p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"/department"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.departments}</p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"/departments"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.centers}</p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"/rektorat"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.rectorate}</p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"/rules"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.rules}</p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"/rulesEtika"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.ethics}</p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"/regulation"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.charter}</p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"/tashkiliytuzilmasi"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Universitet tashkiliy tuzilmasi"
                        : leng == "ru"
                        ? "Cтруктура Университета"
                        : "Structure of the University"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"/qoidalar"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Ta’lim tog‘risidagi hujjatlar"
                        : leng == "ru"
                        ? "Документы об образовании"
                        : "Educational documents"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link
                  to={"/Vacancies"}
                >
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Vakansiyalar"
                        : leng == "ru"
                        ? "Вакансии"
                        : "Vacancies"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"/newsAll"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Yangiliklar"
                        : leng == "ru"
                        ? "Новости"
                        : "News"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>

                {/* Jamoat xizmatlari - child submenu */}
                <div
                  className="submenu_parent"
                  onMouseEnter={() => setSubOpen(true)}
                  onMouseLeave={() => setSubOpen(false)}
                >
                  <button>
                    <p>{currentTranslations.publicServices}</p>
                    <MdArrowDropDown />
                  </button>
                  {subOpen && (
                    <div className="submenu_right">
                      <Link to={"/TTJ"}>
                        <button onClick={() => { setIsOpen(0); setSubOpen(false); }}>
                          <p>{currentTranslations.dormitoryTTJ}</p>
                          <FaArrowRight />
                        </button>
                      </Link>
                      <Link to={"/XQQ"}>
                        <button onClick={() => { setIsOpen(0); setSubOpen(false); }}>
                          <p>{currentTranslations.womenCommittee}</p>
                          <FaArrowRight />
                        </button>
                      </Link>
                      <Link to={"/YPK"}>
                        <button onClick={() => { setIsOpen(0); setSubOpen(false); }}>
                          <p>{currentTranslations.youngPsychClub}</p>
                          <FaArrowRight />
                        </button>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          <div className="menu_drop">
            <button
              onClick={() => setIsOpen(isOpen !== 2 ? 2 : 0)}
              className="menu_drop_btn1"
            >
              <p>{currentTranslations.abutrient}</p>
              <MdArrowDropDown />
            </button>
            {isOpen === 2 && (
              <div>
                {/* <Link to={"/fakultet"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Kafedralar"
                        : leng == "ru"
                        ? "Факультеты"
                        : "Faculties"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link> */}
                <Link to={"/kunduzgi"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.fullTime}</p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"https://qabul.utu-ranch.uz/"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.onlineAdmission}</p>
                    <FaArrowRight />
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div className="menu_drop">
            <button
              onClick={() => setIsOpen(isOpen !== 3 ? 3 : 0)}
              className="menu_drop_btn1"
            >
              <p>{currentTranslations.master}</p>
              <MdArrowDropDown />
            </button>
            {isOpen === 3 && (
              <div>
                <Link to={"/magistratura"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.master}</p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link
                  to={
                    "https://docs.google.com/forms/d/e/1FAIpQLSc-46WYp8t2Q2IWAZSd19tW_hJigel2FhzFIdX2pFdxkA-FGQ/viewform?usp=header"
                  }
                >
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Magistratura uchun so‘rovnoma"
                        : leng == "ru"
                        ? "Опросник для магистратуры"
                        : "Survey for Master's degree"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div className="menu_drop">
            <button
              onClick={() => setIsOpen(isOpen !== 4 ? 4 : 0)}
              className="menu_drop_btn1"
            >
              <p>{currentTranslations.resources}</p>
              <MdArrowDropDown />
            </button>
            {isOpen === 4 && (
              <div>
                <Link to={"https://edu.utu-ranch.uz"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.library}</p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"https://ranchjournal.uz"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>{currentTranslations.jurnal}</p>
                    <FaArrowRight />
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div className="menu_drop">
            <button
              onClick={() => setIsOpen(isOpen !== 5 ? 5 : 0)}
              className="menu_drop_btn1"
            >
              <p>
                {leng == "uz"
                  ? "E'lonlar"
                  : leng == "ru"
                  ? "Объявления"
                  : "Announcements"}
              </p>
              <MdArrowDropDown />
            </button>
            {isOpen === 5 && (
              <div>
                <Link to={"https://tdkongre.com/en/"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Konferensiya"
                        : leng == "ru"
                        ? "Конференция"
                        : "Conference"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"/elonlar"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "E'lonlar"
                        : leng == "ru"
                        ? "Объявления"
                        : "Announcements"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"/qqk"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Maqolalar"
                        : leng == "ru"
                        ? "Статьи"
                        : "Articles"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div className="menu_drop">
            <button
              onClick={() => setIsOpen(isOpen !== 6 ? 6 : 0)}
              className="menu_drop_btn1"
            >
              <p>
                {leng == "uz"
                  ? "Xalqaro hamkorlik"
                  : leng == "ru"
                  ? "Международное сотрудничество"
                  : "International Cooperation"}
              </p>
              <MdArrowDropDown />
            </button>
            {isOpen === 6 && (
              <div>
                <Link to={"https://international.utu-ranch.uz/mobility"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Xalqaro hamkorlik"
                        : leng == "ru"
                        ? "Международное сотрудничество"
                        : "International Cooperation"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div className="menu_drop">
            <button
              onClick={() => setIsOpen(isOpen !== 7 ? 7 : 0)}
              className="menu_drop_btn1"
            >
              <p>
                {leng == "uz"
                  ? "So'rovnomalar"
                  : leng == "ru"
                  ? "Опросы"
                  : "Survey for students"}
              </p>
              <MdArrowDropDown />
            </button>
            {isOpen === 7 && (
              <div>
                <Link to={"https://docs.google.com/forms/d/e/1FAIpQLSflIDfeD-tyQ70reZTWFnoY7Ne-za3sy7RvMdlUnk50EbVFow/viewform?usp=header"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Iqtisodiyot fakulteti"
                        : leng == "ru"
                        ? "Факультет экономики"
                        : "Economics Faculty"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"https://docs.google.com/forms/d/e/1FAIpQLSdM9_vEUyRSfzkxx1mu117XZjcBKLh86rI2qE51AkMcEjlK_Q/viewform?usp=header"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Pedagogika va filologiya fakulteti"
                        : leng == "ru"
                        ? "Факультет педагогики и филологии"
                        : "Faculty of Pedagogy and Philology"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"https://docs.google.com/forms/d/e/1FAIpQLScnVUuIE-ugnp2qJQDiKoIRpxPNgd1VNeZfANgzt5LC8LXS-w/viewform?usp=header"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Innovatsion texnologiyalar fakulteti"
                        : leng == "ru"
                        ? "Факультет инновационных технологий"
                        : "Faculty of Innovative Technologies"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"https://docs.google.com/forms/d/1wEC8lwRm7Dajeh4Vtz5RUB8Nv4vRmdkWBuUMeJKb5AI/edit?pli=1"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Tibbyot fanlari fakulteti 1"
                        : leng == "ru"
                        ? "Факультет инновационных технологий 1"
                        : "Faculty of Medical Sciences 1"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
                <Link to={"https://docs.google.com/forms/d/e/1FAIpQLSfn5FON1hghOofpZ-XVoVBnpN4wuszp48BriY0YSX0VUhdxSQ/viewform?usp=header"}>
                  <button onClick={() => setIsOpen(0)}>
                    <p>
                      {leng == "uz"
                        ? "Tibbiyot fanlari fakulteti 2"
                        : leng == "ru"
                        ? "Факультет инновационных технологий 2"
                        : "Faculty of Medical Sciences 2"}
                    </p>
                    <FaArrowRight />
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="search">
          <button>
            <MdSearch />
          </button>
        </div>

        <div className="langugeSelect">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <p>{languageLabels[leng]}</p> <MdArrowDropDown />
          </button>
          {isMenuOpen && (
            <div className="langugeSelect_menu">
              <button onClick={() => handleLanguageChange("uz")}>
                <img />
                O‘zbekcha <img src={uzFlag} alt="" />{" "}
              </button>
              <button onClick={() => handleLanguageChange("ru")}>
                <img src="" />
                Русский <img src={ruFlag} alt="" />{" "}
              </button>
              <button onClick={() => handleLanguageChange("en")}>
                <img />
                English <img src={enFLag} alt="" />{" "}
              </button>
            </div>
          )}
        </div>
        <Link to={"https://student.utu-ranch.uz/dashboard/login"}>
          <button className="login">
            <p>
              {leng === "uz"
                ? "Kirish"
                : leng === "ru"
                ? "Bойти"
                : leng === "en"
                ? "Login"
                : null}
            </p>
            <div>
              <img src={userIcon} alt="User Icon" />
            </div>
          </button>
        </Link>
      </div>
    </nav>
  );
}
// test
