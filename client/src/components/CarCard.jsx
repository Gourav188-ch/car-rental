import { Link } from 'react-router-dom'

const CarCard = ({ car }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <img
        src={car.image}
        alt={car.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800">{car.name}</h3>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {car.type}
          </span>
        </div>
        <p className="text-gray-500 text-sm mb-3">{car.brand}</p>
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="text-xs bg-gray-100 px-2 py-1 rounded">⛽ {car.fuelType}</span>
          <span className="text-xs bg-gray-100 px-2 py-1 rounded">⚙️ {car.transmission}</span>
          <span className="text-xs bg-gray-100 px-2 py-1 rounded">👥 {car.seats} seats</span>
        </div>
        <div className="flex justify-between items-center mt-4">
          <div>
            <span className="text-2xl font-bold text-primary">₹{car.pricePerDay}</span>
            <span className="text-gray-500 text-sm">/day</span>
          </div>
          <Link
            to={`/cars/${car._id}`}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark text-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CarCard