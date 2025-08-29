import React from 'react'

const Team = ({img, title, text, index}) => {
      const bgColor = index === 1 ? "bg-[#ff6567]" : "bg-[#0d273e]";
  return (
    <>
    <div className={`${bgColor} rounded-3xl flex flex-col justify-center text-center text-white w-80 h-80 p-10`}>
      {/* div for team member cards */}
        <img className='w-60' src={img} alt="text" />
        <p className='font-bold text-2xl'>{title}</p>
        <p>{text}</p>
    </div>
    </>
    
  )
}

export default Team
