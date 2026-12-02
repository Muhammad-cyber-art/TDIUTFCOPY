const enterencyText = "/static/media/enterenceWords.9e4cb79b2d7fd4d01bfdac7a8f387d5e.svg";
const hemisImg = "/static/media/hemisbtn.06f8dde9d4c61dc8c3b3a07751e406f8.svg";
const rssImg = "/static/media/rssbtn.e12442b976d373e2fb77f9859be52a15.svg"; 

export default function Enterence() {
    return (
        <>
            <div cmsKey="pages/enterence_page/Enterence/div1" className='entposon'>
                <div cmsKey="pages/enterence_page/Enterence/div2" id="enterence_frame">
                        <img cmsKey="pages/enterence_page/Enterence/img1" src={enterencyText} alt="" />
                        <div cmsKey="pages/enterence_page/Enterence/div3" class="enterence_btn">
                            <a cmsKey="pages/enterence_page/Enterence/a1" href="#" id="hemis"><img cmsKey="pages/enterence_page/Enterence/img2" src={hemisImg} alt="" /></a>
                            <a cmsKey="pages/enterence_page/Enterence/a2" href="#" id="rss"><img cmsKey="pages/enterence_page/Enterence/img3" src={rssImg} alt="" /></a>
                    </div>
                </div>
            </div>

        </>

    )
}
