const garphLine = "/static/media/garphLine.816f204608a859c6e3239993f627954a.svg";
const monyIcon = "/static/media/money.3aa5be4ba28f9e70b241d75001b16f4f.svg";
const manageUserIcon = "/static/media/manageUser.b24294bd5127574789e5b0deccaa48e6.svg";
const marketingIcon = "/static/media/marketingIcon.49b05b4c0777681d90de0f1ac1da2053.svg";
const golobalIcon = "/static/media/globalIcon.b40153ca24c48ea7c8c947f172afe06b.svg";
const headIcon = "/static/media/miyaIcon.da1e80904040ba37d81ddc5419beeb3e.svg";
const CalIcon = "/static/media/Calculate.90000776e2e2b6f45cf2ab21ecf6805c.svg";
const KiICon = "/static/media/KiIcon.67b4629690af6b28edd64cb0a6d266f8.svg";
const KbiIcon = "/static/media/KbIIcon.75c50d22e9c7446475492f68f27d942c.svg";
const SetIcon = "/static/media/setIcon.d660b56e0aea3ae45f3aaa67babedb24.svg";
const CarIcon = "/static/media/carIcon.b2dd913abd3e52bce8d2afa1838743cc.svg";
const BookIcon = "/static/media/bookIcon.daecd3e91568fa73ce4d94281c56ead0.svg";
const BankIcon = "/static/media/bankIcon.b811bcfc96860691f3fc1ce7d6863e51.svg";
const enrgyIcon = "/static/media/enrgyIcon.9adfb62378f08475491b92bf6c9514f0.svg";
const masterSetIcon = "/static/media/masterSet.615b63fe77f1a8e1d571e38d1ed033b5.svg";
const arrowBoxIcon = "/static/media/arrowBoxIcon.8de549e76b85259712291c5d04a314f9.svg";
const BollIcon = "/static/media/bollIcon.a40011a7b0799e477e3d525c29d67f90.svg";
const MenuBookIcon = "/static/media/menuBook.429b233c683352037094a9d1f29c7a75.svg";

export default function Diredu() {
  return (
    <>
    <div className="studies">
        <p className="studies_title">НАПРАВЛЕНИЯ ОБУЧЕНИЯ</p>
        <div className="studies_btnAnim">
            <div className="studies_btnAnim_line">
                <button><img src={garphLine} alt="" />Экономика</button>
                <button><img src={monyIcon} alt="" />Бухгалтерский учёт и аудит</button>
                <button><img src={manageUserIcon} alt="" />Управление</button>
                <button><img src={marketingIcon} alt="" />Маркетинг</button>
                <button><img src={golobalIcon} alt="" />Филология и обучение языкам</button>
            </div>
            <div className="studies_btnAnim_line_R">
                <button><img src={headIcon} alt="" />Психология и педагогика дошкольного образования</button>
                <button><img src={CalIcon} alt="" />Бухгалтерский учёт и аудит</button>
                <button><img src={KiICon} alt="" />Компьютерная инженерия</button>
            </div>
            <div className="studies_btnAnim_line">
                <button><img src={KbiIcon} alt="" />Инжиниринг кибербезопасности</button>
                <button><img src={SetIcon} alt="" />Технология машиностроения, оборудование и автоматизация машиностроительного производства</button>
            </div>
            <div className="studies_btnAnim_line_R">
                <button><img src={CarIcon} alt="" />Оборудование и технология машиностроения</button>
                <button><img src={BookIcon} alt="" />Начальное образование</button>
                <button><img src={BankIcon} alt="" />Банковское дело и аудит</button>
                <button><img src={enrgyIcon} alt="" />Электроэнергетика</button>
            </div>
            <div className="studies_btnAnim_line">
                <button><img src={masterSetIcon} alt="" />Инженерия транспортных средств</button>
                <button><img src={arrowBoxIcon} alt="" />Транспортная логистика</button>
                <button><img src={BollIcon} alt="" />Спортивная деятельность</button>
                <button><img src={MenuBookIcon} alt="" />Педагогика и психология</button>
            </div>
        </div>
    </div>

    </>
  )
}
