import React, { useState, useEffect } from 'react';
import { CheckCircle2, Clock, ChevronLeft, Zap, Trophy, Plus, Minus, Flame, Play, Timer, RotateCcw, FastForward } from 'lucide-react';
import { useGymStore } from '../hooks/useGymStore';

export default function WorkoutActive({ day, planId, onFinish, onCancel }) {
  const { updateExerciseWeight, records } = useGymStore();
  const [activeExerciseIdx, setActiveExerciseIdx] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [showPR, setShowPR] = useState(false);

  // EMOM
  const [emomStatus, setEmomStatus] = useState('idle');
  const [currentRound, setCurrentRound] = useState(1);
  const [totalEmomSeconds, setTotalEmomSeconds] = useState(0);

  const currentEx = day.exercises[activeExerciseIdx];
  const nextEx = day.exercises[activeExerciseIdx + 1];
  const isEmom = currentEx?.type === 'emom';

  useEffect(() => {
    let timer;
    if (isTimerRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
        if (isEmom && emomStatus === 'work') setTotalEmomSeconds(s => s - 1);
      }, 1000);
    } else if (isTimerRunning && timeLeft === 0) {
      handleTimerEnd();
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, timeLeft, emomStatus]);

  const handleTimerEnd = () => {
    if (!isEmom) {
      setIsTimerRunning(false);
      setCurrentSet(prev => prev + 1);
      if (window.navigator.vibrate) window.navigator.vibrate(200);
    } else {
      if (emomStatus === 'work') {
        if (totalEmomSeconds > 0) {
          setTimeLeft(currentEx.emomInterval || 60);
          if (window.navigator.vibrate) window.navigator.vibrate([400, 100, 400]);
        } else {
          if (currentRound < (currentEx.emomRounds || 1)) {
            setEmomStatus('rest-round');
            setTimeLeft(currentEx.restBetweenRounds || 60);
          } else {
            setIsTimerRunning(false);
            setEmomStatus('idle');
          }
        }
      } else {
        setEmomStatus('work');
        setCurrentRound(r => r + 1);
        setTotalEmomSeconds((currentEx.emomDuration || 5) * 60);
        setTimeLeft(currentEx.emomInterval || 60);
      }
    }
  };

  const handleAction = () => {
    if (currentSet < (currentEx.targetSets || 0)) {
      if (currentEx.isSuperSetNext) setActiveExerciseIdx(prev => prev + 1);
      else { setTimeLeft(currentEx.restTimer || 60); setIsTimerRunning(true); }
    } else {
      if (activeExerciseIdx < day.exercises.length - 1) {
        setActiveExerciseIdx(prev => prev + 1);
        setCurrentSet(1);
        setIsTimerRunning(false);
      } else setIsFinished(true);
    }
  };

  const changeWeight = (val) => {
    const newW = (currentEx.weight || 0) + val;
    if (newW < 0) return;
    const isPR = updateExerciseWeight(planId, currentEx.id, newW, currentEx.name);
    if (isPR) { setShowPR(true); setTimeout(() => setShowPR(false), 3000); }
  };

  // --- NUOVE FUNZIONI PER IL TIMER DINAMICO ---
  const adjustTime = (seconds) => {
    setTimeLeft(prev => Math.max(0, prev + seconds));
  };
  // -------------------------------------------

  if (isFinished) return (
    <div className="min-h-screen bg-[#0b0d10] flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-1000">
      <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(234,179,8,0.3)] mb-8">
        <Trophy className="text-white" size={60} />
      </div>
      <h2 className="text-5xl font-black text-white italic uppercase mb-2">Dominato!</h2>
      <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.5em] mb-12">Protocollo "{day.name}" completato</p>
      <button onClick={onFinish} className="w-full max-w-xs py-6 bg-white text-black font-black rounded-[2rem] text-xl italic uppercase shadow-2xl hover:scale-105 transition-all">Chiudi & Salva</button>
    </div>
  );

  const themeColor = isEmom ? 'purple' : (currentEx?.isSuperSetNext ? 'orange' : 'blue');

  return (
    <div className={`min-h-screen bg-[#0b0d10] text-white p-6 flex flex-col max-w-2xl mx-auto transition-colors duration-1000 ${isTimerRunning ? `bg-${themeColor}-900/10` : ''}`}>
      {showPR && <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[300] bg-orange-500 px-8 py-3 rounded-full font-black italic text-xs animate-bounce shadow-[0_0_30px_rgba(249,115,22,0.5)] flex items-center gap-2"><Flame size={16} fill="white"/> NUOVO RECORD!</div>}
      
      <header className="flex justify-between items-center mb-8">
        <button onClick={onCancel} className="text-slate-600 font-black text-[10px] uppercase hover:text-white transition-colors">← Esci</button>
        <span className={`font-black italic text-xs uppercase text-${themeColor}-500`}>{day.name}</span>
      </header>

      <div className="bg-[#16191d] p-8 rounded-[3rem] border border-white/5 text-center shadow-2xl relative overflow-hidden">
        <div className={`absolute top-0 right-0 w-32 h-32 bg-${themeColor}-600/5 rounded-full -mr-16 -mt-16`}></div>
        <p className={`text-${themeColor}-500 text-[9px] font-black uppercase tracking-[0.3em] mb-4`}>Esercizio {activeExerciseIdx+1} di {day.exercises.length}</p>
        <h2 className="text-3xl font-black uppercase italic mb-8 leading-none tracking-tighter break-words">{currentEx?.name}</h2>
        
        <div className="grid grid-cols-2 gap-4 bg-black/40 p-6 rounded-[2.5rem] border border-white/5">
          <div className="text-center">
            <p className="text-[8px] text-slate-500 font-black uppercase mb-1">{isEmom ? 'Durata Round' : 'Peso (kg)'}</p>
            <div className="flex items-center justify-center gap-3">
              {!isEmom && <button onClick={() => changeWeight(-2.5)} className="text-slate-600 hover:text-white p-1"><Minus size={20}/></button>}
              <span className="text-3xl font-black tabular-nums">{isEmom ? `${currentEx.emomDuration}m` : currentEx.weight}</span>
              {!isEmom && <button onClick={() => changeWeight(2.5)} className="text-slate-600 hover:text-white p-1"><Plus size={20}/></button>}
            </div>
          </div>
          <div className="text-center border-l border-white/5">
            <p className="text-[8px] text-slate-500 font-black uppercase mb-1">{isEmom ? 'Intervallo (s)' : 'Reps'}</p>
            <span className="text-3xl font-black tabular-nums">{isEmom ? `${currentEx.emomInterval}s` : currentEx.targetReps}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-10 relative">
        <div className={`w-72 h-72 rounded-full border-[12px] flex flex-col items-center justify-center transition-all duration-700 relative ${isTimerRunning ? `border-${themeColor}-600 shadow-[0_0_60px_rgba(37,99,235,0.2)]` : 'border-white/5'}`}>
          {isTimerRunning ? (
            <span className={`text-8xl font-black italic tabular-nums text-${themeColor}-500`}>{Math.floor(timeLeft/60)}:{(timeLeft%60).toString().padStart(2,'0')}</span>
          ) : (
            <span className="text-9xl font-black italic leading-none">{currentSet}<small className="text-4xl text-slate-800 italic">/{currentEx?.targetSets}</small></span>
          )}
          
          {/* --- PULSANTI TIMER DINAMICO --- */}
          {isTimerRunning && (
            <div className="absolute -bottom-12 flex gap-4">
                <button onClick={() => adjustTime(-15)} className="bg-[#16191d] border border-white/10 p-3 rounded-full text-slate-400 hover:text-white hover:bg-red-600/20 hover:border-red-600 transition-all flex items-center gap-1 font-black text-[10px]"><RotateCcw size={14}/> -15s</button>
                <button onClick={() => adjustTime(15)} className="bg-[#16191d] border border-white/10 p-3 rounded-full text-slate-400 hover:text-white hover:bg-blue-600/20 hover:border-blue-600 transition-all flex items-center gap-1 font-black text-[10px]"><FastForward size={14}/> +15s</button>
            </div>
          )}
          {/* ------------------------------- */}
        </div>
      </div>

      <button onClick={isTimerRunning ? () => setTimeLeft(0) : (isEmom && emomStatus === 'idle' ? () => {setTimeLeft(currentEx.emomInterval); setTotalEmomSeconds(currentEx.emomDuration * 60); setEmomStatus('work'); setIsTimerRunning(true);} : handleAction)} className={`w-full py-7 rounded-[2.2rem] font-black text-2xl italic uppercase shadow-2xl transition-all active:scale-95 flex justify-center items-center gap-4 ${isEmom ? 'bg-purple-600' : (currentEx?.isSuperSetNext && !isTimerRunning ? 'bg-orange-600' : 'bg-blue-600')}`}>
        {isTimerRunning ? 'Salta Riposo' : (isEmom && emomStatus === 'idle' ? 'Avvia EMOM' : (currentEx?.isSuperSetNext && currentSet < currentEx.targetSets ? `SuperSet: ${nextEx?.name.substring(0,8)}...` : `Fine Serie ${currentSet}`))}
        {!isTimerRunning && <CheckCircle2 size={28} />}
      </button>
    </div>
  );
}