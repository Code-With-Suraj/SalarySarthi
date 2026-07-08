/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Building, CheckCircle, ChevronDown, ChevronRight, Download, HelpCircle, 
  Layers, Users, Shield, Clock, IndianRupee, MessageSquare, Award, ArrowRight,
  Sparkles, Calendar, Check, X, Star, FileCheck, RefreshCw, Zap
} from 'lucide-react';

interface LandingPageProps {
  onStartDemo: () => void;
}

export default function LandingPage({ onStartDemo }: LandingPageProps) {
  // Calculator state
  const [employeeCount, setEmployeeCount] = useState<number>(35);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  // Interactive booking modal state
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    name: '',
    company: '',
    phone: '',
    employees: '2-20',
    date: '2026-07-09',
    time: '11:00 AM'
  });

  // Interactive checkout modal state
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{name: string, price: number, cycle: string} | null>(null);
  const [addOnSetup, setAddOnSetup] = useState<'none' | 'basic' | 'standard' | 'premium'>('standard');
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  // Dynamic calculations for pricing slider
  // Traditional SaaS charges ~150 INR per employee per month
  const traditionalCost = employeeCount * 125;
  const sarthiCost = billingCycle === 'monthly' ? 1999 : Math.round(19999 / 12);
  const monthlySavings = Math.max(0, traditionalCost - sarthiCost);

  const handleBookDemo = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStep(2);
    setTimeout(() => {
      setBookingStep(3);
    }, 1500);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutComplete(true);
  };

  const openCheckout = (planName: string, price: number, cycle: string) => {
    setSelectedPlan({ name: planName, price, cycle });
    if (planName === 'Yearly Plan') {
      setAddOnSetup('standard');
    } else if (planName === 'Lifetime Business License') {
      setAddOnSetup('premium');
    } else {
      setAddOnSetup('basic');
    }
    setCheckoutComplete(false);
    setShowCheckoutModal(true);
  };

  const getAddOnPrice = () => {
    if (addOnSetup === 'basic') return 2999;
    if (addOnSetup === 'standard') return 4999;
    if (addOnSetup === 'premium') return 7999;
    return 0;
  };

  return (
    <div className="bg-[#f8f9ff]">
      
      {/* Dynamic Promotion Banner */}
      <div className="bg-primary text-white text-xs py-2 px-4 text-center font-medium border-b border-white/10 flex items-center justify-center gap-2">
        <Sparkles className="h-3 w-3 text-amber-400 animate-pulse" />
        <span>Special Offer: Start today and get a 14-Day Free Trial + Free standard onboarding migration templates! No credit card required.</span>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 md:pt-16 md:pb-32 overflow-hidden bg-gradient-to-b from-[#eef4ff] to-[#f8f9ff]">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[80px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-semibold border border-secondary/20">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span>Designed for Indian SMBs with 2–500 employees</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary leading-tight tracking-tight">
              Payroll & HR Software <br />
              <span className="text-secondary bg-clip-text">Built for Indian SMBs</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 font-normal leading-relaxed max-w-xl">
              Stop Managing Salaries in Excel. Manage Employees, Attendance, Leave, Payroll, Salary Slips and Reports from one secure cloud application.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button 
                onClick={onStartDemo}
                className="bg-primary text-white px-8 py-4 rounded-xl font-semibold text-base shadow-lg hover:bg-primary/95 transition-all flex items-center justify-center gap-2 group hover:shadow-primary/20 hover:-translate-y-0.5"
              >
                <span>Start Free Demo</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button 
                onClick={() => setShowBookingModal(true)}
                className="border-2 border-primary/20 text-primary bg-white px-8 py-4 rounded-xl font-semibold text-base hover:bg-slate-50 hover:border-primary/40 transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <Calendar className="h-5 w-5 text-primary" />
                <span>Book Live Demo</span>
              </button>
            </div>

            {/* Quick trust bullet points */}
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 pt-4 border-t border-slate-200/60 max-w-lg">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle className="h-4 w-4 text-secondary shrink-0" />
                <span>Payroll in Minutes</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle className="h-4 w-4 text-secondary shrink-0" />
                <span>Automated Statutory PF & ESI</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle className="h-4 w-4 text-secondary shrink-0" />
                <span>Instant PDF Salary Slips</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle className="h-4 w-4 text-secondary shrink-0" />
                <span>No Expensive ERP Required</span>
              </div>
            </div>
          </div>

          {/* Hero Image Block */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/10 rounded-2xl rotate-3 group-hover:rotate-1 transition-transform"></div>
            <div className="relative bg-white border border-slate-200 p-3 rounded-2xl shadow-2xl overflow-hidden">
              <img 
                className="w-full h-auto rounded-xl" 
                alt="SalarySarthi Dashboard preview"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTkF4SrDX-k7P2u0sqFkww3KPDfL9-FvuOxXNuHx17LxJbCpyPAtEKIBMufWETJV2jvxznhBaYkOharnAqCw27WkeCEvI-qYAYREvdSU8HnonWOgj2ukdypyKSH4kFTK0Mg6W-Kf5R1xT1Z5VodCADvaac92uCNUED4na01rLhlvHw40pNQrJQwDohK95JSF_ChV8f5ZVajpGuq27Os2Xa4EgzxgwW9pUisgeBahqiaESeJ523OKfzAQ"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Live Sandbox</p>
                  <p className="text-sm font-bold text-primary">Experience the actual software dashboard</p>
                </div>
                <button 
                  onClick={onStartDemo}
                  className="bg-secondary text-white text-xs px-4 py-2 rounded-lg font-bold hover:brightness-115 transition-all flex items-center gap-1 shrink-0"
                >
                  <span>Launch Demo App</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar Section */}
      <section className="bg-white py-12 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Trusted By 500+ Indian SMBs Across Industries</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 items-center">
            <div className="flex items-center gap-2.5 font-bold text-slate-500 hover:text-primary transition-colors text-lg">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-400 group-hover:bg-slate-100"><Building className="h-5 w-5" /></div>
              <span>Manufacturing</span>
            </div>
            <div className="flex items-center gap-2.5 font-bold text-slate-500 hover:text-primary transition-colors text-lg">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-400"><Layers className="h-5 w-5" /></div>
              <span>Retail Stores</span>
            </div>
            <div className="flex items-center gap-2.5 font-bold text-slate-500 hover:text-primary transition-colors text-lg">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-400"><Users className="h-5 w-5" /></div>
              <span>Trading Businesses</span>
            </div>
            <div className="flex items-center gap-2.5 font-bold text-slate-500 hover:text-primary transition-colors text-lg">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-400"><Star className="h-5 w-5" /></div>
              <span>Distributors</span>
            </div>
            <div className="flex items-center gap-2.5 font-bold text-slate-500 hover:text-primary transition-colors text-lg">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-400"><Award className="h-5 w-5" /></div>
              <span>Startups & Agencies</span>
            </div>
          </div>
        </div>
      </section>

      {/* Value Prop Section */}
      <section className="py-20 md:py-28 bg-[#f8f9ff]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <h2 className="text-xs font-extrabold text-secondary uppercase tracking-widest">Why SalarySarthi?</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-primary">Everything HR Needs. Nothing You Don't.</p>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Most payroll software is built for massive enterprises. SalarySarthi is built specifically for Indian SMBs who need something simple, affordable and powerful. Instead of juggling Excel files, WhatsApp messages and manual salary calculations, manage everything from one unified secure dashboard.
          </p>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="pb-24 max-w-7xl mx-auto px-6" id="features">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Feature 1 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all space-y-4 hover:-translate-y-1">
            <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-primary">Employee Management</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Manage complete employee records including employee profiles, departments, joining details, bank data, active status, and active statutory options.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all space-y-4 hover:-translate-y-1">
            <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
              <Clock className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-primary">Attendance Management</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Track attendance effortlessly. Manage daily/bulk registers, shifts, calculate overtime hours, and view a comprehensive monthly attendance summary.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all space-y-4 hover:-translate-y-1">
            <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
              <FileCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-primary">Leave Management</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              End manual leave tracking. Easily apply, approve/reject leaves with clear categories like Paid, Sick, Casual or Unpaid (Loss of Pay).
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-emerald-50/60 p-8 rounded-2xl border border-secondary/15 shadow-sm hover:shadow-md transition-all space-y-4 hover:-translate-y-1">
            <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center">
              <IndianRupee className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-secondary">Payroll Processing</h3>
            <p className="text-sm text-emerald-900/80 leading-relaxed">
              Generate salaries in just a few clicks. Automatic calculations of Gross salary, PF deductions, ESI, overtime earnings, and net payouts based on compliance rules.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all space-y-4 hover:-translate-y-1">
            <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
              <Download className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-primary">Professional Salary Slips</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Generate professional salary slips instantly with company branding and detailed earnings/deductions. Fully print-ready and PDF downloadable anytime.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all space-y-4 hover:-translate-y-1">
            <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
              <Layers className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-primary">Reports & Smart Dashboard</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Business insights at your fingertips. View payroll reports, attendance registries, and monthly compliance sheets to maintain absolute transparency.
            </p>
          </div>

        </div>
      </section>

      {/* Why Businesses Love Us Section */}
      <section className="py-20 bg-slate-900 text-white relative">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-xs font-bold text-secondary uppercase tracking-widest">A Modern Cloud HR System</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">Why Modern Indian Businesses Love Us</h3>
            
            <div className="grid sm:grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-secondary">
                  <CheckCircle className="h-5 w-5 shrink-0" />
                  <span className="font-bold text-slate-100">No ERP Complexity</span>
                </div>
                <p className="text-xs text-slate-400">Go live in hours, not weeks. Designed specifically for business owners, not just chartered accountants.</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-secondary">
                  <CheckCircle className="h-5 w-5 shrink-0" />
                  <span className="font-bold text-slate-100">Cloud Based & Mobile Ready</span>
                </div>
                <p className="text-xs text-slate-400">Secure access from anywhere. Employees can log leaves and check salary histories on smartphones.</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-secondary">
                  <CheckCircle className="h-5 w-5 shrink-0" />
                  <span className="font-bold text-slate-100">Secure Infrastructure</span>
                </div>
                <p className="text-xs text-slate-400">Your employee and salary data is encrypted and backed up securely in Google Cloud data centers.</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-secondary">
                  <CheckCircle className="h-5 w-5 shrink-0" />
                  <span className="font-bold text-slate-100">Easy to Use & Fast Setup</span>
                </div>
                <p className="text-xs text-slate-400">Import your employee data directly from Excel, apply your custom salary rules, and run payroll instantly.</p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4 text-xs font-medium text-slate-300">
              <span className="bg-slate-800 px-3 py-1.5 rounded-md">✔ Unlimited Payroll Processing</span>
              <span className="bg-slate-800 px-3 py-1.5 rounded-md">✔ No Hidden Charges</span>
              <span className="bg-slate-800 px-3 py-1.5 rounded-md">✔ Indian Compliance Ready</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-secondary/10 rounded-2xl rotate-3"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[380px]">
              <img 
                className="w-full h-full object-cover rounded-2xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBSBa400ia5jh51xaAfZvkwEZy_M5ERXqVETCKTCf89AtIiirZFZENWCHg5M2LjZrtKJOw906vrWBDha3asz79GBCpZQM02r1QnqRSCCTZsMfhLfIp7sEc0ideW1V2jnWta6P-og-Tkc4TEPqR7UJA4MkxWA_S1dANwLtGw0uAUCiIrSkqz8u0e10oOEGG3xS6KuR_KaDjUBghwMPQ-hcxhiRw6xcMhKKoUc3Ri60BKZD266_LDQX5Fg"
                alt="Diverse business team in a clean modern Indian office space"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
                <div>
                  <p className="text-sm italic text-slate-200">"We migrated 60 factory employees from Excel to SalarySarthi in half a day. Saved us over 15 hours of manual calculations and salary slip printouts every month!"</p>
                  <p className="text-xs font-bold text-secondary mt-2">— Director, Vardhman Plastics, Gujarat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Savings Calculator */}
      <section className="py-20 bg-gradient-to-r from-primary to-[#102a4d] text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-secondary text-white text-xs px-2.5 py-1 rounded font-bold uppercase tracking-wider">
              Traditional ERP vs SalarySarthi
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold">Stop Paying Per Employee!</h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Traditional payroll software penalizes your growth by charging you an expensive rate per employee (often ₹100–₹180/mo per head). With SalarySarthi, you pay one flat rate—regardless of how many employees you manage. Slide to compute your savings!
            </p>

            <div className="space-y-4 pt-4 bg-white/5 p-6 rounded-2xl border border-white/10">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span>Number of Employees:</span>
                <span className="text-secondary bg-secondary/10 px-3 py-1 rounded border border-secondary/20 text-lg font-bold">
                  {employeeCount} Employees
                </span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="300" 
                value={employeeCount} 
                onChange={(e) => setEmployeeCount(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-secondary"
              />
              <div className="flex justify-between text-xs text-slate-400">
                <span>5 employees</span>
                <span>150</span>
                <span>300+ employees</span>
              </div>
            </div>
          </div>

          <div className="bg-white text-slate-800 p-8 rounded-2xl shadow-xl space-y-6 relative border border-slate-100">
            <div className="absolute top-4 right-4 bg-secondary/15 text-secondary text-[10px] font-extrabold px-2 py-1 rounded flex items-center gap-1">
              <Zap className="h-3 w-3" /> NO PER-EMPLOYEE LIMITS
            </div>
            
            <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest">Monthly Cost Comparison</h4>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3.5 rounded-xl bg-rose-50 border border-rose-100 text-slate-700">
                <div>
                  <p className="text-xs text-slate-500 font-medium">Traditional Per-Head Payroll</p>
                  <p className="text-xs text-slate-400 italic">Charged at ₹125 / employee / month</p>
                </div>
                <p className="text-lg font-bold text-rose-600 font-mono">₹{traditionalCost.toLocaleString('en-IN')}/mo</p>
              </div>

              <div className="flex justify-between items-center p-4 rounded-xl bg-emerald-50 border border-secondary/20 text-slate-800">
                <div>
                  <p className="text-xs text-slate-500 font-bold">SalarySarthi Flat-Rate Plan</p>
                  <p className="text-xs text-secondary font-semibold">No Per-Employee Charges</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black text-secondary font-mono">₹{sarthiCost.toLocaleString('en-IN')}/mo</p>
                  <p className="text-[10px] text-slate-400">Effective rate on Yearly billing</p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5 text-center">
              <p className="text-xs text-slate-500 uppercase font-semibold">Your Estimated Savings</p>
              <p className="text-3xl font-black text-secondary font-mono mt-1">₹{(monthlySavings * 12).toLocaleString('en-IN')} <span className="text-xs text-slate-400 font-normal">/ year</span></p>
              <p className="text-xs text-slate-400 italic mt-1">That's enough to pay for your next company team lunch!</p>
            </div>

            <button 
              onClick={onStartDemo}
              className="w-full bg-primary hover:bg-primary/95 text-white py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow"
            >
              <span>Test Sandbox Instantly</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Trust Badges Near Pricing */}
      <div className="py-6 bg-[#eff4ff] border-y border-[#d3e4fe] flex flex-wrap justify-center items-center gap-x-8 gap-y-3 px-6 text-xs text-primary font-bold">
        <span className="flex items-center gap-1.5"><Award className="h-4 w-4 text-secondary" /> Made for Indian SMBs</span>
        <span className="hidden sm:inline text-slate-300">|</span>
        <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-secondary" /> No Per Employee Charges</span>
        <span className="hidden sm:inline text-slate-300">|</span>
        <span className="flex items-center gap-1.5"><Shield className="h-4 w-4 text-secondary" /> Unlimited Employees included</span>
        <span className="hidden sm:inline text-slate-300">|</span>
        <span className="flex items-center gap-1.5"><RefreshCw className="h-4 w-4 text-secondary" /> 30-Day Money-Back Guarantee</span>
      </div>

      {/* Pricing Section */}
      <section className="py-24 bg-white" id="pricing">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16 space-y-3">
          <h2 className="text-xs font-extrabold text-secondary uppercase tracking-widest">Pricing</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-primary">Choose the Perfect Plan for Your Team</p>
          <p className="text-slate-500 max-w-xl mx-auto text-sm md:text-base">
            No hidden setup fees, no complex per-employee pricing calculations. Transparent flat pricing.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 items-stretch">
          
          {/* Monthly Plan */}
          <div className="bg-white border border-slate-200 p-8 rounded-2xl flex flex-col justify-between hover:border-primary/40 transition-all shadow-sm">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="inline-block text-[10px] bg-slate-100 text-slate-600 font-extrabold px-2 py-0.5 rounded uppercase tracking-wider mb-2">Flexible</span>
                  <h3 className="text-xl font-bold text-primary">🟢 Monthly Plan</h3>
                </div>
              </div>
              <p className="text-sm text-slate-400">Perfect for small teams and startups just getting started.</p>
              <div className="py-2">
                <span className="text-4xl font-extrabold text-slate-800">₹1,999</span>
                <span className="text-slate-400 text-xs"> / month</span>
              </div>
              
              <div className="border-t border-slate-100 pt-4 space-y-2.5">
                <p className="text-xs font-bold text-slate-600">Includes:</p>
                <ul className="space-y-2 text-xs text-slate-500">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Employee Profiles & Management</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Attendance Management & Calendar</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Leave Management Tracker</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Unlimited Payroll Processing</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Print/Save PDF Salary Slips</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Business Support (Email + Ticket)</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Free Software Updates</li>
                </ul>
              </div>
            </div>
            <button 
              onClick={() => openCheckout('Monthly Plan', 1999, 'month')}
              className="mt-8 w-full border-2 border-primary text-primary hover:bg-primary/5 py-3 rounded-xl font-bold text-sm transition-all text-center"
            >
              Get Started
            </button>
          </div>

          {/* Yearly Plan - MOST POPULAR */}
          <div className="bg-gradient-to-b from-[#0a2540] to-primary text-white p-8 rounded-2xl flex flex-col justify-between relative scale-105 shadow-xl border-2 border-secondary">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-white text-xs font-black px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-white text-white" />
              <span>⭐ MOST POPULAR</span>
            </div>
            
            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-start">
                <div>
                  <span className="inline-block text-[10px] bg-secondary text-white font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider mb-2">🎉 Save ₹4,000</span>
                  <h3 className="text-xl font-bold">🔵 Yearly Plan</h3>
                </div>
              </div>
              <p className="text-sm text-slate-300">Pay for 10 Months. Get 12 Months Access. Best value for growing businesses.</p>
              <div className="py-2">
                <span className="text-4xl font-extrabold">₹19,999</span>
                <span className="text-slate-300 text-xs"> / year</span>
              </div>
              
              <div className="border-t border-white/10 pt-4 space-y-2.5">
                <p className="text-xs font-bold text-slate-200">Everything in Monthly, plus:</p>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Priority WhatsApp Support</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Free Company Setup & Onboarding</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Free Data Migration from Excel/ERP</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> All Future Feature Updates</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Priority Bug Fixes & Compliance updates</li>
                </ul>
              </div>
            </div>
            <button 
              onClick={() => openCheckout('Yearly Plan', 19999, 'year')}
              className="mt-8 w-full bg-secondary hover:brightness-110 py-3.5 rounded-xl font-bold text-sm transition-all text-center shadow"
            >
              Choose Yearly Plan
            </button>
          </div>

          {/* Lifetime Plan */}
          <div className="bg-white border border-slate-200 p-8 rounded-2xl flex flex-col justify-between hover:border-primary/40 transition-all shadow-sm">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="inline-block text-[10px] bg-orange-100 text-orange-700 font-extrabold px-2 py-0.5 rounded uppercase tracking-wider mb-2">Ownership</span>
                  <h3 className="text-xl font-bold text-primary">🟠 Lifetime Business License</h3>
                </div>
              </div>
              <p className="text-sm text-slate-400">Own the software forever. Perfect for established enterprises requiring on-site or complete source control.</p>
              <div className="py-2">
                <span className="text-4xl font-extrabold text-slate-800">₹29,999</span>
                <span className="text-slate-400 text-xs"> / One-time</span>
              </div>
              
              <div className="border-t border-slate-100 pt-4 space-y-2.5">
                <p className="text-xs font-bold text-slate-600">Includes:</p>
                <ul className="space-y-2 text-xs text-slate-500">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Lifetime Usage License</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Unlimited Employees</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> Complete Database & Source Setup</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> 6 Months Premium Dedicated Support</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary shrink-0" /> 1 Year Feature Updates</li>
                  <li className="flex items-center gap-2 text-slate-400"><Check className="h-4 w-4 text-slate-300 shrink-0" /> Optional Annual AMC (₹5,999/yr)</li>
                </ul>
              </div>
            </div>
            <button 
              onClick={() => openCheckout('Lifetime Business License', 29999, 'one-time')}
              className="mt-8 w-full border-2 border-primary text-primary hover:bg-primary/5 py-3 rounded-xl font-bold text-sm transition-all text-center"
            >
              Buy Lifetime
            </button>
          </div>

        </div>
      </section>

      {/* Setup & Onboarding Charges */}
      <section className="py-12 bg-slate-50 border-y border-slate-200/50">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-center font-bold text-primary mb-6 text-lg">🛠️ Optional Onboarding & Setup Services</h3>
          <div className="overflow-hidden border border-slate-200 rounded-xl bg-white shadow-sm text-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <th className="p-4 font-bold">Plan</th>
                  <th className="p-4 font-bold text-center">One-Time Charge</th>
                  <th className="p-4 font-bold">Includes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr>
                  <td className="p-4 font-semibold text-primary">Basic Setup</td>
                  <td className="p-4 text-center font-bold font-mono">₹2,999</td>
                  <td className="p-4">Company Setup, Employee directory imports, custom payroll rules configuration.</td>
                </tr>
                <tr className="bg-slate-50/50">
                  <td className="p-4 font-semibold text-primary">Standard Setup</td>
                  <td className="p-4 text-center font-bold font-mono text-secondary">₹4,999</td>
                  <td className="p-4">Excel/ERP bulk data import, custom designation hierarchies, configuration checks. <span className="text-xs bg-secondary/15 text-secondary px-1.5 py-0.5 rounded font-bold">FREE on Yearly Plan</span></td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-primary">Premium Setup</td>
                  <td className="p-4 text-center font-bold font-mono">₹7,999</td>
                  <td className="p-4">Tailored customization integrations, detailed training for HR staff & complete historical data migration.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-xl md:text-2xl font-extrabold text-primary text-center mb-10">Compare Plans & Specifications</h2>
          
          <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="p-4 font-semibold">Features</th>
                  <th className="p-4 font-semibold text-center">Monthly</th>
                  <th className="p-4 font-semibold text-center">Yearly ⭐</th>
                  <th className="p-4 font-semibold text-center">Lifetime</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr>
                  <td className="p-4 font-semibold text-slate-800">Employee Management</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                </tr>
                <tr className="bg-slate-50/30">
                  <td className="p-4 font-semibold text-slate-800">Attendance Calendar</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-800">Leave Workflows</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                </tr>
                <tr className="bg-slate-50/30">
                  <td className="p-4 font-semibold text-slate-800">Statutory PF & ESI Calculations</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-800">Professional PDF Salary Slips</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                </tr>
                <tr className="bg-slate-50/30">
                  <td className="p-4 font-semibold text-slate-800">Smart Payroll Reports</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-800">Unlimited Employees Included</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                </tr>
                <tr className="bg-slate-50/30">
                  <td className="p-4 font-semibold text-slate-800">Support Desk</td>
                  <td className="p-4 text-center text-slate-500 font-medium">Email / Ticket</td>
                  <td className="p-4 text-center font-semibold text-primary">WhatsApp Priority</td>
                  <td className="p-4 text-center text-slate-500 font-medium">6M Dedicated Support</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-800">Free Data Migration</td>
                  <td className="p-4 text-center"><X className="h-5 w-5 text-slate-300 mx-auto" /></td>
                  <td className="p-4 text-center font-semibold text-secondary">Yes (Standard)</td>
                  <td className="p-4 text-center font-semibold text-secondary">Yes (Premium)</td>
                </tr>
                <tr className="bg-slate-50/30">
                  <td className="p-4 font-semibold text-slate-800">Future Feature Updates</td>
                  <td className="p-4 text-center text-slate-500">Standard Updates</td>
                  <td className="p-4 text-center font-semibold text-secondary">Lifetime Free</td>
                  <td className="p-4 text-center text-slate-500">1 Year Included</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-800">Lifetime Usage License</td>
                  <td className="p-4 text-center"><X className="h-5 w-5 text-slate-300 mx-auto" /></td>
                  <td className="p-4 text-center"><X className="h-5 w-5 text-slate-300 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-secondary mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 bg-slate-50" id="faq">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-xs font-extrabold text-secondary uppercase tracking-widest text-center mb-2">FAQ</h2>
          <h3 className="text-3xl font-extrabold text-primary text-center mb-12">Frequently Asked Questions</h3>
          
          <div className="space-y-4">
            
            <details className="group bg-white p-5 rounded-xl cursor-pointer border border-slate-200/60 shadow-sm" open>
              <summary className="flex justify-between items-center font-bold text-slate-800 list-none text-sm md:text-base">
                <span>Is SalarySarthi suitable for small businesses?</span>
                <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed pl-1">
                Yes! It is specifically engineered for Indian SMBs with 2 to 500 employees. We have stripped away the massive overhead, complex workflows, and bloated pricing structures of giant ERP packages to provide exactly what you need.
              </p>
            </details>

            <details className="group bg-white p-5 rounded-xl cursor-pointer border border-slate-200/60 shadow-sm">
              <summary className="flex justify-between items-center font-bold text-slate-800 list-none text-sm md:text-base">
                <span>Is payroll calculation automatic?</span>
                <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed pl-1">
                Absolutely. SalarySarthi automatically aggregates attendance registers, leaves (both paid and unpaid/Loss of Pay), overtime hours, bonuses, advances, and statutory deductions like Provident Fund (EPF) and Employees' State Insurance (ESIC) to calculate the final net take-home salary in seconds.
              </p>
            </details>

            <details className="group bg-white p-5 rounded-xl cursor-pointer border border-slate-200/60 shadow-sm">
              <summary className="flex justify-between items-center font-bold text-slate-800 list-none text-sm md:text-base">
                <span>Can I generate compliant Indian salary slips?</span>
                <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed pl-1">
                Yes. Standard professional, legal Indian salary slips with earnings breakdowns (Basic, HRA, DA, Special) and deduction records are compiled with a single click. You can print them, save them as PDF, or distribute them directly to staff.
              </p>
            </details>

            <details className="group bg-white p-5 rounded-xl cursor-pointer border border-slate-200/60 shadow-sm">
              <summary className="flex justify-between items-center font-bold text-slate-800 list-none text-sm md:text-base">
                <span>Is any installation or expensive hardware required?</span>
                <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed pl-1">
                No. SalarySarthi is a 100% cloud-based software as a service (SaaS) application running securely on Google's globally trusted infrastructure. You only need a web browser to manage your entire payroll.
              </p>
            </details>

            <details className="group bg-white p-5 rounded-xl cursor-pointer border border-slate-200/60 shadow-sm">
              <summary className="flex justify-between items-center font-bold text-slate-800 list-none text-sm md:text-base">
                <span>Can we migrate our existing employee roster from Excel?</span>
                <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed pl-1">
                Definitely! We provide a clean, structured Excel bulk import template. If you purchase our Yearly or Lifetime package, our onboarding team handles the migration of all your historical payroll logs for you—absolutely free of charge.
              </p>
            </details>

          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-6">
          <h2 className="text-3xl md:text-5xl font-extrabold">Ready to Simplify Payroll?</h2>
          <p className="text-lg text-[#86a0cd] max-w-2xl mx-auto">
            Join hundreds of growing Indian businesses using SalarySarthi to automate salary calculations, track attendance and save dozens of manual HR hours every month.
          </p>
          <p className="text-sm text-slate-300 italic font-medium">Stop wasting time on manual payroll. Test our interactive sandbox today!</p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={onStartDemo}
              className="bg-secondary text-white px-10 py-5 rounded-xl font-bold text-lg shadow-xl hover:scale-105 active:scale-95 transition-all"
            >
              Start Free Trial Sandbox
            </button>
            <button 
              onClick={() => setShowBookingModal(true)}
              className="bg-white/10 text-white hover:bg-white/20 border border-white/20 px-10 py-5 rounded-xl font-bold text-lg transition-all"
            >
              Book a Free Live Demo
            </button>
          </div>
          <p className="text-xs text-[#86a0cd] font-medium">No credit card required. Instant 14-day access to all features.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#040e1a] text-slate-400 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <Building className="h-6 w-6 text-secondary" />
              <span className="text-xl font-extrabold tracking-tight">SalarySarthi</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              The Reliable Partner for Indian SMBs. Simplifying HR, leaves, attendance, and payroll compliance calculations since 2024.
            </p>
            <div className="border-t border-slate-900/40 pt-4 space-y-2">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Bespoke Tech Partner</span>
              <p className="text-xs text-slate-300 font-bold">Engineered & Crafted by SurajDX</p>
              <p className="text-[10.5px] text-slate-500 leading-normal">
                SalarySarthi is engineered with extreme precision by <a href="http://surajdx.com/" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline font-bold">SurajDX Solutions</a>, a premium software engineering agency specializing in high-performance web products, human-centric UI/UX experiences, and automated compliance SaaS platforms.
              </p>
            </div>
            <div className="flex gap-4 pt-2">
              <span className="p-2 bg-slate-900 rounded-lg text-slate-500 hover:text-white transition-colors cursor-pointer"><Star className="h-4 w-4" /></span>
              <span className="p-2 bg-slate-900 rounded-lg text-slate-500 hover:text-white transition-colors cursor-pointer"><Building className="h-4 w-4" /></span>
              <span className="p-2 bg-slate-900 rounded-lg text-slate-500 hover:text-white transition-colors cursor-pointer"><MessageSquare className="h-4 w-4" /></span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security & Server Infrastructure</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sitemap</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Indian Compliance Disclaimers</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Newsletter</h4>
            <p className="text-xs text-slate-500">Get HR tips and compliance updates directly in your inbox.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Successfully subscribed! Thank you."); }} className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                required
                className="bg-slate-900 border border-slate-800 text-white rounded-lg p-2 flex-grow focus:ring-1 focus:ring-secondary focus:border-secondary outline-none text-xs"
              />
              <button type="submit" className="bg-primary hover:bg-primary/95 border border-slate-800 px-3.5 rounded-lg text-white font-bold text-xs">Join</button>
            </form>
          </div>

        </div>

        <div className="border-t border-slate-900 py-8 bg-[#020912]">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
            <p>© 2026 Suraj Automation. All rights reserved. Built for Indian SMB.</p>
            <p className="flex items-center gap-1.5 text-slate-500">
              <span>Website:</span>
              <a 
                href="https://surajdx.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-secondary hover:text-emerald-400 font-bold hover:underline transition-colors animate-pulse"
              >
                https://surajdx.com/
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* --- Live Interactive Booking Demo Modal --- */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-md w-full overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex justify-between items-center">
              <span className="font-bold text-primary flex items-center gap-2">
                <Calendar className="h-5 w-5 text-secondary" /> Book a Live Product Tour
              </span>
              <button onClick={() => { setShowBookingModal(false); setBookingStep(1); }} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {bookingStep === 1 && (
                <form onSubmit={handleBookDemo} className="space-y-4">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Select a convenient date and enter your company info. Our HR expert will walk you through a customized 15-minute demo on Google Meet.
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Your Full Name *</label>
                    <input 
                      type="text" required 
                      value={bookingData.name} onChange={e => setBookingData({...bookingData, name: e.target.value})}
                      placeholder="e.g. Ramesh Patel" 
                      className="w-full text-xs p-2.5 rounded-lg border border-slate-200 outline-none focus:ring-1 focus:ring-primary" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Company / Enterprise Name *</label>
                    <input 
                      type="text" required 
                      value={bookingData.company} onChange={e => setBookingData({...bookingData, company: e.target.value})}
                      placeholder="e.g. Patel Exports Ltd" 
                      className="w-full text-xs p-2.5 rounded-lg border border-slate-200 outline-none focus:ring-1 focus:ring-primary" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">WhatsApp / Phone *</label>
                      <input 
                        type="tel" required 
                        value={bookingData.phone} onChange={e => setBookingData({...bookingData, phone: e.target.value})}
                        placeholder="e.g. 9876543210" 
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-200 outline-none focus:ring-1 focus:ring-primary" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Employees Size *</label>
                      <select 
                        value={bookingData.employees} onChange={e => setBookingData({...bookingData, employees: e.target.value})}
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-white outline-none focus:ring-1 focus:ring-primary"
                      >
                        <option value="2-20">2–20 employees</option>
                        <option value="21-50">21–50 employees</option>
                        <option value="51-200">51–200 employees</option>
                        <option value="201-500">201–500 employees</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Date *</label>
                      <input 
                        type="date" required 
                        value={bookingData.date} onChange={e => setBookingData({...bookingData, date: e.target.value})}
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-200 outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Time Slot *</label>
                      <select 
                        value={bookingData.time} onChange={e => setBookingData({...bookingData, time: e.target.value})}
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-white outline-none"
                      >
                        <option value="11:00 AM">11:00 AM IST</option>
                        <option value="01:00 PM">01:00 PM IST</option>
                        <option value="03:00 PM">03:00 PM IST</option>
                        <option value="05:00 PM">05:00 PM IST</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-primary hover:bg-primary/95 text-white py-3 rounded-lg font-bold text-xs transition-all shadow">
                    Book My Calendar Slot
                  </button>
                </form>
              )}

              {bookingStep === 2 && (
                <div className="py-12 text-center space-y-4">
                  <RefreshCw className="h-10 w-10 text-secondary animate-spin mx-auto" />
                  <p className="text-sm font-semibold text-primary">Securing slot for {bookingData.company}...</p>
                  <p className="text-xs text-slate-400">Verifying representative availability on {bookingData.date} at {bookingData.time}</p>
                </div>
              )}

              {bookingStep === 3 && (
                <div className="py-8 text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-emerald-50 text-secondary mx-auto flex items-center justify-center">
                    <Check className="h-6 w-6 stroke-[3]" />
                  </div>
                  <h4 className="text-base font-bold text-primary">Demo Confirmed!</h4>
                  <div className="bg-slate-50 p-4 rounded-xl text-left text-xs space-y-1.5 max-w-sm mx-auto text-slate-600">
                    <p><span className="font-bold">Host:</span> SalarySarthi HR Success Team</p>
                    <p><span className="font-bold">Date & Time:</span> {new Date(bookingData.date).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })} at {bookingData.time}</p>
                    <p><span className="font-bold">Platform:</span> Google Meet invite sent to your phone</p>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    We've sent a WhatsApp confirmation to <span className="font-semibold text-slate-700">{bookingData.phone}</span>. Please accept the calendar invitation.
                  </p>
                  <button 
                    onClick={() => { setShowBookingModal(false); setBookingStep(1); }}
                    className="bg-primary text-white px-6 py-2 rounded-lg text-xs font-bold shadow hover:brightness-105"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- Live Interactive Simulated Checkout Modal --- */}
      {showCheckoutModal && selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-lg w-full overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex justify-between items-center">
              <span className="font-bold text-primary flex items-center gap-2">
                <Shield className="h-5 w-5 text-secondary" /> Subscribe to SalarySarthi
              </span>
              <button onClick={() => { setShowCheckoutModal(false); setCheckoutComplete(false); }} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {!checkoutComplete ? (
                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  {/* Cart Details */}
                  <div className="bg-slate-50 p-4 rounded-xl text-xs space-y-2 text-slate-700 border border-slate-200/50">
                    <div className="flex justify-between font-bold text-slate-800">
                      <span>Selected Plan:</span>
                      <span className="text-primary">{selectedPlan.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                      <span>Plan Price:</span>
                      <span className="font-mono">₹{selectedPlan.price.toLocaleString('en-IN')} / {selectedPlan.cycle}</span>
                    </div>
                    
                    {/* Setup Add-On Radio */}
                    <div className="pt-1 space-y-1.5">
                      <p className="font-bold text-slate-800">Choose Onboarding Setup Service:</p>
                      <div className="space-y-1.5">
                        <label className="flex items-center gap-2 p-2 bg-white rounded border border-slate-200 cursor-pointer text-[11px]">
                          <input 
                            type="radio" 
                            name="addon" 
                            checked={addOnSetup === 'none'} 
                            onChange={() => setAddOnSetup('none')} 
                            className="text-secondary focus:ring-0" 
                          />
                          <div className="flex-grow flex justify-between">
                            <span>No Setup (Do it myself - Free updates)</span>
                            <span className="font-bold font-mono">₹0</span>
                          </div>
                        </label>
                        <label className="flex items-center gap-2 p-2 bg-white rounded border border-slate-200 cursor-pointer text-[11px]">
                          <input 
                            type="radio" 
                            name="addon" 
                            checked={addOnSetup === 'basic'} 
                            onChange={() => setAddOnSetup('basic')} 
                            className="text-secondary focus:ring-0" 
                          />
                          <div className="flex-grow flex justify-between">
                            <span>Basic Onboarding Support (Verify custom rules)</span>
                            <span className="font-bold font-mono">₹2,999</span>
                          </div>
                        </label>
                        <label className={`flex items-center gap-2 p-2 rounded border cursor-pointer text-[11px] ${selectedPlan.name === 'Yearly Plan' ? 'bg-emerald-50 border-secondary/30' : 'bg-white border-slate-200'}`}>
                          <input 
                            type="radio" 
                            name="addon" 
                            checked={addOnSetup === 'standard'} 
                            onChange={() => setAddOnSetup('standard')} 
                            className="text-secondary focus:ring-0" 
                          />
                          <div className="flex-grow flex justify-between">
                            <span className="font-semibold">Standard Setup (Import employees + config check)</span>
                            <span className="font-bold font-mono">
                              {selectedPlan.name === 'Yearly Plan' ? 'FREE (Saved ₹4,999)' : '₹4,999'}
                            </span>
                          </div>
                        </label>
                        <label className={`flex items-center gap-2 p-2 rounded border cursor-pointer text-[11px] ${selectedPlan.name === 'Lifetime Business License' ? 'bg-orange-50 border-orange-200' : 'bg-white border-slate-200'}`}>
                          <input 
                            type="radio" 
                            name="addon" 
                            checked={addOnSetup === 'premium'} 
                            onChange={() => setAddOnSetup('premium')} 
                            className="text-secondary focus:ring-0" 
                          />
                          <div className="flex-grow flex justify-between">
                            <span className="font-semibold">Premium Setup (Historical data + staff training)</span>
                            <span className="font-bold font-mono">
                              {selectedPlan.name === 'Lifetime Business License' ? 'FREE (Saved ₹7,999)' : '₹7,999'}
                            </span>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm font-bold text-slate-900 border-t border-slate-200 pt-2 text-right">
                      <span>Total Invoice Amount:</span>
                      <span className="text-secondary font-mono text-base">
                        ₹{(
                          selectedPlan.price + 
                          ((addOnSetup === 'basic') ? 2999 : 
                           (addOnSetup === 'standard' && selectedPlan.name !== 'Yearly Plan') ? 4999 : 
                           (addOnSetup === 'premium' && selectedPlan.name !== 'Lifetime Business License') ? 7999 : 0)
                        ).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Customer Checkout Form */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Company / Org Name *</label>
                      <input type="text" required placeholder="e.g. Apex Industries" className="w-full text-xs p-2.5 rounded-lg border border-slate-200 outline-none" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">GSTIN Number (Optional)</label>
                      <input type="text" placeholder="e.g. 07AAAAA1111A1Z1" className="w-full text-xs p-2.5 rounded-lg border border-slate-200 outline-none" />
                    </div>
                  </div>
                  
                  <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-lg text-[11px] text-blue-800 leading-relaxed">
                    💡 <span className="font-bold">Zero-Risk Guarantee:</span> If you are not satisfied with SalarySarthi within 30 days, we'll refund 100% of your money. No questions asked.
                  </div>

                  <button type="submit" className="w-full bg-secondary hover:brightness-105 text-white py-3.5 rounded-xl font-bold text-xs transition-all shadow flex items-center justify-center gap-1.5">
                    <span>Proceed to Secure Bank Payment Gateway</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <div className="py-8 text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-emerald-50 text-secondary mx-auto flex items-center justify-center">
                    <Check className="h-6 w-6 stroke-[3]" />
                  </div>
                  <h4 className="text-base font-bold text-primary">Simulated Checkout Success!</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                    In a production environment, this would integrate with Razorpay or Instamojo payment gateways. Your workspace is configured perfectly!
                  </p>
                  <p className="text-xs text-slate-400">
                    To immediately experience all features premium clients get, simply launch the Sandbox Free Trial!
                  </p>
                  <div className="pt-2 flex gap-3 justify-center">
                    <button 
                      onClick={() => { setShowCheckoutModal(false); onStartDemo(); }}
                      className="bg-primary text-white px-6 py-2.5 rounded-lg text-xs font-bold shadow hover:brightness-105"
                    >
                      Launch HR Demo Dashboard
                    </button>
                    <button 
                      onClick={() => { setShowCheckoutModal(false); setCheckoutComplete(false); }}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-2.5 rounded-lg text-xs font-bold"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
