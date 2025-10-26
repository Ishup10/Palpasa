import { Facebook, Twitter } from "lucide-react";
import logo from "../../assets/icons/logo.png";

const Footer = () => {
  return (
    <footer className="bg-white px-[3%] md:px-[7%] text-gray-700 mt-20 ">
      {/* Top Section */}
      <div className="w-full  mb-6  flex flex-col md:flex-row justify-between  ">
        <div className=" w-full  md:max-w-[55%]   py-8  grid grid-cols-3 gap-6">
          {/* Product */}
          <div>
            <h3 className="font-bold text-[#0A142F] mb-3 ">Product</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Menu</a>
              </li>
              <li>
                <a href="#">Rooms</a>
              </li>
              <li>
                <a href="#">Gallery</a>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-bold text-[#0A142F] mb-3">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#">Book Room</a>
              </li>
              <li>
                <a href="#">Book Table</a>
              </li>
            </ul>
          </div>

          {/* Cafe */}
          <div>
            <h3 className="font-bold text-[#0A142F] mb-3">Cafe</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#">About us</a>
              </li>
              <li>
                <a href="#">Partners</a>
              </li>
              <li>
                <a href="#">Contact us</a>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
        </div>
        <div className="bg-[#203C860D] p-5 w-full md:max-w-[40%]    rounded-lg    ">
          <h3 className="font-bold text-[#0A142F] mb-3">Contact Us</h3>
          <div className="flex w-full overflow-hidden rounded-md border border-gray-300">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-3 text-sm focus:outline-none bg-white h-[50px]"
            />
            <button
              type="button"
              className="flex items-center justify-center w-[71px] h-[50px] p-0"
            >
              {/* Custom SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="71"
                height="50"
                viewBox="0 0 71 50"
                fill="none"
              >
                <path
                  d="M65 0C68.3136 7.83399e-05 71 2.68634 71 6V44C71 47.3137 68.3136 49.9999 65 50H0.258789V0H65Z"
                  fill="#0081FE"
                />
                <path
                  d="M65 0C68.3136 7.83399e-05 71 2.68634 71 6V44C71 47.3137 68.3136 49.9999 65 50H0.258789V0H65Z"
                  stroke="#D6D6D6"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M38.7893 32L46.792 26.4285C47.5289 25.9152 47.5289 25.0832 46.792 24.5715L38.7893 19L36.1215 20.8581L40.9036 24.1867H25.7256V26.8129H40.9036L36.1215 30.1427L38.7893 32Z"
                  fill="white"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-200" />

      {/* Bottom Section */}
      <div className="max-w-6xl mx-auto px-6 py-6 flex  flex-row items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-4 sm:mb-0">
          <img src={logo} alt="Logo" className="w-auto h-10 object-cover" />
          
        </div>

        {/* Social icons */}
        <div className="flex space-x-4">
          <a href="#" className="text-gray-500 hover:text-blue-600">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-500 hover:text-blue-400">
            <Twitter className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
