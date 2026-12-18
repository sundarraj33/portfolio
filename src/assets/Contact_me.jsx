
import { useState } from "react";

function Contact_me() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent("Portfolio Contact");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href =
      `mailto:sundarrajcs1@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-black py-12 sm:py-16 lg:py-20 px-4 sm:px-6"
    >

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10">

          <h2 className="text-2xl sm:text-3xl font-bold text-white whitespace-nowrap">
            05. Contact Me
          </h2>

          <div className="h-px bg-cyan-500/30 flex-1 max-w-xs" />

        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Left Content */}
          <div className="text-center lg:text-left">

            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Let's Build
              <br />
              Something <span className="text-cyan-400">Great.</span>
            </h3>

            <p className="text-gray-400 text-sm sm:text-base mt-5 sm:mt-6 leading-7 max-w-lg mx-auto lg:mx-0">
              I'm open to exciting opportunities, collaborations and
              challenging projects. If you are looking for a dedicated
              software engineer, let's connect!
            </p>

            <div className="mt-6 sm:mt-8">

              <a
                href="mailto:sundarrajcs1@gmail.com"
                className="inline-flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black px-6 sm:px-8 py-3 rounded-lg font-bold transition-all text-sm sm:text-base"
              >
                <i className="fa-regular fa-paper-plane"></i>
                Let's Talk
              </a>

            </div>

          </div>

          {/* Right Contact Form */}
          <div className="bg-[#151515] border border-white/10 rounded-2xl p-5 sm:p-7 lg:p-8 shadow-xl">

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Send Me a Message
            </h3>

            <p className="text-gray-400 text-sm mb-6">
              Fill in the form — I'll get back to you soon.
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 sm:gap-5"
            >

              {/* Name */}
              <label className="flex flex-col gap-2">

                <span className="text-sm font-medium text-gray-300">
                  Name
                </span>

                <input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full min-w-0 bg-black border border-gray-700 rounded-lg p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                />

              </label>

              {/* Email */}
              <label className="flex flex-col gap-2">

                <span className="text-sm font-medium text-gray-300">
                  Email
                </span>

                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full min-w-0 bg-black border border-gray-700 rounded-lg p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                />

              </label>

              {/* Message */}
              <label className="flex flex-col gap-2">

                <span className="text-sm font-medium text-gray-300">
                  Message
                </span>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={4}
                  required
                  className="w-full min-w-0 bg-black border border-gray-700 rounded-lg p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-y"
                />

              </label>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 rounded-lg transition-all duration-300 text-sm sm:text-base"
              >
                <i className="fa-regular fa-paper-plane mr-2"></i>
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact_me;
