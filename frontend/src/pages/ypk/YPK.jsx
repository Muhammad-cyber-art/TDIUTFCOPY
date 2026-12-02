const psixolog = "/static/media/psixolog.e3d4d6908e9fd3e303de.jpg";
const ps2 = "/static/media/ps2.d864002de727163280a3.jpg";
const ps3 = "/static/media/ps3.1322b14e91b53300f91a.jpg";
const ps4 = "/static/media/ps4.edad4bee03746a486fd0.jpg";
const ps5 = "/static/media/ps5.e1d48229c5c40fee8e33.jpg";
import { useState } from 'react'

export default function YPK() {
    const [activeImage, setActiveImage] = useState(null)
    const images = [ps2, ps3, ps4, ps5]
    return (
        <div cmsKey="pages/ypk/YPK/div1" className="ypk">
            <header cmsKey="pages/ypk/YPK/header1" className="ypk_header">
                <h1 cmsKey="pages/ypk/YPK/h11">Yosh psixologlar klubi</h1>
                <p cmsKey="pages/ypk/YPK/p1" className="ypk_sub">Ranch universitetida "Yosh psixologlar" klubi faoliyat ko‘rsatadi</p>
            </header>

            <section cmsKey="pages/ypk/YPK/section1" className="ypk_profile card">
                <div cmsKey="pages/ypk/YPK/div2" className="ypk_profile_img">
                    {/* Rasmingizni public/ypk/psixolog.jpg ga joylang yoki quyidagi src ni o'zgartiring */}
                    <img cmsKey="pages/ypk/YPK/img1" src={psixolog} alt="Psixolog rasmi" />
                </div>
                <div cmsKey="pages/ypk/YPK/div3" className="ypk_profile_info">
                    <h2 cmsKey="pages/ypk/YPK/h21">Masʼul psixolog</h2>
                    <p cmsKey="pages/ypk/YPK/p2" className="ypk_profile_name">Niyazmetova Munira Ibragimovna</p>
                    <p cmsKey="pages/ypk/YPK/p3" className="muted">Talabalar va xodimlarga psixologik yordam ko‘rsatish faoliyati yo‘lga qo‘yilgan.</p>
                    <p cmsKey="pages/ypk/YPK/p4">
                        Telegram bot: <a cmsKey="pages/ypk/YPK/a1" href="https://t.me/ranch_psixologik_yordam_bot" target="_blank" rel="noreferrer">@ranch_psixologik_yordam_bot</a>
                    </p>
                </div>
            </section>

            <section cmsKey="pages/ypk/YPK/section2" className="ypk_section card">
                <h2 cmsKey="pages/ypk/YPK/h22">Klub haqida</h2>
                <p cmsKey="pages/ypk/YPK/p5">
                    Yosh psixologlar klubiga psixologiyaga qiziqqan talabalar a’zo bo‘lishi mumkin. Bu yerda ular psixologiya fani bilan yaqindan tanishib, o‘z hayotlarida qo‘llash imkoniyatiga ega bo‘lishadi.
                </p>
            </section>

            {/* <section className="ypk_section card">
                <h2>Tadbirlar va loyihalar</h2>
                <p className="muted">Seminar, trening va uchrashuvlar haqida maʼlumotlar shu yerda joylanadi.</p>
                <div className="grid two">
                    <div className="ph_block">
                        <h3>Seminar/trening</h3>
                        <p>Kutilayotgan tadbir tavsifi. Sana, joy va aloqa.</p>
                    </div>
                    <div className="ph_block">
                        <h3>Loyiha</h3>
                        <p>Qoʻllab-quvvatlanayotgan loyiha haqida qisqacha maʼlumot.</p>
                    </div>
                </div>
            </section> */}

            <section cmsKey="pages/ypk/YPK/section3" className="ypk_section card">
                <h2 cmsKey="pages/ypk/YPK/h23">Psixologik yordam boti</h2>
                <p cmsKey="pages/ypk/YPK/p6">
                    Talabalar va ishchi xodimlar uchun anonim murojaat qilish mumkin bo‘lgan psixologik yordam boti yaratilgan.
                </p>
                <p cmsKey="pages/ypk/YPK/p7">
                    Telegram: <a cmsKey="pages/ypk/YPK/a2" href="https://t.me/ranch_psixologik_yordam_bot" target="_blank" rel="noreferrer">@ranch_psixologik_yordam_bot</a>
                </p>
            </section>

            <section cmsKey="pages/ypk/YPK/section4" className="ypk_gallery card">
                <div cmsKey="pages/ypk/YPK/div4" className="gallery_header">
                    <h2 cmsKey="pages/ypk/YPK/h24">Foto galereya</h2>
                    {/* <p>Rasmlar uchun joy qoldirildi — siz qoʻshasiz</p> */}
                </div>
                <div cmsKey="pages/ypk/YPK/div5" className="grid four">
                    {images.map((src, idx) => (
                        <button cmsKey="pages/ypk/YPK/button1" cmsItem={[(src?.id ?? src?.code ?? idx)].join(".")}
                            key={idx}
                            className="thumb"
                            onClick={() => setActiveImage(src)}
                            aria-label={`Rasm ${idx + 1} ni kattalashtirish`}
                        >
                            <img cmsKey="pages/ypk/YPK/img2" cmsItem={[(src?.id ?? src?.code ?? idx)].join(".")} src={src} alt={`Galereya rasm ${idx + 1}`} />
                        </button>
                    ))}
                </div>
            </section>

            <section cmsKey="pages/ypk/YPK/section5" className="ypk_contacts card">
                <h2 cmsKey="pages/ypk/YPK/h25">Aloqa</h2>
                <div cmsKey="pages/ypk/YPK/div6" className="grid two">
                    <div cmsKey="pages/ypk/YPK/div7">
                        <p cmsKey="pages/ypk/YPK/p8"><strong cmsKey="pages/ypk/YPK/strong1">Masʼul shaxs:</strong> Ranch psixologi Niyazmetova Munira Ibragimovna</p>
                        <p cmsKey="pages/ypk/YPK/p9"><strong cmsKey="pages/ypk/YPK/strong2">Telefon:</strong> ———</p>
                        <p cmsKey="pages/ypk/YPK/p10"><strong cmsKey="pages/ypk/YPK/strong3">Email:</strong> ———</p>
                    </div>
                    <div cmsKey="pages/ypk/YPK/div8">
                        {/* <p><strong>Manzil:</strong> Urganch shahar, UTU Ranch</p> */}
                        {/* <p><strong>Ish vaqti:</strong> Du–Ju, 09:00–17:00</p> */}
                    </div>
                </div>
            </section>
            {activeImage && (
                <div cmsKey="pages/ypk/YPK/div9" className="ypk_modal" role="dialog" aria-modal="true" onClick={() => setActiveImage(null)}>
                    <div cmsKey="pages/ypk/YPK/div10" className="ypk_modal_inner" onClick={(e) => e.stopPropagation()}>
                        <button cmsKey="pages/ypk/YPK/button2" className="ypk_modal_close" onClick={() => setActiveImage(null)} aria-label="Yopish">×</button>
                        <img cmsKey="pages/ypk/YPK/img3" src={activeImage} alt="Kattalashtirilgan rasm" />
                    </div>
                </div>
            )}
        </div>
    )
}
