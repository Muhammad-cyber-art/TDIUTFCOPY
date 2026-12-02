import { useContext } from 'react'

import { Link } from 'react-router-dom'
import AppContext from '../../context/AppContext'

export default function Btns({buttons , setActiveButton , activeButton}) {

    const {leng} = useContext(AppContext);

    return (
        <>
            <div cmsKey="components/btns/Btns/div1" className="btnHeader">
                {buttons.map((item, cmsIndex0) => (
                    <Link cmsKey="components/btns/Btns/Link1" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")} key={item.id} to={item.link}>
                        <button cmsKey="components/btns/Btns/button1" cmsItem={[(item?.id ?? item?.code ?? cmsIndex0)].join(".")}
                            className={activeButton === item.id ? 'active' : ''}
                            onClick={() => setActiveButton(item.id)}
                        >
                            {item[`name_${leng}`]}
                        </button>
                    </Link>
                ))}
            </div>
        </>
    )
}
