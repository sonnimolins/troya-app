// ============================================================
// MODO TROYA — DATOS DEL PLAN
// Edita aquí ejercicios, pesos, notas y metadata de cada fase.
// El resto de la app se actualiza automáticamente.
// ============================================================

const SCHEDULE = {
  0: { name:'DOMINGO',   type:'descanso', badge:'Descanso', desc:'Recuperación total. Es parte del plan.' },
  1: { name:'LUNES',     type:'natacion', badge:'Alberca',  desc:'Cardio alberca · protocolo por fase' },
  2: { name:'MARTES',    type:'fuerza',   badge:'Fuerza',   desc:'Pecho + Tríceps + Core' },
  3: { name:'MIÉRCOLES', type:'fuerza',   badge:'Fuerza',   desc:'Espalda + Bíceps' },
  4: { name:'JUEVES',    type:'activo',   badge:'Activo',   desc:'Movilidad o caminata 30 min' },
  5: { name:'VIERNES',   type:'fuerza',   badge:'Fuerza',   desc:'Hombros + Core + HIIT' },
  6: { name:'SÁBADO',    type:'fuerza',   badge:'Fuerza',   desc:'Piernas + Glúteos' },
};

// WORKOUT_DATA[fase][dia] = { label, title, note, exercises[] }
// dia: 2=Mar · 3=Mié · 5=Vie · 6=Sáb · 'intro'=panel especial F3/F4
// Cada ejercicio: { name, sets, rest, weight, tip, tempo, label?, color? }
//   label/color: para superseries (A1/A2 → gold, B1/B2 → blue, C1/C2 → ember)

