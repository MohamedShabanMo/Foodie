import React from 'react';
import Logo from '../../images/food-logo.png';
// import { IoMdSearch } from "react-icons/io";
import { FaCartShopping } from 'react-icons/fa6';
import DarkMode from "../Navbar/DarkMode";


const Menu =[
    {
        id: 1,
        name: "Home",
        link:"/#"
    },
    {
        id: 1,
        name: "About",
        link:"/#"
    },
    {
        id: 1,
        name: "Services",
        link:"/#Services" 
    },
   
]

const Navbar = () => {
  return <div>
            <div className='shadow-md bg-white dark:bg-gray-900 dark:text-white 
                duration-200 relative z-40
                '>
            {/* Upper Navbar */}
            <div className='bg-primary/40 py-2'>
                <div className='container flex justify-between items-center'>
                    <div>
                        <a href="#"
                        className='font-bold text-2xl sm:text-3xl flex gap-2'
                        >
                            <img src={Logo} alt="Logo" 
                            className='w-10 uppercase'
                            />
                             Foodie</a>
                    </div>
                    
                    {/* item bar */}
                    <div className='flex justify-between items-center gap-4 '>
                                           <div className='flex justify-center '>
                        <ul  className='sm:flex hidden items-center
                                gap-4 
                                '>
                            {
                                        Menu.map((data)=> (
                                    <li >
                                            <a href={data.link}
                                            className='inline-block px-4 
                                            hover:text-secondary duration-200'
                                        >{data.name}</a>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                        
                        {/* Order button */}
                        <button 
                        onClick={()=> alert("Ordering Not Available Yet")}
                        className='bg-gradient-to-r from-primary to-secondary
                        transition-all duration-300 text-white py-1 px-4 rounded-full 
                        flex items-center gap-3 group'
                        >
                        <span className='group-hover:block hidden
                        transition-all duration-300
                        '
                        >Order</span> 
                        <FaCartShopping 
                        className='teext-xl text-white drop-shadow-sm cursor-pointer '
                        />   
                        </button>
                        {/* DarkMood Switch   */}
                        <div>
                            <DarkMode />
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    </div>
};

export default Navbar