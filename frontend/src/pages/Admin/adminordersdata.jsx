import React, { useEffect, useState } from "react";
import axios from "axios";
import { serverUrl } from "@/App";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

function AdminOrdersData() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    paidOrders: 0,
    pendingOrders: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const { data } = await axios.get(
          `${serverUrl}/api/order/admin-orders-data`,
          { withCredentials: true }
        );

        if (data.success) {
          setOrders(data.orders);
          setStats({
            totalSales: data.totalSales,
            totalOrders: data.totalOrders,
            paidOrders: data.paidOrders,
            pendingOrders: data.pendingOrders,
          });
        }
      } catch (error) {
        toast.error("Failed to fetch admin data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

        <div className="p-4 border rounded-xl shadow">
          <p className="text-sm text-gray-500">Total Sales</p>
          <h2 className="text-xl font-bold">₹{stats.totalSales}</h2>
        </div>

        <div className="p-4 border rounded-xl shadow">
          <p className="text-sm text-gray-500">Total Orders</p>
          <h2 className="text-xl font-bold">{stats.totalOrders}</h2>
        </div>

        <div className="p-4 border rounded-xl shadow">
          <p className="text-sm text-green-600">Paid Orders</p>
          <h2 className="text-xl font-bold">{stats.paidOrders}</h2>
        </div>

        <div className="p-4 border rounded-xl shadow">
          <p className="text-sm text-red-600">Pending Orders</p>
          <h2 className="text-xl font-bold">{stats.pendingOrders}</h2>
        </div>

      </div>

      {/* ORDERS TABLE */}
      <div className="border rounded-xl p-4">

        <h2 className="text-lg font-semibold mb-4">All Orders</h2>

        {loading ? (
          <Spinner />
        ) : orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          // 👇 IMPORTANT WRAPPER FOR SCROLL
          <div className="w-full overflow-x-auto">

            <table className="min-w-[700px] w-full text-sm border">

              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 border">Order ID</th>
                  <th className="p-2 border">User</th>
                  <th className="p-2 border">Amount</th>
                  <th className="p-2 border">Status</th>
                  <th className="p-2 border">Date</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="text-center">

                    <td className="p-2 border whitespace-nowrap">
                      {order._id.slice(-6)}
                    </td>

                    <td className="p-2 border whitespace-nowrap">
                      {order.userId?.name || "N/A"}
                    </td>

                    <td className="p-2 border whitespace-nowrap">
                      ₹{order.totalAmount}
                    </td>

                    <td className="p-2 border whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          order.paymentStatus === "paid"
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                    </td>

                    <td className="p-2 border whitespace-nowrap">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

      </div>
    </div>
  );
}

export default AdminOrdersData;