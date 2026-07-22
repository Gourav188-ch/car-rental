import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">🚗 RentCar</h3>
            <p className="text-gray-400 text-sm">
              Rent cars at the best prices. Easy booking, instant confirmation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-primary">Home</Link></li>
              <li><Link to="/cars" className="hover:text-primary">Browse Cars</Link></li>
              <li><Link to="/my-bookings" className="hover:text-primary">My Bookings</Link></li>
              <li><Link to="/login" className="hover:text-primary">Login</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-3">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>🚙 Self Drive Cars</li>
              <li>💰 Best Prices</li>
              <li>⚡ Instant Booking</li>
              <li>🛡️ Safe & Secure</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>📍 Indore, Madhya Pradesh</li>
              <li>📞 +91 98765 43210</li>
              <li>✉️ support@rentcar.com</li>
            </ul>
            <div className="flex gap-3 mt-3 text-xl">
              <span className="cursor-pointer hover:text-primary">📘</span>
              <span className="cursor-pointer hover:text-primary">📷</span>
              <span className="cursor-pointer hover:text-primary">🐦</span>
              <span className="cursor-pointer hover:text-primary">💼</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} RentCar. Made with ❤️ by Gourav Chouksey</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer