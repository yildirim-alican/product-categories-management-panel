
import React, { useState } from 'react';
import { Users, MousePointer, Clock, Globe, ArrowUp, ArrowDown, Activity, BarChart3, Download, Facebook, Linkedin, Instagram, Search, Eye, PieChart, Smartphone, Monitor, Tablet, Share2, TrendingUp, ChevronDown, FileSpreadsheet, FileText } from 'lucide-react';
import { TimeRange } from '../types';

// Mock Data Set for different time ranges including Comprehensive Chart Data
const statsByRange = {
  daily: {
    visitors: "850",
    visitorsTrend: "+5%",
    pageViews: "3,200",
    pageViewsTrend: "+12%",
    duration: "1m 15s",
    durationTrend: "-2%",
    bounce: "55.2%",
    bounceTrend: "+1%",
    chartData: [
      { label: '00:00', visitors: 20, pageViews: 45 }, { label: '04:00', visitors: 45, pageViews: 120 }, { label: '08:00', visitors: 150, pageViews: 400 }, 
      { label: '12:00', visitors: 380, pageViews: 1200 }, { label: '16:00', visitors: 320, pageViews: 950 }, { label: '20:00', visitors: 180, pageViews: 500 }, { label: '23:59', visitors: 60, pageViews: 150 }
    ],
    categories: [
      { name: "Electronics", value: 45, color: "bg-blue-600" },
      { name: "Fashion", value: 30, color: "bg-pink-500" },
      { name: "Home & Garden", value: 15, color: "bg-green-500" },
      { name: "Others", value: 10, color: "bg-gray-500" }
    ],
    platforms: [
      { name: "Organic Search", icon: Search, color: "text-blue-600", bg: "bg-blue-50", sessions: 420, users: 380, bounce: "45%", conversion: "2.1%" },
      { name: "Instagram", icon: Instagram, color: "text-pink-600", bg: "bg-pink-50", sessions: 210, users: 190, bounce: "60%", conversion: "1.5%" },
      { name: "Direct", icon: MousePointer, color: "text-gray-600", bg: "bg-gray-100", sessions: 150, users: 120, bounce: "35%", conversion: "3.2%" },
      { name: "LinkedIn", icon: Linkedin, color: "text-blue-700", bg: "bg-blue-50", sessions: 50, users: 45, bounce: "40%", conversion: "4.5%" },
      { name: "Facebook", icon: Facebook, color: "text-blue-800", bg: "bg-blue-50", sessions: 20, users: 18, bounce: "65%", conversion: "0.8%" }
    ],
    devices: { desktop: 45, mobile: 50, tablet: 5 }
  },
  weekly: {
    visitors: "5,400",
    visitorsTrend: "+8%",
    pageViews: "18,500",
    pageViewsTrend: "+15%",
    duration: "2m 05s",
    durationTrend: "+4%",
    bounce: "48.5%",
    bounceTrend: "-3%",
    chartData: [
      { label: 'Mon', visitors: 650, pageViews: 2100 }, { label: 'Tue', visitors: 780, pageViews: 2400 }, { label: 'Wed', visitors: 900, pageViews: 3200 }, 
      { label: 'Thu', visitors: 850, pageViews: 2900 }, { label: 'Fri', visitors: 1100, pageViews: 3800 }, { label: 'Sat', visitors: 540, pageViews: 1800 }, { label: 'Sun', visitors: 420, pageViews: 1200 }
    ],
    categories: [
      { name: "Electronics", value: 50, color: "bg-blue-600" },
      { name: "Fashion", value: 25, color: "bg-pink-500" },
      { name: "Home & Garden", value: 20, color: "bg-green-500" },
      { name: "Others", value: 5, color: "bg-gray-500" }
    ],
    platforms: [
      { name: "Organic Search", icon: Search, color: "text-blue-600", bg: "bg-blue-50", sessions: 2800, users: 2400, bounce: "42%", conversion: "2.8%" },
      { name: "Instagram", icon: Instagram, color: "text-pink-600", bg: "bg-pink-50", sessions: 1500, users: 1350, bounce: "55%", conversion: "1.9%" },
      { name: "Direct", icon: MousePointer, color: "text-gray-600", bg: "bg-gray-100", sessions: 800, users: 750, bounce: "38%", conversion: "3.5%" },
      { name: "LinkedIn", icon: Linkedin, color: "text-blue-700", bg: "bg-blue-50", sessions: 450, users: 400, bounce: "35%", conversion: "5.1%" },
      { name: "Facebook", icon: Facebook, color: "text-blue-800", bg: "bg-blue-50", sessions: 250, users: 200, bounce: "62%", conversion: "1.1%" }
    ],
    devices: { desktop: 55, mobile: 40, tablet: 5 }
  },
  monthly: {
    visitors: "12,450",
    visitorsTrend: "+12%",
    pageViews: "45,200",
    pageViewsTrend: "+8%",
    duration: "2m 45s",
    durationTrend: "+5%",
    bounce: "42.5%",
    bounceTrend: "-2%",
    chartData: [
      { label: 'Week 1', visitors: 2500, pageViews: 8500 }, { label: 'Week 2', visitors: 3100, pageViews: 11000 }, { label: 'Week 3', visitors: 2800, pageViews: 9800 }, { label: 'Week 4', visitors: 4050, pageViews: 15900 }
    ],
    categories: [
      { name: "Electronics", value: 60, color: "bg-blue-600" },
      { name: "Fashion", value: 20, color: "bg-pink-500" },
      { name: "Home & Garden", value: 12, color: "bg-green-500" },
      { name: "Others", value: 8, color: "bg-gray-500" }
    ],
    platforms: [
      { name: "Organic Search", icon: Search, color: "text-blue-600", bg: "bg-blue-50", sessions: 6500, users: 5800, bounce: "40%", conversion: "3.2%" },
      { name: "Instagram", icon: Instagram, color: "text-pink-600", bg: "bg-pink-50", sessions: 3200, users: 2900, bounce: "52%", conversion: "2.1%" },
      { name: "Direct", icon: MousePointer, color: "text-gray-600", bg: "bg-gray-100", sessions: 2100, users: 1800, bounce: "36%", conversion: "4.0%" },
      { name: "LinkedIn", icon: Linkedin, color: "text-blue-700", bg: "bg-blue-50", sessions: 1200, users: 1100, bounce: "32%", conversion: "5.8%" },
      { name: "Facebook", icon: Facebook, color: "text-blue-800", bg: "bg-blue-50", sessions: 800, users: 700, bounce: "60%", conversion: "1.5%" }
    ],
    devices: { desktop: 60, mobile: 35, tablet: 5 }
  },
  yearly: {
    visitors: "145,000",
    visitorsTrend: "+25%",
    pageViews: "680,500",
    pageViewsTrend: "+30%",
    duration: "3m 10s",
    durationTrend: "+10%",
    bounce: "38.2%",
    bounceTrend: "-5%",
    chartData: [
      { label: 'Jan', visitors: 8500, pageViews: 35000 }, { label: 'Feb', visitors: 9200, pageViews: 38000 }, { label: 'Mar', visitors: 11000, pageViews: 45000 }, 
      { label: 'Apr', visitors: 10500, pageViews: 42000 }, { label: 'May', visitors: 12000, pageViews: 50000 }, { label: 'Jun', visitors: 13500, pageViews: 55000 },
      { label: 'Jul', visitors: 14000, pageViews: 60000 }, { label: 'Aug', visitors: 13000, pageViews: 58000 }, { label: 'Sep', visitors: 15500, pageViews: 68000 },
      { label: 'Oct', visitors: 16000, pageViews: 70000 }, { label: 'Nov', visitors: 14500, pageViews: 65000 }, { label: 'Dec', visitors: 17000, pageViews: 75000 }
    ],
    categories: [
      { name: "Electronics", value: 55, color: "bg-blue-600" },
      { name: "Fashion", value: 25, color: "bg-pink-500" },
      { name: "Home & Garden", value: 15, color: "bg-green-500" },
      { name: "Others", value: 5, color: "bg-gray-500" }
    ],
    platforms: [
      { name: "Organic Search", icon: Search, color: "text-blue-600", bg: "bg-blue-50", sessions: 85000, users: 72000, bounce: "38%", conversion: "3.5%" },
      { name: "Direct", icon: MousePointer, color: "text-gray-600", bg: "bg-gray-100", sessions: 35000, users: 28000, bounce: "34%", conversion: "4.2%" },
      { name: "Instagram", icon: Instagram, color: "text-pink-600", bg: "bg-pink-50", sessions: 15000, users: 14000, bounce: "50%", conversion: "2.0%" },
      { name: "LinkedIn", icon: Linkedin, color: "text-blue-700", bg: "bg-blue-50", sessions: 8000, users: 7500, bounce: "30%", conversion: "6.2%" },
      { name: "Facebook", icon: Facebook, color: "text-blue-800", bg: "bg-blue-50", sessions: 5000, users: 4500, bounce: "58%", conversion: "1.2%" }
    ],
    devices: { desktop: 65, mobile: 30, tablet: 5 }
  }
};

