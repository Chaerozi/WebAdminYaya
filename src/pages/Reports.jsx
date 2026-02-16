import { useState, useMemo } from "react";
import ReportsHeader from "../components/Reports/ReportsHeader";
import ReportsStats from "../components/Reports/ReportsStats";
import ReportsFilters from "../components/Reports/ReportsFilter";
import ReportsChart from "../components/Reports/ReportsChart";
import ReportsTable from "../components/Reports/ReportsTable";

/* ===== DUMMY DATA FORMAT SUDAH SESUAI MIDTRANS ===== */
const paymentsData = [
  {
    id: 1,
    created_at: "2024-10-01",
    student_name: "Aisha Zahra",
    program: "Kindergarten A",
    gross_amount: 1500000,
    transaction_status: "settlement",
    order_id: "ORD-1001",
    payment_type: "gopay",
  },
  {
    id: 2,
    created_at: "2024-10-03",
    student_name: "Muhammad Ali",
    program: "Playgroup",
    gross_amount: 1200000,
    transaction_status: "pending",
    order_id: "ORD-1002",
    payment_type: "bca",
  },
  {
    id: 3,
    created_at: "2024-10-05",
    student_name: "Fatima",
    program: "Kindergarten B",
    gross_amount: 1500000,
    transaction_status: "settlement",
    order_id: "ORD-1003",
    payment_type: "mandiri_va",
  },
];

export default function Reports() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  /* ===== FILTER BY DATE ===== */
  const filteredData = useMemo(() => {
    return paymentsData.filter((item) => {
      if (!startDate || !endDate) return true;

      return (
        item.created_at >= startDate &&
        item.created_at <= endDate
      );
    });
  }, [startDate, endDate]);

  /* ===== CALCULATE STATS ===== */
  const totalRevenue = filteredData
    .filter(
      (p) =>
        p.transaction_status === "settlement" ||
        p.transaction_status === "capture"
    )
    .reduce((acc, cur) => acc + (cur.gross_amount || 0), 0);

  const totalEnrollment = filteredData.length;

  const pendingPayments = filteredData.filter(
    (p) => p.transaction_status === "pending"
  ).length;

  return (
    <div className="space-y-8">

      <ReportsHeader data={filteredData} />

      <ReportsStats
        revenue={totalRevenue}
        enrollment={totalEnrollment}
        pending={pendingPayments}
      />

      <ReportsFilters
        startDate={startDate}
        endDate={endDate}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
      />

      <ReportsChart data={filteredData} />

      <ReportsTable data={filteredData} />

    </div>
  );
}
