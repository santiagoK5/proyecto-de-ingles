// ---- Categories ----
const CATEGORIES = [
  { id: 'all',      label: 'Todas',    icon: '🌐' },
  { id: 'Animals',  label: 'Animales', icon: '🐾' },
  { id: 'Colors',   label: 'Colores',  icon: '🎨' },
  { id: 'Verbs',    label: 'Verbos',   icon: '🏃' },
  { id: 'Food',     label: 'Comida',   icon: '🍎' },
  { id: 'Numbers',  label: 'Números',  icon: '🔢' },
  { id: 'Body',     label: 'Cuerpo',   icon: '💪' },
  { id: 'Clothing', label: 'Ropa',     icon: '👕' },
  { id: 'Family',   label: 'Familia',  icon: '👪' },
];

// ---- Question Bank ----
const questionBank = {
  beginner: [
    // --- Animals ---
    {cat:"Animals", q:"Dog in Spanish?",      o:["Perro","Gato","Vaca"],            a:0, img:"🐶"},
    {cat:"Animals", q:"Cat in Spanish?",      o:["Perro","Gato","Pájaro"],          a:1, img:"🐱"},
    {cat:"Animals", q:"Bird in Spanish?",     o:["Pez","Serpiente","Pájaro"],       a:2, img:"🐦"},
    {cat:"Animals", q:"Fish in Spanish?",     o:["Pez","Caballo","Conejo"],         a:0, img:"🐟"},
    {cat:"Animals", q:"Horse in Spanish?",    o:["Vaca","Cerdo","Caballo"],         a:2, img:"🐴"},
    {cat:"Animals", q:"Cow in Spanish?",      o:["Vaca","Cerdo","Caballo"],         a:0, img:"🐄"},
    {cat:"Animals", q:"Rabbit in Spanish?",   o:["Mono","Conejo","Cerdo"],          a:1, img:"🐰"},
    {cat:"Animals", q:"Snake in Spanish?",    o:["Mono","Pájaro","Serpiente"],      a:2, img:"🐍"},
    {cat:"Animals", q:"Lion in Spanish?",     o:["León","Elefante","Mono"],         a:0, img:"🦁"},
    {cat:"Animals", q:"Elephant in Spanish?", o:["León","Elefante","Mono"],         a:1, img:"🐘"},
    {type:"write", cat:"Animals", q:"Write 'Perro' in English:",  answer:"dog",   img:"🐶"},
    {type:"write", cat:"Animals", q:"Write 'Gato' in English:",   answer:"cat",   img:"🐱"},
    {type:"write", cat:"Animals", q:"Write 'Pájaro' in English:", answer:"bird",  img:"🐦"},

    // --- Colors ---
    {cat:"Colors", q:"Red in Spanish?",    o:["Rojo","Azul","Verde"],          a:0, img:"🔴"},
    {cat:"Colors", q:"Blue in Spanish?",   o:["Rojo","Azul","Verde"],          a:1, img:"🔵"},
    {cat:"Colors", q:"Green in Spanish?",  o:["Rojo","Verde","Negro"],         a:1, img:"🟢"},
    {cat:"Colors", q:"Yellow in Spanish?", o:["Naranja","Amarillo","Morado"],  a:1, img:"🟡"},
    {cat:"Colors", q:"White in Spanish?",  o:["Negro","Blanco","Gris"],        a:1, img:"⬜"},
    {cat:"Colors", q:"Black in Spanish?",  o:["Negro","Blanco","Gris"],        a:0, img:"⬛"},
    {cat:"Colors", q:"Orange in Spanish?", o:["Amarillo","Naranja","Rosa"],    a:1, img:"🟠"},
    {cat:"Colors", q:"Purple in Spanish?", o:["Rosa","Azul","Morado"],         a:2, img:"🟣"},
    {cat:"Colors", q:"Pink in Spanish?",   o:["Morado","Rosa","Naranja"],      a:1, img:"🩷"},
    {cat:"Colors", q:"Brown in Spanish?",  o:["Gris","Marrón","Naranja"],      a:1, img:"🟤"},
    {type:"write", cat:"Colors", q:"Write 'Rojo' in English:",     answer:"red",    img:"🔴"},
    {type:"write", cat:"Colors", q:"Write 'Azul' in English:",     answer:"blue",   img:"🔵"},

    // --- Verbs ---
    {cat:"Verbs", q:"Run means?",   o:["Correr","Caminar","Saltar"],   a:0, img:"🏃"},
    {cat:"Verbs", q:"Eat means?",   o:["Comer","Beber","Cocinar"],     a:0, img:"🍔"},
    {cat:"Verbs", q:"Sleep means?", o:["Dormir","Descansar","Soñar"],  a:0, img:"😴"},
    {cat:"Verbs", q:"Drink means?", o:["Comer","Beber","Cocinar"],     a:1, img:"💧"},
    {cat:"Verbs", q:"Read means?",  o:["Leer","Escribir","Estudiar"],  a:0, img:"📖"},
    {cat:"Verbs", q:"Write means?", o:["Leer","Dibujar","Escribir"],   a:2, img:"✏️"},
    {cat:"Verbs", q:"Jump means?",  o:["Correr","Saltar","Nadar"],     a:1, img:"🦘"},
    {cat:"Verbs", q:"Swim means?",  o:["Correr","Volar","Nadar"],      a:2, img:"🏊"},
    {cat:"Verbs", q:"Fly means?",   o:["Nadar","Saltar","Volar"],      a:2, img:"🦅"},
    {cat:"Verbs", q:"Talk means?",  o:["Escuchar","Hablar","Gritar"],  a:1, img:"💬"},
    {type:"write", cat:"Verbs", q:"Write 'Correr' in English:", answer:"run",   img:"🏃"},
    {type:"write", cat:"Verbs", q:"Write 'Comer' in English:",  answer:"eat",   img:"🍔"},
    {type:"write", cat:"Verbs", q:"Write 'Dormir' in English:", answer:"sleep", img:"😴"},

    // --- Food ---
    {cat:"Food", q:"Apple in Spanish?",   o:["Naranja","Manzana","Pera"],      a:1, img:"🍎"},
    {cat:"Food", q:"Bread in Spanish?",   o:["Pan","Arroz","Pasta"],           a:0, img:"🍞"},
    {cat:"Food", q:"Milk in Spanish?",    o:["Agua","Leche","Jugo"],           a:1, img:"🥛"},
    {cat:"Food", q:"Egg in Spanish?",     o:["Huevo","Pollo","Queso"],         a:0, img:"🥚"},
    {cat:"Food", q:"Banana in Spanish?",  o:["Naranja","Mango","Plátano"],     a:2, img:"🍌"},
    {cat:"Food", q:"Rice in Spanish?",    o:["Pan","Arroz","Pasta"],           a:1, img:"🍚"},
    {cat:"Food", q:"Chicken in Spanish?", o:["Pollo","Carne","Pescado"],       a:0, img:"🍗"},
    {cat:"Food", q:"Cheese in Spanish?",  o:["Mantequilla","Queso","Crema"],   a:1, img:"🧀"},
    {cat:"Food", q:"Tomato in Spanish?",  o:["Papa","Tomate","Cebolla"],       a:1, img:"🍅"},
    {cat:"Food", q:"Orange in Spanish?",  o:["Manzana","Limón","Naranja"],     a:2, img:"🍊"},
    {type:"write", cat:"Food", q:"Write 'Manzana' in English:", answer:"apple", img:"🍎"},
    {type:"write", cat:"Food", q:"Write 'Pan' in English:",     answer:"bread", img:"🍞"},

    // --- Numbers ---
    {cat:"Numbers", q:"One in Spanish?",   o:["Dos","Tres","Uno"],           a:2, img:"1️⃣"},
    {cat:"Numbers", q:"Two in Spanish?",   o:["Dos","Tres","Cuatro"],        a:0, img:"2️⃣"},
    {cat:"Numbers", q:"Three in Spanish?", o:["Dos","Tres","Cuatro"],        a:1, img:"3️⃣"},
    {cat:"Numbers", q:"Four in Spanish?",  o:["Tres","Cuatro","Cinco"],      a:1, img:"4️⃣"},
    {cat:"Numbers", q:"Five in Spanish?",  o:["Cuatro","Cinco","Seis"],      a:1, img:"5️⃣"},
    {cat:"Numbers", q:"Six in Spanish?",   o:["Cinco","Seis","Siete"],       a:1, img:"6️⃣"},
    {cat:"Numbers", q:"Seven in Spanish?", o:["Seis","Siete","Ocho"],        a:1, img:"7️⃣"},
    {cat:"Numbers", q:"Eight in Spanish?", o:["Siete","Ocho","Nueve"],       a:1, img:"8️⃣"},
    {cat:"Numbers", q:"Nine in Spanish?",  o:["Ocho","Nueve","Diez"],        a:1, img:"9️⃣"},
    {cat:"Numbers", q:"Ten in Spanish?",   o:["Nueve","Diez","Once"],        a:1, img:"🔟"},
    {type:"write", cat:"Numbers", q:"Write 'Cinco' in English:", answer:"five", img:"5️⃣"},
    {type:"write", cat:"Numbers", q:"Write 'Diez' in English:",  answer:"ten",  img:"🔟"},

    // --- Body ---
    {cat:"Body", q:"Head in Spanish?",   o:["Cabeza","Brazo","Pierna"],   a:0, img:"🗣️"},
    {cat:"Body", q:"Hand in Spanish?",   o:["Pie","Mano","Brazo"],        a:1, img:"✋"},
    {cat:"Body", q:"Eye in Spanish?",    o:["Nariz","Oreja","Ojo"],       a:2, img:"👁️"},
    {cat:"Body", q:"Foot in Spanish?",   o:["Mano","Pie","Rodilla"],      a:1, img:"🦶"},
    {cat:"Body", q:"Nose in Spanish?",   o:["Nariz","Boca","Ojo"],        a:0, img:"👃"},
    {cat:"Body", q:"Mouth in Spanish?",  o:["Nariz","Boca","Ojo"],        a:1, img:"👄"},
    {cat:"Body", q:"Ear in Spanish?",    o:["Nariz","Boca","Oreja"],      a:2, img:"👂"},
    {cat:"Body", q:"Arm in Spanish?",    o:["Pierna","Brazo","Mano"],     a:1, img:"💪"},
    {cat:"Body", q:"Leg in Spanish?",    o:["Brazo","Pie","Pierna"],      a:2, img:"🦵"},
    {cat:"Body", q:"Finger in Spanish?", o:["Uña","Dedo","Mano"],        a:1, img:"☝️"},
    {type:"write", cat:"Body", q:"Write 'Cabeza' in English:", answer:"head", img:"🗣️"},
    {type:"write", cat:"Body", q:"Write 'Mano' in English:",   answer:"hand", img:"✋"},

    // --- Clothing ---
    {cat:"Clothing", q:"Shirt in Spanish?",  o:["Camisa","Pantalón","Chaqueta"],   a:0, img:"👕"},
    {cat:"Clothing", q:"Pants in Spanish?",  o:["Falda","Pantalón","Vestido"],     a:1, img:"👖"},
    {cat:"Clothing", q:"Shoes in Spanish?",  o:["Calcetines","Botas","Zapatos"],   a:2, img:"👟"},
    {cat:"Clothing", q:"Hat in Spanish?",    o:["Sombrero","Gorra","Bufanda"],     a:0, img:"🎩"},
    {cat:"Clothing", q:"Jacket in Spanish?", o:["Abrigo","Chaqueta","Suéter"],    a:1, img:"🧥"},
    {cat:"Clothing", q:"Dress in Spanish?",  o:["Falda","Blusa","Vestido"],        a:2, img:"👗"},
    {cat:"Clothing", q:"Socks in Spanish?",  o:["Calcetines","Zapatos","Medias"],  a:0, img:"🧦"},
    {cat:"Clothing", q:"Scarf in Spanish?",  o:["Gorro","Bufanda","Guantes"],      a:1, img:"🧣"},
    {cat:"Clothing", q:"Belt in Spanish?",   o:["Cinturón","Corbata","Tirantes"],  a:0, img:"👔"},
    {type:"write", cat:"Clothing", q:"Write 'Zapatos' in English:", answer:"shoes", img:"👟"},
    {type:"write", cat:"Clothing", q:"Write 'Camisa' in English:",  answer:"shirt", img:"👕"},

    // --- Family ---
    {cat:"Family", q:"Mother in Spanish?",      o:["Madre","Padre","Abuela"],       a:0, img:"👩"},
    {cat:"Family", q:"Father in Spanish?",      o:["Madre","Padre","Abuelo"],       a:1, img:"👨"},
    {cat:"Family", q:"Brother in Spanish?",     o:["Hermana","Hermano","Primo"],    a:1, img:"👦"},
    {cat:"Family", q:"Sister in Spanish?",      o:["Hermano","Hermana","Prima"],    a:1, img:"👧"},
    {cat:"Family", q:"Son in Spanish?",         o:["Hijo","Hija","Nieto"],          a:0, img:"🧒"},
    {cat:"Family", q:"Daughter in Spanish?",    o:["Hijo","Hija","Nieta"],          a:1, img:"👶"},
    {cat:"Family", q:"Grandfather in Spanish?", o:["Abuelo","Abuela","Tío"],        a:0, img:"👴"},
    {cat:"Family", q:"Grandmother in Spanish?", o:["Abuelo","Abuela","Tía"],        a:1, img:"👵"},
    {cat:"Family", q:"Friend in Spanish?",      o:["Amigo","Vecino","Compañero"],   a:0, img:"🤝"},
    {type:"write", cat:"Family", q:"Write 'Madre' in English:",  answer:"mother", img:"👩"},
    {type:"write", cat:"Family", q:"Write 'Padre' in English:",  answer:"father", img:"👨"},
  ],

  expert: [
    // --- Animals ---
    {cat:"Animals", q:"Eagle in Spanish?",   o:["Águila","Halcón","Cóndor","Buitre"],     a:0, img:"🦅"},
    {cat:"Animals", q:"Whale in Spanish?",   o:["Delfín","Tiburón","Ballena","Foca"],     a:2, img:"🐋"},
    {cat:"Animals", q:"Wolf in Spanish?",    o:["Zorro","Lobo","Coyote","Hiena"],         a:1, img:"🐺"},
    {cat:"Animals", q:"Fox in Spanish?",     o:["Lobo","Mapache","Zorro","Coyote"],       a:2, img:"🦊"},
    {cat:"Animals", q:"Deer in Spanish?",    o:["Alce","Ciervo","Antílope","Búfalo"],     a:1, img:"🦌"},
    {cat:"Animals", q:"Bear in Spanish?",    o:["León","Oso","Tigre","Leopardo"],         a:1, img:"🐻"},
    {cat:"Animals", q:"Shark in Spanish?",   o:["Ballena","Delfín","Tiburón","Raya"],     a:2, img:"🦈"},
    {cat:"Animals", q:"Penguin in Spanish?", o:["Flamenco","Tucán","Pato","Pingüino"],    a:3, img:"🐧"},
    {type:"write", cat:"Animals", q:"Write 'Ballena' in English:", answer:"whale", img:"🐋"},
    {type:"write", cat:"Animals", q:"Write 'Águila' in English:",  answer:"eagle", img:"🦅"},

    // --- Colors ---
    {cat:"Colors", q:"Scarlet in Spanish?",   o:["Escarlata","Carmesí","Granate","Borgoña"],      a:0, img:"🌹"},
    {cat:"Colors", q:"Turquoise in Spanish?", o:["Aguamarina","Turquesa","Celeste","Índigo"],     a:1, img:"💎"},
    {cat:"Colors", q:"Crimson in Spanish?",   o:["Escarlata","Borgoña","Carmesí","Granate"],      a:2, img:"🩸"},
    {cat:"Colors", q:"Ivory in Spanish?",     o:["Hueso","Crema","Marfil","Beige"],               a:2, img:"🦷"},
    {cat:"Colors", q:"Golden in Spanish?",    o:["Plateado","Cobrizo","Dorado","Bronce"],         a:2, img:"🌟"},
    {cat:"Colors", q:"Silver in Spanish?",    o:["Dorado","Plateado","Grisáceo","Cobrizo"],       a:1, img:"🥈"},
    {cat:"Colors", q:"Navy blue in Spanish?", o:["Celeste","Índigo","Azul marino","Zafiro"],      a:2, img:"🌊"},
    {cat:"Colors", q:"Emerald in Spanish?",   o:["Jade","Oliva","Menta","Esmeralda"],             a:3, img:"💚"},
    {type:"write", cat:"Colors", q:"Write 'Dorado' in English:",  answer:"golden", img:"🌟"},
    {type:"write", cat:"Colors", q:"Write 'Marfil' in English:",  answer:"ivory",  img:"🦷"},

    // --- Verbs ---
    {cat:"Verbs", q:"Accomplish means?", o:["Lograr","Fallar","Intentar","Olvidar"],       a:0, img:"🏆"},
    {cat:"Verbs", q:"Struggle means?",   o:["Ganar","Luchar","Descansar","Celebrar"],      a:1, img:"💪"},
    {cat:"Verbs", q:"Wander means?",     o:["Correr","Vagar","Construir","Destruir"],      a:1, img:"🚶"},
    {cat:"Verbs", q:"Whisper means?",    o:["Gritar","Cantar","Susurrar","Hablar"],        a:2, img:"🤫"},
    {cat:"Verbs", q:"Gather means?",     o:["Repartir","Reunir","Perder","Olvidar"],       a:1, img:"👥"},
    {cat:"Verbs", q:"Hesitate means?",   o:["Decidir","Dudar","Actuar","Ignorar"],         a:1, img:"🤔"},
    {cat:"Verbs", q:"Persist means?",    o:["Rendirse","Escapar","Olvidar","Persistir"],   a:3, img:"🔄"},
    {cat:"Verbs", q:"Overcome means?",   o:["Rendirse","Evitar","Superar","Ignorar"],      a:2, img:"🧗"},
    {cat:"Verbs", q:"Encourage means?",  o:["Desanimar","Ignorar","Criticar","Animar"],    a:3, img:"🙌"},
    {cat:"Verbs", q:"Achieve means?",    o:["Fallar","Perder","Intentar","Alcanzar"],      a:3, img:"🎯"},
    {type:"write", cat:"Verbs", q:"Write 'Susurrar' in English:",  answer:"whisper",    img:"🤫"},
    {type:"write", cat:"Verbs", q:"Write 'Persistir' in English:", answer:"persist",    img:"🔄"},
    {type:"write", cat:"Verbs", q:"Write 'Lograr' in English:",    answer:"accomplish", img:"🏆"},

    // --- Food ---
    {cat:"Food", q:"Avocado in Spanish?",   o:["Mango","Papaya","Aguacate","Guayaba"],        a:2, img:"🥑"},
    {cat:"Food", q:"Mushroom in Spanish?",  o:["Zanahoria","Champiñón","Brócoli","Coliflor"], a:1, img:"🍄"},
    {cat:"Food", q:"Asparagus in Spanish?", o:["Espárragos","Alcachofas","Puerros","Cardos"], a:0, img:"🌿"},
    {cat:"Food", q:"Eggplant in Spanish?",  o:["Calabacín","Pimiento","Berenjena","Remolacha"],a:2,img:"🍆"},
    {cat:"Food", q:"Pumpkin in Spanish?",   o:["Berenjena","Calabaza","Remolacha","Nabo"],    a:1, img:"🎃"},
    {cat:"Food", q:"Lobster in Spanish?",   o:["Camarón","Cangrejo","Mejillón","Langosta"],   a:3, img:"🦞"},
    {cat:"Food", q:"Broccoli in Spanish?",  o:["Coliflor","Espinaca","Brócoli","Lechuga"],    a:2, img:"🥦"},
    {cat:"Food", q:"Strawberry in Spanish?",o:["Frambuesa","Fresa","Cereza","Arándano"],      a:1, img:"🍓"},
    {type:"write", cat:"Food", q:"Write 'Aguacate' in English:", answer:"avocado",  img:"🥑"},
    {type:"write", cat:"Food", q:"Write 'Brócoli' in English:",  answer:"broccoli", img:"🥦"},

    // --- Numbers ---
    {cat:"Numbers", q:"Eleven in Spanish?",  o:["Doce","Trece","Once","Catorce"],              a:2, img:"1️⃣1️⃣"},
    {cat:"Numbers", q:"Fifteen in Spanish?", o:["Trece","Once","Dieciséis","Quince"],          a:3, img:"🔢"},
    {cat:"Numbers", q:"Twenty in Spanish?",  o:["Quince","Veinte","Treinta","Cien"],           a:1, img:"2️⃣0️⃣"},
    {cat:"Numbers", q:"Fifty in Spanish?",   o:["Cuarenta","Cincuenta","Sesenta","Ochenta"],   a:1, img:"5️⃣0️⃣"},
    {cat:"Numbers", q:"Hundred in Spanish?", o:["Mil","Cien","Docena","Medio"],                a:1, img:"💯"},
    {cat:"Numbers", q:"First in Spanish?",   o:["Segundo","Primero","Tercero","Cuarto"],       a:1, img:"🥇"},
    {cat:"Numbers", q:"Third in Spanish?",   o:["Primero","Segundo","Tercero","Cuarto"],       a:2, img:"🥉"},
    {cat:"Numbers", q:"Dozen in Spanish?",   o:["Par","Docena","Centena","Quincena"],          a:1, img:"📦"},
    {type:"write", cat:"Numbers", q:"Write 'Once' in English:",   answer:"eleven", img:"1️⃣1️⃣"},
    {type:"write", cat:"Numbers", q:"Write 'Docena' in English:", answer:"dozen",  img:"📦"},

    // --- Body ---
    {cat:"Body", q:"Shoulder in Spanish?", o:["Codo","Hombro","Muñeca","Rodilla"],      a:1, img:"🫷"},
    {cat:"Body", q:"Elbow in Spanish?",    o:["Hombro","Codo","Muñeca","Rodilla"],      a:1, img:"💪"},
    {cat:"Body", q:"Knee in Spanish?",     o:["Tobillo","Rodilla","Codo","Muñeca"],     a:1, img:"🦵"},
    {cat:"Body", q:"Wrist in Spanish?",    o:["Tobillo","Rodilla","Muñeca","Codo"],     a:2, img:"⌚"},
    {cat:"Body", q:"Ankle in Spanish?",    o:["Muñeca","Rodilla","Codo","Tobillo"],     a:3, img:"🦶"},
    {cat:"Body", q:"Thumb in Spanish?",    o:["Meñique","Índice","Pulgar","Anular"],    a:2, img:"👍"},
    {cat:"Body", q:"Forehead in Spanish?", o:["Mentón","Mejilla","Frente","Sien"],      a:2, img:"🤔"},
    {cat:"Body", q:"Chin in Spanish?",     o:["Frente","Mejilla","Sien","Mentón"],      a:3, img:"🫦"},
    {type:"write", cat:"Body", q:"Write 'Rodilla' in English:", answer:"knee",  img:"🦵"},
    {type:"write", cat:"Body", q:"Write 'Tobillo' in English:", answer:"ankle", img:"🦶"},

    // --- Clothing ---
    {cat:"Clothing", q:"Gloves in Spanish?",  o:["Mitones","Guantes","Manoplas","Muñequeras"],   a:1, img:"🧤"},
    {cat:"Clothing", q:"Boots in Spanish?",   o:["Mocasines","Sandalias","Botas","Zapatillas"],  a:2, img:"👢"},
    {cat:"Clothing", q:"Tie in Spanish?",     o:["Pañuelo","Lazo","Cinturón","Corbata"],         a:3, img:"👔"},
    {cat:"Clothing", q:"Vest in Spanish?",    o:["Chaqueta","Chaleco","Suéter","Abrigo"],        a:1, img:"🦺"},
    {cat:"Clothing", q:"Coat in Spanish?",    o:["Chaqueta","Gabardina","Abrigo","Capa"],        a:2, img:"🧥"},
    {cat:"Clothing", q:"Sweater in Spanish?", o:["Abrigo","Cárdigan","Chaqueta","Suéter"],       a:3, img:"🧶"},
    {cat:"Clothing", q:"Uniform in Spanish?", o:["Disfraz","Traje","Uniforme","Conjunto"],       a:2, img:"👮"},
    {cat:"Clothing", q:"Tuxedo in Spanish?",  o:["Traje","Frac","Esmoquin","Uniforme"],          a:2, img:"🤵"},
    {type:"write", cat:"Clothing", q:"Write 'Corbata' in English:", answer:"tie",    img:"👔"},
    {type:"write", cat:"Clothing", q:"Write 'Guantes' in English:", answer:"gloves", img:"🧤"},

    // --- Family ---
    {cat:"Family", q:"Cousin in Spanish?",     o:["Sobrino","Primo","Cuñado","Yerno"],       a:1, img:"👫"},
    {cat:"Family", q:"Nephew in Spanish?",     o:["Primo","Sobrino","Nieto","Cuñado"],       a:1, img:"👦"},
    {cat:"Family", q:"Niece in Spanish?",      o:["Prima","Sobrina","Nieta","Cuñada"],       a:1, img:"👧"},
    {cat:"Family", q:"Uncle in Spanish?",      o:["Primo","Tío","Cuñado","Suegro"],          a:1, img:"👨"},
    {cat:"Family", q:"Aunt in Spanish?",       o:["Prima","Cuñada","Tía","Suegra"],          a:2, img:"👩"},
    {cat:"Family", q:"Stepfather in Spanish?", o:["Suegro","Padrino","Cuñado","Padrastro"],  a:3, img:"👨‍👦"},
    {cat:"Family", q:"Twin in Spanish?",       o:["Mellizo","Trillizo","Gemelo","Cuádruple"], a:2, img:"👯"},
    {cat:"Family", q:"Godmother in Spanish?",  o:["Suegra","Madrina","Tía","Cuñada"],        a:1, img:"👸"},
    {type:"write", cat:"Family", q:"Write 'Sobrino' in English:", answer:"nephew", img:"👦"},
    {type:"write", cat:"Family", q:"Write 'Primo' in English:",   answer:"cousin", img:"👫"},
  ]
};

