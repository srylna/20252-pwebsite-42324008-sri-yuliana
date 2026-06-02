import { lusitana } from "@/app/fonts";
import { GlobeAltIcon } from "@heroicons/react/24/outline";

const AcmeLogo = () => {
    return (
        <div 
        className={`${lusitana.className} flex flex-row itens-center leading-none text-white`}
        >
            <GlobeAltIcon className="h-12 w-12 rotate=[15deg]"/>
            <p className="text-[44px]">Acne</p>
        </div>
    );
};

export default AcmeLogo;
