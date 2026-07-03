import Carrossel from "./layout/carrossel/carrossel";
import SectionClientes from "./layout/clientes/sectionClientes";
import SectionComunidade from "./layout/comunidade/sectionComunidade";
import SectionLeiaMais from "./layout/sectionLeiaMais";
import leiaMaisImage1 from "@/app/assets/leiamais1.png";
import leiaMaisImage2 from "@/app/assets/leiamais2.png";
import SectionChamada from "./layout/chamada/sectionChamada";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Carrossel />
      <SectionClientes />
      <SectionComunidade />
      <SectionLeiaMais 
        imageSrc={leiaMaisImage1.src}
        imageAlt="Imagem"
        title="The unseen of spending three years at Pixelgrade"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio."
        buttonText="Leia Mais"
      />

      <SectionChamada />

      <SectionLeiaMais 
        imageSrc={leiaMaisImage2.src}
        imageAlt="Imagem"
        title="How to design your site footer like we did"
        description="Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida."
        buttonText="Leia Mais"
      />
    </div>
  );
}