const DIFFICULTY_CONFIG = {
  beginner: { timer: 12, lives: 3, label: "Beginner", totalTime: 90, penalty: 5 },
  expert:   { timer: 7,  lives: 3, label: "Expert",   totalTime: 60, penalty: 8 }
};

// ---- Game State ----
let nickname, selectedDifficulty;
let gameMode = 'classic';
let selectedCategory = 'all';
let lives, current, timeLeft, timerInterval, startTime;
let totalTimeLeft, totalTimerInterval;
let currentQuestions = [];
let answered = false;
let streak = 0, maxStreak = 0;
let hintUsed = false;

// ---- Init ----
window.onload = () => {
  document.getElementById('feedback').innerText = '';
  renderCategories();
};

// ---- Category UI ----

function renderCategories() {
  const grid = document.getElementById('cat-grid');
  grid.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'cat-chip' + (cat.id === selectedCategory ? ' active' : '');
    btn.dataset.id = cat.id;
    btn.innerHTML = `${cat.icon} <span>${cat.label}</span>`;
    btn.onclick = () => selectCategory(cat.id);
    grid.appendChild(btn);
  });
}

function selectCategory(id) {
  selectedCategory = id;
  document.querySelectorAll('.cat-chip').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.id === id);
  });
}

// ---- Mode Selection ----

