import React from 'react';
import TituloSecao from '../tituloSecao';
import ContainerClientes from './containerClientes';

const SectionClientes: React.FC = () => {
  return (
    <section className=''>
        <div className="container mx-auto px-5 py-20">
            <TituloSecao titulo='Clientes' subtitulo='Seja bem-vindo à seção de clientes.' />
            <ContainerClientes />
        </div>
    </section>
  );
};

export default SectionClientes;