// Comprehensive Multi-Line Chart (Minimal Design)
const ComprehensiveChart = ({ data }: { data: { label: string, visitors: number, pageViews: number }[] }) => {
  if (!data || data.length === 0) return null;

  // Use a shorter height and wider viewbox for a more "panoramic" feel
  const width = 100;
  const height = 40; 
  const maxVal = Math.max(...data.map(d => Math.max(d.visitors, d.pageViews))) * 1.1; // Add padding
  const minVal = 0;

  const getPoints = (key: 'visitors' | 'pageViews') => data.map((d, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((d[key] - minVal) / (maxVal - minVal)) * height;
    return `${x},${y}`;
  }).join(' ');

  const pointsVisitors = getPoints('visitors');
  const pointsPageViews = getPoints('pageViews');
  const fillPathVisitors = `${pointsVisitors} ${width},${height} 0,${height}`;

  return (
    <div className="w-full h-48 lg:h-64 relative flex flex-col">
      <div className="flex justify-end gap-4 mb-2 text-[10px] font-semibold tracking-wide uppercase">
          <div className="flex items-center gap-1.5 text-brand-600">
              <span className="w-2 h-2 rounded-full bg-brand-600"></span> Visitors
          </div>
          <div className="flex items-center gap-1.5 text-purple-500">
              <span className="w-2 h-2 rounded-full bg-purple-400"></span> Page Views
          </div>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible" preserveAspectRatio="none">
        {/* Subtle Gradients */}
        <defs>
          <linearGradient id="visitorGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2b6cb0" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#2b6cb0" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Minimal Grid Lines */}
        <line x1="0" y1={height} x2={width} y2={height} stroke="#e2e8f0" strokeWidth="0.5" />

        {/* Areas */}
        <polygon points={fillPathVisitors} fill="url(#visitorGradient)" />

        {/* Lines - Thinner and cleaner */}
        <polyline
          fill="none"
          stroke="#c084fc"
          strokeWidth="0.8"
          strokeDasharray="2"
          points={pointsPageViews}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-70"
        />
        
        <polyline
          fill="none"
          stroke="#2b6cb0"
          strokeWidth="1.2"
          points={pointsVisitors}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data Points - Smaller and subtle */}
        {data.map((d, i) => {
           const x = (i / (data.length - 1)) * width;
           const y = height - ((d.visitors - minVal) / (maxVal - minVal)) * height;
           return (
             <circle 
                key={i} 
                cx={x} 
                cy={y} 
                r="0.8" 
                fill="white" 
                stroke="#2b6cb0" 
                strokeWidth="0.8" 
                vectorEffect="non-scaling-stroke"
                className="hover:r-2 transition-all cursor-pointer shadow-sm"
             >
               <title>{d.label}: {d.visitors} Visitors</title>
             </circle>
           )
        })}
      </svg>
      
      {/* X Axis Labels */}
      <div className="flex justify-between mt-2 text-[10px] font-medium text-gray-400">
        {data.map((d, i) => (
          <span key={i}>{d.label}</span>
        ))}
      </div>
    </div>
  );
};

