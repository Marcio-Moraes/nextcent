import React from 'react';

interface ItemChamadaProps {
  icon: React.ReactNode;
  number: string;
  label: string;
}

const ItemChamada = ({ icon, number, label }: ItemChamadaProps) => {
    return(
        <div className='w-[calc(48%_-_0.5rem)]'>
            <div className="flex items-center gap-1 md:gap-3">
                <div className="text-2xl md:text-4xl  text-[#4caf4f] p-1 md:p-3 lg:p-6">
                    {icon}
                </div>

                <div>
                    <div className="md:text-2xl lg:text-3xl font-bold">{Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2, style: 'currency', currency: 'BRL' }).format(parseFloat(number))}</div>
                    <div className="text-xs text-[#717171]">{label}</div>
                </div>
            </div>
        </div>
    )
}

export default ItemChamada;