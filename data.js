// ============================================================
// MODO TROYA — DATOS DEL PLAN
// Edita aquí los ejercicios, pesos y horario semanal.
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

// WORKOUT_DATA[fase][dia_semana] = { title, exercises[] }
// dia_semana: 2=Mar, 3=Mié, 5=Vie, 6=Sáb
const WORKOUT_DATA = {

  // ── FASE 1 · Semanas 1–4 · Acondicionamiento ──────────────
  1: {
    2: { title:'MARTES · PECHO + TRÍCEPS', exercises:[
      { name:'Press banca con mancuernas',      sets:'3×12',    rest:90, weight:'10–14 kg c/u',  tip:'Control absoluto, no uses el pecho como trampolín.' },
      { name:'Press inclinado mancuernas',      sets:'3×12',    rest:90, weight:'8–12 kg c/u',   tip:'Ángulo bajo. Activa el pecho superior.' },
      { name:'Aperturas mancuernas plano',      sets:'3×15',    rest:75, weight:'6–8 kg c/u',    tip:'Arco amplio. Siente el estiramiento.' },
      { name:'Fondos de banco (tríceps)',        sets:'3×15',    rest:75, weight:'Peso corporal', tip:'Dedos hacia adelante, muñecas neutras.' },
      { name:'Extensión tríceps polea alta',    sets:'3×15',    rest:60, weight:'Ligero',         tip:'Codos pegados al cuerpo.' },
      { name:'Plancha abdominal',               sets:'3×20–40s', rest:60, weight:'Peso corporal', tip:'Progresa de 20 a 40 seg cada semana.' },
    ]},
    3: { title:'MIÉRCOLES · ESPALDA + BÍCEPS', exercises:[
      { name:'Jalón al pecho agarre ancho',     sets:'4×12',    rest:90, weight:'Moderado',       tip:'Pecho afuera, jala hacia la clavícula.' },
      { name:'Remo con mancuerna unilateral',   sets:'4×10 c/u',rest:90, weight:'14–18 kg',       tip:'Codo al cuerpo. Aprieta la espalda arriba.' },
      { name:'Remo en polea baja sentado',      sets:'3×12',    rest:75, weight:'Moderado',       tip:'Espalda recta todo el movimiento.' },
      { name:'Dominadas asistidas',             sets:'3×8',     rest:90, weight:'Asistido',       tip:'Reduce la asistencia cada semana.' },
      { name:'Curl bíceps con barra',           sets:'3×12',    rest:75, weight:'8–12 kg c/u',   tip:'No balancees el cuerpo.' },
      { name:'Curl martillo mancuernas',        sets:'2×15',    rest:60, weight:'8–10 kg c/u',   tip:'Agarre neutro.' },
    ]},
    5: { title:'VIERNES · HOMBROS + CORE', exercises:[
      { name:'Press militar mancuernas sentado',sets:'3×12',    rest:90, weight:'10–14 kg c/u',  tip:'No arquees la espalda baja.' },
      { name:'Elevaciones laterales',           sets:'4×15',    rest:75, weight:'4–6 kg c/u',    tip:'PESO LIGERO. Técnica perfecta.' },
      { name:'Elevaciones frontales alternas',  sets:'3×12',    rest:75, weight:'6–8 kg c/u',    tip:'Altura del ojo, no más arriba.' },
      { name:'Pájaros deltoides posterior',     sets:'3×15',    rest:60, weight:'4–6 kg c/u',    tip:'Inclínate 45°, aprieta la espalda alta.' },
      { name:'Crunches / Rueda abdominal',      sets:'4×15',    rest:60, weight:'Peso corporal', tip:'Sem 3–4: introduce la rueda desde rodillas.' },
      { name:'Cardio ligero (caminata/trote)',  sets:'10 min',  rest:0,  weight:'Ritmo cómodo',  tip:'Los pulmones aguantarán más cada semana.' },
    ]},
    6: { title:'SÁBADO · PIERNAS + GLÚTEOS', exercises:[
      { name:'Sentadilla goblet (mancuerna)',   sets:'4×12',    rest:90, weight:'14–20 kg',       tip:'Profundidad completa.' },
      { name:'Prensa de piernas',               sets:'3×15',    rest:90, weight:'Moderado',       tip:'No bloquees las rodillas arriba.' },
      { name:'Peso muerto rumano mancuernas',   sets:'4×12',    rest:90, weight:'14–18 kg c/u',  tip:'Espalda recta TODO el tiempo.' },
      { name:'Zancadas estáticas split squat',  sets:'3×10 c/u',rest:75, weight:'Peso corporal', tip:'Aprende el equilibrio primero.' },
      { name:'Elevaciones de pantorrilla',      sets:'4×20',    rest:45, weight:'Peso corporal', tip:'Lento y completo.' },
    ]},
  },

  // ── FASE 2 · Semanas 5–8 · Hipertrofia base ───────────────
  2: {
    2: { title:'MARTES · PECHO + TRÍCEPS', exercises:[
      { name:'Press banca con barra',           sets:'4×10',    rest:75, weight:'Barra+10–20kg',  tip:'5 puntos de contacto: cabeza, hombros, glúteos, pies, espalda baja.' },
      { name:'Press inclinado con barra (30°)', sets:'3×10',    rest:75, weight:'Barra+8–15kg',   tip:'Baja a la clavícula alta.' },
      { name:'Aperturas en polea cable crossover',sets:'3×12', rest:60, weight:'Ligero',          tip:'Si no hay poleas, mancuernas en banco.' },
      { name:'Fondos en paralelas',             sets:'3×10–12', rest:75, weight:'Peso corporal',  tip:'Inclínate hacia adelante para activar el pecho.' },
      { name:'Press cerrado barra (tríceps)',   sets:'3×12',    rest:60, weight:'Barra+5–10kg',   tip:'Agarre al ancho de hombros. Codos al cuerpo.' },
      { name:'Rueda abdominal desde rodillas',  sets:'4×12',    rest:60, weight:'Peso corporal',  tip:'Llega hasta que el cuerpo quede casi horizontal.' },
    ]},
    3: { title:'MIÉRCOLES · ESPALDA + BÍCEPS', exercises:[
      { name:'Peso muerto convencional (barra)',sets:'4×8',     rest:120,weight:'Barra+20–40kg',  tip:'El rey. Barra sobre el empeine, espalda recta.' },
      { name:'Jalón agarre supino',             sets:'4×10',    rest:75, weight:'Moderado-alto',  tip:'Este agarre trabaja más el bíceps y dorsal bajo.' },
      { name:'Remo con barra (pendlay)',         sets:'4×10',    rest:75, weight:'Barra+15–25kg',  tip:'Cuerpo a 45°, barra al ombligo.' },
      { name:'Dominadas asistidas (menos ayuda)',sets:'4×8',    rest:90, weight:'Menos asistencia',tip:'Goal final F2: 3 dominadas sin ayuda.' },
      { name:'Curl predicador (o concentrado)', sets:'3×12',    rest:60, weight:'8–12 kg c/u',   tip:'Aísla completamente el bíceps.' },
    ]},
    5: { title:'VIERNES · HOMBROS + HIIT', exercises:[
      { name:'Press militar con barra (de pie)',sets:'4×10',    rest:90, weight:'Barra+10–20kg',  tip:'Core apretado. No arquees la espalda baja.' },
      { name:'Elevaciones laterales (+peso F1)',sets:'4×12',    rest:60, weight:'6–8 kg c/u',    tip:'+2 kg vs fase 1.' },
      { name:'Face pulls polea alta con cuerda',sets:'3×15',    rest:60, weight:'Ligero',         tip:'Codos altos. Previene lesiones de hombro.' },
      { name:'Arnold press mancuernas',         sets:'3×12',    rest:75, weight:'10–14 kg c/u',  tip:'Rotación que trabaja todas las cabezas del deltoides.' },
      { name:'HIIT Caminadora 20 min',          sets:'20 min',  rest:0,  weight:'Sprint 12–14 km/h',tip:'Sem 5–6: 30s sprint / 90s caminar ×8. Sem 7–8: 30s/60s ×10.' },
      { name:'Rueda abdominal de pie (parcial)',sets:'3×10',    rest:75, weight:'Peso corporal',  tip:'Baja 60% del recorrido al principio.' },
    ]},
    6: { title:'SÁBADO · PIERNAS + GLÚTEOS', exercises:[
      { name:'Sentadilla con barra (high bar)',  sets:'4×10',    rest:120,weight:'Barra+10–20kg',  tip:'La técnica es sagrada. Empieza ligero.' },
      { name:'Prensa de piernas (+10% vs F1)',  sets:'3×12',    rest:90, weight:'+10% vs F1',     tip:'+10% si completaste todas las reps.' },
      { name:'Peso muerto rumano con barra',    sets:'4×10',    rest:90, weight:'Barra+20–35kg',  tip:'Más carga. Estiramiento femoral completo.' },
      { name:'Zancadas caminando con mancuernas',sets:'3×12 c/u',rest:75,weight:'8–12 kg c/u',   tip:'Por el gym entero.' },
      { name:'Curl femoral en máquina',         sets:'3×12',    rest:75, weight:'Moderado',       tip:'Equilibra cuádriceps vs femoral.' },
    ]},
  },

  // ── FASE 3 · Semanas 9–12 · Fuerza + Definición ──────────
  3: {
    2: { title:'MARTES · PUSH (SUPERSERIES)', exercises:[
      { name:'A1: Press banca barra — pesado',  sets:'4×8',     rest:0,  weight:'+10% vs F2',    tip:'SUPERSERIE con A2. Sin descanso entre A1 y A2.' },
      { name:'A2: Aperturas en banco plano',    sets:'4×12',    rest:75, weight:'Moderado',       tip:'Inmediatamente después del press.' },
      { name:'B1: Press inclinado barra',       sets:'3×8',     rest:0,  weight:'Moderado-alto',  tip:'SUPERSERIE con B2.' },
      { name:'B2: Fondos en paralelas',         sets:'3×10–12', rest:75, weight:'+Lastre opcional',tip:'Si ya haces 15 fondos fácil, añade un disco.' },
      { name:'C1: Press cerrado barra (tríceps)',sets:'3×10',   rest:0,  weight:'Moderado',       tip:'SUPERSERIE con C2.' },
      { name:'C2: Extensión tríceps sobre cabeza',sets:'3×12', rest:60, weight:'10–14 kg',        tip:'Codos al frente, no abran.' },
    ]},
    3: { title:'MIÉRCOLES · PULL (SUPERSERIES)', exercises:[
      { name:'A: Peso muerto — fuerza pura',    sets:'4×6',     rest:120,weight:'+15% vs F2',    tip:'No en superserie. Máxima concentración.' },
      { name:'B1: Dominadas sin asistencia',    sets:'4×máx',   rest:0,  weight:'Peso corporal',  tip:'Goal: 5 dominadas. Negativas si no puedes.' },
      { name:'B2: Remo con barra pesado',       sets:'4×8',     rest:90, weight:'+10% vs F2',    tip:'SUPERSERIE con B1.' },
      { name:'C1: Jalón agarre estrecho neutro',sets:'3×10',    rest:0,  weight:'Moderado-alto',  tip:'SUPERSERIE con C2.' },
      { name:'C2: Curl bíceps 21s',             sets:'3×21',    rest:60, weight:'Ligero-moderado',tip:'7 reps mitad inferior + 7 mitad superior + 7 completas.' },
    ]},
    5: { title:'VIERNES · HOMBROS + HIIT', exercises:[
      { name:'Press militar barra de pie',      sets:'4×8',     rest:90, weight:'+10% vs F2',    tip:'Core apretado.' },
      { name:'Elevaciones laterales drop set',  sets:'3×12+8+6',rest:75, weight:'Baja peso en cada drop',tip:'Sin descanso entre drops. Máxima congestión.' },
      { name:'Face pulls polea alta',           sets:'4×15',    rest:60, weight:'Ligero',         tip:'Codos altos siempre.' },
      { name:'HIIT Caminadora 25 min',          sets:'25 min',  rest:0,  weight:'Sprint 14–16 km/h',tip:'30s sprint / 45s caminar ×12.' },
      { name:'Rueda abdominal de pie completa', sets:'4×10',    rest:75, weight:'Peso corporal',  tip:'Recorrido completo.' },
    ]},
    6: { title:'SÁBADO · PIERNAS + GLÚTEOS', exercises:[
      { name:'Sentadilla pesada 5×5',           sets:'5×5',     rest:150,weight:'+20% vs F2',    tip:'Semanas de fuerza real. 5 reps pesadas.' },
      { name:'Peso muerto rumano barra pesado', sets:'4×8',     rest:90, weight:'+15% vs F2',    tip:'Femoral completo.' },
      { name:'Sentadilla búlgara',              sets:'3×10 c/u',rest:90, weight:'10–16 kg c/u',  tip:'Pie trasero en banco. Construye glúteo y equilibrio.' },
      { name:'A1: Extensión cuádriceps máquina',sets:'3×15',    rest:0,  weight:'Moderado',       tip:'SUPERSERIE con curl femoral.' },
      { name:'A2: Curl femoral en máquina',     sets:'3×15',    rest:60, weight:'Moderado',       tip:'Quad vs femoral back-to-back.' },
    ]},
  },

  // ── FASE 4 · Semanas 13–16 · Modo Troya Final ─────────────
  4: {
    2: { title:'MARTES · PUSH (TRI-SETS)', exercises:[
      { name:'A1: Press banca barra',           sets:'4×8',     rest:0,  weight:'Máximo tolerable',tip:'TRI-SET. Sin descanso hacia A2.' },
      { name:'A2: Press inclinado barra',       sets:'4×10',    rest:0,  weight:'Máximo tolerable',tip:'TRI-SET. Sin descanso hacia A3.' },
      { name:'A3: Aperturas cable',             sets:'4×12',    rest:90, weight:'Moderado',        tip:'90 seg de descanso tras completar el tri-set.' },
      { name:'Fondos lastrados',                sets:'4×8–10',  rest:75, weight:'+Lastre',         tip:'Si haces 15 fondos fácil, añade disco.' },
      { name:'C1: Press cerrado barra',         sets:'3×10',    rest:0,  weight:'Moderado',        tip:'SUPERSERIE con C2.' },
      { name:'C2: Extensión sobre cabeza',      sets:'3×12',    rest:60, weight:'14–18 kg',        tip:'Último empuje de tríceps.' },
    ]},
    3: { title:'MIÉRCOLES · PULL (TRI-SETS)', exercises:[
      { name:'Peso muerto — máximo',            sets:'4×5',     rest:150,weight:'Máximo tolerable',tip:'Solo, sin tri-set. Máxima concentración.' },
      { name:'B1: Dominadas sin asistencia',    sets:'4×máx',   rest:0,  weight:'Peso corporal',   tip:'SUPERSERIE con B2. Goal: 8–10 dominadas.' },
      { name:'B2: Remo barra pesado',           sets:'4×8',     rest:90, weight:'Máximo tolerable',tip:'Explosivo hacia arriba, controlado hacia abajo.' },
      { name:'C1: Jalón agarre estrecho',       sets:'3×10',    rest:0,  weight:'Moderado-alto',   tip:'SUPERSERIE con C2.' },
      { name:'C2: Curl 21s con barra',          sets:'3×21',    rest:60, weight:'Moderado',        tip:'Último entreno de bíceps del plan. Dalo todo.' },
    ]},
    5: { title:'VIERNES · HOMBROS + HIIT FINAL', exercises:[
      { name:'Press militar barra de pie',      sets:'4×6',     rest:90, weight:'Máximo tolerable',tip:'Sets de fuerza. 6 reps pesadas.' },
      { name:'A1: Elevaciones laterales',       sets:'4×12',    rest:0,  weight:'8–10 kg c/u',    tip:'SUPERSERIE con A2.' },
      { name:'A2: Face pulls',                  sets:'4×15',    rest:60, weight:'Ligero',          tip:'Hombro sano para terminar el plan.' },
      { name:'HIIT Caminadora 25 min',          sets:'25 min',  rest:0,  weight:'Sprint 15–18 km/h',tip:'20s sprint / 40s caminar ×15. El último HIIT.' },
      { name:'Rueda abdominal de pie',          sets:'4×12',    rest:75, weight:'Peso corporal',   tip:'Modo Troya activado.' },
    ]},
    6: { title:'SÁBADO · PIERNAS FINALES', exercises:[
      { name:'Sentadilla barra — fuerza pura',  sets:'5×5',     rest:180,weight:'Máximo tolerable',tip:'Goal: barra+40kg. Semana 16.' },
      { name:'Peso muerto rumano — máximo',     sets:'4×6',     rest:120,weight:'Máximo tolerable',tip:'Goal: barra+50kg. Último RDL del plan.' },
      { name:'C1: Sentadilla búlgara',          sets:'3×10 c/u',rest:0,  weight:'14–18 kg c/u',   tip:'SUPERSERIE con C2.' },
      { name:'C2: Curl femoral máquina',        sets:'3×12',    rest:60, weight:'Moderado-alto',   tip:'Último día de piernas. Sin guardarte nada.' },
      { name:'Elevaciones de pantorrilla',      sets:'5×25',    rest:30, weight:'Peso corporal',   tip:'Último ejercicio del plan. 5 series de 25.' },
    ]},
  },
};
