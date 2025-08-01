// AgentDashboard.js
"use client";
import React, { useState } from "react";
import {
  Home,
  User,
  FileText,
  AlertTriangle,
  Mail,
  Phone,
  Download,
  Upload,
  Eye,
  PlusCircle,
  Settings,
  Bell,
  FileDown,
  Search
} from "lucide-react";

const AgentDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddTenantModal, setShowAddTenantModal] = useState(false);

  const properties = [
    {
      name: "Woodley Heights",
      tenants: [
        {
          name: "Alice Mburu",
          contact: "alice@example.com",
          phone: "0711223344",
          unit: "Apt 1A",
          arrears: 0,
        },
        {
          name: "Brian Otieno",
          contact: "brian@example.com",
          phone: "0712334455",
          unit: "Apt 1B",
          arrears: 3000,
        },
      ],
      documents: [
        { name: "Alice Agreement.pdf", status: "Sent" },
        { name: "Brian Agreement.pdf", status: "Uploaded" },
      ],
      damages: [
        {
          unit: "Apt 1B",
          type: "Water Leak",
          status: "Pending",
          reportedBy: "Brian Otieno",
        },
      ],
    },
  ];

  const exportCSV = (tenants) => {
    const header = "Name,Contact,Phone,Unit,Arrears\n";
    const rows = tenants
      .map(t => `${t.name},${t.contact},${t.phone},${t.unit},${t.arrears}`)
      .join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tenants.csv";
    a.click();
  };

  const filteredTenants = (tenants) => {
    return tenants.filter(t =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.unit.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const AddTenantModal = () => (
    <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <h2 className="text-lg font-bold mb-4 text-black">Add New Tenant</h2>
        <form className="space-y-4">
          <input type="text" placeholder="Full Name" className="w-full text-black border p-2 rounded" />
          <input type="email" placeholder="Email" className="w-full border p-2 text-black rounded" />
          <input type="tel" placeholder="Phone" className="w-full border p-2 rounded text-black" />
          <input type="text" placeholder="Unit Number" className="w-full border p-2 rounded text-black" />
          <div className="flex justify-end gap-3">
            <button onClick={() => setShowAddTenantModal(false)} className="bg-gray-200 text-gray-800 px-4 py-2 rounded">Cancel</button>
            <button type="submit" className="bg-black text-white px-4 py-2 rounded">Add Tenant</button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="flex items-center">
            <Home className="h-8 w-8 text-black mr-3" />
            <h1 className="text-xl font-bold text-black">Agent Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Bell className="h-6 w-6 text-gray-600 hover:text-black cursor-pointer" />
            <Settings className="h-6 w-6 text-gray-600 hover:text-black cursor-pointer" />
            <div className="flex items-center space-x-2">
              <User className="h-8 w-8 p-1 bg-gray-200 text-black rounded-full" />
              <span className="text-sm  text-black font-medium">Thiomi Kamura</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {properties.map((property, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow border">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-black">{property.name}</h2>
              <div className="flex gap-3">
                <button
                  className="text-sm text-green-700 hover:underline flex items-center"
                  onClick={() => exportCSV(property.tenants)}
                >
                  <FileDown className="w-4 h-4 mr-1" /> Export Tenants
                </button>
                <button
                  className="text-sm text-blue-700 hover:underline flex items-center"
                  onClick={() => setShowAddTenantModal(true)}
                >
                  <PlusCircle className="w-4 h-4 mr-1" /> Add Tenant
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-green-50 border border-green-200 rounded p-4">
                <p className="text-sm text-gray-500">Total Units</p>
                <p className="text-xl font-bold text-green-800">{property.tenants.length}</p>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded p-4">
                <p className="text-sm text-gray-500">Total Arrears</p>
                <p className="text-xl font-bold text-yellow-800">
                  KES {property.tenants.reduce((sum, t) => sum + t.arrears, 0).toLocaleString()}
                </p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded p-4">
                <p className="text-sm text-gray-500">Documents</p>
                <p className="text-xl font-bold text-blue-800">{property.documents.length}</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Search className="w-4 h-4 text-black" />
                <input
                  type="text"
                  placeholder="Search tenants by name or unit..."
                  className="border p-2 text-black rounded w-full max-w-md"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                {filteredTenants(property.tenants).map((tenant, tIdx) => (
                  <div
                    key={tIdx}
                    className="flex justify-between items-center p-4 bg-gray-50 rounded border"
                  >
                    <div>
                      <p className="font-medium text-black">{tenant.name}</p>
                      <p className="text-sm text-gray-500">{tenant.unit}</p>
                    </div>
                    <div className="text-sm text-gray-500 flex flex-col items-end">
                      <span>
                        <Mail className="inline w-4 h-4 mr-1" /> {tenant.contact}
                      </span>
                      <span>
                        <Phone className="inline w-4 h-4 mr-1" /> {tenant.phone}
                      </span>
                      <span
                        className={`font-semibold ${
                          tenant.arrears > 0 ? "text-red-600" : "text-green-600"
                        }`}
                      >
                        Arrears: KES {tenant.arrears.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </main>

      {showAddTenantModal && <AddTenantModal />}
    </div>
  );
};

export default AgentDashboard;
