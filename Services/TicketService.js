import axios from "axios";

const API_BASE = "http://localhost:5000/api";

export const getTickets = () => axios.get(`${API_BASE}/tickets`);
export const createTicket = (ticket) => axios.post(`${API_BASE}/tickets`, ticket);
