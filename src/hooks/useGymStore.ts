import { useState, useEffect } from 'react';
import { WorkoutPlan } from '../types';
import { TEMPLATES } from '../data/templates';

export const useGymStore = () => {
  const [myPlans, setMyPlans] = useState<WorkoutPlan[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [records, setRecords] = useState<Record<string, number>>({});

  useEffect(() => {
    const savedPlans = localStorage.getItem('gym_plans');
    const savedHistory = localStorage.getItem('gym_history');
    const savedRecords = localStorage.getItem('gym_records');
    if (savedPlans) setMyPlans(JSON.parse(savedPlans));
    if (savedHistory) setHistory(JSON.parse(savedHistory));
    if (savedRecords) setRecords(JSON.parse(savedRecords));
  }, []);

  useEffect(() => {
    localStorage.setItem('gym_plans', JSON.stringify(myPlans));
    localStorage.setItem('gym_history', JSON.stringify(history));
    localStorage.setItem('gym_records', JSON.stringify(records));
  }, [myPlans, history, records]);

  const updateExerciseWeight = (planId: string, exId: string, newWeight: number, exName: string) => {
    let isNewRecord = false;
    setMyPlans(prev => prev.map(p => {
      if (p.id !== planId) return p;
      return {
        ...p,
        days: p.days.map(d => ({
          ...d,
          exercises: d.exercises.map(ex => ex.id === exId ? { ...ex, weight: newWeight } : ex)
        }))
      };
    }));
    if (!records[exName] || newWeight > records[exName]) {
      setRecords(prev => ({ ...prev, [exName]: newWeight }));
      isNewRecord = true;
    }
    return isNewRecord;
  };

  const createCustomPlan = () => {
    const newPlan = { id: Math.random().toString(36).substr(2, 9), name: 'NUOVO PIANO', days: [], isTemplate: false };
    setMyPlans([newPlan, ...myPlans]);
    return newPlan;
  };

  const cloneTemplate = (tplId: string) => {
    const tpl = TEMPLATES.find(t => t.id === tplId);
    if (!tpl) return;
    setMyPlans([{ ...JSON.parse(JSON.stringify(tpl)), id: Math.random().toString(36).substr(2, 9), isTemplate: false }, ...myPlans]);
  };

  const addHistory = (id: string) => {
    const today = new Date().toISOString().split('T')[0];
    const rec = `${today}_${id}`;
    if (!history.includes(rec)) setHistory([...history, rec]);
  };

  return { 
    templates: TEMPLATES, myPlans, records, 
    cloneTemplate, createCustomPlan, updateExerciseWeight, addHistory,
    deletePlan: (id: string) => setMyPlans(myPlans.filter(p => p.id !== id)),
    updatePlan: (p: WorkoutPlan) => setMyPlans(myPlans.map(old => old.id === p.id ? p : old)),
    isDayCompletedToday: (id: string) => history.includes(`${new Date().toISOString().split('T')[0]}_${id}`)
  };
};