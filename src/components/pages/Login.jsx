// import React from "react";
// import { useNavigate } from "react-router-dom";
// import logo from "../../assets/logo.png";
// import wave from "../../assets/wave.png";

// const Login = () => {
//   const navigate = useNavigate();

//   return (
//     // 1. Full-screen layout with dark background
//     <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#211F3E] overflow-hidden">
//       {/* 2. Main Content Wrapper */}
//       <div className="z-10 w-full max-w-[380px] px-8 flex flex-col items-center -mt-16">
//         <div className="flex items-center gap-3 mb-10">
//           <img src={logo} alt="VoIPBird Logo" className="h-8 w-auto" />
//         </div>

//         <div className="text-center mb-10">
//           <h1 className="text-6xl font-extrabold text-[#008FD0] mb-2 tracking-tight">
//             Welcome
//           </h1>
//           <p className="text-sm font-medium text-white">
//             Sign in to Explore{" "}
//             <span className="font-bold">3CX Customized Dashboard</span>
//           </p>
//         </div>

//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             navigate("/dashboard");
//           }}
//           className="w-full space-y-3"
//         >
//           <input
//             type="text"
//             placeholder="Username"
//             className="w-full h-12 px-4 rounded-lg border border-gray-600 bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-[#008FD0] transition-all"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full h-12 px-4 rounded-lg border border-gray-600 bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-[#008FD0] transition-all"
//           />
//           <button
//             type="submit"
//             className="w-full h-12 bg-[#008FD0] hover:opacity-90 text-white font-bold rounded-lg shadow-lg active:scale-95 transition-all mt-4"
//           >
//             Login
//           </button>
//         </form>
//       </div>

//       {/* 3. Bottom Wave Container - Fixed height to prevent oversize */}
//       <div className="absolute bottom-0 left-0 w-full h-48 md:h-64 z-0 pointer-events-none">
//         <img
//           src={wave}
//           alt="Wave Decoration"
//           className="w-full h-full object-bottom object-contain"
//         />
//       </div>
//     </div>
//   );
// };

// export default Login;

import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import wave from "../../assets/wave.png";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#211F3E] overflow-hidden">
      {/* 1. Main Content Wrapper - Centered */}
      <div className="z-10 w-full max-w-[400px] px-6 flex flex-col items-center -mt-10">
        {/* Logo Section - Adjusted size to match Figma */}
        <div className="mb-8">
          <img
            src={logo}
            alt="VoIPBird Logo"
            className="h-12 w-auto object-contain"
          />
        </div>

        {/* Welcome Section */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-extrabold text-[#008FD0] mb-3 tracking-tight">
            Welcome
          </h1>
          <p className="text-sm font-medium text-white/90">
            Sign in to Explore{" "}
            <span className="font-bold text-white">
              3CX Customized Dashboard
            </span>
          </p>
        </div>

        {/* Login Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate("/dashboard");
          }}
          className="w-full space-y-4"
        >
          <input
            type="text"
            placeholder="Username"
            className="w-full h-12 px-4 rounded-lg border border-white/10 bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#008FD0] transition-all"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full h-12 px-4 rounded-lg border border-white/10 bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#008FD0] transition-all"
          />
          <button
            type="submit"
            className="w-full h-12 bg-[#008FD0] hover:bg-[#007bb6] text-white font-bold rounded-lg shadow-lg transition-all"
          >
            Login
          </button>
        </form>
      </div>

      {/* 2. Bottom Wave - Anchored precisely to bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[150px] md:h-[200px] z-0 pointer-events-none">
        <img
          src={wave}
          alt="Decoration"
          className="w-full h-full object-bottom object-contain"
        />
      </div>
    </div>
  );
};

export default Login;