const WORKOUT_DATA = {

  // ── FASE 1 · Semanas 1–4 · Acondicionamiento ──────────────
  1: {
    phaseLabel: 'Fase 1 · Sem 1–4',
    phaseMeta: [
      ['Objetivo',   'Acondicionamiento'],
      ['Intensidad', '60–65% de tu máximo'],
      ['Descanso',   '90 seg entre series'],
      ['Cardio',     '1×Alberca · 20 min'],
    ],
    2: {
      label: 'Mar · Pecho',
      title: 'MARTES · PECHO + TRÍCEPS',
      note:  '⏱️ <strong>Tiempo total:</strong> ~40 min. 5 min calentamiento + 5 min estiramiento al final.',
      exercises: [
        { name:'Press banca con mancuernas',    sets:'3×12',    rest:90, weight:'10–14 kg c/u',  tip:'Control absoluto, no uses el pecho como trampolín.',        tempo:'3-1-2' },
        { name:'Press inclinado mancuernas',    sets:'3×12',    rest:90, weight:'8–12 kg c/u',   tip:'Ángulo bajo. Activa el pecho superior.',                    tempo:'3-1-2' },
        { name:'Aperturas mancuernas plano',    sets:'3×15',    rest:75, weight:'6–8 kg c/u',    tip:'Arco amplio. Siente el estiramiento.',                      tempo:'3-0-2' },
        { name:'Fondos de banco (tríceps)',      sets:'3×15',    rest:75, weight:'Peso corporal', tip:'Dedos hacia adelante, muñecas neutras.',                    tempo:'3-1-2' },
        { name:'Extensión tríceps polea alta',  sets:'3×15',    rest:60, weight:'Ligero',         tip:'Codos pegados al cuerpo.',                                  tempo:'2-1-2' },
        { name:'Plancha abdominal',             sets:'3×20–40s', rest:60, weight:'Peso corporal', tip:'Progresa de 20 a 40 seg cada semana.',                     tempo:'—'     },
      ],
    },
    3: {
      label: 'Mié · Espalda',
      title: 'MIÉRCOLES · ESPALDA + BÍCEPS',
      note:  '🎯 <strong>Meta fase 1:</strong> Para semana 4 debes poder hacer 8 dominadas asistidas con menos asistencia que semana 1.',
      exercises: [
        { name:'Jalón al pecho agarre ancho',   sets:'4×12',    rest:90, weight:'Moderado',       tip:'Pecho afuera, jala hacia la clavícula.',                   tempo:'2-1-3' },
        { name:'Remo con mancuerna unilateral', sets:'4×10 c/u',rest:90, weight:'14–18 kg',       tip:'Codo al cuerpo. Aprieta la espalda arriba.',               tempo:'2-1-3' },
        { name:'Remo en polea baja sentado',    sets:'3×12',    rest:75, weight:'Moderado',       tip:'Espalda recta todo el movimiento.',                        tempo:'2-1-3' },
        { name:'Dominadas asistidas',           sets:'3×8',     rest:90, weight:'Asistido',       tip:'Reduce la asistencia cada semana.',                        tempo:'3-1-2' },
        { name:'Curl bíceps con barra',         sets:'3×12',    rest:75, weight:'8–12 kg c/u',   tip:'No balancees el cuerpo.',                                  tempo:'2-1-3' },
        { name:'Curl martillo mancuernas',      sets:'2×15',    rest:60, weight:'8–10 kg c/u',   tip:'Agarre neutro.',                                           tempo:'2-1-3' },
      ],
    },
    5: {
      label: 'Vie · Hombros',
      title: 'VIERNES · HOMBROS + CORE',
      note:  '💡 <strong>Truco elevaciones:</strong> Si te duele el trapecio y no el hombro lateral, baja el peso. La técnica vale más que el ego.',
      exercises: [
        { name:'Press militar mancuernas sentado', sets:'3×12', rest:90, weight:'10–14 kg c/u',  tip:'No arquees la espalda baja.',                              tempo:'3-1-2' },
        { name:'Elevaciones laterales',          sets:'4×15',    rest:75, weight:'4–6 kg c/u',   tip:'PESO LIGERO. Técnica perfecta.',                           tempo:'2-1-3' },
        { name:'Elevaciones frontales alternas', sets:'3×12',    rest:75, weight:'6–8 kg c/u',   tip:'Altura del ojo, no más arriba.',                           tempo:'2-1-2' },
        { name:'Pájaros deltoides posterior',    sets:'3×15',    rest:60, weight:'4–6 kg c/u',   tip:'Inclínate 45°, aprieta la espalda alta.',                  tempo:'2-1-3' },
        { name:'Crunches / Rueda abdominal',     sets:'4×15',    rest:60, weight:'Peso corporal', tip:'Sem 3–4: introduce la rueda desde rodillas.',             tempo:'2-1-2' },
        { name:'Cardio ligero (caminata/trote)', sets:'10 min',  rest:0,  weight:'Ritmo cómodo',  tip:'Los pulmones aguantarán más cada semana.',                tempo:'—'     },
      ],
    },
    6: {
      label: 'Sáb · Piernas',
      title: 'SÁBADO · PIERNAS + GLÚTEOS',
      note:  '🦵 <strong>No ignores piernas.</strong> Son el 70% de tu masa muscular. La sentadilla pesada libera más testosterona que cualquier otro ejercicio.',
      exercises: [
        { name:'Sentadilla goblet (mancuerna)',  sets:'4×12',    rest:90, weight:'14–20 kg',       tip:'Profundidad completa.',                                   tempo:'3-1-2' },
        { name:'Prensa de piernas',              sets:'3×15',    rest:90, weight:'Moderado',        tip:'No bloquees las rodillas arriba.',                       tempo:'3-1-2' },
        { name:'Peso muerto rumano mancuernas',  sets:'4×12',    rest:90, weight:'14–18 kg c/u',   tip:'Espalda recta TODO el tiempo.',                          tempo:'3-1-2' },
        { name:'Zancadas estáticas split squat', sets:'3×10 c/u',rest:75, weight:'Peso corporal',  tip:'Aprende el equilibrio primero.',                         tempo:'3-1-2' },
        { name:'Elevaciones de pantorrilla',     sets:'4×20',    rest:45, weight:'Peso corporal',  tip:'Lento y completo.',                                      tempo:'2-2-2' },
      ],
    },
  },

  // ── FASE 2 · Semanas 5–8 · Hipertrofia base ───────────────
  2: {
    phaseLabel: 'Fase 2 · Sem 5–8',
    phaseMeta: [
      ['Objetivo',   'Hipertrofia base'],
      ['Intensidad', '70–75% de tu máximo'],
      ['Descanso',   '75 seg entre series'],
      ['Cardio',     'Alberca 30 min + HIIT viernes'],
    ],
    2: {
      label: 'Mar · Pecho',
      title: 'MARTES · PECHO + TRÍCEPS',
      note:  '📈 <strong>Progresión:</strong> Sube 2.5 kg cada semana si completaste todas las reps con buena forma.',
      exercises: [
        { name:'Press banca con barra',              sets:'4×10',    rest:75,  weight:'Barra+10–20kg',    tip:'5 puntos de contacto: cabeza, hombros, glúteos, pies, espalda baja.',  tempo:'3-1-2' },
        { name:'Press inclinado con barra (30°)',    sets:'3×10',    rest:75,  weight:'Barra+8–15kg',     tip:'Baja a la clavícula alta.',                                            tempo:'3-1-2' },
        { name:'Aperturas en polea (cable crossover)',sets:'3×12',   rest:60,  weight:'Ligero',           tip:'Si no hay poleas, mancuernas en banco.',                               tempo:'3-1-2' },
        { name:'Fondos en paralelas',                sets:'3×10–12', rest:75,  weight:'Peso corporal',    tip:'Inclínate hacia adelante para activar el pecho.',                      tempo:'3-1-2' },
        { name:'Press cerrado barra (tríceps)',      sets:'3×12',    rest:60,  weight:'Barra+5–10kg',     tip:'Agarre al ancho de hombros. Codos al cuerpo.',                        tempo:'3-1-2' },
        { name:'Rueda abdominal desde rodillas',     sets:'4×12',    rest:60,  weight:'Peso corporal',    tip:'Llega hasta que el cuerpo quede casi horizontal.',                    tempo:'3-0-2' },
      ],
    },
    3: {
      label: 'Mié · Espalda',
      title: 'MIÉRCOLES · ESPALDA + BÍCEPS',
      note:  '💪 <strong>El peso muerto es el ejercicio más importante del plan.</strong> Tómate 2 semanas aprendiendo la técnica antes de subir peso.',
      exercises: [
        { name:'Peso muerto convencional (barra)',   sets:'4×8',     rest:120, weight:'Barra+20–40kg',   tip:'El rey. Barra sobre el empeine, espalda recta.',                       tempo:'2-1-2' },
        { name:'Jalón agarre supino',                sets:'4×10',    rest:75,  weight:'Moderado-alto',   tip:'Este agarre trabaja más el bíceps y dorsal bajo.',                     tempo:'2-1-3' },
        { name:'Remo con barra (pendlay)',            sets:'4×10',    rest:75,  weight:'Barra+15–25kg',   tip:'Cuerpo a 45°, barra al ombligo.',                                     tempo:'2-1-3' },
        { name:'Dominadas asistidas (menos ayuda)',  sets:'4×8',     rest:90,  weight:'Menos asistencia',tip:'Goal final F2: 3 dominadas sin ayuda.',                                tempo:'3-1-2' },
        { name:'Curl predicador (o concentrado)',    sets:'3×12',    rest:60,  weight:'8–12 kg c/u',    tip:'Aísla completamente el bíceps.',                                       tempo:'2-1-3' },
      ],
    },
    5: {
      label: 'Vie · Hombros',
      title: 'VIERNES · HOMBROS + HIIT',
      note:  '🔥 <strong>El HIIT de viernes es nuevo en fase 2.</strong> Si no puedes respirar bien, reduce el sprint a 20 seg.',
      exercises: [
        { name:'Press militar con barra (de pie)', sets:'4×10',    rest:90,  weight:'Barra+10–20kg',   tip:'Core apretado. No arquees la espalda baja.',                           tempo:'3-1-2' },
        { name:'Elevaciones laterales (+2kg F1)',  sets:'4×12',    rest:60,  weight:'6–8 kg c/u',     tip:'+2 kg vs fase 1.',                                                      tempo:'2-1-3' },
        { name:'Face pulls polea alta con cuerda', sets:'3×15',    rest:60,  weight:'Ligero',          tip:'Codos altos. Previene lesiones de hombro.',                            tempo:'2-1-3' },
        { name:'Arnold press mancuernas',          sets:'3×12',    rest:75,  weight:'10–14 kg c/u',   tip:'Rotación que trabaja todas las cabezas del deltoides.',                tempo:'3-1-2' },
        { name:'HIIT Caminadora 20 min',           sets:'20 min',  rest:0,   weight:'Sprint 12–14 km/h',tip:'Sem 5–6: 30s sprint/90s caminar ×8. Sem 7–8: 30s/60s ×10.',        tempo:'—'     },
        { name:'Rueda abdominal de pie (parcial)', sets:'3×10',    rest:75,  weight:'Peso corporal',   tip:'Baja 60% del recorrido al principio.',                                tempo:'3-0-2' },
      ],
    },
    6: {
      label: 'Sáb · Piernas',
      title: 'SÁBADO · PIERNAS + GLÚTEOS',
      note:  null,
      exercises: [
        { name:'Sentadilla con barra (high bar)',   sets:'4×10',    rest:120, weight:'Barra+10–20kg',   tip:'La técnica es sagrada. Empieza ligero.',                               tempo:'3-1-2' },
        { name:'Prensa de piernas (+10% vs F1)',   sets:'3×12',    rest:90,  weight:'+10% vs F1',      tip:'+10% si completaste todas las reps.',                                  tempo:'3-1-2' },
        { name:'Peso muerto rumano con barra',     sets:'4×10',    rest:90,  weight:'Barra+20–35kg',   tip:'Más carga. Estiramiento femoral completo.',                            tempo:'3-1-2' },
        { name:'Zancadas caminando con mancuernas',sets:'3×12 c/u',rest:75,  weight:'8–12 kg c/u',    tip:'Por el gym entero.',                                                   tempo:'2-1-2' },
        { name:'Curl femoral en máquina',          sets:'3×12',    rest:75,  weight:'Moderado',        tip:'Equilibra cuádriceps vs femoral.',                                     tempo:'2-1-3' },
      ],
    },
  },

  // ── FASE 3 · Semanas 9–12 · Fuerza + Definición ──────────
  3: {
    phaseLabel: 'Fase 3 · Sem 9–12',
    phaseMeta: [
      ['Objetivo',   'Fuerza + Definición'],
      ['Intensidad', '75–82% · Superseries'],
      ['Descanso',   '60 seg (superseries)'],
      ['Cardio',     'Alberca HIIT 35 min + Viernes HIIT'],
    ],
    intro: {
      label: 'Intro F3',
      isIntro: true,
      title: 'SUPERSERIES: EL CAMBIO',
      paragraphs: [
        'En fase 3 introduces las <strong>superseries</strong>: dos ejercicios sin descanso entre ellos. Más intensidad, más quema de grasa, menos tiempo.',
        'Meta de la fase: <strong>5 dominadas sin asistencia</strong>.',
      ],
      note: '⚡ <strong>Superserie:</strong> Ejercicio A → SIN DESCANSO → Ejercicio B → Descansa 75 seg → repite.',
    },
    2: {
      label: 'Mar · Push',
      title: 'MARTES · PUSH (SUPERSERIES)',
      note: null,
      exercises: [
        { name:'Press banca barra — pesado',       sets:'4×8',     rest:0,   weight:'+10% vs F2',      tip:'SUPERSERIE con A2. Sin descanso hacia A2.',   tempo:'3-1-2', label:'A1', color:'gold'  },
        { name:'Aperturas en banco plano',         sets:'4×12',    rest:75,  weight:'Moderado',         tip:'Inmediatamente después del press.',            tempo:'3-0-2', label:'A2', color:'gold'  },
        { name:'Press inclinado barra',            sets:'3×8',     rest:0,   weight:'Moderado-alto',    tip:'SUPERSERIE con B2.',                          tempo:'3-1-2', label:'B1', color:'blue'  },
        { name:'Fondos en paralelas',              sets:'3×10–12', rest:75,  weight:'+Lastre opcional', tip:'Si ya haces 15 fondos fácil, añade un disco.', tempo:'3-1-2', label:'B2', color:'blue'  },
        { name:'Press cerrado barra (tríceps)',    sets:'3×10',    rest:0,   weight:'Moderado',         tip:'SUPERSERIE con C2.',                          tempo:'3-1-2', label:'C1', color:'ember' },
        { name:'Extensión tríceps sobre cabeza',   sets:'3×12',    rest:60,  weight:'10–14 kg',         tip:'Codos al frente, no abran.',                  tempo:'2-1-3', label:'C2', color:'ember' },
      ],
    },
    3: {
      label: 'Mié · Pull',
      title: 'MIÉRCOLES · PULL (SUPERSERIES)',
      note: null,
      exercises: [
        { name:'Peso muerto — fuerza pura',        sets:'4×6',     rest:120, weight:'+15% vs F2',      tip:'No en superserie. Máxima concentración.',     tempo:'2-1-2', label:'A',  color:null    },
        { name:'Dominadas sin asistencia',         sets:'4×máx',   rest:0,   weight:'Peso corporal',    tip:'Goal: 5 dominadas. Negativas si no puedes.',  tempo:'3-1-2', label:'B1', color:'gold'  },
        { name:'Remo con barra pesado',            sets:'4×8',     rest:90,  weight:'+10% vs F2',      tip:'SUPERSERIE con B1.',                          tempo:'2-1-3', label:'B2', color:'gold'  },
        { name:'Jalón agarre estrecho neutro',     sets:'3×10',    rest:0,   weight:'Moderado-alto',    tip:'SUPERSERIE con C2.',                          tempo:'2-1-3', label:'C1', color:'blue'  },
        { name:'Curl bíceps 21s',                  sets:'3×21',    rest:60,  weight:'Ligero-moderado',  tip:'7 reps mitad inferior + 7 mitad superior + 7 completas.',  tempo:'—',   label:'C2', color:'blue'  },
      ],
    },
    5: {
      label: 'Vie · Hombros',
      title: 'VIERNES · HOMBROS + HIIT',
      note: null,
      exercises: [
        { name:'Press militar barra de pie',       sets:'4×8',     rest:90,  weight:'+10% vs F2',      tip:'Core apretado.',                              tempo:'3-1-2' },
        { name:'Elevaciones laterales drop set',   sets:'3×12+8+6',rest:75,  weight:'Baja peso en drops',tip:'Sin descanso entre drops. Máxima congestión.',tempo:'2-1-3' },
        { name:'Face pulls polea alta',            sets:'4×15',    rest:60,  weight:'Ligero',           tip:'Codos altos siempre.',                        tempo:'2-1-3' },
        { name:'HIIT Caminadora 25 min',           sets:'25 min',  rest:0,   weight:'Sprint 14–16 km/h',tip:'30s sprint / 45s caminar ×12.',               tempo:'—'     },
        { name:'Rueda abdominal de pie completa',  sets:'4×10',    rest:75,  weight:'Peso corporal',    tip:'Recorrido completo.',                         tempo:'3-0-2' },
      ],
    },
    6: {
      label: 'Sáb · Piernas',
      title: 'SÁBADO · PIERNAS + GLÚTEOS',
      note: null,
      exercises: [
        { name:'Sentadilla pesada 5×5',            sets:'5×5',     rest:150, weight:'+20% vs F2',      tip:'Semanas de fuerza real. 5 reps pesadas.',     tempo:'3-1-2' },
        { name:'Peso muerto rumano barra pesado',  sets:'4×8',     rest:90,  weight:'+15% vs F2',      tip:'Femoral completo.',                           tempo:'3-1-2' },
        { name:'Sentadilla búlgara',               sets:'3×10 c/u',rest:90,  weight:'10–16 kg c/u',    tip:'Pie trasero en banco. Construye glúteo y equilibrio.', tempo:'3-1-2' },
        { name:'Extensión cuádriceps máquina',     sets:'3×15',    rest:0,   weight:'Moderado',         tip:'SUPERSERIE con curl femoral.',                tempo:'2-1-2', label:'A1', color:'gold'  },
        { name:'Curl femoral en máquina',          sets:'3×15',    rest:60,  weight:'Moderado',         tip:'Quad vs femoral back-to-back.',               tempo:'2-1-3', label:'A2', color:'gold'  },
      ],
    },
  },

  // ── FASE 4 · Semanas 13–16 · Modo Troya Final ─────────────
  4: {
    phaseLabel: 'Fase 4 · Sem 13–16',
    phaseMeta: [
      ['Objetivo',   'Modo Troya Final'],
      ['Intensidad', '80–90% · Tri-sets'],
      ['Descanso',   '45–60 seg'],
      ['Cardio',     'Alberca HIIT + 2× cardio adicional'],
    ],
    intro: {
      label: 'Overview',
      isIntro: true,
      title: 'SEMANA 13–16: TODO O NADA',
      paragraphs: [
        'Introduces <strong>tri-sets</strong> (tres ejercicios sin descanso). Cardio sube a 3× semana. Carbos bajan 15%.',
        '<strong>Marcadores semana 16:</strong> 8–10 dominadas · Sentadilla barra+40kg · Peso muerto barra+60kg · 500m alberca sin parar.',
      ],
      note: '⚠️ <strong>Importante:</strong> Si sientes dolor articular (no agujetas), reduce el peso al 80% y sube reps. No te lesiones en la recta final.',
    },
    2: {
      label: 'Mar · Push',
      title: 'MARTES · PUSH (TRI-SETS)',
      note: null,
      exercises: [
        { name:'Press banca barra',                sets:'4×8',     rest:0,   weight:'Máximo tolerable', tip:'TRI-SET. Sin descanso hacia A2.',             tempo:'3-1-2', label:'A1', color:'gold'  },
        { name:'Press inclinado barra',            sets:'4×10',    rest:0,   weight:'Máximo tolerable', tip:'TRI-SET. Sin descanso hacia A3.',             tempo:'3-1-2', label:'A2', color:'gold'  },
        { name:'Aperturas cable',                  sets:'4×12',    rest:90,  weight:'Moderado',          tip:'90 seg de descanso tras el tri-set.',         tempo:'3-0-2', label:'A3', color:'gold'  },
        { name:'Fondos lastrados',                 sets:'4×8–10',  rest:75,  weight:'+Lastre',           tip:'Si haces 15 fondos fácil, añade disco.',      tempo:'3-1-2' },
        { name:'Press cerrado barra',              sets:'3×10',    rest:0,   weight:'Moderado',          tip:'SUPERSERIE con C2.',                          tempo:'3-1-2', label:'C1', color:'ember' },
        { name:'Extensión sobre cabeza',           sets:'3×12',    rest:60,  weight:'14–18 kg',          tip:'Último empuje de tríceps.',                   tempo:'2-1-3', label:'C2', color:'ember' },
      ],
    },
    3: {
      label: 'Mié · Pull',
      title: 'MIÉRCOLES · PULL (TRI-SETS)',
      note: null,
      exercises: [
        { name:'Peso muerto — máximo',             sets:'4×5',     rest:150, weight:'Máximo tolerable', tip:'Solo, sin tri-set. Máxima concentración.',    tempo:'2-1-2' },
        { name:'Dominadas sin asistencia',         sets:'4×máx',   rest:0,   weight:'Peso corporal',    tip:'SUPERSERIE con B2. Goal: 8–10 dominadas.',   tempo:'3-1-2', label:'B1', color:'gold'  },
        { name:'Remo barra pesado',                sets:'4×8',     rest:90,  weight:'Máximo tolerable', tip:'Explosivo hacia arriba, controlado hacia abajo.',tempo:'2-1-3', label:'B2', color:'gold'  },
        { name:'Jalón agarre estrecho',            sets:'3×10',    rest:0,   weight:'Moderado-alto',    tip:'SUPERSERIE con C2.',                          tempo:'2-1-3', label:'C1', color:'blue'  },
        { name:'Curl 21s con barra',               sets:'3×21',    rest:60,  weight:'Moderado',         tip:'Último entreno de bíceps del plan. Dalo todo.',tempo:'—',     label:'C2', color:'blue'  },
      ],
    },
    5: {
      label: 'Vie · Hombros',
      title: 'VIERNES · HOMBROS + HIIT FINAL',
      note: null,
      exercises: [
        { name:'Press militar barra de pie',       sets:'4×6',     rest:90,  weight:'Máximo tolerable', tip:'Sets de fuerza. 6 reps pesadas.',             tempo:'3-1-2' },
        { name:'Elevaciones laterales',            sets:'4×12',    rest:0,   weight:'8–10 kg c/u',     tip:'SUPERSERIE con A2.',                          tempo:'2-1-3', label:'A1', color:'gold'  },
        { name:'Face pulls',                       sets:'4×15',    rest:60,  weight:'Ligero',           tip:'Hombro sano para terminar el plan.',          tempo:'2-1-3', label:'A2', color:'gold'  },
        { name:'HIIT Caminadora 25 min',           sets:'25 min',  rest:0,   weight:'Sprint 15–18 km/h',tip:'20s sprint / 40s caminar ×15. El último HIIT.',tempo:'—'    },
        { name:'Rueda abdominal de pie',           sets:'4×12',    rest:75,  weight:'Peso corporal',    tip:'Modo Troya activado.',                        tempo:'3-0-2' },
      ],
    },
    6: {
      label: 'Sáb · Piernas',
      title: 'SÁBADO · PIERNAS FINALES',
      note: null,
      exercises: [
        { name:'Sentadilla barra — fuerza pura',   sets:'5×5',     rest:180, weight:'Máximo tolerable', tip:'Goal: barra+40kg. Semana 16.',                tempo:'3-1-2' },
        { name:'Peso muerto rumano — máximo',      sets:'4×6',     rest:120, weight:'Máximo tolerable', tip:'Goal: barra+50kg. Último RDL del plan.',      tempo:'3-1-2' },
        { name:'Sentadilla búlgara',               sets:'3×10 c/u',rest:0,   weight:'14–18 kg c/u',    tip:'SUPERSERIE con C2.',                          tempo:'3-1-2', label:'C1', color:'gold'  },
        { name:'Curl femoral máquina',             sets:'3×12',    rest:60,  weight:'Moderado-alto',    tip:'Último día de piernas. Sin guardarte nada.',  tempo:'2-1-3', label:'C2', color:'gold'  },
        { name:'Elevaciones de pantorrilla',       sets:'5×25',    rest:30,  weight:'Peso corporal',    tip:'Último ejercicio del plan. 5 series de 25.',  tempo:'2-2-2' },
      ],
    },
  },
};
