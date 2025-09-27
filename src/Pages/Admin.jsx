import { useEffect, useState, useRef } from "react";
import axios from "axios";
import "../styles/Admin.css";

export default function Admin() {
  const [paidTickets, setPaidTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [winners, setWinners] = useState([]);
  const winnersRef = useRef(null);

  const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        // ✅ Fetch only paid tickets
        const res = await axios.get(`${API_BASE}/api/tickets/paid`);
        setPaidTickets(res.data);
      } catch (err) {
        console.error("❌ Error fetching tickets:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, [API_BASE]);

  const drawWinners = async () => {
    if (paidTickets.length < 3) {
      alert("Not enough paid tickets to draw 3 winners!");
      return;
    }

    const ticketsCopy = [...paidTickets];
    const selected = [];

    for (let i = 0; i < 3; i++) {
      const randomIndex = Math.floor(Math.random() * ticketsCopy.length);
      selected.push(ticketsCopy.splice(randomIndex, 1)[0]);
    }

    setWinners(selected);

    // ✅ Optionally save winners to backend
    try {
      await axios.post(`${API_BASE}/api/winners`, { winners: selected });
    } catch (err) {
      console.error("❌ Error saving winners:", err);
    }

    setTimeout(() => {
      if (winnersRef.current) {
        winnersRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  if (loading) return <p>Loading tickets...</p>;

  return (
    <div className="admin-dashboard">
      <div className="header-draw">
        <h1>Admin Dashboard</h1>
        <button className="draw-top-button" onClick={drawWinners}>
          Draw 3 Tickets
        </button>
      </div>

      <div className="tickets-section">
        <h2>✅ Paid Tickets</h2>
        {paidTickets.length === 0 ? (
          <p>No paid tickets yet.</p>
        ) : (
          <ul>
            {paidTickets.map((ticket) => (
              <li key={ticket._id}>
                <strong>
                  {ticket.name} {ticket.surname}
                </strong>{" "}
                — {ticket.phone} — {ticket.email} — {ticket.competition} — Code:{" "}
                {ticket.ticketCode}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="draw-section">
        <h2>🎉 Draw Winners</h2>
        <button className="draw-section-button" onClick={drawWinners}>
          Draw 3 Tickets
        </button>

        {winners.length > 0 && (
          <div className="winners-list" ref={winnersRef}>
            <h3>🏆 Winners</h3>
            <ol>
              <li>
                <strong>First Prize:</strong> {winners[0].name}{" "}
                {winners[0].surname} — {winners[0].phone} — {winners[0].email} —{" "}
                {winners[0].competition} — Code: {winners[0].ticketCode}
              </li>
              <li>
                <strong>Second Prize:</strong> {winners[1].name}{" "}
                {winners[1].surname} — {winners[1].phone} — {winners[1].email} —{" "}
                {winners[1].competition} — Code: {winners[1].ticketCode}
              </li>
              <li>
                <strong>Third Prize:</strong> {winners[2].name}{" "}
                {winners[2].surname} — {winners[2].phone} — {winners[2].email} —{" "}
                {winners[2].competition} — Code: {winners[2].ticketCode}
              </li>
            </ol>
            <p className="optional-feature-text">
              * Winners are saved to the database. Auto-email, SMS, and WhatsApp
              notifications can also be integrated.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
