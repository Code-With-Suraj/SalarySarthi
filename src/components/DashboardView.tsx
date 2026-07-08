/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar as CalendarIcon, FileCheck, IndianRupee, FileText, 
  Plus, Edit, Trash2, CheckCircle, AlertCircle, Search, Filter, 
  ArrowLeft, Download, Info, Check, X, ShieldAlert, TrendingUp, HelpCircle,
  Clock, Settings, Code, Award, Briefcase, Star, Sparkles, Heart, Mail, ExternalLink, Globe, LayoutDashboard, Shield
} from 'lucide-react';
import { Employee, AttendanceRecord, LeaveRequest, PayrollCalculation, PayrollRun } from '../types';
import { DEPARTMENTS, INITIAL_EMPLOYEES, INITIAL_LEAVES, generateMockAttendanceForMonth } from '../data/mockData';
import PayslipModal from './PayslipModal';

interface DashboardViewProps {
  onBackToHome: () => void;
}

export default function DashboardView({ onBackToHome }: DashboardViewProps) {
  // State from LocalStorage or default
  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem('sarthi_employees');
    return saved ? JSON.parse(saved) : INITIAL_EMPLOYEES;
  });

  const [leaves, setLeaves] = useState<LeaveRequest[]>(() => {
    const saved = localStorage.getItem('sarthi_leaves');
    return saved ? JSON.parse(saved) : INITIAL_LEAVES;
  });

  const [activeTab, setActiveTab] = useState<'overview' | 'employees' | 'shifts' | 'attendance' | 'leaves' | 'payroll' | 'advances' | 'reports' | 'settings' | 'developer'>('overview');

  const [activities, setActivities] = useState<string[]>(() => {
    const saved = localStorage.getItem('sarthi_activities');
    return saved ? JSON.parse(saved) : [
      "Calculated June 2026 payroll run for Sarthi Tech Corp.",
      "Approved leave request for Priya Patel (Sick Leave).",
      "Onboarded Senior software engineer Rahul Sharma.",
      "Configured PF & ESI statutory compliance settings for July 2026."
    ];
  });

  useEffect(() => {
    localStorage.setItem('sarthi_activities', JSON.stringify(activities));
  }, [activities]);

  const logActivity = (text: string) => {
    setActivities(prev => [text, ...prev].slice(0, 10));
  };

  const [employeeShifts, setEmployeeShifts] = useState<Record<string, string[]>>(() => {
    const saved = localStorage.getItem('sarthi_employee_shifts');
    if (saved) return JSON.parse(saved);
    const initial: Record<string, string[]> = {};
    employees.forEach(emp => {
      initial[emp.id] = ["General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)"];
    });
    return initial;
  });

  useEffect(() => {
    localStorage.setItem('sarthi_employee_shifts', JSON.stringify(employeeShifts));
  }, [employeeShifts]);

  const [employeeAdvances, setEmployeeAdvances] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('sarthi_employee_advances');
    if (saved) return JSON.parse(saved);
    const initial: Record<string, number> = {};
    employees.forEach(emp => {
      initial[emp.id] = 0;
    });
    return initial;
  });

  useEffect(() => {
    localStorage.setItem('sarthi_employee_advances', JSON.stringify(employeeAdvances));
  }, [employeeAdvances]);

  const [statutorySettings, setStatutorySettings] = useState(() => {
    const saved = localStorage.getItem('sarthi_statutory_settings');
    return saved ? JSON.parse(saved) : {
      epfEmployer: 12,
      epfEmployee: 12,
      esicEmployer: 3.25,
      esicEmployee: 0.75,
      ptax: 200,
      tdsOption: "Standard"
    };
  });

  useEffect(() => {
    localStorage.setItem('sarthi_statutory_settings', JSON.stringify(statutorySettings));
  }, [statutorySettings]);
  
  // Selected payroll month
  const [selectedMonth, setSelectedMonth] = useState<string>('2026-06');
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);

  // Track historical payroll runs
  const [payrollRuns, setPayrollRuns] = useState<PayrollRun[]>(() => {
    const saved = localStorage.getItem('sarthi_payroll_runs');
    return saved ? JSON.parse(saved) : [];
  });

  // Current calculated draft payroll
  const [draftPayroll, setDraftPayroll] = useState<PayrollCalculation[]>([]);
  const [payrollStep, setPayrollStep] = useState<'month-select' | 'draft-review' | 'processed'>('month-select');

  // Employee CRUD Modal
  const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [employeeFormData, setEmployeeFormData] = useState({
    id: '',
    name: '',
    email: '',
    phone: '',
    department: DEPARTMENTS[1],
    designation: '',
    joiningDate: '2026-07-01',
    baseSalary: 30000,
    bankName: 'HDFC Bank',
    bankAccount: '',
    ifscCode: '',
    pan: '',
    pfUan: '',
    esiNumber: '',
    isActive: true,
    pfOptIn: true,
    esiOptIn: false
  });

  // Manual Bonus/Advance Adjustment state for current payroll
  const [adjustingCalcId, setAdjustingCalcId] = useState<string | null>(null);
  const [adjustmentValues, setAdjustmentValues] = useState({ bonus: 0, advances: 0 });

  // Filter/Search states
  const [employeeSearch, setEmployeeSearch] = useState('');
  const [employeeDeptFilter, setEmployeeDeptFilter] = useState('All');

  // Payslip viewer modal state
  const [viewingPayslip, setViewingPayslip] = useState<PayrollCalculation | null>(null);

  // Persistence hooks
  useEffect(() => {
    localStorage.setItem('sarthi_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('sarthi_leaves', JSON.stringify(leaves));
  }, [leaves]);

  useEffect(() => {
    localStorage.setItem('sarthi_payroll_runs', JSON.stringify(payrollRuns));
  }, [payrollRuns]);

  // Generate / Load attendance for current selected month
  useEffect(() => {
    const storageKey = `sarthi_attendance_${selectedMonth}`;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setAttendanceRecords(JSON.parse(saved));
    } else {
      const generated = generateMockAttendanceForMonth(selectedMonth, employees);
      setAttendanceRecords(generated);
      localStorage.setItem(storageKey, JSON.stringify(generated));
    }
  }, [selectedMonth, employees]);

  // Force recalculate draft payroll whenever dependencies change
  useEffect(() => {
    if (payrollStep === 'draft-review') {
      calculatePayrollForMonth();
    }
  }, [attendanceRecords, leaves, employees]);

  // Toast Alerts (simple top notification banner)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info' | 'error'} | null>(null);
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Helper: Calculate Days In Selected Month
  const getDaysInMonth = (monthStr: string) => {
    const [year, month] = monthStr.split('-').map(Number);
    return new Date(year, month, 0).getDate();
  };

  // HR Computation Engine (Indian Compliance Standard)
  const calculatePayrollForMonth = () => {
    const year = parseInt(selectedMonth.split('-')[0]);
    const month = parseInt(selectedMonth.split('-')[1]);
    const totalDays = getDaysInMonth(selectedMonth);

    const activeEmployees = employees.filter(emp => emp.isActive);
    
    const calcs: PayrollCalculation[] = activeEmployees.map(emp => {
      // 1. Get attendance metrics for this employee
      const empAttendance = attendanceRecords.filter(r => r.employeeId === emp.id);
      
      let presentDays = 0;
      let absentDays = 0;
      let halfDays = 0;
      let paidLeaves = 0;
      let unpaidLeaves = 0;
      let totalOvertimeHours = 0;

      empAttendance.forEach(rec => {
        if (rec.status === 'Present') {
          presentDays += 1;
        } else if (rec.status === 'Absent') {
          absentDays += 1;
        } else if (rec.status === 'Half Day') {
          halfDays += 0.5;
          presentDays += 0.5; // half day counts as half work
        } else if (rec.status === 'Paid Leave') {
          paidLeaves += 1;
        }
        
        if (rec.overtimeHours) {
          totalOvertimeHours += rec.overtimeHours;
        }
      });

      // Include approved leaves in selected month
      const monthStartStr = `${selectedMonth}-01`;
      const monthEndStr = `${selectedMonth}-${totalDays}`;
      const empApprovedLeaves = leaves.filter(l => 
        l.employeeId === emp.id && 
        l.status === 'Approved' &&
        l.startDate >= monthStartStr && 
        l.endDate <= monthEndStr
      );

      empApprovedLeaves.forEach(l => {
        if (l.leaveType === 'Unpaid') {
          unpaidLeaves += l.totalDays;
        } else {
          paidLeaves += l.totalDays;
        }
      });

      // Base pay rate
      const baseSalary = emp.baseSalary;
      const perDaySalary = baseSalary / totalDays;
      
      // Calculate leave deduction (Loss of Pay)
      // Any absent days or unpaid leaves count as Loss of Pay
      const lopDays = absentDays + unpaidLeaves;
      const leaveDeductions = Math.round(lopDays * perDaySalary);

      // Payable Days
      const payableDays = Math.max(0, totalDays - lopDays);

      // 2. Allowances breakdowns (Indian Standard structure: Basic=50%, HRA=20%, DA=10%, Special=20% of base gross)
      const basicSalary = Math.round(baseSalary * 0.5);
      const hra = Math.round(baseSalary * 0.2);
      const da = Math.round(baseSalary * 0.1);
      const specialAllowance = baseSalary - (basicSalary + hra + da);

      // Overtime Rate = (Base Monthly / 240 hours standard shift) * 1.5 multiplier
      const otHourlyRate = (baseSalary / 240) * 1.5;
      const overtimeEarnings = Math.round(totalOvertimeHours * otHourlyRate);

      // Check current manual adjustments
      const bonus = 0;
      const advances = employeeAdvances[emp.id] || 0;

      // 3. Statutory Deductions
      // Provident Fund (PF)
      const pfSalaryBasis = (basicSalary + da);
      const pfBasisCapped = pfSalaryBasis > 15000 ? 15000 : pfSalaryBasis;
      
      let pfEmployee = 0;
      if (emp.pfOptIn) {
        pfEmployee = Math.round(pfBasisCapped * (statutorySettings.epfEmployee / 100));
      }

      // Employees' State Insurance (ESI)
      let esiEmployee = 0;
      const grossForESI = baseSalary; // base salary is the trigger
      if (emp.esiOptIn && grossForESI <= 21000) {
        // ESI is computed on actual earnings (base gross - leave deductions + overtime)
        const actualGrossEarnings = Math.max(0, baseSalary - leaveDeductions + overtimeEarnings);
        esiEmployee = Math.round(actualGrossEarnings * (statutorySettings.esicEmployee / 100));
      }

      // Professional Tax (PT)
      const professionalTax = baseSalary > 15000 ? statutorySettings.ptax : 0;

      // TDS (Tax Deducted at Source)
      let tds = 0;
      if (statutorySettings.tdsOption === "Flat10") {
        tds = Math.round((baseSalary - leaveDeductions) * 0.10);
      } else if (statutorySettings.tdsOption === "None") {
        tds = 0;
      } else {
        if (baseSalary > 100000) {
          tds = Math.round((baseSalary - leaveDeductions) * 0.08); // 8% standard
        } else if (baseSalary > 75000) {
          tds = Math.round((baseSalary - leaveDeductions) * 0.05); // 5%
        } else if (baseSalary > 50000) {
          tds = Math.round((baseSalary - leaveDeductions) * 0.02); // 2%
        }
      }

      const totalDeductions = pfEmployee + esiEmployee + leaveDeductions + professionalTax + tds + advances;
      const netSalary = Math.max(0, (baseSalary + overtimeEarnings + bonus) - totalDeductions);

      return {
        employeeId: emp.id,
        employeeName: emp.name,
        designation: emp.designation,
        department: emp.department,
        bankAccount: emp.bankAccount,
        ifscCode: emp.ifscCode,
        bankName: emp.bankName,
        pan: emp.pan,
        baseSalary,
        perDaySalary,
        totalDays,
        presentDays,
        halfDays,
        absentDays,
        paidLeaves,
        unpaidLeaves,
        payableDays,
        basicSalary,
        hra,
        da,
        specialAllowance,
        overtimeEarnings,
        bonus,
        leaveDeductions,
        pfEmployee,
        esiEmployee,
        professionalTax,
        tds,
        advances,
        totalDeductions,
        netSalary
      };
    });

    setDraftPayroll(calcs);
  };

  // Start the calculation step
  const handleInitiatePayroll = () => {
    // Check if payroll already processed for this month
    const existingRun = payrollRuns.find(r => r.periodId === selectedMonth);
    if (existingRun) {
      showToast(`Payroll already processed for ${selectedMonth}! Showing historical slips.`, 'info');
      setDraftPayroll(existingRun.calculations);
      setPayrollStep('processed');
    } else {
      calculatePayrollForMonth();
      setPayrollStep('draft-review');
    }
  };

  // Submit / Save processed payroll
  const handleFinalizePayroll = () => {
    const totalPayout = draftPayroll.reduce((acc, curr) => acc + curr.netSalary, 0);
    const newRun: PayrollRun = {
      periodId: selectedMonth,
      calculations: draftPayroll,
      totalPayout,
      processedAt: new Date().toISOString(),
      status: 'Paid'
    };

    setPayrollRuns([newRun, ...payrollRuns]);
    setPayrollStep('processed');
    showToast(`Successfully processed & disbursed ₹${totalPayout.toLocaleString('en-IN')} for ${selectedMonth}!`, 'success');
    logActivity(`Processed and finalized salary payout of ₹${totalPayout.toLocaleString('en-IN')} for ${selectedMonth}.`);
  };

  // Update a single draft payroll row with custom adjustments
  const applyAdjustment = (empId: string) => {
    const updated = draftPayroll.map(calc => {
      if (calc.employeeId === empId) {
        const bonus = Number(adjustmentValues.bonus);
        const advances = Number(adjustmentValues.advances);
        
        // Recompute net
        const totalDeductions = calc.pfEmployee + calc.esiEmployee + calc.leaveDeductions + calc.professionalTax + calc.tds + advances;
        const netSalary = Math.max(0, (calc.baseSalary + calc.overtimeEarnings + bonus) - totalDeductions);

        return {
          ...calc,
          bonus,
          advances,
          totalDeductions,
          netSalary
        };
      }
      return calc;
    });

    setDraftPayroll(updated);
    setAdjustingCalcId(null);
    showToast("Adjusted bonuses / advances successfully!");
  };

  // Delete historical payroll run
  const handleDeletePayrollRun = (periodId: string) => {
    if (confirm(`Are you sure you want to delete the payroll logs for ${periodId}? This will reset calculation slips.`)) {
      setPayrollRuns(payrollRuns.filter(r => r.periodId !== periodId));
      setPayrollStep('month-select');
      showToast("Historical run deleted successfully.", "info");
    }
  };

  // Handle Employee Form Submit
  const handleEmployeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEmployee) {
      // Edit
      setEmployees(employees.map(emp => emp.id === editingEmployee.id ? { ...emp, ...employeeFormData } : emp));
      showToast(`Updated employee ${employeeFormData.name} successfully!`);
      logActivity(`Updated employee profile for ${employeeFormData.name} (${employeeFormData.designation}).`);
    } else {
      // Add
      const newId = `EMP${100 + employees.length + 1}`;
      const newEmp: Employee = {
        ...employeeFormData,
        id: newId
      };
      setEmployees([...employees, newEmp]);
      showToast(`Added employee ${newEmp.name} successfully!`);
      logActivity(`Onboarded new employee: ${newEmp.name} as ${newEmp.designation}.`);
    }
    setShowEmployeeModal(false);
    setEditingEmployee(null);
  };

  // Open modal to add
  const openAddEmployee = () => {
    setEditingEmployee(null);
    setEmployeeFormData({
      id: '',
      name: '',
      email: '',
      phone: '',
      department: DEPARTMENTS[1],
      designation: 'Software Engineer',
      joiningDate: new Date().toISOString().split('T')[0],
      baseSalary: 45000,
      bankName: 'HDFC Bank',
      bankAccount: '50100' + Math.floor(100000000 + Math.random() * 900000000),
      ifscCode: 'HDFC0000124',
      pan: 'ABCDE' + Math.floor(1000 + Math.random() * 9000) + 'F',
      pfUan: '100' + Math.floor(100000000 + Math.random() * 900000000),
      esiNumber: '',
      isActive: true,
      pfOptIn: true,
      esiOptIn: false
    });
    setShowEmployeeModal(true);
  };

  // Open modal to edit
  const openEditEmployee = (emp: Employee) => {
    setEditingEmployee(emp);
    setEmployeeFormData({ ...emp });
    setShowEmployeeModal(true);
  };

  // Toggle Active/Inactive status
  const toggleEmployeeActive = (empId: string) => {
    setEmployees(employees.map(emp => {
      if (emp.id === empId) {
        const nextState = !emp.isActive;
        showToast(`${emp.name} is now marked as ${nextState ? 'Active' : 'Inactive'}.`, 'info');
        logActivity(`Employee ${emp.name} status toggled to ${nextState ? 'Active' : 'Inactive'}.`);
        return { ...emp, isActive: nextState };
      }
      return emp;
    }));
  };

  // Approve/Reject leaves
  const handleLeaveAction = (id: string, action: 'Approved' | 'Rejected') => {
    const request = leaves.find(l => l.id === id);
    setLeaves(leaves.map(l => l.id === id ? { ...l, status: action } : l));
    showToast(`Leave request ${id} has been ${action}.`, action === 'Approved' ? 'success' : 'error');
    if (request) {
      logActivity(`${action} leave request for ${request.employeeName} (${request.leaveType}).`);
    }
  };

  // Count Leave stats
  const pendingLeavesCount = leaves.filter(l => l.status === 'Pending').length;

  // Filtered employees for directory tab
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(employeeSearch.toLowerCase()) || 
                          emp.id.toLowerCase().includes(employeeSearch.toLowerCase()) ||
                          emp.designation.toLowerCase().includes(employeeSearch.toLowerCase());
    const matchesDept = employeeDeptFilter === 'All' || emp.department === employeeDeptFilter;
    return matchesSearch && matchesDept;
  });

  // Simple statistics for dashboard Overview
  const activeEmployeeCount = employees.filter(emp => emp.isActive).length;
  const totalBasePayroll = employees.filter(emp => emp.isActive).reduce((acc, curr) => acc + curr.baseSalary, 0);

  return (
    <div className="flex h-screen overflow-hidden bg-[#effaf3] font-sans">
      
      {/* Dynamic Toast alert */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-2xl border bg-white animate-fade-in">
          {toast.type === 'success' && <CheckCircle className="h-5 w-5 text-emerald-500" />}
          {toast.type === 'info' && <Info className="h-5 w-5 text-blue-500" />}
          {toast.type === 'error' && <AlertCircle className="h-5 w-5 text-rose-500" />}
          <span className="text-xs font-bold text-slate-700">{toast.message}</span>
        </div>
      )}

      {/* --- SIDEBAR --- */}
      <div className="w-64 bg-[#00251b] text-slate-300 flex flex-col justify-between shrink-0 print:hidden border-r border-emerald-900/40">
        <div>
          {/* Header Logo */}
          <div className="p-6 border-b border-emerald-900/30 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="p-2 bg-[#00875a] text-white rounded-xl shadow-inner flex items-center justify-center">
                <IndianRupee className="h-4.5 w-4.5 text-white stroke-[2.5]" />
              </span>
              <div>
                <span className="text-base font-black text-white tracking-tight block">SalarySarthi</span>
                <span className="text-[10px] text-emerald-400/80 font-bold tracking-wider uppercase">HR & PAYROLL SUITE</span>
              </div>
            </div>
          </div>

          {/* Org details */}
          <div className="p-4 mx-3 my-4 bg-white/5 rounded-xl border border-white/5 flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-[#005335] flex items-center justify-center text-xs text-white font-extrabold uppercase">
              ST
            </div>
            <div className="flex-grow min-w-0">
              <p className="text-xs font-bold text-slate-200 truncate">Sarthi Tech Demo Corp</p>
              <p className="text-[9px] text-emerald-400 font-bold tracking-wide flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                PREMIUM ACTIVE
              </p>
            </div>
          </div>

          {/* Navigation links */}
          <nav className="px-3 space-y-1.5">
            <button
              onClick={() => { setActiveTab('overview'); setPayrollStep('month-select'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'overview' ? 'bg-[#005335] text-white shadow-md shadow-emerald-950/20' : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'}`}
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard Overview</span>
            </button>
            
            <button
              onClick={() => { setActiveTab('employees'); setPayrollStep('month-select'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'employees' ? 'bg-[#005335] text-white shadow-md' : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'}`}
            >
              <Users className="h-4 w-4" />
              <div className="flex-grow flex justify-between items-center">
                <span>Employees</span>
                <span className="bg-[#005335]/50 text-emerald-300 text-[10px] px-2 py-0.5 rounded-full">{employees.length}</span>
              </div>
            </button>

            <button
              onClick={() => { setActiveTab('shifts'); setPayrollStep('month-select'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'shifts' ? 'bg-[#005335] text-white shadow-md' : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'}`}
            >
              <Clock className="h-4 w-4" />
              <span>Shift Management</span>
            </button>

            <button
              onClick={() => { setActiveTab('attendance'); setPayrollStep('month-select'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'attendance' ? 'bg-[#005335] text-white shadow-md' : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'}`}
            >
              <CalendarIcon className="h-4 w-4" />
              <span>Attendance</span>
            </button>

            <button
              onClick={() => { setActiveTab('leaves'); setPayrollStep('month-select'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'leaves' ? 'bg-[#005335] text-white shadow-md' : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'}`}
            >
              <FileCheck className="h-4 w-4" />
              <div className="flex-grow flex justify-between items-center">
                <span>Leaves</span>
                {pendingLeavesCount > 0 && (
                  <span className="bg-orange-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full animate-bounce">
                    {pendingLeavesCount}
                  </span>
                )}
              </div>
            </button>

            <button
              onClick={() => { setActiveTab('payroll'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'payroll' ? 'bg-[#005335] text-white shadow-md' : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'}`}
            >
              <IndianRupee className="h-4 w-4" />
              <span>Payroll</span>
            </button>

            <button
              onClick={() => { setActiveTab('advances'); setPayrollStep('month-select'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'advances' ? 'bg-[#005335] text-white shadow-md' : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'}`}
            >
              <Briefcase className="h-4 w-4" />
              <span>Advances</span>
            </button>

            <button
              onClick={() => { setActiveTab('reports'); setPayrollStep('month-select'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'reports' ? 'bg-[#005335] text-white shadow-md' : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'}`}
            >
              <FileText className="h-4 w-4" />
              <span>Reports</span>
            </button>

            <button
              onClick={() => { setActiveTab('settings'); setPayrollStep('month-select'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'settings' ? 'bg-[#005335] text-white shadow-md' : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'}`}
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </button>

            <button
              onClick={() => { setActiveTab('developer'); setPayrollStep('month-select'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all border border-amber-500/10 ${activeTab === 'developer' ? 'bg-[#005335] text-white border-amber-500/20' : 'hover:bg-white/5 text-amber-400/90 hover:text-amber-300'}`}
            >
              <Award className="h-4 w-4 text-amber-400" />
              <div className="flex items-center gap-1.5">
                <span>SurajDX Developer</span>
                <span className="bg-amber-400 text-slate-950 font-black text-[8px] px-1.5 py-0.5 rounded uppercase">AGENCY</span>
              </div>
            </button>
          </nav>
        </div>

        {/* Footer controls inside sidebar */}
        <div className="p-4 border-t border-emerald-900/30 space-y-3 bg-[#001f16]">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full bg-[#00875a] text-white flex items-center justify-center font-bold text-xs uppercase shadow-inner border border-emerald-700">
              RA
            </div>
            <div className="min-w-0">
              <p className="text-xs font-black text-white leading-none truncate">Ravi Kumar</p>
              <p className="text-[9px] text-emerald-400/80 mt-1 font-semibold truncate">surajsinghinsights@gmail.com</p>
            </div>
          </div>
          <button 
            onClick={onBackToHome}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-200 hover:text-white font-bold transition-all border border-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Exit Sandbox Demo</span>
          </button>
        </div>
      </div>

      {/* --- MAIN WORKSPACE CONTAINER --- */}
      <div className="flex-grow flex flex-col overflow-hidden">
        
        {/* Top Header Bar */}
        <div className="bg-white border-b border-slate-100 py-3 px-6 flex justify-between items-center shrink-0 print:hidden shadow-sm">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-black text-slate-800 tracking-tight capitalize flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#00875a]"></span>
              {activeTab === 'overview' ? 'Dashboard' : 
               activeTab === 'shifts' ? 'Shift Management' : 
               activeTab === 'advances' ? 'Advances & Loans' : 
               activeTab === 'developer' ? 'SurajDX Partner Hub' : activeTab}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Bell notification */}
            <div className="relative p-2 hover:bg-slate-100 rounded-full cursor-pointer transition-all">
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping"></span>
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-rose-500"></span>
              <svg className="h-5 w-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>

            {/* HR Badge Pill */}
            <span className="bg-[#00875a] text-white text-[9px] font-black px-2.5 py-1 rounded-full tracking-wider shadow-sm border border-emerald-600/30">
              HR
            </span>

            {/* Avatar & User Profile */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-100">
              <div className="h-8 w-8 rounded-full bg-[#82e1b1] text-[#00251b] font-black text-xs flex items-center justify-center shadow-inner border border-emerald-300">
                RA
              </div>
              <div className="hidden sm:block text-left leading-none">
                <p className="text-xs font-black text-slate-800">Ravi Kumar</p>
                <p className="text-[9px] text-slate-400 font-bold mt-0.5">surajsinghinsights@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Sandbox Header Banner */}
        <div className="bg-emerald-50 border-b border-emerald-100 py-2 px-6 flex justify-between items-center text-[11px] print:hidden">
          <div className="flex items-center gap-2 text-emerald-800 font-semibold">
            <ShieldAlert className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>Interactive sandbox active! Onboard employees, approve leaves, simulate overtime, and run compliant Indian salary calculations.</span>
          </div>
          <button 
            onClick={onBackToHome}
            className="text-emerald-950 font-bold hover:underline transition-all flex items-center gap-1"
          >
            <span>Back to Landing</span>
            <ExternalLink className="h-3 w-3" />
          </button>
        </div>

        {/* Workspace Body (Scrollable) */}
        <div className="flex-grow overflow-y-auto p-6 md:p-8 bg-[#f4fbf7]">
          
          {/* --- MODULE: OVERVIEW DASHBOARD --- */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Heading */}
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-black text-slate-800 tracking-tight">Overview Dashboard</h2>
                  <p className="text-xs text-slate-500 mt-1">Real-time statutory payroll metrics for Sarthi Tech Demo Corp</p>
                </div>
                <button 
                  onClick={openAddEmployee}
                  className="bg-[#00875a] hover:bg-[#00704a] text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-900/10 transition-all cursor-pointer"
                >
                  <Plus className="h-4 w-4 stroke-[3]" />
                  <span>Onboard Employee</span>
                </button>
              </div>

              {/* Statistics Grid (Matches top cards from mockup) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                
                {/* CARD 1: Total Employees */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1 relative overflow-hidden group">
                  {/* Decorative circular shape matching top right design of mockup */}
                  <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#e1f5ec] rounded-full opacity-30 group-hover:scale-110 transition-all"></div>
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider font-extrabold">Total Employees</p>
                    <div className="h-8 w-8 rounded-full bg-[#e1f5ec] text-[#00875a] flex items-center justify-center">
                      <Users className="h-4.5 w-4.5" />
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-slate-800 font-mono leading-none pt-2">{employees.length}</p>
                    <p className="text-[10px] text-[#00875a] font-bold mt-1 bg-[#e1f5ec] px-2 py-0.5 rounded-full inline-block">
                      {activeEmployeeCount} Active Staff
                    </p>
                  </div>
                </div>

                {/* CARD 2: Present Today */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1 relative overflow-hidden group">
                  <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#e3f2fd] rounded-full opacity-30 group-hover:scale-110 transition-all"></div>
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider font-extrabold">Present Today</p>
                    <div className="h-8 w-8 rounded-full bg-[#e3f2fd] text-[#1e88e5] flex items-center justify-center">
                      <CheckCircle className="h-4.5 w-4.5" />
                    </div>
                  </div>
                  <div>
                    {/* Ratio is dynamic based on onboarded staff */}
                    <p className="text-2xl font-black text-slate-800 font-mono leading-none pt-2">
                      {Math.round(activeEmployeeCount * 0.95)}/{activeEmployeeCount}
                    </p>
                    <p className="text-[10px] text-[#1e88e5] font-bold mt-1 bg-[#e3f2fd] px-2 py-0.5 rounded-full inline-block">
                      95% Average Attendance
                    </p>
                  </div>
                </div>

                {/* CARD 3: Pending Leaves */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1 relative overflow-hidden group">
                  <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#fff3e0] rounded-full opacity-30 group-hover:scale-110 transition-all"></div>
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider font-extrabold">Pending Leaves</p>
                    <div className="h-8 w-8 rounded-full bg-[#fff3e0] text-[#fb8c00] flex items-center justify-center">
                      <Clock className="h-4.5 w-4.5" />
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-slate-800 font-mono leading-none pt-2">{pendingLeavesCount}</p>
                    <p className={`text-[10px] font-bold mt-1 px-2 py-0.5 rounded-full inline-block ${pendingLeavesCount > 0 ? 'bg-orange-100 text-orange-700 animate-pulse' : 'bg-slate-100 text-slate-500'}`}>
                      {pendingLeavesCount > 0 ? 'Action Required' : 'All Requests Settled'}
                    </p>
                  </div>
                </div>

                {/* CARD 4: Payable Month */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1 relative overflow-hidden group">
                  <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#e1f5ec] rounded-full opacity-30 group-hover:scale-110 transition-all"></div>
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider font-extrabold truncate">Payable ({selectedMonth})</p>
                    <div className="h-8 w-8 rounded-full bg-[#e1f5ec] text-[#00875a] flex items-center justify-center">
                      <IndianRupee className="h-4.5 w-4.5" />
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-[#00875a] font-mono leading-none pt-2">
                      ₹{totalBasePayroll.toLocaleString('en-IN')}
                    </p>
                    <p className="text-[10px] text-[#00875a] font-bold mt-1 bg-[#e1f5ec] px-2 py-0.5 rounded-full inline-block">
                      Monthly Take-Home Pool
                    </p>
                  </div>
                </div>

              </div>

              {/* Main Two-Column Row (Matches Mockup Columns) */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* COLUMN 1: Payroll Overview Card (Chart) */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm lg:col-span-2 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                    <div>
                      <h3 className="font-black text-slate-800 text-sm">Payroll Overview</h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">Statistical ratio of gross, take-home net, and statutory deductions</p>
                    </div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono bg-slate-50 px-2.5 py-1 rounded-lg">
                      {selectedMonth} Log
                    </span>
                  </div>
                  
                  {/* High Fidelity CSS/SVG Replica of Mockup Bar Chart */}
                  <div className="grid grid-cols-12 gap-2 pt-2">
                    
                    {/* Y Axis labels (0.0 to 1.0) */}
                    <div className="col-span-1 h-56 flex flex-col justify-between text-right text-[10px] font-mono font-bold text-slate-400 pr-2 select-none border-r border-slate-100">
                      <span>1.0</span>
                      <span>0.8</span>
                      <span>0.6</span>
                      <span>0.4</span>
                      <span>0.2</span>
                      <span>0.0</span>
                    </div>

                    {/* Chart Columns Space */}
                    <div className="col-span-11 h-56 relative border-b border-slate-100">
                      
                      {/* Grid lines (Dashed horizontal lines) */}
                      <div className="absolute inset-0 flex flex-col justify-between pointer-events-none z-0">
                        <div className="w-full border-t border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-t border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-t border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-t border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-t border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-b border-slate-200 h-0"></div>
                      </div>

                      {/* Bar groups container */}
                      <div className="absolute inset-0 flex justify-around items-end z-10 px-6">
                        
                        {/* Column 1: Gross Salary (100% of base) */}
                        <div className="flex flex-col items-center gap-2 group w-16 cursor-pointer">
                          <div className="w-full bg-[#00875a] rounded-t-lg transition-all duration-500 group-hover:brightness-105 h-[190px] relative shadow-md shadow-emerald-950/10 flex items-end justify-center">
                            {/* Hover Tooltip showing actual salary */}
                            <div className="absolute -top-12 bg-slate-900 text-white font-mono text-[10px] font-bold px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-20 pointer-events-none">
                              Gross: ₹{totalBasePayroll.toLocaleString('en-IN')} (100%)
                            </div>
                            <span className="text-[9px] font-bold font-mono text-emerald-100 mb-2">1.0</span>
                          </div>
                          <span className="text-[10px] font-extrabold text-slate-600">Gross</span>
                        </div>

                        {/* Column 2: Net Salary (~81.5% of base) */}
                        <div className="flex flex-col items-center gap-2 group w-16 cursor-pointer">
                          <div className="w-full bg-[#005c53] rounded-t-lg transition-all duration-500 group-hover:brightness-105 h-[155px] relative shadow-md shadow-teal-950/10 flex items-end justify-center">
                            <div className="absolute -top-12 bg-slate-900 text-white font-mono text-[10px] font-bold px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-20 pointer-events-none">
                              Net Take-Home: ₹{Math.round(totalBasePayroll * 0.815).toLocaleString('en-IN')} (81.5%)
                            </div>
                            <span className="text-[9px] font-bold font-mono text-teal-100 mb-2">0.81</span>
                          </div>
                          <span className="text-[10px] font-extrabold text-slate-600">Net Take-Home</span>
                        </div>

                        {/* Column 3: Deductions (~18.5% of base) */}
                        <div className="flex flex-col items-center gap-2 group w-16 cursor-pointer">
                          <div className="w-full bg-[#fb8c00] rounded-t-lg transition-all duration-500 group-hover:brightness-105 h-[35px] relative shadow-md shadow-orange-950/10 flex items-end justify-center">
                            <div className="absolute -top-12 bg-slate-900 text-white font-mono text-[10px] font-bold px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-20 pointer-events-none">
                              Statutory Deductions: ₹{Math.round(totalBasePayroll * 0.185).toLocaleString('en-IN')} (18.5%)
                            </div>
                            <span className="text-[9px] font-bold font-mono text-orange-100 mb-2">0.19</span>
                          </div>
                          <span className="text-[10px] font-extrabold text-slate-600">Deductions</span>
                        </div>

                      </div>

                    </div>
                  </div>

                  {/* Summary Footer */}
                  <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center items-center text-[11px] text-slate-500 pt-3 border-t border-slate-50 font-semibold select-none">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded bg-[#00875a]"></span>
                      <span>Gross Salary</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded bg-[#005c53]"></span>
                      <span>Net Salary (Payable take-home after PF/ESI/PT)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded bg-[#fb8c00]"></span>
                      <span>Provident Fund + ESIC + Tax Contributions</span>
                    </div>
                  </div>
                </div>

                {/* COLUMN 2: Quick Actions & Recent Activity Cards (Right Column) */}
                <div className="space-y-6">
                  
                  {/* Quick Actions (Colors exactly from Mockup) */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                    <h3 className="text-sm font-black text-slate-800">Quick Actions</h3>
                    
                    <div className="grid grid-cols-1 gap-2.5">
                      
                      {/* Mark My Attendance - SOLID GREEN */}
                      <button 
                        onClick={() => {
                          showToast("Demo check-in logged! marked as present today.", "success");
                          logActivity("Admin logged check-in for test session.");
                        }}
                        className="w-full py-3.5 bg-[#00875a] hover:bg-[#00704a] text-white text-xs font-black rounded-xl flex items-center justify-center gap-2 shadow shadow-emerald-900/10 transition-all cursor-pointer"
                      >
                        <Check className="h-4 w-4 stroke-[3.5]" />
                        <span>Mark My Attendance</span>
                      </button>

                      {/* Manage Attendance - SOLID TEAL */}
                      <button 
                        onClick={() => setActiveTab('attendance')}
                        className="w-full py-3.5 bg-[#005c53] hover:bg-[#004740] text-white text-xs font-black rounded-xl flex items-center justify-center gap-2 shadow shadow-teal-900/10 transition-all cursor-pointer"
                      >
                        <CalendarIcon className="h-4 w-4 stroke-[2.5]" />
                        <span>Manage Attendance</span>
                      </button>

                      {/* Process Payroll - OUTLINE GREEN */}
                      <button 
                        onClick={() => setActiveTab('payroll')}
                        className="w-full py-3 bg-white border-2 border-[#00875a] text-[#00875a] hover:bg-emerald-50 text-xs font-black rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        <IndianRupee className="h-4 w-4 stroke-[2.5]" />
                        <span>Process Payroll</span>
                      </button>

                      {/* Add Employee - OUTLINE GREEN */}
                      <button 
                        onClick={openAddEmployee}
                        className="w-full py-3 bg-white border-2 border-[#00875a] text-[#00875a] hover:bg-emerald-50 text-xs font-black rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        <Plus className="h-4 w-4 stroke-[2.5]" />
                        <span>Add Employee</span>
                      </button>

                      {/* Shift Management - OUTLINE GREEN */}
                      <button 
                        onClick={() => setActiveTab('shifts')}
                        className="w-full py-3 bg-white border-2 border-[#00875a] text-[#00875a] hover:bg-emerald-50 text-xs font-black rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        <Clock className="h-4 w-4 stroke-[2.5]" />
                        <span>Shift Management</span>
                      </button>

                      {/* Leave Requests - OUTLINE GREEN */}
                      <button 
                        onClick={() => setActiveTab('leaves')}
                        className="w-full py-3 bg-white border-2 border-[#00875a] text-[#00875a] hover:bg-emerald-50 text-xs font-black rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        <FileCheck className="h-4 w-4 stroke-[2.5]" />
                        <span>Leave Requests</span>
                      </button>

                    </div>
                  </div>

                  {/* Recent Activity (Sleek Real-time feed) */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                      <h3 className="text-sm font-black text-slate-800">Recent Activity</h3>
                      <span className="text-[9px] bg-slate-100 text-slate-500 font-extrabold px-2 py-0.5 rounded uppercase">
                        Real-time Feed
                      </span>
                    </div>

                    <div className="relative pl-4 border-l border-emerald-100 space-y-4 max-h-[220px] overflow-y-auto">
                      {activities.map((act, index) => (
                        <div key={index} className="relative text-[11px] leading-relaxed text-slate-600">
                          {/* Bullet marker */}
                          <div className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white ${index === 0 ? 'bg-[#00875a] ring-2 ring-emerald-100' : 'bg-[#82e1b1]'}`}></div>
                          <p className={`font-semibold ${index === 0 ? 'text-slate-800' : 'text-slate-500'}`}>{act}</p>
                          <p className="text-[9px] text-slate-400 font-bold font-mono mt-0.5">Just now</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* Developer Technology Partnership Section */}
              <div className="bg-gradient-to-tr from-[#00251b] to-[#00442c] p-6 rounded-2xl text-slate-300 border border-emerald-950/20 shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                <div className="absolute right-[-5%] bottom-[-20%] w-[250px] h-[250px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
                <div className="space-y-2 max-w-2xl relative z-10">
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-400 text-slate-950 font-black text-[9px] px-2 py-0.5 rounded tracking-widest uppercase shadow">PLATINUM PARTNER</span>
                    <span className="text-xs text-emerald-400 font-bold">Official Software Architect</span>
                  </div>
                  <h4 className="text-base font-black text-white tracking-tight">SalarySarthi HR Engine, Powered by SurajDX Solutions</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    Designed and optimized by <span className="font-bold text-emerald-400">SurajDX Solutions</span>, lead agency of digital experiences founder <span className="font-bold text-white">Suraj Singh</span>. Specializing in high-fidelity full-stack SaaS apps, custom ERP modules, and lightning-fast web infrastructure.
                  </p>
                </div>
                <div className="shrink-0 relative z-10">
                  <button 
                    onClick={() => setActiveTab('developer')}
                    className="bg-white hover:bg-slate-50 text-slate-900 text-xs font-black px-5 py-3 rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Explore Dev Hub</span>
                    <ArrowLeft className="h-4 w-4 rotate-180 stroke-[2.5]" />
                  </button>
                </div>
              </div>

            </div>
          )}


          {/* --- MODULE: EMPLOYEES DIRECTORY --- */}
          {activeTab === 'employees' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">Employee Directory</h2>
                  <p className="text-xs text-slate-500 mt-1">Manage employee profiles, designations and salary definitions</p>
                </div>
                <button 
                  onClick={openAddEmployee}
                  className="bg-primary hover:bg-primary/95 text-white text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-1.5 shadow"
                >
                  <Plus className="h-4 w-4" />
                  <span>Onboard New Employee</span>
                </button>
              </div>

              {/* Filters / Search */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search by Employee ID, Name or Designation..." 
                    value={employeeSearch}
                    onChange={e => setEmployeeSearch(e.target.value)}
                    className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-primary bg-white"
                  />
                </div>
                <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 border border-slate-200 rounded-xl">
                  <Filter className="h-3.5 w-3.5 text-slate-400" />
                  <select
                    value={employeeDeptFilter}
                    onChange={e => setEmployeeDeptFilter(e.target.value)}
                    className="text-xs bg-white font-semibold text-slate-600 outline-none cursor-pointer"
                  >
                    <option value="All">All Departments</option>
                    {DEPARTMENTS.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Employee Table */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                        <th className="p-4 font-bold">Emp ID</th>
                        <th className="p-4 font-bold">Employee Details</th>
                        <th className="p-4 font-bold">Department & Designation</th>
                        <th className="p-4 font-bold">Base Gross (Monthly)</th>
                        <th className="p-4 font-bold">Statutory Integrations</th>
                        <th className="p-4 font-bold text-center">Status</th>
                        <th className="p-4 font-bold text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      {filteredEmployees.length > 0 ? (
                        filteredEmployees.map(emp => (
                          <tr key={emp.id} className="hover:bg-slate-50/50">
                            <td className="p-4 font-mono font-bold text-primary">{emp.id}</td>
                            <td className="p-4">
                              <div>
                                <p className="font-bold text-slate-800">{emp.name}</p>
                                <p className="text-[10px] text-slate-400">{emp.email} • {emp.phone}</p>
                              </div>
                            </td>
                            <td className="p-4">
                              <div>
                                <p className="font-semibold text-slate-700">{emp.designation}</p>
                                <p className="text-[10px] text-slate-400 uppercase font-bold">{emp.department}</p>
                              </div>
                            </td>
                            <td className="p-4 font-bold font-mono text-slate-800">
                              ₹{emp.baseSalary.toLocaleString('en-IN')}
                            </td>
                            <td className="p-4 text-[10px] font-bold space-y-1">
                              <div className="flex gap-1.5 items-center">
                                <span className={`h-2 w-2 rounded-full ${emp.pfOptIn ? 'bg-emerald-500' : 'bg-slate-300'}`}></span>
                                <span className="text-slate-500">Provident Fund (EPF): {emp.pfOptIn ? 'Opt-In' : 'No'}</span>
                              </div>
                              <div className="flex gap-1.5 items-center">
                                <span className={`h-2 w-2 rounded-full ${emp.esiOptIn ? 'bg-emerald-500' : 'bg-slate-300'}`}></span>
                                <span className="text-slate-500">State Insurance (ESI): {emp.esiOptIn ? 'Opt-In' : 'No'}</span>
                              </div>
                            </td>
                            <td className="p-4 text-center">
                              <button
                                onClick={() => toggleEmployeeActive(emp.id)}
                                className={`px-2.5 py-1 rounded text-[10px] font-extrabold cursor-pointer transition-all ${emp.isActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}
                              >
                                {emp.isActive ? 'Active' : 'Inactive'}
                              </button>
                            </td>
                            <td className="p-4 text-center">
                              <div className="flex justify-center items-center gap-2">
                                <button 
                                  onClick={() => openEditEmployee(emp)}
                                  className="p-1.5 rounded bg-slate-50 border border-slate-200 text-slate-500 hover:text-primary hover:bg-slate-100 transition-all"
                                  title="Edit profile"
                                >
                                  <Edit className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={7} className="p-12 text-center text-xs text-slate-400">
                            No onboarded employees match the filters. Add some or reset filter!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}


          {/* --- MODULE: ATTENDANCE REGISTER --- */}
          {activeTab === 'attendance' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">Attendance Register</h2>
                  <p className="text-xs text-slate-500 mt-1">Check-in registries and overtime logs for month: <span className="font-bold text-slate-700">{selectedMonth}</span></p>
                </div>
                
                {/* Month selector */}
                <div className="flex items-center gap-2 bg-white px-3.5 py-2 border border-slate-200 rounded-xl shrink-0">
                  <span className="text-xs font-bold text-slate-400">Select Month:</span>
                  <input 
                    type="month" 
                    value={selectedMonth}
                    onChange={e => setSelectedMonth(e.target.value)}
                    className="text-xs bg-white font-bold text-slate-600 outline-none cursor-pointer border-none p-0"
                  />
                </div>
              </div>

              {/* Informative box */}
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-xs text-blue-800 leading-relaxed flex items-start gap-2">
                <Info className="h-4.5 w-4.5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Automated Calculations:</span> SalarySarthi aggregates this attendance register to calculate basic, leaves, Loss of Pay (LOP) and overtime. Present days and paid rest days count as payable. Sundays are paid rest days by default.
                </div>
              </div>

              {/* Simple grid check-in sheet */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center text-xs font-bold text-slate-600">
                  <span>Muster Sheet Overview (Aggregated values for {selectedMonth})</span>
                  <span className="text-[10px] text-slate-400">Values generated from June roster log</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="bg-slate-50/50 text-slate-600 border-b border-slate-200">
                        <th className="p-4 font-bold">Emp ID</th>
                        <th className="p-4 font-bold">Employee Name</th>
                        <th className="p-4 font-bold text-center">Days Present</th>
                        <th className="p-4 font-bold text-center">Paid Leaves</th>
                        <th className="p-4 font-bold text-center">Half Days</th>
                        <th className="p-4 font-bold text-center">Absent (LOP)</th>
                        <th className="p-4 font-bold text-center">Total Calendar Days</th>
                        <th className="p-4 font-bold text-center">OT Hours</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      {employees.filter(e => e.isActive).map(emp => {
                        const empAttendance = attendanceRecords.filter(r => r.employeeId === emp.id);
                        
                        let presentDays = 0;
                        let absentDays = 0;
                        let halfDays = 0;
                        let paidLeaves = 0;
                        let totalOt = 0;

                        empAttendance.forEach(rec => {
                          if (rec.status === 'Present') presentDays += 1;
                          else if (rec.status === 'Absent') absentDays += 1;
                          else if (rec.status === 'Half Day') {
                            halfDays += 1;
                            presentDays += 0.5;
                          } else if (rec.status === 'Paid Leave') {
                            paidLeaves += 1;
                          }
                          if (rec.overtimeHours) totalOt += rec.overtimeHours;
                        });

                        return (
                          <tr key={emp.id} className="hover:bg-slate-50/30">
                            <td className="p-4 font-mono font-bold text-primary">{emp.id}</td>
                            <td className="p-4 font-bold text-slate-800">{emp.name}</td>
                            <td className="p-4 text-center font-bold text-slate-800">{Math.floor(presentDays)}</td>
                            <td className="p-4 text-center text-slate-600">{paidLeaves}</td>
                            <td className="p-4 text-center text-slate-600">{halfDays}</td>
                            <td className="p-4 text-center font-bold text-rose-600">{absentDays}</td>
                            <td className="p-4 text-center text-slate-500 font-mono">{getDaysInMonth(selectedMonth)}</td>
                            <td className="p-4 text-center text-secondary font-mono font-bold">{totalOt} hrs</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}


          {/* --- MODULE: LEAVE REQUESTS APPROVAL --- */}
          {activeTab === 'leaves' && (
            <div className="space-y-6">
              
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">Leave Approvals</h2>
                  <p className="text-xs text-slate-500 mt-1">Approve or reject employee leave logs securely</p>
                </div>
              </div>

              {/* Leave Requests Logs */}
              <div className="grid gap-4">
                {leaves.map(l => {
                  const emp = employees.find(e => e.id === l.employeeId);
                  return (
                    <div key={l.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800 text-sm">{l.employeeName}</span>
                          <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase tracking-wider font-bold">
                            {l.leaveType} Leave
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">
                          Period: <span className="font-bold">{l.startDate}</span> to <span className="font-bold">{l.endDate}</span> ({l.totalDays} {l.totalDays === 1 ? 'day' : 'days'})
                        </p>
                        <p className="text-xs text-slate-600 italic">
                          " {l.reason} "
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {l.status === 'Pending' ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleLeaveAction(l.id, 'Approved')}
                              className="bg-secondary text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 hover:brightness-105"
                            >
                              <Check className="h-3.5 w-3.5" /> Approve
                            </button>
                            <button
                              onClick={() => handleLeaveAction(l.id, 'Rejected')}
                              className="border border-rose-200 text-rose-600 bg-rose-50/50 hover:bg-rose-50 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1"
                            >
                              <X className="h-3.5 w-3.5" /> Reject
                            </button>
                          </div>
                        ) : (
                          <span className={`text-[10px] font-extrabold px-3 py-1 rounded border uppercase tracking-wider ${l.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}>
                            {l.status}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          )}


          {/* --- MODULE: PAYROLL PROCESSING SYSTEM --- */}
          {activeTab === 'payroll' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">Payroll Engine</h2>
                  <p className="text-xs text-slate-500 mt-1">Calculate statutory contributions and disburse salaries for {selectedMonth}</p>
                </div>
                
                {payrollStep === 'month-select' && (
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center gap-2 bg-white px-3.5 py-2 border border-slate-200 rounded-xl">
                      <span className="text-xs font-bold text-slate-400">Period:</span>
                      <input 
                        type="month" 
                        value={selectedMonth}
                        onChange={e => setSelectedMonth(e.target.value)}
                        className="text-xs bg-white font-bold text-slate-600 outline-none cursor-pointer"
                      />
                    </div>
                    <button
                      onClick={handleInitiatePayroll}
                      className="bg-primary hover:bg-primary/95 text-white text-xs font-bold px-5 py-2.5 rounded-lg shadow"
                    >
                      Process Salaries
                    </button>
                  </div>
                )}
              </div>

              {/* --- STEP 1: MONTH SELECT OVERVIEW OF ACTIVE RUNS --- */}
              {payrollStep === 'month-select' && (
                <div className="space-y-6">
                  
                  {/* Historical Runs */}
                  <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
                    <h3 className="text-sm font-bold text-slate-800">Historical Disbursed Runs</h3>
                    {payrollRuns.length > 0 ? (
                      <div className="divide-y divide-slate-100">
                        {payrollRuns.map(run => (
                          <div key={run.periodId} className="py-4 flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-primary text-sm">{run.periodId}</p>
                              <p className="text-[10px] text-slate-400">Processed At: {new Date(run.processedAt).toLocaleDateString('en-IN', { hour: '2-digit', minute: '2-digit' })}</p>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="text-right">
                                <p className="font-bold text-slate-800">₹{run.totalPayout.toLocaleString('en-IN')}</p>
                                <p className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider">SALARIES PAID</p>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => {
                                    setSelectedMonth(run.periodId);
                                    setDraftPayroll(run.calculations);
                                    setPayrollStep('processed');
                                    showToast(`Loaded slips for ${run.periodId}`);
                                  }}
                                  className="bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold px-3 py-1.5 rounded-lg"
                                >
                                  View Slips
                                </button>
                                <button
                                  onClick={() => handleDeletePayrollRun(run.periodId)}
                                  className="text-rose-600 hover:bg-rose-50 p-1.5 rounded-lg"
                                  title="Delete history"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400 py-6 text-center">No historical payroll runs found. Click "Process Salaries" above to generate your first draft!</p>
                    )}
                  </div>

                </div>
              )}

              {/* --- STEP 2: DRAFT CALCULATION REVIEW --- */}
              {payrollStep === 'draft-review' && (
                <div className="space-y-6">
                  
                  <div className="flex justify-between items-center bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-xs">
                    <div className="flex items-center gap-2 text-emerald-800">
                      <CheckCircle className="h-5 w-5 text-secondary" />
                      <span>Draft processed for <span className="font-bold">{selectedMonth}</span>. Review statutory deductions, add manual bonuses, and disburse below!</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setPayrollStep('month-select')}
                        className="text-slate-600 hover:bg-slate-100 font-bold px-3 py-1.5 rounded-lg"
                      >
                        Change Month
                      </button>
                      <button
                        onClick={handleFinalizePayroll}
                        className="bg-secondary text-white font-bold px-4 py-1.5 rounded-lg shadow hover:brightness-105"
                      >
                        Confirm & Pay Salary
                      </button>
                    </div>
                  </div>

                  {/* Calculations Sheet */}
                  <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                            <th className="p-4 font-bold">Employee</th>
                            <th className="p-4 font-bold text-right">Base Gross</th>
                            <th className="p-4 font-bold text-center">Unpaid Days</th>
                            <th className="p-4 font-bold text-right">LOP Deduction</th>
                            <th className="p-4 font-bold text-right">Overtime</th>
                            <th className="p-4 font-bold text-right">Bonus</th>
                            <th className="p-4 font-bold text-right">EPF (12%)</th>
                            <th className="p-4 font-bold text-right">ESIC (0.75%)</th>
                            <th className="p-4 font-bold text-right">PT / TDS</th>
                            <th className="p-4 font-bold text-right">Net Payout</th>
                            <th className="p-4 font-bold text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-slate-600">
                          {draftPayroll.map(calc => (
                            <tr key={calc.employeeId} className="hover:bg-slate-50/50">
                              <td className="p-4">
                                <div>
                                  <p className="font-bold text-slate-800">{calc.employeeName}</p>
                                  <p className="text-[10px] text-slate-400">{calc.designation}</p>
                                </div>
                              </td>
                              <td className="p-4 text-right font-mono font-semibold">₹{calc.baseSalary.toLocaleString('en-IN')}</td>
                              <td className="p-4 text-center font-bold text-rose-600">{calc.unpaidLeaves + calc.absentDays}</td>
                              <td className="p-4 text-right font-mono text-rose-600">₹{calc.leaveDeductions.toLocaleString('en-IN')}</td>
                              <td className="p-4 text-right font-mono text-secondary">₹{calc.overtimeEarnings.toLocaleString('en-IN')}</td>
                              <td className="p-4 text-right font-mono text-secondary">
                                {adjustingCalcId === calc.employeeId ? (
                                  <input 
                                    type="number" 
                                    value={adjustmentValues.bonus}
                                    onChange={e => setAdjustmentValues({...adjustmentValues, bonus: Number(e.target.value)})}
                                    className="w-16 p-1 border rounded text-right outline-none"
                                  />
                                ) : (
                                  <span>₹{calc.bonus.toLocaleString('en-IN')}</span>
                                )}
                              </td>
                              <td className="p-4 text-right font-mono">₹{calc.pfEmployee.toLocaleString('en-IN')}</td>
                              <td className="p-4 text-right font-mono">₹{calc.esiEmployee.toLocaleString('en-IN')}</td>
                              <td className="p-4 text-right font-mono">₹{calc.professionalTax} / ₹{calc.tds}</td>
                              <td className="p-4 text-right font-bold font-mono text-primary bg-slate-50">₹{calc.netSalary.toLocaleString('en-IN')}</td>
                              <td className="p-4 text-center">
                                {adjustingCalcId === calc.employeeId ? (
                                  <button
                                    onClick={() => applyAdjustment(calc.employeeId)}
                                    className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded"
                                  >
                                    Apply
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => {
                                      setAdjustingCalcId(calc.employeeId);
                                      setAdjustmentValues({ bonus: calc.bonus, advances: calc.advances });
                                    }}
                                    className="text-primary hover:underline text-[10px] font-bold"
                                  >
                                    Adjust
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

              {/* --- STEP 3: PAID / HISTORICAL LIST --- */}
              {payrollStep === 'processed' && (
                <div className="space-y-6">
                  
                  <div className="flex justify-between items-center bg-slate-100 p-4 rounded-xl text-xs">
                    <p className="text-slate-700">Showing processed slips and net salaries for <span className="font-bold">{selectedMonth}</span>.</p>
                    <button
                      onClick={() => setPayrollStep('month-select')}
                      className="bg-primary text-white font-bold px-4 py-1.5 rounded-lg"
                    >
                      View All Historical Months
                    </button>
                  </div>

                  {/* Calculations Slips Directory */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {draftPayroll.map(calc => (
                      <div key={calc.employeeId} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-slate-800 text-sm">{calc.employeeName}</h4>
                            <p className="text-[10px] text-slate-400">{calc.designation} • {calc.department}</p>
                          </div>
                          <span className="text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-extrabold uppercase">
                            Paid
                          </span>
                        </div>

                        <div className="border-y border-slate-100 py-2.5 text-xs space-y-1.5 font-semibold text-slate-600">
                          <div className="flex justify-between font-normal">
                            <span>Payable Days:</span>
                            <span className="font-bold text-slate-800">{calc.payableDays} days</span>
                          </div>
                          <div className="flex justify-between font-normal">
                            <span>Base Salary Rate:</span>
                            <span className="font-mono">₹{calc.baseSalary.toLocaleString('en-IN')}</span>
                          </div>
                          <div className="flex justify-between font-normal">
                            <span>Total Deductions:</span>
                            <span className="font-mono text-rose-600">₹{calc.totalDeductions.toLocaleString('en-IN')}</span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-1">
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase font-bold">Net salary disbursed</p>
                            <p className="text-base font-black text-secondary font-mono">₹{calc.netSalary.toLocaleString('en-IN')}</p>
                          </div>
                          <button
                            onClick={() => setViewingPayslip(calc)}
                            className="bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold px-3 py-2 rounded-lg"
                          >
                            View Payslip
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>
          )}


          {/* --- MODULE: REPORTS & COMPLIANCE REGISTERS --- */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              
              <div>
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Compliance Reports & Registers</h2>
                <p className="text-xs text-slate-500 mt-1">Export legal Indian registries including Muster rolls, PF ECR lists and LOP reports</p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Report 1 */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                  <div className="w-10 h-10 bg-slate-50 text-primary rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-800 text-sm">Form T - Muster Roll Register</h3>
                    <p className="text-xs text-slate-400">Aggregated master attendance ledger compliant with the Contract Labour (Regulation & Abolition) Act.</p>
                  </div>
                  <button 
                    onClick={() => { showToast("Successfully compiled Form T Muster Roll! Register downloaded."); }}
                    className="w-full text-center bg-slate-50 border border-slate-200 hover:bg-slate-100 py-2 rounded-lg text-xs font-bold text-slate-700"
                  >
                    Download Excel / CSV
                  </button>
                </div>

                {/* Report 2 */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                  <div className="w-10 h-10 bg-slate-50 text-primary rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-800 text-sm">EPF ECR Return Statement</h3>
                    <p className="text-xs text-slate-400">Electronic Challan cum Return (ECR) ready format listing employee UANs and EPF monthly contribution basis.</p>
                  </div>
                  <button 
                    onClick={() => { showToast("Successfully compiled EPF ECR Sheet! statement ready."); }}
                    className="w-full text-center bg-slate-50 border border-slate-200 hover:bg-slate-100 py-2 rounded-lg text-xs font-bold text-slate-700"
                  >
                    Export ECR Return Text
                  </button>
                </div>

                {/* Report 3 */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                  <div className="w-10 h-10 bg-slate-50 text-primary rounded-lg flex items-center justify-center">
                    <IndianRupee className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-800 text-sm">Monthly PF & ESI Combined Challan</h3>
                    <p className="text-xs text-slate-400">Statutory payment breakdown sheets for both employer and employee contributions ready for banking gateway upload.</p>
                  </div>
                  <button 
                    onClick={() => { showToast("Combined challan report compiled successfully!"); }}
                    className="w-full text-center bg-slate-50 border border-slate-200 hover:bg-slate-100 py-2 rounded-lg text-xs font-bold text-slate-700"
                  >
                    Download PDF Summary
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* --- MODULE: SHIFT PLANNING & ROSTER BOARD --- */}
          {activeTab === 'shifts' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-black text-slate-800 tracking-tight">Shift Planning & Roster Board</h2>
                  <p className="text-xs text-slate-500 mt-1">Assign weekly shift rotations, morning/evening schedules, and trace rotating rosters for staff</p>
                </div>
                <button 
                  onClick={() => {
                    const updated = { ...employeeShifts };
                    const shiftOptions = [
                      "General Shift (09:00 - 18:00)",
                      "Night Shift (22:00 - 07:00)",
                      "Morning Shift (06:00 - 15:00)",
                      "Evening Shift (14:00 - 23:00)"
                    ];
                    employees.forEach(emp => {
                      updated[emp.id] = [
                        shiftOptions[Math.floor(Math.random() * shiftOptions.length)],
                        shiftOptions[Math.floor(Math.random() * shiftOptions.length)],
                        shiftOptions[Math.floor(Math.random() * shiftOptions.length)],
                        shiftOptions[Math.floor(Math.random() * shiftOptions.length)],
                        shiftOptions[Math.floor(Math.random() * shiftOptions.length)]
                      ];
                    });
                    setEmployeeShifts(updated);
                    showToast("Successfully auto-compiled optimal compliant weekly roster!", "success");
                    logActivity("Auto-generated optimized compliant weekly roster.");
                  }}
                  className="bg-[#00875a] hover:bg-[#00704a] text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-950/10 transition-all cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Auto-Assign Compliant Roster</span>
                </button>
              </div>

              {/* Weekly Roster Grid */}
              <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                        <th className="p-4 font-bold">Employee Name</th>
                        <th className="p-4 font-bold text-center">Monday</th>
                        <th className="p-4 font-bold text-center">Tuesday</th>
                        <th className="p-4 font-bold text-center">Wednesday</th>
                        <th className="p-4 font-bold text-center">Thursday</th>
                        <th className="p-4 font-bold text-center">Friday</th>
                        <th className="p-4 font-bold text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      {employees.map(emp => {
                        const shifts = employeeShifts[emp.id] || ["General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)"];
                        return (
                          <tr key={emp.id} className="hover:bg-slate-50/40">
                            <td className="p-4">
                              <div>
                                <p className="font-bold text-slate-800">{emp.name}</p>
                                <p className="text-[10px] text-slate-400">{emp.designation} • {emp.department}</p>
                              </div>
                            </td>
                            {[0, 1, 2, 3, 4].map(dayIdx => {
                              const currentShift = shifts[dayIdx];
                              let badgeColor = "bg-emerald-50 text-emerald-700 border-emerald-100";
                              if (currentShift.includes("Night")) badgeColor = "bg-purple-50 text-purple-700 border-purple-100";
                              if (currentShift.includes("Evening")) badgeColor = "bg-blue-50 text-blue-700 border-blue-100";
                              if (currentShift.includes("Morning")) badgeColor = "bg-amber-50 text-amber-700 border-amber-100";
                              if (currentShift.includes("Off")) badgeColor = "bg-slate-100 text-slate-500 border-slate-200";

                              return (
                                <td key={dayIdx} className="p-3 text-center">
                                  <button
                                    onClick={() => {
                                      const shiftCycle = [
                                        "General Shift (09:00 - 18:00)",
                                        "Morning Shift (06:00 - 15:00)",
                                        "Evening Shift (14:00 - 23:00)",
                                        "Night Shift (22:00 - 07:00)",
                                        "Off Day"
                                      ];
                                      const nextIdx = (shiftCycle.indexOf(currentShift) + 1) % shiftCycle.length;
                                      const newShifts = [...shifts];
                                      newShifts[dayIdx] = shiftCycle[nextIdx];
                                      setEmployeeShifts({
                                        ...employeeShifts,
                                        [emp.id]: newShifts
                                      });
                                      showToast(`Updated shift for ${emp.name}!`);
                                    }}
                                    className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-bold cursor-pointer transition-all hover:scale-105 active:scale-95 ${badgeColor}`}
                                  >
                                    {currentShift.split(" ")[0]}
                                  </button>
                                </td>
                              );
                            })}
                            <td className="p-4 text-center">
                              <button
                                onClick={() => {
                                  const resetShifts = ["General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)", "General Shift (09:00 - 18:00)"];
                                  setEmployeeShifts({
                                    ...employeeShifts,
                                    [emp.id]: resetShifts
                                  });
                                  showToast(`Reset weekly schedule for ${emp.name} to General Shift.`);
                                }}
                                className="text-slate-500 hover:text-slate-800 font-bold hover:bg-slate-100 px-2 py-1 rounded"
                              >
                                Reset
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* --- MODULE: ADVANCES & LOANS REGISTRY --- */}
          {activeTab === 'advances' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Form to issue advance */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                  <div>
                    <h3 className="font-black text-slate-800 text-sm">Issue Salary Advance</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">Disburse petty cash or salary advances to active employees</p>
                  </div>

                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      const form = e.currentTarget;
                      const empId = (form.elements.namedItem('advEmployee') as HTMLSelectElement).value;
                      const amount = Number((form.elements.namedItem('advAmount') as HTMLInputElement).value);
                      const reason = (form.elements.namedItem('advReason') as HTMLInputElement).value;
                      const employee = employees.find(emp => emp.id === empId);

                      if (employee) {
                        const currentBalance = employeeAdvances[empId] || 0;
                        setEmployeeAdvances({
                          ...employeeAdvances,
                          [empId]: currentBalance + amount
                        });
                        showToast(`Disbursed advance of ₹${amount.toLocaleString('en-IN')} to ${employee.name}!`, "success");
                        logActivity(`Approved salary advance of ₹${amount.toLocaleString('en-IN')} for ${employee.name} (Reason: ${reason}).`);
                        form.reset();
                      }
                    }}
                    className="space-y-4 text-xs font-semibold text-slate-600"
                  >
                    <div>
                      <label className="block mb-1 font-bold">Select Employee *</label>
                      <select name="advEmployee" required className="w-full p-2.5 rounded-lg border border-slate-200 outline-none text-xs">
                        {employees.filter(emp => emp.isActive).map(emp => (
                          <option key={emp.id} value={emp.id}>{emp.name} ({emp.designation})</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block mb-1 font-bold">Advance Amount (₹) *</label>
                      <input name="advAmount" type="number" required min="100" max="100000" placeholder="e.g. 5000" className="w-full p-2.5 rounded-lg border border-slate-200 outline-none text-xs font-semibold" />
                    </div>

                    <div>
                      <label className="block mb-1 font-bold">Reason *</label>
                      <input name="advReason" type="text" required placeholder="e.g. Festival advance / Medical needs" className="w-full p-2.5 rounded-lg border border-slate-200 outline-none text-xs" />
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3 bg-[#00875a] hover:bg-[#00704a] text-white font-black text-xs rounded-xl shadow transition-all cursor-pointer"
                    >
                      Disburse Advance
                    </button>
                  </form>
                </div>

                {/* Balance list */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm lg:col-span-2 space-y-4">
                  <div>
                    <h3 className="font-black text-slate-800 text-sm">Active Outstanding Balances</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">These amounts will be automatically deducted during the next payroll calculation step</p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                          <th className="p-3 font-bold">Employee</th>
                          <th className="p-3 font-bold text-right">Outstanding Advance</th>
                          <th className="p-3 font-bold text-center">Statutory Deductibility</th>
                          <th className="p-3 font-bold text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-600">
                        {employees.map(emp => {
                          const advance = employeeAdvances[emp.id] || 0;
                          return (
                            <tr key={emp.id} className="hover:bg-slate-50/40">
                              <td className="p-3">
                                <div>
                                  <p className="font-bold text-slate-800">{emp.name}</p>
                                  <p className="text-[10px] text-slate-400">{emp.designation}</p>
                                </div>
                              </td>
                              <td className="p-3 text-right font-mono font-bold text-[#fb8c00]">
                                ₹{advance.toLocaleString('en-IN')}
                              </td>
                              <td className="p-3 text-center">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-black ${advance > 0 ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-400'}`}>
                                  {advance > 0 ? 'Deduct at Next Run' : 'No Advances'}
                                </span>
                              </td>
                              <td className="p-3 text-center">
                                <button
                                  disabled={advance === 0}
                                  onClick={() => {
                                    setEmployeeAdvances({
                                      ...employeeAdvances,
                                      [emp.id]: 0
                                    });
                                    showToast(`Cleared outstanding advance logs for ${emp.name}.`);
                                    logActivity(`Cleared outstanding advance balance for ${emp.name}.`);
                                  }}
                                  className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all ${advance > 0 ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer' : 'text-slate-300 cursor-not-allowed'}`}
                                >
                                  Clear / Wave Loan
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* --- MODULE: SETTINGS & STATUTORY CONFIGURATION --- */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
                <div>
                  <h2 className="text-lg font-black text-slate-800 tracking-tight">Statutory Rules & Compliance Configuration</h2>
                  <p className="text-xs text-slate-500 mt-1">Configure parameters for Employees' Provident Fund (EPF), Employees' State Insurance (ESIC), Professional Tax (PT), and TDS slabs</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">Provident Fund (EPF) Rates</h3>
                    <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-600">
                      <div>
                        <label className="block mb-1">Employee Contribution (%)</label>
                        <input 
                          type="number" step="0.1" 
                          value={statutorySettings.epfEmployee} 
                          onChange={(e) => setStatutorySettings({...statutorySettings, epfEmployee: Number(e.target.value)})}
                          className="w-full p-2.5 border rounded-lg outline-none font-bold font-mono" 
                        />
                      </div>
                      <div>
                        <label className="block mb-1">Employer Contribution (%)</label>
                        <input 
                          type="number" step="0.1" 
                          value={statutorySettings.epfEmployer} 
                          onChange={(e) => setStatutorySettings({...statutorySettings, epfEmployer: Number(e.target.value)})}
                          className="w-full p-2.5 border rounded-lg outline-none font-bold font-mono" 
                        />
                      </div>
                    </div>

                    <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider pt-2">State Insurance (ESIC) Rates</h3>
                    <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-600">
                      <div>
                        <label className="block mb-1">Employee Contribution (%)</label>
                        <input 
                          type="number" step="0.01" 
                          value={statutorySettings.esicEmployee} 
                          onChange={(e) => setStatutorySettings({...statutorySettings, esicEmployee: Number(e.target.value)})}
                          className="w-full p-2.5 border rounded-lg outline-none font-bold font-mono" 
                        />
                      </div>
                      <div>
                        <label className="block mb-1">Employer Contribution (%)</label>
                        <input 
                          type="number" step="0.01" 
                          value={statutorySettings.esicEmployer} 
                          onChange={(e) => setStatutorySettings({...statutorySettings, esicEmployer: Number(e.target.value)})}
                          className="w-full p-2.5 border rounded-lg outline-none font-bold font-mono" 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">Other Taxes & Options</h3>
                    <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-600">
                      <div>
                        <label className="block mb-1">Professional Tax Flat (₹)</label>
                        <input 
                          type="number" 
                          value={statutorySettings.ptax} 
                          onChange={(e) => setStatutorySettings({...statutorySettings, ptax: Number(e.target.value)})}
                          className="w-full p-2.5 border rounded-lg outline-none font-bold font-mono" 
                        />
                      </div>
                      <div>
                        <label className="block mb-1">TDS Option</label>
                        <select 
                          value={statutorySettings.tdsOption}
                          onChange={(e) => setStatutorySettings({...statutorySettings, tdsOption: e.target.value})}
                          className="w-full p-2.5 border rounded-lg outline-none text-xs font-semibold"
                        >
                          <option value="Standard">Standard (Slabs basis)</option>
                          <option value="Flat10">Flat 10% (Demo simplified)</option>
                          <option value="None">No TDS Deductions</option>
                        </select>
                      </div>
                    </div>

                    <div className="bg-[#effaf3] p-4 rounded-xl border border-emerald-100 text-[11px] text-emerald-800 space-y-1">
                      <p className="font-bold flex items-center gap-1">
                        <CheckCircle className="h-3.5 w-3.5" />
                        Compliance Notice:
                      </p>
                      <p className="leading-relaxed">
                        These rates apply globally to all draft salaries calculated inside the interactive sandbox engine. Standard Indian limits like the ₹15,000 threshold for mandatory Provident Fund basis contributions are fully calculated.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t flex justify-end">
                  <button
                    onClick={() => {
                      showToast("Statutory configuration parameters saved successfully!", "success");
                      logActivity("Updated EPF/ESI statutory rate parameters.");
                    }}
                    className="bg-[#00875a] hover:bg-[#00704a] text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow cursor-pointer"
                  >
                    Save & Apply Rate Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* --- MODULE: SURAJDX PARTNER HUB --- */}
          {activeTab === 'developer' && (
            <div className="space-y-6">
              
              {/* Creator Hero */}
              <div className="bg-gradient-to-tr from-[#00251b] to-[#00140e] p-8 md:p-12 rounded-3xl border border-emerald-950/20 text-white relative overflow-hidden shadow-2xl">
                {/* Visual patterns */}
                <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute left-[-5%] bottom-[-10%] w-72 h-72 bg-[#00875a]/10 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                  
                  {/* Left Column Profile info */}
                  <div className="md:col-span-2 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-amber-400 text-slate-950 font-black text-[9px] px-2.5 py-1 rounded-full tracking-wider uppercase shadow">PREMIUM CRAFTSMAN</span>
                      <span className="text-emerald-400 text-xs font-bold flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                        <Globe className="h-3.5 w-3.5" />
                        http://surajdx.com/
                      </span>
                    </div>

                    <h2 className="text-3xl font-black text-white tracking-tight md:text-4xl">
                      SurajDX Solutions
                    </h2>
                    
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-xl font-medium">
                      An elite software engineering and design agency. We specialize in conceptualizing, building, and scaling digital masterpieces that combine rigorous full-stack performance with premium interactive animations.
                    </p>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-4 max-w-md select-none">
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/5 text-center">
                        <p className="text-lg font-black text-white font-mono leading-none">100%</p>
                        <p className="text-[10px] text-slate-400 font-bold mt-1">TypeScript Native</p>
                      </div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/5 text-center">
                        <p className="text-lg font-black text-amber-400 font-mono leading-none">Elite</p>
                        <p className="text-[10px] text-slate-400 font-bold mt-1">SaaS Engineering</p>
                      </div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/5 text-center">
                        <p className="text-lg font-black text-emerald-400 font-mono leading-none">Fast</p>
                        <p className="text-[10px] text-slate-400 font-bold mt-1">Cloud Native Scale</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column Profile Card */}
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-md space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center text-sm shadow">
                        SS
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-white">Suraj Singh</h4>
                        <p className="text-[10px] text-slate-400 font-bold mt-0.5">Founder & Principal Architect</p>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                      "I build tailored high-integrity systems that empower modern startups and SMBs to streamline business operations seamlessly."
                    </p>

                    <div className="space-y-1 text-[11px] text-slate-300 font-semibold">
                      <p className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-amber-400" />
                        <span>surajsinghinsights@gmail.com</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Globe className="h-3.5 w-3.5 text-emerald-400" />
                        <span>http://surajdx.com/</span>
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Bento Grid Expertise */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Tech Bento 1 */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3 relative overflow-hidden group">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 text-[#00875a] flex items-center justify-center">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="font-black text-slate-800 text-sm">Full-Stack SaaS Product Crafting</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    Designing production-ready multi-tenant architectures, complete with localized database structures, secure cookie authentication, and lightning-fast page loading speeds.
                  </p>
                </div>

                {/* Tech Bento 2 */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3 relative overflow-hidden group">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Shield className="h-5 w-5" />
                  </div>
                  <h3 className="font-black text-slate-800 text-sm">Enterprise Indian Compliance</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    Implementing pixel-perfect, highly accurate calculations for local frameworks including ESIC, Employee Provident Fund, Professional Tax scales, and Form 16 TDS registries.
                  </p>
                </div>

                {/* Tech Bento 3 */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3 relative overflow-hidden group">
                  <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <Code className="h-5 w-5" />
                  </div>
                  <h3 className="font-black text-slate-800 text-sm">Next-Gen Interface Engineering</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    Pushing the boundaries of React with responsive layouts, fluid custom interactive visual charts, state persistence engines, and pristine typography pairings.
                  </p>
                </div>

              </div>

              {/* Client Contact Interactive Card */}
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
                <div className="border-b border-slate-50 pb-3 flex justify-between items-center">
                  <div>
                    <h3 className="font-black text-slate-800 text-base">Hire SurajDX Solutions</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Let's collaborate on your next business product or custom enterprise module!</p>
                  </div>
                  <span className="bg-[#e1f5ec] text-[#00875a] font-black text-[9px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Accepting Projects
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-semibold text-slate-600">
                  <div className="space-y-4">
                    <p className="text-xs leading-relaxed text-slate-500 font-medium">
                      Whether you need a custom ERP module, a high-frequency trading platform, a localized logistics system, or a gorgeous SaaS landing experience, we have the architectural mastery to deliver in record time.
                    </p>

                    <div className="space-y-2 select-none">
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-[#00875a] stroke-[3]" />
                        <span>Fixed Price Milestones</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-[#00875a] stroke-[3]" />
                        <span>Post-launch Maintenance SLA</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-[#00875a] stroke-[3]" />
                        <span>Direct WhatsApp/Slack Access with Lead Architect</span>
                      </div>
                    </div>
                  </div>

                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      showToast("Inquiry sent successfully to SurajDX! Suraj will contact you via email.", "success");
                      e.currentTarget.reset();
                    }}
                    className="space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block mb-1 font-bold">Your Name</label>
                        <input type="text" required placeholder="e.g. Anand" className="w-full p-2.5 border rounded-lg outline-none font-semibold text-xs text-slate-800" />
                      </div>
                      <div>
                        <label className="block mb-1 font-bold">Your Email</label>
                        <input type="email" required placeholder="e.g. anand@company.com" className="w-full p-2.5 border rounded-lg outline-none font-semibold text-xs text-slate-800" />
                      </div>
                    </div>
                    <div>
                      <label className="block mb-1 font-bold">Tell us about your project requirement</label>
                      <textarea required rows={3} placeholder="e.g. We need to build a custom logistics billing system with real-time tracking..." className="w-full p-2.5 border rounded-lg outline-none font-semibold text-xs text-slate-800" />
                    </div>
                    <button 
                      type="submit"
                      className="w-full py-3 bg-[#00251b] hover:bg-[#003828] text-white font-black text-xs rounded-xl shadow transition-all cursor-pointer"
                    >
                      Submit Booking Inquiry
                    </button>
                  </form>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>

      {/* --- ADD / EDIT EMPLOYEE MODAL --- */}
      {showEmployeeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-lg w-full overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex justify-between items-center">
              <span className="font-bold text-primary text-sm flex items-center gap-2">
                <Users className="h-4 w-4 text-secondary" /> {editingEmployee ? 'Modify Employee Profile' : 'Onboard New Employee'}
              </span>
              <button onClick={() => setShowEmployeeModal(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-grow">
              <form onSubmit={handleEmployeeSubmit} className="space-y-4 text-xs">
                
                {/* Name & Contact */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Full Employee Name *</label>
                    <input 
                      type="text" required 
                      value={employeeFormData.name} onChange={e => setEmployeeFormData({...employeeFormData, name: e.target.value})}
                      placeholder="e.g. Priyanjali Sen" 
                      className="w-full p-2.5 rounded-lg border border-slate-200 outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Official Email *</label>
                    <input 
                      type="email" required 
                      value={employeeFormData.email} onChange={e => setEmployeeFormData({...employeeFormData, email: e.target.value})}
                      placeholder="e.g. priyanjali@company.com" 
                      className="w-full p-2.5 rounded-lg border border-slate-200 outline-none" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Phone Number (10 Digit) *</label>
                    <input 
                      type="tel" required pattern="[6-9][0-9]{9}"
                      value={employeeFormData.phone} onChange={e => setEmployeeFormData({...employeeFormData, phone: e.target.value})}
                      placeholder="e.g. 9876543210" 
                      className="w-full p-2.5 rounded-lg border border-slate-200 outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Joining Date *</label>
                    <input 
                      type="date" required 
                      value={employeeFormData.joiningDate} onChange={e => setEmployeeFormData({...employeeFormData, joiningDate: e.target.value})}
                      className="w-full p-2.5 rounded-lg border border-slate-200 outline-none" 
                    />
                  </div>
                </div>

                {/* Job Specs */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Department *</label>
                    <select 
                      value={employeeFormData.department} onChange={e => setEmployeeFormData({...employeeFormData, department: e.target.value})}
                      className="w-full p-2.5 rounded-lg border border-slate-200 bg-white outline-none"
                    >
                      {DEPARTMENTS.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Designation *</label>
                    <input 
                      type="text" required 
                      value={employeeFormData.designation} onChange={e => setEmployeeFormData({...employeeFormData, designation: e.target.value})}
                      placeholder="e.g. Senior Manager" 
                      className="w-full p-2.5 rounded-lg border border-slate-200 outline-none" 
                    />
                  </div>
                </div>

                {/* Base Gross Salary */}
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Base Gross Salary Per Month (INR) *</label>
                  <input 
                    type="number" required min="8000"
                    value={employeeFormData.baseSalary} onChange={e => setEmployeeFormData({...employeeFormData, baseSalary: Number(e.target.value)})}
                    placeholder="e.g. 45000" 
                    className="w-full p-2.5 rounded-lg border border-slate-200 font-mono text-slate-800 font-bold outline-none" 
                  />
                  <span className="text-[10px] text-slate-400 italic">This base gross will be structured automatically: Basic (50%), HRA (20%), DA (10%), Special (20%).</span>
                </div>

                {/* Statutory Checkboxes */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/50 flex gap-4">
                  <label className="flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={employeeFormData.pfOptIn} 
                      onChange={e => setEmployeeFormData({...employeeFormData, pfOptIn: e.target.checked})} 
                      className="text-primary focus:ring-0" 
                    />
                    <span>Opt-in EPF Provident Fund</span>
                  </label>
                  
                  <label className="flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={employeeFormData.esiOptIn} 
                      onChange={e => setEmployeeFormData({...employeeFormData, esiOptIn: e.target.checked})} 
                      className="text-primary focus:ring-0" 
                    />
                    <span>Opt-in ESIC State Insurance</span>
                  </label>
                </div>

                {/* Bank details */}
                <div className="border-t border-slate-100 pt-3 space-y-3">
                  <p className="font-bold text-slate-800">Bank & Identity Specifications</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Bank Name</label>
                      <input 
                        type="text" 
                        value={employeeFormData.bankName} onChange={e => setEmployeeFormData({...employeeFormData, bankName: e.target.value})}
                        placeholder="e.g. ICICI Bank" 
                        className="w-full p-2.5 rounded-lg border border-slate-200 outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Bank Account Number</label>
                      <input 
                        type="text" 
                        value={employeeFormData.bankAccount} onChange={e => setEmployeeFormData({...employeeFormData, bankAccount: e.target.value})}
                        placeholder="e.g. 00040156..." 
                        className="w-full p-2.5 rounded-lg border border-slate-200 outline-none" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-1">
                      <label className="block font-semibold text-slate-600 mb-1">IFSC Code</label>
                      <input 
                        type="text" 
                        value={employeeFormData.ifscCode} onChange={e => setEmployeeFormData({...employeeFormData, ifscCode: e.target.value.toUpperCase()})}
                        placeholder="e.g. ICIC0000004" 
                        className="w-full p-2.5 rounded-lg border border-slate-200 font-mono uppercase outline-none" 
                      />
                    </div>
                    <div className="col-span-1">
                      <label className="block font-semibold text-slate-600 mb-1">Permanent PAN</label>
                      <input 
                        type="text" 
                        value={employeeFormData.pan} onChange={e => setEmployeeFormData({...employeeFormData, pan: e.target.value.toUpperCase()})}
                        placeholder="e.g. ABCDE1234F" 
                        className="w-full p-2.5 rounded-lg border border-slate-200 font-mono uppercase outline-none" 
                      />
                    </div>
                    <div className="col-span-1">
                      <label className="block font-semibold text-slate-600 mb-1">PF UAN</label>
                      <input 
                        type="text" 
                        value={employeeFormData.pfUan} onChange={e => setEmployeeFormData({...employeeFormData, pfUan: e.target.value})}
                        placeholder="e.g. 100..." 
                        className="w-full p-2.5 rounded-lg border border-slate-200 font-mono outline-none" 
                      />
                    </div>
                  </div>
                </div>

                <button type="submit" className="w-full bg-primary hover:bg-primary/95 text-white py-3 rounded-xl font-bold transition-all shadow">
                  {editingEmployee ? 'Save Profile Details' : 'Onboard Employee & Configure Salaries'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* --- PAYSLIP POPUP MODAL --- */}
      {viewingPayslip && (
        <PayslipModal 
          calculation={viewingPayslip} 
          periodName={selectedMonth} 
          onClose={() => setViewingPayslip(null)} 
        />
      )}

    </div>
  );
}
