// import { Link } from "react-router-dom"

// export default function Login() {
//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100 px-6">
//       <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
//         <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Login</h2>

//         <form className="space-y-4">
//           <input 
//             type="email" 
//             placeholder="Email" 
//             className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           <input 
//             type="password" 
//             placeholder="Password" 
//             className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />

//           <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
//             Login
//           </button>
//         </form>

//         <p className="text-center text-gray-600 mt-4">
//           Don’t have an account?{" "}
//           <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
//             Signup
//           </Link>
//         </p>
//       </div>
//     </div>
//   )
// }
import { Link, useNavigate } from "react-router-dom"

export default function Login() {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    // Later: verify login credentials
    navigate("/dashboard")
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Login</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="password" placeholder="Password" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />

          <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 mt-4">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
            Signup
          </Link>
        </p>
      </div>
    </div>
  )
}

