import { io } from "socket.io-client"

// Backend se connect karo
const socket = io("http://localhost:5000")

export default socket