// LandlordDashboard.js
"use client";
import React, { useState } from "react";
import {
  Home,
  DollarSign,
  Users,
  FileDown,
  Bell,
  User,
  Calendar,
  BarChart3
} from "lucide-react";

const LandlordDashboard = () => {
  const [showExportMessage, setShowExportMessage] = useState(false);

  const properties = [
    {
      name: "Greenwood Villas",
      units: 10,
      occupied: 8,
      rentReceived: 800000,
      rentDue: 200000,
    },
    {
      name: "Hillview Apartments",
      units: 5,
      occupied: 5,
      rentReceived: 500000,
      rentDue: 0,
    },
  ];

  const exportFinancialReport = () => {
    const header = "Property,Units,Occupied,RentReceived,RentDue\n";
    const rows = properties
      .map(
        (p) => `${p.name},${p.units},${p.occupied},${p.rentReceived},${p.rentDue}`
      )
      .join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "financial_summary.csv";
    a.click();
    setShowExportMessage(true);
    setTimeout(() => setShowExportMessage(false), 3000);
  };

  const getTotalIncome = () =>
    properties.reduce((sum, p) => sum + p.rentReceived, 0);

  const getMonthlyOverview = () =>
    properties.map((p) => ({
      name: p.name,
      income: p.rentReceived,
      due: p.rentDue,
      occupancy: `${p.occupied}/${p.units}`,
    }));

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="flex items-center">
            <Home className="h-8 w-8 text-black mr-3" />
            <h1 className="text-xl font-bold text-black">Landlord Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Bell className="h-6 w-6 text-gray-600 hover:text-black cursor-pointer" />
            <div className="flex items-center space-x-2">
              <User className="h-8 w-8 p-1 bg-gray-200  text-black rounded-full" />
              <span className="text-sm text-black font-medium">Brenda Wairimu</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-black mb-2">Your Properties</h2>
          <p className="text-gray-600">
            Overview of your rental portfolio including revenue and occupancy
            insights.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {properties.map((p, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-lg shadow border space-y-4"
            >
              <h3 className="text-lg font-bold text-black">{p.name}</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-black" />
                  <span className="text-black">Units: {p.units}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-black" />
                  <span className="text-black">Occupied: {p.occupied}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-black">Received: KES {p.rentReceived.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  
                  <span className="text-black">Due: KES {p.rentDue.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-lg shadow border mb-8">
          <h3 className="text-lg font-bold text-black mb-4">Monthly Overview</h3>
          <div className="space-y-3">
            {getMonthlyOverview().map((item, i) => (
              <div
                key={i}
                className="flex justify-between border-b py-2 text-sm text-gray-700"
              >
                <span>{item.name}</span>
                <span>Income: KES {item.income.toLocaleString()}</span>
                <span>Due: KES {item.due.toLocaleString()}</span>
                <span>Occupancy: {item.occupancy}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-lg font-semibold text-black">
              Total Rent Received:
            </h4>
            <p className="text-xl text-green-600 font-bold">
              KES {getTotalIncome().toLocaleString()}
            </p>
          </div>
          <button
            onClick={exportFinancialReport}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 flex items-center"
          >
            <FileDown className="w-4 h-4 mr-2" /> Export Financial Report
          </button>
        </div>

        {showExportMessage && (
          <div className="mt-4 text-sm text-green-600">
            Financial report downloaded successfully.
          </div>
        )}
      </main>
    </div>
  );
};

export default LandlordDashboard;