function selectMode(mode) {
  gameMode = mode;
  document.getElementById('btn-classic').classList.toggle('selected', mode === 'classic');
  document.getElementById('btn-contrarreloj').classList.toggle('selected', mode === 'contrarreloj');
}

// ---- Start Game ----

function startGame(difficulty) {
  nickname = document.getElementById('nickname').value.trim();
  if (!nickname) return alert('Ingresa un nickname');

  selectedDifficulty = difficulty;
  const config = DIFFICULTY_CONFIG[difficulty];

  let pool = [...questionBank[difficulty]];
  if (selectedCategory !== 'all') {
    const filtered = pool.filter(q => q.cat === selectedCategory);
    if (filtered.length >= 3) {
      pool = filtered;
    } else {
      alert(`Pocas preguntas en esta categoría para ${config.label}. Se usarán todas.`);
      selectedCategory = 'all';
      renderCategories();
    }
  }

  const mc    = shuffleArray(pool.filter(q => !q.type)).slice(0, 8);
  const write = shuffleArray(pool.filter(q => q.type === 'write')).slice(0, 2);
  currentQuestions = shuffleArray([...mc, ...write]);

  lives    = config.lives;
  current  = 0;
  streak   = 0;
  maxStreak = 0;
  hintUsed  = false;
  answered  = false;

  // Category badge in game header
  const catInfo = CATEGORIES.find(c => c.id === selectedCategory);
  const catBadge = document.getElementById('category-badge');
  if (selectedCategory !== 'all') {
    catBadge.innerText = `${catInfo.icon} ${catInfo.label}`;
    catBadge.classList.remove('hidden');
  } else {
    catBadge.classList.add('hidden');
  }

  document.getElementById('start').classList.add('hidden');
  document.getElementById('game').classList.remove('hidden');
  document.getElementById('difficulty-badge').innerText = config.label;

  if (gameMode === 'contrarreloj') {
    document.getElementById('lives-row').classList.add('hidden');
    document.getElementById('total-timer-row').classList.remove('hidden');
    document.getElementById('per-timer-box').classList.add('hidden');
    totalTimeLeft = config.totalTime;
    startTotalTimer();
  } else {
    document.getElementById('lives-row').classList.remove('hidden');
    document.getElementById('total-timer-row').classList.add('hidden');
    document.getElementById('per-timer-box').classList.remove('hidden');
  }

  startTime = Date.now();
  showQuestion();
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---- Show Question ----

function showQuestion() {
  if (current >= currentQuestions.length) return endLevel();

  answered = false;
  const q = currentQuestions[current];
  const isWrite = q.type === 'write';

  document.getElementById('question').innerText = q.q;
  document.getElementById('image').innerText = q.img;
  document.getElementById('feedback').innerText = '';
  document.getElementById('question-counter').innerText = `${current + 1} / ${currentQuestions.length}`;
  document.getElementById('options').innerHTML = '';
  document.getElementById('options').classList.toggle('hidden', isWrite);
  document.getElementById('write-section').classList.toggle('hidden', !isWrite);
  document.getElementById('hint-btn').classList.toggle('hidden', isWrite || hintUsed);

  if (isWrite) {
    const inp = document.getElementById('write-input');
    inp.value = '';
    inp.disabled = false;
    inp.style.borderColor = '';
    setTimeout(() => inp.focus(), 80);
  } else {
    q.o.forEach((opt, i) => {
      const btn = document.createElement('div');
      btn.className = 'option';
      btn.innerText = opt;
      btn.onclick = () => checkAnswer(i);
      document.getElementById('options').appendChild(btn);
    });
  }

  updateUI();
  if (gameMode === 'classic') startTimer();
  else startSoftTimer();
}

// ---- Answer Handling ----

function checkAnswer(i) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);

  const q = currentQuestions[current];
  const options = document.querySelectorAll('.option');
  options.forEach(o => o.onclick = null);
  options[q.a].classList.add('correct');

  if (i === q.a) {
    onCorrect();
    document.getElementById('feedback').innerText = streak >= 3 ? `✅ ¡Correcto! 🔥×${streak}` : '✅ ¡Correcto!';
  } else {
    options[i].classList.add('incorrect');
    onWrong();
    const penalty = gameMode === 'contrarreloj' ? `  (-${DIFFICULTY_CONFIG[selectedDifficulty].penalty}s)` : '';
    document.getElementById('feedback').innerText = `❌ Era: ${q.o[q.a]}${penalty}`;
  }

  speakWord(q.o[q.a]);
  advance();
}

