const bookLoadignlogo = "/static/media/logoBax.ff407799169d901643e0292acc31db1a.svg";
const roudLoadingLogo = "/static/media/roundLoadingLogo.d6a6e1c6cb6ca095ec12c6bdee9b2e8e.svg";

import ProgressBar from './ProgressBar';

export default function Loading() {
    return (
        <div className='loader'>
            <div className="icon">
                <img src={bookLoadignlogo} alt="" />
                <img src={roudLoadingLogo} alt="" />
            </div>
            <ProgressBar targetProgress={100}/>
        </div>
    )
}
