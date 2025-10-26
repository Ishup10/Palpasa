import React, { useState } from "react";
import Button from "../../components/ui/Button";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    source: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    console.log(formData);
    setFormData({ name: "", email: "", phone: "", source: "" });
  };

  return (
    <div className="font-primary ">
      {/* 🏷️ Heading */}
      <h2 className="font-primary  font-bold text-5xl md:text-6xl leading-none tracking-normal mb-8 text-[#2F2F2F]">
        Get in <span className="font-primary font-bold text-5xl md:text-6xl leading-none tracking-normal text-[#355E3B]">Touch</span>
      </h2>
      <p className="font-primary font-normal text-sm leading-none tracking-[0.01em] text-[#A6B49E] mb-8 ">
        We’re here to help you plan the perfect stay. Whether you have
        questions, special requests, or want to make a booking, just send us a
        message. Our friendly team will get back to you quickly to ensure
        everything is just right for your visit.
      </p>

      {/* 📬 Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          name="name"
          placeholder="Name *"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:border-primary"
        />
        <input
          type="email"
          name="email"
          placeholder="Email *"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:border-primary"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number *"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:border-primary"
        />

        <select
          name="source"
          value={formData.source}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:border-primary text-gray-600"
        >
          <option value="">How did you find us?</option>
          <option value="friends">Friends / Family</option>
          <option value="social">Social Media</option>
          <option value="google">Google Search</option>
          <option value="other">Other</option>
        </select>

        <Button variant="primary" size="md" className="w-full">
          Submit
        </Button>
      </form>

      {/* 📞 Contact Details */}
      <div className="mt-10 flex flex-col md:flex-row justify-between md:items-start gap-6 md:gap-10 text-darkbg">
        {/* Phone */}
        <div className="flex items-center gap-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
          >
            <path
              d="M15.4715 0V1.92844C17.3789 1.92844 19.1658 2.41055 20.8323 3.37476C22.4184 4.3189 23.6833 5.58443 24.6269 7.17137C25.5907 8.83867 26.0725 10.6265 26.0725 12.5348H28C28 10.2649 27.4278 8.15568 26.2834 6.20716C25.1791 4.3189 23.6833 2.82235 21.796 1.71751C19.8485 0.572505 17.7403 0 15.4715 0ZM5.50296 2.89266C4.96086 2.89266 4.48903 3.0634 4.08748 3.4049L0.98548 6.56874L1.07583 6.50847C0.573887 6.93032 0.242605 7.45261 0.0819839 8.07533C-0.0585599 8.69805 -0.0184045 9.30069 0.20245 9.88324C0.764625 11.4501 1.51754 13.0571 2.46119 14.7043C3.78632 16.9743 5.36241 19.0132 7.18948 20.8211C10.1208 23.774 13.7649 26.1042 18.1218 27.8117H18.1519C18.7341 28.0126 19.3164 28.0527 19.8987 27.9322C20.501 27.8117 21.033 27.5505 21.4948 27.1488L24.5366 24.1055C24.9382 23.7037 25.1389 23.2116 25.1389 22.629C25.1389 22.0264 24.9382 21.5242 24.5366 21.1224L20.5913 17.145C20.1898 16.7433 19.6878 16.5424 19.0855 16.5424C18.4832 16.5424 17.9812 16.7433 17.5797 17.145L15.6823 19.0734C14.1564 18.3503 12.8313 17.4564 11.707 16.3917C10.5826 15.307 9.68915 13.9912 9.02659 12.4444L10.954 10.516C11.3757 10.0741 11.5865 9.55179 11.5865 8.94915C11.5865 8.32643 11.3456 7.82423 10.8637 7.44256L10.954 7.53296L6.91843 3.4049C6.51688 3.0634 6.04506 2.89266 5.50296 2.89266ZM15.4715 3.85687V5.78531C16.6963 5.78531 17.8206 6.08663 18.8446 6.68927C19.8886 7.2919 20.7118 8.11551 21.3141 9.16008C21.9165 10.1846 22.2176 11.3095 22.2176 12.5348H24.1451C24.1451 10.968 23.7536 9.51161 22.9705 8.16572C22.1875 6.86001 21.1435 5.81544 19.8384 5.03202C18.4932 4.24859 17.0376 3.85687 15.4715 3.85687ZM5.50296 4.82109C5.56319 4.82109 5.63346 4.85122 5.71377 4.91149L9.65904 8.94915C9.67912 9.0295 9.65904 9.09981 9.5988 9.16008L6.73774 11.9925L6.94855 12.5951L7.34007 13.4388C7.66131 14.1218 8.03275 14.7847 8.45438 15.4275C9.03663 16.3314 9.67912 17.1048 10.3818 17.7476C11.3255 18.6717 12.4599 19.5154 13.785 20.2787C14.4476 20.6604 15.0097 20.9416 15.4715 21.1224L16.0739 21.3936L18.9952 18.4708C19.0353 18.4306 19.0654 18.4105 19.0855 18.4105C19.1056 18.4105 19.1357 18.4306 19.1759 18.4708L23.2416 22.5386C23.2817 22.5788 23.3018 22.6089 23.3018 22.629C23.3018 22.629 23.2817 22.6491 23.2416 22.6893L20.2299 25.6723C19.7882 26.054 19.3064 26.1544 18.7843 25.9736C14.6885 24.3867 11.2753 22.2172 8.54473 19.4652C6.8582 17.7778 5.38249 15.8594 4.1176 13.71C3.2141 12.1632 2.51138 10.6667 2.00944 9.22034V9.19021C1.92913 9.00942 1.91909 8.79849 1.97932 8.55744C2.03956 8.2963 2.14999 8.09542 2.31061 7.9548L5.29214 4.91149C5.35238 4.85122 5.42265 4.82109 5.50296 4.82109ZM15.4715 7.71375V9.64218C16.2746 9.64218 16.9573 9.92342 17.5194 10.4859C18.0816 11.0483 18.3627 11.7313 18.3627 12.5348H20.2902C20.2902 11.6711 20.0693 10.8675 19.6276 10.1243C19.206 9.38104 18.6237 8.79849 17.8808 8.37665C17.138 7.93471 16.3349 7.71375 15.4715 7.71375Z"
              fill="#D4A74E"
            />
          </svg>
          <div>
            <h3 className="font-primary uppercase font-semibold text-[13px] leading-[20px] tracking-[0.02em] text-[#222]">
              Phone
            </h3>
            <p className="font-montserrat text-[13px] leading-[20px] tracking-[0.02em] text-[#355E3B]">03 5432 1234</p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="36"
            viewBox="0 0 25 36"
            fill="none"
          >
            <path
              d="M12.5 1C15.5474 1 18.4716 2.22005 20.6289 4.39453C22.7864 6.56926 23.9999 9.52068 24 12.5996C24 14.7614 23.2793 17.2574 22.1328 19.8369C20.9922 22.4033 19.4626 24.9809 17.9189 27.2871C16.3771 29.5907 14.8329 31.6063 13.6738 33.0459C13.2133 33.6179 12.8132 34.0973 12.5 34.4678C12.1868 34.0973 11.7867 33.6179 11.3262 33.0459C10.1671 31.6063 8.62293 29.5907 7.08105 27.2871C5.53739 24.9809 4.00783 22.4033 2.86719 19.8369C1.72074 17.2574 1 14.7614 1 12.5996C1.0001 9.52068 2.21362 6.56926 4.37109 4.39453C6.52838 2.22005 9.45264 1 12.5 1ZM12.5 7.09961C11.0483 7.09961 9.6579 7.68164 8.63379 8.71387C7.61002 9.74583 7.03624 11.1436 7.03613 12.5996C7.03613 14.0557 7.60993 15.4543 8.63379 16.4863C9.65789 17.5185 11.0483 18.0996 12.5 18.0996C13.9517 18.0996 15.3421 17.5185 16.3662 16.4863C17.39 15.4543 17.9638 14.0557 17.9639 12.5996C17.9639 11.1436 17.39 9.74583 16.3662 8.71387C15.3421 7.68164 13.9517 7.09961 12.5 7.09961Z"
              stroke="#D4A74E"
              strokeWidth="2"
            />
          </svg>
          <div>
            <h3 className="font-primary uppercase font-semibold text-[13px] leading-[20px] tracking-[0.02em]">
              Location
            </h3>
            <p className="font-primary font-montserrat text-[13px] font-[600] leading-[20px] tracking-[0.02em] text-[#4C3C2E]">Itahari</p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-center gap-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="36"
            viewBox="0 0 25 36"
            fill="none"
          >
            <path
              d="M6.20455 0V1.97124L0 6.01065V22.75H24.8182V6.01065L18.6136 1.97124V0H6.20455ZM8.27273 2.06818H16.5455V10.0178L12.4091 12.6999L8.27273 10.0178V2.06818Z"
              fill="#D4A74E"
            />
          </svg>
          <div>
            <h3 className="font-primary uppercase font-semibold text-[13px] leading-[20px] tracking-[0.02em]">
              Email
            </h3>
            <p className="font-montserrat text-[13px] leading-[20px] tracking-[0.02em] text-[#355E3B]">
              info@palpasa.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
