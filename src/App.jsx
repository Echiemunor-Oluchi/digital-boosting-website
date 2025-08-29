
// import '@tailwindplus/elements';
import Navbar from "./components/Navbar"
import Organic from "./components/Organic"
import Work from "./components/Work"
import Team from "./components/Team"
import Users from "./components/Users"
import Workdata from "./Work"
import Teamdata from "./Team"
import UsersCards from "./users"
import Sponsors from "./components/Sponsors"
import ProcessCards from "./Process"
import Process from "./components/Process"
import { TiTick } from "react-icons/ti";
import Footer from "./components/Footer"
function App() {

    const works = Workdata.map((item =>{
      
      return <Work key = {item.id}
                      {...item}/>
    }))

    const teams = Teamdata.map((item, index) =>{
      return <Team key = {item.id}
                        {...item}
                        index={index}
                        />                    
    })
    
    const userCard = UsersCards.map(item =>{
      return <Users key = {item.id}
                        {...item}/>
    })

    const Processed = ProcessCards.map((item, index) =>{
      return <Process key = {item.id}
                            {...item}
                            index = {index} />
    })

  return (
      <div>
        {/* This is for dark mode */}
       {/* <html class="bg-white dark:bg-gray-950 scheme-light dark:scheme-dark"></html> */}
       <Navbar />
       <Organic />
          {/* How it work text div */}
      <div className="flex flex-col w-full items-center">
        <div className="container w-full flex items-center justify-center">
        <p className='text-5xl font-bold'>How It Work</p>
        </div>
        
        <div className="flex items-center justify-center px-4 text-center w-full sm:w-3/4 md:w-1/2 lg:w-1/3">
        <p className="text-gray-500">Benefit from our expertise in designing and managing conversion-centered
            landing pages for your paid traffic. Once we've designed,
            completed copy and built your landing page
        </p>
        </div>
        
      </div>
      <div className="mx-auto container flex flex-col md:flex-row justify-center items-center my-15 gap-20">
        {works}
      </div>
      {/* Team Members */}
       {/* div for team member text */}
       <div className='bg-[#001c34] rounded-4xl py-30'>
         <div className='flex flex-col text-center gap-3'>
        <p className='text-white font-medium text-5xl'>Team Member</p>
        <p className='text-white font-extralight '>Benefit from our expertise in designing and managing conversion-centered</p>
      </div>
      <div className='container mx-auto flex flex-col md:flex-row justify-center items-center gap-8 my-15'>
        {teams}
      </div>
      <div className="container flex flex-col md:flex-row md:px-0 px-10 sm:w-3/4 md:w-1/2 lg:w-3/3 py-30 px-auto mx-auto items-center justify-center">
        <div className="flex container flex-col gap-10">
          <div>
     <p className="font-semibold text-6xl text-white w-5/6">Engaging Creative Minds Via Technology</p>
          </div>
         <div>
            <p className="w-full text-white font-extralight">There are many available, but the majority have suffered alteration in some form, by rumour or randomised</p>
         </div>
         <div className="text-white font-extralight flex flex-col gap-4">
          <div className="flex gap-2 items-center">
              <TiTick className="bg-yellow-300 text-black rounded-full text-sm" /><p>Price of additional materials or parts (if needed)</p>
          </div>
          <div className="flex gap-2 items-center">
              <TiTick className="bg-yellow-300 text-black rounded-full text-sm" /><p>Price of additional materials or parts (if needed)</p>
          </div>
          <div className="flex gap-2 items-center">
              <TiTick className="bg-yellow-300 text-black rounded-full text-sm" /><p>Price of additional materials or parts (if needed)</p>
          </div>
         </div>
          
        </div>
        <div>
          <img src="/phone-background.png" alt="" />
        </div>
      </div>

      {/* div for user cards */}
      <div className="flex flex-col md:flex-row gap-6 w-full container items-center justify-center mx-auto">
        {userCard}
      </div>
       </div>
       <Sponsors />
    
      {/* Our Process */}
      <div>
        <div className="flex flex-col mx-auto items-center text-center gap-3 max-w-xl">
          <p className="font-bold text-5xl">Our Process</p>
          <p>In this section we show the customer the exact process we take in the business
            from initial contact to the job itself
          </p>
          <div className="overflow-visible max-w-2xl bg-red-500">
               <img className="w-40 md:w-80 lg:w-[800px] h-auto" src="/level.png" alt="level"/>
          </div>
        </div>

         {/* For the process component */}
          <div className="flex flex-col md:flex-row container mx-auto">
             {Processed}
         </div>
 </div>
         {/* For the footer */}
     <div>
        <Footer />
     </div>
       
      
      <div className="flex justify-center font-light gap-1">Copyright <p className='border-1 px-1 rounded-full'>c</p>2024 Company. All Rights Reserved</div>
     
     
       
      </div> 
  )
}

export default App
