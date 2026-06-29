"use client";

import { useState, useEffect } from "react";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";

export const PropertyForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [address, setAddress] = useState("");
  const [price, setPrice] = useState("");
  const [realtorLicense, setRealtorLicense] = useState("");
  const [error, setError] = useState("");

  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [hasInvestments, setHasInvestments] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('http://localhost:8000/investments', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        const oneTime = data.filter((inv: any) => inv.type === 'one_time');
        setHasInvestments(oneTime.length >= 3);
      })
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!hasInvestments && !agreedToTerms) {
      setShowWarning(true);
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8000/properties", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ address, price: Number(price), realtorLicense }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to request property");
      }

      setAddress("");
      setPrice("");
      setRealtorLicense("");
      setAgreedToTerms(false);
      setShowWarning(false);
      onSuccess();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  if (showWarning && !hasInvestments) {
    return (
      <Card>
        <CardHeader><CardTitle className="text-red-600">Requirement Warning</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-red-50 p-4 rounded text-sm text-red-800 border border-red-200">
            <p className="font-bold mb-2">You do not meet the minimum investment criteria.</p>
            <p>To request a home purchase, you normally need 3 active one-time investments.</p>
            <p className="mt-2">
              We can proceed with your request, but you <strong>MUST</strong> complete 3 one-time investments within <strong>1 YEAR</strong>.
            </p>
            <p className="mt-2 font-bold uppercase">
              Failure to meet this requirement will result in forfeiture of the property and all payments made will NOT be refunded.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="agree"
              checked={agreedToTerms}
              onChange={e => setAgreedToTerms(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="agree" className="text-sm font-medium">
              I understand and agree to these terms.
            </label>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowWarning(false)}>Cancel</Button>
            <Button disabled={!agreedToTerms} onClick={handleSubmit}>Proceed with Request</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Request a Home</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Property Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
          <Input
            label="Price ($)"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <Input
            label="Realtor License Details"
            value={realtorLicense}
            onChange={(e) => setRealtorLicense(e.target.value)}
            required
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit">Submit Request</Button>
        </form>
      </CardContent>
    </Card>
  );
};
