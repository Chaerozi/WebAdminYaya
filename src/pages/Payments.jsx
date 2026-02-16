import { useEffect, useState } from "react";
import PaymentsHeader from "../components/Payments/PaymentsHeaderSection";
import PaymentStats from "../components/Payments/PaymentStats";
import PaymentsTableSection from "../components/Payments/PaymentsTableSection";

export default function Payments() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/payments")
      .then((res) => res.json())
      .then((data) => setPayments(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="space-y-6">
      <PaymentsHeader />
      <PaymentStats data={payments} />
      <PaymentsTableSection data={payments} />
    </div>
  );
}
