import Image from "next/image";
import logoFooter from '@/app/assets/logo-footer.png';
import TituloFooter from "./tituloFooter";
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { FaYoutube, FaFacebook } from "react-icons/fa";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-[#263238] text-white">
            <div className="container mx-auto py-20 px-5 flex flex-col md:flex-row justify-between">
                <div className="">
                    <div className="mb-8">
                        <Link href="/">
                        <Image 
                            src={logoFooter}
                            alt="Logo"
                            width={140}
                            height={24} 
                            className='w-[140px] h-[24px]'
                        />
                        </Link>
                    </div>
                    <p className="text-xs font-light mb-1">Copyright © 2020 Landify UI Kit.</p>
                    <p className="text-xs font-light mb-8">All rights reserved</p>

                    <div className="flex gap-4">
                        <a href="#" className="w-8 h-8 bg-[#37474F] rounded-full flex items-center justify-center">
                            <FaInstagram />
                        </a>
                        <a href="#" className="w-8 h-8 bg-[#37474F] rounded-full flex items-center justify-center">
                            <FaYoutube />
                        </a>
                        <a href="#" className="w-8 h-8 bg-[#37474F] rounded-full flex items-center justify-center">
                            <FaFacebook />
                        </a>
                        <a href="#" className="w-8 h-8 bg-[#37474F] rounded-full flex items-center justify-center">
                            <FaWhatsapp />
                        </a>
                    </div>
                </div>    
                <div className="">
                    <TituloFooter title="Company" />
                </div>    
                <div className="">
                    <TituloFooter title="Support" />
                </div>    
                <div className="">
                    <TituloFooter title="Stay up to date" />
                </div>    
            </div>
        </footer>
    );
};

export default Footer;