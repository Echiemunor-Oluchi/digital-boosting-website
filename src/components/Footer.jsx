import React from 'react'

const Footer = () => {
  return (
    <div className='flex container mx-auto py-30 flex-col md:flex-row w-full md:1/2 lg:3/3'>
      <div className='flex container flex-col gap-7 px-20 md:px-0 '>
        <div className='flex'>
            <span className="font-extrabold text-4xl">Digital</span>
          <span className="text-yellow-400 font-extrabold text-4xl">Boosting</span>
        </div>
          <p className='max-w-sm'>Lorem Ipsum is simply dummy text of the printing and type setting industry</p>
          <div className='flex'>
            <img className='w-20' src="/facebook.png" alt="facebook" />
            <img className='w-20' src="/twitter.png" alt="twitter" />
            <img className='w-20' src="/instagram.png" alt="instagram" />
            <img className='w-20' src="/telegram.png" alt="telegram" />
          </div>
      </div>

      <div className='mx-26 flex flex-col text-gray-500'>
        <div className='font-bold my-6 text-black'>Users</div>
        <p>Agencies</p>
        <p>Creators</p>
        <p>Business</p>
        <p>Influencers</p>
        <p>Models</p>
      </div>

      <div className='mx-26 flex flex-col text-gray-500'>
        <div className='font-bold my-6 text-black'>Comparisons</div>
        <p>Nitreo</p>
        <p>Social Meep</p>
        <p>Ingramer</p>
        <p>Jarvee</p>
        <p>Kicksta</p>
        <p>ocialCaptain</p>
      </div>

      <div className='mx-26  flex flex-col text-gray-500'>
        <div className='font-bold my-6 text-black'>Free Tools</div>
        <p>Instagram Engagement Calculator</p>
        <p>Instagram Audit</p>
        <p>Hashtag Generator</p>
        <p>Username Generator</p>
        <p>Instagram Fonts</p>
        <p>Resources</p>
      </div>
    </div>
  )
}

export default Footer
