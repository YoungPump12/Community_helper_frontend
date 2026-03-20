import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white dark:bg-slate-900 shadow-md p-4">

      <div className="max-w-6xl mx-auto flex justify-between items-center">

        <h1 className="text-xl font-bold text-blue-600">
          Favorflax
        </h1>

        <div className="flex gap-4 items-center">

          <Link
            to="/login"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-500"
          >
            Login
          </Link>

          <Link
            to="/create"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Post Task
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;