function checkWriteAnswer() {
  if (answered) return;
  const q = currentQuestions[current];
  const inp = document.getElementById('write-input');
  const userAnswer = inp.value.trim().toLowerCase();
  if (!userAnswer) return;

  answered = true;
  clearInterval(timerInterval);
  inp.disabled = true;

  if (userAnswer === q.answer.toLowerCase()) {
    onCorrect();
    inp.style.borderColor = '#22c55e';
    document.getElementById('feedback').innerText = streak >= 3 ? `✅ ¡Correcto! 🔥×${streak}` : '✅ ¡Correcto!';
  } else {
    onWrong();
    inp.style.borderColor = '#ef4444';
    const penalty = gameMode === 'contrarreloj' ? `  (-${DIFFICULTY_CONFIG[selectedDifficulty].penalty}s)` : '';
    document.getElementById('feedback').innerText = `❌ Era: "${q.answer}"${penalty}`;
  }

  speakWord(q.answer);
  advance();
}

function onCorrect() {
  streak++;
  if (streak > maxStreak) maxStreak = streak;
  updateStreakBadge();
}

function onWrong() {
  streak = 0;
  updateStreakBadge();
  if (gameMode === 'classic') {
    lives--;
  } else {
    const penalty = DIFFICULTY_CONFIG[selectedDifficulty].penalty;
    totalTimeLeft = Math.max(0, totalTimeLeft - penalty);
    showPenaltyFlash(penalty);
    updateTotalTimerDisplay();
  }
}

