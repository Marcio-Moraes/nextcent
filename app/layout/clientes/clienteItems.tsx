import Image from "next/image";

interface ClienteItemProps {
  src: string;
  alt: string;
}

const ClienteItem = ({ src, alt }: ClienteItemProps) => {
  return (
    <div className="flex-shrink-0 w-20 h-20 flex items-center justify-center">
      <Image 
        src={src} 
        alt={alt} 
        width={40} 
        height={40}
        className="w-10 h-10 object-contain"
      />
    </div>
  );
};

export default ClienteItem;
