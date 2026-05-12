import React, { useState, useMemo } from 'react';
import { Droplet, Dumbbell, BookOpen, Coffee, Apple, Check, List, BarChart2, Trash2, PlusCircle, Activity } from 'lucide-react';

// Definition der Gewohnheiten (Farben und Icons)
const HABITS = [
  { id: 'water', name: 'Wasser', icon: Droplet, color: 'bg-blue-500', lightColor: 'bg-blue-100', textColor: 'text-blue-600' },
  { id: 'coffee', name: 'Kaffee', icon: Coffee, color: 'bg-amber-600', lightColor: 'bg-amber-100', textColor: 'text-amber-700' },
  { id: 'sport', name: 'Sport', icon: Dumbbell, color: 'bg-purple-500', lightColor: 'bg-purple-100', textColor: 'text-purple-600' },
  { id: 'read', name: 'Lesen', icon: BookOpen, color: 'bg-emerald-500', lightColor: 'bg-emerald-100', textColor: 'text-emerald-600' },
  { id: 'fruit', name: 'Obst', icon: Apple, color: 'bg-red-500', lightColor: 'bg-red-100', textColor: 'text-red-600' },
  { id: 'health', name: 'Gesundheit', icon: Activity, color: 'bg-teal-500', lightColor: 'bg-teal-100', textColor: 'text-teal-600' },
];

