/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Printer, Download, Landmark, FileText, Verified } from 'lucide-react';
import { PayrollCalculation } from '../types';

interface PayslipModalProps {
  calculation: PayrollCalculation;
  periodName: string;
  onClose: () => void;
}

export function numberToIndianWords(num: number): string {
  const rounded = Math.round(num);
  if (rounded === 0) return 'Zero';
  
  const a = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'
  ];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function convertLessThanThousand(n: number): string {
    if (n < 20) return a[n];
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    if (n < 100) return b[tens] + (ones !== 0 ? ' ' + a[ones] : '');
    const hundreds = Math.floor(n / 100);
    const remainder = n % 100;
    return a[hundreds] + ' Hundred' + (remainder !== 0 ? ' and ' + convertLessThanThousand(remainder) : '');
  }

  let temp = rounded;
  let words = '';

  const crores = Math.floor(temp / 10000000);
  temp %= 10000000;
  if (crores > 0) {
    words += convertLessThanThousand(crores) + ' Crore ';
  }

  const lakhs = Math.floor(temp / 100000);
  temp %= 100000;
  if (lakhs > 0) {
    words += convertLessThanThousand(lakhs) + ' Lakh ';
  }

  const thousands = Math.floor(temp / 1000);
  temp %= 1000;
  if (thousands > 0) {
    words += convertLessThanThousand(thousands) + ' Thousand ';
  }

  if (temp > 0) {
    words += convertLessThanThousand(temp);
  }

  return words.trim() + ' Rupees Only';
}

