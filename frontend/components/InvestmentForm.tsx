"use client";

import { useState } from "react";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";

export const InvestmentForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"one_time" | "monthly">("monthly");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8000/investments/commit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ totalAmount: Number(amount), type }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to commit investment");
      }

      setAmount("");
      onSuccess();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Make an Investment</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Investment Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as "one_time" | "monthly")}
              className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="monthly">Monthly (1.25x Return)</option>
              <option value="one_time">One-time (1.5x Return)</option>
            </select>
          </div>
          <Input
            label="Total Commitment Amount ($)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
          <p className="text-sm text-gray-500">
            {type === "monthly"
              ? "Your monthly contribution will be calculated based on this amount over 10 years."
              : "You will pay this full amount upfront for a guaranteed 1.5x return in 10 years."}
          </p>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit">Commit Funds</Button>
        </form>
      </CardContent>
    </Card>
  );
};