export default function App() {
  const [entries, setEntries] = useState([]);
  const [activeTab, setActiveTab] = useState('track'); // 'track', 'table', 'dashboard'
  const [toast, setToast] = useState(null);

  // Funktion zum Hinzufügen eines Eintrags
  const handleTrack = (habit) => {
    const newEntry = {
      id: Date.now().toString(),
      habitId: habit.id,
      timestamp: new Date().toISOString()
    };
    // Fügt den neuen Eintrag oben zur Liste hinzu
    setEntries([newEntry, ...entries]);

    // Zeigt ein kurzes Feedback-Popup an
    setToast(`${habit.name} erfasst!`);
    setTimeout(() => setToast(null), 2000);
  };

  // Funktion zum Löschen eines Eintrags
  const handleDelete = (id) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  // Berechnet die Daten für das Dashboard
  const dashboardData = useMemo(() => {
    const today = new Date().toDateString();
    
    const stats = HABITS.map(habit => {
      const habitEntries = entries.filter(e => e.habitId === habit.id);
      const todayCount = habitEntries.filter(e => new Date(e.timestamp).toDateString() === today).length;
      const totalCount = habitEntries.length;
      return { ...habit, todayCount, totalCount };
    });
    
    // Sortiere nach häufigster Aktivität heute
    return stats.sort((a, b) => b.todayCount - a.todayCount);
  }, [entries]);

  // Hilfskomponente für die untere Navigation
  const NavItem = ({ id, icon: Icon, label }) => {
    const isActive = activeTab === id;
    return (
      <button 
        onClick={() => setActiveTab(id)}
        className={`flex flex-col items-center justify-center w-full py-2 space-y-1 transition-colors ${
          isActive ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <Icon size={24} className={isActive ? 'stroke-2' : 'stroke-[1.5]'} />
        <span className="text-[10px] font-medium">{label}</span>
      </button>
    );
  };

  return (
    // Mobiles App-Layout: Begrenzte Breite auf großen Bildschirmen, Fullscreen auf Handys
    <div className="max-w-md mx-auto h-screen bg-gray-50 flex flex-col relative shadow-2xl overflow-hidden font-sans">
      
      {/* Toast Notification (Feedback) */}
      {toast && (
        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-5 py-3 rounded-full shadow-lg flex items-center space-x-2 z-50 animate-bounce">
          <div className="bg-green-500 rounded-full p-1">
            <Check size={14} className="text-white" strokeWidth={3} />
          </div>
          <span className="font-medium text-sm">{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="bg-white px-6 py-5 shadow-sm z-10 flex-shrink-0">
        <h1 className="text-2xl font-bold text-gray-800">
          {activeTab === 'track' && 'Tracken'}
          {activeTab === 'table' && 'Verlauf'}
          {activeTab === 'dashboard' && 'Dashboard'}
        </h1>
        <p className="text-sm text-gray-500">
          {activeTab === 'track' && 'Tippe, um eine Aktivität zu speichern.'}
          {activeTab === 'table' && 'Deine letzten Aktivitäten.'}
          {activeTab === 'dashboard' && 'Deine Statistiken von heute.'}
        </p>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
        
        {/* TRACK VIEW */}
        {activeTab === 'track' && (
          <div className="grid grid-cols-2 gap-4">
            {HABITS.map(habit => (
              <button
                key={habit.id}
                onClick={() => handleTrack(habit)}
                className={`${habit.lightColor} p-6 rounded-[2rem] flex flex-col items-center justify-center space-y-4 shadow-sm hover:shadow-md active:scale-95 transition-all duration-200`}
              >
                <div className={`${habit.color} w-16 h-16 rounded-full flex items-center justify-center text-white shadow-inner`}>
                  <habit.icon size={32} />
                </div>
                <span className={`font-bold text-lg ${habit.textColor}`}>{habit.name}</span>
              </button>
            ))}
          </div>
        )}

        {/* TABLE VIEW */}
        {activeTab === 'table' && (
          <div className="space-y-3 pb-8">
            {entries.length === 0 ? (
              <div className="text-center text-gray-400 mt-10">
                <List size={48} className="mx-auto mb-4 opacity-20" />
                <p>Noch keine Einträge vorhanden.</p>
              </div>
            ) : (
              entries.map(entry => {
                const habit = HABITS.find(h => h.id === entry.habitId);
                const date = new Date(entry.timestamp);
                return (
                  <div key={entry.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between transition-all hover:shadow-md">
                    <div className="flex items-center space-x-4">
                      <div className={`${habit.lightColor} ${habit.textColor} p-3 rounded-full`}>
                        <habit.icon size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">{habit.name}</p>
                        <p className="text-xs text-gray-500 font-medium">
                          {date.toLocaleDateString('de-DE', { day: '2-digit', month: 'short' })} • {date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDelete(entry.id)} 
                      className="text-gray-300 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"
                      title="Eintrag löschen"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                )
              })
            )}
          </div>
        )}

        {/* DASHBOARD VIEW */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 pb-8">
            {dashboardData.map(habit => {
              // Finde den maximalen Wert von heute, um die Balkenlänge relativ zu berechnen
              const maxToday = Math.max(...dashboardData.map(h => h.todayCount), 1);
              const progressWidth = `${(habit.todayCount / maxToday) * 100}%`;

              return (
                <div key={habit.id} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`${habit.lightColor} ${habit.textColor} p-2.5 rounded-full`}>
                        <habit.icon size={18} />
                      </div>
                      <span className="font-bold text-gray-800">{habit.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-black text-gray-800">{habit.todayCount}</span>
                      <span className="text-xs text-gray-400 ml-1">Heute</span>
                    </div>
                  </div>
                  
                  {/* Fortschrittsbalken */}
                  <div className="w-full bg-gray-100 rounded-full h-3 mb-2 overflow-hidden">
                    <div 
                      className={`${habit.color} h-3 rounded-full transition-all duration-700 ease-out`} 
                      style={{ width: habit.todayCount > 0 ? progressWidth : '0%' }}
                    ></div>
                  </div>
                  
                  <p className="text-xs text-gray-400 text-right font-medium">
                    Insgesamt: {habit.totalCount} Einträge
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 flex justify-between px-2 pb-4 pt-2 flex-shrink-0 z-10">
        <NavItem id="track" icon={PlusCircle} label="Tracken" />
        <NavItem id="table" icon={List} label="Tabelle" />
        <NavItem id="dashboard" icon={BarChart2} label="Dashboard" />
      </nav>
    </div>
  );
}