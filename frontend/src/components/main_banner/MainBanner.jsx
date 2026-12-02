const researchAndLearn = "/static/media/researchAndLearn.dc471dea283418940ae3.gif";

const MainBanner = () => {
   return ( <>
       <div cmsKey="components/main_banner/MainBanner/div1" id="topMenuBanner">
           <div cmsKey="components/main_banner/MainBanner/div2" class="menupsition">
	   {/* <div class="banner-right"> */}
             <p cmsKey="components/main_banner/MainBanner/p1" id="enterText">ВОЙДИТЕ В СИСТЕМУ ДЛЯ ДОСТУПА</p>
                 <button cmsKey="components/main_banner/MainBanner/button1" id="enterButton">Войти</button>
                 <div cmsKey="components/main_banner/MainBanner/div3" className='researchimg'>
                     <img cmsKey="components/main_banner/MainBanner/img1" id="studentImage" src={researchAndLearn}/>
                 </div>          
       	     </div>
	</div>

        {/*  Dekanat */}

        <div cmsKey="components/main_banner/MainBanner/div4" className="infocont">
                <div cmsKey="components/main_banner/MainBanner/div5" className="iresurce_con">
                    <p cmsKey="components/main_banner/MainBanner/p2" className="iresurce_title">Деканат</p>
                    <div cmsKey="components/main_banner/MainBanner/div6" className="iresurce_boxes">
                        <div cmsKey="components/main_banner/MainBanner/div7" className="iresurce_boxes_top">
                            <div cmsKey="components/main_banner/MainBanner/div8" className="iresurce_boxes_top_box">
                            </div>
                            <div cmsKey="components/main_banner/MainBanner/div9" className="iresurce_boxes_top_box">
                            </div>
                            <div cmsKey="components/main_banner/MainBanner/div10" className="iresurce_boxes_top_box">
                            </div>
                        </div>
                        <div cmsKey="components/main_banner/MainBanner/div11" className="iresurce_boxes_bottom">
                            <div cmsKey="components/main_banner/MainBanner/div12" className="iresurce_boxes_bottom_box">
                            </div>
                            <div cmsKey="components/main_banner/MainBanner/div13" className="iresurce_boxes_bottom_box">

                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/*  Student life */}
            <div cmsKey="components/main_banner/MainBanner/div14" className="infocont">
                <div cmsKey="components/main_banner/MainBanner/div15" className="iresurce_con">
                    <p cmsKey="components/main_banner/MainBanner/p3" className="iresurce_title">Cтудентческая жизнь</p>
                    <div cmsKey="components/main_banner/MainBanner/div16" className="iresurce_boxes">
                        <div cmsKey="components/main_banner/MainBanner/div17" className="iresurce_boxes_top">
                            <div cmsKey="components/main_banner/MainBanner/div18" className="iresurce_boxes_top_box">
                            </div>
                            <div cmsKey="components/main_banner/MainBanner/div19" className="iresurce_boxes_top_box">
                            </div>
                            <div cmsKey="components/main_banner/MainBanner/div20" className="iresurce_boxes_top_box">
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Lesson Schedule  */}
            <div cmsKey="components/main_banner/MainBanner/div21" className="infocont">
                <div cmsKey="components/main_banner/MainBanner/div22" className="iresurce_con">
                    <p cmsKey="components/main_banner/MainBanner/p4" className="iresurce_title">Расписание уроков</p>
                    <div cmsKey="components/main_banner/MainBanner/div23" className="iresurce_boxes">
                        <div cmsKey="components/main_banner/MainBanner/div24" className="resurce_boxes_top">
                            <div cmsKey="components/main_banner/MainBanner/div25" className="iresurce_boxes_top_box">
                            </div>
                            <div cmsKey="components/main_banner/MainBanner/div26" className="iresurce_boxes_top_box">
                            </div>
                            <div cmsKey="components/main_banner/MainBanner/div27" className="iresurce_boxes_top_box">
                            </div>
                        </div>
                    </div>
                </div>
            </div>

    </>)
}

export {MainBanner}