export default function PayslipModal({ calculation, periodName, onClose }: PayslipModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4 backdrop-blur-sm animate-fade-in print:p-0 print:bg-white print:backdrop-blur-none">
      <div className="relative w-full max-w-4xl rounded-2xl bg-white shadow-2xl border border-outline-variant/60 flex flex-col max-h-[95vh] print:max-h-full print:shadow-none print:border-none print:rounded-none">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50 rounded-t-2xl print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <span className="font-semibold text-primary">Payslip for {calculation.employeeName} ({periodName})</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all text-sm font-medium"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Payslip Content (Scrollable) */}
        <div className="overflow-y-auto p-8 print:p-0 print:overflow-visible flex-grow" id="printable-payslip">
          <div className="border border-slate-300 p-6 md:p-8 rounded-xl print:border-slate-400 print:rounded-none">
            
            {/* Header / Company Branding */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-2 border-primary/20 pb-6 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-primary tracking-tight">SalarySarthi</span>
                  <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200 font-medium flex items-center gap-0.5">
                    <Verified className="h-3 w-3" /> VERIFIED
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Sarthi Technologies Private Limited</p>
                <p className="text-xs text-slate-400">DLF Cyber City, Phase 3, Gurugram, Haryana - 122002</p>
              </div>
              <div className="text-right md:text-right text-xs text-slate-500 space-y-1">
                <h4 className="text-lg font-bold text-slate-800">SALARY SLIP</h4>
                <p><span className="font-medium text-slate-700">Pay Period:</span> {periodName}</p>
                <p><span className="font-medium text-slate-700">Date of Issue:</span> {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p><span className="font-medium text-slate-700">Slip No:</span> SS-{calculation.employeeId}-{periodName.replace(' ', '')}</p>
              </div>
            </div>

            {/* Employee Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 py-6 text-sm border-b border-slate-200">
              <div className="space-y-2">
                <div className="grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Employee ID:</span>
                  <span className="col-span-2 text-slate-800 font-semibold">{calculation.employeeId}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Name:</span>
                  <span className="col-span-2 text-slate-800 font-semibold">{calculation.employeeName}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Designation:</span>
                  <span className="col-span-2 text-slate-700">{calculation.designation}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Department:</span>
                  <span className="col-span-2 text-slate-700">{calculation.department}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="text-slate-500 font-medium">PAN:</span>
                  <span className="col-span-2 text-slate-700 font-mono text-xs uppercase">{calculation.pan}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Bank Name:</span>
                  <span className="col-span-2 text-slate-700 flex items-center gap-1">
                    <Landmark className="h-3.5 w-3.5 text-slate-400" />
                    {calculation.bankAccount ? calculation.bankAccount.slice(0, 3) + '...' + calculation.bankName : 'N/A'}
                  </span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="text-slate-500 font-medium">A/C Number:</span>
                  <span className="col-span-2 text-slate-700 font-mono text-xs">{calculation.bankAccount || 'N/A'}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="text-slate-500 font-medium">IFSC Code:</span>
                  <span className="col-span-2 text-slate-700 font-mono text-xs uppercase">{calculation.ifscCode || 'N/A'}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="text-slate-500 font-medium">PF UAN:</span>
                  <span className="col-span-2 text-slate-700 font-mono text-xs">{calculation.pfEmployee > 0 ? '100876543210' : 'N/A'}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="text-slate-500 font-medium">ESI Number:</span>
                  <span className="col-span-2 text-slate-700 font-mono text-xs">{calculation.esiEmployee > 0 ? '1114567890' : 'N/A'}</span>
                </div>
              </div>
            </div>

            {/* Attendance & Days Grid */}
            <div className="bg-slate-50 p-4 rounded-lg my-6 grid grid-cols-2 sm:grid-cols-5 text-center gap-4 text-xs font-medium text-slate-600 print:bg-slate-100">
              <div>
                <p className="text-slate-400 uppercase tracking-wider mb-1">Calendar Days</p>
                <p className="text-base font-bold text-slate-800">{calculation.totalDays}</p>
              </div>
              <div>
                <p className="text-slate-400 uppercase tracking-wider mb-1">Days Worked</p>
                <p className="text-base font-bold text-slate-800">{calculation.presentDays}</p>
              </div>
              <div>
                <p className="text-slate-400 uppercase tracking-wider mb-1">Paid Leaves</p>
                <p className="text-base font-bold text-slate-800">{calculation.paidLeaves}</p>
              </div>
              <div>
                <p className="text-slate-400 uppercase tracking-wider mb-1">Half Days</p>
                <p className="text-base font-bold text-slate-800">{calculation.halfDays}</p>
              </div>
              <div>
                <p className="text-slate-400 uppercase tracking-wider mb-1">Unpaid Leaves (LOP)</p>
                <p className="text-base font-bold text-rose-600">{calculation.unpaidLeaves}</p>
              </div>
            </div>

            {/* Earnings & Deductions Breakdown Table */}
            <div className="border border-slate-300 rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-300">
              
              {/* Earnings Column */}
              <div>
                <div className="bg-slate-100 px-4 py-2 border-b border-slate-300 font-semibold text-slate-700 flex justify-between text-sm">
                  <span>EARNINGS</span>
                  <span>AMOUNT (INR)</span>
                </div>
                <div className="divide-y divide-slate-200 text-xs text-slate-600">
                  <div className="px-4 py-2.5 flex justify-between">
                    <span>Basic Salary</span>
                    <span className="font-mono">₹{calculation.basicSalary.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between">
                    <span>House Rent Allowance (HRA)</span>
                    <span className="font-mono">₹{calculation.hra.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between">
                    <span>Dearness Allowance (DA)</span>
                    <span className="font-mono">₹{calculation.da.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between">
                    <span>Special Allowance</span>
                    <span className="font-mono">₹{calculation.specialAllowance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between">
                    <span>Overtime Allowance</span>
                    <span className="font-mono">₹{calculation.overtimeEarnings.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between">
                    <span>Bonus / Performance Incentives</span>
                    <span className="font-mono">₹{calculation.bonus.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="px-4 py-3 flex justify-between font-bold text-slate-800 bg-slate-50 border-t border-slate-300 text-sm">
                    <span>Gross Earnings</span>
                    <span className="font-mono">₹{(calculation.baseSalary + calculation.overtimeEarnings + calculation.bonus).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>

              {/* Deductions Column */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="bg-slate-100 px-4 py-2 border-b border-slate-300 font-semibold text-slate-700 flex justify-between text-sm">
                    <span>DEDUCTIONS</span>
                    <span>AMOUNT (INR)</span>
                  </div>
                  <div className="divide-y divide-slate-200 text-xs text-slate-600">
                    <div className="px-4 py-2.5 flex justify-between">
                      <span>Provident Fund (EPF Employee)</span>
                      <span className="font-mono">₹{calculation.pfEmployee.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="px-4 py-2.5 flex justify-between">
                      <span>Employee State Insurance (ESIC)</span>
                      <span className="font-mono">₹{calculation.esiEmployee.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="px-4 py-2.5 flex justify-between">
                      <span>Loss of Pay (Leave Deductions)</span>
                      <span className="font-mono text-rose-600">₹{calculation.leaveDeductions.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="px-4 py-2.5 flex justify-between">
                      <span>Professional Tax (PT)</span>
                      <span className="font-mono">₹{calculation.professionalTax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="px-4 py-2.5 flex justify-between">
                      <span>Income Tax / TDS</span>
                      <span className="font-mono">₹{calculation.tds.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="px-4 py-2.5 flex justify-between">
                      <span>Advances / Other Recovery</span>
                      <span className="font-mono text-rose-500">₹{calculation.advances.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                  </div>
                </div>
                <div className="px-4 py-3 flex justify-between font-bold text-slate-800 bg-slate-50 border-t border-slate-300 text-sm">
                  <span>Total Deductions</span>
                  <span className="font-mono">₹{calculation.totalDeductions.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

            </div>

            {/* Net Salary Summary Block */}
            <div className="my-6 border-t-2 border-slate-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 bg-primary/5 p-6 rounded-xl border border-primary/10">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Net Payout (Take Home Salary)</p>
                <p className="text-3xl font-extrabold text-primary font-mono mt-1">
                  ₹{calculation.netSalary.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-slate-600 italic mt-2 font-medium">
                  In Words: <span className="text-primary font-semibold">{numberToIndianWords(calculation.netSalary)}</span>
                </p>
              </div>
              <div className="text-center md:text-right text-xs text-slate-400 space-y-1">
                <div className="h-12 w-32 border border-slate-300 border-dashed rounded flex items-center justify-center text-[10px] italic">
                  Digital Sign / Stamp
                </div>
                <p className="font-medium text-[10px]">SalarySarthi Automated Payroll</p>
              </div>
            </div>

            {/* Note & Footer */}
            <div className="text-center text-[10px] text-slate-400 space-y-1 mt-6 border-t border-slate-100 pt-4">
              <p>This is a computer-generated salary slip and does not require a physical signature.</p>
              <p>© SalarySarthi Sarthi Technologies Pvt. Ltd. Gurugram, India.</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