function advance() {
  current++;
  updateProgress();
  updateUI();

  const over = (gameMode === 'classic' && lives <= 0) ||
               (gameMode === 'contrarreloj' && totalTimeLeft <= 0);
  if (over) { setTimeout(gameOver, 1400); return; }
  setTimeout(showQuestion, 1600);
}

// ---- Hint ----

function useHint() {
  if (hintUsed || answered) return;
  hintUsed = true;
  document.getElementById('hint-btn').classList.add('hidden');

  const q = currentQuestions[current];
  const options = document.querySelectorAll('.option');
  const wrong = [...options].map((_, i) => i).filter(i => i !== q.a);
  const pick = wrong[Math.floor(Math.random() * wrong.length)];
  options[pick].classList.add('hint-removed');
  options[pick].onclick = null;
}

// ---- Timers ----

function startTimer() {
  timeLeft = DIFFICULTY_CONFIG[selectedDifficulty].timer;
  document.getElementById('timer').innerText = timeLeft;

  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById('timer').innerText = timeLeft;
    if (timeLeft <= 0) { clearInterval(timerInterval); if (!answered) onTimeout(); }
  }, 1000);
}

function startSoftTimer() {
  timeLeft = 20;
  timerInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) { clearInterval(timerInterval); if (!answered) onTimeout(); }
  }, 1000);
}

