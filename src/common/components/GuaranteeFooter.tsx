import React from 'react'

const GuaranteeFooter = () => {
  return (
    <footer className="flex items-start flex-col p-5 gap-5 border-[1px]  border-[#484d4e] rounded-[30px] w-[1216px] h-[231px]">
      <p className="bg-[#2d3233] text-center w-[461px] border-[1px] rounded-[30px] border-[#81fe95] p-[16px_10px_18px]
        font-sans text-[28px] font-[400] leading-[120%] text-[#81fe95] color-[#81fe95]">
        гарантия возврата 30 дней</p>
      <p className="font-sans text-[24px] font-[400] leading-[130%] text-[#dcdcdc] ">
        Мы уверены, что наш план сработает для тебя и ты увидишь видимые результаты уже через 4 недели! Мы даже готовы полностью вернуть твои деньги в течение 30 дней с момента покупки, если ты не получишь видимых результатов.
      </p>
    </footer>
  )
}

export default GuaranteeFooter