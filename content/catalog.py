from . import models


COLLECTIONS = {
    "api/hamkorlar": models.Partner,
    "api/homecontent": models.Homepage,
    "category/axloq-qoidasi": models.Ethics,
    "category/kafedrashu": models.Department,
    "category/obuniversitet": models.University,
    "category/otdellar": models.Office,
    "category/rektorot": models.Rectorate,
    "category/universitetichkitartibqonunlari": models.Regulation,
    "category/yonalishlar-magister": models.MastersProgram,
    "category/yonalishlar-sirtqi": models.EveningProgram,
    "category/yonalishlar": models.DayProgram,
    "news/maqolalar": models.Article,
    "news/yangiliklar": models.News,
}