function onTimeout() {
  answered = true;
  const q = currentQuestions[current];
  const options = document.querySelectorAll('.option');
  options.forEach(o => o.onclick = null);
  if (options[q.a]) options[q.a].classList.add('correct');

  onWrong();
  const correctStr = q.type === 'write' ? q.answer : q.o[q.a];
  const penalty = gameMode === 'contrarreloj' ? `  (-${DIFFICULTY_CONFIG[selectedDifficulty].penalty}s)` : '';
  document.getElementById('feedback').innerText = `⏰ ¡Tiempo! Era: ${correctStr}${penalty}`;

  if (q.type === 'write') {
    const inp = document.getElementById('write-input');
    inp.disabled = true;
    inp.style.borderColor = '#ef4444';
  }

  current++;
  updateProgress();
  updateUI();

  const over = (gameMode === 'classic' && lives <= 0) ||
               (gameMode === 'contrarreloj' && totalTimeLeft <= 0);
  if (over) { setTimeout(gameOver, 1400); return; }
  setTimeout(showQuestion, 1600);
}

function startTotalTimer() {
  updateTotalTimerDisplay();
  totalTimerInterval = setInterval(() => {
    totalTimeLeft--;
    updateTotalTimerDisplay();
    if (totalTimeLeft <= 0) {
      clearInterval(totalTimerInterval);
      clearInterval(timerInterval);
      if (!answered) { answered = true; gameOver(); }
    }
  }, 1000);
}

