import { GoCreditCard } from "react-icons/go";
import TituloSecao from "../tituloSecao";
import ItemChamada from "./itemChamada";
import { PiUsersBold} from "react-icons/pi";
import { LuHeartHandshake } from "react-icons/lu";
import { MdOutlineEmojiEvents } from "react-icons/md";

const SectionChamada = () => {
    return (
        <section className="bg-[#F5F5F5] py-20">
            <div className="container mx-auto px-5 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-20">
                <div className="px-4">
                    <TituloSecao 
                        titulo="Helping a local" 
                        titulov="business reinvent itself" 
                        subtitulo="We reached here with our hard work and dedication"
                        className="text-center text-2xl lg:text-3xl md:text-left leading-[1.1em] mb-3"
                        classP="md:text-left"
                    />
                </div>
                <div className="flex justify-center flex-wrap gap-3">
                    <ItemChamada 
                        icon={<PiUsersBold />}
                        number="2245.341"
                        label="Members"
                    />
                    <ItemChamada 
                        icon={<LuHeartHandshake />}
                        number="5463.28"
                        label="Members"
                    />
                    <ItemChamada 
                        icon={<MdOutlineEmojiEvents />}
                        number="852.86"
                        label="Event Bookings"
                    />
                    <ItemChamada 
                        icon={<GoCreditCard />}
                        number="1926.43"
                        label="Payments"
                    />
                </div>
            </div>
        </section>
    );
};

export default SectionChamada;