import Image from "next/image";
import BotaoLink from "../botaoLink";
import imgCarrossel from '@/app/assets/Illustration-1.png'
import TituloSecao from "../tituloSecao";

const Carrossel = () => {
    return(
        <div className="bg-[#F5F7FA] w-full px-5">
            <div className="w-full min-h-160 container mx-auto py-20 flex justify-between flex-col md:flex-row items-center">
                <div className="">
                    <TituloSecao 
                        titulo="Lessons and insights" 
                        titulov="from 8 years"
                        className="text-left text-5xl mb-5 leading-[1.1em]"
                    />
                    <p className="mb-5">Where to grow your business as a photographer: site or social media?</p>
                    <BotaoLink>Register</BotaoLink>
                </div>
                <div className="">
                   <Image alt="Imagem Carrossel" src={imgCarrossel} className="w-60 h-60 md:w-135 md:h-135" />
                </div>
            </div>
        </div>
    )
}

export default Carrossel;