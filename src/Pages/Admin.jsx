import { useEffect, useState, useRef } from "react";
import axios from "axios";
import "../styles/Admin.css";

export default function Admin() {
  const [paidTickets, setPaidTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [winners, setWinners] = useState([]);
  const winnersRef = useRef(null);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/tickets");
        const paid = res.data.filter((t) => t.paid);
        setPaidTickets(paid);
      } catch (err) {
        console.error("Error fetching tickets:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  const drawWinners = () => {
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
        <button className="draw-top-button" onClick={drawWinners}>Draw 3 Tickets</button>
      </div>

      <div className="tickets-section">
        <h2>✅ Paid Tickets</h2>
        {paidTickets.length === 0 ? (
          <p>No paid tickets yet.</p>
        ) : (
          <ul>
            {paidTickets.map((ticket) => (
              <li key={ticket._id}>
                <strong>{ticket.name} {ticket.surname}</strong> — {ticket.phone} — {ticket.email} —{" "}
                {ticket.competition} — Code: {ticket.ticketCode}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="draw-section">
        <h2>🎉 Draw Winners</h2>
        <button className="draw-section-button" onClick={drawWinners}>Draw 3 Tickets</button>

        {winners.length > 0 && (
          <div className="winners-list" ref={winnersRef}>
            <h3>🏆 Winners</h3>
            <ol>
              <li>
                <strong>First Prize:</strong> {winners[0].name} {winners[0].surname} — {winners[0].phone} — {winners[0].email} — {winners[0].competition} — Code: {winners[0].ticketCode}
              </li>
              <li>
                <strong>Second Prize:</strong> {winners[1].name} {winners[1].surname} — {winners[1].phone} — {winners[1].email} — {winners[1].competition} — Code: {winners[1].ticketCode}
              </li>
              <li>
                <strong>Third Prize:</strong> {winners[2].name} {winners[2].surname} — {winners[2].phone} — {winners[2].email} — {winners[2].competition} — Code: {winners[2].ticketCode}
              </li>
            </ol>
            <p className="optional-feature-text">
              * Optional feature: auto-email winners & save to database. SMS and WhatsApp notifications are also available optionally.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
