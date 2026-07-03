'use client';

import { useState, useEffect } from 'react';
import ClienteItem from './clienteItems';

interface Cliente {
  src: string;
  alt: string;
}

const ContainerClientes = () => {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(7);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(3);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(5);
      } else {
        setItemsPerView(7);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchClientes = async () => {
      try {
        const response = await fetch('/api/clientes');
        const data = await response.json();
        setClientes(data);
      } catch (error) {
        console.error('Erro ao buscar clientes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchClientes();
  }, []);

  const duplicatedClientes = [...clientes, ...clientes];

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      if (prev >= clientes.length) {
        return 0;
      }
      return prev + 1;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      if (prev <= 0) {
        return clientes.length - 1;
      }
      return prev - 1;
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 2000);

    return () => clearInterval(interval);
  }, [clientes.length]);

  if (loading) {
    return (
      <div className="container mx-auto py-10">
        <p className="text-center">Carregando clientes...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto pt-10 pb-5">
      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
        >
          {duplicatedClientes.map((cliente, index) => (
            <div key={index} className={`flex-shrink-0 flex justify-center`} style={{ width: `${100 / itemsPerView}%` }}>
              <ClienteItem src={cliente.src} alt={cliente.alt} />
            </div>
          ))}
        </div>
        
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md"
        >
          ◀
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md"
        >
          ▶
        </button>
      </div>
    </div>
  );
};

export default ContainerClientes;
