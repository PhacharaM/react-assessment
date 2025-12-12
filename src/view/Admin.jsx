import { Link } from "react-router-dom";


export default function Admin () {
    return (
        <div className="flex flex-col justify-center items-center mt-50">
            <h1 className="text-3xl text-center font-bold">
              Generation Thailand<br />Home - Admin View</h1>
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
            <div className="gap-8 m-8 flex-col">
                <h1 className="text-2xl font-bold m-3">Create User Here</h1>
                    <input className="bg-white mx-2" type="text" id="fname" name="fname" value="First Name" />
                    <input className="bg-white mx-2" type="text" id="lname" name="lname" value="Last Name" />
                    <input className="bg-white mx-2" type="text" id="position" name="lname" value="Position" />
                    <button className="bg-green-300 p-4 rounded-2xl">Sent</button>
            </div>
            <table className="w-200 shadow-xl bg-white" >
                <thead>
                    <tr className="bg-gray-100 text-center h-2">
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Position</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="justify-center items-center ">
                        <td className="p-2"></td>
                        <td className="p-2"></td>
                        <td className="p-2"></td>
                        <td className="text-red-500">DELETE</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
};