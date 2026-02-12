import React, { useState } from 'react'
import TariffCard from './TariffCard'
import InfoBlock from './InfoBlock'
import GuyImage from './GuyImage'

const PricingSection = () => {
  const [selectedId, setSelectedId] = useState<string | null>('forever');

  return (

    <main className="pt-[50px] pb-[80px] max-w-[1216px] mx-auto">
      <h1 className="font-sans text-[40px] font-bold leading-[110%] tracking-[0.01em] text-white text-start mb-12">
        Выбери подходящий для себя
        <span className="text-[#fdb056]"> тариф</span>
      </h1>
      <div className="h-[920px] pt-[60px] flex flex-row gap-[88px]">
        <GuyImage />
        <div className="flex flex-col justify-between">
          <div className="flex flex-col gap-[16px]">
            <TariffCard
              title="Навсегда"
              price={5990}
              oldPrice={10990}
              discount={70}
              isBest={true}
              isActive={selectedId === 'forever'}
              onClick={() => setSelectedId('forever')}
              description="Для тех, кто хочет всегда быть в форме и поддерживать здоровье"
              className="w-full max-w-[748px] h-[190px] flex flex-row items-center p-[40px_80px_26px_100px] gap-9"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <TariffCard
                title="3 месяца"
                price={1990}
                oldPrice={3990}
                discount={50}
                isActive={selectedId === 'threeMouth'}
                onClick={() => setSelectedId('threeMouth')}
                description="Привести тело в порядок"
                className="w-full h-[335px] p-[70px_21px_26px_21px] flex flex-col justify-between"
              />
              <TariffCard
                title="1 месяц"
                price={990}
                oldPrice={1690}
                discount={40}
                isActive={selectedId === 'oneMouth'}
                onClick={() => setSelectedId('oneMouth')}
                description="Чтобы получить первые результаты"
                className="w-full h-[335px] p-[70px_21px_26px_21px] flex flex-col justify-between"
              />
              <TariffCard
                title="1 неделя"
                price={690}
                oldPrice={990}
                discount={30}
                isActive={selectedId === 'oneWeek'}
                onClick={() => setSelectedId('oneWeek')}
                description="Чтобы просто начать"
                className="w-full h-[335px] p-[70px_21px_26px_21px] flex flex-col justify-between"
              />
            </div>
          </div>
          <InfoBlock />
        </div>
      </div>
    </main>
  )
}

export default PricingSection