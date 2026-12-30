const SUBJECTS=[
{id:"math",name:"Математика",group:"exact",level:"Логика и вычисления",icon:"assets/subjects/math.svg",tint:"#eaf3ff",lessons:[
["Сложение","Сколько будет 7 + 5?",["10","12","13","14"],"12","7 + 5 = 12."],
["Умножение","Сколько будет 6 × 4?",["18","20","24","28"],"24","6 × 4 = 24."],
["Деление","Сколько будет 36 ÷ 6?",["5","6","7","8"],"6","36 ÷ 6 = 6."],
["Дроби","Какая дробь равна половине?",["1/3","1/4","2/4","3/4"],"2/4","2/4 = 1/2."]
]},
{id:"physics",name:"Физика",group:"nature",level:"Силы, энергия и движение",icon:"assets/subjects/physics.svg",tint:"#f0edff",lessons:[
["Скорость","Как найти скорость?",["Путь разделить на время","Время разделить на путь","Массу умножить на путь","Силу разделить на массу"],"Путь разделить на время","Формула скорости: v = s / t."],
["Сила тяжести","Куда направлена сила тяжести?",["Вверх","К центру Земли","В сторону движения","Влево"],"К центру Земли","Сила тяжести направлена к центру Земли."],
["Температура","В каких единицах измеряют температуру в SI?",["Метры","Кельвины","Килограммы","Ньютоны"],"Кельвины","Единица температуры в SI — кельвин."]
]},
{id:"chemistry",name:"Химия",group:"nature",level:"Вещества и реакции",icon:"assets/subjects/chemistry.svg",tint:"#fff1e9",lessons:[
["Вода","Какая формула у воды?",["CO₂","H₂O","O₂","NaCl"],"H₂O","Молекула воды состоит из двух атомов водорода и одного кислорода."],
["Элементы","Как обозначается кислород?",["H","O","C","N"],"O","Химический символ кислорода — O."],
["Смеси","Как можно разделить песок и воду?",["Фильтрованием","Замораживанием","Магнитом","Ничем"],"Фильтрованием","Песок задерживается фильтром."]
]},
{id:"biology",name:"Биология",group:"nature",level:"Живые организмы",icon:"assets/subjects/biology.svg",tint:"#eaf9e9",lessons:[
["Клетка","Какая структура есть у большинства клеток?",["Ядро","Колесо","Крыло","Кристалл"],"Ядро","Ядро хранит наследственную информацию у эукариотических клеток."],
["Растения","Как называется процесс образования питательных веществ на свету?",["Дыхание","Фотосинтез","Испарение","Брожение"],"Фотосинтез","При фотосинтезе растения используют свет, воду и углекислый газ."],
["Органы","Какой орган перекачивает кровь?",["Лёгкие","Печень","Сердце","Желудок"],"Сердце","Сердце перекачивает кровь по сосудам."]
]},
{id:"history",name:"История",group:"human",level:"События и цивилизации",icon:"assets/subjects/history.svg",tint:"#fff5e7",lessons:[
["Древний мир","Как называется цивилизация между Тигром и Евфратом?",["Месопотамия","Скандинавия","Майя","Япония"],"Месопотамия","Месопотамия возникла в междуречье Тигра и Евфрата."],
["Источники","Что является письменным историческим источником?",["Монета","Летопись","Камень","Орудие"],"Летопись","Летопись содержит записи о событиях прошлого."],
["Хронология","Что изучает хронология?",["Карты","Даты и последовательность событий","Растения","Языки"],"Даты и последовательность событий","Хронология помогает расположить события во времени."]
]},
{id:"geography",name:"География",group:"nature",level:"Планета и страны",icon:"assets/subjects/geography.svg",tint:"#e9f8ff",lessons:[
["Материки","Какой материк самый большой?",["Африка","Евразия","Австралия","Антарктида"],"Евразия","Евразия — крупнейший материк Земли."],
["Океаны","Какой океан самый большой?",["Индийский","Атлантический","Тихий","Северный Ледовитый"],"Тихий","Тихий океан — крупнейший океан планеты."],
["Карты","Что показывает масштаб карты?",["Температуру","Соотношение расстояний на карте и местности","Высоту облаков","Скорость ветра"],"Соотношение расстояний на карте и местности","Масштаб показывает, во сколько раз расстояния уменьшены."]
]},
{id:"literature",name:"Литература",group:"human",level:"Книги и творчество",icon:"assets/subjects/literature.svg",tint:"#f8efff",lessons:[
["Жанры","Как называется произведение о вымышленных событиях большого объёма?",["Роман","Загадка","Пословица","Объявление"],"Роман","Роман — крупное повествовательное произведение."],
["Поэзия","Из чего обычно состоит стихотворение?",["Из стихотворных строк","Только из формул","Из таблиц","Из нот"],"Из стихотворных строк","Стихотворение состоит из ритмически организованных строк."],
["Автор","Кто создаёт литературное произведение?",["Читатель","Автор","Редактор сайта","Переводчик всегда"],"Автор","Автор — создатель произведения."]
]},
{id:"informatics",name:"Информатика",group:"tech",level:"Алгоритмы и компьютеры",icon:"assets/subjects/informatics.svg",tint:"#eaf5ff",lessons:[
["Алгоритмы","Что такое алгоритм?",["Случайный набор слов","Последовательность шагов для задачи","Картинка","Компьютерная мышь"],"Последовательность шагов для задачи","Алгоритм — точная последовательность действий."],
["Данные","Что такое бит?",["Единица информации","Вид монитора","Язык программирования","Клавиша"],"Единица информации","Бит — минимальная единица цифровой информации."],
["Интернет","Что такое браузер?",["Программа для просмотра веб-страниц","Антивирусный кабель","Процессор","Файл изображения"],"Программа для просмотра веб-страниц","Браузер открывает и отображает сайты."]
]},
{id:"english",name:"Английский язык",group:"languages",level:"Words and grammar",icon:"assets/subjects/english.svg",tint:"#eef3ff",lessons:[
["Greetings","What does “Hello” mean?",["Пока","Привет","Спасибо","Пожалуйста"],"Привет","Hello означает «Привет»."],
["Vocabulary","What does “Book” mean?",["Стол","Ручка","Книга","Окно"],"Книга","Book — книга."],
["Phrases","Choose the correct translation: “Thank you”.",["Извините","Спасибо","Доброе утро","До встречи"],"Спасибо","Thank you — спасибо."]
]},
{id:"russian",name:"Русский язык",group:"languages",level:"Грамматика и слова",icon:"assets/subjects/russian.svg",tint:"#fff0f0",lessons:[
["Части речи","На какой вопрос отвечает имя существительное?",["Какой?","Что делать?","Кто? Что?","Где?"],"Кто? Что?","Имя существительное обозначает предмет и отвечает на вопросы кто? что?."],
["Глагол","Что обозначает глагол?",["Предмет","Действие или состояние","Признак предмета","Количество"],"Действие или состояние","Глагол обозначает действие или состояние."],
["Орфография","Как правильно написать?",["жыраф","жирав","жираф","жераф"],"жираф","После Ж в этом слове пишется И."]
]},
{id:"uzbek",name:"Узбекский язык",group:"languages",level:"O‘zbek tili",icon:"assets/subjects/uzbek.svg",tint:"#eaf9f5",lessons:[
["Salomlashuv","“Salom” so‘zining ma’nosi nima?",["Xayr","Привет","Rahmat","Kitob"],"Привет","Salom — привет."],
["So‘zlar","“Kitob” nima degani?",["Дом","Вода","Книга","Школа"],"Книга","Kitob — книга."],
["Iboralar","“Rahmat” nimani anglatadi?",["Спасибо","Пожалуйста","Привет","До свидания"],"Спасибо","Rahmat — спасибо."]
]}
];
const KEY="fisher_smart_school_v2";
let data=readData(),filter="all",activeSubject=null,quiz=null,choice=null,toastTimer;
function readData(){try{return Object.assign({xp:0,done:{},terms:[],streak:0,last:null},JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){return {xp:0,done:{},terms:[],streak:0,last:null}}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));renderStats()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function done(id,i){return !!data.done[id+"-"+i]}
function countDone(s){return s.lessons.filter((_,i)=>done(s.id,i)).length}
function card(s){return `<article class="subject-card" data-subject="${s.id}" style="--tint:${s.tint}"><div class="subject-top"><img class="subject-icon" src="${s.icon}" alt=""><div><b>${s.name}</b><small>${s.level}</small></div></div><div class="subject-count"><span>${countDone(s)} / ${s.lessons.length} уроков</span><strong>${Math.round(countDone(s)/s.lessons.length*100)}%</strong></div></article>`}
function renderCards(){document.getElementById("homeSubjects").innerHTML=SUBJECTS.slice(0,6).map(card).join("");renderAll()}
function renderAll(){const list=SUBJECTS.filter(s=>filter==="all"||s.group===filter);document.getElementById("allSubjects").innerHTML=list.map(card).join("");document.querySelectorAll("[data-subject]").forEach(el=>el.onclick=()=>openSubject(el.dataset.subject))}
function openSubject(id){activeSubject=SUBJECTS.find(s=>s.id===id);const s=activeSubject;document.getElementById("lessonPanel").innerHTML=`<div class="lesson-title"><img src="${s.icon}" alt=""><div><h3>${s.name}</h3><p>${s.level} · Учебный маршрут</p></div></div>${s.lessons.map((l,i)=>`<div class="lesson-row"><div class="lesson-no">${done(id,i)?"✓":i+1}</div><div class="lesson-copy"><b>${l[0]}</b><small>${done(id,i)?"Урок завершён":"Короткий тест · 1 задание"}</small></div><button data-start="${i}">${done(id,i)?"Повторить":"Начать"} →</button></div>`).join("")}`;document.querySelectorAll("[data-start]").forEach(b=>b.onclick=()=>startQuiz(id,Number(b.dataset.start)));document.getElementById("lessonPanel").scrollIntoView({behavior:"smooth",block:"nearest"})}
function startQuiz(id,i){const s=SUBJECTS.find(x=>x.id===id),l=s.lessons[i];quiz={id,i,lesson:l,answered:false};choice=null;document.getElementById("quizModal").classList.remove("hidden");drawQuestion()}
function drawQuestion(){const l=quiz.lesson;quiz.answered=false;choice=null;document.getElementById("quizBar").style.width="0%";document.getElementById("quizCount").textContent="1/1";document.getElementById("feedback").textContent="";document.getElementById("quizAction").disabled=true;document.getElementById("quizAction").textContent="Проверить ответ";document.getElementById("quizBody").innerHTML=`<div class="quiz-label">${esc(quiz.lesson[0].toUpperCase())}</div><div class="question">${esc(l[1])}</div><div class="answers">${l[2].map((a,i)=>`<button class="answer" data-choice="${i}">${esc(a)}</button>`).join("")}</div>`;document.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>{if(quiz.answered)return;choice=l[2][Number(b.dataset.choice)];document.querySelectorAll(".answer").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");document.getElementById("quizAction").disabled=false})}
function quizAction(){if(!quiz)return;const l=quiz.lesson,feedback=document.getElementById("feedback");if(!quiz.answered){quiz.answered=true;const good=choice===l[3];if(good){feedback.textContent="Верно! Отличная работа.";feedback.style.color="#159456"}else{feedback.textContent="Правильный ответ: "+l[3];feedback.style.color="#d45e5e"}document.querySelectorAll(".answer").forEach(b=>{const v=l[2][Number(b.dataset.choice)];if(v===l[3])b.classList.add("good");else if(v===choice)b.classList.add("bad")});document.getElementById("quizAction").textContent="Завершить урок";}else finishQuiz()}
function finishQuiz(){const {id,i,lesson}=quiz,k=id+"-"+i,first=!done(id,i);if(first){data.done[k]=true;data.xp+=20;if(!data.terms.some(t=>t.subject===id&&t.term===lesson[3]))data.terms.push({subject:id,term:lesson[3],meaning:lesson[4]});const day=new Date().toISOString().slice(0,10);if(data.last!==day){const y=new Date(Date.now()-86400000).toISOString().slice(0,10);data.streak=data.last===y?data.streak+1:1;data.last=day}}else data.xp+=5;save();document.getElementById("quizBody").innerHTML=`<div class="empty"><img src="assets/fisher.svg" alt=""><h3>Урок завершён!</h3><p>${esc(lesson[4])}</p><h2 class="green">+${first?20:5} XP</h2></div>`;document.getElementById("feedback").textContent="Продолжай учиться — у тебя получается!";document.getElementById("quizAction").textContent="Готово";document.getElementById("quizAction").onclick=closeQuiz;quiz=null;renderCards();renderTerms();toast(first?"Урок пройден! +20 XP":"Повторение завершено")}
function closeQuiz(){document.getElementById("quizModal").classList.add("hidden");document.getElementById("quizAction").onclick=quizAction;renderStats()}
function renderTerms(){const q=(document.getElementById("termSearch")?.value||"").toLowerCase(),f=document.getElementById("termFilter")?.value||"all";const items=data.terms.filter(t=>(f==="all"||f===t.subject)&&(t.term+" "+t.meaning).toLowerCase().includes(q));document.getElementById("termList").innerHTML=items.length?items.map(t=>{const s=SUBJECTS.find(x=>x.id===t.subject);return `<div class="term"><div><b>${esc(t.term)}</b><small>${esc(t.meaning)}</small></div><span>${s.name}</span></div>`}).join(""):`<div class="empty" style="grid-column:1/-1"><img src="assets/fisher.svg" alt=""><h3>Словарь пока пуст</h3><p>Пройди урок, чтобы добавить первые термины.</p></div>`}
function renderStats(){const xp=data.xp||0,lv=Math.floor(xp/100)+1,part=xp%100,lessons=Object.values(data.done).filter(Boolean).length;document.getElementById("xp").textContent=xp;document.getElementById("streak").textContent=data.streak||0;document.getElementById("homeXP").textContent=xp+" XP";document.getElementById("homeLessons").textContent=lessons;document.getElementById("homeTerms").textContent=data.terms.length;document.getElementById("statXP").textContent=xp+" XP";document.getElementById("statLevel").textContent=lv;document.getElementById("statStreak").textContent=(data.streak||0)+" дней";document.getElementById("statLessons").textContent=lessons;document.getElementById("levelLabel").textContent="Уровень "+lv;document.getElementById("levelCount").textContent=part+" / 100 XP";document.getElementById("levelBar").style.width=part+"%"}
function toast(s){const el=document.getElementById("toast");el.textContent=s;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200)}
function page(id){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.page===id));document.getElementById("crumbName").textContent=({dashboard:"Главная",subjects:"Все предметы",dictionary:"Мой словарь",progress:"Мой прогресс"})[id];document.getElementById("sidebar").classList.remove("open");if(id==="dictionary")renderTerms()}
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>page(b.dataset.page));document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>page(b.dataset.open));document.getElementById("menuBtn").onclick=()=>document.getElementById("sidebar").classList.toggle("open");document.getElementById("filters").onclick=e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderAll()};document.getElementById("termSearch").oninput=renderTerms;document.getElementById("termFilter").innerHTML+=SUBJECTS.map(s=>`<option value="${s.id}">${s.name}</option>`).join("");document.getElementById("termFilter").onchange=renderTerms;document.getElementById("quizAction").onclick=quizAction;document.getElementById("closeQuiz").onclick=closeQuiz;renderCards();renderTerms();renderStats();
if("serviceWorker"in navigator&&location.protocol!=="file:")addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
