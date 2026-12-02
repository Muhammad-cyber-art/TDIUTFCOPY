import { useEffect, useMemo, useRef, useState } from 'react'

const xxqfile = "/static/media/xqq.e363c063dd7bc3f70d40.docx";
import { renderAsync } from 'docx-preview'

export default function XQQ() {
    // Import qilingan DOCX fayl yo'lidan to'liq URL yasaymiz
    const docxUrl = useMemo(() => `${window.location.origin}${xxqfile}`, [])
    const containerRef = useRef(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        let isCancelled = false

        async function loadDoc() {
            setError(null)
            try {
                const res = await fetch(docxUrl, { cache: 'no-store' })
                if (!res.ok) throw new Error('Faylni yuklab bo\'lmadi')
                const blob = await res.blob()
                if (isCancelled) return
                if (containerRef.current) {
                    containerRef.current.innerHTML = ''
                    await renderAsync(blob, containerRef.current, undefined, {
                        inWrapper: true,
                        ignoreWidth: false,
                        ignoreHeight: false,
                        className: 'xqq_docx',
                        breakPages: true,
                        useMathMLPolyfill: true,
                    })
                }
            } catch (e) {
                if (!isCancelled) setError('Hujjatni ko\'rsatib bo\'lmadi')
            }
        }

        loadDoc()
        return () => { isCancelled = true }
    }, [docxUrl])

    return (
        <div cmsKey="pages/xqq/XQQ/div1" className="xqq_page">
            <div cmsKey="pages/xqq/XQQ/div2" className="xqq_doc_container" ref={containerRef} />
            {error && (
                <div cmsKey="pages/xqq/XQQ/div3" className="xqq_fallback_card">
                    <p cmsKey="pages/xqq/XQQ/p1">{error}</p>
                    <a cmsKey="pages/xqq/XQQ/a1" className="xqq_btn" href={docxUrl} target="_blank" rel="noreferrer">Hujjatni yuklab olish</a>
                </div>
            )}
        </div>
    )
}
