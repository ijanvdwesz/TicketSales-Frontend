import { useState } from "react";
import TicketForm from "../Components/TicketForm";
import CompetitionDetails from "../Components/CompetitionDetails";
import "../styles/Home.css";

export default function HomePage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Cool Business</h1>
        <h2>Enter Our Exciting Competition!</h2>
        <p>Win amazing prizes while supporting your local cool Bussiness.</p>
      </header>

      <main className="home-main">
        {/* Competition Banner + Details (with Buy Ticket button inside) */}
        <CompetitionDetails onBuyTicket={() => setShowForm(true)} />

        {/* Ticket Form Overlay */}
        {showForm && (
          <div className="ticket-form-overlay">
            <div className="ticket-form-wrapper">
              <button
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                ✖
              </button>
              <TicketForm />
            </div>
          </div>
        )}
      </main>

      <footer className="home-footer">
        <p>&copy; {new Date().getFullYear()} Cool Business. All rights reserved.</p>
      </footer>
    </div>
  );
}
