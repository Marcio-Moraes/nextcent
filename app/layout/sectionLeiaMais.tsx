import React from 'react';
import BotaoLink from './botaoLink';
import Image from 'next/image';

interface SectionLeiaMaisProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink?: string;
}

const SectionLeiaMais = ({ imageSrc, imageAlt, title, description, buttonText, buttonLink = '/' }: SectionLeiaMaisProps) => {
  return (
    <section>
      <div className="container mx-auto py-20 px-5">
        <div className="flex items-center flex-col gap-2 md:gap-10 md:flex-row">
          
          <div className="w-full flex justify-center lg:w-1/3">
            <Image src={imageSrc} alt={imageAlt} width={600} height={600} className='w-[250px] h-[250px] lg:w-[400px] lg:h-[400px]' />
          </div>

          <div className="w-full lg:w-2/3 p-6 flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-4">{title}</h2>
            <p className="mb-6">
              {description}
            </p>
            <BotaoLink href={buttonLink}>
              {buttonText}
            </BotaoLink>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SectionLeiaMais;
