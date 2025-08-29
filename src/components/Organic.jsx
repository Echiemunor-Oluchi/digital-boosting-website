import React from 'react'
import { CgPlayButtonO } from "react-icons/cg";
const Organic = () => {
  return (
    <div className='flex flex-col md:flex-row items-center justify-between p-10 mx-auto container'>
      <div className='w-full md:w-1/2 gap-15 flex flex-col'>
        <div>
    <p className='text-8xl font-bold text-[#181a24]'>Real Organic Social Media Followers</p>
        </div>
        
        <div className='w-full'>
        <p className='text-gray-500'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. 
        Rem quam eos ducimus ullam! Voluptatum dolore eaque ducimus 
        accusantium, sapiente quas error voluptatibus reiciendis conse
        quuntur, necessitatibus possimus aperiam facilis ex labore!
        </p> 
        </div>

        {/* Buttons */}
        <div className='flex gap-5'>
            <button className='bg-yellow-300 rounded-2xl text-1xl px-10 py-5  hover:text-yellow-500 hover:scale-115 transition duration-600 hover:bg-black hover:rounded-2xl'>Get Started</button>
            <div className='flex items-center border-2 border-gray-500 px-10 py-5 rounded-2xl gap-2 hover:text-yellow-500 hover:scale-115 transition duration-600 hover:bg-black hover:rounded-2xl'>
                <CgPlayButtonO className='text-2xl'/>
                <button className='text-1xl'>Watch Video</button>
            </div>
            </div>
           
       
      </div>
      <div>
        <img className='w-150 h-200 object-cover rounded-b-full' src="/background.png" alt="background" />
      </div>
    </div>
  )
}

export default Organic
