import { useState } from 'react'
const image1 = "/static/media/yt1.ef86abae717d76a7b495.png";
const image2 = "/static/media/yt2.cb1db1eb9b9889711fc0.png";
const image3 = "/static/media/yt3.303fc8f9c7896dd50a10.png";
const image4 = "/static/media/yt4.1e0298550311a7d50813.png";
const image5 = "/static/media/yt5.00dd9888198bacf9be38.png";

export default function TTJ() {
    const [activeImage, setActiveImage] = useState(null)
    const images = [image1, image2, image3, image4, image5]

    const closeModal = () => setActiveImage(null)

    return (
        <div cmsKey="pages/testPage/TestPage/div1" className="tp">
            <header cmsKey="pages/testPage/TestPage/header1" className="tp_header">
                <h1 cmsKey="pages/testPage/TestPage/h11">Urganch Ranch texnologiya universiteti talabalar turar joyi haqida maʼlumot</h1>
                <p cmsKey="pages/testPage/TestPage/p1" className="tp_date">(25.08.2025 holatiga)</p>
            </header>

            <section cmsKey="pages/testPage/TestPage/section1" className="tp_intro card">
                <p cmsKey="pages/testPage/TestPage/p2">
                    Urganch Ranch texnologiya universitetining yangi talabalar turar joyi 2025 yil mart oyida qurilib foydalanishga topshirilgan bo‘lib, Urganch shahar Xonqa ko‘chasi 26A-uy manzilida joylashgan.
                </p>
            </section>

            <section cmsKey="pages/testPage/TestPage/section2" className="tp_stats">
                <div cmsKey="pages/testPage/TestPage/div2" className="stat card">
                    <h3 cmsKey="pages/testPage/TestPage/h31">Qavatlar</h3>
                    <p cmsKey="pages/testPage/TestPage/p3">5 qavat</p>
                </div>
                <div cmsKey="pages/testPage/TestPage/div3" className="stat card">
                    <h3 cmsKey="pages/testPage/TestPage/h32">Umumiy sig‘im</h3>
                    <p cmsKey="pages/testPage/TestPage/p4">528 o‘rin</p>
                </div>
                <div cmsKey="pages/testPage/TestPage/div4" className="stat card">
                    <h3 cmsKey="pages/testPage/TestPage/h33">Manzil</h3>
                    <p cmsKey="pages/testPage/TestPage/p5">Xonqa ko‘chasi 26A, Urganch</p>
                </div>
            </section>

            <section cmsKey="pages/testPage/TestPage/section3" className="tp_features card">
                <h2 cmsKey="pages/testPage/TestPage/h21">Qulayliklar</h2>
                <ul cmsKey="pages/testPage/TestPage/ul1">
                    <li cmsKey="pages/testPage/TestPage/li1">Har bir qavatda oshxona, hojatxona, yuvinish va kir yuvish xonalari mavjud.</li>
                    <li cmsKey="pages/testPage/TestPage/li2">Mini-futbol, shashka, shaxmat, basketbol, voleybol, fitnes bilan shug‘ullanish sharoitlari yaratilgan.</li>
                </ul>
            </section>

            <section cmsKey="pages/testPage/TestPage/section4" className="tp_plan card">
                <h2 cmsKey="pages/testPage/TestPage/h22">Jihozlash va rejalashtirilgan ishlar</h2>
                <p cmsKey="pages/testPage/TestPage/p6">
                    Hozirda jihozlash ishlari olib borilmoqda. Talabalarning bo‘sh vaqtlarini mazmunli o‘tkazish maqsadida har bir qavatning maʼnaviyat burchaklarida kitob javonlari, televizor, yumshoq mebellar joylashtiriladi.
                </p>
                <p cmsKey="pages/testPage/TestPage/p7">
                    Kompyuter sinfi, tikuvchilik, to‘quvchilik, rassomchilik to‘garaklari faoliyati yo‘lga qo‘yilishi rejalashtirilgan.
                </p>
            </section>

            <section cmsKey="pages/testPage/TestPage/section5" className="tp_demand card">
                <h2 cmsKey="pages/testPage/TestPage/h23">Talab va qamrov</h2>
                <p cmsKey="pages/testPage/TestPage/p8">
                    O‘tgan o‘quv yilida 250 nafar talabadan talabalar turar joyiga ehtiyoj borligi aniqlangan. Joriy o‘quv yilida ehtiyoj 2 barobarga oshishi kutilmoqda.
                </p>
                <p cmsKey="pages/testPage/TestPage/p9">
                    Yangi talabalar turar joyining ishga tushishi orqali TTTJga ehtiyoj 100 foizga qondiriladi.
                </p>
            </section>

            <section cmsKey="pages/testPage/TestPage/section6" className="tp_gallery">
                <div cmsKey="pages/testPage/TestPage/div5" className="gallery_header">
                    <h2 cmsKey="pages/testPage/TestPage/h24">Foto galereya</h2>
                    <p cmsKey="pages/testPage/TestPage/p10">Rasm ustiga bosing — kattalashtiriladi</p>
                </div>
                <div cmsKey="pages/testPage/TestPage/div6" className="grid">
                    {images.map((src, idx) => (
                        <button cmsKey="pages/testPage/TestPage/button1" cmsItem={[(src?.id ?? src?.code ?? idx)].join(".")}
                            key={idx}
                            className="thumb"
                            onClick={() => setActiveImage(src)}
                            aria-label={`Rasm ${idx + 1} ni kattalashtirish`}
                        >
                            <img cmsKey="pages/testPage/TestPage/img1" cmsItem={[(src?.id ?? src?.code ?? idx)].join(".")} src={src} alt={`Yotoqxona rasm ${idx + 1}`} />
                        </button>
                    ))}
                </div>
            </section>

            {activeImage && (
                <div cmsKey="pages/testPage/TestPage/div7" className="tp_modal" role="dialog" aria-modal="true" onClick={closeModal}>
                    <div cmsKey="pages/testPage/TestPage/div8" className="tp_modal_inner" onClick={(e) => e.stopPropagation()}>
                        <button cmsKey="pages/testPage/TestPage/button2" className="tp_modal_close" onClick={closeModal} aria-label="Yopish">×</button>
                        <img cmsKey="pages/testPage/TestPage/img2" src={activeImage} alt="Kattalashtirilgan rasm" />
                    </div>
                </div>
            )}

            <footer cmsKey="pages/testPage/TestPage/footer1" className="tp_footer">
                <p cmsKey="pages/testPage/TestPage/p11">Yoshlar masalalari va maʼnaviy-maʼrifiy ishlar bo‘yicha prorektor</p>
                <p cmsKey="pages/testPage/TestPage/p12" className="tp_sign">A.Xudaybergenov</p>
            </footer>
        </div>
    )
}
