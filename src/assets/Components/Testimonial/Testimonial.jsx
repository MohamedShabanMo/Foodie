import React from 'react';
import Slider from 'react-slick';

const TestimonialData = [
    {
        id: 1,
        name: 'Zeyad',
        text: `Lorem ipsum dolor sit amet consectetur,
         adipisicing elit. Dicta, excepturi!`,
        img: "src/assets/images/389.jpg"
    },
    {
        id: 2,
        name: 'Goo',
        text: `Lorem ipsum dolor sit amet consectetur,
         adipisicing elit. Dicta, excepturi!`,
        img: "src/assets/images/602.jpg"
    },
    {
        id: 3,
        name: 'gimmy',
        text: `Lorem ipsum dolor sit amet consectetur,
         adipisicing elit. Dicta, excepturi!`,
        img: "src/assets/images/851.jpg"
    },
];

const Testimonial = () => {

    var settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    auteplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
        {
            breakpoint:10000, 
            settings: {
                slidesToShow:3,
                slidesToScroll:1,
                infinite: true,
            },
        },
        {
            breakpoint:10000, 
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                initialSlide: 2,
            },
        },
        {
            breakpoint:10000, 
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
            },
        },
    ],
  };



  return (
    <div className='py-10 mb-10'>
        <div className='container'>
            {/* header section  */}
            <div className='text-center mb-10 max-w-[600px] mx-auto'>
                <p data-aos="fade-up" className='text-sm text-primary '>What Our Customers are Saying</p>
                <h1 data-aos="fade-up" className='text-3xl font-bold'>Testimonials</h1>
                <p data-aos="fade-up" className='text-x5 text-gray-400'>Lorem ipsum, dolor sit amet consectetur 
                adipisicing elit. Dignissimos, cupiditate.</p>
            </div>
            {/* Testimonial Card  */}
            <div 
            daa-aos="zoom-in"
            >
                <Slider {...settings}>{
                  TestimonialData.map((data) => (
                   <div className='my-6'> 
                    <div 
                    key={data.id}
                    className='flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl
                    dark:bg-gray-800 bg-primary/10 relative'
                    >
                       <div className='mb-4 flex justify-center'>
                         <img src={data.img} alt="Photo" 
                         className='rounded-full w-20 h-20'
                         />
                       </div>
                       <div className='flex flex-col items-center gap-4'>
                        <p className='text-xs text-gray-500 dark:text-gray-400'>
                            {data.text}</p>
                        <h1 className='text-xl  font-bold text-black/80 dark:text-white/80'>{data.name} </h1>
                        </div> 
                        <p className='text-black/20 text-9xl font-serif absolute top-0 right-0'>
                        ,,
                        </p>
                    </div>
                   </div> 
                  ))  
                      
                 }</Slider>
            </div>
        </div>
    </div>
  )
}

export default Testimonial