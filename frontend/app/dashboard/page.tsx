'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { PropertyForm } from '@/components/PropertyForm';
import { InvestmentForm } from '@/components/InvestmentForm';
import { Button } from '@/components/ui/Button';

export default function Dashboard() {
  const router = useRouter();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [user, setUser] = useState<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [properties, setProperties] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [investments, setInvestments] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [paymentHistory, setPaymentHistory] = useState<Record<number, any[]>>({});
  const [activeTab, setActiveTab] = useState<'homes' | 'investments'>('homes');



  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth/login');
      return;
    }

    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    fetchData();
  }, [router]);

  const fetchData = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const propsRes = await fetch('http://localhost:8000/properties', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (propsRes.ok) {
        const data = await propsRes.json();
        setProperties(data);
      }

      const invRes = await fetch('http://localhost:8000/investments', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (invRes.ok) {
        const data = await invRes.json();
        setInvestments(data);

        // Fetch payment history for related properties
        const history: any = {};
        for (const inv of data) {
          if (inv.allocations) {
            for (const alloc of inv.allocations) {
              if (alloc.property) {
                try {
                  const payRes = await fetch(`http://localhost:8000/properties/${alloc.property.id}/payments`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                  });
                  if (payRes.ok) {
                    history[alloc.property.id] = await payRes.json();
                  }
                } catch (e) {
                  console.error("Failed to fetch history", e);
                }
              }
            }
          }
        }
        setPaymentHistory(prev => ({ ...prev, ...history }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePayRent = async (propertyId: number, amount: number) => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:8000/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          amount: Number(amount),
          type: 'RENT',
          propertyId: propertyId // Assuming backend supports this or I need to add it
        }),
      });

      if (res.ok) {
        alert('Rent payment successful!');
        fetchData();
      } else {
        const data = await res.json();
        alert(data.message || 'Payment failed.');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('An error occurred during payment.');
    }
  };

  const handlePayContribution = async (amount: number) => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:8000/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          amount: Number(amount),
          type: 'INVESTMENT'
        }),
      });

      if (res.ok) {
        alert('Contribution payment successful!');
        fetchData();
      } else {
        alert('Payment failed.');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('An error occurred during payment.');
    }
  };



  if (!user) return null;

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
        <div className="flex gap-2">
          <Button
            variant={activeTab === 'homes' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('homes')}
          >
            My Homes
          </Button>
          <Button
            variant={activeTab === 'investments' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('investments')}
          >
            My Investments
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {activeTab === 'homes' ? (
            <>
              <h2 className="text-xl font-semibold">Your Property Requests</h2>
              {properties.length === 0 ? (
                <p className="text-gray-500">No properties requested yet.</p>
              ) : (
                properties.map((prop) => (
                  <Card key={prop.id}>
                    <CardHeader>
                      <CardTitle>{prop.address}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Price</p>
                          <p className="font-medium">${prop.price}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Status</p>
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${prop.status === 'verified' ? 'bg-green-100 text-green-800' :
                            prop.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                            {prop.status.toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="text-gray-500">Realtor License</p>
                          <p className="font-medium">{prop.realtorLicense}</p>
                        </div>
                        {prop.monthlyPayment && (
                          <div>
                            <p className="text-gray-500">Est. Monthly Payment</p>
                            <p className="font-medium">${Number(prop.monthlyPayment).toFixed(2)}</p>
                          </div>
                        )}
                      </div>

                      {prop.status === 'waiting_for_advance' && (
                        <div className="mt-4 border-t pt-4">
                          <p className="text-amber-600 font-medium mb-2">Advance Payment Required</p>
                          <p className="text-sm text-gray-600 mb-2">
                            Based on your credit verification, an advance payment of <strong>{prop.advancePaymentMonths} months</strong> rent is required.
                          </p>
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-lg">
                              ${(Number(prop.monthlyPayment) * Number(prop.advancePaymentMonths)).toFixed(2)}
                            </p>
                            <Button
                              size="sm"
                              onClick={() => handlePayRent(prop.id, Number(prop.monthlyPayment) * Number(prop.advancePaymentMonths))}
                            >
                              Pay Advance (PayPal)
                            </Button>
                          </div>
                        </div>
                      )}

                      {prop.status === 'verified' && (
                        <div className="flex flex-col gap-2 mt-4 border-t pt-4">
                          <div className="flex items-center gap-2">
                            <div className="relative">
                              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                              <input
                                type="number"
                                placeholder={prop.monthlyPayment.toString()}
                                className="h-9 w-24 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 pl-6"
                                id={`rent-input-${prop.id}`}
                              />
                            </div>

                            <Button
                              size="sm"
                              onClick={() => {
                                const input = document.getElementById(`rent-input-${prop.id}`) as HTMLInputElement;
                                const amount = input.value ? parseFloat(input.value) : Number(prop.monthlyPayment);
                                if (amount < Number(prop.monthlyPayment)) {
                                  alert(`Payment Rejected. You cannot pay less than the monthly payment of $${Number(prop.monthlyPayment).toFixed(2)}`);
                                  return;
                                }
                                handlePayRent(prop.id, amount);
                              }}
                            >
                              Pay Rent (PayPal)
                            </Button>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </>
          ) : (
            <>
              <h2 className="text-xl font-semibold">Your Investments</h2>
              {investments.length === 0 ? (
                <p className="text-gray-500">No investments yet.</p>
              ) : (
                investments.map((inv) => (
                  <Card key={inv.id}>
                    <CardHeader>
                      <CardTitle>Investment #{inv.id}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        {/* ... Existing Fields ... */}
                        <div>
                          <p className="text-gray-500">Total Committed</p>
                          <p className="font-medium">${inv.totalCommittedAmount}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Monthly Contribution</p>
                          <p className="font-medium">${Number(inv.monthlyContributionAmount).toFixed(2)}</p>
                        </div>
                        {inv.property && (
                          <div className="col-span-2 mt-2 pt-2 border-t">
                            <p className="font-semibold text-amber-600 mb-1">Assigned Property</p>
                            <p className="font-medium">{inv.property.address}</p>
                            <p className="text-xs text-gray-500">Status: <span className="capitalize">{inv.property.status}</span></p>
                            {inv.property.totalPaidAmount > 0 && (
                              <p className="text-xs text-green-600">Owner Paid: ${inv.property.totalPaidAmount}</p>
                            )}

                            {/* Payment History View */}
                            <div className="mt-3">
                              <p className="text-xs font-semibold text-gray-700 mb-1">Owner Payment History</p>
                              {paymentHistory[inv.property.id] ? (
                                paymentHistory[inv.property.id].length > 0 ? (
                                  <div className="max-h-32 overflow-y-auto border rounded text-xs">
                                    <table className="w-full text-left">
                                      <thead>
                                        <tr className="bg-gray-100">
                                          <th className="p-1">Date</th>
                                          <th className="p-1">Amount</th>
                                          <th className="p-1">Status</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {paymentHistory[inv.property.id].map((pay: any) => (
                                          <tr key={pay.id} className="border-t">
                                            <td className="p-1">{new Date(pay.createdAt).toLocaleDateString()}</td>
                                            <td className="p-1">${Number(pay.amount).toFixed(2)}</td>
                                            <td className="p-1 capitalize">{pay.status}</td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                ) : (
                                  <p className="text-xs text-gray-500 italic">No payments recorded yet.</p>
                                )
                              ) : (
                                <p className="text-xs text-gray-400">Loading history...</p>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                      {inv.type !== 'one_time' && (
                        <div className="mt-4">
                          <Button size="sm" onClick={() => handlePayContribution(inv.monthlyContributionAmount)}>
                            Pay Contribution (PayPal)
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </>
          )}
        </div>

        <div>
          {activeTab === 'homes' ? (
            <PropertyForm onSuccess={fetchData} />
          ) : (
            <InvestmentForm onSuccess={fetchData} />
          )}
        </div>
      </div>

    </div >
  );
}
