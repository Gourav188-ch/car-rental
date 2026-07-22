import { io } from "socket.io-client"

// Production me live backend, local me localhost
const SOCKET_URL = import.meta.env.VITE_API_URL 
  ? import.meta.env.VITE_API_URL.replace("/api", "") 
  : "http://localhost:5000"

const socket = io(SOCKET_URL)

export default socket