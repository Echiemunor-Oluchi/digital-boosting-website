import React from 'react'

const Process = ({img, title, text, index}) => {
    const bgColor = index === 1 ? "bg-[#2b2b29] && text-white" : "bg-[#ffffff]";
  return (
    <div className={`flex flex-col justify-center gap-6 items-center p-10 h-100 mx-4 rounded-4xl ${bgColor} border border-gray-200`}>
        <div>
            <img className='w-40' src={img} alt="" />
        </div>
      <div>
         <p className='font-bold text-2xl'>{title}</p>
      </div>
     
      <p className='text-gray-500'>{text}</p>
    </div>
  )
}

export default Process
