const enterencyText = "/static/media/enterenceWords.9e4cb79b2d7fd4d01bfdac7a8f387d5e.svg";
const hemisImg = "/static/media/hemisbtn.06f8dde9d4c61dc8c3b3a07751e406f8.svg";
const rssImg = "/static/media/rssbtn.e12442b976d373e2fb77f9859be52a15.svg"; 

export default function Enterence() {
    return (
        <>
            <div className='entposon'>
                <div id="enterence_frame">
                        <img src={enterencyText} alt="" />
                        <div class="enterence_btn">
                            <a href="#" id="hemis"><img src={hemisImg} alt="" /></a>
                            <a href="#" id="rss"><img src={rssImg} alt="" /></a>
                    </div>
                </div>
            </div>

        </>

    )
}
