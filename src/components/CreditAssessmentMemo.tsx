import React, { useState } from 'react';
import { cn } from '../lib/utils';
import { ChevronRight, FileText, AlertTriangle, TrendingUp, ShieldAlert, User } from 'lucide-react';

type Section = {
  id: string;
  title: string;
  icon?: React.ElementType;
  subSections?: { id: string; title: string }[];
};

const sections: Section[] = [
  {
    id: 'borrower-profile',
    title: 'Borrower Profile',
    icon: User,
    subSections: [
      { id: 'executive-summary', title: 'Executive Summary' },
      { id: 'promoter', title: 'Promoter' },
      { id: 'business', title: 'Business' },
      { id: 'financial-profile', title: 'Financial Profile' },
      { id: 'rating', title: 'Rating' },
    ]
  },
  {
    id: 'proposal-summary',
    title: 'Proposal Summary',
    icon: FileText,
    subSections: [
      { id: 'facility-details', title: 'Facility Details' },
    ]
  },
  {
    id: 'risk-analysis',
    title: 'Risk Analysis',
    icon: ShieldAlert,
    subSections: [
      { id: 'swot', title: 'SWOT' },
      { id: 'business-analysis', title: 'Business Analysis' }, // Parent of Business & Industry Analysis? Request says "Business Analysis" -> "Business", "Industry Analysis"
    ]
  },
  {
    id: 'financials-analysis',
    title: 'Financials Analysis',
    icon: TrendingUp,
    subSections: [
      { id: 'financial-commentary', title: 'Financial Commentary' },
      { id: 'forensics', title: 'Forensics' },
      { id: 'earnings-call', title: 'Earnings Call Analysis' },
    ]
  },
  {
    id: 'non-compliances',
    title: 'Non-compliances',
    icon: AlertTriangle,
    subSections: [
      { id: 'nc-financial', title: 'Financial' },
    ]
  }
];

// Refined structure for Risk Analysis based on "Business Analysis -> Business, Industry Analysis"
// The user prompt was:
// Risk Analysis 
// SWOT
// Business Analysis
// Business 
// Industry Analysis
//
// It seems "Business" and "Industry Analysis" are under "Business Analysis".
// Let's adjust the data structure to support 3 levels if needed, or just flatten it for the sidebar.
// Flattening for sidebar is easier: "Business Analysis - Business", "Business Analysis - Industry"
// Or just "Business Analysis" and have tabs inside.
// Let's stick to the list provided.

export function CreditAssessmentMemo() {
  const [activeSection, setActiveSection] = useState('executive-summary');

  const renderContent = () => {
    switch (activeSection) {
      case 'executive-summary':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Executive Summary</h3>
            <textarea className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Enter executive summary..." />
          </div>
        );
      case 'promoter':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Promoter Details</h3>
            <textarea className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Enter promoter background..." />
          </div>
        );
      case 'facility-details':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Facility Details</h3>
             <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3">Facility</th>
                    <th className="px-4 py-3 text-right">Existing</th>
                    <th className="px-4 py-3 text-right">Proposed</th>
                    <th className="px-4 py-3 text-right">Tenor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3">Cash Credit</td>
                    <td className="px-4 py-3 text-right">5.00 Cr</td>
                    <td className="px-4 py-3 text-right">7.00 Cr</td>
                    <td className="px-4 py-3 text-right">12 Months</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Term Loan</td>
                    <td className="px-4 py-3 text-right">2.00 Cr</td>
                    <td className="px-4 py-3 text-right">2.00 Cr</td>
                    <td className="px-4 py-3 text-right">60 Months</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'swot':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900">SWOT Analysis</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 border border-green-100 rounded-lg">
                <h4 className="font-bold text-green-800 mb-2">Strengths</h4>
                <textarea className="w-full h-24 bg-white border border-green-200 rounded p-2 text-sm" placeholder="List strengths..." />
              </div>
              <div className="p-4 bg-red-50 border border-red-100 rounded-lg">
                <h4 className="font-bold text-red-800 mb-2">Weaknesses</h4>
                <textarea className="w-full h-24 bg-white border border-red-200 rounded p-2 text-sm" placeholder="List weaknesses..." />
              </div>
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-2">Opportunities</h4>
                <textarea className="w-full h-24 bg-white border border-blue-200 rounded p-2 text-sm" placeholder="List opportunities..." />
              </div>
              <div className="p-4 bg-orange-50 border border-orange-100 rounded-lg">
                <h4 className="font-bold text-orange-800 mb-2">Threats</h4>
                <textarea className="w-full h-24 bg-white border border-orange-200 rounded p-2 text-sm" placeholder="List threats..." />
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 capitalize">{activeSection.replace(/-/g, ' ')}</h3>
            <div className="p-8 border-2 border-dashed border-gray-200 rounded-lg text-center text-gray-400">
              Content for {activeSection.replace(/-/g, ' ')} goes here
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex bg-white rounded-xl border border-gray-200 shadow-sm min-h-[600px]">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-200 bg-gray-50 p-4 shrink-0">
        <div className="space-y-6">
          {sections.map((section) => (
            <div key={section.id}>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 px-2">
                {section.icon && <section.icon size={12} />}
                {section.title}
              </div>
              <div className="space-y-1">
                {section.subSections?.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => setActiveSection(sub.id)}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between group",
                      activeSection === sub.id
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    )}
                  >
                    {sub.title}
                    {activeSection === sub.id && <ChevronRight size={14} />}
                  </button>
                ))}
                {/* Handle nested Business Analysis structure specifically if needed, 
                    but for now assuming flat list under Risk Analysis is acceptable based on UI patterns */}
                {section.id === 'risk-analysis' && (
                   <>
                     <button
                        onClick={() => setActiveSection('business-analysis-business')}
                        className={cn(
                          "w-full text-left pl-6 pr-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between",
                          activeSection === 'business-analysis-business'
                            ? "bg-white text-blue-600 shadow-sm"
                            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                        )}
                      >
                        Business
                         {activeSection === 'business-analysis-business' && <ChevronRight size={14} />}
                      </button>
                      <button
                        onClick={() => setActiveSection('business-analysis-industry')}
                        className={cn(
                          "w-full text-left pl-6 pr-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between",
                          activeSection === 'business-analysis-industry'
                            ? "bg-white text-blue-600 shadow-sm"
                            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                        )}
                      >
                        Industry Analysis
                         {activeSection === 'business-analysis-industry' && <ChevronRight size={14} />}
                      </button>
                   </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-8 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
}
