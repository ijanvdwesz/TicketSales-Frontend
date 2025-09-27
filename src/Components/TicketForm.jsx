import { useForm } from "react-hook-form";
import axios from "axios";
import { useState, useEffect, useRef } from "react";
import "../styles/TicketForm.css";

export default function TicketForm() {
  const { register, handleSubmit, reset, formState } = useForm({ mode: "onChange" });
  const { isValid } = formState;

  const [confirmation, setConfirmation] = useState("");
  const [formData, setFormData] = useState(null);
  const [ticketPrice, setTicketPrice] = useState(50);
  const [quantity, setQuantity] = useState(1);
  const [total, setTotal] = useState(ticketPrice);
  const [showOverlay, setShowOverlay] = useState(false);

  const paymentRef = useRef(null);

  // ✅ Base URL (Render in prod, localhost in dev)
  const API_BASE_URL =
    process.env.REACT_APP_API_URL || "http://localhost:5000";

  useEffect(() => {
    setTotal(ticketPrice * quantity);
  }, [quantity, ticketPrice]);

  const handleCloseOverlay = () => setShowOverlay(false);

  const handleRealPayment = async () => {
    if (!formData || !isValid) return; // prevent submission if invalid
    try {
      const res = await axios.post(`${API_BASE_URL}/api/payment/initiate`, {
        ...formData,
        quantity,
        amount: total,
      });
      window.location.href = res.data.url; // redirect to PayFast or payment page
    } catch (err) {
      console.error(err);
      setConfirmation("⚠️ Real payment failed. Please try again.");
    }
  };

  const handleMockPayment = async () => {
    if (!formData || !isValid) return; // prevent submission if invalid
    try {
      const res = await axios.post(`${API_BASE_URL}/api/payment/initiate`, {
        ...formData,
        quantity,
        amount: total,
        mock: true, // tells backend this is a test
      });
      setConfirmation(
        `✅ Mock payment successful! Ticket Codes: ${res.data.tickets.join(", ")}`
      );
      reset();
      setFormData(null);
      setQuantity(1);
      setShowOverlay(false);
    } catch (err) {
      console.error(err);
      setConfirmation("⚠️ Mock payment failed. Please try again.");
    }
  };

  const onSubmit = (data) => {
    setFormData(data);
    setConfirmation("✅ Review your ticket and choose a payment option:");
    setShowOverlay(true);

    setTimeout(() => {
      if (paymentRef.current) {
        paymentRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  return (
    <div className="ticket-form-container scrollable-form">
      <h2>Book Your Ticket</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="ticket-form">
        <input {...register("name", { required: true })} placeholder="First Name" />
        <input {...register("surname", { required: true })} placeholder="Surname" />
        <input {...register("phone", { required: true })} placeholder="Phone Number" type="tel" />
        <input {...register("email", { required: true })} placeholder="Email Address" type="email" />
        <input {...register("competition", { required: true })} placeholder="Competition Name" />

        <div className="ticket-quantity">
          <label>Quantity:</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
        </div>

        <div className="ticket-summary">
          <p>Price per Ticket: <strong>${ticketPrice.toFixed(2)}</strong></p>
          <p>Total Amount: <strong>${total.toFixed(2)}</strong></p>
        </div>

        <button type="submit" disabled={!isValid}>Proceed</button>
      </form>

      {/* Overlay Payment Section */}
      {showOverlay && formData && (
        <div className="ticket-form-overlay">
          <div className="ticket-form-wrapper" ref={paymentRef}>
            <button className="close-button" onClick={handleCloseOverlay}>
              &times;
            </button>

            <div className="confirmation-message">
              {confirmation}
              <div className="payment-buttons">
                <button onClick={handleRealPayment} disabled={!isValid}>💳 Pay with PayFast</button>
                <button onClick={handleMockPayment} disabled={!isValid}>🧪 Mock Payment</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
