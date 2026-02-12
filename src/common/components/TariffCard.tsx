// src/components/TariffCard.tsx
import React from 'react';

interface TariffCardProps {
    title: string;
    price: number;
    oldPrice: number;
    description: string;
    discount: number;
    isBest?: boolean;
    isActive?: boolean;
    className?: string;
    onClick: () => void
}

const TariffCard = ({
    title,
    price,
    oldPrice,
    description,
    discount,
    isBest = false,
    isActive = false,
    className = '',
    onClick
}: TariffCardProps) => {
    const baseBorder = isActive
        ? 'border-[#fdb056]'
        : 'border-[#484d4e]';

    return (
        <button onClick={()=> onClick()}
            className={`relative bg-[#313637] border-2 rounded-[34px] ${baseBorder} transition-colors ${className}`}
            aria-label={`${title}: ${price} ₽ вместо ${oldPrice} ₽`}
        >
            <span className="absolute left-[45px] top-0 h-[39px] rounded-b-[8px] bg-[#fd5656] text-white flex items-center justify-center p-[5px_8px] font-sans">
                -{discount}%
            </span>

            <div className="min-w-[180.5px] w-[180.5px] flex flex-col gap-3">
                <h3 className="font-sans text-white text-[26px] leading-[120%] font-normal">{title}</h3>
                <div className={`flex flex-col ${!isBest && 'pt-4'}`}>
                    <span className={`font-sans text-[50px] leading-[100%] font-[600] ${isBest ? 'text-[#fdb056]' : 'text-white'}`}>{price} ₽</span>
                    <span className="font-sans text-[#919191] text-[24px] leading-[120%] font-normal line-through self-end pr-1">{oldPrice} ₽</span>
                </div>
            </div>

            <p className="font-sans text-[#d8dada] text-[16px] leading-[140%] h-[45px] font-normal text-left">
                {description}
            </p>

            {isBest && (
                <span className="absolute right-[20px] top-[10px] font-medium text-[22px] leading-[130%] tracking-[0.03em] text-[#fdb056]">
                    хит!
                </span>
            )}
        </button>
    );
};

export default TariffCard;