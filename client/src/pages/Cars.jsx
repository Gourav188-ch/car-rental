import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import CarCard from '../components/CarCard'
import API from '../utils/axios'

const Cars = () => {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)

  // Filters
  const [type, setType] = useState('')
  const [brand, setBrand] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const fetchCars = async () => {
    setLoading(true)
    try {
      let url = '/cars?'
      if (type) url += `type=${type}&`
      if (brand) url += `brand=${brand}&`
      if (maxPrice) url += `maxPrice=${maxPrice}&`

      const { data } = await API.get(url)
      setCars(data)
    } catch (error) {
      console.log(error)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchCars()
  }, [])

  const submitHandler = (e) => {
    e.preventDefault()
    fetchCars()
  }

  return (
    <div>
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold">All Cars 🚗</h1>
          <p className="text-lg mt-2">Find the perfect car for your needs</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        {/* Filter Sidebar */}
        <div className="md:w-1/4">
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-20">
            <h3 className="text-lg font-bold mb-4">🔍 Filters</h3>
            <form onSubmit={submitHandler} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Car Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">All Types</option>
                  <option value="SUV">SUV</option>
                  <option value="Sedan">Sedan</option>
                  <option value="Hatchback">Hatchback</option>
                  <option value="Luxury">Luxury</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Brand</label>
                <input
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="e.g. BMW, Tata"
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Max Price (₹/day)</label>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="e.g. 3000"
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark"
              >
                Apply Filters
              </button>
              <button
                type="button"
                onClick={() => {
                  setType('')
                  setBrand('')
                  setMaxPrice('')
                  fetchCars()
                }}
                className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200"
              >
                Clear
              </button>
            </form>
          </div>
        </div>

        {/* Cars Grid */}
        <div className="md:w-3/4">
          {loading ? (
            <p className="text-center text-gray-500 py-20">Loading cars... ⏳</p>
          ) : cars.length === 0 ? (
            <p className="text-center text-gray-500 py-20">No cars found. Try different filters.</p>
          ) : (
            <>
              <p className="text-gray-600 mb-4">{cars.length} cars found</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {cars.map((car) => (
                  <CarCard key={car._id} car={car} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Cars