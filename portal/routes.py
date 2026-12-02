"""Public URL and navigation contract shared by HTML, the CMS and the sitemap."""
from dataclasses import dataclass
from content import models as m


@dataclass(frozen=True)
class Section:
    labels: tuple
    model: type | None = None
    category: str = ""
    alias: str = ""


SECTIONS = {
    "": Section(("Bosh sahifa", "Главная", "Home")),
    "about": Section(("Universitet haqida", "Об университете", "University profile"), m.University),
    "department": Section(("Kafedralar", "Кафедры", "Departments"), m.Department),
    "departments": Section(("Bo‘limlar", "Отделы", "Offices"), m.Office),
    "rektorat": Section(("Rahbariyat", "Руководство", "Leadership"), m.Rectorate),
    "rules": Section(("Ichki tartib", "Правила", "University rules"), m.Regulation),
    "rulesEtika": Section(("Odob-axloq", "Этика", "Code of conduct"), m.Ethics),
    "regulation": Section(("Nizom", "Устав", "Charter")),
    "kunduzgi": Section(("Kunduzgi ta’lim", "Очное обучение", "Full-time programs"), m.DayProgram),
    "sirtqi": Section(("Sirtqi ta’lim", "Заочное обучение", "Correspondence programs"), m.EveningProgram),
    "magistratura": Section(("Magistratura", "Магистратура", "Master’s programs"), m.MastersProgram),
    "newsAll": Section(("Yangiliklar", "Новости", "News"), m.News),
    "publicNews": Section(("Tadbirlar", "События", "Events"), m.News, "events"),
    "newsUnversity": Section(("Universitet yangiliklari", "Новости университета", "Campus news"), m.News, "campus"),
    "xalqaroNews": Section(("Xalqaro hamkorlik", "Международные связи", "International news"), m.News, "international"),
    "qqk": Section(("Maqolalar", "Статьи", "Articles"), m.Article),
    "form": Section(("Qabul", "Приём", "Admissions")),
    "entry": Section(("Talaba xizmatlari", "Сервисы студентов", "Student services")),
    "study": Section(("Tadqiqotlar", "Исследования", "Research")),
    "elonlar": Section(("E’lonlar", "Объявления", "Notices")),
    "tashkiliytuzilmasi": Section(("Tuzilma", "Структура", "Organization")),
    "qoidalar": Section(("Hujjatlar", "Документы", "Documents")),
    "Vacancies": Section(("Ish o‘rinlari", "Вакансии", "Careers")),
    "TTJ": Section(("Talabalar turar joyi", "Общежития", "Student housing")),
    "XQQ": Section(("Xotin-qizlar qo‘mitasi", "Женский комитет", "Women’s committee")),
    "YPK": Section(("Psixologik xizmat", "Психологическая служба", "Counselling")),
    "napravleniya": Section(("Ta’lim yo‘nalishlari", "Программы", "Programs")),
    "partners": Section(("Hamkorlar", "Партнёры", "Partners"), m.Partner),
    "university": Section(("Universitet", "Университет", "University"), alias="about"),
    "sdf": Section(("Magistratura", "Магистратура", "Master’s programs"), alias="magistratura"),
    "test2": Section(("Yangiliklar", "Новости", "News"), alias="newsAll"),
}
LANGUAGES = ("uz", "ru", "en")
DETAIL = {"news": ("newsAll", m.News), "qqk": ("qqk", m.Article), "department": ("department", m.Department)}
