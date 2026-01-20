import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Upload, X, FileText, Loader2, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { formatLakhs } from '../lib/utils';

export function NewApplication() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    entityName: '',
    entityType: 'Private Limited',
    isListed: false,
    cinId: '',
    contactPerson: '',
    creditAnalyst: ''
  });
  const [files, setFiles] = useState<{ file: File; type: string }[]>([]);
  const [isExtracting, setIsExtracting] = useState(false);
  const [isExtracted, setIsExtracted] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isExtracted) {
      // If already extracted, proceed to save/next step
      console.log('Form submitted:', { ...formData, files, extractedData });
      navigate('/');
      return;
    }

    // Simulate extraction process
    setIsExtracting(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock extracted data
    const mockFinancials = {
      years: ['FY 2023', 'FY 2024', 'FY 2025 (Proj)'],
      metrics: [
        { name: 'Revenue / Turnover', values: [50000000, 65000000, 80000000] },
        { name: 'EBITDA', values: [7500000, 10500000, 14000000] },
        { name: 'Profit After Tax (PAT)', values: [4000000, 5500000, 7200000] },
        { name: 'Net Worth', values: [12000000, 17500000, 24700000] },
        { name: 'Total Debt', values: [25000000, 22000000, 30000000] },
        { name: 'Current Ratio', values: [1.2, 1.4, 1.5], isRatio: true },
        { name: 'Debt/Equity Ratio', values: [2.1, 1.25, 1.2], isRatio: true },
      ]
    };

    setExtractedData(mockFinancials);
    setIsExtracting(false);
    setIsExtracted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).map(file => ({
        file,
        type: 'Annual Report' // Default type
      }));
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleFileTypeChange = (index: number, newType: string) => {
    setFiles(prev => prev.map((item, i) => i === index ? { ...item, type: newType } : item));
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full max-w-5xl pr-6">
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">New Application</h1>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm"
      >
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Entity Details Section */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Entity Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="entityName" className="block text-sm font-medium text-gray-700 mb-1">
                  Name of Entity <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="entityName"
                  name="entityName"
                  required
                  value={formData.entityName}
                  onChange={handleChange}
                  placeholder="e.g. TechSolutions India Pvt Ltd"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="entityType" className="block text-sm font-medium text-gray-700 mb-1">
                  Entity Type
                </label>
                <select
                  id="entityType"
                  name="entityType"
                  value={formData.entityType}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                >
                  <option value="Private Limited">Private Limited</option>
                  <option value="Public Limited">Public Limited</option>
                  <option value="Proprietorship">Proprietorship</option>
                  <option value="Partnership">Partnership</option>
                  <option value="LLP">LLP</option>
                </select>
              </div>

              <div className="flex items-center pt-8">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="isListed"
                    checked={formData.isListed}
                    onChange={handleChange}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Listed Entity</span>
                </label>
              </div>

              <div>
                <label htmlFor="cinId" className="block text-sm font-medium text-gray-700 mb-1">
                  CIN ID
                </label>
                <input
                  type="text"
                  id="cinId"
                  name="cinId"
                  value={formData.cinId}
                  onChange={handleChange}
                  placeholder="e.g. U12345MH2024PTC123456"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all uppercase"
                />
                <p className="text-xs text-gray-500 mt-1">Required for Pvt/Public Ltd.</p>
              </div>

              <div>
                <label htmlFor="contactPerson" className="block text-sm font-medium text-gray-700 mb-1">
                  Key Contact <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="contactPerson"
                  name="contactPerson"
                  required
                  value={formData.contactPerson}
                  onChange={handleChange}
                  placeholder="e.g. Rajesh Kumar"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="creditAnalyst" className="block text-sm font-medium text-gray-700 mb-1">
                  Credit Analyst
                </label>
                <input
                  type="text"
                  id="creditAnalyst"
                  name="creditAnalyst"
                  value={formData.creditAnalyst}
                  onChange={handleChange}
                  placeholder="e.g. Priya Singh"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Facility Details Section */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Facility Details</h2>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 min-w-[200px]">Facility Details</th>
                    <th className="px-4 py-3 text-right">Existing Limit</th>
                    <th className="px-4 py-3 text-right">Proposed Limit</th>
                    <th className="px-4 py-3 text-right">Net Change</th>
                    <th className="px-4 py-3 text-right">Outstanding Amount</th>
                    <th className="px-4 py-3 text-right">Irregularity Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { name: 'Secured Limits', indent: false, bold: false },
                    { name: 'Unsecured Limits', indent: false, bold: false },
                    { name: 'Total Credit Exposure', indent: true, bold: true },
                    { name: 'Other Limits (Not Exposure)', indent: false, bold: false },
                    { name: 'Total Sanctioned Limit', indent: true, bold: true }
                  ].map((row, index) => (
                    <tr key={index} className={row.bold ? "bg-gray-50 font-bold" : "bg-white"}>
                      <td className={`px-4 py-3 text-gray-900 ${row.indent ? 'pl-8' : ''}`}>{row.name}</td>
                      <td className="px-4 py-3">
                        <input type="number" className="w-full text-right bg-transparent border-none focus:ring-0 p-0" placeholder="0" />
                      </td>
                      <td className="px-4 py-3">
                        <input type="number" className="w-full text-right bg-transparent border-none focus:ring-0 p-0" placeholder="0" />
                      </td>
                      <td className="px-4 py-3 text-right text-gray-500">-</td>
                      <td className="px-4 py-3">
                        <input type="number" className="w-full text-right bg-transparent border-none focus:ring-0 p-0" placeholder="0" />
                      </td>
                      <td className="px-4 py-3">
                        <input type="number" className="w-full text-right bg-transparent border-none focus:ring-0 p-0" placeholder="0" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Documents Section */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Documents</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition-colors">
              <input
                type="file"
                id="documents"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="documents" className="cursor-pointer flex flex-col items-center gap-2">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
                  <Upload size={24} />
                </div>
                <span className="text-sm font-medium text-gray-900">Click to upload documents</span>
                <span className="text-xs text-gray-500">PDF, Excel, Word, or Images</span>
              </label>
            </div>

            {files.length > 0 && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {files.map((item, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 relative group">
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="absolute top-2 right-2 p-1 bg-white rounded-full text-gray-400 hover:text-red-500 shadow-sm opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <X size={14} />
                    </button>
                    
                    <div className="flex items-start gap-3 mb-3">
                      <div className="p-2 bg-white rounded-lg border border-gray-100">
                        <FileText size={24} className="text-blue-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate" title={item.file.name}>
                          {item.file.name}
                        </p>
                        <p className="text-xs text-gray-500">{(item.file.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Document Type</label>
                      <select
                        value={item.type}
                        onChange={(e) => handleFileTypeChange(index, e.target.value)}
                        className="w-full text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white"
                      >
                        <option value="Annual Report">Annual Report</option>
                        <option value="Quarterly Statements">Quarterly Statements</option>
                        <option value="Projections">Projections</option>
                        <option value="Project DPR">Project DPR</option>
                        <option value="Auditor's report">Auditor's report</option>
                        <option value="Board Resolution">Board Resolution</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Extracted Financials Section */}
          {isExtracted && extractedData && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
                <CheckCircle size={20} className="text-green-500" />
                Extracted Financials
              </h2>
              <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 min-w-[200px]">Parameter</th>
                      {extractedData.years.map((year: string) => (
                        <th key={year} className="px-6 py-3 text-right">{year}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {extractedData.metrics.map((metric: any, index: number) => (
                      <tr key={metric.name} className="hover:bg-gray-50">
                        <td className="px-6 py-3 font-medium text-gray-900">{metric.name}</td>
                        {metric.values.map((val: number, i: number) => (
                          <td key={i} className="px-6 py-3 text-right">
                            {metric.isRatio ? val.toFixed(2) : formatLakhs(val)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isExtracting}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2 shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isExtracting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Extracting...
                </>
              ) : isExtracted ? (
                <>
                  <Save size={18} />
                  Save Application
                </>
              ) : (
                <>
                  <FileText size={18} />
                  Extract Financials
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
