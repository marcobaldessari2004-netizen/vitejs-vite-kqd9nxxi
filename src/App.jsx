import React, { useState } from 'react';
import { useGymStore } from './hooks/useGymStore';
import { Trash2, Dumbbell, Edit3, Play, AlertTriangle, Plus, CheckCircle2 } from 'lucide-react';
import PlanEditor from './components/PlanEditor';
import WorkoutActive from './components/WorkoutActive';

export default function App() {
  const { templates, myPlans, cloneTemplate, deletePlan, updatePlan, isDayCompletedToday, addHistory, createCustomPlan } = useGymStore();
  const [view, setView] = useState('dashboard');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [planToDelete, setPlanToDelete] = useState(null);

  if (view === 'select-day' && selectedPlan) {
    return (
      <div className="min-h-screen bg-[#0b0d10] text-white p-6 animate-in fade-in duration-500">
        <div className="max-w-2xl mx-auto">
          <button onClick={() => setView('dashboard')} className="mb-8 text-slate-500 font-black text-[10px] tracking-[0.2em] uppercase">← Dashboard</button>
          <h2 className="text-3xl font-black italic uppercase mb-10 text-blue-500 tracking-tighter">{selectedPlan.name}</h2>
          <div className="grid gap-4">
            {selectedPlan.days.map((day) => {
              const done = isDayCompletedToday(day.id);
              return (
                <button key={day.id} onClick={() => { setSelectedDay(day); setView('workout'); }} className={`p-6 rounded-[2.5rem] border-2 transition-all flex justify-between items-center group ${done ? 'bg-green-500/10 border-green-500/30' : 'bg-[#16191d] border-white/5 hover:border-blue-500'}`}>
                  <div className="text-left">
                    <span className={`text-[8px] font-black px-3 py-1 rounded-full uppercase ${done ? 'bg-green-500 text-white' : 'bg-white/5 text-slate-500'}`}>{done ? 'FATTO' : 'SESSIONE'}</span>
                    <h3 className="text-xl font-black mt-2 italic uppercase tracking-tight">{day.name}</h3>
                  </div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${done ? 'bg-green-500' : 'bg-blue-600 group-hover:scale-110 shadow-lg shadow-blue-600/20'}`}>
                    {done ? <CheckCircle2 size={20} /> : <Play fill="white" size={16} />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (view === 'workout' && selectedDay) {
    return <WorkoutActive day={selectedDay} planId={selectedPlan.id} onFinish={() => { addHistory(selectedDay.id); setView('dashboard'); }} onCancel={() => setView('dashboard')} />;
  }

  if (view === 'editor' && selectedPlan) {
    return (
      <div className="min-h-screen bg-[#0b0d10] p-6">
        <div className="max-w-2xl mx-auto">
          <PlanEditor plan={selectedPlan} onSave={(u) => { updatePlan(u); setView('dashboard'); }} onCancel={() => setView('dashboard')} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0d10] text-white p-6 relative">
      {planToDelete && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
          <div className="bg-[#1c1f26] border border-white/10 p-10 rounded-[3rem] w-full max-w-sm text-center shadow-2xl animate-in zoom-in">
            <AlertTriangle className="text-red-500 mx-auto mb-4" size={40} />
            <h3 className="text-2xl font-black italic uppercase mb-2">Eliminare?</h3>
            <p className="text-slate-500 text-xs mb-10 uppercase tracking-widest">L'azione è irreversibile.</p>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => setPlanToDelete(null)} className="py-4 bg-white/5 rounded-2xl font-black text-[10px] uppercase">No</button>
              <button onClick={() => { deletePlan(planToDelete.id); setPlanToDelete(null); }} className="py-4 bg-red-600 rounded-2xl font-black text-[10px] uppercase">Sì, Elimina</button>
            </div>
          </div>
        </div>
      )}

      <header className="flex justify-between items-center mb-16 max-w-5xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/40">
            <Dumbbell size={24} className="text-white" />
          </div>
          <h1 className="text-2xl font-black italic text-blue-500 uppercase tracking-tighter">GYMGENIUS</h1>
        </div>
        <button onClick={() => { const p = createCustomPlan(); setSelectedPlan(p); setView('editor'); }} className="px-6 py-3 bg-white text-black rounded-2xl font-black text-[9px] uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-white/5">+ Nuovo Piano</button>
      </header>

      <main className="max-w-5xl mx-auto space-y-16">
        <section>
          <h2 className="text-[9px] font-black text-slate-600 tracking-[0.5em] mb-8 uppercase px-2 flex items-center gap-4">I Miei Protocolli <div className="h-px flex-1 bg-white/5"></div></h2>
          <div className="grid gap-6 md:grid-cols-2">
            {myPlans.map(plan => (
              <div key={plan.id} onClick={() => { setSelectedPlan(plan); setView('select-day'); }} className="bg-gradient-to-br from-[#1c1f26] to-[#111318] p-7 rounded-[2.5rem] border border-white/5 shadow-xl group cursor-pointer hover:border-blue-500/30 transition-all">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-2xl font-black italic uppercase leading-tight group-hover:text-blue-500 transition-colors">{plan.name}</h3>
                    <p className="text-slate-500 text-[9px] font-black mt-1 tracking-widest uppercase">{plan.days?.length || 0} Sessioni</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={(e) => { e.stopPropagation(); setSelectedPlan(plan); setView('editor'); }} className="p-2.5 bg-white/5 rounded-xl text-slate-500 hover:text-white transition-all"><Edit3 size={18}/></button>
                    <button onClick={(e) => { e.stopPropagation(); setPlanToDelete(plan); }} className="p-2.5 bg-white/5 rounded-xl text-slate-500 hover:text-red-500 transition-all"><Trash2 size={18}/></button>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-blue-500 font-black italic text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Inizia Allenamento <Play size={10} fill="currentColor" /></div>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-10">
          <h2 className="text-[9px] font-black text-slate-600 tracking-[0.5em] mb-8 uppercase px-2 flex items-center gap-4">Libreria Template <div className="h-px flex-1 bg-white/5"></div></h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {templates.map(tpl => (
              <button key={tpl.id} onClick={() => cloneTemplate(tpl.id)} className="bg-[#16191d] p-6 rounded-[2rem] border border-white/5 text-left hover:border-blue-500 transition-all group">
                <h4 className="font-black text-white italic uppercase text-sm mb-2 group-hover:text-blue-500">{tpl.name}</h4>
                <div className="flex justify-between items-center text-[8px] text-slate-600 font-black uppercase tracking-widest">
                  <span>{tpl.days.length} Giorni</span>
                  <Plus size={14} />
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}