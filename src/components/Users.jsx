import React from 'react'

const Users = ({text, bigtext, color}) => {
  return (
    <div className={`container w-full md:w-1/3 rounded-3xl flex flex-col p-20 justify-center items-center ${color}`}>
      <p className='text-white'>{text}</p>
      <p className='font-bold text-5xl text-white'>{bigtext}</p>
    </div>
  )
}

export default Users
