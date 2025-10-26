import React from "react";
import Button from "../../components/ui/Button";
import aboutImg from "../../assets/home/hero/about.webp";
import roomImg from "../../assets/home/hero/room.webp";
import fruit from "../../assets/home/hero/fruit.jpg";
import fruit1 from "../../assets/home/hero/fruit1.jpg";
import fruit2 from "../../assets/home/hero/fruit2.jpg";

const AboutPreview = () => {
  const foods = [
    {
      name: "Chicken Plates",
      desc: "Blended to perfection with superfoods and plant-based goodness.",
      img: fruit,
    },
    {
      name: "Smoothie Bliss",
      desc: "Creamy Alfredo sauce tossed with fettuccine and fresh herbs.",
      img: fruit1,
    },
    {
      name: "Organic Wraps & Salads",
      desc: "Rich molten chocolate cake served warm with vanilla ice cream.",
      img: fruit2,
    },
  ];
  const features = [
    {
      title: "Hotel",
      desc: "Enjoy comfortable stay at Hotel Palpasa.",
      svg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 56 38"
          className="w-12 h-12"
          fill="none"
        >
          <path
            d="M2 1.9032V35.8162"
            stroke="#D4A74E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M54 18.4829V35.8162"
            stroke="#D4A74E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M54 26.7727L3.89147 26.7727"
            stroke="#D4A74E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M28.377 8.93213C28.377 8.37984 28.8247 7.93213 29.377 7.93213H49.0001C51.7615 7.93213 54.0001 10.1707 54.0001 12.9321V26.0191H28.377V8.93213Z"
            stroke="#D4A74E"
            strokeWidth="3"
          />
          <path
            d="M15.5654 7.92493C19.3153 7.92503 22.3555 10.9651 22.3555 14.715C22.3554 18.4647 19.3152 21.5049 15.5654 21.505C11.8156 21.505 8.77549 18.4648 8.77539 14.715C8.77539 10.965 11.8155 7.92493 15.5654 7.92493Z"
            stroke="#D4A74E"
            strokeWidth="3"
          />
        </svg>
      ),
    },
    {
      title: "Cafe",
      desc: "For great coffee, fresh pastries, and relaxed conversations.",
      svg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="45"
          height="32"
          viewBox="0 0 45 32"
          fill="none"
        >
          <path
            d="M29.9665 1.83337C30.5411 1.83337 31.0922 2.06165 31.4985 2.46798C31.9049 2.87431 32.1331 3.4254 32.1331 4.00004V21.3334C32.1331 23.6319 31.22 25.8363 29.5947 27.4616C27.9694 29.0869 25.765 30 23.4665 30H10.4665C8.16793 30 5.96353 29.0869 4.33821 27.4616C2.7129 25.8363 1.7998 23.6319 1.7998 21.3334V4.00004C1.7998 3.4254 2.02808 2.87431 2.43441 2.46798C2.84074 2.06165 3.39184 1.83337 3.96647 1.83337H34.2998C36.5983 1.83337 38.8027 2.74647 40.4281 4.37178C42.0534 5.9971 42.9665 8.2015 42.9665 10.5C42.9665 12.7986 42.0534 15.003 40.4281 16.6283C38.8027 18.2536 36.5983 19.1667 34.2998 19.1667H32.1331"
            stroke="#D4A74E"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      ),
    },
    {
      title: "Fast & Friendly Service",
      desc: "Get your meals served hot and fresh by our welcoming staff.",
      svg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="55"
          height="54"
          viewBox="0 0 55 54"
          fill="none"
        >
          <path
            d="M52.9429 28.8555H51.0842C50.3677 18.2341 42.3805 9.54303 31.9966 7.58645C33.6725 4.41888 31.2017 0.452574 27.5611 0.500433C23.921 0.452367 21.4491 4.41951 23.1256 7.58645C12.7417 9.54303 4.75447 18.2341 4.03799 28.8555H2.17944C0.0865511 28.9317 0.0863404 31.8937 2.17944 31.9699H10.0992C8.49169 33.6508 7.54414 35.7911 7.39038 38.0854L1.06233 44.323C0.445371 44.9311 0.445371 45.9171 1.06233 46.5252L7.83082 53.197C8.1393 53.5011 8.54361 53.6532 8.94782 53.6532C9.35204 53.6532 9.75646 53.5011 10.0648 53.197L16.4414 46.9115L31.1197 45.304C31.4169 45.2715 31.6986 45.1563 31.9321 44.9723L43.5684 35.7964C44.7373 34.8753 45.266 33.3884 44.9713 31.97H52.9428C53.8152 31.97 54.5225 31.2728 54.5225 30.4128C54.5225 29.5528 53.8153 28.8555 52.9429 28.8555ZM27.5612 3.61485C28.5561 3.61485 29.3656 4.41286 29.3656 5.39359C29.2749 7.74996 25.847 7.74933 25.7566 5.39359C25.7567 4.41276 26.5662 3.61485 27.5612 3.61485ZM41.5951 33.364L30.316 42.2583L15.5419 43.8764C15.1854 43.9155 14.8529 44.0731 14.5993 44.323L8.94793 49.8937L4.41366 45.4241L10.065 39.8534C10.3613 39.5615 10.5278 39.1636 10.5278 38.7506C10.5278 35.0071 13.6016 31.9699 17.4069 31.9699H22.4849C24.879 32.0583 24.8731 35.4415 22.4849 35.5273H17.4087C15.3193 35.6016 15.3124 38.5646 17.4087 38.6417H29.2535C29.6122 38.6417 29.9602 38.5214 30.2404 38.3005L36.0587 33.7125C37.4837 32.5889 39.2735 31.97 41.0991 31.97C41.8306 31.9605 42.1833 32.9138 41.5951 33.364ZM27.1107 31.9699H33.2103L28.6991 35.5273H27.1122C27.5598 34.4163 27.5592 33.0805 27.1107 31.9699ZM7.20386 28.8555C9.80122 4.26057 45.33 4.27853 47.9184 28.8555H7.20386Z"
            fill="#D4A74E"
          />
        </svg>
      ),
    },
  ];
  return (
    <div className="py-12 px-[3%] md:px-[7%] w-full">
      <div className="flex  flex-col md:flex-row  gap-6 w-full flex-wrap xl:flex-nowrap">
        {features.map((item, index) => (
          <React.Fragment key={index}>
            {/* === Feature Item === */}
            <div className="flex  items-center xl:w-full gap-4">
              {/* Circle Icon */}
              <div className="w-20 h-20 rounded-full bg-[#F5E9D4] flex items-center justify-center flex-shrink-0">
                {item.svg}
              </div>

              {/* Text */}
              <div>
                <h2 className="md:text-sm xl:text-xl font-bold text-[#2f2f2f] mb-1">
                  {item.title}
                </h2>
                <p className="text-sm text-[#4A4A4F] font-semibold leading-snug w-full max-w-[200px]">
                  {item.desc}
                </p>
              </div>
            </div>

            {/* === Vertical Divider BETWEEN Items === */}
            {index < features.length - 1 && (
              <div className="hidden lg:flex justify-center items-center ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="2"
                  height="70"
                  viewBox="0 0 2 77"
                  fill="none"
                >
                  <line
                    x1="0.65"
                    y1="0.83"
                    x2="0.65"
                    y2="76.88"
                    stroke="#C2C2C0"
                  />
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2  items-center mt-20">
        {/* === Left Column === */}
        <div className="flex flex-col items-start gap-10 md:gap-20 ">
          {/* Image */}
          <img
            src={aboutImg}
            alt="About"
            className="w-full h-[250px]  md:h-[400px]  object-cover mb-6"
          />

          {/* Title */}
          <div className="w-full md:max-w-[300px] lg:max-w-[400px] xl:max-w-[420px] font-[Sofia_pro] space-y-6  ">
            <h2 className="  text-2xl md:text-3xl lg:text-4xl font-secondary font-normal text-[#355E3B] ">
              Our Cafe
            </h2>

            {/* Description */}
            <p className="text-base md:text-lg lg:text-[18px] font-normal text-[#2F2F2F] mb-10    ">
              Immerse yourself in the warm embrace of our indoor oasis, savor
              al-fresco moments on our charming outdoor terrace, or unwind at
              the stylish bar where crafted libations await. Discover a trifecta
              of atmospheres that elevate your dining journey
            </p>

            {/* Button */}
            <Button variant="outline" size="md" className="mb-20 md:mb-0">
              Discover our location
            </Button>
          </div>
        </div>

        {/* === Right Column === */}
        <div className="w-full h-full ">
          <img
            src={roomImg}
            alt="Room"
            className="w-full h-full object-cover "
          />
        </div>
      </div>
      <div className="flex flex-col md:flex-row  justify-between gap-6  mt-20 ">
        <div className="w-full  md:max-w-[460px] font-[Yeseva_One] font-normal text-[34px] md:text-[44px] lg:text-[54px] leading-[100%] tracking-[0em] text-[#2f2f2f]  ">
          <h2>
            Fresh Flavors at{" "}
            <span className="text-[#355E3B]">Palpasa Cafe</span>{" "}
          </h2>
        </div>

        <div className=" flex flex-col gap-6 tedt  ">
          <p className="  w-full md:max-w-[460px] font-[Sofia_pro] text-[#2f2f2f]  font-normal  font-secondary text-[18px]">
            Our ingredients are sourced from local farms that prioritize
            sustainable practices, ensuring every meal is not only delicious but
            also environmentally friendly. From the moment we select our produce
            to the time we serve your meal, quality is our top priority.
          </p>
          <div className="w-auto">
            <Button variant="primary" className="rounded-md">
              Explore Now
            </Button>
          </div>
        </div>
      </div>
      <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 py-10 ">
        {foods.map((food, index) => (
          <div
            key={index}
            className="relative w-full h-[380px] rounded-2xl overflow-hidden shadow-lg group"
          >
            {/* Background Image */}
            <img
              src={food.img}
              alt={food.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 "
            />

            {/* Overlay */}
            <div
              className="absolute inset-0  transition-all duration-500 t"
              style={{
                background:
                  "linear-gradient(180deg, rgba(18,18,18,0.0001) 0%, #121212 100%)",
                
              }}
            ></div>

            {/* Text Content */}
            <div className="absolute bottom-0 p-6 text-white z-10">
              <h3 className="font-[Sofia_Pro] font-normal text-[#ffffff] md:text-xl xl:text-2xl leading-[100%] mb-2">
                {food.name}
              </h3>
              <p className="font-[Sofia_Pro] font-light text-md leading-[20px] tracking-[0.02em]">
                {food.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutPreview;
