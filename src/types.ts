/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joiningDate: string;
  baseSalary: number; // Monthly gross salary (e.g. 50000)
  bankName: string;
  bankAccount: string;
  ifscCode: string;
  pan: string;
  pfUan?: string;
  esiNumber?: string;
  isActive: boolean;
  pfOptIn: boolean;
  esiOptIn: boolean;
}

export interface AttendanceRecord {
  employeeId: string;
  date: string; // YYYY-MM-DD
  status: 'Present' | 'Absent' | 'Half Day' | 'Paid Leave';
  overtimeHours?: number; // hours
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  startDate: string;
  endDate: string;
  leaveType: 'Casual' | 'Sick' | 'Privilege' | 'Unpaid';
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  totalDays: number;
}

export interface PayrollPeriod {
  id: string; // e.g., "2026-06"
  name: string; // e.g., "June 2026"
  status: 'Draft' | 'Processed' | 'Paid';
  processedDate?: string;
}

export interface PayrollCalculation {
  employeeId: string;
  employeeName: string;
  designation: string;
  department: string;
  bankAccount: string;
  ifscCode: string;
  bankName: string;
  pan: string;
  
  // Salary specs
  baseSalary: number;
  perDaySalary: number;
  
  // Attendance metrics
  totalDays: number;
  presentDays: number;
  halfDays: number;
  absentDays: number;
  paidLeaves: number;
  unpaidLeaves: number;
  payableDays: number;
  
  // Allowances (Breakdown of Gross)
  basicSalary: number; // 50% of base
  hra: number; // 20% of base
  da: number; // 10% of base
  specialAllowance: number; // balance to make gross
  overtimeEarnings: number;
  bonus: number;
  
  // Deductions
  leaveDeductions: number;
  pfEmployee: number; // 12% of basic (max Basic is capped at 15000 for mandatory PF in India)
  esiEmployee: number; // 0.75% of Gross (only if Gross <= 21000)
  professionalTax: number; // typically flat 200 in most Indian states
  tds: number; // TDS tax if applicable
  advances: number;
  totalDeductions: number;
  
  // Net payout
  netSalary: number;
}

export interface PayrollRun {
  periodId: string; // "2026-06"
  calculations: PayrollCalculation[];
  totalPayout: number;
  processedAt: string;
  status: 'Paid' | 'Processed';
}
