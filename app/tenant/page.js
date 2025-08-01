"use client"
import React, { useState } from 'react';
import { 
  Calendar, 
  CreditCard, 
  AlertTriangle, 
  Phone, 
  Mail, 
  DollarSign, 
  Home,
  Download,
  Bell,
  Settings,
  User,
  ChevronRight
} from 'lucide-react';

const TenantDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);

  // Sample data - in real app this would come from API
  const tenantData = {
    name: "John Kito",
    propertyAddress: "Woodley Drive, Apt 2B",
    leaseStart: "2024-01-15",
    leaseEnd: "2024-12-31",
    monthlyRent: 120000,
    totalPaid: 960000,
    arrears: 0,
    agentName: "Thiomi Kamura",
    agentPhone: "0712345678",
    agentEmail: "tkamura@propertymanagement.com"
  };

  const paymentHistory = [
    { date: "2024-07-01", amount: 120000, status: "Paid", method: "Mpesa" },
    { date: "2024-06-01", amount: 120000, status: "Paid", method: "Mpesa" },
    { date: "2024-05-01", amount: 120000, status: "Paid", method: "Mpesa" },
    { date: "2024-04-01", amount: 120000, status: "Paid", method: "Mpesa" },
    { date: "2024-03-01", amount: 120000, status: "Paid", method: "Mpesa" }
  ];

  const calculateMonthsRemaining = () => {
    const today = new Date();
    const endDate = new Date(tenantData.leaseEnd);
    const monthsDiff = (endDate.getFullYear() - today.getFullYear()) * 12 + 
                      (endDate.getMonth() - today.getMonth());
    return Math.max(0, monthsDiff);
  };

  const PaymentModal = () => (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg max-w-md w-full mx-4">
        <h3 className="text-xl font-bold mb-4 text-black">Make Payment</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-black font-medium mb-2">Amount</label>
            <input 
              type="number" 
              defaultValue={tenantData.monthlyRent}
              className="w-full p-3 border border-gray-300 text-black rounded-lg focus:ring-2 focus:ring-green-300"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-black">Phone Number</label>
            <input 
              type="text" 
              className="w-full p-3 border border-gray-300 text-black rounded-lg focus:ring-2 focus:ring-green-300"
            />
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowPaymentModal(false)}
              className="flex-1 py-3 px-4 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={() => setShowPaymentModal(false)}
              className="flex-1 py-3 px-4 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              Pay Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const IssueModal = () => (
    <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg max-w-md w-full mx-4">
        <h3 className="text-xl font-bold mb-4 text-black">Report Issue</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-black mb-2">Issue Type</label>
            <select className="w-full p-3 border border-gray-300 text-black rounded-lg focus:ring-2 focus:ring-green-300">
              <option>Maintenance Request</option>
              <option>Damage Report</option>
              <option>Noise Complaint</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-black font-medium mb-2">Description</label>
            <textarea 
              rows={4}
              className="w-full p-3 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-green-300"
              placeholder="Describe the issue in detail..."
            />
          </div>
          <div>
            <label className="block text-sm text-black font-medium mb-2">Priority</label>
            <select className="w-full p-3 border border-gray-300  text-black rounded-lg focus:ring-2 focus:ring-green-300">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Emergency</option>
            </select>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowIssueModal(false)}
              className="flex-1 py-3 px-4 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={() => setShowIssueModal(false)}
              className="flex-1 py-3 px-4 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              Submit Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Home className="h-8 w-8 text-black mr-3" />
              <h1 className="text-xl font-bold text-black">Tenant Portal</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Bell className="h-6 w-6 text-gray-600 hover:text-black cursor-pointer" />
              <Settings className="h-6 w-6 text-gray-600 hover:text-black cursor-pointer" />
              <div className="flex items-center space-x-2">
                <User className="h-8 w-8 p-1 text-black  bg-gray-200 rounded-full" />
                <span className="text-sm font-medium text-blue-950">{tenantData.name}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-black mb-2">Welcome back, {tenantData.name}!</h2>
          <p className="text-gray-600">{tenantData.propertyAddress}</p>
        </div>

        {/* Key Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Months Remaining</p>
                <p className="text-2xl font-bold text-black">6</p>
              </div>
              <Calendar className="h-8 w-8 text-gray-400" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Rent Paid</p>
                <p className="text-2xl font-bold text-black">KES {tenantData.totalPaid.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-gray-400" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rent Arrears</p>
                <p className={`text-2xl font-bold ${tenantData.arrears > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  KES {tenantData.arrears}
                </p>
              </div>
              {tenantData.arrears > 0 ? 
                <AlertTriangle className="h-8 w-8 text-red-400" /> :
                <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="h-4 w-4 bg-green-500 rounded-full"></div>
                </div>
              }
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Monthly Rent</p>
                <p className="text-2xl font-bold text-black">KES {tenantData.monthlyRent.toLocaleString('en-us')}</p>
              </div>
              <CreditCard className="h-8 w-8 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Lease Information */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-bold text-black mb-4">Lease Information</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Lease Start Date</span>
                  <span className="font-medium text-black">{new Date(tenantData.leaseStart).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Lease End Date</span>
                  <span className="font-medium text-black">{new Date(tenantData.leaseEnd).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-600">Tenancy Agreement</span>
                  <button className="flex items-center text-black hover:text-gray-600 transition-colors">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </button>
                </div>
              </div>
            </div>

            {/* Payment History */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-bold text-black mb-4">Payment History</h3>
              <div className="space-y-3">
                {paymentHistory.map((payment, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                    <div>
                      <p className="font-medium text-black">{new Date(payment.date).toLocaleDateString()}</p>
                      <p className="text-sm text-gray-600">{payment.method}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-black">KES {payment.amount.toLocaleString('en-us')}</p>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {payment.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-bold text-black mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => setShowPaymentModal(true)}
                  className="w-full flex items-center justify-between p-4 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center">
                    <CreditCard className="h-5 w-5 mr-3" />
                    <span>Make Payment</span>
                  </div>
                  <ChevronRight className="h-5 w-5" />
                </button>
                
                <button 
                  onClick={() => setShowIssueModal(true)}
                  className="w-full flex items-center justify-between p-4 bg-gray-100 text-black rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <div className="flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-3" />
                    <span>Report Issue</span>
                  </div>
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Agent Contact */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-bold text-black mb-4">Your Agent</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-medium text-black">{tenantData.agentName}</p>
                  <p className="text-sm text-gray-600">Property Manager</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 text-gray-400 mr-3" />
                    <span className="text-sm text-gray-600">{tenantData.agentPhone}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 text-gray-400 mr-3" />
                    <span className="text-sm text-gray-600">{tenantData.agentEmail}</span>
                  </div>
                </div>
                <button className="w-full mt-4 py-2 px-4 bg-green-100 text-green-800 rounded-lg hover:bg-green-200 transition-colors">
                  Contact Agent
                </button>
              </div>
            </div>

            {/* Rent Balance Card */}
            <div className={`p-6 rounded-lg shadow-sm border ${tenantData.arrears > 0 ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
              <h3 className="text-lg text-black font-bold mb-2">
                {tenantData.arrears > 0 ? 'Outstanding Balance' : 'Account Status'}
              </h3>
              {tenantData.arrears > 0 ? (
                <div>
                  <p className="text-2xl font-bold text-red-600 mb-2">${tenantData.arrears}</p>
                  <p className="text-sm text-red-700 mb-4">Please make payment as soon as possible</p>
                  <button 
                    onClick={() => setShowPaymentModal(true)}
                    className="w-full py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Pay Now
                  </button>
                </div>
              ) : (
                <div>
                  <p className="text-2xl font-bold text-green-600 mb-2">All Paid Up!</p>
                  <p className="text-sm text-green-700">Your account is in good standing</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showPaymentModal && <PaymentModal />}
      {showIssueModal && <IssueModal />}
    </div>
  );
};

export default TenantDashboard;