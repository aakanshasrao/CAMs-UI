import { LoanApplication } from '../types';

export const mockApplications: LoanApplication[] = [
  {
    id: "APP-2024-001",
    applicationDate: "2024-03-10",
    amountRequested: 5000000, // 50 Lakhs
    purpose: "Working Capital Expansion",
    status: "Draft",
    customer: {
      id: "CUST-101",
      name: "Rajesh Kumar",
      businessName: "TechSolutions India Pvt Ltd",
      businessType: "Private Limited",
      industry: "IT Services",
      gstNumber: "27ABCDE1234F1Z5",
      panNumber: "ABCDE1234F",
      udyamNumber: "UDYAM-MH-01-0001234",
      location: "Pune, Maharashtra",
      yearsInBusiness: 5,
      contactEmail: "rajesh@techsolutions.in",
      contactPhone: "+91 98765 43210"
    },
    financials: {
      turnover: 25000000, // 2.5 Cr
      profitAfterTax: 4500000, // 45 L
      existingLoans: 1000000, // 10 L
      creditScore: 780
    },
    documents: [
      { id: "DOC-1", name: "ITR 2023-24", type: "ITR", status: "Verified", uploadDate: "2024-03-10" },
      { id: "DOC-2", name: "GST Returns Q3", type: "GST", status: "Pending", uploadDate: "2024-03-10" },
      { id: "DOC-3", name: "Bank Statement (6 months)", type: "Bank Statement", status: "Pending", uploadDate: "2024-03-10" }
    ],
    assignedRM: "Amit Verma",
    notes: []
  },
  {
    id: "APP-2024-002",
    applicationDate: "2024-03-08",
    amountRequested: 15000000, // 1.5 Cr
    purpose: "Machinery Purchase",
    status: "Risk Review",
    customer: {
      id: "CUST-102",
      name: "Suresh Patel",
      businessName: "Patel Textiles",
      businessType: "Proprietorship",
      industry: "Manufacturing",
      gstNumber: "24FGHIJ5678K1Z2",
      panNumber: "FGHIJ5678K",
      location: "Surat, Gujarat",
      yearsInBusiness: 12,
      contactEmail: "suresh@pateltextiles.com",
      contactPhone: "+91 99887 76655"
    },
    financials: {
      turnover: 80000000, // 8 Cr
      profitAfterTax: 12000000, // 1.2 Cr
      existingLoans: 30000000, // 3 Cr
      creditScore: 720
    },
    documents: [
      { id: "DOC-4", name: "ITR 2023-24", type: "ITR", status: "Verified", uploadDate: "2024-03-08" },
      { id: "DOC-5", name: "Machinery Quotation", type: "Other", status: "Verified", uploadDate: "2024-03-08" }
    ],
    assignedRM: "Amit Verma",
    notes: ["Site visit scheduled for 15th March"]
  },
  {
    id: "APP-2024-003",
    applicationDate: "2024-03-05",
    amountRequested: 2000000, // 20 Lakhs
    purpose: "Inventory Purchase",
    status: "Approved",
    internalRiskRating: "IB1",
    customer: {
      id: "CUST-103",
      name: "Anita Desai",
      businessName: "Desai Organic Foods",
      businessType: "Partnership",
      industry: "Food Processing",
      gstNumber: "29KLMNO9012P1Z3",
      panNumber: "KLMNO9012P",
      location: "Bangalore, Karnataka",
      yearsInBusiness: 3,
      contactEmail: "anita@desaifoods.com",
      contactPhone: "+91 91234 56789"
    },
    financials: {
      turnover: 12000000, // 1.2 Cr
      profitAfterTax: 1500000, // 15 L
      existingLoans: 0,
      creditScore: 810
    },
    documents: [
      { id: "DOC-6", name: "All Docs", type: "Other", status: "Verified", uploadDate: "2024-03-05" }
    ],
    assignedRM: "Amit Verma",
    notes: ["Sanction letter issued"]
  },
  {
    id: "APP-2024-004",
    applicationDate: "2024-03-01",
    amountRequested: 7500000, // 75 Lakhs
    purpose: "Office Renovation",
    status: "Rejected",
    internalRiskRating: "IB3+",
    customer: {
      id: "CUST-104",
      name: "Vikram Singh",
      businessName: "Singh Logistics",
      businessType: "Proprietorship",
      industry: "Logistics",
      gstNumber: "07PQRST3456U1Z4",
      panNumber: "PQRST3456U",
      location: "Delhi, NCR",
      yearsInBusiness: 2,
      contactEmail: "vikram@singhlogistics.com",
      contactPhone: "+91 98111 22233"
    },
    financials: {
      turnover: 6000000, // 60 L
      profitAfterTax: 200000, // 2 L
      existingLoans: 4000000, // 40 L
      creditScore: 650
    },
    documents: [],
    assignedRM: "Amit Verma",
    notes: ["Low DSCR", "High leverage"]
  },
  {
    id: "APP-2024-005",
    applicationDate: "2024-03-11",
    amountRequested: 3000000, // 30 Lakhs
    purpose: "Marketing Campaign",
    status: "Credit Committee Review",
    internalRiskRating: "IB2",
    customer: {
      id: "CUST-105",
      name: "Priya Sharma",
      businessName: "Creative Studio",
      businessType: "Proprietorship",
      industry: "Media",
      gstNumber: "19UVWXY7890Z1Z5",
      panNumber: "UVWXY7890Z",
      location: "Kolkata, West Bengal",
      yearsInBusiness: 4,
      contactEmail: "priya@creativestudio.com",
      contactPhone: "+91 90000 11111"
    },
    financials: {
      turnover: 18000000, // 1.8 Cr
      profitAfterTax: 3000000, // 30 L
      existingLoans: 500000, // 5 L
      creditScore: 750
    },
    documents: [
      { id: "DOC-7", name: "ITR 2023-24", type: "ITR", status: "Pending", uploadDate: "2024-03-11" }
    ],
    assignedRM: "Amit Verma",
    notes: []
  }
];
