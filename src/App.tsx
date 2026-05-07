import { BiGridAlt, BiShoppingBag, BiUser, BiMenuAltLeft } from "react-icons/bi"
import { FiArrowRight } from "react-icons/fi"
import HeroImage from "../public/SportBike-removebg-preview.png"

const App = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-linear-to-br from-slate-900 via-cyan-900 to-teal-900">
      
      {/* Background Image Container with Animation */}
      <div 
        className="absolute inset-0 bg-center bg-no-repeat animate-float opacity-90"
        style={{
          backgroundImage: `url(${HeroImage})`,
          backgroundPosition: 'center 60%',
          backgroundSize: '75% auto',
        }}
      >
        {/* linear overlays for better visual depth */}
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-cyan-900/20 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-slate-900/40 via-transparent to-transparent" />
        
        {/* Subtle white glow from bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-linear-to-t from-white/10 to-transparent pointer-events-none" />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col h-full px-6 lg:px-20 py-6 animate-fadeIn">
        
        {/* Navigation */}
        <nav className="w-full flex justify-between items-center backdrop-blur-sm bg-white/5 rounded-full px-6 py-3 border border-white/10 animate-slideDown">
          <div className="flex items-center gap-2 text-white/80 hover:text-white transition-all duration-300 cursor-pointer group">
            <BiGridAlt size={18} className="group-hover:rotate-90 transition-transform duration-300" />
            <p className="text-sm font-light tracking-wide">Products</p>
          </div>

          <p className="text-white font-bold text-2xl tracking-wider bg-linear-to-r from-white to-cyan-300 bg-clip-text text-transparent">
            SP45
          </p>

          <div className="flex items-center gap-6 text-white/80">
            <BiUser size={20} className="hover:text-white transition-all duration-300 cursor-pointer hover:scale-110 hover:rotate-12" />
            <BiShoppingBag size={20} className="hover:text-white transition-all duration-300 cursor-pointer hover:scale-110" />
            <BiMenuAltLeft size={24} className="hover:text-white transition-all duration-300 cursor-pointer hover:scale-110" />
          </div>
        </nav>

        {/* Main Content Grid */}
        <div className="flex-1 flex flex-col lg:flex-row items-center justify-between mt-8 lg:mt-12">
          
          {/* Left Side - Specs & Info */}
          <div className="flex-1 space-y-12">
            {/* Specs Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
              {[
                { label: "Top Speed", value: "200 mph", delay: "0.1s" },
                { label: "0-60 mph", value: "2.5 sec", delay: "0.2s" },
                { label: "Power", value: "750 bhp", delay: "0.3s" },
                { label: "Engine", value: "Electric", delay: "0.4s" }
              ].map((spec, index) => (
                <div 
                  key={index}
                  className="backdrop-blur-sm bg-white/5 rounded-2xl p-4 border border-white/10 animate-slideUp hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: spec.delay }}
                >
                  <p className="font-semibold text-xs tracking-wider text-cyan-300 uppercase mb-2">
                    {spec.label}
                  </p>
                  <p className="font-bold text-xl text-white">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="animate-fadeUp opacity-0" style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}>
              <button className="group flex items-center gap-3 px-8 py-4 bg-linear-to-r from-cyan-500 to-teal-500 rounded-full text-white font-semibold hover:from-cyan-600 hover:to-teal-600 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <span>Explore the ride</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>

          {/* Right Side - Empty for balance on desktop */}
          <div className="hidden lg:block flex-1"></div>
        </div>

        {/* Bottom Text Section */}
        <div className="mt-auto pb-10 lg:pb-12 animate-fadeUp opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
          <div className="relative">
            <div className="absolute -left-4 top-0 w-1 h-16 bg-linear-to-b from-cyan-400 to-teal-400 rounded-full"></div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-4 tracking-tight">
              <span className="bg-linear-to-r from-white via-cyan-100 to-teal-200 bg-clip-text text-transparent">
                Silence is speed.
              </span>
            </h1>
            <p className="text-sm md:text-base font-light text-white/80 max-w-2xl leading-relaxed">
              The AETHER VX-9 is a hyper-minimal electric superbike engineered around 
              anti-drag geometry and near-silent propulsion. Experience the future of 
              performance without compromise.
            </p>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) scale(1);
          }
          50% { 
            transform: translateY(-15px) scale(1.02);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
        
        .animate-slideDown {
          animation: slideDown 0.6s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.5s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fadeUp {
          animation: fadeUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        /* Smooth scrolling */
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}</style>
    </div>
  )
}

export default App