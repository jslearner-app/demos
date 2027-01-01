import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, ChevronLeft, ChevronRight, Sparkles, 
  Heart, Plus, Trash2, ShieldAlert, RotateCcw, Check, Info, Smile, Frown, Zap
} from 'lucide-react';

const STORAGE_KEY = 'bloom_cycle_data_v1';

export default function App() {
  // User settings state
  const [lastPeriod, setLastPeriod] = useState('2025-05-01');
  const [cycleLength, setCycleLength] = useState(28);
  const [periodDuration, setPeriodDuration] = useState(5);
  
  // Navigation & interaction state
  const [currentDate, setCurrentDate] = useState(new Date(2025, 4, 1)); // May 2025
  const [selectedDateStr, setSelectedDateStr] = useState(null);
  const [logs, setLogs] = useState({}); // { 'YYYY-MM-DD': { notes: '', symptoms: [] } }
  
  // Symptom input temp state
  const [noteInput, setNoteInput] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.lastPeriod) setLastPeriod(parsed.lastPeriod);
        if (parsed.cycleLength) setCycleLength(Number(parsed.cycleLength));
        if (parsed.periodDuration) setPeriodDuration(Number(parsed.periodDuration));
        if (parsed.logs) setLogs(parsed.logs);
      }
    } catch (e) {
      console.error('Failed to load storage', e);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lastPeriod,
        cycleLength,
        periodDuration,
        logs
      }));
    } catch (e) {
      console.error('Failed to save storage', e);
    }
  }, [lastPeriod, cycleLength, periodDuration, logs]);

  // Calculate cycle events for multiple cycles (past & future)
  const cycleEvents = useMemo(() => {
    if (!lastPeriod) return { periods: new Set(), fertile: new Set(), ovulations: new Set() };

    const periods = new Set();
    const fertile = new Set();
    const ovulations = new Set();

    const baseDate = new Date(lastPeriod);
    if (isNaN(baseDate.getTime())) return { periods, fertile, ovulations };

    // Generate cycles from 3 months before baseDate to 6 months after
    const startDate = new Date(baseDate);
    startDate.setMonth(startDate.getMonth() - 3);

    const endDate = new Date(baseDate);
    endDate.setMonth(endDate.getMonth() + 6);

    // Find cycle 0 anchor. Let's step backwards or forwards to align with baseDate
    let currentCycleStart = new Date(baseDate);

    // Project backwards
    while (currentCycleStart > startDate) {
      currentCycleStart.setDate(currentCycleStart.getDate() - cycleLength);
    }
    // Project forwards through the window
    while (currentCycleStart <= endDate) {
      const pStart = new Date(currentCycleStart);
      
      // 1. Period Days
      for (let i = 0; i < periodDuration; i++) {
        const d = new Date(pStart);
        d.setDate(d.getDate() + i);
        periods.add(d.toISOString().split('T')[0]);
      }

      // 2. Ovulation (Next Period Start - 14 days)
      const nextPeriodStart = new Date(pStart);
      nextPeriodStart.setDate(nextPeriodStart.getDate() + cycleLength);
      
      const ovulationDate = new Date(nextPeriodStart);
      ovulationDate.setDate(ovulationDate.getDate() - 14);
      ovulations.add(ovulationDate.toISOString().split('T')[0]);

      // 3. Fertile window (5 days leading up to ovulation + ovulation day = 6 days)
      for (let i = 5; i >= 0; i--) {
        const fDay = new Date(ovulationDate);
        fDay.setDate(fDay.getDate() - i);
        fertile.add(fDay.toISOString().split('T')[0]);
      }

      currentCycleStart.setDate(currentCycleStart.getDate() + cycleLength);
    }

    return { periods, fertile, ovulations };
  }, [lastPeriod, cycleLength, periodDuration]);

  // Calendar matrix generator
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayIndex = new Date(year, month, 1).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();

    const days = [];
    // Padding for previous month
    for (let i = 0; i < firstDayIndex; i++) {
      days.push(null);
    }
    // Current month days
    for (let i = 1; i <= lastDay; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      days.push({
        day: i,
        dateStr,
        isPeriod: cycleEvents.periods.has(dateStr),
        isFertile: cycleEvents.fertile.has(dateStr),
        isOvulation: cycleEvents.ovulations.has(dateStr),
      });
    }
    return days;
  }, [currentDate, cycleEvents]);

  // Navigation handlers
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Reset data handler
  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all cycle data and logs?')) {
      setLastPeriod('2025-05-01');
      setCycleLength(28);
      setPeriodDuration(5);
      setLogs({});
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  // Selected date status
  const selectedDayInfo = useMemo(() => {
    if (!selectedDateStr) return null;
    const isPeriod = cycleEvents.periods.has(selectedDateStr);
    const isOvulation = cycleEvents.ovulations.has(selectedDateStr);
    const isFertile = cycleEvents.fertile.has(selectedDateStr);

    let statusText = 'Normal Day — Low chance of pregnancy';
    let badgeColor = 'bg-slate-100 text-slate-700';

    if (isPeriod) {
      statusText = 'Menstruation Day — Period flow expected';
      badgeColor = 'bg-rose-100 text-rose-700 border-rose-200';
    } else if (isOvulation) {
      statusText = 'Ovulation Day — Peak fertility & high chance of pregnancy';
      badgeColor = 'bg-purple-100 text-purple-700 border-purple-200';
    } else if (isFertile) {
      statusText = 'Fertile Window — High chance of pregnancy';
      badgeColor = 'bg-teal-100 text-teal-700 border-teal-200';
    }

    const existingLog = logs[selectedDateStr] || { notes: '', symptoms: [] };

    return {
      dateStr: selectedDateStr,
      statusText,
      badgeColor,
      isPeriod,
      isOvulation,
      isFertile,
      log: existingLog
    };
  }, [selectedDateStr, cycleEvents, logs]);

  // Sync modal inputs when selectedDateStr changes
  useEffect(() => {
    if (selectedDateStr) {
      const currentLog = logs[selectedDateStr] || { notes: '', symptoms: [] };
      setNoteInput(currentLog.notes || '');
      setSelectedSymptoms(currentLog.symptoms || []);
    }
  }, [selectedDateStr, logs]);

  const saveLogForSelectedDate = () => {
    if (!selectedDateStr) return;
    setLogs({
      ...logs,
      [selectedDateStr]: {
        notes: noteInput,
        symptoms: selectedSymptoms
      }
    });
  };

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const availableSymptoms = ["Cramps", "Headache", "Bloating", "Mood Swings", "Acne", "Fatigue", "Cravings", "Tender Breasts"];

  return (
    <div className="min-h-screen bg-rose-50/40 text-slate-800 font-sans pb-12">
      {/* Header */}
      <header className="bg-white border-b border-rose-100 sticky top-0 z-20 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-400 to-pink-500 flex items-center justify-center text-white shadow-md shadow-rose-200">
              <Heart className="w-5 h-5 fill-white/20" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">BloomCycle</h1>
              <p className="text-xs text-slate-400">Period & Ovulation Tracker</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={goToToday}
              className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 transition border border-rose-200"
            >
              Today
            </button>
            <button 
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
              title="Reset all settings and logs"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="max-w-6xl mx-auto px-4 mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Controls & Legend */}
        <div className="space-y-6">
          {/* Settings Card */}
          <div className="bg-white rounded-2xl p-5 shadow-xs border border-rose-100">
            <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-4 flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-rose-500" /> Cycle Parameters
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">First day of last period</label>
                <input 
                  type="date" 
                  value={lastPeriod}
                  onChange={(e) => setLastPeriod(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-slate-50/50"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-medium text-slate-600">Average cycle length</label>
                  <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">{cycleLength} days</span>
                </div>
                <input 
                  type="range" 
                  min="21" 
                  max="35" 
                  value={cycleLength}
                  onChange={(e) => setCycleLength(Number(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                  <span>21 days</span>
                  <span>35 days</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-medium text-slate-600">Period duration</label>
                  <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">{periodDuration} days</span>
                </div>
                <input 
                  type="range" 
                  min="2" 
                  max="10" 
                  value={periodDuration}
                  onChange={(e) => setPeriodDuration(Number(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                  <span>2 days</span>
                  <span>10 days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Legend Card */}
          <div className="bg-white rounded-2xl p-5 shadow-xs border border-rose-100">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-3">Color Legend</h3>
            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-rose-500 shadow-xs shadow-rose-200 shrink-0"></span>
                <span>Period Days</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-teal-400 shadow-xs shadow-teal-200 shrink-0"></span>
                <span>Fertile Window</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-purple-500 shadow-xs shadow-purple-200 shrink-0 flex items-center justify-center text-white text-[9px] font-bold">★</span>
                <span>Ovulation Day</span>
              </div>
            </div>
          </div>

          {/* Medical Disclaimer */}
          <div className="bg-amber-50/70 border border-amber-200/70 rounded-2xl p-4 flex gap-3 text-amber-900">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed">
              <span className="font-semibold block mb-0.5">Medical Disclaimer</span>
              Predictions are algorithmic estimates based on your averages. They should not be used as a reliable method of contraception or definitive medical advice.
            </div>
          </div>
        </div>

        {/* Center & Right Column: Interactive Calendar & Day Detail */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Calendar Header & Grid */}
          <div className="bg-white rounded-2xl p-6 shadow-xs border border-rose-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-slate-800">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              <div className="flex items-center gap-1 bg-rose-50/50 p-1 rounded-xl border border-rose-100">
                <button 
                  onClick={prevMonth}
                  className="p-1.5 rounded-lg hover:bg-white text-slate-600 hover:text-rose-600 transition shadow-2xs"
                  title="Previous Month"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={nextMonth}
                  className="p-1.5 rounded-lg hover:bg-white text-slate-600 hover:text-rose-600 transition shadow-2xs"
                  title="Next Month"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Weekdays Header */}
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {weekdays.map(wd => (
                <div key={wd} className="text-xs font-semibold text-slate-400 py-1">
                  {wd}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1.5">
              {calendarDays.map((item, idx) => {
                if (!item) {
                  return <div key={`empty-${idx}`} className="h-14 sm:h-16 rounded-xl bg-slate-50/30"></div>;
                }

                const isSelected = selectedDateStr === item.dateStr;
                const hasLog = logs[item.dateStr] && (logs[item.dateStr].notes || logs[item.dateStr].symptoms?.length > 0);

                // Determine background style
                let bgClass = "bg-white hover:bg-rose-50/50 text-slate-700 border-slate-100";
                if (item.isPeriod) {
                  bgClass = "bg-rose-500 text-white font-medium shadow-sm shadow-rose-200 hover:bg-rose-600 border-rose-500";
                } else if (item.isOvulation) {
                  bgClass = "bg-purple-600 text-white font-medium shadow-sm shadow-purple-200 hover:bg-purple-700 border-purple-600";
                } else if (item.isFertile) {
                  bgClass = "bg-teal-100 text-teal-900 font-medium hover:bg-teal-200 border-teal-200";
                }

                return (
                  <button
                    key={item.dateStr}
                    onClick={() => setSelectedDateStr(item.dateStr)}
                    className={`h-14 sm:h-16 rounded-xl border flex flex-col justify-between p-1.5 transition relative text-left ${bgClass} ${isSelected ? 'ring-2 ring-rose-500 ring-offset-2' : ''}`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className={`text-xs font-semibold ${item.isPeriod || item.isOvulation ? 'text-white' : 'text-slate-700'}`}>
                        {item.day}
                      </span>
                      {item.isOvulation && (
                        <span className="text-[10px] bg-purple-500 text-white px-1 rounded-full font-bold">Ov</span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto">
                      {/* Indicator for logs */}
                      {hasLog ? (
                        <span className={`w-2 h-2 rounded-full ${item.isPeriod || item.isOvulation ? 'bg-white' : 'bg-rose-500'}`}></span>
                      ) : (
                        <span></span>
                      )}
                      
                      {/* Mini indicator dot for fertile/period if needed */}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Day Detail & Symptom Logger Panel */}
          {selectedDayInfo && (
            <div className="bg-white rounded-2xl p-6 shadow-xs border border-rose-100 transition animate-fadeIn">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 pb-3 border-b border-slate-100">
                <div>
                  <span className="text-xs text-slate-400 font-medium">Selected Date</span>
                  <h3 className="text-base font-bold text-slate-800">{selectedDayInfo.dateStr}</h3>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${selectedDayInfo.badgeColor}`}>
                  {selectedDayInfo.statusText}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Symptoms Logger */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">Track Symptoms & Mood</label>
                  <div className="flex flex-wrap gap-1.5">
                    {availableSymptoms.map(sym => {
                      const isSelected = selectedSymptoms.includes(sym);
                      return (
                        <button
                          key={sym}
                          type="button"
                          onClick={() => toggleSymptom(sym)}
                          className={`text-xs px-2.5 py-1.5 rounded-lg border transition ${isSelected ? 'bg-rose-500 text-white border-rose-500 shadow-xs' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}`}
                        >
                          {sym} {isSelected && '✓'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Notes Logger */}
                <div className="flex flex-col">
                  <label className="block text-xs font-semibold text-slate-600 mb-2">Daily Notes</label>
                  <textarea 
                    rows="3"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="Add notes about your flow, mood, or cramps..."
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-slate-50/50 resize-none flex-1"
                  ></textarea>
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  onClick={saveLogForSelectedDate}
                  className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl shadow-sm shadow-rose-200 transition"
                >
                  <Check className="w-4 h-4" /> Save Day Log
                </button>
              </div>
            </div>
          )}

        </div>

      </main>
    </div>
  );
}