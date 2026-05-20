const{useState}=React;
const ALL_QUESTIONS=[
{q:"كم عدد أركان الإسلام؟",options:["3","4","5","6"],answer:2,level:"easy"},
{q:"ما هو أول ركن من أركان الإسلام؟",options:["الصلاة","الشهادتان","الزكاة","الصوم"],answer:1,level:"easy"},
{q:"كم عدد سور القرآن الكريم؟",options:["110","114","120","100"],answer:1,level:"easy"},
{q:"ما هي أطول سورة في القرآن الكريم؟",options:["آل عمران","النساء","البقرة","المائدة"],answer:2,level:"easy"},
{q:"في أي شهر نزل القرآن الكريم؟",options:["رجب","شعبان","رمضان","محرم"],answer:2,level:"easy"},
{q:"كم عدد أركان الإيمان؟",options:["4","5","6","7"],answer:2,level:"easy"},
{q:"ما هو اسم والد النبي محمد ﷺ؟",options:["عبدالله","عبدالمطلب","أبو طالب","الحارث"],answer:0,level:"easy"},
{q:"في أي مدينة وُلد النبي محمد ﷺ؟",options:["المدينة","الطائف","مكة المكرمة","جدة"],answer:2,level:"easy"},
{q:"ما هو عدد صلوات الفريضة في اليوم؟",options:["3","4","5","6"],answer:2,level:"easy"},
{q:"ما هي أقصر سورة في القرآن الكريم؟",options:["الناس","الفلق","الكوثر","الإخلاص"],answer:2,level:"easy"},
{q:"ما هو الركن الخامس من أركان الإسلام؟",options:["الزكاة","الصوم","الحج","الجهاد"],answer:2,level:"easy"},
{q:"ما هي أول سورة نزلت من القرآن الكريم؟",options:["الفاتحة","البقرة","العلق","المدثر"],answer:2,level:"easy"},
{q:"كم عدد أسماء الله الحسنى؟",options:["66","77","99","100"],answer:2,level:"easy"},
{q:"ما هي قبلة المسلمين في الصلاة؟",options:["المسجد النبوي","المسجد الأقصى","الكعبة المشرفة","مسجد قباء"],answer:2,level:"easy"},
{q:"كم مرة تُؤدى صلاة الجمعة في الأسبوع؟",options:["مرة","مرتين","ثلاث مرات","أربع مرات"],answer:0,level:"easy"},
{q:"ما هو شهر الصيام عند المسلمين؟",options:["محرم","رجب","شعبان","رمضان"],answer:3,level:"easy"},
{q:"في أي يوم يحتفل المسلمون بعيد الفطر؟",options:["أول رمضان","آخر رمضان","أول شوال","أول ذي الحجة"],answer:2,level:"easy"},
{q:"ما هو اسم أم المؤمنين زوجة النبي ﷺ الأولى؟",options:["عائشة","خديجة","حفصة","زينب"],answer:1,level:"easy"},
{q:"ما هو عدد ركعات صلاة الفجر؟",options:["ركعة","ركعتان","ثلاث","أربع"],answer:1,level:"easy"},
{q:"كم عدد أيام شهر رمضان؟",options:["28","29 أو 30","30 دائماً","31"],answer:1,level:"easy"},
{q:"كم عدد أنبياء الله المذكورين في القرآن؟",options:["20","25","30","35"],answer:1,level:"medium"},
{q:"ما هي السورة التي تعدل ثلث القرآن؟",options:["الفاتحة","الكهف","الإخلاص","يس"],answer:2,level:"medium"},
{q:"كم سنة استغرق نزول القرآن الكريم؟",options:["20 سنة","23 سنة","25 سنة","30 سنة"],answer:1,level:"medium"},
{q:"ما هو اسم الجبل الذي فيه غار حراء؟",options:["جبل عرفات","جبل النور","جبل ثور","جبل أحد"],answer:1,level:"medium"},
{q:"كم عدد الحروف المقطعة في القرآن؟",options:["14","18","22","28"],answer:0,level:"medium"},
{q:"ما هي السورة التي تُسمى قلب القرآن؟",options:["البقرة","الكهف","يس","الرحمن"],answer:2,level:"medium"},
{q:"في أي عام هاجر النبي ﷺ إلى المدينة؟",options:["610م","615م","622م","630م"],answer:2,level:"medium"},
{q:"كم عدد أجزاء القرآن الكريم؟",options:["20","25","30","15"],answer:2,level:"medium"},
{q:"ما هي السورة التي لا تبدأ بالبسملة؟",options:["النمل","التوبة","الأنفال","الحشر"],answer:1,level:"medium"},
{q:"ما هو اسم غار الهجرة؟",options:["غار حراء","غار ثور","غار أحد","غار النور"],answer:1,level:"medium"},
{q:"كم عدد ركعات صلاة العشاء؟",options:["2","3","4","5"],answer:2,level:"medium"},
{q:"ما هي أول معركة في الإسلام؟",options:["أحد","بدر","الخندق","خيبر"],answer:1,level:"medium"},
{q:"ما هو النبي الذي بنى الكعبة؟",options:["نوح","موسى","إبراهيم","يوسف"],answer:2,level:"medium"},
{q:"كم عدد الصحابة الذين شهدوا بدراً؟",options:["200","313","400","500"],answer:1,level:"medium"},
{q:"ما هي السورة التي تُقرأ كل جمعة؟",options:["يس","الكهف","الملك","السجدة"],answer:1,level:"medium"},
{q:"ما هو اسم والد النبي إبراهيم؟",options:["آزر","تارح","ناحور","هاران"],answer:0,level:"medium"},
{q:"ما هو الشهر الذي وُلد فيه النبي ﷺ؟",options:["محرم","صفر","ربيع الأول","رجب"],answer:2,level:"medium"},
{q:"كم عدد آيات سورة الفاتحة؟",options:["5","6","7","8"],answer:2,level:"medium"},
{q:"كم حجة حج النبي ﷺ؟",options:["حجة واحدة","حجتان","ثلاث حجج","لم يحج"],answer:0,level:"medium"},
{q:"ما هي أول سورة كاملة نزلت؟",options:["الفاتحة","العلق","المدثر","المزمل"],answer:0,level:"medium"},
{q:"كم عدد آيات سورة البقرة؟",options:["280","286","290","300"],answer:1,level:"hard"},
{q:"ما هو اسم والدة النبي موسى؟",options:["يوكابد","مريم","آسية","سارة"],answer:0,level:"hard"},
{q:"كم غزوة شارك فيها النبي ﷺ؟",options:["20","25","27","30"],answer:2,level:"hard"},
{q:"ما هي السورة التي فيها آية الكرسي؟",options:["آل عمران","النساء","البقرة","المائدة"],answer:2,level:"hard"},
{q:"في أي سورة ذُكر لفظ الجلالة أكثر؟",options:["البقرة","آل عمران","المائدة","الأنعام"],answer:0,level:"hard"},
{q:"ما هو عدد سجدات التلاوة؟",options:["12","14","15","16"],answer:2,level:"hard"},
{q:"كم سنة دعا نوح قومه؟",options:["500","750","950","700"],answer:2,level:"hard"},
{q:"ما هي آخر سورة نزلت كاملة؟",options:["النصر","المائدة","البراءة","الكوثر"],answer:0,level:"hard"},
{q:"كم عدد آيات سورة يوسف؟",options:["100","111","114","120"],answer:1,level:"hard"},
{q:"من جمع القرآن في عهد أبي بكر؟",options:["علي بن أبي طالب","عمر بن الخطاب","زيد بن ثابت","عثمان بن عفان"],answer:2,level:"hard"},
{q:"كم عدد سور القرآن التي تبدأ بـ (الحمد)؟",options:["2","3","4","5"],answer:3,level:"hard"},
{q:"ما هي السورة التي تحتوي أكبر عدد من الأحكام الفقهية؟",options:["البقرة","النساء","المائدة","الأنعام"],answer:1,level:"hard"},
{q:"في أي سنة فُرض الصيام؟",options:["السنة الأولى","السنة الثانية","السنة الثالثة","السنة الخامسة"],answer:1,level:"hard"},
{q:"ما هو اسم النبي الملقب بـ (ذو الكفل)؟",options:["إدريس","إلياس","حزقيال","اليسع"],answer:2,level:"hard"},
{q:"ما هي السورة التي تكررت فيها (فبأي آلاء ربكما تكذبان)؟",options:["الرحمن","الواقعة","الملك","الحاقة"],answer:0,level:"hard"},
{q:"كم عدد حروف القرآن الكريم تقريباً؟",options:["200,000","323,671","500,000","114,000"],answer:1,level:"hard"},
{q:"كم عدد أبناء النبي ﷺ الذكور؟",options:["2","3","4","5"],answer:1,level:"hard"},
{q:"ما هو اسم جد النبي ﷺ الذي كفله؟",options:["عبدالمطلب","أبو طالب","العباس","حمزة"],answer:0,level:"hard"},
{q:"في أي سنة فُتحت مكة المكرمة؟",options:["السنة السادسة","السنة السابعة","السنة الثامنة","السنة التاسعة"],answer:2,level:"hard"},
{q:"كم عدد الأنبياء من بني إسرائيل في القرآن؟",options:["10","14","17","20"],answer:1,level:"hard"},
];
const LEVELS={easy:{label:"سهل",color:"#10b981",bg:"rgba(16,185,129,.15)",icon:"🟢"},medium:{label:"متوسط",color:"#f59e0b",bg:"rgba(245,158,11,.15)",icon:"🟡"},hard:{label:"صعب",color:"#ef4444",bg:"rgba(239,68,68,.15)",icon:"🔴"}};
const css=`@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap');*{box-sizing:border-box;margin:0;padding:0}body{background:#0f172a}.app{min-height:100vh;background:linear-gradient(160deg,#0f172a,#1e1b4b,#0f172a);font-family:'Tajawal',sans-serif;color:#e2e8f0;direction:rtl;padding:0 0 40px}.opt-btn{width:100%;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.1);border-radius:16px;padding:14px 16px;color:#e2e8f0;cursor:pointer;font-family:inherit;font-size:15px;text-align:right;transition:all .2s;margin-bottom:10px;display:flex;align-items:center;gap:10px}.opt-btn:hover{border-color:#818cf8;background:rgba(129,140,248,.1)}.opt-btn.correct{background:rgba(16,185,129,.2);border-color:#10b981;color:#6ee7b7}.opt-btn.wrong{background:rgba(239,68,68,.15);border-color:#ef4444;color:#fca5a5}.opt-btn:disabled{cursor:default}@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}.fade{animation:fadeUp .4s ease forwards}@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}.shake{animation:shake .4s ease}`;
function shuffle(arr){return[...arr].sort(()=>Math.random()-.5);}
function ProgressBar({current,total}){const pct=(current/total)*100;return React.createElement("div",{style:{background:"rgba(255,255,255,.08)",borderRadius:99,height:6,marginBottom:20}},React.createElement("div",{style:{height:"100%",borderRadius:99,background:"linear-gradient(90deg,#818cf8,#6366f1)",width:pct+"%",transition:"width .4s ease"}}));}
function App(){
const[screen,setScreen]=useState("home");
const[selectedLevel,setSelectedLevel]=useState("all");
const[questions,setQuestions]=useState([]);
const[usedIds,setUsedIds]=useState([]);
const[current,setCurrent]=useState(0);
const[score,setScore]=useState(0);
const[selected,setSelected]=useState(null);
const[answered,setAnswered]=useState(false);
const[streak,setStreak]=useState(0);
const[bestStreak,setBestStreak]=useState(0);
const[wrongAnim,setWrongAnim]=useState(false);
const[highScore,setHighScore]=useState(()=>+(localStorage.getItem("iq_hs")||0));
const[totalPlayed,setTotalPlayed]=useState(()=>+(localStorage.getItem("iq_played")||0));
function getPool(){return selectedLevel==="all"?ALL_QUESTIONS:ALL_QUESTIONS.filter(q=>q.level===selectedLevel);}
function startQuiz(){
const pool=getPool();
const unused=pool.filter(q=>!usedIds.includes(ALL_QUESTIONS.indexOf(q)));
const available=unused.length>=10?unused:pool;
if(available===pool)setUsedIds([]);
const picked=shuffle(available).slice(0,10);
const pickedIndexes=picked.map(q=>ALL_QUESTIONS.indexOf(q));
setUsedIds(prev=>[...new Set([...prev,...pickedIndexes])]);
setQuestions(picked);setCurrent(0);setScore(0);setSelected(null);setAnswered(false);setStreak(0);setBestStreak(0);setScreen("quiz");}
function handleAnswer(idx){if(answered)return;setSelected(idx);setAnswered(true);const correct=idx===questions[current].answer;if(correct){setScore(s=>s+1);setStreak(s=>{const ns=s+1;setBestStreak(b=>Math.max(b,ns));return ns;});}else{setStreak(0);setWrongAnim(true);setTimeout(()=>setWrongAnim(false),400);}}
function next(){if(current+1>=questions.length){const fs=score+(selected===questions[current].answer?1:0);if(fs>highScore){setHighScore(fs);localStorage.setItem("iq_hs",fs);}const p=totalPlayed+1;setTotalPlayed(p);localStorage.setItem("iq_played",p);setScreen("result");}else{setCurrent(c=>c+1);setSelected(null);setAnswered(false);}}
const q=questions[current];
const pct=questions.length?Math.round((score/questions.length)*100):0;
return React.createElement("div",null,
React.createElement("style",null,css),
React.createElement("div",{className:"app"},
React.createElement("div",{style:{maxWidth:430,margin:"0 auto",padding:"0 16px"}},
screen==="home"&&React.createElement("div",{className:"fade"},
React.createElement("div",{style:{textAlign:"center",padding:"50px 0 30px"}},
React.createElement("div",{style:{fontSize:72,marginBottom:12}},"🕌"),
React.createElement("h1",{style:{fontSize:28,fontWeight:900,background:"linear-gradient(135deg,#a5b4fc,#818cf8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}},"مسابقة إسلامية"),
React.createElement("p",{style:{color:"#64748b",fontSize:14,marginTop:8}},"اختبر معلوماتك الإسلامية")),
React.createElement("div",{style:{display:"flex",gap:10,marginBottom:20}},
[{v:highScore>0?highScore+"/10":"-",l:"🏆 أفضل نتيجة",c:"#facc15"},{v:totalPlayed,l:"🎮 مرات اللعب",c:"#818cf8"},{v:ALL_QUESTIONS.length,l:"❓ إجمالي الأسئلة",c:"#10b981"}].map((s,i)=>React.createElement("div",{key:i,style:{flex:1,background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.08)",borderRadius:16,padding:"12px 8px",textAlign:"center"}},React.createElement("div",{style:{fontSize:18,fontWeight:900,color:s.c}},s.v),React.createElement("div",{style:{fontSize:10,color:"#64748b",marginTop:3}},s.l)))),
React.createElement("div",{style:{marginBottom:24}},
React.createElement("div",{style:{fontSize:13,fontWeight:700,color:"#64748b",marginBottom:12}},"اختر المستوى:"),
React.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},
[{id:"all",label:"🎯 الكل",color:"#818cf8",count:ALL_QUESTIONS.length},...Object.entries(LEVELS).map(([id,l])=>({id,label:l.icon+" "+l.label,color:l.color,count:ALL_QUESTIONS.filter(q=>q.level===id).length}))].map(l=>React.createElement("button",{key:l.id,onClick:()=>setSelectedLevel(l.id),style:{padding:"9px 16px",borderRadius:12,border:"1.5px solid "+(selectedLevel===l.id?l.color:"rgba(255,255,255,.1)"),background:selectedLevel===l.id?l.color+"20":"transparent",color:selectedLevel===l.id?l.color:"#64748b",cursor:"pointer",fontFamily:"inherit",fontSize:13,fontWeight:700}},l.label," ",React.createElement("span",{style:{opacity:.6,fontSize:11}},"("+l.count+")"))))),
React.createElement("div",{style:{display:"flex",gap:10,marginBottom:30}},
Object.entries(LEVELS).map(([id,l])=>React.createElement("div",{key:id,style:{flex:1,background:l.bg,border:"1px solid "+l.color+"30",borderRadius:14,padding:"12px 8px",textAlign:"center"}},React.createElement("div",{style:{fontSize:20}},l.icon),React.createElement("div",{style:{fontSize:12,fontWeight:700,color:l.color,marginTop:4}},l.label),React.createElement("div",{style:{fontSize:11,color:"#64748b",marginTop:2}},ALL_QUESTIONS.filter(q=>q.level===id).length+" سؤال")))),
React.createElement("button",{onClick:startQuiz,style:{width:"100%",background:"linear-gradient(135deg,#6366f1,#818cf8)",border:"none",borderRadius:18,padding:"16px",color:"#fff",fontFamily:"inherit",fontSize:17,fontWeight:900,cursor:"pointer",boxShadow:"0 8px 24px rgba(99,102,241,.4)"}},"🚀 ابدأ المسابقة")),
screen==="quiz"&&q&&React.createElement("div",null,
React.createElement("div",{style:{padding:"20px 0 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}},
React.createElement("button",{onClick:()=>setScreen("home"),style:{background:"rgba(255,255,255,.08)",border:"none",borderRadius:10,padding:"6px 12px",color:"#94a3b8",cursor:"pointer",fontFamily:"inherit",fontSize:13}},"← رجوع"),
React.createElement("div",{style:{display:"flex",gap:10,alignItems:"center"}},
streak>=2&&React.createElement("span",{style:{fontSize:12,color:"#f59e0b",fontWeight:700}},"🔥 "+streak+" متتالي"),
React.createElement("span",{style:{background:"rgba(255,255,255,.08)",borderRadius:10,padding:"5px 12px",fontSize:13,fontWeight:700}},score+" ✅"))),
React.createElement(ProgressBar,{current:current,total:questions.length}),
React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}},
React.createElement("span",{style:{fontSize:12,color:"#64748b"}},"سؤال "+(current+1)+" من "+questions.length),
React.createElement("span",{style:{padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700,background:LEVELS[q.level].bg,color:LEVELS[q.level].color}},LEVELS[q.level].icon+" "+LEVELS[q.level].label)),
React.createElement("div",{className:"fade "+(wrongAnim?"shake":""),style:{background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.08)",borderRadius:20,padding:"22px 18px",marginBottom:24,minHeight:100,display:"flex",alignItems:"center"}},
React.createElement("p",{style:{fontSize:18,fontWeight:800,lineHeight:1.6,textAlign:"center",width:"100%"}},q.q)),
React.createElement("div",{className:"fade"},
q.options.map((opt,i)=>{let cls="opt-btn";if(answered){if(i===q.answer)cls+=" correct";else if(i===selected&&selected!==q.answer)cls+=" wrong";}return React.createElement("button",{key:i,className:cls,onClick:()=>handleAnswer(i),disabled:answered},React.createElement("span",{style:{width:28,height:28,borderRadius:8,background:"rgba(255,255,255,.08)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:800,flexShrink:0}},["أ","ب","ج","د"][i]),opt,answered&&i===q.answer&&React.createElement("span",{style:{marginRight:"auto"}},"✅"),answered&&i===selected&&selected!==q.answer&&React.createElement("span",{style:{marginRight:"auto"}},"❌"));})),
answered&&React.createElement("button",{onClick:next,style:{width:"100%",marginTop:8,background:"linear-gradient(135deg,#6366f1,#818cf8)",border:"none",borderRadius:16,padding:"14px",color:"#fff",fontFamily:"inherit",fontSize:16,fontWeight:800,cursor:"pointer",boxShadow:"0 6px 20px rgba(99,102,241,.4)"}},current+1>=questions.length?"🏁 عرض النتيجة":"التالي ←")),
screen==="result"&&React.createElement("div",{className:"fade",style:{textAlign:"center",padding:"40px 0"}},
React.createElement("div",{style:{fontSize:80,marginBottom:16}},pct>=80?"🏆":pct>=60?"🥈":pct>=40?"🥉":"📚"),
React.createElement("h2",{style:{fontSize:26,fontWeight:900,marginBottom:8}},pct>=80?"ممتاز! 🌟":pct>=60?"جيد جداً 👍":pct>=40?"جيد، استمر 💪":"تحتاج مراجعة 📖"),
React.createElement("div",{style:{fontSize:56,fontWeight:900,background:"linear-gradient(135deg,#a5b4fc,#818cf8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",margin:"16px 0"}},score+"/"+questions.length),
React.createElement("div",{style:{display:"flex",gap:10,marginBottom:16}},
[{v:pct+"%",l:"النسبة",c:"#818cf8"},{v:bestStreak+"🔥",l:"أطول سلسلة",c:"#f59e0b"},{v:highScore+"/10",l:"أفضل نتيجة",c:"#10b981"}].map((s,i)=>React.createElement("div",{key:i,style:{flex:1,background:"rgba(255,255,255,.05)",borderRadius:16,padding:"14px 8px"}},React.createElement("div",{style:{fontSize:20,fontWeight:900,color:s.c}},s.v),React.createElement("div",{style:{fontSize:11,color:"#64748b",marginTop:4}},s.l)))),
React.createElement("div",{style:{background:"rgba(129,140,248,.1)",border:"1px solid rgba(129,140,248,.2)",borderRadius:14,padding:"10px 14px",marginBottom:20,fontSize:13,color:"#a5b4fc"}},"🔀 الجولة القادمة ستحتوي على أسئلة مختلفة!"),
React.createElement("div",{style:{display:"flex",gap:10}},
React.createElement("button",{onClick:startQuiz,style:{flex:1,background:"linear-gradient(135deg,#6366f1,#818cf8)",border:"none",borderRadius:16,padding:"14px",color:"#fff",fontFamily:"inherit",fontSize:15,fontWeight:800,cursor:"pointer"}},"🔄 جولة جديدة"),
React.createElement("button",{onClick:()=>setScreen("home"),style:{flex:1,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.1)",borderRadius:16,padding:"14px",color:"#e2e8f0",fontFamily:"inherit",fontSize:15,fontWeight:800,cursor:"pointer"}},"🏠 الرئيسية"))))));}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