function updateTotalTimerDisplay() {
  const max = DIFFICULTY_CONFIG[selectedDifficulty].totalTime;
  const pct = (totalTimeLeft / max) * 100;
  const fill = document.getElementById('total-bar-fill');
  fill.style.width = pct + '%';
  fill.style.background = totalTimeLeft <= 15 ? '#ef4444' : totalTimeLeft <= 30 ? '#f97316' : '#22c55e';
  document.getElementById('total-timer-text').innerText = `${totalTimeLeft}s`;
}

function showPenaltyFlash(seconds) {
  const el = document.getElementById('penalty-flash');
  el.innerText = `-${seconds}s`;
  el.classList.remove('hidden', 'flash');
  void el.offsetWidth;
  el.classList.add('flash');
  setTimeout(() => el.classList.add('hidden'), 1000);
}

// ---- UI ----

function updateUI() {
  if (gameMode === 'classic') {
    document.getElementById('lives').innerText = '❤️'.repeat(Math.max(0, lives));
    document.getElementById('timer').innerText = timeLeft;
  }
}

function updateProgress() {
  document.getElementById('progress').style.width = (current / currentQuestions.length * 100) + '%';
}

function updateStreakBadge() {
  const badge = document.getElementById('streak-badge');
  if (streak >= 2) {
    badge.classList.remove('hidden');
    badge.innerText = `🔥 ${streak}`;
    badge.className = `streak-badge${streak >= 5 ? ' hot' : ''} bump`;
    setTimeout(() => badge.classList.remove('bump'), 300);
  } else {
    badge.classList.add('hidden');
  }
}

