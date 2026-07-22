import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../redux/slices/authSlice'

const Navbar = () => {
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()

  const logoutHandler = () => {
    dispatch(logout())
    window.location.href = '/'
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        <Link to="/" className="text-2xl font-bold text-primary">
          🚗 RentCar
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-gray-700 hover:text-primary font-medium">
            Home
          </Link>
          <Link to="/cars" className="text-gray-700 hover:text-primary font-medium">
  Browse Cars
</Link>
{user && (
  <Link to="/my-bookings" className="text-gray-700 hover:text-primary font-medium">
    My Bookings
  </Link>
)}
{user?.role === 'admin' && (
  <Link to="/admin" className="text-gray-700 hover:text-primary font-medium">Admin</Link>
)}

          {user ? (
            <>
              <span className="text-gray-700">Hi, {user.name}</span>
              <button
                onClick={logoutHandler}
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-primary font-medium">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar