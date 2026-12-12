import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { API_BASE } from "../socket";
import Spinner from "./Spinner";

const PortfolioChart = ({ currentValue }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API_BASE}/portfolio/history`)
      .then((res) => {
        setHistory(Array.isArray(res.data) ? res.data : []);
        setError("");
      })
      .catch((err) => {
        console.error("Failed to load portfolio history:", err);
        setError("Unable to load portfolio history.");
      })
      .finally(() => setLoading(false));
  }, []);

  // Keep today's point synced with live currentValue when available
  const chartData =
    history.length > 0 && currentValue > 0
      ? history.map((point, idx) =>
          idx === history.length - 1
            ? { ...point, value: Number(currentValue.toFixed(2)) }
            : point
        )
      : history;

  const formatYAxis = (val) => {
    if (Math.abs(val) >= 1000) return `₹${(val / 1000).toFixed(1)}k`;
    return `₹${val}`;
  };

  const formatTooltip = (val) => [
    `₹${Number(val).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`,
    "Portfolio Value",
  ];

  return (
    <div className="section">
      <span>
        <p>Portfolio Value (Last 30 Days)</p>
      </span>

      {loading && <Spinner />}
      {!loading && error && <p className="error">{error}</p>}

      {!loading && !error && chartData.length > 0 && (
        <div style={{ width: "100%", height: 240, marginTop: "12px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: "#888" }}
                interval="preserveStartEnd"
                minTickGap={24}
              />
              <YAxis
                tickFormatter={formatYAxis}
                tick={{ fontSize: 11, fill: "#888" }}
                width={65}
                domain={["auto", "auto"]}
              />
              <Tooltip formatter={formatTooltip} />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#4184f3"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
      <hr className="divider" />
    </div>
  );
};

export default PortfolioChart;
