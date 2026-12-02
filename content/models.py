from django.db import models


class OrderedContent(models.Model):
    published = models.BooleanField("Nashrga tasdiqlangan", default=False)
    position = models.PositiveIntegerField("Tartib", default=0)

    class Meta:
        abstract = True
        ordering = ("position", "-pk")

    def __str__(self):
        for field in ("title_uz", "name_uz", "full_name_uz", "title"):
            value = getattr(self, field, None)
            if value:
                return value
        return f"{self._meta.verbose_name} #{self.pk}"


class Partner(OrderedContent):
    title = models.TextField(blank=True)
    image = models.TextField(blank=True)
    url_link = models.TextField(blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Hamkorlar"


class Homepage(OrderedContent):
    ranch_yuzi = models.TextField(blank=True)
    zdaniya_kunduzgi = models.TextField(blank=True)
    zdaniya_gechki = models.TextField(blank=True)
    contenttable = models.JSONField(default=list, blank=True)
    plan2030_homecontent = models.JSONField(default=list, blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Bosh sahifa"


class Ethics(OrderedContent):
    desc_uz = models.TextField(blank=True)
    desc_ru = models.TextField(blank=True)
    desc_en = models.TextField(blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Axloq qoidalari"


class Department(OrderedContent):
    name_uz = models.TextField(blank=True)
    name_ru = models.TextField(blank=True)
    name_en = models.TextField(blank=True)
    parent = models.IntegerField(null=True, blank=True)
    image = models.TextField(null=True, blank=True)
    children_kafedra = models.JSONField(default=list, blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Kafedralar"


class University(OrderedContent):
    title_uz = models.TextField(blank=True)
    title_ru = models.TextField(blank=True)
    title_en = models.TextField(blank=True)
    desc_uz = models.TextField(blank=True)
    desc_ru = models.TextField(blank=True)
    desc_en = models.TextField(blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Universitet haqida"


class Office(OrderedContent):
    lavozim_uz = models.TextField(blank=True)
    lavozim_ru = models.TextField(blank=True)
    lavozim_en = models.TextField(blank=True)
    otdel_name_uz = models.TextField(blank=True)
    otdel_name_ru = models.TextField(blank=True)
    otdel_name_en = models.TextField(blank=True)
    image = models.TextField(blank=True)
    name_uz = models.TextField(null=True, blank=True)
    name_ru = models.TextField(null=True, blank=True)
    name_en = models.TextField(null=True, blank=True)
    cantact = models.TextField(null=True, blank=True)
    email = models.TextField(null=True, blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Bo‘limlar"


class Rectorate(OrderedContent):
    name_uz = models.TextField(blank=True)
    name_ru = models.TextField(blank=True)
    name_en = models.TextField(blank=True)
    lavozim_uz = models.TextField(blank=True)
    lavozim_ru = models.TextField(blank=True)
    lavozim_en = models.TextField(blank=True)
    malumot_uz = models.TextField(null=True, blank=True)
    malumot_ru = models.TextField(null=True, blank=True)
    malumot_en = models.TextField(null=True, blank=True)
    image = models.TextField(blank=True)
    cantact = models.TextField(null=True, blank=True)
    uchrashuv_vaqti_uz = models.TextField(blank=True)
    uchrashuv_vaqti_ru = models.TextField(blank=True)
    uchrashuv_vaqti_en = models.TextField(blank=True)
    email = models.TextField(null=True, blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Rektorat"


class Regulation(OrderedContent):
    descriptions_uz = models.TextField(blank=True)
    descriptions_ru = models.TextField(blank=True)
    descriptions_en = models.TextField(blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Ichki tartib"


class MastersProgram(OrderedContent):
    code = models.TextField(blank=True)
    name_uz = models.TextField(blank=True)
    name_ru = models.TextField(blank=True)
    name_en = models.TextField(blank=True)
    price = models.TextField(blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Magistratura"


class EveningProgram(OrderedContent):
    code = models.TextField(blank=True)
    name_uz = models.TextField(blank=True)
    name_ru = models.TextField(blank=True)
    name_en = models.TextField(blank=True)
    price = models.TextField(blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Sirtqi ta’lim"


class DayProgram(OrderedContent):
    code = models.TextField(blank=True)
    name_uz = models.TextField(blank=True)
    name_ru = models.TextField(blank=True)
    name_en = models.TextField(blank=True)
    price = models.TextField(blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Kunduzgi ta’lim"


class Article(OrderedContent):
    title_uz = models.TextField(blank=True)
    title_ru = models.TextField(blank=True)
    title_en = models.TextField(blank=True)
    desc_uz = models.TextField(blank=True)
    desc_ru = models.TextField(blank=True)
    desc_en = models.TextField(blank=True)
    viewers = models.PositiveIntegerField(default=0)
    created_at = models.TextField(blank=True)
    slug = models.TextField(blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Maqolalar"


class News(OrderedContent):
    channel = models.CharField(max_length=16, blank=True, choices=[
        ("campus", "Universitet"), ("international", "Xalqaro"), ("events", "Tadbirlar"),
    ])
    title_uz = models.TextField(blank=True)
    title_ru = models.TextField(blank=True)
    title_en = models.TextField(blank=True)
    desc_uz = models.TextField(blank=True)
    desc_ru = models.TextField(blank=True)
    desc_en = models.TextField(blank=True)
    image = models.TextField(blank=True)
    post_url = models.TextField(null=True, blank=True)
    category = models.IntegerField(null=True, blank=True)
    created_at = models.TextField(blank=True)
    views = models.PositiveIntegerField(default=0)

    class Meta(OrderedContent.Meta):
        indexes = [models.Index(fields=["published", "position", "-id"]), models.Index(fields=["published", "channel", "position", "-id"])]
        verbose_name = verbose_name_plural = "Yangiliklar"


class DepartmentMember(OrderedContent):
    full_name_uz = models.TextField(blank=True)
    full_name_ru = models.TextField(blank=True)
    full_name_en = models.TextField(blank=True)
    image = models.TextField(null=True, blank=True)
    kontakt = models.TextField(blank=True)
    pochta = models.TextField(blank=True)
    category = models.ForeignKey(Department, on_delete=models.CASCADE)
    parent = models.IntegerField(null=True, blank=True)
    lavozim_uz = models.TextField(blank=True)
    lavozim_ru = models.TextField(blank=True)
    lavozim_en = models.TextField(blank=True)
    kafedra_malumotlari_uz = models.TextField(blank=True)
    kafedra_malumotlari_ru = models.TextField(blank=True)
    kafedra_malumotlari_en = models.TextField(blank=True)

    class Meta(OrderedContent.Meta):
        verbose_name = verbose_name_plural = "Kafedra xodimlari"


class PageElement(models.Model):
    scope = models.CharField("Sahifa", max_length=240)
    language = models.CharField("Til", max_length=2)
    slot = models.CharField("Element", max_length=480)
    settings = models.JSONField("Sozlamalar", default=dict)
    revision = models.PositiveIntegerField("Versiya", default=0)

    class Meta:
        verbose_name = "Sahifa elementi"
        verbose_name_plural = "Sahifa elementlari"
        constraints = [models.UniqueConstraint(fields=("scope", "language", "slot"), name="unique_page_element")]

    def __str__(self):
        return f"{self.scope} · {self.language} · {self.slot}"


class ElementRevision(models.Model):
    element = models.ForeignKey(PageElement, on_delete=models.PROTECT)
    number = models.PositiveIntegerField("Versiya")
    settings = models.JSONField("Saqlangan qiymatlar")
    author = models.ForeignKey("auth.User", null=True, on_delete=models.SET_NULL)
    created = models.DateTimeField("Vaqt", auto_now_add=True)

    class Meta:
        ordering = ("-created",)
        verbose_name_plural = "Tahrirlar tarixi"


class SiteImage(models.Model):
    released = models.BooleanField(default=False)
    name = models.CharField("Fayl nomi", max_length=180)
    data = models.BinaryField()
    created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name_plural = "Yuklangan rasmlar"

class SectionContent(OrderedContent):
    section = models.CharField(max_length=80, db_index=True)
    title_uz = models.TextField(blank=True)
    title_ru = models.TextField(blank=True)
    title_en = models.TextField(blank=True)
    desc_uz = models.TextField(blank=True)
    desc_ru = models.TextField(blank=True)
    desc_en = models.TextField(blank=True)
    link = models.URLField(blank=True)
    image = models.ForeignKey(SiteImage, blank=True, null=True, on_delete=models.PROTECT)

    class Meta(OrderedContent.Meta):
        verbose_name_plural = "Sahifa materiallari"


class LoginWindow(models.Model):
    fingerprint = models.CharField(max_length=64, unique=True)
    started = models.DateTimeField(db_index=True)
    attempts = models.PositiveIntegerField(default=0)
