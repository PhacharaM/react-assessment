import { Link } from "react-router-dom";


export default function Home () {
    return (
    <div className="flex flex-col justify-center items-center bg-gray-400 mt-50">
        <h1 className="text-3xl text-center font-bold">
          Generation Thailand <br /> React - Assessment
        </h1>
        <div className="flex space-x-12 m-4 ">
                <Link
                to="/user"
                className="px-6 py-3 rounded-xl bg-white shadow-2xl text-lg font-medium hover:scale-105 transition"
                >
                User Home View
                </Link>

                <Link
                to="/admin"
                className="px-6 py-3 rounded-xl bg-white shadow-2xl text-lg font-medium hover:scale-105 transition"
                >
                Admin Home View
                </Link>
        </div>
    </div>

    )
};