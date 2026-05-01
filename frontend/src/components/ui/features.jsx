import React from 'react'
import { Truck, ShieldCheck, BadgePercent } from 'lucide-react'

const Features = () => {
  return (
    <section className="py-12 px-6 sm:px-10 bg-gray-50">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
          Why Choose Us?
        </h2>
        <p className="text-gray-500 mt-2">
          We provide best services for your shopping experience
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        {/* Feature 1 */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
          <Truck className="mx-auto text-blue-500 mb-4" size={40} />
          <h3 className="font-semibold text-lg">Free Delivery</h3>
          <p className="text-gray-500 text-sm mt-2">
            Fast and free delivery on all orders
          </p>
        </div>

        {/* Feature 2 */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
          <ShieldCheck className="mx-auto text-green-500 mb-4" size={40} />
          <h3 className="font-semibold text-lg">Secure Payment</h3>
          <p className="text-gray-500 text-sm mt-2">
            100% secure payment protection
          </p>
        </div>

        {/* Feature 3 */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
          <BadgePercent className="mx-auto text-purple-500 mb-4" size={40} />
          <h3 className="font-semibold text-lg">Best Deals</h3>
          <p className="text-gray-500 text-sm mt-2">
            Get amazing discounts everyday
          </p>
        </div>

      </div>
    </section>
  )
}

export default Features