export const Dashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>('monthly');
  const [isExportOpen, setIsExportOpen] = useState(false);
  const currentData = statsByRange[timeRange];

  const handleExport = (type: 'csv' | 'excel') => {
    // Mock CSV generation
    const csvContent = `data:text/csv;charset=utf-8,Period,Visitors,PageViews\n${timeRange},${currentData.visitors},${currentData.pageViews}`;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `dashboard_report_${timeRange}.${type === 'csv' ? 'csv' : 'xls'}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsExportOpen(false);
  };

  return (
    <div className="w-full space-y-6 md:space-y-8" onClick={() => isExportOpen && setIsExportOpen(false)}>
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">Overview</h1>
          <p className="text-gray-500 mt-1 text-xs md:text-sm">Site traffic data and digital performance metrics.</p>
        </div>
        
        {/* Controls Container */}
        <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto bg-gray-50/50 p-1.5 rounded-xl border border-gray-200/50 md:bg-transparent md:border-0 md:p-0">
          
          {/* Time Filter - Horizontal Scroll on Mobile */}
          <div className="flex-1 md:flex-none overflow-x-auto no-scrollbar flex items-center gap-1 mask-gradient md:mask-none">
             {(['daily', 'weekly', 'monthly', 'yearly'] as TimeRange[]).map((range) => (
               <button
                 key={range}
                 onClick={() => setTimeRange(range)}
                 className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all capitalize whitespace-nowrap ${
                   timeRange === range ? 'bg-white text-brand-600 shadow-sm ring-1 ring-black/5' : 'text-gray-500 hover:bg-white/50 hover:text-gray-700'
                 }`}
               >
                 {range}
               </button>
             ))}
          </div>

          {/* Divider on mobile */}
          <div className="h-6 w-px bg-gray-200 md:hidden mx-1"></div>

          {/* Export Dropdown - Right Aligned (Fixed) */}
          <div className="relative shrink-0">
             <button 
               onClick={(e) => { e.stopPropagation(); setIsExportOpen(!isExportOpen); }}
               className="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-xs font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm whitespace-nowrap"
             >
               <Download size={14} className="text-gray-500" /> <span className="hidden sm:inline">Export</span> <ChevronDown size={14} />
             </button>
             
             {isExportOpen && (
                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-fade-in ring-1 ring-black/5">
                     <button onClick={() => handleExport('csv')} className="w-full text-left px-4 py-3 text-xs font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2 border-b border-gray-50 transition-colors">
                         <FileText size={16} className="text-blue-500"/> Download CSV
                     </button>
                     <button onClick={() => handleExport('excel')} className="w-full text-left px-4 py-3 text-xs font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors">
                         <FileSpreadsheet size={16} className="text-green-500"/> Download Excel
                     </button>
                 </div>
             )}
          </div>
        </div>
      </div>

      {/* Web Traffic Metrics - Top Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Web Visitors</p>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">{currentData.visitors}</h3>
            </div>
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
              <Users size={20} />
            </div>
          </div>
          <div className="mt-3 flex items-center text-sm">
            <span className={`${currentData.visitorsTrend.startsWith('+') ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'} px-1.5 py-0.5 rounded flex items-center font-bold text-[10px]`}>
              {currentData.visitorsTrend.startsWith('+') ? <ArrowUp size={10} className="mr-0.5" /> : <ArrowDown size={10} className="mr-0.5" />} 
              {currentData.visitorsTrend}
            </span>
            <span className="text-gray-400 ml-2 text-[10px] font-medium uppercase">vs last period</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Page Views</p>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">{currentData.pageViews}</h3>
            </div>
            <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl">
              <MousePointer size={20} />
            </div>
          </div>
          <div className="mt-3 flex items-center text-sm">
            <span className={`${currentData.pageViewsTrend.startsWith('+') ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'} px-1.5 py-0.5 rounded flex items-center font-bold text-[10px]`}>
              {currentData.pageViewsTrend.startsWith('+') ? <ArrowUp size={10} className="mr-0.5" /> : <ArrowDown size={10} className="mr-0.5" />}
              {currentData.pageViewsTrend}
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Avg Duration</p>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">{currentData.duration}</h3>
            </div>
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
              <Clock size={20} />
            </div>
          </div>
          <div className="mt-3 flex items-center text-sm">
             <span className={`${currentData.durationTrend.startsWith('+') ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'} px-1.5 py-0.5 rounded flex items-center font-bold text-[10px]`}>
              {currentData.durationTrend.startsWith('+') ? <ArrowUp size={10} className="mr-0.5" /> : <ArrowDown size={10} className="mr-0.5" />}
              {currentData.durationTrend}
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Bounce Rate</p>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">{currentData.bounce}</h3>
            </div>
            <div className="p-2.5 bg-teal-50 text-teal-600 rounded-xl">
              <Activity size={20} />
            </div>
          </div>
          <div className="mt-3 flex items-center text-sm">
            <span className={`${currentData.bounceTrend.startsWith('-') ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'} px-1.5 py-0.5 rounded flex items-center font-bold text-[10px]`}>
               {/* Note: Lower bounce rate is better, so '-' is green */}
              {currentData.bounceTrend.startsWith('-') ? <ArrowDown size={10} className="mr-0.5" /> : <ArrowUp size={10} className="mr-0.5" />}
              {currentData.bounceTrend.replace('-','').replace('+','')}
            </span>
            <span className="text-gray-400 ml-2 text-[10px] font-medium uppercase">change</span>
          </div>
        </div>
      </div>

      {/* NEW: COMPREHENSIVE TIME SERIES CHART - MINIMALIZED */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
              <div>
                  <h3 className="font-bold text-gray-800 flex items-center text-base">
                      <TrendingUp size={18} className="mr-2 text-brand-600" />
                      Visitor Traffic
                  </h3>
              </div>
          </div>
          {/* Reduced padding and removed darker bg for cleaner look */}
          <div className="px-2">
            <ComprehensiveChart data={currentData.chartData} />
          </div>
      </div>

      {/* 
        UNIFIED GRID FOR DETAILED METRICS 
        Target: Equal appearance (2 cols on large screens 1366px+)
      */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
         
         {/* 1. Traffic Sources Visualization */}
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col">
           <div className="flex justify-between items-center mb-6">
             <h3 className="font-bold text-gray-800 flex items-center text-base">
               <Share2 size={18} className="mr-2 text-brand-600" />
               Traffic Sources
             </h3>
           </div>
           
           <div className="grid grid-cols-1 gap-6 flex-1">
              {currentData.platforms.slice(0, 4).map((platform, idx) => (
                <div key={idx} className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                       <div className={`w-8 h-8 rounded-lg ${platform.bg} flex items-center justify-center ${platform.color}`}>
                          <platform.icon size={16} />
                       </div>
                       <div>
                          <span className="block font-bold text-gray-800 text-sm">{platform.name}</span>
                          <span className="text-[10px] text-gray-400 font-medium">Total {platform.sessions}</span>
                       </div>
                    </div>
                    <div className="text-right">
                       <span className="block font-bold text-gray-800 text-sm">
                          {Math.round((platform.sessions / currentData.platforms.reduce((acc, curr) => acc + curr.sessions, 0)) * 100)}%
                       </span>
                    </div>
                  </div>
                  {/* Modern Progress Bar */}
                  <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${idx === 0 ? 'bg-blue-600' : idx === 1 ? 'bg-pink-500' : idx === 2 ? 'bg-gray-500' : 'bg-blue-700'}`} 
                        style={{ width: `${(platform.sessions / currentData.platforms.reduce((acc, curr) => acc + curr.sessions, 0)) * 100}%` }}
                      ></div>
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* 2. Most Viewed Categories */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col justify-between">
            <div>
                <h3 className="font-bold text-gray-800 mb-6 flex items-center justify-between text-base">
                    <span className="flex items-center"><PieChart size={18} className="mr-2 text-brand-600" /> Category Interest</span>
                </h3>
                
                <div className="space-y-5">
                    {currentData.categories.map((cat, idx) => (
                        <div key={idx} className="group">
                            <div className="flex justify-between items-center mb-1.5">
                                <span className="font-semibold text-gray-600 flex items-center gap-2 text-sm">
                                    <span className={`w-2 h-2 rounded-full ${cat.color.replace('bg-', 'text-').replace('600', '400')} bg-current`}></span>
                                    {cat.name}
                                </span>
                                <span className="font-bold text-gray-800 bg-gray-50 px-2 py-0.5 rounded text-[10px]">{cat.value}%</span>
                            </div>
                            <div className="w-full bg-gray-50 rounded-full h-1 overflow-hidden">
                                <div className={`${cat.color} h-full rounded-full transition-all duration-1000 ease-out`} style={{ width: `${cat.value}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Device Breakdown Mini Chart */}
            <div className="mt-6 pt-6 border-t border-gray-50">
               <h4 className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-4">Device Distribution</h4>
               <div className="flex items-center justify-between gap-2 px-2">
                   <div className="flex flex-col items-center text-center gap-1">
                       <Monitor size={16} className="text-gray-300" />
                       <span className="text-xs font-bold text-gray-700">{currentData.devices.desktop}%</span>
                       <span className="text-[10px] text-gray-400 font-medium">Desktop</span>
                   </div>
                   <div className="flex flex-col items-center text-center gap-1">
                       <Smartphone size={16} className="text-brand-600" />
                       <span className="text-xs font-bold text-brand-600">{currentData.devices.mobile}%</span>
                       <span className="text-[10px] text-gray-400 font-medium">Mobile</span>
                   </div>
                   <div className="flex flex-col items-center text-center gap-1">
                       <Tablet size={16} className="text-gray-300" />
                       <span className="text-xs font-bold text-gray-700">{currentData.devices.tablet}%</span>
                       <span className="text-[10px] text-gray-400 font-medium">Tablet</span>
                   </div>
               </div>
            </div>
        </div>

        {/* 3. Most Viewed Products */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
           <h3 className="font-bold text-gray-800 mb-6 flex items-center text-base">
            <Eye size={18} className="mr-2 text-brand-600" />
            Popular Products
          </h3>
          <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                  <thead>
                      <tr className="border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider">
                          <th className="pb-3 font-semibold pl-1">Product</th>
                          <th className="pb-3 font-semibold text-right pr-1">Views</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                      <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-3 pl-1 flex items-center gap-3">
                              <div className="w-8 h-8 bg-gray-100 rounded overflow-hidden border border-gray-200 flex-shrink-0">
                                  <img src="https://placehold.co/100x80/e2e8f0/1e293b?text=Product+1" alt="product" className="w-full h-full object-cover" />
                              </div>
                              <span className="font-semibold text-gray-700 text-sm truncate max-w-[140px] xl:max-w-[200px]">Example Product Name 1</span>
                          </td>
                          <td className="py-3 text-right pr-1 font-bold text-gray-800">4,521</td>
                      </tr>
                      <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-3 pl-1 flex items-center gap-3">
                              <div className="w-8 h-8 bg-gray-100 rounded overflow-hidden border border-gray-200 flex-shrink-0">
                                  <img src="https://placehold.co/100x80/e2e8f0/1e293b?text=Product+2" alt="product" className="w-full h-full object-cover" />
                              </div>
                              <span className="font-semibold text-gray-700 text-sm truncate max-w-[140px] xl:max-w-[200px]">Example Product Name 2</span>
                          </td>
                          <td className="py-3 text-right pr-1 font-bold text-gray-800">3,120</td>
                      </tr>
                      <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-3 pl-1 flex items-center gap-3">
                              <div className="w-8 h-8 bg-gray-100 rounded overflow-hidden border border-gray-200 flex-shrink-0">
                                  <img src="https://placehold.co/100x80/e2e8f0/1e293b?text=Product+3" alt="product" className="w-full h-full object-cover" />
                              </div>
                              <span className="font-semibold text-gray-700 text-sm truncate max-w-[140px] xl:max-w-[200px]">Example Product Name 3</span>
                          </td>
                          <td className="py-3 text-right pr-1 font-bold text-gray-800">2,845</td>
                      </tr>
                      <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-3 pl-1 flex items-center gap-3">
                              <div className="w-8 h-8 bg-gray-100 rounded overflow-hidden border border-gray-200 flex-shrink-0">
                                  <img src="https://placehold.co/100x80/e2e8f0/1e293b?text=Product+4" alt="product" className="w-full h-full object-cover" />
                              </div>
                              <span className="font-semibold text-gray-700 text-sm truncate max-w-[140px] xl:max-w-[200px]">Example Product Name 4</span>
                          </td>
                          <td className="py-3 text-right pr-1 font-bold text-gray-800">1,980</td>
                      </tr>
                      <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-3 pl-1 flex items-center gap-3">
                              <div className="w-8 h-8 bg-gray-100 rounded overflow-hidden border border-gray-200 flex-shrink-0">
                                  <img src="https://placehold.co/100x80/e2e8f0/1e293b?text=Product+5" alt="product" className="w-full h-full object-cover" />
                              </div>
                              <span className="font-semibold text-gray-700 text-sm truncate max-w-[140px] xl:max-w-[200px]">Example Product Name 5</span>
                          </td>
                          <td className="py-3 text-right pr-1 font-bold text-gray-800">1,540</td>
                      </tr>
                  </tbody>
              </table>
          </div>
        </div>

        {/* 4. Country Traffic Table */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
            <h3 className="font-bold text-gray-800 mb-6 flex items-center justify-between text-base">
                <span className="flex items-center"><Globe size={18} className="mr-2 text-brand-600" /> Country Traffic</span>
                <span className="text-[10px] font-bold text-gray-500 bg-gray-50 border border-gray-100 px-2 py-1 rounded uppercase">30 Days</span>
            </h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                    <tr className="border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider">
                        <th className="pb-3 font-semibold pl-1">Country</th>
                        <th className="pb-3 font-semibold">Visits</th>
                        <th className="pb-3 font-semibold text-right pr-1">Share</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                    <tr className="hover:bg-gray-50/50">
                        <td className="py-3 pl-1 flex items-center gap-3 font-medium text-gray-700"><span className="text-xl">🇹🇷</span> Turkey</td>
                        <td className="py-3 font-semibold text-gray-800">8,540</td>
                        <td className="py-3 text-right pr-1 font-bold text-gray-600">68%</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                        <td className="py-3 pl-1 flex items-center gap-3 font-medium text-gray-700"><span className="text-xl">🇩🇪</span> Germany</td>
                        <td className="py-3 font-semibold text-gray-800">1,230</td>
                        <td className="py-3 text-right pr-1 font-bold text-gray-600">10%</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                        <td className="py-3 pl-1 flex items-center gap-3 font-medium text-gray-700"><span className="text-xl">🇦🇿</span> Azerbaijan</td>
                        <td className="py-3 font-semibold text-gray-800">850</td>
                        <td className="py-3 text-right pr-1 font-bold text-gray-600">7%</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                        <td className="py-3 pl-1 flex items-center gap-3 font-medium text-gray-700"><span className="text-xl">🇮🇶</span> Iraq</td>
                        <td className="py-3 font-semibold text-gray-800">620</td>
                        <td className="py-3 text-right pr-1 font-bold text-gray-600">5%</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                        <td className="py-3 pl-1 flex items-center gap-3 font-medium text-gray-700"><span className="text-xl">🇫🇷</span> France</td>
                        <td className="py-3 font-semibold text-gray-800">410</td>
                        <td className="py-3 text-right pr-1 font-bold text-gray-600">3%</td>
                    </tr>
                    </tbody>
                </table>
            </div>
            </div>
      </div>

      {/* Row 4: Unified Platform Metrics Table (Maintained) */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg text-gray-800 flex items-center">
                  <BarChart3 size={20} className="mr-2 text-brand-600" /> 
                  Platform Performance Report
              </h3>
            </div>
            <div className="flex gap-2">
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-[10px] font-bold uppercase tracking-wide border border-green-100 flex items-center">
                   <Activity size={12} className="mr-1" /> Live Data
                </span>
            </div>
         </div>
         
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-gray-50/50 text-gray-500 text-xs uppercase tracking-wider">
                     <th className="px-6 py-4 font-semibold border-b border-gray-100">Channel</th>
                     <th className="px-6 py-4 font-semibold border-b border-gray-100 text-right">Sessions</th>
                     <th className="px-6 py-4 font-semibold border-b border-gray-100 text-right">Users</th>
                     <th className="px-6 py-4 font-semibold border-b border-gray-100 text-center">Bounce Rate</th>
                     <th className="px-6 py-4 font-semibold border-b border-gray-100 text-center">Conversion</th>
                     <th className="px-6 py-4 font-semibold border-b border-gray-100 text-center">Trend</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {currentData.platforms.map((platform, idx) => (
                      <tr key={idx} className="hover:bg-blue-50/30 transition-colors group">
                         <td className="px-6 py-4">
                            <div className="flex items-center gap-4">
                               <div className={`p-2 rounded-lg ${platform.bg} ${platform.color} shadow-sm`}>
                                  <platform.icon size={16} />
                               </div>
                               <div>
                                  <span className="block font-bold text-gray-800 text-sm">{platform.name}</span>
                               </div>
                            </div>
                         </td>
                         <td className="px-6 py-4 text-right">
                            <span className="font-semibold text-gray-700 text-sm">{platform.sessions.toLocaleString()}</span>
                         </td>
                         <td className="px-6 py-4 text-right">
                            <span className="text-gray-600 font-medium text-sm">{platform.users.toLocaleString()}</span>
                         </td>
                         <td className="px-6 py-4 text-center">
                            <div className="flex flex-col items-center">
                                <span className={`text-xs font-bold ${parseInt(platform.bounce) > 50 ? 'text-orange-500' : 'text-green-600'}`}>
                                    {platform.bounce}
                                </span>
                                <div className="w-16 h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                                   <div className={`h-full rounded-full ${parseInt(platform.bounce) > 50 ? 'bg-orange-400' : 'bg-green-500'}`} style={{width: platform.bounce}}></div>
                                </div>
                            </div>
                         </td>
                         <td className="px-6 py-4 text-center">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-700 border border-gray-200 group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:border-brand-200 transition-all">
                               {platform.conversion}
                            </span>
                         </td>
                         <td className="px-6 py-4 text-center">
                             {/* Mock Trend Logic based on Index */}
                             {idx === 0 || idx === 3 ? (
                                 <span className="text-green-500 flex justify-center bg-green-50 w-6 h-6 rounded-full items-center mx-auto"><ArrowUp size={14} /></span>
                             ) : idx === 2 ? (
                                 <span className="text-gray-400 flex justify-center w-6 h-6 rounded-full items-center mx-auto"><Activity size={14} /></span>
                             ) : (
                                 <span className="text-red-400 flex justify-center bg-red-50 w-6 h-6 rounded-full items-center mx-auto"><ArrowDown size={14} /></span>
                             )}
                         </td>
                      </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};
