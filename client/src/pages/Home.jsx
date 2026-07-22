import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CarCard from '../components/CarCard'
import API from '../utils/axios'

const Home = () => {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const { data } = await API.get('/cars')
        setCars(data)
      } catch (error) {
        console.log(error)
      }
      setLoading(false)
    }
    fetchCars()
  }, [])

  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Find Your Perfect Ride 🚗
          </h1>
          <p className="text-xl mb-8">
            Rent cars at the best prices. Easy booking, instant confirmation.
          </p>
          <a
            href="#cars"
            className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
          >
            Browse Cars
          </a>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gray-50 rounded-xl">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-xl font-bold mb-2">Best Prices</h3>
            <p className="text-gray-600">Affordable rates for every budget</p>
          </div>
          <div className="text-center p-6 bg-gray-50 rounded-xl">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">Instant Booking</h3>
            <p className="text-gray-600">Book your car in minutes</p>
          </div>
          <div className="text-center p-6 bg-gray-50 rounded-xl">
            <div className="text-5xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold mb-2">Safe & Secure</h3>
            <p className="text-gray-600">Verified cars and owners</p>
          </div>
        </div>
      </div>

      {/* Cars Section */}
      <div id="cars" className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Available Cars</h2>

        {loading ? (
          <p className="text-center text-gray-500">Loading cars... ⏳</p>
        ) : cars.length === 0 ? (
          <p className="text-center text-gray-500">No cars available</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default Home