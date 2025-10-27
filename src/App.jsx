import React from 'react';
import Navbar from './assets/Components/Navbar/Navbar';
import Hero from './assets/Components/Hero/Hero';
import Products from './assets/Components/Products/Products';
import AOS from "aos";
import "aos/dist/aos.css";
import TopProduct from './assets/Components/TopProduct/TopProduct';
import Banner from './assets/Components/Banner/Banner';
import Supscripe from './assets/Components/Supscripe/Supscripe';
import Testimonial from './assets/Components/Testimonial/Testimonial';
import Footer from './assets/Components/Footer/footer';


const App = () => {
  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: 'ease-in--sine',
      delay: 100,
    });
    AOS.refresh();
  }, []);


  return <div>
    <Navbar />
    <Hero />
    <Products />
    <Banner />
    <Supscripe />
    <Testimonial />
    <TopProduct />
    <Footer />
  </div>
}

export default App