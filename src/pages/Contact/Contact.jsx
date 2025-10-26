import React from 'react';
import hero from "../../assets/home/hero/hero.webp";
import Hero from '../../components/ui/Hero';
import ContactForm from './ContactForm';

const Contact = () => {
  return (
    <>
      {/* ✅ Hero Section — Fix background image on mobile */}
      <Hero 
        bgImage={hero} 
        title="Contact Us" 
        subtitle="Got a Question?" 
        className="bg-cover bg-center bg-no-repeat overflow-hidden"
      />

      {/* ✅ Responsive Contact Section */}
      <div className="w-full  flex flex-col  md:flex-row  mt-0 md:mt-20 overflow-hidden">
        
        {/* 🧾 Left Section – Form */}
        <div className="flex-1 bg-white py-12 md:py-16 px-[3%] md:px-[7%] flex flex-col justify-center ">
          <ContactForm />
        </div>

        {/* 🗺️ Right Section – Map */}
        <div className="flex-1  relative overflow-hidden   flex justify-center items-center">
          {/* ✅ Background split (green part) */}
          <div className="absolute right-0 bg-[#355E3B]  lg:w-[55%] xl:w-[65%] h-full hidden md:block " />

          {/* ✅ Map container */}
          <div className="w-[90%]  md:absolute md:left-0 z-10 h-[300px] md:min-h-[600px] md:w-[400px]">
            <iframe
              title="Palpasa Cafe Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.382815231944!2d83.9738!3d28.2096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3995944e3f42e3fb%3A0x9e86e8a8d0edb44f!2sLakeside%2C%20Pokhara!5e0!3m2!1sen!2snp!4v1710140000000!5m2!1sen!2snp"
              className=" w-full h-full border-0 rounded-lg shadow-md"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
