import React from 'react'

const Work = ({ img, title, text }) => {
  return (
    <div>
      {/* This is the work cards */}
      <div className=' flex w-full flex-col items-center gap-10 border-2 border-gray-100 rounded-3xl p-10 hover:scale-120 transition duration-300'>
        <img className='w-40' src={img} alt={title} />
        <p className='font-bold text-3xl'>{title}</p>
        <p className='text-gray-400 text-2xl font-medium'>{text}</p>
      </div>
    </div>
  )
}

export default Work
