import React from 'react'

const InfoBlock = () => {
  return (
    <div className="">
      <div className="flex items-start gap-[12px] rounded-[20px] p-[18px_20px] bg-[#313637] w-[500px]">
        <img
          src="../public/images/icons/exclamation mark.svg"
          alt="Внимание"
          className="w-[24px] h-[26px] p-[2px]"
        />
        <p className="font-sans text-[#d8dada] text-[16px] leading-[140%] font-normal">
          Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат, чем за 1 месяц
        </p>
      </div>
      <div className="flex items-start gap-[12px] pt-[20px] pb-4 w-[650px]">
        <img
          src="../public/images/icons/check mark.svg"
          alt="Согласие"
          className="w-8 h-8 border-2 border-[#484d4e] p-[4px] rounded-[4px]"
        />
        <p className="font-sans text-[#cdcdcd] text-[15px] leading-[115%] font-normal">
          Я согласен с <span className="underline">офертой рекуррентных платежей и Политикой конфиденциальности</span>
        </p>
      </div>
      <button className="rounded-[20px] p-[20px_60px] w-[352px] h-[66px] bg-[#fdb056]
              font-sans text-[#191e1f] text-[20px] leading-[130%] font-bold ">
        Купить
      </button>
      <p className="font-sans text-[#9b9b9b] text-[20px] leading-[120%] font-normal text-[14px] pt-[12px]">
        Нажимая кнопку «Купить», Пользователь соглашается на разовое списание денежных средств для получения пожизненного доступа к приложению. Пользователь соглашается, что данные кредитной/дебетовой карты будут сохранены для осуществления покупок дополнительных услуг сервиса в случае желания пользователя.
      </p>
    </div>
  )
}

export default InfoBlock