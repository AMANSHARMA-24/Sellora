import React, { useEffect, useRef, useState } from 'react'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"

import { useDispatch, useSelector } from 'react-redux'
import avatar from "../../src/assets/avatar.png"
import { Pencil } from "lucide-react";
import { serverUrl } from '@/App'
import { toast } from 'sonner'
import axios from 'axios'
import { Spinner } from '@/components/ui/spinner'
import { setUserData } from '@/redux/userSlice'

const Profile = () => {

    const { userData } = useSelector((state) => state.user)
    const dispatch = useDispatch();

    const [imageUrl, setImageUrl] = useState("")
    const [file, setFile] = useState(null)

    const fileInputRef = useRef(null)

    const [user, setUser] = useState({
        name: "",
        email: "",
        address: "",
        city: "",
        phone: "",
        zipCode: ""
    })

    const [loading, setLoading] = useState(false)

    // Orders State
    const [orders, setOrders] = useState([])
    const [orderLoading, setOrderLoading] = useState(false)

    // Sync Redux → Local state
    useEffect(() => {
        if (userData) {
            setUser({
                name: userData.name || "",
                email: userData.email || "",
                address: userData.address || "",
                city: userData.city || "",
                phone: userData.phone || "",
                zipCode: userData.zipCode || ""
            })

            setImageUrl(userData.profilePic || "")
        }
    }, [userData])

    // Fetch Orders
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setOrderLoading(true)

                const { data } = await axios.get(
                    `${serverUrl}/api/order/my-orders`,
                    { withCredentials: true }
                )

                if (data.success) {
                    setOrders(data.orders)
                }

            } catch (error) {
                toast.error("Failed to fetch orders")
            } finally {
                setOrderLoading(false)
            }
        }

        if (userData?._id) {
            fetchOrders()
        }
    }, [userData])

    // Handle input change
    const handleChange = (e) => {
        const { id, value } = e.target
        setUser((prev) => ({
            ...prev,
            [id]: value
        }))
    }

    // Image select
    const handleImageChange = (e) => {
        const selectedFile = e.target.files[0]

        if (selectedFile) {
            setFile(selectedFile)
            setImageUrl(URL.createObjectURL(selectedFile))
        }
    }

    // Update user data
    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const result = await axios.put(
                `${serverUrl}/api/user/updateuserdata/${userData._id}`,
                user,
                { withCredentials: true }
            )

            if (result.data.success) {
                dispatch(setUserData(result.data.user))
                toast.success(result.data.message)
            }

        } catch (error) {
            toast.error(error.response?.data?.message || "Update Failed")
        } finally {
            setLoading(false)
        }
    }

    // Update profile pic
    const handleUpdate = async () => {

        if (!file) {
            toast.error("Please select image first")
            return
        }

        setLoading(true)

        try {

            const formData = new FormData()
            formData.append("profilePic", file)

            const result = await axios.put(
                `${serverUrl}/api/user/updateuserpic`,
                formData,
                {
                    withCredentials: true,
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            )

            if (result.data.success) {
                dispatch(setUserData({
                    ...userData,
                    profilePic: result.data.profilePic
                }))
                toast.success(result.data.message)
            }

        } catch (error) {
            toast.error(error.response?.data?.message || "Upload Failed")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='flex justify-center max-w-screen py-10 min-h-screen bg-linear-to-r from-pink-400 to-purple-400'>

            <Tabs defaultValue="profile" className="w-100 mx-auto p-3">

                <TabsList>
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                    <TabsTrigger value="orders">Orders</TabsTrigger>
                </TabsList>

                {/* PROFILE TAB */}
                <TabsContent value="profile">

                    <Card className="p-4">

                        <div className='flex flex-col sm:flex-row items-center gap-2 pr-6'>

                            {/* Avatar */}
                            <div className="relative mx-auto w-30 h-30 rounded-full overflow-hidden border-4 border-white shadow-md">

                                <img
                                    src={imageUrl || avatar}
                                    alt="pic"
                                    className='w-full h-full object-cover'
                                />

                                <Pencil
                                    size={20}
                                    className="absolute bottom-2 right-5 text-black cursor-pointer"
                                    onClick={() => fileInputRef.current.click()}
                                />

                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                            </div>

                            {!loading ? (
                                <button
                                    className='bg-pink-400 w-20 h-8 text-white rounded-2xl'
                                    onClick={handleUpdate}
                                >
                                    Update
                                </button>
                            ) : <Spinner />}

                        </div>

                        <div className="mt-6 space-y-4">

                            {["name", "email", "address", "city", "phone", "zipCode"].map((field) => (
                                <div key={field} className='flex flex-col'>
                                    <label className='font-bold capitalize'>{field}</label>
                                    <input
                                        id={field}
                                        value={user[field] || ""}
                                        onChange={handleChange}
                                        className='border p-2 rounded-xl'
                                    />
                                </div>
                            ))}

                            <div className='flex justify-center'>
                                {!loading ? (
                                    <button
                                        className='bg-pink-400 w-20 h-8 text-white rounded-2xl'
                                        onClick={handleSubmit}
                                    >
                                        Submit
                                    </button>
                                ) : <Spinner />}
                            </div>

                        </div>

                    </Card>
                </TabsContent>

                {/* ORDERS TAB */}
                <TabsContent value="orders">
                    <Card>
                        <CardHeader>
                            <CardTitle>My Orders</CardTitle>
                            <CardDescription>Your recent purchases</CardDescription>
                        </CardHeader>

                        <CardContent>

                            {orderLoading ? (
                                <Spinner />
                            ) : orders.length === 0 ? (
                                <p>No Orders Found</p>
                            ) : (
                                <div className="space-y-4">

                                    {orders.map((order) => (
                                        <div key={order._id} className="border p-4 rounded-lg">

                                            <div className="flex justify-between mb-2">
                                                <span>Order: {order._id.slice(-6)}</span>

                                                <span className={`px-2 py-1 rounded text-sm 
                                                    ${order.paymentStatus === "paid"
                                                        ? "bg-green-100 text-green-600"
                                                        : "bg-red-100 text-red-600"}`}>
                                                    {order.paymentStatus}
                                                </span>
                                            </div>

                                            {order.products.map((p, i) => (
                                                <div key={i} className="flex justify-between text-sm">
                                                    <span>{p.name} x {p.quantity}</span>
                                                    <span>₹{p.price * p.quantity}</span>
                                                </div>
                                            ))}

                                            <div className="border-t mt-2 pt-2 flex justify-between font-semibold">
                                                <span>Total</span>
                                                <span>₹{order.totalAmount}</span>
                                            </div>

                                        </div>
                                    ))}

                                </div>
                            )}

                        </CardContent>
                    </Card>
                </TabsContent>

            </Tabs>
        </div>
    )
}

export default Profile