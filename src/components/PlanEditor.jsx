import React, { useState } from 'react';
import { Trash2, X, Link, Unlink, MoveVertical } from 'lucide-react';

export default function PlanEditor({ plan, onSave, onCancel }) {
  const [edit, setEdit] = useState(JSON.parse(JSON.stringify(plan)));

  const updateEx = (dIdx, eIdx, field, value) => {
    const n = [...edit.days];
    const target = n[dIdx].exercises[eIdx];
    target[field] = value;

    if (field === 'type' && value === 'emom') {
      target.emomInterval = target.emomInterval || 60;
      target.emomDuration = target.emomDuration || 5;
      target.emomRounds = target.emomRounds || 1;
      target.restBetweenRounds = target.restBetweenRounds || 60;
    }
    setEdit({ ...edit, days: n });
  };

  return (
    <div className="space-y-8 pb-32">
      <div className="sticky top-0 bg-[#0b0d10]/95 backdrop-blur-md py-6 z-50 border-b border-white/5 flex justify-between items-center px-2">
        <input value={edit.name} onChange={(e) => setEdit({...edit, name: e.target.value})} className="bg-transparent text-3xl font-black text-blue-500 italic outline-none w-full uppercase tracking-tighter" />
        <div className="flex gap-3">
          <button onClick={onCancel} className="p-3 bg-white/5 rounded-2xl text-slate-500 hover:text-white transition-colors"><X size={20}/></button>
          <button onClick={() => onSave(edit)} className="bg-blue-600 px-8 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-blue-900/40">Salva</button>
        </div>
      </div>

      <div className="space-y-10">
        {edit.days.map((day, dIdx) => (
          <div key={day.id} className="bg-[#16191d] p-8 rounded-[3rem] border border-white/5 space-y-8 shadow-2xl">
            <div className="flex justify-between items-center px-1">
              <input value={day.name} onChange={(e) => { const n = [...edit.days]; n[dIdx].name = e.target.value; setEdit({...edit, days: n}); }} className="bg-transparent font-black text-white text-2xl outline-none italic uppercase tracking-tight w-full" />
              <button onClick={() => setEdit({...edit, days: edit.days.filter((_, i) => i !== dIdx)})} className="text-red-500/30 hover:text-red-500 transition-colors ml-4"><Trash2 size={20}/></button>
            </div>
            
            <div className="space-y-6">
              {day.exercises.map((ex, eIdx) => (
                <div key={ex.id} className="bg-[#0b0d10] p-6 rounded-[2.5rem] border border-white/5 space-y-5 shadow-inner relative">
                  <button onClick={() => { const n = [...edit.days]; n[dIdx].exercises = n[dIdx].exercises.filter((_, i) => i !== eIdx); setEdit({...edit, days: n}); }} className="absolute top-4 right-4 text-slate-800 hover:text-red-500"><X size={16}/></button>
                  
                  {/* --- FIX LAYOUT MOBILE QUI --- */}
                  <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center pt-4 md:pt-0 pr-8 md:pr-0">
                    <div className="flex items-center gap-3 flex-1">
                      <MoveVertical className="text-slate-800 flex-shrink-0" size={16} />
                      <input value={ex.name} onChange={(e) => updateEx(dIdx, eIdx, 'name', e.target.value)} className="w-full bg-transparent text-white font-black italic uppercase outline-none border-b border-white/5 pb-1 text-sm focus:border-blue-500 transition-colors leading-tight" placeholder="Nome Esercizio" />
                    </div>
                    <button onClick={() => updateEx(dIdx, eIdx, 'type', ex.type === 'emom' ? 'standard' : 'emom')} className={`px-4 py-2 rounded-full text-[8px] font-black border transition-all text-center whitespace-nowrap ${ex.type === 'emom' ? 'bg-purple-600 border-purple-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-600'}`}>
                      {ex.type === 'emom' ? 'MODALITÀ EMOM' : 'MODALITÀ STANDARD'}
                    </button>
                  </div>
                  {/* --------------------------- */}
                  
                  <div className="grid grid-cols-4 gap-2 mt-2">
                   {ex.type === 'emom' ? (
                     <>
                        <div className="bg-[#16191d] p-3 rounded-2xl text-center border border-white/5"><span className="text-[7px] text-slate-600 font-black block mb-1 uppercase">Beep (s)</span><input type="number" value={ex.emomInterval || 60} onChange={(e) => updateEx(dIdx, eIdx, 'emomInterval', parseInt(e.target.value))} className="w-full bg-transparent text-white font-bold text-center outline-none text-xs" /></div>
                        <div className="bg-[#16191d] p-3 rounded-2xl text-center border border-white/5"><span className="text-[7px] text-slate-600 font-black block mb-1 uppercase">Minuti</span><input type="number" value={ex.emomDuration || 5} onChange={(e) => updateEx(dIdx, eIdx, 'emomDuration', parseInt(e.target.value))} className="w-full bg-transparent text-white font-bold text-center outline-none text-xs" /></div>
                        <div className="bg-[#16191d] p-3 rounded-2xl text-center border border-white/5"><span className="text-[7px] text-slate-600 font-black block mb-1 uppercase">Rounds</span><input type="number" value={ex.emomRounds || 1} onChange={(e) => updateEx(dIdx, eIdx, 'emomRounds', parseInt(e.target.value))} className="w-full bg-transparent text-white font-bold text-center outline-none text-xs" /></div>
                        <div className="bg-[#16191d] p-3 rounded-2xl text-center border border-white/5"><span className="text-[7px] text-slate-600 font-black block mb-1 uppercase">Rest (s)</span><input type="number" value={ex.restBetweenRounds || 60} onChange={(e) => updateEx(dIdx, eIdx, 'restBetweenRounds', parseInt(e.target.value))} className="w-full bg-transparent text-white font-bold text-center outline-none text-xs" /></div>
                     </>
                   ) : (
                     <>
                        <div className="bg-[#16191d] p-3 rounded-2xl text-center border border-white/5"><span className="text-[7px] text-slate-600 font-black block mb-1 uppercase">Serie</span><input type="number" value={ex.targetSets} onChange={(e) => updateEx(dIdx, eIdx, 'targetSets', parseInt(e.target.value))} className="w-full bg-transparent text-white font-bold text-center outline-none text-xs" /></div>
                        <div className="bg-[#16191d] p-3 rounded-2xl text-center border border-white/5"><span className="text-[7px] text-slate-600 font-black block mb-1 uppercase">Reps</span><input value={ex.targetReps} onChange={(e) => updateEx(dIdx, eIdx, 'targetReps', e.target.value)} className="w-full bg-transparent text-white font-bold text-center outline-none text-xs" /></div>
                        <div className="bg-[#16191d] p-3 rounded-2xl text-center border border-white/5"><span className="text-[7px] text-slate-600 font-black block mb-1 uppercase">Peso (kg)</span><input type="number" value={ex.weight} onChange={(e) => updateEx(dIdx, eIdx, 'weight', parseInt(e.target.value))} className="w-full bg-transparent text-white font-bold text-center outline-none text-xs" /></div>
                        <div className="bg-[#16191d] p-3 rounded-2xl text-center border border-white/5"><span className="text-[7px] text-slate-600 font-black block mb-1 uppercase">Rest (s)</span><input type="number" value={ex.restTimer} onChange={(e) => updateEx(dIdx, eIdx, 'restTimer', parseInt(e.target.value))} className="w-full bg-transparent text-white font-bold text-center outline-none text-xs" /></div>
                     </>
                   )}
                  </div>
                  {eIdx < day.exercises.length - 1 && (
                    <div className="flex justify-center pt-2">
                      <button onClick={() => updateEx(dIdx, eIdx, 'isSuperSetNext', !ex.isSuperSetNext)} className={`flex items-center gap-2 px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${ex.isSuperSetNext ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/20' : 'bg-slate-900 text-slate-700'}`}>
                        {ex.isSuperSetNext ? <Link size={12}/> : <Unlink size={12}/>} {ex.isSuperSetNext ? 'SUPERSET ATTIVO' : 'COLLEGA AL PROSSIMO'}
                      </button>
                    </div>
                  )}
                </div>
              ))}
              <button onClick={() => { const n = [...edit.days]; n[dIdx].exercises.push({ id: Math.random().toString(36).substr(2, 9), name: '', type: 'standard', targetSets: 3, targetReps: '10', restTimer: 60, weight: 0 }); setEdit({...edit, days: n}); }} className="w-full py-5 border-2 border-dashed border-white/5 rounded-[2rem] text-slate-600 text-[10px] font-black uppercase tracking-[0.4em] hover:text-blue-500 hover:border-blue-500/30 transition-all">+ AGGIUNGI ESERCIZIO</button>
            </div>
          </div>
        ))}
        <button onClick={() => setEdit({...edit, days: [...edit.days, { id: Math.random().toString(36).substr(2, 9), name: 'Nuova Sessione', exercises: [] }]})} className="w-full py-6 bg-[#1c1f26] rounded-[2.5rem] font-black text-xs uppercase tracking-[0.4em] border border-white/5 transition-all shadow-xl">+ AGGIUNGI NUOVA SESSIONE</button>
      </div>
    </div>
  );
}