import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import API from '../utils/axios'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

const CarDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)

  const [car, setCar] = useState(null)
  const [loading, setLoading] = useState(true)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [bookingLoading, setBookingLoading] = useState(false)

  const [reviews, setReviews] = useState([])
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')

  const fetchCar = async () => {
    try {
      const { data } = await API.get(`/cars/${id}`)
      setCar(data)
    } catch (error) {
      console.log(error)
    }
    setLoading(false)
  }

  const fetchReviews = async () => {
    try {
      const { data } = await API.get(`/reviews/${id}`)
      setReviews(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchCar()
    fetchReviews()
  }, [id])

  const calcTotal = () => {
    if (!startDate || !endDate) return 0
    const diff = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24))
    const days = diff || 1
    return days * (car ? car.pricePerDay : 0)
  }

  const createBooking = async () => {
    setBookingLoading(true)
    try {
      await API.post('/bookings', { carId: id, startDate, endDate })
      toast.success('🎉 Payment Successful! Booking Confirmed!')
      navigate('/my-bookings')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed')
    }
    setBookingLoading(false)
  }

  const bookingHandler = async () => {
    if (!user) {
      toast.error('Please login to book a car')
      navigate('/login')
      return
    }
    if (!startDate || !endDate) {
      toast.error('Please select both dates')
      return
    }
    if (new Date(startDate) >= new Date(endDate)) {
      toast.error('End date must be after start date')
      return
    }

    try {
      const { data } = await API.post('/payments/create-order', { amount: calcTotal() })

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: 'RentCar',
        description: 'Booking: ' + car.name,
        order_id: data.orderId,
                method: {
          upi: true,
          card: true,
          netbanking: true,
          wallet: true,
        },
        handler: async (response) => {
          try {
            await API.post('/payments/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            })
            createBooking()
          } catch (error) {
            toast.error('Payment verification failed')
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: { color: '#2563eb' },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.on('payment.failed', () => {
        toast.error('Payment failed! Try again.')
      })
      razorpay.open()
    } catch (error) {
      toast.error('Could not start payment')
    }
  }

  const reviewHandler = async (e) => {
    e.preventDefault()
    if (!user) {
      toast.error('Please login to review')
      navigate('/login')
      return
    }
    try {
      const { data } = await API.post('/reviews', { carId: id, rating, comment })
      setReviews([data, ...reviews])
      setComment('')
      setRating(5)
      toast.success('Review added!')
      fetchCar()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Review failed')
    }
  }

  if (loading) {
    return (
      <div>
        <Navbar />
        <p className="text-center text-gray-500 py-20">Loading car details... ⏳</p>
      </div>
    )
  }

  if (!car) {
    return (
      <div>
        <Navbar />
        <div className="text-center py-20">
          <p className="text-gray-500 mb-4">Car not found</p>
          <Link to="/cars" className="text-primary font-medium">← Back to Cars</Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Link to="/cars" className="text-primary font-medium mb-6 inline-block">← Back to Cars</Link>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <img src={car.image} alt={car.name} className="w-full rounded-xl shadow-lg" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-3xl font-bold">{car.name}</h1>
              {car.ratings > 0 && (
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-sm">⭐ {car.ratings.toFixed(1)}</span>
              )}
            </div>
            <p className="text-gray-500 mb-4">{car.brand}</p>
            <div className="bg-blue-50 inline-block px-3 py-1 rounded-full mb-6">
              <span className="text-blue-800 font-medium">{car.type}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-500 text-sm">Fuel Type</p>
                <p className="font-bold">⛽ {car.fuelType}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-500 text-sm">Transmission</p>
                <p className="font-bold">⚙️ {car.transmission}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-500 text-sm">Seats</p>
                <p className="font-bold">👥 {car.seats}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-500 text-sm">Location</p>
                <p className="font-bold">📍 {car.location}</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-bold mb-2">Features</h3>
              <div className="flex flex-wrap gap-2">
                {car.features.map((feature, i) => (
                  <span key={i} className="bg-gray-100 px-3 py-1 rounded-full text-sm">✅ {feature}</span>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="font-bold mb-4">📅 Book This Car</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Start Date</label>
                  <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">End Date</label>
                  <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full px-3 py-2 border rounded-lg" />
                </div>
              </div>

              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-3xl font-bold text-primary">₹{car.pricePerDay}</p>
                  <p className="text-gray-500 text-sm">per day</p>
                </div>
                {startDate && endDate && (
                  <div className="text-right">
                    <p className="text-gray-600 text-sm">Total ({Math.ceil((new Date(endDate) - new Date(startDate)) / 86400000) || 1} days)</p>
                    <p className="text-xl font-bold text-primary">₹{calcTotal()}</p>
                  </div>
                )}
              </div>

              <button onClick={bookingHandler} disabled={bookingLoading} className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary-dark font-medium disabled:opacity-50">
                {bookingLoading ? 'Processing...' : '💳 Pay & Book Now'}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">💬 Reviews ({reviews.length})</h2>
          {user ? (
            <form onSubmit={reviewHandler} className="bg-gray-50 p-6 rounded-xl mb-8">
              <h3 className="font-bold mb-4">Write a Review</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Rating</label>
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="px-3 py-2 border rounded-lg">
                  <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                  <option value={4}>⭐⭐⭐⭐ Good</option>
                  <option value={3}>⭐⭐⭐ Average</option>
                  <option value={2}>⭐⭐ Poor</option>
                  <option value={1}>⭐ Terrible</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Comment</label>
                <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share your experience..." className="w-full px-3 py-2 border rounded-lg" rows="3"></textarea>
              </div>
              <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark">Submit Review</button>
            </form>
          ) : (
            <p className="bg-gray-50 p-4 rounded-xl mb-8 text-gray-600">
              <Link to="/login" className="text-primary font-medium">Login</Link> to write a review
            </p>
          )}

          {reviews.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review._id} className="bg-white shadow-sm border rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold">{review.user?.name}</p>
                      <p className="text-yellow-500">{'⭐'.repeat(review.rating)}</p>
                    </div>
                    <p className="text-gray-400 text-sm">{new Date(review.createdAt).toLocaleDateString()}</p>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CarDetail