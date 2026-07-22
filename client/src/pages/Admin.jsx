import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import API from '../utils/axios'
import { useSelector } from 'react-redux'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const Admin = () => {
  const { user } = useSelector((state) => state.auth)
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get('/admin/stats')
        setStats(data)
      } catch (error) {
        console.log(error)
      }
      setLoading(false)
    }
    fetchStats()
  }, [])

  if (!user || user.role !== 'admin') {
    return (
      <div>
        <Navbar />
        <div className="text-center py-20">
          <p className="text-red-500 text-xl font-bold mb-4">⛔ Access Denied</p>
          <p className="text-gray-500">Only admins can access this page</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div>
        <Navbar />
        <p className="text-center text-gray-500 py-20">Loading dashboard... ⏳</p>
      </div>
    )
  }

  const chartData = stats.last7Days.map((d) => ({
    date: d._id.slice(5),
    revenue: d.revenue,
    bookings: d.count,
  }))

  const statCards = [
    { label: 'Total Revenue', value: `₹${stats.totalRevenue}`, icon: '💰', color: 'bg-green-500' },
    { label: 'Total Bookings', value: stats.totalBookings, icon: '📅', color: 'bg-blue-500' },
    { label: 'Total Cars', value: stats.totalCars, icon: '🚗', color: 'bg-purple-500' },
    { label: 'Total Users', value: stats.totalUsers, icon: '👥', color: 'bg-orange-500' },
  ]

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">📊 Admin Dashboard</h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md p-6">
              <div className={`inline-block ${card.color} text-white p-3 rounded-lg text-2xl mb-3`}>{card.icon}</div>
              <p className="text-gray-500 text-sm">{card.label}</p>
              <p className="text-2xl font-bold">{card.value}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold mb-4">📈 Revenue (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold mb-4">📅 Bookings (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="bookings" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold mb-4">🕐 Recent Bookings</h3>
            <div className="space-y-3">
              {stats.recentBookings.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No bookings yet</p>
              ) : (
                stats.recentBookings.map((booking) => (
                  <div key={booking._id} className="flex justify-between items-center border-b pb-2">
                    <div>
                      <p className="font-medium">{booking.car?.name}</p>
                      <p className="text-gray-500 text-sm">{booking.user?.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">₹{booking.totalPrice}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{booking.status}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold mb-4">🏆 Top Cars</h3>
            <div className="space-y-3">
              {stats.topCars.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No data yet</p>
              ) : (
                stats.topCars.map((item, i) => (
                  <div key={i} className="flex justify-between items-center border-b pb-2">
                    <div className="flex items-center gap-3">
                      <span className="bg-primary text-white w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold">{i + 1}</span>
                      <p className="font-medium">{item.car?.name}</p>
                    </div>
                    <p className="text-gray-500 text-sm">{item.count} bookings</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Admin