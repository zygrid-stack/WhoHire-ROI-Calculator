import React, { useState, useMemo } from 'react';
import {
  Truck,
  Clock,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  Copy,
  Check,
  Calendar,
  Settings,
  ShieldCheck,
  Users,
  ArrowRight,
  Sparkles,
  BarChart3,
  AlertTriangle
} from 'lucide-react';

export default function App() {
  // Mode: 'prospect' (Marketing/Sales Lead Magnet) | 'qbr' (Customer Success Proof Mode)
  const [mode, setMode] = useState('prospect');
  const [copied, setCopied] = useState(false);

  // Customizable Booking URL (Update default below to your Calendly/HubSpot link before deploying)
  const [bookingUrl, setBookingUrl] = useState('https://www.whohire.ai');
  const [showUrlModal, setShowUrlModal] = useState(false);

  // Prospect Mode Inputs
  const [tradeType, setTradeType] = useState('HVAC / Plumbing');
  const [openRoles, setOpenRoles] = useState(2);
  const [dailyTruckRev, setDailyTruckRev] = useState(1800);
  const [weeksToHire, setWeeksToHire] = useState(6);
  const [weeklyScreeningHrs, setWeeklyScreeningHrs] = useState(8);
  const [managerHourlyRate, setManagerHourlyRate] = useState(65);

  // CS QBR / Renewal Mode Inputs
  const [clientName, setClientName] = useState('Apex Heating & Air');
  const [monthsActive, setMonthsActive] = useState(3);
  const [hiresMade, setHiresMade] = useState(4);
  const [candidatesScreened, setCandidatesScreened] = useState(140);
  const [qbrDailyTruckRev, setQbrDailyTruckRev] = useState(1800);

  // Trade presets for quick slider defaults
  const handleTradePreset = (trade) => {
    setTradeType(trade);
    if (trade === 'HVAC / Plumbing') {
      setDailyTruckRev(1800);
      setQbrDailyTruckRev(1800);
    } else if (trade === 'Electrical') {
      setDailyTruckRev(1650);
      setQbrDailyTruckRev(1650);
    } else if (trade === 'Roofing / Exterior') {
      setDailyTruckRev(2400);
      setQbrDailyTruckRev(2400);
    } else {
      setDailyTruckRev(1500);
      setQbrDailyTruckRev(1500);
    }
  };

  // Prospect Mode Calculations
  const prospectMetrics = useMemo(() => {
    const workDaysPerWeek = 5;
    // Empty truck revenue leak (conservative 35% net contribution/opportunity impact on unstaffed capacity)
    const grossUnstaffedRev = openRoles * dailyTruckRev * workDaysPerWeek * weeksToHire;
    const netOpportunityLeak = Math.round(grossUnstaffedRev * 0.35);

    // Admin time wasted screening unqualified resumes
    const totalScreeningHrs = weeklyScreeningHrs * weeksToHire;
    const adminTimeCost = Math.round(totalScreeningHrs * managerHourlyRate);

    // Total cost of slow hiring
    const totalLeak = netOpportunityLeak + adminTimeCost;

    // With WhoHire: ~50% faster time-to-fill & 60% screening automated
    const whoHireWeeksSaved = Math.max(1, Math.round(weeksToHire * 0.5));
    const revenueRecovered = Math.round(
      openRoles * dailyTruckRev * workDaysPerWeek * whoHireWeeksSaved * 0.35
    );
    const hoursSaved = Math.round(totalScreeningHrs * 0.6);
    const adminDollarsSaved = Math.round(hoursSaved * managerHourlyRate);
    const totalValueReclaimed = revenueRecovered + adminDollarsSaved;

    return {
      grossUnstaffedRev,
      netOpportunityLeak,
      totalScreeningHrs,
      adminTimeCost,
      totalLeak,
      whoHireWeeksSaved,
      revenueRecovered,
      hoursSaved,
      adminDollarsSaved,
      totalValueReclaimed,
    };
  }, [openRoles, dailyTruckRev, weeksToHire, weeklyScreeningHrs, managerHourlyRate]);

  // CS QBR Mode Calculations
  const qbrMetrics = useMemo(() => {
    // ~25 mins (0.42 hrs) saved per candidate screened via R.E.G.I. scoring & async video
    const hoursSaved = Math.round(candidatesScreened * 0.42);
    const adminValueSaved = hoursSaved * 65;

    // Filling seats ~2 weeks faster per hire (10 work days * 35% net contribution)
    const fasterFillValue = Math.round(hiresMade * 10 * qbrDailyTruckRev * 0.35);

    // Avoided early turnover cost (industry avg ~$12k per prevented bad hire, conservative 35% risk reduction)
    const retentionSavings = Math.round(hiresMade * 12000 * 0.35);

    const totalImpact = adminValueSaved + fasterFillValue + retentionSavings;

    return {
      hoursSaved,
      adminValueSaved,
      fasterFillValue,
      retentionSavings,
      totalImpact,
    };
  }, [hiresMade, candidatesScreened, qbrDailyTruckRev]);

  const formatCurrency = (num) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(num);

  const handleCopySummary = () => {
    let text = '';
    if (mode === 'prospect') {
      text = `WhoHire Hiring ROI Snapshot (${tradeType})\n` +
        `• Open Roles: ${openRoles} | Avg. Time-to-Hire: ${weeksToHire} weeks\n` +
        `• Estimated Empty-Truck & Admin Leak: ${formatCurrency(prospectMetrics.totalLeak)}\n` +
        `• Reclaimed Value with WhoHire (60% Screening Automated + 50% Faster Fill): ${formatCurrency(prospectMetrics.totalValueReclaimed)} & ${prospectMetrics.hoursSaved} manager hours saved.\n` +
        `Book a strategy call: ${bookingUrl}`;
    } else {
      text = `WhoHire Customer Impact Report — ${clientName} (${monthsActive}-Month Review)\n` +
        `• Seats Filled: ${hiresMade} | Candidates Auto-Screened: ${candidatesScreened}\n` +
        `• Manager Hours Reclaimed: ${qbrMetrics.hoursSaved} hrs (${formatCurrency(qbrMetrics.adminValueSaved)} value)\n` +
        `• Faster Truck Capacity & Retention Impact: ${formatCurrency(qbrMetrics.fasterFillValue + qbrMetrics.retentionSavings)}\n` +
        `• Total Estimated Impact Delivered: ${formatCurrency(qbrMetrics.totalImpact)}`;
    }
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Top Navigation Bar */}
      <header className="bg-[#0F172A] text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#2563EB] flex items-center justify-center font-bold text-lg tracking-tight shadow-sm">
              W
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight">WhoHire</span>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-sky-500/20 text-[#0EA5E9] border border-sky-500/30">
                  ROI Calculator
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Talent Intelligence & Hiring Automation for Trades
              </p>
            </div>
          </div>

          {/* Mode Switcher & Booking URL Config */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-slate-800/90 p-1 rounded-lg flex items-center border border-slate-700">
              <button
                onClick={() => setMode('prospect')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  mode === 'prospect'
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Prospect Calculator
              </button>
              <button
                onClick={() => setMode('qbr')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  mode === 'qbr'
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                CS QBR Proof
              </button>
            </div>

            <button
              onClick={() => setShowUrlModal(!showUrlModal)}
              title="Configure Strategy Call Booking URL"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Optional Booking Link Drawer */}
        {showUrlModal && (
          <div className="bg-slate-900 border-t border-slate-800 px-4 py-3">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Calendar className="w-4 h-4 text-[#0EA5E9]" />
                <span>Set your Calendly / HubSpot Strategy Call URL for the CTA button:</span>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="url"
                  value={bookingUrl}
                  onChange={(e) => setBookingUrl(e.target.value)}
                  placeholder="https://calendly.com/whohire/strategy"
                  className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white w-full sm:w-72 focus:outline-none focus:border-[#0EA5E9]"
                />
                <button
                  onClick={() => setShowUrlModal(false)}
                  className="px-3 py-1.5 bg-[#2563EB] hover:bg-blue-500 text-white text-xs font-semibold rounded-lg"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Banner */}
      <div className="bg-[#0F172A] text-white pb-14 pt-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-[#0EA5E9] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            {mode === 'prospect'
              ? 'Built for HVAC, Plumbing, Electrical & Roofing Leaders'
              : 'Customer Success Value & Renewal Proof Generator'}
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">
            {mode === 'prospect'
              ? 'How Much Are Empty Trucks & Slow Hiring Costing You?'
              : 'Quantify Your Team’s Hiring ROI with WhoHire'}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            {mode === 'prospect'
              ? 'Adjust the sliders below to calculate your hidden revenue leak from unstaffed service vehicles—and see how much time and profit you reclaim by automating 60% of candidate screening.'
              : 'Plug in your client’s hiring activity to generate a clean, data-backed ROI breakdown for QBRs, check-ins, and renewals.'}
          </p>
        </div>
      </div>

      {/* Main Calculator Grid */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 pb-16">
        {mode === 'prospect' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Interactive Sliders */}
            <div className="lg:col-span-6 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  1. Select Your Primary Trade
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['HVAC / Plumbing', 'Electrical', 'Roofing / Exterior', 'General Trades'].map(
                    (trade) => (
                      <button
                        key={trade}
                        onClick={() => handleTradePreset(trade)}
                        className={`py-2 px-2.5 rounded-lg text-xs font-semibold border text-center transition-all ${
                          tradeType === trade
                            ? 'bg-blue-50 border-[#2563EB] text-[#2563EB]'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {trade}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Slider 1: Open Roles */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#2563EB]" />
                    Open Tech / Field Roles Needed
                  </span>
                  <span className="text-sm font-bold text-[#2563EB] bg-blue-50 px-2.5 py-0.5 rounded-md">
                    {openRoles} {openRoles === 1 ? 'role' : 'roles'}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="15"
                  value={openRoles}
                  onChange={(e) => setOpenRoles(Number(e.target.value))}
                  className="w-full accent-[#2563EB] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>1 tech</span>
                  <span>8 techs</span>
                  <span>15+ techs</span>
                </div>
              </div>

              {/* Slider 2: Daily Truck Revenue */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#2563EB]" />
                    Avg. Daily Revenue per Staffed Truck
                  </span>
                  <span className="text-sm font-bold text-[#2563EB] bg-blue-50 px-2.5 py-0.5 rounded-md">
                    {formatCurrency(dailyTruckRev)} / day
                  </span>
                </div>
                <input
                  type="range"
                  min="800"
                  max="4000"
                  step="100"
                  value={dailyTruckRev}
                  onChange={(e) => setDailyTruckRev(Number(e.target.value))}
                  className="w-full accent-[#2563EB] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>$800/day</span>
                  <span>$2,400/day</span>
                  <span>$4,000/day</span>
                </div>
              </div>

              {/* Slider 3: Weeks to Fill */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#2563EB]" />
                    Avg. Weeks a Seat Stays Empty
                  </span>
                  <span className="text-sm font-bold text-[#2563EB] bg-blue-50 px-2.5 py-0.5 rounded-md">
                    {weeksToHire} weeks
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="16"
                  value={weeksToHire}
                  onChange={(e) => setWeeksToHire(Number(e.target.value))}
                  className="w-full accent-[#2563EB] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>2 wks</span>
                  <span>8 wks</span>
                  <span>16 wks</span>
                </div>
              </div>

              {/* Slider 4: Hours Screening */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#2563EB]" />
                    Hours/Week Spent Screening & Chasing Resumes
                  </span>
                  <span className="text-sm font-bold text-[#2563EB] bg-blue-50 px-2.5 py-0.5 rounded-md">
                    {weeklyScreeningHrs} hrs / wk
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="25"
                  value={weeklyScreeningHrs}
                  onChange={(e) => setWeeklyScreeningHrs(Number(e.target.value))}
                  className="w-full accent-[#2563EB] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>2 hrs/wk</span>
                  <span>12 hrs/wk</span>
                  <span>25 hrs/wk</span>
                </div>
              </div>
            </div>

            {/* Right Column: Live Cost & Reclaimed ROI Output */}
            <div className="lg:col-span-6 space-y-5">
              {/* Cost of Inaction Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-rose-200 p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600">
                    <AlertTriangle className="w-4 h-4" />
                    Estimated Revenue & Time Leak
                  </span>
                  <span className="text-xs text-slate-400">Conservative 35% margin model</span>
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
                  {formatCurrency(prospectMetrics.totalLeak)}
                  <span className="text-sm font-normal text-slate-500 ml-2">
                    lost per hiring cycle
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                  <div className="bg-rose-50/60 rounded-xl p-3">
                    <div className="text-xs text-slate-600 mb-0.5">Empty-Truck Margin Lost</div>
                    <div className="text-lg font-bold text-rose-700">
                      {formatCurrency(prospectMetrics.netOpportunityLeak)}
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3">
                    <div className="text-xs text-slate-600 mb-0.5">
                      Manual Screening ({prospectMetrics.totalScreeningHrs} hrs)
                    </div>
                    <div className="text-lg font-bold text-slate-800">
                      {formatCurrency(prospectMetrics.adminTimeCost)}
                    </div>
                  </div>
                </div>
              </div>

              {/* With WhoHire Card */}
              <div className="bg-[#0F172A] text-white rounded-2xl shadow-md p-6 border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">
                    <TrendingUp className="w-4 h-4" />
                    Reclaimed with WhoHire AI
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-medium">
                    60% Funnel Automated
                  </span>
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                  +{formatCurrency(prospectMetrics.totalValueReclaimed)}
                </div>
                <p className="text-xs text-slate-400 mb-5">
                  By filling seats ~{prospectMetrics.whoHireWeeksSaved} weeks faster & automating{' '}
                  {prospectMetrics.hoursSaved} hours of resume screening with R.E.G.I. Scoring.
                </p>

                <div className="space-y-2.5 mb-6 text-sm">
                  <div className="flex items-center justify-between py-2 border-b border-slate-800">
                    <span className="text-slate-300 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0EA5E9]" />
                      Faster Truck Deployment Value
                    </span>
                    <span className="font-bold text-white">
                      {formatCurrency(prospectMetrics.revenueRecovered)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-slate-800">
                    <span className="text-slate-300 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0EA5E9]" />
                      Manager Screening Hours Saved
                    </span>
                    <span className="font-bold text-white">
                      {prospectMetrics.hoursSaved} hrs ({formatCurrency(prospectMetrics.adminDollarsSaved)})
                    </span>
                  </div>
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#2563EB] hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    Book a Strategy Call
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    onClick={handleCopySummary}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 border border-slate-700 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Summary
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* CS QBR / Renewal Proof Mode */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Customer Results Input */}
            <div className="lg:col-span-5 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <ShieldCheck className="w-4 h-4" />
                Customer Success QBR Inputs
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Client Company Name
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Months on WhoHire
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="36"
                    value={monthsActive}
                    onChange={(e) => setMonthsActive(Math.max(1, Number(e.target.value)))}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hires Made
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={hiresMade}
                    onChange={(e) => setHiresMade(Math.max(1, Number(e.target.value)))}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Candidates Auto-Screened & Scored</span>
                  <span className="text-[#2563EB] font-bold">{candidatesScreened} applicants</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="1000"
                  step="10"
                  value={candidatesScreened}
                  onChange={(e) => setCandidatesScreened(Number(e.target.value))}
                  className="w-full accent-[#2563EB]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Client Avg. Daily Truck Revenue</span>
                  <span className="text-[#2563EB] font-bold">
                    {formatCurrency(qbrDailyTruckRev)}/day
                  </span>
                </div>
                <input
                  type="range"
                  min="800"
                  max="4000"
                  step="100"
                  value={qbrDailyTruckRev}
                  onChange={(e) => setQbrDailyTruckRev(Number(e.target.value))}
                  className="w-full accent-[#2563EB]"
                />
              </div>
            </div>

            {/* Right Column: Executive QBR Proof Card */}
            <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      WhoHire Impact Report
                    </span>
                    <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                      {clientName || 'Customer'} — {monthsActive}-Month Review
                    </h2>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                    {hiresMade} Seats Staffed
                  </span>
                </div>

                <div className="my-6 p-5 rounded-2xl bg-[#0F172A] text-white">
                  <div className="text-xs uppercase tracking-wider text-[#0EA5E9] font-semibold mb-1">
                    Total Estimated Operational & Revenue Impact
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold">
                    {formatCurrency(qbrMetrics.totalImpact)}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Combined value from automated screening hours, faster truck deployment, and
                    R.E.G.I. retention quality.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="text-xs text-slate-500 mb-1">Admin Hours Saved</div>
                    <div className="text-xl font-extrabold text-slate-900">
                      {qbrMetrics.hoursSaved} hrs
                    </div>
                    <div className="text-xs font-semibold text-[#2563EB] mt-0.5">
                      {formatCurrency(qbrMetrics.adminValueSaved)} saved
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="text-xs text-slate-500 mb-1">Faster Truck Capacity</div>
                    <div className="text-xl font-extrabold text-slate-900">
                      {formatCurrency(qbrMetrics.fasterFillValue)}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">~2 wks faster per hire</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="text-xs text-slate-500 mb-1">Retention Protection</div>
                    <div className="text-xl font-extrabold text-slate-900">
                      {formatCurrency(qbrMetrics.retentionSavings)}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">Reduced early turnover</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs text-slate-500">
                  Ready to paste into your QBR deck or renewal email
                </span>
                <button
                  onClick={handleCopySummary}
                  className="bg-[#2563EB] hover:bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-xl text-sm flex items-center gap-2 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied to Clipboard!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy QBR Summary
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}