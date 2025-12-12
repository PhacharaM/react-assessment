import { Link } from "react-router-dom";


export default function Admin () {
    return (
        <div className="flex flex-col justify-center items-center gap-3 bg-gray-400 mt-50">
            <h1 className="text-3xl text-center font-bold">
              Generation Thailand<br />Home - User View</h1>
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
            <table className="w-200 shadow-xl bg-white" >
                <thead>
                    <tr className="bg-gray-100 text-center h-2">
                        <th>First Name</th>
                        <th>LastName</th>
                        <th>Position</th>
                    </tr>
                </thead>
                
                <tbody>
                    <tr className="items-center">
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
};