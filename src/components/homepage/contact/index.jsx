import React, { useState } from "react";
import { personalData } from "@/utils/data/personal-data";
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail, MdSend } from "react-icons/md";
import { SiLeetcode, SiGeeksforgeeks, SiHackerrank } from "react-icons/si";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";

function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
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
      const serviceID =
        import.meta.env.VITE_EMAILJS_SERVICE_ID ||
        import.meta.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateID =
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
        import.meta.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey =
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY ||
        import.meta.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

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
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-12 lg:py-16 px-4 sm:px-6 relative z-10 max-w-7xl mx-auto"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-700 font-semibold">
            06 / Contact
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 mt-1.5">
            Let&apos;s build something reliable together
          </h2>
        </div>

        <span className="self-start sm:self-auto text-xs font-mono text-zinc-600 bg-white border border-zinc-200 px-3 py-1.5 rounded-full shadow-sm">
          Open to Backend &amp; AI Engineering Roles
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Contact Form */}
        <div className="lg:col-span-7 min-w-0 rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-md flex flex-col">
          <div className="h-[2px] w-full bg-gradient-to-r from-emerald-600 via-emerald-400/50 to-transparent" />

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
            <div>
              <p className="text-zinc-600 mb-6 text-xs sm:text-sm leading-relaxed">
                Open to backend engineering roles, distributed systems architecture discussions, and impactful product collaborations. Send a message directly below.
              </p>

              <form onSubmit={handleSendEmail} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="text-[11px] font-mono uppercase tracking-wider text-zinc-700 font-semibold"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600/30 transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="text-[11px] font-mono uppercase tracking-wider text-zinc-700 font-semibold"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600/30 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-[11px] font-mono uppercase tracking-wider text-zinc-700 font-semibold"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600/30 transition-all resize-none"
                    placeholder="Hello Piyush, I'd like to discuss..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="mt-1 w-full sm:w-auto self-start bg-emerald-700 hover:bg-emerald-800 text-white px-7 py-3 rounded-xl font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-md flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  <span>{isSending ? "Sending..." : "Send Message"}</span>
                  {!isSending && (
                    <MdSend
                      size={17}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right: Contact Details & Socials */}
        <div className="lg:col-span-5 min-w-0 rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-md flex flex-col">
          <div className="h-[2px] w-full bg-gradient-to-r from-emerald-600 via-emerald-400/50 to-transparent" />

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-8">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 font-semibold">
                Direct Channels
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-950 mt-1 mb-6">
                Contact Details
              </h3>

              <div className="flex flex-col gap-4">
                <a
                  href={`mailto:${personalData.email}`}
                  className="flex items-center gap-3.5 p-3 rounded-xl bg-zinc-50 border border-zinc-200 hover:border-emerald-300 transition-colors group no-underline"
                >
                  <div className="w-10 h-10 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-center shrink-0">
                    <MdAlternateEmail className="text-emerald-700" size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-600">
                      Email
                    </span>
                    <span className="block text-sm text-zinc-950 font-medium group-hover:text-emerald-700 truncate">
                      {personalData.email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${personalData.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3.5 p-3 rounded-xl bg-zinc-50 border border-zinc-200 hover:border-emerald-300 transition-colors group no-underline"
                >
                  <div className="w-10 h-10 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-center shrink-0">
                    <IoMdCall className="text-emerald-700" size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-600">
                      Phone
                    </span>
                    <span className="block text-sm text-zinc-950 font-medium group-hover:text-emerald-700 break-words">
                      {personalData.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-zinc-50 border border-zinc-200">
                  <div className="w-10 h-10 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-center shrink-0">
                    <CiLocationOn className="text-emerald-700" size={20} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-600">
                      Location
                    </span>
                    <span className="block text-sm text-zinc-950 font-medium break-words">
                      {personalData.address}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-200">
              <h4 className="text-[11px] font-mono font-semibold text-zinc-600 mb-3 uppercase tracking-wider">
                Connect
              </h4>

              <div className="flex items-center gap-2.5 flex-wrap">
                {[
                  { label: "GitHub", icon: <IoLogoGithub size={20} />, link: personalData.github },
                  { label: "LinkedIn", icon: <BiLogoLinkedin size={20} />, link: personalData.linkedIn },
                  { label: "LeetCode", icon: <SiLeetcode size={18} />, link: personalData.leetcode },
                  { label: "GeeksforGeeks", icon: <SiGeeksforgeeks size={18} />, link: "https://auth.geeksforgeeks.org/user/piyushguptaji123/practice" },
                  { label: "HackerRank", icon: <SiHackerrank size={18} />, link: "https://www.hackerrank.com/profile/sec_L_piyush" },
                ].map((social) => (
                  <a
                    key={social.label}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    href={social.link}
                    className="w-10 h-10 bg-zinc-50 border border-zinc-200 rounded-xl flex items-center justify-center text-zinc-700 hover:text-emerald-700 hover:border-emerald-300 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
