import { useParams, Link } from "react-router-dom";
import users from "../data/users";

function UserDetails() {
  const { id } = useParams();

  const user = users.find((u) => u.id === Number(id));

  return (
    <div className="max-w-xl mx-auto mt-10">
      <div className="bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          {user.name}
        </h1>

        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Age:</strong> {user.age}</p>
        <p><strong>City:</strong> {user.city}</p>
        <p><strong>Role:</strong> {user.role}</p>

        <Link to="/users">
          <button className="mt-6 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">
            Go Back
          </button>
        </Link>

      </div>
    </div>
  );
}

export default UserDetails;