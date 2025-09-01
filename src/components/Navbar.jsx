import { Link } from "react-router-dom"

export default function Navbar() {
  return (
     <nav className="fixed top-0 left-0 w-full bg-white shadow-md p-4 flex justify-between items-center z-50">
      {/* Logo with Image */}
      <Link to="/" className="flex items-center space-x-2">
        <img src="/images/logo1.jpg" alt="Logo" className="h-10 w-10 object-cover rounded-full" />
        <span className="text-2xl font-bold text-blue-600">Interior Insight</span>
      </Link>

      {/* Center Navigation Links */}
      <div className="hidden md:flex space-x-6">
        <a href="#hero" className="text-gray-900 hover:text-blue-600 transition">Home</a>
        <a href="#features" className="text-gray-900 hover:text-blue-600 transition">Features</a>
        <a href="#About" className="text-gray-900 hover:text-blue-600 transition">About</a>
        <a href="#Contact" className="text-gray-900 hover:text-blue-600 transition">Contact</a>
      </div>

      {/* Right Side - Auth Buttons */}
      <div className="space-x-4">
        <Link to="/login" className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-600 hover:text-white transition">
          Login
        </Link>
        <Link to="/signup" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Signup
        </Link>
      </div>
    </nav>
  )
}
// import { Link } from "react-router-dom"

// export default function Navbar() {
//   return (
//     <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 shadow-lg p-4 flex justify-between items-center z-50">
//       {/* Logo */}
//       <Link to="/" className="text-2xl font-extrabold text-white tracking-wide">
//         Interior Insight
//       </Link>

//       {/* Center Navigation Links */}
//       <div className="hidden md:flex space-x-8">
//         <a href="#hero" className="text-white font-medium hover:text-yellow-300 transition">Home</a>
//         <a href="#features" className="text-white font-medium hover:text-yellow-300 transition">Features</a>
//         <a href="#about" className="text-white font-medium hover:text-yellow-300 transition">About</a>
//         <a href="#contact" className="text-white font-medium hover:text-yellow-300 transition">Contact</a>
//       </div>

//       {/* Right Side - Auth Buttons */}
//       <div className="space-x-4">
//         <Link 
//           to="/login" 
//           className="px-5 py-2 border-2 border-white text-white rounded-full hover:bg-white hover:text-purple-600 transition font-semibold"
//         >
//           Login
//         </Link>
//         <Link 
//           to="/signup" 
//           className="px-5 py-2 bg-yellow-400 text-purple-800 rounded-full font-semibold shadow hover:bg-yellow-300 transition"
//         >
//           Signup
//         </Link>
//       </div>
//     </nav>
//   )
// }

