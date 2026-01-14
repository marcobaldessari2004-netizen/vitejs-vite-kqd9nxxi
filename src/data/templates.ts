import { WorkoutPlan } from '../types';

const genId = () => Math.random().toString(36).substr(2, 9);

export const TEMPLATES: WorkoutPlan[] = [
  {
    id: 'tpl-ppl-classic',
    name: 'PPL CLASSIC',
    description: '6 GIORNI - Push/Pull/Legs ad alta frequenza per la massima ipertrofia.',
    isTemplate: true,
    days: [
      { id: genId(), name: 'Push A', exercises: [
        { id: genId(), name: 'Panca Piana Bilanciere', type: 'standard', targetSets: 4, targetReps: '6', restTimer: 120, weight: 60 },
        { id: genId(), name: 'Military Press', type: 'standard', targetSets: 3, targetReps: '8', restTimer: 90, weight: 30 },
        { id: genId(), name: 'Dip zavorrate', type: 'standard', targetSets: 3, targetReps: '10', restTimer: 90, weight: 10 },
        { id: genId(), name: 'Croci cavi', type: 'standard', targetSets: 3, targetReps: '15', restTimer: 60, weight: 15 },
        { id: genId(), name: 'French Press', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 60, weight: 20 }
      ]},
      { id: genId(), name: 'Pull A', exercises: [
        { id: genId(), name: 'Stacco da terra', type: 'standard', targetSets: 3, targetReps: '5', restTimer: 180, weight: 100 },
        { id: genId(), name: 'Trazioni zavorrate', type: 'standard', targetSets: 4, targetReps: '8', restTimer: 120, weight: 10 },
        { id: genId(), name: 'Rematore bilanciere', type: 'standard', targetSets: 3, targetReps: '10', restTimer: 90, weight: 50 },
        { id: genId(), name: 'Facepull', type: 'standard', targetSets: 3, targetReps: '15', restTimer: 60, weight: 15 },
        { id: genId(), name: 'Hammer Curl', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 60, weight: 12 }
      ]},
      { id: genId(), name: 'Legs A', exercises: [
        { id: genId(), name: 'Squat', type: 'standard', targetSets: 4, targetReps: '6', restTimer: 150, weight: 80 },
        { id: genId(), name: 'Leg Press 45°', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 90, weight: 150 },
        { id: genId(), name: 'Leg Extension', type: 'standard', targetSets: 3, targetReps: '15', restTimer: 60, weight: 40 },
        { id: genId(), name: 'Affondi camminati', type: 'standard', targetSets: 3, targetReps: '10+10', restTimer: 90, weight: 16 },
        { id: genId(), name: 'Calf Raise seduto', type: 'standard', targetSets: 4, targetReps: '20', restTimer: 60, weight: 30 }
      ]},
      { id: genId(), name: 'Push B', exercises: [
        { id: genId(), name: 'Panca Inclinata', type: 'standard', targetSets: 4, targetReps: '8', restTimer: 120, weight: 50 },
        { id: genId(), name: 'Overhead Press manubri', type: 'standard', targetSets: 3, targetReps: '10', restTimer: 90, weight: 18 },
        { id: genId(), name: 'Chest Press', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 90, weight: 45 },
        { id: genId(), name: 'Alzate Laterali', type: 'standard', targetSets: 4, targetReps: '12', restTimer: 60, weight: 10 },
        { id: genId(), name: 'Pushdown corda', type: 'standard', targetSets: 3, targetReps: '15', restTimer: 60, weight: 15 }
      ]},
      { id: genId(), name: 'Pull B', exercises: [
        { id: genId(), name: 'Lat Machine', type: 'standard', targetSets: 4, targetReps: '10', restTimer: 90, weight: 50 },
        { id: genId(), name: 'Pulley basso', type: 'standard', targetSets: 3, targetReps: '10', restTimer: 90, weight: 45 },
        { id: genId(), name: 'Rematore manubrio', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 90, weight: 24 },
        { id: genId(), name: 'Scrollate manubri', type: 'standard', targetSets: 3, targetReps: '15', restTimer: 60, weight: 28 },
        { id: genId(), name: 'Curl bilanciere EZ', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 60, weight: 25 }
      ]},
      { id: genId(), name: 'Legs B', exercises: [
        { id: genId(), name: 'Stacco Rumeno', type: 'standard', targetSets: 4, targetReps: '8', restTimer: 150, weight: 70 },
        { id: genId(), name: 'Leg Curl', type: 'standard', targetSets: 4, targetReps: '12', restTimer: 90, weight: 35 },
        { id: genId(), name: 'Bulgarian Split Squat', type: 'standard', targetSets: 3, targetReps: '10', restTimer: 90, weight: 14 },
        { id: genId(), name: 'Hip Thrust', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 90, weight: 60 },
        { id: genId(), name: 'Calf Raise in piedi', type: 'standard', targetSets: 4, targetReps: '15', restTimer: 60, weight: 50 }
      ]}
    ]
  },
  {
    id: 'tpl-ul-adv',
    name: 'UPPER/LOWER ADVANCED',
    description: '4 GIORNI - Alternanza forza (Heavy) e ipertrofia (Light).',
    isTemplate: true,
    days: [
      { id: genId(), name: 'Upper Heavy', exercises: [
        { id: genId(), name: 'Panca 5x5', type: 'standard', targetSets: 5, targetReps: '5', restTimer: 150, weight: 75 },
        { id: genId(), name: 'Rematore 5x5', type: 'standard', targetSets: 5, targetReps: '5', restTimer: 150, weight: 65 },
        { id: genId(), name: 'OHP', type: 'standard', targetSets: 4, targetReps: '6', restTimer: 120, weight: 40 },
        { id: genId(), name: 'Trazioni', type: 'standard', targetSets: 4, targetReps: '6', restTimer: 120, weight: 10 },
        { id: genId(), name: 'Dip', type: 'standard', targetSets: 3, targetReps: '8', restTimer: 90, weight: 10 }
      ]},
      { id: genId(), name: 'Lower Heavy', exercises: [
        { id: genId(), name: 'Squat 5x5', type: 'standard', targetSets: 5, targetReps: '5', restTimer: 180, weight: 95 },
        { id: genId(), name: 'Stacco', type: 'standard', targetSets: 3, targetReps: '5', restTimer: 180, weight: 110 },
        { id: genId(), name: 'Pressa', type: 'standard', targetSets: 3, targetReps: '8', restTimer: 120, weight: 160 },
        { id: genId(), name: 'Leg Curl', type: 'standard', targetSets: 3, targetReps: '8', restTimer: 90, weight: 45 },
        { id: genId(), name: 'Calf', type: 'standard', targetSets: 4, targetReps: '10', restTimer: 60, weight: 60 }
      ]},
      { id: genId(), name: 'Upper Light', exercises: [
        { id: genId(), name: 'Panca Inc.', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 75, weight: 50 },
        { id: genId(), name: 'Lat Machine', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 75, weight: 45 },
        { id: genId(), name: 'Alzate Lat.', type: 'standard', targetSets: 4, targetReps: '15', restTimer: 60, weight: 8 },
        { id: genId(), name: 'Pulley', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 75, weight: 40 },
        { id: genId(), name: 'Pushdown', type: 'standard', targetSets: 3, targetReps: '15', restTimer: 60, weight: 15 }
      ]},
      { id: genId(), name: 'Lower Light', exercises: [
        { id: genId(), name: 'Front Squat', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 90, weight: 45 },
        { id: genId(), name: 'Leg Ext.', type: 'standard', targetSets: 4, targetReps: '15', restTimer: 60, weight: 30 },
        { id: genId(), name: 'Leg Curl', type: 'standard', targetSets: 4, targetReps: '15', restTimer: 60, weight: 30 },
        { id: genId(), name: 'Affondi', type: 'standard', targetSets: 3, targetReps: '15', restTimer: 75, weight: 14 },
        { id: genId(), name: 'Calf', type: 'standard', targetSets: 4, targetReps: '20', restTimer: 60, weight: 25 }
      ]}
    ]
  },
  {
    id: 'tpl-bro-pro',
    name: 'BRO SPLIT PRO',
    description: '5 GIORNI - Il classico approccio bodybuilding monofrequenza.',
    isTemplate: true,
    days: [
      { id: genId(), name: 'Petto', exercises: [
        { id: genId(), name: 'Panca Piana', type: 'standard', targetSets: 4, targetReps: '6', restTimer: 120, weight: 70 },
        { id: genId(), name: 'Panca Inc.', type: 'standard', targetSets: 3, targetReps: '10', restTimer: 90, weight: 50 },
        { id: genId(), name: 'Dip', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 90, weight: 0 },
        { id: genId(), name: 'Chest Press', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 60, weight: 45 },
        { id: genId(), name: 'Croci', type: 'standard', targetSets: 3, targetReps: '15', restTimer: 60, weight: 14 }
      ]},
      { id: genId(), name: 'Schiena', exercises: [
        { id: genId(), name: 'Trazioni', type: 'standard', targetSets: 4, targetReps: 'Max', restTimer: 120, weight: 0 },
        { id: genId(), name: 'Rematore', type: 'standard', targetSets: 3, targetReps: '8', restTimer: 90, weight: 60 },
        { id: genId(), name: 'Lat Machine', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 90, weight: 50 },
        { id: genId(), name: 'Pulley', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 90, weight: 45 },
        { id: genId(), name: 'Pull-down', type: 'standard', targetSets: 3, targetReps: '15', restTimer: 60, weight: 15 }
      ]},
      { id: genId(), name: 'Spalle', exercises: [
        { id: genId(), name: 'Military', type: 'standard', targetSets: 4, targetReps: '8', restTimer: 120, weight: 40 },
        { id: genId(), name: 'Alzate Lat.', type: 'standard', targetSets: 4, targetReps: '12', restTimer: 60, weight: 10 },
        { id: genId(), name: 'Alzate 90°', type: 'standard', targetSets: 3, targetReps: '15', restTimer: 60, weight: 8 },
        { id: genId(), name: 'Tirate mento', type: 'standard', targetSets: 3, targetReps: '10', restTimer: 90, weight: 30 },
        { id: genId(), name: 'Scrollate', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 60, weight: 32 }
      ]},
      { id: genId(), name: 'Gambe', exercises: [
        { id: genId(), name: 'Squat', type: 'standard', targetSets: 4, targetReps: '8', restTimer: 150, weight: 85 },
        { id: genId(), name: 'Pressa', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 90, weight: 160 },
        { id: genId(), name: 'Leg Curl', type: 'standard', targetSets: 4, targetReps: '12', restTimer: 90, weight: 40 },
        { id: genId(), name: 'Leg Ext.', type: 'standard', targetSets: 4, targetReps: '12', restTimer: 60, weight: 40 },
        { id: genId(), name: 'Calf', type: 'standard', targetSets: 5, targetReps: '20', restTimer: 60, weight: 50 }
      ]},
      { id: genId(), name: 'Braccia', exercises: [
        { id: genId(), name: 'Curl Bil.', type: 'standard', targetSets: 3, targetReps: '10', restTimer: 60, weight: 35 },
        { id: genId(), name: 'French Press', type: 'standard', targetSets: 3, targetReps: '10', restTimer: 60, weight: 30 },
        { id: genId(), name: 'Hammer', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 60, weight: 14 },
        { id: genId(), name: 'Pushdown', type: 'standard', targetSets: 3, targetReps: '12', restTimer: 60, weight: 20 },
        { id: genId(), name: 'Curl Conc.', type: 'standard', targetSets: 3, targetReps: '15', restTimer: 60, weight: 10 }
      ]}
    ]
  }
];