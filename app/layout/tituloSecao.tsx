import React from "react";

type TituloSecaoProps = {
  titulo: string;
  titulov?: string;
  subtitulo?: string;
  className?: string;
  classP?: string;
};

const TituloSecao: React.FC<TituloSecaoProps> = ({ titulo, titulov, subtitulo, className, classP }) => {
  return (
    <div className="">
      <h2 className={`text-center text-[#4D4D4D] text-3xl font-bold ${className ? className : ''}`}>{titulo} {titulov && titulov.length > 0 ? <span className="block text-[#4CAF4F]">{titulov}</span> : ''}</h2>
      {subtitulo ? <p className={`text-[#717171] text-center ${classP ? classP : ''}`}>{subtitulo}</p> : null}
    </div>
  );
};

export default TituloSecao;
