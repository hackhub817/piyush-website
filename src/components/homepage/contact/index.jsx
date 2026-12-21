import React, { useState } from 'react';
import { personalData } from "@/utils/data/personal-data";
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail, MdSend } from "react-icons/md";
import { SiLeetcode, SiGeeksforgeeks, SiHackerrank } from "react-icons/si";
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';

function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill all fields!");
      return;
    }

    setIsSending(true);

    try {
      // Look for VITE_ or NEXT_PUBLIC_ keys depending on how the user configured their .env
      const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID || import.meta.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || import.meta.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || import.meta.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceID || !templateID || !publicKey) {
        toast.error("EmailJS credentials are not configured in .env");
        setIsSending(false);
        return;
      }

      await emailjs.send(
        serviceID,
        templateID,
        {
          from_name: formData.name,
          to_name: personalData.name,
          from_email: formData.email,
          to_email: personalData.email,
          message: formData.message,
        },
        publicKey
      );

      toast.success("Message sent successfully!");
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div id="contact" className="my-12 lg:my-24 relative text-white max-w-7xl mx-auto px-4 sm:px-6">

      {/* Decorative vertical literal */}
      <div className="hidden lg:flex flex-col items-center absolute top-24 -right-16 opacity-50">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md font-bold tracking-widest">
          CONTACT
        </span>
        <span className="h-48 w-[2px] bg-gradient-to-b from-[#1a1443] to-transparent mt-12"></span>
      </div>

      {/* Main Grid */}
      <div className="flex justify-center my-8 lg:py-8">
        <div className="flex items-center">
          <span className="w-12 md:w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl md:text-2xl rounded-md font-bold uppercase tracking-wide shadow-lg">
            Get In Touch
          </span>
          <span className="w-12 md:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start mt-12 relative">

        {/* Glow behind form */}
        <div className="absolute -inset-[10px] bg-gradient-to-r from-violet-600 to-pink-600 rounded-[2.5rem] opacity-20 blur-2xl pointer-events-none lg:col-span-7"></div>

        {/* Left: Contact Form */}
        <div className="lg:col-span-7 bg-[#0d1224]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          <p className="text-gray-300 mb-8 text-sm sm:text-base leading-relaxed">
            Open to backend engineering roles, distributed systems architecture discussions, and impactful product collaborations. Feel free to reach out directly below.
          </p>

          <form onSubmit={handleSendEmail} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-pink-400 font-bold">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-medium"
                placeholder="John Doe"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-pink-400 font-bold">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-medium"
                placeholder="john@example.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-pink-400 font-bold">Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-medium resize-none"
                placeholder="Hello Piyush! I'd like to discuss..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="mt-4 w-full sm:w-auto self-start bg-gradient-to-r from-violet-600 to-pink-500 hover:from-violet-500 hover:to-pink-400 text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <span>{isSending ? "Sending..." : "Send Message"}</span>
              {!isSending && <MdSend size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
            </button>
          </form>
        </div>

        {/* Right: Explicit Contact Details */}
        <div className="lg:col-span-5 flex flex-col justify-center h-full p-6 sm:p-10 lg:pl-12">

          <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent mb-8">Contact Details</h3>

          <div className="flex flex-col gap-8">
            <a
              href={`mailto:${personalData.email}`}
              className="text-sm md:text-base flex items-center gap-4 group no-underline"
            >
              <div className="w-12 h-12 bg-[#8b98a5]/20 group-hover:bg-violet-600/30 border border-white/10 rounded-full flex items-center justify-center transition-all duration-300">
                <MdAlternateEmail className="text-gray-300 group-hover:text-violet-400 transition-colors" size={20} />
              </div>
              <span className="text-gray-300 font-medium group-hover:text-white transition-colors">{personalData.email}</span>
            </a>

            <a
              href={`tel:${personalData.phone.replace(/\s+/g, "")}`}
              className="text-sm md:text-base flex items-center gap-4 group no-underline"
            >
              <div className="w-12 h-12 bg-[#8b98a5]/20 group-hover:bg-pink-500/30 border border-white/10 rounded-full flex items-center justify-center transition-all duration-300">
                <IoMdCall className="text-gray-300 group-hover:text-pink-400 transition-colors" size={20} />
              </div>
              <span className="text-gray-300 font-medium group-hover:text-white transition-colors">{personalData.phone}</span>
            </a>

            <div className="text-sm md:text-base flex items-center gap-4 group">
              <div className="w-12 h-12 bg-[#8b98a5]/20 group-hover:bg-green-500/30 border border-white/10 rounded-full flex items-center justify-center transition-all duration-300">
                <CiLocationOn className="text-gray-300 group-hover:text-green-400 transition-colors" size={24} />
              </div>
              <span className="text-gray-300 font-medium group-hover:text-white transition-colors">{personalData.address}</span>
            </div>
          </div>

          <h3 className="text-lg font-bold text-gray-400 mt-12 mb-6 uppercase tracking-wider">Connect</h3>

          <div className="flex items-center gap-4 flex-wrap">
            {[
              { label: "GitHub", icon: <IoLogoGithub size={24} />, link: personalData.github, color: "hover:bg-gray-700" },
              { label: "LinkedIn", icon: <BiLogoLinkedin size={24} />, link: personalData.linkedIn, color: "hover:bg-blue-600" },
              { label: "LeetCode", icon: <SiLeetcode size={20} />, link: personalData.leetcode, color: "hover:bg-orange-500" },
              { label: "GeeksforGeeks", icon: <SiGeeksforgeeks size={20} />, link: "https://auth.geeksforgeeks.org/user/piyushguptaji123/practice", color: "hover:bg-green-600" },
              { label: "HackerRank", icon: <SiHackerrank size={20} />, link: "https://www.hackerrank.com/profile/sec_L_piyush", color: "hover:bg-green-500" }
            ].map((social, idx) => (
              <a
                key={idx}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                href={social.link}
                className={`w-12 h-12 bg-[#8b98a5]/20 border border-white/10 rounded-full flex items-center justify-center text-gray-300 ${social.color} hover:text-white transition-all duration-300 shadow-md transform hover:-translate-y-1 hover:shadow-xl`}
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

export default ContactSection;
