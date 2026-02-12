import React from 'react'

const GuyImage = () => {
  return (
    <div
      className="flex items-center justify-center min-w-[380px] w-[380px] h-full bg-gradient-to-b from-transparent to-[#232829]"
    >
      <img
        src="./common/images/guy.png"
        alt="Мужчина в спортивной форме"
        className="w-full max-h-full object-contain"
      />
    </div>
  )
}

export default GuyImage