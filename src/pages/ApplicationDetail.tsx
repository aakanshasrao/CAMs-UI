import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Building2, 
  FileText, 
  IndianRupee, 
  CheckCircle, 
  XCircle, 
  Clock,
  Download,
  Eye,
  Briefcase
} from 'lucide-react';
import { mockApplications } from '../data/mockData';
import { formatCurrency, formatLakhs, cn } from '../lib/utils';
import { StatusBadge } from '../components/StatusBadge';

import { CreditAssessmentMemo } from '../components/CreditAssessmentMemo';

export function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'cam' | 'financials' | 'documents'>('overview');

  const application = mockApplications.find(app => app.id === id);

  if (!application) {
    return <div className="p-8 text-center">Application not found</div>;
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'cam', label: 'CAM', icon: FileText },
    { id: 'financials', label: 'Financials', icon: IndianRupee },
    { id: 'documents', label: 'Documents', icon: Briefcase },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{application.customer.businessName}</h1>
            <StatusBadge status={application.status} />
          </div>
          <p className="text-gray-500 text-sm mt-1">Application ID: {application.id} • Submitted on {application.applicationDate}</p>
        </div>
        <div className="ml-auto flex gap-3">
          <button className="px-4 py-2 border border-red-200 text-red-700 bg-red-50 hover:bg-red-100 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
            <XCircle size={16} /> Reject
          </button>
          <button className="px-4 py-2 border border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
            <Clock size={16} /> Request Info
          </button>
          <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm">
            <CheckCircle size={16} /> Approve Loan
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "pb-4 px-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2",
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              )}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeTab === 'overview' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Building2 size={20} className="text-gray-400" />
                  Business Details
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-500">Legal Name</p>
                    <p className="font-medium text-gray-900 mt-1">{application.customer.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Entity Type</p>
                    <p className="font-medium text-gray-900 mt-1">{application.customer.businessType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Industry</p>
                    <p className="font-medium text-gray-900 mt-1">{application.customer.industry}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Years in Business</p>
                    <p className="font-medium text-gray-900 mt-1">{application.customer.yearsInBusiness} Years</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">GST Number</p>
                    <p className="font-medium text-gray-900 mt-1 font-mono">{application.customer.gstNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">PAN Number</p>
                    <p className="font-medium text-gray-900 mt-1 font-mono">{application.customer.panNumber}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Loan Request Details</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-500">Amount Requested</p>
                    <p className="text-2xl font-bold text-blue-600 mt-1">{formatLakhs(application.amountRequested)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Purpose</p>
                    <p className="font-medium text-gray-900 mt-1">{application.purpose}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Info</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                      <span className="text-xs font-bold">@</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <a href={`mailto:${application.customer.contactEmail}`} className="text-sm font-medium text-blue-600 hover:underline">
                        {application.customer.contactEmail}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-600 shrink-0">
                      <span className="text-xs font-bold">Ph</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="text-sm font-medium text-gray-900">{application.customer.contactPhone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 shrink-0">
                      <span className="text-xs font-bold">Loc</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="text-sm font-medium text-gray-900">{application.customer.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h3 className="text-sm font-bold text-blue-900 mb-2">RM Notes</h3>
                <div className="space-y-2">
                  {application.notes.length > 0 ? (
                    application.notes.map((note, i) => (
                      <div key={i} className="bg-white p-3 rounded-lg text-sm text-gray-700 shadow-sm border border-blue-100">
                        {note}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-blue-700 italic">No notes added yet.</p>
                  )}
                  <button className="w-full mt-2 text-xs font-medium text-blue-700 hover:text-blue-800 text-left">
                    + Add Note
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'cam' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <CreditAssessmentMemo />
          </motion.div>
        )}

        {activeTab === 'financials' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Key Financial Metrics</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-500">Annual Turnover</span>
                    <span className="font-bold text-gray-900">{formatLakhs(application.financials.turnover)}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-500">Profit After Tax</span>
                    <span className="font-bold text-gray-900">{formatLakhs(application.financials.profitAfterTax)}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-500">Existing Loans</span>
                    <span className="font-bold text-gray-900">{formatLakhs(application.financials.existingLoans)}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-orange-400 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke={application.financials.creditScore > 750 ? "#22C55E" : "#EAB308"}
                    strokeWidth="3"
                    strokeDasharray={`${(application.financials.creditScore / 900) * 100}, 100`}
                    className="animate-[spin_1s_ease-out_reverse]"
                  />
                </svg>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="text-3xl font-bold text-gray-900">{application.financials.creditScore}</span>
                  <p className="text-xs text-gray-500 mt-1">CIBIL Score</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-gray-600 max-w-xs">
                {application.financials.creditScore > 750 
                  ? "Excellent credit history. Low risk profile." 
                  : "Good credit history. Moderate risk profile."}
              </p>
            </div>
          </motion.div>
        )}

        {activeTab === 'documents' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
          >
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 font-medium">
                <tr>
                  <th className="px-6 py-4">Document Name</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Upload Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {application.documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-2">
                      <FileText size={16} className="text-gray-400" />
                      {doc.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{doc.type}</td>
                    <td className="px-6 py-4 text-gray-500">{doc.uploadDate}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium",
                        doc.status === 'Verified' ? "bg-green-100 text-green-700" :
                        doc.status === 'Pending' ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                      )}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-blue-600 transition-colors" title="View">
                          <Eye size={16} />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-blue-600 transition-colors" title="Download">
                          <Download size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {application.documents.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                      No documents uploaded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </motion.div>
        )}
      </div>
    </div>
  );
}
