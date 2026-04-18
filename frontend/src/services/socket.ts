import { io, Socket } from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

/**
 * Singleton service for managing the Socket.IO connection.
 * Ensures only one socket connection exists at a time.
 */
class SocketService {
  private socket: Socket | null = null;

  /** Connect to the Socket.IO server (lazy — only called once). */
  connect(): Socket {
    if (!this.socket) {
      this.socket = io(SOCKET_URL);
      console.log("[Socket] Connected to:", SOCKET_URL);
    }
    return this.socket;
  }

  /** Get the active socket, connecting if necessary. */
  getSocket(): Socket {
    return this.socket || this.connect();
  }

  /** Disconnect and clean up. */
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}

export const socketService = new SocketService();
