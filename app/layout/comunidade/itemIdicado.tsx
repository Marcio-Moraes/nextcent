type Props = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

const ItemIndicado = ({ src, alt, title, description }: Props) => {
  return (
    <div className="flex flex-col gap-4 w-full max-w-[280px] p-6 border border-gray-200 rounded-lg">
      <div className="flex justify-center">
        <img
          src={src}
          alt={alt}
          className="w-12 h-10"
        />
      </div>
      <div className="flex justify-center">
        <h3 className="text-lg font-semibold leading-6 text-center text-3xl">{title}</h3>
      </div>
      <div className="flex justify-center">
        <p className="text-sm text-gray-600 text-center">{description}</p>
      </div>
    </div>
  );
};

export default ItemIndicado;
