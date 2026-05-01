import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
    addAddress,
    selectAddress,
    deleteAddress,
} from "../redux/addressSlice";
import axios from "axios";
import { serverUrl } from "@/App";
import { Link } from "react-router-dom";

function CheckoutPage() {
    const dispatch = useDispatch();

    const addressState = useSelector((state) => state.address);
    const userData = useSelector((state) => state.user.userData);
    const cartData = useSelector((state) => state.cart.cartData);

    const allAddress = addressState?.allAddress || [];
    const selectedAddress = addressState?.selectedAddress || null;

    const items = cartData?.cartItems || [];
    const totalPrice = cartData?.totalPrice || 0;

    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        name: userData?.name || "",
        email: userData?.email || "",
        phone: userData?.phone || "",
        address: "",
        city: "",
        zipCode: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleAddAddress = (e) => {
        e.preventDefault();

        const newAddress = {
            _id: Date.now().toString(),
            ...formData,
        };

        dispatch(addAddress(newAddress));

        setFormData({
            name: userData?.name || "",
            email: userData?.email || "",
            phone: userData?.phone || "",
            address: "",
            city: "",
            zipCode: "",
        });

        setShowForm(false);
    };

    const handleSelect = (addr) => {
        dispatch(selectAddress(addr));
    };

    const handleDelete = (id) => {
        dispatch(deleteAddress(id));
    };

    const handlePayment = async () => {
        try {
            if (!selectedAddress) {
                alert("Please select address");
                return;
            }

            const orderPayload = {
                userId: userData?._id,
                products: items.map((item) => ({
                    name: item.product?.productName || "Product",
                    price: item.price,
                    quantity: item.quantity,
                })),
                totalAmount: totalPrice,
                address: selectedAddress,
            };

            const { data } = await axios.post(
                `${serverUrl}/api/order/create-order`,
                orderPayload,
                { withCredentials: true }
            );

            const { razorpayOrder } = data;

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: razorpayOrder.amount,
                currency: "INR",
                name: "E-Commerce",
                description: "Order Payment",
                order_id: razorpayOrder.id,

                handler: async function (response) {
                    await axios.post(
                        `${serverUrl}/api/order/verify-payment`,
                        {
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature,
                            orderData:orderPayload
                        },
                        { withCredentials: true }
                    );

                    alert("Payment Successful");
                    
                },

                method: {
                    upi: true,
                    card: true,
                    netbanking: true,
                    wallet: true
                },

                prefill: {
                    name: userData?.name,
                    email: userData?.email,
                    contact: userData?.phone,
                },

                theme: {
                    color: "#000",
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (error) {
            console.log(error);
            alert("Payment Failed");
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
                <h2 className="text-2xl font-semibold mb-4">Checkout</h2>

                {allAddress.length === 0 ? (
                    <div className="border p-4 rounded text-center">
                        <p>No Address Found</p>
                        <button
                            onClick={() => setShowForm(true)}
                            className="mt-3 bg-black text-white px-4 py-2 rounded"
                        >
                            Add Address
                        </button>
                    </div>
                ) : (
                    <div className="mb-6">
                        <div className="flex justify-between mb-3">
                            <h3 className="text-lg font-medium">Your Addresses</h3>
                            <button
                                onClick={() => setShowForm(true)}
                                className="bg-black text-white px-3 py-1 rounded"
                            >
                                Add Address
                            </button>
                        </div>

                        <div className="grid gap-3">
                            {allAddress.map((addr) => (
                                <div
                                    key={addr._id}
                                    className={`border p-3 rounded ${selectedAddress?._id === addr._id
                                            ? "border-black"
                                            : "border-gray-300"
                                        }`}
                                >
                                    <div
                                        onClick={() => handleSelect(addr)}
                                        className="cursor-pointer"
                                    >
                                        <p>{addr.name}</p>
                                        <p>{addr.address}</p>
                                        <p>
                                            {addr.city} - {addr.zipCode}
                                        </p>
                                        <p>{addr.phone}</p>
                                    </div>

                                    <button
                                        onClick={() => handleDelete(addr._id)}
                                        className="mt-2 text-red-500 text-sm"
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {showForm && (
                    <form
                        onSubmit={handleAddAddress}
                        className="grid gap-3 border p-4 rounded"
                    >
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />
                        <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />
                        <input
                            type="text"
                            name="address"
                            placeholder="Address"
                            value={formData.address}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />
                        <input
                            type="text"
                            name="city"
                            placeholder="City"
                            value={formData.city}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />
                        <input
                            type="text"
                            name="zipCode"
                            placeholder="Zip Code"
                            value={formData.zipCode}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />

                        <button type="submit" className="bg-black text-white p-2 rounded">
                            Save Address
                        </button>
                    </form>
                )}
            </div>

            <div className="border p-4 rounded h-fit">
                <h3 className="text-xl font-semibold mb-3">Order Summary</h3>

                <div className="space-y-2">
                    {items.map((item) => (
                        <div key={item._id} className="flex justify-between text-sm">
                            <span>
                                {item.product?.productName || "Product"} x {item.quantity}
                            </span>
                            <span>₹{item.price * item.quantity}</span>
                        </div>
                    ))}
                </div>

                <div className="border-t mt-4 pt-3 flex justify-between font-semibold">
                    <span>Total</span>
                    <span>₹{totalPrice}</span>
                </div>

                <button
                    onClick={handlePayment}
                    className="mt-4 w-full bg-black text-white py-2 rounded"
                >
                    Place Order
                </button>
            </div>
        </div>
    );
}

export default CheckoutPage;