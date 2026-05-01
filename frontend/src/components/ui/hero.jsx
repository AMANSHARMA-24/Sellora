import React from 'react'
import iphone1 from "../../assets/iphone1-removebg-preview.png"
import { useNavigate } from 'react-router-dom'
const Hero = () => {
    const navigate = useNavigate();
    return (
        <section className="flex flex-col  justify-center sm:flex-row  bg-linear-to-r from-pink-400 to-purple-400  min-h-100 gap-1 sm:gap-30 pb-4 mb-0">
            <div className='flex flex-col h-100 items-center justify-center py-4 mx-3  max-w-100 gap-10'>
                <h1 className="text-white font-bold text-4xl px-10">Latest Electronic at Best Price !</h1>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                    <button className='bg-white text-pink-500  font-semibold rounded-lg  px-3 py-1 hover:bg-transparent '
                    onClick={()=>navigate("/product")}>Shop Now</button>
                    <button className='bg-pink-500  border-0 text-white font-semibold rounded-lg px-3 py-1 hover:bg-transparent'
                    >View Details</button>
                </div>
            </div>
            <div className=' flex items-center justify-center pt-0 sm:pt-10 max-w-100 max-h-100 shadow-2xl'>
                <img
                    src={iphone1}
                    alt="hero image"
                    className="w-64 sm:w-80 md:w-96 object-contain"
                />
            </div>
        </section>
    )
}

export default Hero