import React from "react";
import "../styles/CompetitionDetails.css";

export default function CompetitionDetails({ onBuyTicket }) {
  return (
    <div className="competition-details">
      {/* Buy Ticket Button (top right) */}
      <button className="buy-ticket-button" onClick={onBuyTicket}>
        Buy Ticket
      </button>

      <img
        src="/assets/enter-win-contest-raffle-lottery-260nw-518595679.webp"
        alt="Competition Banner"
        className="competition-image"
      />
      <div className="competition-text">
        <h3>Current Competition: Win a Free CoolThing!</h3>
        <p>
          Enter our monthly competition for a chance to win a CoolPrize,
          including example, coolstuff.
          <br />
          Every ticket increases your chance of winning!
        </p>
      </div>
    </div>
  );
}
