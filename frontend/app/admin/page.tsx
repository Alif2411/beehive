"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function AdminDashboard() {
  const router = useRouter();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [properties, setProperties] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [investments, setInvestments] = useState<any[]>([]);
  const [selectedInvestment, setSelectedInvestment] = useState<number | null>(null);
  const [selectionMap, setSelectionMap] = useState<Record<number, number>>({});
  const [ratingMap, setRatingMap] = useState<Record<number, string>>({});


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/auth/login");
      return;
    }
    fetchProperties();
    fetchInvestments();
  }, [router]);

  const fetchProperties = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:8000/properties", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setProperties(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleVerify = async (id: number, price: number, rating: string) => {
    let months = 0;
    if (rating === 'excellent') months = 2; // Excellent/Very Good
    else if (rating === 'good') months = 3;
    else if (rating === 'fair') months = 5;
    else if (rating === 'poor') {
      alert("Application Rejected due to Poor Credit Score");
      return;
    }

    const token = localStorage.getItem("token");
    try {
      // Calculate monthly payment: (Price * 1.5) / 180
      const monthlyPayment = (price * 1.5) / 180;

      const res = await fetch(`http://localhost:8000/properties/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: months > 0 ? "waiting_for_advance" : "verified",
          monthlyPayment: monthlyPayment,
          advancePaymentMonths: months
        }),
      });

      if (res.ok) {
        alert("Property Verified Successfully");
        fetchProperties();
      } else {
        const error = await res.json();
        alert(`Verification Failed: ${error.message}`);
      }
    } catch (err) {
      console.error(err);
      alert("Verification Failed");
    }
  };

  const fetchInvestments = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:8000/investments/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setInvestments(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAllocate = async (investmentId: number, propertyId: number, amount: number) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://localhost:8000/investments/${investmentId}/allocate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ propertyId, amount }),
      });

      if (res.ok) {
        alert("Funds allocated successfully");
        fetchProperties(); // Refresh to update funded amounts
        fetchInvestments(); // Refresh to update unallocated amounts
        setSelectionMap(prev => {
          const next = { ...prev };
          delete next[investmentId];
          return next;
        });
        // Clear input
        const input = document.getElementById(`alloc-amount-${investmentId}`) as HTMLInputElement;
        if (input) input.value = '';
      } else {
        const err = await res.json();
        alert(`Allocation Failed: ${err.message}`);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to allocate funds");
    }
  };



  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Unallocated Funds</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${investments.reduce((total, inv) => {
                const allocated = inv.allocations ? inv.allocations.reduce((s: number, a: any) => s + Number(a.amount), 0) : 0;
                return total + (Number(inv.totalCommittedAmount) - allocated);
              }, 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Property Requests</h2>
        {properties.map((prop) => (
          <Card key={prop.id}>
            <CardHeader>
              <CardTitle>{prop.address}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                <div>
                  <p className="text-gray-500">Price</p>
                  <p className="font-medium">${prop.price}</p>
                </div>
                <div>
                  <p className="text-gray-500">Status</p>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${prop.status === "verified"
                      ? "bg-green-100 text-green-800"
                      : prop.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-800"
                      }`}
                  >
                    {prop.status.toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-gray-500">Realtor License</p>
                  <p className="font-medium">{prop.realtorLicense}</p>
                </div>
                <div>
                  <p className="text-gray-500">User ID</p>
                  <p className="font-medium">{prop.userId}</p>
                </div>
              </div>

              {prop.user && (
                <div className="bg-gray-50 p-3 rounded-md mb-4 text-sm border">
                  <p className="font-semibold text-gray-700 mb-2">Requester Details</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-gray-500 block text-xs">Name</span>
                      <span className="font-medium">{prop.user.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-xs">Legal Name</span>
                      <span className="font-medium">{prop.user.legalName || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-xs">SSN</span>
                      <span className="font-medium">{prop.user.ssn || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-xs">DOB</span>
                      <span className="font-medium">{prop.user.dob || 'N/A'}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-500 block text-xs">Current Address</span>
                      <span className="font-medium">{prop.user.currentAddress || 'N/A'}</span>
                    </div>
                  </div>
                </div>
              )}

              {prop.status === "pending" && (
                <div className="flex gap-2 items-center">
                  <select
                    className="h-9 rounded-md border border-gray-300 bg-white px-3 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-600"
                    value={ratingMap[prop.id] || "excellent"}
                    onChange={(e) => setRatingMap(prev => ({ ...prev, [prop.id]: e.target.value }))}
                  >
                    <option value="excellent">Excellent/Very Good (2 Mo)</option>
                    <option value="good">Good (3 Mo)</option>
                    <option value="fair">Fair (5 Mo)</option>
                    <option value="poor">Poor (Reject)</option>
                  </select>
                  <Button onClick={() => {
                    const rating = ratingMap[prop.id] || "excellent";
                    handleVerify(prop.id, prop.price, rating);
                  }}>
                    Verify & Approve
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-6 mt-10">
        <h2 className="text-xl font-semibold">Manage Investments</h2>
        {investments.map((inv) => {
          const totalAllocated = inv.allocations ? inv.allocations.reduce((sum: number, a: any) => sum + Number(a.amount), 0) : 0;
          const unallocated = Number(inv.totalCommittedAmount) - totalAllocated;

          return (
            <Card key={inv.id}>
              <CardHeader>
                <CardTitle>Investment #{inv.id}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <p className="text-gray-500">Total Committed</p>
                    <p className="font-medium">${inv.totalCommittedAmount}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Unallocated Funds</p>
                    <p className={`font-medium ${unallocated > 0 ? 'text-green-600' : 'text-gray-500'}`}>${unallocated.toFixed(2)}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-500 mb-1">Allocations</p>
                    {inv.allocations && inv.allocations.length > 0 ? (
                      <ul className="list-disc pl-5 space-y-1">
                        {inv.allocations.map((alloc: any) => (
                          <li key={alloc.id}>
                            {alloc.property?.address}: <strong>${alloc.amount}</strong>
                          </li>
                        ))}
                      </ul>
                    ) : <p className="text-gray-400 italic">No allocations yet</p>}
                  </div>
                </div>

                {unallocated > 0 && (
                  <div className="flex gap-2 items-center border-t pt-4">
                    <div className="flex flex-col gap-1 w-full max-w-xs">
                      <select
                        className="h-9 rounded-md border border-gray-300 bg-white px-3 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-600"
                        onChange={(e) => {
                          setSelectionMap(prev => ({ ...prev, [inv.id]: Number(e.target.value) }));
                          setRatingMap(prev => {
                            // Reset allocation amount input when property changes
                            const next = { ...prev };
                            delete next[inv.id]; // reusing ratingMap for amounts temporarily or add new state?
                            // Let's create new map for amounts
                            return next;
                          });
                        }}
                        value={selectionMap[inv.id] || ""}
                      >
                        <option value="">Select Property...</option>
                        {properties.filter(p => p.status === 'verified').map(p => {
                          const funded = p.allocations ? p.allocations.reduce((s: number, a: any) => s + Number(a.amount), 0) : 0;
                          const needed = Number(p.price) - funded;
                          if (needed <= 0) return null; // Fully funded
                          return <option key={p.id} value={p.id}>{p.address} (Need: ${needed})</option>
                        })}
                      </select>

                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                        <input
                          type="number"
                          className="h-9 w-full rounded-md border border-gray-300 bg-white pl-8 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                          placeholder="Amount"
                          // Using a new state for amounts would be cleaner. Let's assume allocationAmounts state
                          id={`alloc-amount-${inv.id}`}
                        />
                      </div>
                    </div>

                    <Button onClick={() => {
                      const propertyId = selectionMap[inv.id];
                      const input = document.getElementById(`alloc-amount-${inv.id}`) as HTMLInputElement;
                      const amount = Number(input.value);

                      if (!propertyId) return alert("Select a property");
                      if (!amount || amount <= 0) return alert("Enter valid amount");

                      // Validate max unallocated
                      if (amount > unallocated) return alert(`Exceeds unallocated funds ($${unallocated})`);

                      // Validate property need
                      const prop = properties.find(p => p.id === propertyId);
                      const funded = prop?.allocations ? prop.allocations.reduce((s: number, a: any) => s + Number(a.amount), 0) : 0;
                      const needed = Number(prop?.price) - funded;
                      if (amount > needed) return alert(`Exceeds property funding need ($${needed})`);

                      handleAllocate(inv.id, propertyId, amount);
                    }}>Allocate</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>


    </div>
  );
}
