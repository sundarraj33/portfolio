
import html_logo from "../Images/html_logo.jpg";
import css_logo from "../Images/CSS3_logo.jpg";
import javascript_logo from "../Images/Javascript_logo.jpg";
import bootstrap_logo from "../Images/bootstrap_logo.jpg";
import tailwind_logo from "../Images/tailwind.jpg";
import react_logo from "../Images/react_logo.jpg";

function Tech_new() {
  const logos = [
    { name: "HTML5", image: html_logo },
    { name: "CSS3", image: css_logo },
    { name: "Bootstrap", image: bootstrap_logo },
    { name: "Tailwind CSS", image: tailwind_logo },
    { name: "JavaScript", image: javascript_logo },
    { name: "React", image: react_logo },
  ];

  return (
    <section className="bg-black py-10 sm:py-14 overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <h2 className="text-center text-xl sm:text-2xl font-bold text-white mb-8">
          Technologies I Work With
        </h2>

        <div className="overflow-hidden w-full group">

          <div className="flex w-max animate-scroll group-hover:[animation-play-state:paused]">

            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center
                w-24 h-28 sm:w-28 sm:h-32
                mx-2 sm:mx-4
                rounded-xl
                bg-[#151515]
                border border-white/10
                hover:border-cyan-500
                hover:-translate-y-1
                transition-all duration-300
                shrink-0"
              >

                <img
                  src={logo.image}
                  alt={logo.name}
                  className="w-10 h-10 sm:w-14 sm:h-14 object-contain rounded-lg"
                />

                <p className="text-gray-300 text-[11px] sm:text-sm mt-3 font-medium whitespace-nowrap">
                  {logo.name}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* Tailwind Animation */}
      <style>
        {`
          @keyframes scroll {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          .animate-scroll {
            animation: scroll 20s linear infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .animate-scroll {
              animation: none;
            }
          }
        `}
      </style>

    </section>
  );
}

export default Tech_new;
