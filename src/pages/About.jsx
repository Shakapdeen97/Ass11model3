import { Link } from "react-router-dom";

function About() {
  return (
    <div className="max-w-4xl mx-auto mt-10">

      <div className="bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-3xl font-bold text-blue-600">
          About This App
        </h1>

        <p className="mt-4 text-gray-700">
          This project demonstrates multi-page navigation using React Router.
        </p>

        <Link to="/">
          <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg">
            Go Home
          </button>
        </Link>

      </div>

    </div>
  );
}

export default About;