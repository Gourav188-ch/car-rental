import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import API from '../utils/axios'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

const MyBookings = () => {
  const { user } = useSelector((state) => state.auth)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchBookings = async () => {
    try {
      const { data } = await API.get('/bookings/my-bookings')
      setBookings(data)
    } catch (error) {
      console.log(error)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  // Cancel booking
  const cancelHandler = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return

    try {
      await API.put(`/bookings/${id}/cancel`)
      toast.success('Booking cancelled')
      fetchBookings()
    } catch (error) {
      toast.error('Failed to cancel booking')
    }
  }

  if (!user) {
    return (
      <div>
        <Navbar />
        <div className="text-center py-20">
          <p className="text-gray-500 mb-4">Please login to see your bookings</p>
          <Link to="/login" className="bg-primary text-white px-6 py-2 rounded-lg">Login</Link>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div>
        <Navbar />
        <p className="text-center text-gray-500 py-20">Loading your bookings... ⏳</p>
      </div>
    )
  }

  return (
    <div>
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">📋 My Bookings</h1>

        {bookings.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-xl">
            <p className="text-gray-500 mb-4">No bookings yet!</p>
            <Link to="/cars" className="bg-primary text-white px-6 py-2 rounded-lg">
              Browse Cars
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking._id} className="bg-white rounded-xl shadow-md p-4 flex flex-col md:flex-row gap-4">
                <img
                  src={booking.car?.image}
                  alt={booking.car?.name}
                  className="w-full md:w-48 h-32 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold">{booking.car?.name}</h3>
                      <p className="text-gray-500 text-sm">{booking.car?.brand}</p>
                    </div>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium ${
                        booking.status === 'Confirmed'
                          ? 'bg-green-100 text-green-800'
                          : booking.status === 'Cancelled'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                    <span>📅 {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}</span>
                    <span>⏱️ {booking.totalDays} days</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <p className="text-xl font-bold text-primary">₹{booking.totalPrice}</p>
                    {booking.status === 'Confirmed' && (
                      <button
                        onClick={() => cancelHandler(booking._id)}
                        className="bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 text-sm"
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyBookings