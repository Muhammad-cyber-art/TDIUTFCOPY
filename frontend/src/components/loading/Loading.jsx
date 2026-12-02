const bookLoadignlogo = "/static/media/logoBax.ff407799169d901643e0292acc31db1a.svg";
const roudLoadingLogo = "/static/media/roundLoadingLogo.d6a6e1c6cb6ca095ec12c6bdee9b2e8e.svg";

import ProgressBar from './ProgressBar';

export default function Loading() {
    return (
        <div cmsKey="components/loading/Loading/div1" className='loader'>
            <div cmsKey="components/loading/Loading/div2" className="icon">
                <img cmsKey="components/loading/Loading/img1" src={bookLoadignlogo} alt="" />
                <img cmsKey="components/loading/Loading/img2" src={roudLoadingLogo} alt="" />
            </div>
            <ProgressBar targetProgress={100}/>
        </div>
    )
}
