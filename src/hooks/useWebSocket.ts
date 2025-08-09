import { useState, useEffect } from 'react';

export const useWebSocket = (url: string) => {
  const [message, setMessage] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const socket = new WebSocket(url);

    socket.onopen = () => setIsOpen(true);
    socket.onmessage = (event) => setMessage(event.data);
    socket.onerror = (event) => setError('WebSocket error');
    socket.onclose = () => setIsOpen(false);

    return () => socket.close();
  }, [url]);

  const sendMessage = (msg: string) => {
    if (isOpen) {
      socket?.send(msg);
    }
  };

  return { message, isOpen, error, sendMessage };
};