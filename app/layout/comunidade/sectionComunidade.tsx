import TituloSecao from "../tituloSecao"
import ContainerComunidade from "./containerComunidade"

const SectionComunidade = () => {
  return (
    <section className="py-10 bg-[#F5F5F5]">
        <div className="container mx-auto px-5">
            <TituloSecao titulo="Gerencie toda a sua comunidade em um único sistema." subtitulo="Para quem o Nextcent é indicado?" />

            <ContainerComunidade />
        </div>
    </section>
  )
}

export default SectionComunidade
