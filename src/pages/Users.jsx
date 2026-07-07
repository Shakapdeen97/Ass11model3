import users from "../data/users";
import { Link } from "react-router-dom";

function Users() {
  return (
    <div className="max-w-5xl mx-auto mt-10">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Users List
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {users.map((user) => (

          <div
            key={user.id}
            className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition"
          >

            <h2 className="text-xl font-bold text-blue-600">
              {user.name}
            </h2>

            <p className="text-gray-600 mt-2">
               {user.email}
            </p>

            <p className="text-gray-600">
              Age: {user.age}
            </p>

            <p className="text-gray-600">
               City: {user.city}
            </p>

            <p className="text-gray-600">
               Role: {user.role}
            </p>

            <Link to={`/users/${user.id}`}>
              <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
                View Details
              </button>
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Users;