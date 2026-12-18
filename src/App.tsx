import React, { useState, useMemo } from 'react';
import {
  Briefcase,
  Clock,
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
  AlertTriangle,
  MapPin,
  Globe,
  MessageSquare,
  ClipboardCheck,
  Search,
  Layers,
  Sliders,
  Send,
  Lock
} from 'lucide-react';

export default function App() {
  // Top-level App Module: 'roi' | 'prototype' | 'playbook' | 'sop'
  const [activeTab, setActiveTab] = useState('prototype');

  // ROI Calculator State
  const [mode, setMode] = useState('prospect');
  const [copiedId, setCopiedId] = useState(null);
  const [bookingUrl, setBookingUrl] = useState('https://www.whohire.ai');
  const [showUrlModal, setShowUrlModal] = useState(false);

  // Prospect Mode Inputs
  const [industryType, setIndustryType] = useState('Home Services');
  const [openRoles, setOpenRoles] = useState(2);
  const [dailyRoleValue, setDailyRoleValue] = useState(1400);
  const [weeksToHire, setWeeksToHire] = useState(6);
  const [weeklyScreeningHrs, setWeeklyScreeningHrs] = useState(8);
  const [managerHourlyRate] = useState(65);

  // CS QBR Mode Inputs
  const [clientName, setClientName] = useState('Apex Operations Group');
  const [monthsActive, setMonthsActive] = useState(3);
  const [hiresMade, setHiresMade] = useState(4);
  const [candidatesScreened, setCandidatesScreened] = useState(140);
  const [qbrDailyRoleValue, setQbrDailyRoleValue] = useState(1400);

  // Smart Sourcing Prototype State (For Jen & Product Review)
  const [protoView, setProtoView] = useState('candidate-optin'); // 'candidate-optin' | 'candidate-matches' | 'internal-db'
  const [optInMode, setOptInMode] = useState('self-select'); // 'self-select' | 'employer-invite'
  const [workPref, setWorkPref] = useState('remote-or-local'); // 'local-only' | 'remote-only' | 'remote-or-local'
  const [openToRelocate, setOpenToRelocate] = useState(true);
  const [relocateStates, setRelocateStates] = useState('TX, FL, NC');
  const [minHourlyPay, setMinHourlyPay] = useState(28);
  const [appliedMatchIds, setAppliedMatchIds] = useState([]);

  // CS Playbook State
  const [playbookClient, setPlaybookClient] = useState('Patriot Pros');
  const [playbookRole, setPlaybookRole] = useState('Lead Service Technician');
  const [selectedScenario, setSelectedScenario] = useState('multi-board'); // 'multi-board' | 'smart-sourcing' | 'both'

  // SOP Interactive Checklist & Template State
  const [sopChecks, setSopChecks] = useState({
    payVerified: true,
    titleOptimized: true,
    slaConfirmed: false,
    filtersSet: false,
    whohireLinkInserted: false,
  });
  const [sopRoleTitle, setSopRoleTitle] = useState('Residential HVAC Service Tech');
  const [sopCity, setSopCity] = useState('Denver, CO');
  const [sopPayRange, setSopPayRange] = useState('$32–$44/hr + Take-Home Truck');
  const [sopScreeningLink, setSopScreeningLink] = useState('https://apply.whohire.ai/patriot-pros-hvac');

  const copyText = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2400);
  };

  // Industry presets
  const handleIndustryPreset = (industry) => {
    setIndustryType(industry);
    if (industry === 'Home Services') {
      setDailyRoleValue(1600);
      setQbrDailyRoleValue(1600);
    } else if (industry === 'Construction & Trades') {
      setDailyRoleValue(1800);
      setQbrDailyRoleValue(1800);
    } else if (industry === 'Sales & Operations') {
      setDailyRoleValue(1200);
      setQbrDailyRoleValue(1200);
    } else {
      setDailyRoleValue(1000);
      setQbrDailyRoleValue(1000);
    }
  };

  // ROI Calculations (Illustrative model based on 35% conservative net contribution & 60% screening automation)
  const prospectMetrics = useMemo(() => {
    const workDaysPerWeek = 5;
    const grossUnfilledValue = openRoles * dailyRoleValue * workDaysPerWeek * weeksToHire;
    const netOpportunityLeak = Math.round(grossUnfilledValue * 0.35);
    const totalScreeningHrs = weeklyScreeningHrs * weeksToHire;
    const adminTimeCost = Math.round(totalScreeningHrs * managerHourlyRate);
    const totalLeak = netOpportunityLeak + adminTimeCost;

    const whoHireWeeksSaved = Math.max(1, Math.round(weeksToHire * 0.5));
    const revenueRecovered = Math.round(
      openRoles * dailyRoleValue * workDaysPerWeek * whoHireWeeksSaved * 0.35
    );
    const hoursSaved = Math.round(totalScreeningHrs * 0.6);
    const adminDollarsSaved = Math.round(hoursSaved * managerHourlyRate);
    const totalValueReclaimed = revenueRecovered + adminDollarsSaved;

    return {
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
  }, [openRoles, dailyRoleValue, weeksToHire, weeklyScreeningHrs, managerHourlyRate]);

  const qbrMetrics = useMemo(() => {
    const hoursSaved = Math.round(candidatesScreened * 0.42);
    const adminValueSaved = hoursSaved * 65;
    const fasterFillValue = Math.round(hiresMade * 10 * qbrDailyRoleValue * 0.35);
    const retentionSavings = Math.round(hiresMade * 12000 * 0.35);
    const totalImpact = adminValueSaved + fasterFillValue + retentionSavings;

    return {
      hoursSaved,
      adminValueSaved,
      fasterFillValue,
      retentionSavings,
      totalImpact,
    };
  }, [hiresMade, candidatesScreened, qbrDailyRoleValue]);

  const formatCurrency = (num) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(num);

  // Sample jobs for Prototype Candidate Match Feed
  const samplePlatformJobs = [
    {
      id: 'job-1',
      title: 'Remote Customer Dispatch & Service Coordinator',
      company: 'Summit Home Comfort',
      location: 'Remote (US)',
      isRemote: true,
      isRelocationTarget: false,
      hourlyMin: 26,
      hourlyMax: 31,
      matchReason: '94% R.E.G.I. Skill Fit • Remote Friendly',
    },
    {
      id: 'job-2',
      title: 'Lead Residential Service Technician',
      company: 'BluePeak Mechanical',
      location: 'Dallas, TX (Relocation Bonus Available)',
      isRemote: false,
      isRelocationTarget: true,
      hourlyMin: 34,
      hourlyMax: 45,
      matchReason: 'Matches Relocation Preference (TX) • Above Pay Floor',
    },
    {
      id: 'job-3',
      title: 'Inside Operations & Scheduling Specialist',
      company: 'Metro Fleet & Trades',
      location: 'Local Metro (14 mi away)',
      isRemote: false,
      isRelocationTarget: false,
      hourlyMin: 29,
      hourlyMax: 35,
      matchReason: 'Within Commute Radius • Above Pay Floor',
    },
    {
      id: 'job-4',
      title: 'Junior Maintenance Helper',
      company: 'Budget Property Care',
      location: 'Out of Area (45 mi away)',
      isRemote: false,
      isRelocationTarget: false,
      hourlyMin: 20,
      hourlyMax: 23,
      matchReason: 'Filtered out when below candidate pay floor',
    },
  ];

  const filteredMatches = samplePlatformJobs.filter((job) => {
    const meetsPay = job.hourlyMax >= minHourlyPay;
    if (!meetsPay) return false;
    if (workPref === 'remote-only') return job.isRemote || (openToRelocate && job.isRelocationTarget);
    if (workPref === 'local-only') return (!job.isRemote && !job.isRelocationTarget) || (openToRelocate && job.isRelocationTarget);
    return !job.isRelocationTarget || openToRelocate;
  });

  // Dynamic CS Client Email Generator (Playbook Tab)
  const playbookEmailText = useMemo(() => {
    const intro = `Hi ${playbookClient} Team,\n\nThanks for flagging the recent applicant pacing on your ${playbookRole} campaign—I pulled a quick diagnostic so we can align on the fastest way to boost qualified volume this week.\n\n`;

    const multiBoardPara =
      `On expanding to additional job boards: WhoHire focuses intently on optimizing your posting performance, sponsorship efficiency, and R.E.G.I. applicant screening directly around Indeed rather than syndicating across multiple secondary boards. In most local service and operational markets, splitting budget across extra boards tends to surface duplicate candidates from the same pool, whereas sharpening our title hook, pay visibility, and sponsorship placement on Indeed typically lifts qualified conversion much faster.\n\n`;

    const smartSourcingPara =
      `On Indeed Smart Sourcing: Think of Smart Sourcing as outbound "headhunting" to nudge passive resumes, whereas WhoHire is your conversion, R.E.G.I. scoring, and applicant management engine. Smart Sourcing doesn't replace your ATS workflow, but it can work well as an added top-of-funnel lead channel—if we run targeted outreach there, we simply route interested replies straight through your WhoHire screening link so every candidate is still scored and tracked in one place.\n\n`;

    const close =
      `Recommended Next Step:\n1. Let's refresh the opening hook and sponsorship pacing on your active campaign today.\n2. If you'd like to layer on Indeed Smart Sourcing outreach for passive local talent, reply "Yes" and we'll send over the direct WhoHire quick-screen link and filter setup.\n\nBest,\nWhoHire Customer Success`;

    if (selectedScenario === 'multi-board') return intro + multiBoardPara + close;
    if (selectedScenario === 'smart-sourcing') return intro + smartSourcingPara + close;
    return intro + multiBoardPara + smartSourcingPara + close;
  }, [playbookClient, playbookRole, selectedScenario]);

  const sopOutreachMessage = `Hi [Candidate First Name] — I came across your background on Indeed and thought your experience could be a strong match for our ${sopRoleTitle} opening in ${sopCity} (${sopPayRange}).\n\nInstead of a long application form, we use a quick 3-minute mobile fast-track link so our hiring manager can review your fit right away:\n${sopScreeningLink}\n\nOpen to taking a quick look today?`;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Top Navigation Header */}
      <header className="bg-[#0F172A] text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#2563EB] flex items-center justify-center font-bold text-lg tracking-tight shadow-sm">
                W
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg tracking-tight">WhoHire</span>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-sky-500/20 text-[#0EA5E9] border border-sky-500/30">
                    CS & Growth Suite
                  </span>
                </div>
                <p className="text-xs text-slate-400 hidden sm:block">
                  ROI Calculator • Talent Pool Prototype • Smart Sourcing Playbook
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowUrlModal(!showUrlModal)}
              title="Configure Strategy Call Booking URL"
              className="md:hidden p-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>

          {/* 4-Module Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <div className="bg-slate-800/90 p-1 rounded-xl flex items-center border border-slate-700 gap-1">
              <button
                onClick={() => setActiveTab('roi')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  activeTab === 'roi'
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                ROI Calculator
              </button>
              <button
                onClick={() => setActiveTab('prototype')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  activeTab === 'prototype'
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Talent Pool Prototype
              </button>
              <button
                onClick={() => setActiveTab('playbook')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  activeTab === 'playbook'
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                CS Positioning Playbook
              </button>
              <button
                onClick={() => setActiveTab('sop')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  activeTab === 'sop'
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                Smart Sourcing SOP
              </button>
            </div>

            <button
              onClick={() => setShowUrlModal(!showUrlModal)}
              title="Configure Strategy Call Booking URL"
              className="hidden md:flex p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {showUrlModal && (
          <div className="bg-slate-900 border-t border-slate-800 px-4 py-3">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Calendar className="w-4 h-4 text-[#0EA5E9]" />
                <span>Set Strategy Call Booking URL (used in ROI Calculator):</span>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="url"
                  value={bookingUrl}
                  onChange={(e) => setBookingUrl(e.target.value)}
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

      {/* ===================================================================== */}
      {/* MODULE 1: EXISTING ROI & QBR CALCULATOR                               */}
      {/* ===================================================================== */}
      {activeTab === 'roi' && (
        <>
          <div className="bg-[#0F172A] text-white pb-14 pt-8 px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-slate-800/90 p-1 rounded-lg border border-slate-700 mb-4">
                <button
                  onClick={() => setMode('prospect')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                    mode === 'prospect' ? 'bg-[#2563EB] text-white' : 'text-slate-300'
                  }`}
                >
                  Prospect Calculator
                </button>
                <button
                  onClick={() => setMode('qbr')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                    mode === 'qbr' ? 'bg-[#2563EB] text-white' : 'text-slate-300'
                  }`}
                >
                  CS QBR Proof Mode
                </button>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">
                {mode === 'prospect'
                  ? 'How Much Are Unfilled Roles & Slow Hiring Costing Your Business?'
                  : 'Quantify Your Team’s Hiring ROI with WhoHire'}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
                {mode === 'prospect'
                  ? 'Adjust the sliders below to estimate the cost of open seats and manual resume screening—and see potential savings from automating up to 60% of candidate screening.'
                  : 'Plug in your client’s hiring activity to generate an illustrative ROI breakdown for QBRs, check-ins, and renewals.'}
              </p>
            </div>
          </div>

          <main className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 pb-16">
            {mode === 'prospect' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      1. Select Your Industry
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        'Home Services',
                        'Construction & Trades',
                        'Sales & Operations',
                        'Growing Business',
                      ].map((industry) => (
                        <button
                          key={industry}
                          onClick={() => handleIndustryPreset(industry)}
                          className={`py-2 px-2.5 rounded-lg text-xs font-semibold border text-center transition-all ${
                            industryType === industry
                              ? 'bg-blue-50 border-[#2563EB] text-[#2563EB]'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {industry}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#2563EB]" />
                        Open Roles You Need to Fill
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
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-[#2563EB]" />
                        Avg. Daily Revenue / Output per Filled Role
                      </span>
                      <span className="text-sm font-bold text-[#2563EB] bg-blue-50 px-2.5 py-0.5 rounded-md">
                        {formatCurrency(dailyRoleValue)} / day
                      </span>
                    </div>
                    <input
                      type="range"
                      min="500"
                      max="4000"
                      step="100"
                      value={dailyRoleValue}
                      onChange={(e) => setDailyRoleValue(Number(e.target.value))}
                      className="w-full accent-[#2563EB] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#2563EB]" />
                        Avg. Weeks a Position Stays Open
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
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-[#2563EB]" />
                        Hours/Week Spent Screening Applicants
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
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="bg-white rounded-2xl shadow-sm border border-rose-200 p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600">
                        <AlertTriangle className="w-4 h-4" />
                        Estimated Cost of Unfilled Roles
                      </span>
                      <span className="text-xs text-slate-400">35% conservative margin model</span>
                    </div>
                    <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
                      {formatCurrency(prospectMetrics.totalLeak)}
                      <span className="text-sm font-normal text-slate-500 ml-2">
                        per hiring cycle
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                      <div className="bg-rose-50/60 rounded-xl p-3">
                        <div className="text-xs text-slate-600 mb-0.5">Unfilled-Seat Output Lost</div>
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

                  <div className="bg-[#0F172A] text-white rounded-2xl shadow-md p-6 border border-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">
                        <TrendingUp className="w-4 h-4" />
                        Estimated Value Reclaimed with WhoHire
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-medium">
                        ~60% Screening Automated
                      </span>
                    </div>
                    <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                      +{formatCurrency(prospectMetrics.totalValueReclaimed)}
                    </div>
                    <p className="text-xs text-slate-400 mb-5">
                      Modeled on ~{prospectMetrics.whoHireWeeksSaved} weeks faster fill &{' '}
                      {prospectMetrics.hoursSaved} hours saved via R.E.G.I. Scoring.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-[#2563EB] hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
                      >
                        Book a Strategy Call
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() =>
                          copyText(
                            'roi-prospect',
                            `WhoHire ROI Snapshot (${industryType}): Estimated Unfilled-Role Cost: ${formatCurrency(
                              prospectMetrics.totalLeak
                            )} | Modeled Value Reclaimed with WhoHire: ${formatCurrency(
                              prospectMetrics.totalValueReclaimed
                            )} (${prospectMetrics.hoursSaved} screening hrs saved). Book a call: ${bookingUrl}`
                          )
                        }
                        className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 border border-slate-700"
                      >
                        {copiedId === 'roi-prospect' ? (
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
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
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
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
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
                        value={monthsActive}
                        onChange={(e) => setMonthsActive(Math.max(1, Number(e.target.value)))}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Hires Made
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={hiresMade}
                        onChange={(e) => setHiresMade(Math.max(1, Number(e.target.value)))}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Candidates Auto-Screened</span>
                      <span className="text-[#2563EB] font-bold">{candidatesScreened}</span>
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
                </div>

                <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                      <h2 className="text-xl font-bold text-slate-900">
                        {clientName} — {monthsActive}-Month Impact Review
                      </h2>
                      <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                        {hiresMade} Roles Filled
                      </span>
                    </div>
                    <div className="my-6 p-5 rounded-2xl bg-[#0F172A] text-white">
                      <div className="text-xs uppercase tracking-wider text-[#0EA5E9] font-semibold mb-1">
                        Estimated Operational & Revenue Impact
                      </div>
                      <div className="text-3xl sm:text-4xl font-extrabold">
                        {formatCurrency(qbrMetrics.totalImpact)}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-xs text-slate-500">Hours Saved</div>
                        <div className="text-lg font-extrabold">{qbrMetrics.hoursSaved} hrs</div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-xs text-slate-500">Faster Deployment</div>
                        <div className="text-lg font-extrabold">
                          {formatCurrency(qbrMetrics.fasterFillValue)}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-xs text-slate-500">Retention Value</div>
                        <div className="text-lg font-extrabold">
                          {formatCurrency(qbrMetrics.retentionSavings)}
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      copyText(
                        'roi-qbr',
                        `WhoHire QBR Summary (${clientName} - ${monthsActive} mos): ${hiresMade} hires, ${candidatesScreened} candidates screened, ${qbrMetrics.hoursSaved} manager hrs reclaimed, ${formatCurrency(
                          qbrMetrics.totalImpact
                        )} total estimated impact.`
                      )
                    }
                    className="self-end bg-[#2563EB] hover:bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-xl text-sm flex items-center gap-2"
                  >
                    {copiedId === 'roi-qbr' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copiedId === 'roi-qbr' ? 'Copied!' : 'Copy QBR Summary'}
                  </button>
                </div>
              </div>
            )}
          </main>
        </>
      )}

      {/* ===================================================================== */}
      {/* MODULE 2: INTERNAL SMART SOURCING & TALENT POOL PROTOTYPE (FOR JEN)   */}
      {/* ===================================================================== */}
      {activeTab === 'prototype' && (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          {/* Header Explanation Card */}
          <div className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 border border-slate-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Product Concept Prototype • Internal Talent Pool & Smart Matching
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Candidate-Driven Opt-In & Talent Database Flow
                </h1>
                <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                  Solves the location, pay-mismatch, and employer-poaching concerns raised in Friday’s meeting: candidates keep control over where they apply while WhoHire builds a proprietary searchable resume pool.
                </p>
              </div>

              {/* 3-Step Interactive Walkthrough Switcher */}
              <div className="bg-slate-800 p-1.5 rounded-xl flex flex-wrap gap-1 border border-slate-700">
                <button
                  onClick={() => setProtoView('candidate-optin')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    protoView === 'candidate-optin'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  1. Post-Apply Opt-In
                </button>
                <button
                  onClick={() => setProtoView('candidate-matches')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    protoView === 'candidate-matches'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  2. Candidate Job Feed
                </button>
                <button
                  onClick={() => setProtoView('internal-db')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    protoView === 'internal-db'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  3. WhoHire Talent DB
                </button>
              </div>
            </div>
          </div>

          {protoView === 'candidate-optin' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Mock Candidate Mobile/Web Modal */}
              <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                      Application Submitted!
                    </span>
                    <h2 className="text-lg font-bold text-slate-900">
                      Want to see similar verified roles matching your pay?
                    </h2>
                  </div>
                </div>

                {/* Control 1: Privacy / Sharing Mode */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    How would you like to explore other roles on WhoHire?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => setOptInMode('self-select')}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        optInMode === 'self-select'
                          ? 'border-[#2563EB] bg-blue-50/60'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-sm font-bold text-slate-900 flex items-center justify-between">
                        <span>Let Me Choose Roles</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-[#2563EB]">
                          Recommended
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Show me matching jobs right now. My resume is never shared unless I tap Apply.
                      </p>
                    </button>

                    <button
                      onClick={() => setOptInMode('employer-invite')}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        optInMode === 'employer-invite'
                          ? 'border-[#2563EB] bg-blue-50/60'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-sm font-bold text-slate-900">
                        Allow Hiring Invites
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Let verified employers on WhoHire invite me to apply if they meet my pay & location rules.
                      </p>
                    </button>
                  </div>
                </div>

                {/* Control 2: Work Location & Relocation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Work Setup Preference
                    </label>
                    <select
                      value={workPref}
                      onChange={(e) => setWorkPref(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-medium focus:outline-none focus:border-[#2563EB]"
                    >
                      <option value="remote-or-local">Local Area + Remote Roles</option>
                      <option value="remote-only">Remote Roles Only</option>
                      <option value="local-only">On-Site / Local Trade Roles Only</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Minimum Pay Floor
                      </label>
                      <span className="text-xs font-bold text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded">
                        ${minHourlyPay}/hr+
                      </span>
                    </div>
                    <input
                      type="range"
                      min="18"
                      max="50"
                      value={minHourlyPay}
                      onChange={(e) => setMinHourlyPay(Number(e.target.value))}
                      className="w-full accent-[#2563EB] mt-2"
                    />
                  </div>
                </div>

                {/* Control 3: Relocation Toggle */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#2563EB]" />
                      <span className="text-sm font-semibold text-slate-800">
                        Are you open to relocating for the right offer?
                      </span>
                    </div>
                    <button
                      onClick={() => setOpenToRelocate(!openToRelocate)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                        openToRelocate
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {openToRelocate ? 'Yes, Open to Relocate' : 'No, Stay Local'}
                    </button>
                  </div>

                  {openToRelocate && (
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">
                        Preferred States or Regions:
                      </label>
                      <input
                        type="text"
                        value={relocateStates}
                        onChange={(e) => setRelocateStates(e.target.value)}
                        placeholder="e.g., TX, FL, AZ, Southeast"
                        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm bg-white"
                      />
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setProtoView('candidate-matches')}
                  className="w-full bg-[#2563EB] hover:bg-blue-600 text-white font-semibold py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  Save Preferences & View {filteredMatches.length} Matched Roles
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Product Architecture Design Notes for Jen */}
              <div className="lg:col-span-5 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Why This Solves Friday’s Meeting Concerns
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Design Guardrails Built In
                </h3>
                <div className="space-y-3 text-sm text-slate-600">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Lock className="w-4 h-4 text-[#2563EB]" />
                      1. Zero Unwanted Resume Sharing
                    </div>
                    <p className="text-xs mt-1">
                      Defaulting to <strong>"Let Me Choose Roles"</strong> avoids surprising candidates with calls from employers they never applied to.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Sliders className="w-4 h-4 text-[#2563EB]" />
                      2. Pay Floor & Relocation Filters
                    </div>
                    <p className="text-xs mt-1">
                      Try dragging the <strong>Minimum Pay Floor</strong> slider up to $38/hr or toggling off Relocation—unsuitable roles automatically drop out of the feed.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-[#2563EB]" />
                      3. Immediate Win for Remote + Long-Term DB Growth
                    </div>
                    <p className="text-xs mt-1">
                      Even if local trade density varies by city today, remote CSR/dispatch/admin roles match nationwide right away while every opt-in grows WhoHire’s internal resume database.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {protoView === 'candidate-matches' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Step 2 • Candidate Self-Select Feed
                  </span>
                  <h2 className="text-xl font-bold text-slate-900">
                    Roles Matching Candidate Rules (${minHourlyPay}/hr+ •{' '}
                    {openToRelocate ? `Relocation: ${relocateStates}` : 'No Relocation'})
                  </h2>
                </div>
                <button
                  onClick={() => setProtoView('candidate-optin')}
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  ← Adjust Candidate Filters
                </button>
              </div>

              {filteredMatches.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-sm bg-slate-50 rounded-xl">
                  No roles meet the current ${minHourlyPay}/hr minimum floor. Lower the pay slider in Step 1 to preview matches.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {filteredMatches.map((job) => {
                    const isApplied = appliedMatchIds.includes(job.id);
                    return (
                      <div
                        key={job.id}
                        className="rounded-xl border border-slate-200 p-5 flex flex-col justify-between bg-slate-50/50"
                      >
                        <div>
                          <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#2563EB] mb-2">
                            {job.matchReason}
                          </span>
                          <h3 className="font-bold text-slate-900 text-base">{job.title}</h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {job.company} • {job.location}
                          </p>
                          <div className="mt-3 text-sm font-bold text-slate-800">
                            ${job.hourlyMin}–${job.hourlyMax}/hr
                          </div>
                        </div>

                        <button
                          onClick={() =>
                            !isApplied && setAppliedMatchIds([...appliedMatchIds, job.id])
                          }
                          className={`mt-4 w-full py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                            isApplied
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              : 'bg-[#2563EB] hover:bg-blue-600 text-white'
                          }`}
                        >
                          {isApplied ? (
                            <>
                              <Check className="w-4 h-4" />
                              1-Click Applied with WhoHire Profile
                            </>
                          ) : (
                            '1-Click Apply with My Profile'
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {protoView === 'internal-db' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Step 3 • Jen’s Long-Term Vision: Proprietary WhoHire Talent Pool
                  </span>
                  <h2 className="text-xl font-bold text-slate-900">
                    Internal Opt-In Talent Database (Employer / CS View)
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200 text-xs font-bold">
                  100% Permissioned Candidates
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                      <th className="py-3 px-3">Candidate (Anonymized Until Invite Accepted)</th>
                      <th className="py-3 px-3">R.E.G.I. Fit</th>
                      <th className="py-3 px-3">Location & Relocation</th>
                      <th className="py-3 px-3">Pay Floor</th>
                      <th className="py-3 px-3">Opt-In Permission</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-3 px-3 font-semibold text-slate-900">
                        Candidate #4082 • Residential HVAC (6 yrs)
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-xs">
                          91 / 100
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-600">
                        Columbus, OH • <strong className="text-slate-800">Relocate: {relocateStates}</strong>
                      </td>
                      <td className="py-3 px-3 font-semibold">${minHourlyPay}/hr+</td>
                      <td className="py-3 px-3 text-xs text-[#2563EB] font-semibold">
                        {optInMode === 'self-select' ? 'Self-Select Feed Only' : 'Open to 1-Click Invites'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-semibold text-slate-900">
                        Candidate #4079 • Remote CSR / Dispatch (4 yrs)
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-xs">
                          88 / 100
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-600">Remote (US Nationwide)</td>
                      <td className="py-3 px-3 font-semibold">$24/hr+</td>
                      <td className="py-3 px-3 text-xs text-emerald-700 font-semibold">
                        Open to 1-Click Invites
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-semibold text-slate-900">
                        Candidate #4074 • Licensed Journeyman Plumber (8 yrs)
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-xs">
                          94 / 100
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-600">Denver, CO (25 mi radius)</td>
                      <td className="py-3 px-3 font-semibold">$38/hr+</td>
                      <td className="py-3 px-3 text-xs text-emerald-700 font-semibold">
                        Open to 1-Click Invites (Excludes Original Employer)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ===================================================================== */}
      {/* MODULE 3: CS MID-CAMPAIGN POSITIONING & OBJECTION PLAYBOOK            */}
      {/* ===================================================================== */}
      {activeTab === 'playbook' && (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <div className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 border border-slate-800">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-2">
              <MessageSquare className="w-3.5 h-3.5" />
              Mid-Campaign Expectation & Objection Playbook
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              WhoHire vs. Multi-Board Posting vs. Indeed Smart Sourcing
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Built for mid-campaign check-ins (like Patriot Pros) when applicant volume dips and clients ask if they are posted on ZipRecruiter/LinkedIn or how Indeed Smart Sourcing fits in.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Quick Talk-Track Matrix */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Live Call Talk Tracks
                </span>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-slate-900">
                    When they ask: "Are we on ZipRecruiter / LinkedIn too?"
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    "WhoHire focuses on optimizing your posting, sponsorship performance, and R.E.G.I. screening directly around Indeed rather than syndicating across multiple job boards. For most local trades and SMB roles, secondary boards surface the exact same active job seekers while splitting sponsorship density."
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-slate-900">
                    When they ask: "Should we use Indeed Smart Sourcing?"
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    "Smart Sourcing is essentially outbound headhunting—searching passive resumes and inviting them to talk. It doesn't replace WhoHire's ATS tracking or R.E.G.I. scoring, so if we use it as an extra lead channel, we plug your WhoHire screening link directly into the invite message."
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Customizable Client Email Builder */}
            <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Client-Ready Expectation Reset Email
                </span>
                <div className="flex gap-1.5">
                  {[
                    { id: 'both', label: 'Full Reset (Both)' },
                    { id: 'multi-board', label: 'Multi-Board Only' },
                    { id: 'smart-sourcing', label: 'Smart Sourcing Only' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedScenario(tab.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${
                        selectedScenario === tab.id
                          ? 'bg-blue-50 border-[#2563EB] text-[#2563EB]'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={playbookClient}
                    onChange={(e) => setPlaybookClient(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Active Campaign Role
                  </label>
                  <input
                    type="text"
                    value={playbookRole}
                    onChange={(e) => setPlaybookRole(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
              </div>

              <textarea
                readOnly
                rows={12}
                value={playbookEmailText}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-800 font-mono leading-relaxed focus:outline-none"
              />

              <div className="flex justify-end">
                <button
                  onClick={() => copyText('playbook-email', playbookEmailText)}
                  className="bg-[#2563EB] hover:bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-xl text-sm flex items-center gap-2"
                >
                  {copiedId === 'playbook-email' ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied Email!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Client Email
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ===================================================================== */}
      {/* MODULE 4: INTERNAL SOP — USING INDEED SMART SOURCING WITH WHOHIRE     */}
      {/* ===================================================================== */}
      {activeTab === 'sop' && (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <div className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 border border-slate-800">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-2">
              <Search className="w-3.5 h-3.5" />
              Internal CS Standard Operating Procedure
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Running Indeed Smart Sourcing Alongside WhoHire
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Use this checklist before turning on outbound resume sourcing—and always bridge passive candidates directly into the client’s WhoHire screening link so R.E.G.I. scoring and ATS tracking stay intact.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Interactive Pre-Flight SOP Checklist */}
            <div className="lg:col-span-5 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Step 1 • CS Pre-Flight Readiness Check
              </span>
              <div className="space-y-2.5">
                {[
                  {
                    key: 'payVerified',
                    title: 'Visible, Market-Aligned Pay Range on Job Post',
                    desc: 'Outbound invites convert poorly if pay is hidden.',
                  },
                  {
                    key: 'titleOptimized',
                    title: 'Specific Role + Perk Title Live on Indeed',
                    desc: 'Avoid generic titles before spending Smart Sourcing credits.',
                  },
                  {
                    key: 'slaConfirmed',
                    title: 'Client Committed to <24h Follow-Up on Replies',
                    desc: 'Passive candidates go cold fast if nobody calls/texts.',
                  },
                  {
                    key: 'filtersSet',
                    title: 'Search Filters: <=25 mi Radius & Updated <90 Days',
                    desc: 'Keep must-have certs minimal to avoid shrinking the pool.',
                  },
                  {
                    key: 'whohireLinkInserted',
                    title: 'WhoHire Fast-Track Link Placed in Invite Script',
                    desc: 'Routes replies straight into R.E.G.I. scoring & pipeline.',
                  },
                ].map((item) => (
                  <label
                    key={item.key}
                    className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={sopChecks[item.key]}
                      onChange={(e) =>
                        setSopChecks({ ...sopChecks, [item.key]: e.target.checked })
                      }
                      className="mt-1 accent-[#2563EB] w-4 h-4"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900">{item.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{item.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Right: Outbound Smart Sourcing Invite Generator */}
            <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Step 2 • Smart Sourcing → WhoHire Bridge Message Builder
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Role Title
                  </label>
                  <input
                    type="text"
                    value={sopRoleTitle}
                    onChange={(e) => setSopRoleTitle(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    City / Remote Status
                  </label>
                  <input
                    type="text"
                    value={sopCity}
                    onChange={(e) => setSopCity(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pay & Top Hook
                  </label>
                  <input
                    type="text"
                    value={sopPayRange}
                    onChange={(e) => setSopPayRange(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    WhoHire Screening Link
                  </label>
                  <input
                    type="text"
                    value={sopScreeningLink}
                    onChange={(e) => setSopScreeningLink(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-1.5">
                  <Send className="w-3.5 h-3.5 text-[#2563EB]" />
                  Outreach Script (Paste into Indeed Smart Sourcing Invite)
                </div>
                <pre className="whitespace-pre-wrap text-xs sm:text-sm text-slate-800 font-sans leading-relaxed">
                  {sopOutreachMessage}
                </pre>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => copyText('sop-msg', sopOutreachMessage)}
                  className="bg-[#2563EB] hover:bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-xl text-sm flex items-center gap-2"
                >
                  {copiedId === 'sop-msg' ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied Invite Script!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Outreach Script
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
