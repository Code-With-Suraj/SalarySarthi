/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Employee, LeaveRequest, AttendanceRecord } from '../types';

export const DEPARTMENTS = [
  'Management',
  'Engineering',
  'Sales & Marketing',
  'Human Resources',
  'Operations & Admin',
  'Customer Success'
];

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'EMP101',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@salarysarthi.demo',
    phone: '9876543210',
    department: 'Engineering',
    designation: 'Senior Tech Lead',
    joiningDate: '2023-04-15',
    baseSalary: 115000,
    bankName: 'HDFC Bank',
    bankAccount: '50100432219876',
    ifscCode: 'HDFC0000124',
    pan: 'ABCDE1234F',
    pfUan: '100984321098',
    esiNumber: '', // Salary above 21k, no ESI
    isActive: true,
    pfOptIn: true,
    esiOptIn: false
  },
  {
    id: 'EMP102',
    name: 'Priya Sharma',
    email: 'priya.sharma@salarysarthi.demo',
    phone: '9812345678',
    department: 'Human Resources',
    designation: 'HR Manager',
    joiningDate: '2024-01-10',
    baseSalary: 65000,
    bankName: 'ICICI Bank',
    bankAccount: '000401567890',
    ifscCode: 'ICIC0000004',
    pan: 'XYZAB5678C',
    pfUan: '100432198754',
    esiNumber: '',
    isActive: true,
    pfOptIn: true,
    esiOptIn: false
  },
  {
    id: 'EMP103',
    name: 'Amit Patel',
    email: 'amit.patel@salarysarthi.demo',
    phone: '9988776655',
    department: 'Sales & Marketing',
    designation: 'Senior Account Executive',
    joiningDate: '2024-06-01',
    baseSalary: 48000,
    bankName: 'State Bank of India',
    bankAccount: '30491029438',
    ifscCode: 'SBIN0003021',
    pan: 'LKMJP9081D',
    pfUan: '100123098456',
    esiNumber: '',
    isActive: true,
    pfOptIn: true,
    esiOptIn: false
  },
  {
    id: 'EMP104',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@salarysarthi.demo',
    phone: '8877665544',
    department: 'Operations & Admin',
    designation: 'Office Administrator',
    joiningDate: '2025-02-15',
    baseSalary: 28000,
    bankName: 'Axis Bank',
    bankAccount: '91501004321890',
    ifscCode: 'UTIB0000234',
    pan: 'QWERT5432X',
    pfUan: '100654321098',
    esiNumber: '', // Not eligible for standard ESI but can opt-in, or we set below 21k for EMP105
    isActive: true,
    pfOptIn: true,
    esiOptIn: false
  },
  {
    id: 'EMP105',
    name: 'Amit Mishra',
    email: 'amit.mishra@salarysarthi.demo',
    phone: '7766554433',
    department: 'Operations & Admin',
    designation: 'Office Assistant',
    joiningDate: '2025-03-20',
    baseSalary: 185000, // wait, 18,500! Typo check: let's make it 18500
    bankName: 'Bank of Baroda',
    bankAccount: '01020304050607',
    ifscCode: 'BARB0NDDELH',
    pan: 'PLMKO0987Y',
    pfUan: '100876543210',
    esiNumber: '1114567890', // Gross salary <= 21k, eligible for ESI
    isActive: true,
    pfOptIn: true,
    esiOptIn: true
  },
  {
    id: 'EMP106',
    name: 'Vikram Singh',
    email: 'vikram.singh@salarysarthi.demo',
    phone: '9911223344',
    department: 'Engineering',
    designation: 'Junior Frontend Developer',
    joiningDate: '2025-10-01',
    baseSalary: 35000,
    bankName: 'HDFC Bank',
    bankAccount: '50100499211111',
    ifscCode: 'HDFC0000124',
    pan: 'MNBVC1357Q',
    pfUan: '100778899001',
    esiNumber: '',
    isActive: false, // Inactive employee (resigned/onboarding)
    pfOptIn: false,
    esiOptIn: false
  }
];

// Let's adjust EMP105 salary value, it should be 18500 for Indian currency
INITIAL_EMPLOYEES[4].baseSalary = 18500;

