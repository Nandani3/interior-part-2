import { Link } from "react-router-dom"

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-700 text-white flex flex-col p-6">
        <h2 className="text-2xl font-bold mb-8">Interior Insight</h2>

        <nav className="flex flex-col space-y-4">
          <Link to="/dashboard" className="hover:bg-blue-600 p-2 rounded">
            Dashboard
          </Link>
          <Link to="/projects" className="hover:bg-blue-600 p-2 rounded">
            My Projects
          </Link>
          <Link to="/settings" className="hover:bg-blue-600 p-2 rounded">
            Settings
          </Link>
        </nav>

        <div className="mt-auto">
          <Link
            to="/login"
            className="block w-full bg-blue-500 text-center py-2 rounded hover:bg-blue-600"
          >
            Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Welcome, User 👋</span>
            <img
              src="https://i.pravatar.cc/40"
              alt="User Avatar"
              className="h-10 w-10 rounded-full border"
            />
          </div>
        </header>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">My Designs</h3>
            <p className="text-gray-600">View and manage your saved designs.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">New Project</h3>
            <p className="text-gray-600">Start a new interior design project.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">AI Suggestions</h3>
            <p className="text-gray-600">Get AI-powered design recommendations.</p>
          </div>
        </div>
      </main>
    </div>
  )
}