// ---- End / Game Over ----

function endLevel() {
  clearInterval(timerInterval);
  clearInterval(totalTimerInterval);
  const time = ((Date.now() - startTime) / 1000).toFixed(1);

  document.getElementById('game').classList.add('hidden');
  document.getElementById('end').classList.remove('hidden');
  document.getElementById('timeTaken').innerText = `Tiempo: ${time}s`;
  document.getElementById('end-difficulty').innerText = DIFFICULTY_CONFIG[selectedDifficulty].label;
  document.getElementById('end-mode').innerText = gameMode === 'contrarreloj' ? 'Contrarreloj ⏱' : 'Clásico 🎮';
  document.getElementById('end-streak').innerText = maxStreak >= 3 ? `Mejor racha: ${maxStreak} seguidas 🔥` : '';

  saveScore(parseFloat(time));
  showScores();
}

function gameOver() {
  clearInterval(timerInterval);
  clearInterval(totalTimerInterval);
  document.getElementById('game').classList.add('hidden');
  document.getElementById('gameover').classList.remove('hidden');
  document.getElementById('go-reason').innerText =
    gameMode === 'contrarreloj' ? 'Se acabó el tiempo ⏱' : 'Se acabaron tus vidas';
  document.getElementById('go-streak').innerText =
    maxStreak >= 3 ? `Mejor racha: ${maxStreak} seguidas 🔥` : '';
}

function retryGame() {
  document.getElementById('gameover').classList.add('hidden');
  document.getElementById('start').classList.remove('hidden');
}

function playAgain() {
  document.getElementById('end').classList.add('hidden');
  document.getElementById('start').classList.remove('hidden');
}

// ---- Audio ----

function speakWord(word) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(word);
  u.lang = /[áéíóúüñ¿¡]/i.test(word) ? 'es-ES' : 'en-US';
  window.speechSynthesis.speak(u);
}

// ---- Scores ----

function saveScore(time) {
  try {
    let scores = JSON.parse(localStorage.getItem('scores') || '[]');
    scores.push({ name: nickname, time, difficulty: selectedDifficulty, mode: gameMode, streak: maxStreak });
    scores.sort((a, b) => a.time - b.time);
    localStorage.setItem('scores', JSON.stringify(scores.slice(0, 10)));
  } catch (e) {}
}

function showScores() {
  try {
    const scores = JSON.parse(localStorage.getItem('scores') || '[]');
    const list = document.getElementById('scores');
    list.innerHTML = '';
    scores.forEach((s, idx) => {
      const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}.`;
      const diff = s.difficulty ? ` [${s.difficulty}]` : '';
      const mode = s.mode === 'contrarreloj' ? ' ⏱' : '';
      const li = document.createElement('li');
      li.innerText = `${medal} ${s.name}${diff}${mode} — ${s.time}s`;
      list.appendChild(li);
    });
  } catch (e) {}
}