export const INITIAL_LEAVES: LeaveRequest[] = [
  {
    id: 'LV-1001',
    employeeId: 'EMP103',
    employeeName: 'Amit Patel',
    startDate: '2026-06-04',
    endDate: '2026-06-05',
    leaveType: 'Casual',
    reason: 'Family event in Ahmedabad',
    status: 'Approved',
    totalDays: 2
  },
  {
    id: 'LV-1002',
    employeeId: 'EMP104',
    employeeName: 'Sneha Reddy',
    startDate: '2026-06-12',
    endDate: '2026-06-12',
    leaveType: 'Sick',
    reason: 'Severe fever and doctor checkup',
    status: 'Approved',
    totalDays: 1
  },
  {
    id: 'LV-1003',
    employeeId: 'EMP105',
    employeeName: 'Amit Mishra',
    startDate: '2026-06-18',
    endDate: '2026-06-19',
    leaveType: 'Unpaid',
    reason: 'Personal urgent work in village',
    status: 'Approved',
    totalDays: 2
  },
  {
    id: 'LV-1004',
    employeeId: 'EMP101',
    employeeName: 'Rajesh Kumar',
    startDate: '2026-07-10',
    endDate: '2026-07-14',
    leaveType: 'Privilege',
    reason: 'Summer vacation trip with kids',
    status: 'Pending',
    totalDays: 5
  },
  {
    id: 'LV-1005',
    employeeId: 'EMP102',
    employeeName: 'Priya Sharma',
    startDate: '2026-07-01',
    endDate: '2026-07-02',
    leaveType: 'Casual',
    reason: 'Out of town for weekend expansion',
    status: 'Pending',
    totalDays: 2
  }
];

// Generate dynamic attendance records for a given month (e.g., June 2026, 30 days)
// We mark almost everyone Present (or Approved Paid Leave / Unpaid Leave)
export function generateMockAttendanceForMonth(monthYear: string, employees: Employee[]): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const year = parseInt(monthYear.split('-')[0]);
  const month = parseInt(monthYear.split('-')[1]);
  
  const daysInMonth = new Date(year, month, 0).getDate();
  
  employees.forEach(emp => {
    if (!emp.isActive) return;
    
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayOfWeek = new Date(year, month - 1, day).getDay(); // 0 is Sunday
      
      // Default: Present on weekdays, Sunday is weekend (Present by default in Indian payroll or Off)
      // For simplicity, Sundays are also "Present" (paid rest day) or we count actual days worked.
      // In Indian SMBs, payroll is computed based on Calendar Days (e.g., 30) unless there are LOP (Loss of Pay).
      let status: 'Present' | 'Absent' | 'Half Day' | 'Paid Leave' = 'Present';
      let overtimeHours = 0;
      
      // Simulate random overtime for Amit Mishra (Office Assistant) and Amit Patel (Sales)
      if ((emp.id === 'EMP105' || emp.id === 'EMP103') && dayOfWeek !== 0 && day % 4 === 0) {
        overtimeHours = emp.id === 'EMP105' ? 2 : 1;
      }
      
      // Apply leave schedules
      if (emp.id === 'EMP103' && day >= 4 && day <= 5) {
        status = 'Paid Leave'; // LV-1001 Approved Casual
      } else if (emp.id === 'EMP104' && day === 12) {
        status = 'Paid Leave'; // LV-1002 Approved Sick
      } else if (emp.id === 'EMP105' && day >= 18 && day <= 19) {
        status = 'Absent'; // LV-1003 Approved Unpaid (Absent is LOP)
      } else if (dayOfWeek === 0) {
        // Sundays are paid rest days by default, we keep as Present for salary calc,
        // but let's say they are Present
        status = 'Present';
      } else if (day === 24 && emp.id === 'EMP102') {
        status = 'Half Day'; // Priya took half day
      } else if (day === 15 && emp.id === 'EMP104') {
        status = 'Absent'; // Sneha unscheduled absent (LOP)
      }
      
      records.push({
        employeeId: emp.id,
        date: dateStr,
        status,
        overtimeHours: overtimeHours > 0 ? overtimeHours : undefined
      });
    }
  });
  
  return records;
}
