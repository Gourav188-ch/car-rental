import { useState } from 'react'

const PaymentModal = ({ isOpen, onClose, amount, onPaymentSuccess }) => {
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242')
  const [expiry, setExpiry] = useState('12/26')
  const [cvv, setCvv] = useState('123')
  const [processing, setProcessing] = useState(false)

  const payHandler = (e) => {
    e.preventDefault()
    setProcessing(true)
    setTimeout(() => {
      setProcessing(false)
      onPaymentSuccess()
    }, 2000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">💳 Payment</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg mb-6 text-center">
          <p className="text-gray-500 text-sm">Total Amount</p>
          <p className="text-3xl font-bold text-primary">₹{amount}</p>
        </div>

        {processing ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mb-4"></div>
            <p className="text-gray-600">Processing payment...</p>
            <p className="text-gray-400 text-sm mt-2">Please wait ⏳</p>
          </div>
        ) : (
          <form onSubmit={payHandler} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Card Number</label>
              <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} className="w-full px-3 py-2 border rounded-lg" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Expiry</label>
                <input type="text" value={expiry} onChange={(e) => setExpiry(e.target.value)} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">CVV</label>
                <input type="text" value={cvv} onChange={(e) => setCvv(e.target.value)} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
            </div>
            <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary-dark font-medium">Pay ₹{amount}</button>
            <p className="text-center text-gray-400 text-xs">🔒 Test payment - No real money charged</p>
          </form>
        )}
      </div>
    </div>
  )
}

export default PaymentModal