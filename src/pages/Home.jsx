import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="max-w-5xl mx-auto mt-10">

      <div className="bg-white rounded-xl shadow-lg p-8 text-center">

        <h1 className="text-4xl font-bold text-blue-600">
          Welcome to React Router
        </h1>

        <p className="mt-4 text-gray-600">
          This application demonstrates routing using React Router DOM.
        </p>

        <div className="mt-8 flex justify-center gap-5">

          <Link to="/about">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              About
            </button>
          </Link>

          <Link to="/users">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
              Users
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Home;