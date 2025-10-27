import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaLocationArrow } from 'react-icons/fa6';
import { FaMobileAlt } from 'react-icons/fa';
import footerLogo from '../../images/food-logo.png';

const BannerImg ={
    // backgroundImg:` Url(${})`,
    backgroundPosition: "bottom",
    backgroundReapeat:"no-repeat",
    backgroundSize: "cover",
    height: "100%",
    width: "100",  
};

const FooterLink =[
    {
        title: "Home",
        link: "/#",
    },
    {
        title: "About",
        link: "/#about",
    },
    {
        title: "Contact",
        link: "/#contact",
    },
    {
        title: "Blog",
        link: "/#blog",
    },
]

const Footer = () => {
  return (
    <div
    className='bg-gray-100 dark:bg-gray-950 dark:text-white/90 '>
        <div className='container'>
          <div className='grid md:grid-cols-3 pb-20 py-5'>
                {/* Company Details    */}
                    <div>
                        <h1 
                        className='sm:text-3xl text-xl font-bold sm:text-left 
                        text-justify mb-3 flex items-center gap-3'>
                        <img src={footerLogo} alt=""
                        className='max-w-[50px]'
                        />    
                        Foodie</h1>
                        <p>
                            Lorem ipsum dolor sit amet consectetur
                            adipisicing elit. Dicta praesentium 
                            quibusdam eum quo perspiciatis porro.
                        </p>
                    </div>

               {/* Footer Link */}
                <div className='grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10'>
                    <div>
                        <div className='py-8 px-4'>
                            <h1 
                            className='sm:text-3xl text-xl font-semibold sm:text-left text-justify mb-3'
                            >Important Links</h1>
                            <ul>
                                {
                                    FooterLink.map((link) => (
                                        <li className=' cursor-pointer hover:text-primary  hover:translate-x-1
                                        duration-300 '
                                        key={link.title}
                                        >
                                            <span>{link.title}</span>
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    </div>
                    <div>
                        <div className='py-8 px-4'>
                            <h1 
                            className='sm:text-3xl text-xl font-semibold sm:text-left text-justify mb-3'
                            >Links</h1>
                            <ul>
                                {
                                    FooterLink.map((link) => (
                                        <li className=' cursor-pointer hover:text-primary  hover:translate-x-1
                                        duration-300 '
                                        key={link.title}
                                        >
                                            <span>{link.title}</span>
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    </div>
                    <div>
                        <div className='py-8 px-4'>
                            <h1 
                            className='sm:text-3xl text-xl font-semibold sm:text-left text-justify mb-3'
                            >Links</h1>
                            <ul>
                                {
                                    FooterLink.map((link) => (
                                        <li className=' cursor-pointer hover:text-primary  hover:translate-x-1
                                        duration-300 '
                                        key={link.title}
                                        >
                                            <span>{link.title}</span>
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    </div>
                </div>    
                    {/* Social Links  */}
                    <div>
                         <div className='mt-6'>
                            <div className='flex items-center gap-3'>
                            <FaLocationArrow />
                            <p>Text , Mohamed Shabaan</p>
                            </div>
                            <div className='flex items-center gap-3'>
                            <FaMobileAlt />
                            <p>2015524671</p>
                            </div>
                        </div>
                        <div className='flex items-center gap-3 mt-6'>
                            <a href="#">
                                <FaInstagram className='text-3xl hover:scale-110 hover:text-primary'/>
                            </a>
                            <a href="#">
                                <FaFacebook className='text-3xl hover:scale-110 hover:text-primary'/>
                            </a>
                            <a href="#">
                                <FaLinkedin className='text-3xl hover:scale-110 hover:text-primary'/>
                            </a>
                        </div>
                    </div>  
          </div>     
        </div>
        <div className='text-center py-5 bg-slate-200 dark:bg-slate-950 dark:text-white'>
            <p className='container'>
                <a href="http://" target="_blank">Copyright &copy; 2025 The coding Journey || Made with Me ❤️</a>
            </p>
        </div>  
    </div>
  )
}

export default Footer