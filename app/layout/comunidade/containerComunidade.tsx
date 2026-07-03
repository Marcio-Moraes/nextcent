"use client";

import { useState, useEffect } from "react";
import ItemIndicado from "./itemIdicado";

interface ImageData {
  src: string;
  alt: string;
  title: string;
  description: string;
}

const ContainerComunidade = () => {
  const [imgs, setImgs] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    fetch("/api/images")
      .then((res) => res.json())
      .then((data) => {
        setImgs(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching images:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="flex justify-center my-10">Carregando...</div>;
  }

  return (
    <div className="flex flex-wrap justify-center gap-6 md:gap-20 my-10 w-full">
      {imgs && imgs.map((img, index) => (
        <ItemIndicado
          key={index}
          src={img.src}
          alt={img.alt}
          title={img.title}
          description={img.description}
        />
      ))}
    </div>
  );
};

export default ContainerComunidade;