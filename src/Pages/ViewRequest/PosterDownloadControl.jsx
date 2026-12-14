import { useState } from 'react';
import { Download } from 'lucide-react';
import { downloadRequestPoster } from './poster/generatePoster';

const PosterDownloadControl = ({ requestData }) => {
    const [posterLang, setPosterLang] = useState('bn');
    const [downloading, setDownloading] = useState(false);

    const handleDownload = async () => {
        if (downloading) return;
        setDownloading(true);
        try {
            await downloadRequestPoster(requestData, posterLang);
        } catch (err) {
            console.error(err);
        } finally {
            setDownloading(false);
        }
    };

    return (
        <div className="flex items-stretch w-full h-10 rounded-xl border border-base-300 overflow-hidden">
            <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 text-sm font-semibold text-base-content hover:bg-base-300 transition-colors cursor-pointer disabled:opacity-60"
                title={`Download ${posterLang === 'bn' ? 'Bengali' : 'English'} poster`}
            >
                <Download size={16} />
                <span>{downloading ? 'Saving...' : 'Poster'}</span>
            </button>
            <div className="flex items-center border-l border-base-300 bg-base-100/60 p-1 gap-0.5 shrink-0">
                {['bn', 'en'].map((lang) => (
                    <button
                        key={lang}
                        type="button"
                        onClick={() => setPosterLang(lang)}
                        className={`px-2.5 h-full rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer ${
                            posterLang === lang
                                ? 'bg-red-600 text-white'
                                : 'text-base-content/60 hover:text-base-content hover:bg-base-300/60'
                        }`}
                        title={lang === 'bn' ? 'Bengali poster' : 'English poster'}
                    >
                        {lang}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default PosterDownloadControl;
