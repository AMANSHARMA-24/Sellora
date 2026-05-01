import { serverUrl } from '@/App';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

function AllUsersPage() {

    const [users, setUsers] = useState([]);
    const [allUsers, setAllUsers] = useState([]);
    const [emailId, setEmailId] = useState("");

    useEffect(() => {
        const getAllusers = async () => {
            try {
                const result = await axios.get(
                    `${serverUrl}/api/admin/allusers`,
                    { withCredentials: true }
                );

                setUsers(result.data);
                setAllUsers(result.data);
            } catch (error) {
                console.log(error);
                toast.error("Failed to fetch users");
            }
        };

        getAllusers();
    }, []);

    const handleSearch = () => {
        const filtered = allUsers.filter((user) =>
            user.email.toLowerCase().includes(emailId.toLowerCase())
        );

        setUsers(filtered);
    };

    const handleClear = () => {
        setEmailId("");
        setUsers(allUsers);
        toast.success("Cleared");
    };

    const handleDelete = async (userId) => {
        try {
            const result = await axios.delete(
                `${serverUrl}/api/admin/deleteuser/${userId}`,
                { withCredentials: true }
            );

            setUsers(result.data.users);
            setAllUsers(result.data.users);

            toast.success("User deleted successfully");
        } catch (error) {
            console.log(error);
            toast.error("Delete failed");
        }
    };

    return (
        <div className='flex flex-col justify-center items-center'>

            {/* search */}
            <div className='flex flex-col items-center mt-5 mb-5'>
                <h1 className='mb-4 text-2xl'>Search User By Email</h1>

                <input
                    type="text"
                    value={emailId}
                    placeholder='enter email...'
                    className='max-w-50 mb-3 p-1 border-2'
                    onChange={(e) => setEmailId(e.target.value)}
                />

                <div className='flex gap-2'>
                    <button
                        className='bg-red-500 p-2 rounded-sm w-30 text-white'
                        onClick={handleSearch}
                    >
                        Search
                    </button>

                    <button
                        className='bg-gray-500 p-2 rounded-sm w-30 text-white'
                        onClick={handleClear}
                    >
                        Clear
                    </button>
                </div>
            </div>

            {/* users */}
            <div className='flex flex-col pl-3 border border-black p-10 min-w-60 pt-2'>

                <h1 className='text-pink-400 text-2xl mb-6 mt-2'>
                    All Users :
                </h1>

                {users.map((user, index) => (
                    <div className='flex justify-between' key={index}>
                        <div className='flex flex-col justify-center'>
                            <p className='text-2xl'>{user.name}</p>
                            <p>{user.email}</p>
                            <p>--------------------------------</p>
                        </div>

                        <Trash2
                            size={20}
                            className="text-red-500 cursor-pointer mt-2"
                            onClick={() => handleDelete(user._id)}
                        />
                    </div>
                ))}

            </div>
        </div>
    );
}

export default AllUsersPage;