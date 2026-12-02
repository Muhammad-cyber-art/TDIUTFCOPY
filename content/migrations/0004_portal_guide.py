from django.db import migrations


def guide(apps, schema_editor):
    apps.get_model("content", "SectionContent").objects.using(schema_editor.connection.alias).create(
        section="home", published=True, title_uz="Qo‘llanmadan foydalanish",
        title_ru="Как пользоваться справочником", title_en="Using the directory",
        desc_uz="Mundarijadan bo‘limni tanlang yoki nomi bo‘yicha qidiring. Tilni yuqoridagi ro‘yxatdan almashtirishingiz mumkin.",
        desc_ru="Выберите раздел в меню или найдите его по названию. Язык можно изменить в верхней части страницы.",
        desc_en="Choose a section in the directory or search by name. Use the language selector at the top to switch languages.")


class Migration(migrations.Migration):
    dependencies = [("content", "0003_loginwindow_sectioncontent_article_published_and_more")]
    operations = [migrations.RunPython(guide, migrations.RunPython.noop)]
