import { useState, useEffect } from 'react'
import socket from '../socket'

const Notifications = () => {
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    // Backend se "new_booking" event suno
    socket.on("new_booking", (data) => {
      setNotifications((prev) => [data, ...prev])
      // 5 second baad notification auto-hide
      setTimeout(() => {
        setNotifications((prev) => prev.slice(1))
      }, 5000)
    })

    // Cleanup
    return () => socket.off("new_booking")
  }, [])

  return (
    <div className="fixed top-20 right-4 z-[100] space-y-2">
      {notifications.map((notif, i) => (
        <div key={i} className="bg-white border-l-4 border-primary shadow-lg rounded-lg p-4 w-80">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🔔</span>
            <div>
              <p className="font-bold text-sm text-gray-800">New Booking!</p>
              <p className="text-gray-600 text-sm">{notif.message}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Notifications