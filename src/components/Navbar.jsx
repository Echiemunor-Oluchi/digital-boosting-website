import { ArrowUpLeftIcon } from '@heroicons/react/16/solid'
import { RxHamburgerMenu } from "react-icons/rx";
import React, { useState } from 'react'


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div>
      <header className="grid grid-cols-3 items-center md:px-68 py-4 px-25">
        {/* Logo */}
        <div className="w-full -ml-12 pr-5">
          <span className="font-extrabold text-4xl">Digital</span>
          <span className="text-yellow-400 font-extrabold text-4xl">Boosting</span>
        </div>
        
        {/* Navlinks */}
         <ul className={`flex flex-col md:flex-row md:justify-center gap-8 text-lg absolute md:static shadow-md md:shadow-none bg-white md:bg-transparent top-16 left-0 w-full md:w-auto transition-all duration-300 
                        ${isOpen ? "block" : "hidden md:flex"}`}>
            <li className='text-black-900 hover:text-yellow-500 hover:scale-105 transition duration-300 hover:bg-black hover:rounded-2xl'>Home</li>
            <li className='text-gray-500 hover:text-yellow-500 hover:scale-105 transition duration-300 hover:bg-black hover:rounded-2xl'>About Us</li>
            <li className='text-gray-500 hover:text-yellow-500 hover:scale-105 transition duration-300 hover:bg-black hover:rounded-2xl'>Services</li>
            <li className='text-gray-500 hover:text-yellow-500 hover:scale-105 transition duration-300 hover:bg-black hover:rounded-2xl'>Blog</li>
            <li className='text-gray-500 hover:text-yellow-500 hover:scale-105 transition duration-300 hover:bg-black hover:rounded-2xl'>Case Studies</li>
        </ul>
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden ml-63">
  <RxHamburgerMenu className="w-6 h-6"/>
</button>


        {/* Contact Us */}
        <div className="flex justify-end">
          <div className="border-2 px-4 py-1.5 text-sm rounded-lg hidden md:block">
            <button>Contact Us</button>
          </div>
        </div>
      </header>
    </div>
  )
}

export default Navbar
