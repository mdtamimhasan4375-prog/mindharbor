"use strict";
/* MindHarbor — mental health therapy platform, Dhanmondi Dhaka + video across Bangladesh.
   All state lives in this browser under mh_ keys. Passwords are kept only as salted SHA-256 hashes. */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const taka=n=>"৳"+Number(n).toLocaleString("en-IN");
const store={get(k,d){try{const v=localStorage.getItem("mh_"+k);return v?JSON.parse(v):d}catch(e){return d}},
set(k,v){localStorage.setItem("mh_"+k,JSON.stringify(v))}};
const qs=new URLSearchParams(location.search);
function toast(msg,ok){const t=document.createElement("div");t.className="toast"+(ok?" ok":"");t.textContent=msg;
$("#toast-root").appendChild(t);setTimeout(()=>t.remove(),3800);}
const stars=r=>"★".repeat(Math.round(r))+"☆".repeat(5-Math.round(r));

const IMG={hero:"images/hero.jpg",room:"images/room.jpg",video:"images/video.jpg",family:"images/family.jpg",
group:"images/group.jpg",meditation:"images/meditation.jpg",journal:"images/journal.jpg",teen:"images/teen.jpg",
mother:"images/mother.jpg",breathing:"images/breathing.jpg"};

const SERVICES=[
{id:"anxiety",name:"Anxiety Therapy",cat:"Individual",price:1800,dur:50,rating:4.9,reviews:412,img:IMG.breathing,formats:["In-person","Video"],
desc:"For racing thoughts, constant worry, panic and the feeling that your mind never switches off. We map your anxiety cycle together and build practical tools you can use in the middle of a busy Dhaka day.",
expect:["A gentle first conversation about what anxiety looks like for you","A personalised plan using CBT and grounding skills","Weekly practice between sessions, reviewed together","Progress check-ins every fourth session"]},
{id:"depression",name:"Depression Therapy",cat:"Individual",price:1800,dur:50,rating:4.8,reviews:386,img:IMG.meditation,formats:["In-person","Video"],
desc:"When getting out of bed, enjoying food or replying to messages feels impossibly heavy. Therapy here moves at your pace, rebuilding routine, connection and small sources of meaning.",
expect:["Understanding your low mood without judgement","Behavioural activation in small, doable steps","Work on harsh self-talk and hopeless thoughts","A relapse-prevention plan you keep"]},
{id:"couples",name:"Couples Therapy",cat:"Relationships",price:2600,dur:75,rating:4.9,reviews:298,img:IMG.family,formats:["In-person","Video"],
desc:"For partners stuck in the same argument, drifting apart, or rebuilding trust after a rupture. Both voices get equal space, in Bangla, English or a mix of the two.",
expect:["A joint first session plus short individual check-ins","Mapping your conflict cycle, not blaming a person","Communication practice you can use at home","Clear agreements reviewed each month"]},
{id:"family",name:"Family Therapy",cat:"Relationships",price:2800,dur:80,rating:4.8,reviews:204,img:IMG.family,formats:["In-person"],
desc:"Generational expectations, in-law tension, parenting disagreements — families carry a lot quietly. We help everyone be heard and find arrangements that respect both elders and the younger generation.",
expect:["Sessions with the members who matter most to the issue","Respectful turn-taking, guided by your therapist","Practical agreements on roles, money and boundaries","Follow-up review after six sessions"]},
{id:"teen",name:"Teen Therapy (13–19)",cat:"Young People",price:1600,dur:50,rating:4.9,reviews:231,img:IMG.teen,formats:["In-person","Video"],
desc:"Exam pressure, friendships, social media, identity and mood — teenagers get a confidential space that is theirs, with parents kept appropriately in the loop.",
expect:["A first meeting with parents, then teen-led sessions","Confidentiality explained clearly to everyone","Skills for stress, sleep and phone habits","School liaison only with consent"]},
{id:"trauma",name:"Trauma & PTSD Therapy",cat:"Individual",price:2200,dur:60,rating:4.9,reviews:176,img:IMG.room,formats:["In-person","Video"],
desc:"For experiences that still feel present — accidents, loss, violence or long-term stress. Trauma-informed, paced carefully, and never forcing you to retell more than you are ready for.",
expect:["Safety and stabilisation before any processing","Grounding skills for flashbacks and nightmares","Evidence-based trauma processing when you are ready","A written coping plan for difficult days"]},
{id:"grief",name:"Grief & Loss Counselling",cat:"Individual",price:1700,dur:50,rating:4.9,reviews:143,img:IMG.journal,formats:["In-person","Video"],
desc:"Losing a parent, partner, child or a future you had imagined. Grief has no timetable; we make room for it and help you carry the loss into a life that still holds meaning.",
expect:["Space to speak about the person you lost","Understanding grief waves and anniversaries","Rituals and remembrance that fit your faith and family","Support for returning to work and daily life"]},
{id:"burnout",name:"Stress & Burnout Recovery",cat:"Work & Life",price:1800,dur:50,rating:4.8,reviews:267,img:IMG.video,formats:["In-person","Video"],
desc:"For professionals, doctors, founders and caregivers running on empty. We look at workload, boundaries, sleep and the beliefs that make rest feel like failure.",
expect:["A burnout profile across energy, mood and body","Boundary scripts for managers and family","Sleep and recovery routine design","A sustainable weekly rhythm plan"]},
{id:"ocd",name:"OCD Therapy (ERP)",cat:"Individual",price:2100,dur:60,rating:4.8,reviews:121,img:IMG.room,formats:["In-person","Video"],
desc:"Intrusive thoughts, checking, washing, reassurance-seeking and religious scrupulosity. Exposure and response prevention, delivered kindly and at a pace you agree to.",
expect:["Mapping obsessions and compulsions without shame","A graded exposure hierarchy built together","Support between sessions during hard weeks","Family guidance on reducing reassurance loops"]},
{id:"sleep",name:"Sleep Therapy (CBT-I)",cat:"Work & Life",price:1700,dur:50,rating:4.8,reviews:158,img:IMG.meditation,formats:["Video","In-person"],
desc:"Falling asleep at 3am, waking unrefreshed, depending on sleeping pills. CBT-I is the first-line treatment for insomnia and works without new medication.",
expect:["A two-week sleep diary reviewed together","Stimulus control and wind-down routines","Working with racing night-time thoughts","Tapering support alongside your prescriber"]},
{id:"addiction",name:"Addiction Support Therapy",cat:"Individual",price:1900,dur:50,rating:4.7,reviews:98,img:IMG.breathing,formats:["In-person","Video"],
desc:"Alcohol, substances, gambling, gaming or pornography use that has started to cost you. Non-judgemental, practical support for cutting down or stopping, with relapse planning.",
expect:["An honest, shame-free assessment of use patterns","Trigger mapping and urge-surfing skills","A relapse prevention and safety plan","Family sessions available if you wish"]},
{id:"postpartum",name:"Postpartum & New Parent Support",cat:"Young People",price:1700,dur:50,rating:4.9,reviews:187,img:IMG.mother,formats:["Video","In-person"],
desc:"The fourth trimester is beautiful and brutal. Support for postnatal depression and anxiety, birth trauma, feeding stress and the identity shift of becoming a parent. Babies welcome in session.",
expect:["Screening and support for mood and anxiety","Birth story processing at your pace","Partner and family involvement if helpful","Video sessions that fit around feeding and naps"]},
{id:"child",name:"Child Psychology (5–12)",cat:"Young People",price:1800,dur:50,rating:4.9,reviews:219,img:IMG.teen,formats:["In-person"],
desc:"Big feelings, school refusal, attention difficulties, bedwetting, shyness or behaviour changes. Play-based sessions for children, with structured guidance for parents.",
expect:["A parent consultation before child sessions begin","Play and activity-based therapy for your child","A home and school behaviour plan","Progress review with parents every month"]},
{id:"eap",name:"Workplace EAP & Team Wellbeing",cat:"Work & Life",price:45000,dur:60,rating:4.8,reviews:64,img:IMG.group,formats:["In-person","Video"],
desc:"Confidential counselling hours, manager training and wellbeing workshops for companies in Dhaka and beyond. Monthly anonymised utilisation reporting for HR.",
expect:["A needs assessment with your HR team","Confidential employee counselling hours","Manager mental-health training sessions","Quarterly anonymised wellbeing reports"]},
{id:"online",name:"Online Therapy (Video)",cat:"Individual",price:1500,dur:50,rating:4.8,reviews:524,img:IMG.video,formats:["Video"],
desc:"The same qualified therapists, from your home anywhere in Bangladesh — Chattogram to Sylhet to a village with a decent connection. Secure video, Bangla or English.",
expect:["A secure video link sent before each session","The same therapist each week, wherever you are","Works on a phone with a mobile data connection","Evening slots for working clients"]},
{id:"psychiatry",name:"Psychiatry Consultation",cat:"Assessment",price:2500,dur:45,rating:4.8,reviews:176,img:IMG.room,formats:["In-person","Video"],
desc:"A consultant psychiatrist reviews diagnosis and medication, explains options in plain language, and coordinates with your therapist so care stays joined up.",
expect:["A full psychiatric history and review","Medication options explained with pros and cons","A written treatment summary for you","Coordination with your therapist or GP"]},
{id:"group",name:"Group Therapy",cat:"Relationships",price:900,dur:90,rating:4.8,reviews:132,img:IMG.group,formats:["In-person","Video"],
desc:"Small, therapist-led groups where you discover you are not the only one. Anxiety skills, grief circle, new mothers and more — see the Groups page for current circles.",
expect:["A short screening call before joining","6–8 members, same people each week","Confidentiality agreed by the whole group","Skills practice plus shared experience"]},
{id:"assessment",name:"Psychological Assessment",cat:"Assessment",price:12000,dur:120,rating:4.9,reviews:87,img:IMG.journal,formats:["In-person"],
desc:"Structured assessment for ADHD, autism, learning difficulties and cognitive concerns, with a clear written report and recommendations for school, university or work.",
expect:["An intake interview and history taking","Standardised tests across two sittings","A detailed written report in plain language","A feedback session to walk through findings"]}
];

const THERAPISTS=[
{id:"farhana",name:"Dr. Farhana Rahman",role:"Clinical Psychologist",qual:"MPhil Clinical Psychology, University of Dhaka; 12 years practice",spec:["Anxiety","Depression","Trauma & PTSD"],lang:["Bangla","English"],formats:["In-person","Video"],fee:2200,rating:4.9,reviews:486,years:12,img:"images/portrait-w1.jpg",pos:"50% 20%",
bio:"Farhana founded MindHarbor after a decade in hospital and university clinics. She works with anxiety, depression and trauma using CBT and compassion-focused therapy, and believes therapy should feel like a conversation, not an examination."},
{id:"arif",name:"Arif Chowdhury",role:"Counselling Psychologist",qual:"MSc Counselling Psychology; BACP-registered training pathway",spec:["Couples","Family","Stress & Burnout"],lang:["Bangla","English"],formats:["In-person","Video"],fee:2000,rating:4.8,reviews:342,years:9,img:"images/portrait-m1.jpg",pos:"50% 25%",
bio:"Arif helps couples and families untangle the arguments underneath the arguments. His sessions are structured, warm and practical, with small experiments to try between meetings."},
{id:"nusrat",name:"Nusrat Jahan",role:"Child & Adolescent Psychologist",qual:"MS Child Psychology; certified play therapist",spec:["Teen","Child Psychology","Family"],lang:["Bangla","English"],formats:["In-person"],fee:1800,rating:4.9,reviews:391,years:8,img:"images/portrait-w2.jpg",pos:"50% 20%",
bio:"Nusrat has spent eight years in schools and clinics across Dhaka helping children and teenagers with anxiety, attention and big feelings. Parents describe her feedback sessions as the first time things finally made sense."},
{id:"tanvir",name:"Tanvir Ahmed",role:"Clinical Psychologist",qual:"MPhil Clinical Psychology; ERP specialist training",spec:["OCD","Anxiety","Sleep"],lang:["Bangla","English"],formats:["In-person","Video"],fee:2100,rating:4.8,reviews:268,years:10,img:"images/portrait-m2.jpg",pos:"50% 25%",
bio:"Tanvir specialises in OCD and insomnia, the two conditions where the right protocol changes everything. Expect clear structure, honest timelines and a lot of encouragement during exposure work."},
{id:"sharmin",name:"Sharmin Akter",role:"Psychotherapist",qual:"MA Psychotherapy; perinatal mental health certificate",spec:["Postpartum","Grief & Loss","Depression"],lang:["Bangla"],formats:["Video","In-person"],fee:1700,rating:4.9,reviews:305,years:7,img:"images/portrait-w1.jpg",pos:"50% 55%",
bio:"Sharmin supports new mothers and grieving families with a gentle, unhurried style. Her video sessions are designed around real life with a baby — feeding, rocking and pausing are all welcome."},
{id:"rakib",name:"Rakibul Hasan",role:"Addiction & Recovery Counsellor",qual:"MSc Psychology; addiction counselling diploma",spec:["Addiction Support","Stress & Burnout","Anxiety"],lang:["Bangla","English"],formats:["In-person","Video"],fee:1900,rating:4.7,reviews:194,years:8,img:"images/portrait-m1.jpg",pos:"50% 60%",
bio:"Rakib works with people who want to change their relationship with alcohol, substances, gambling or gaming. No lectures, no shame — just a clear plan and steady accountability."},
{id:"priya",name:"Priya Das",role:"Clinical Psychologist",qual:"MPhil Clinical Psychology; trauma-focused CBT trained",spec:["Trauma & PTSD","Anxiety","Depression"],lang:["Bangla","English"],formats:["Video","In-person"],fee:2000,rating:4.9,reviews:357,years:11,img:"images/portrait-w2.jpg",pos:"50% 55%",
bio:"Priya has supported survivors of accidents, violence and loss for over a decade. Her trauma work is paced and consent-led: you always know what happens next, and you can always pause."},
{id:"imran",name:"Dr. Imran Kabir",role:"Consultant Psychiatrist",qual:"MBBS, MD Psychiatry; consultant psychiatrist",spec:["Psychiatry","Depression","Sleep"],lang:["Bangla","English"],formats:["In-person","Video"],fee:2500,rating:4.8,reviews:229,years:14,img:"images/portrait-m2.jpg",pos:"50% 60%",
bio:"Dr. Imran leads our psychiatry service, reviewing diagnosis and medication in plain language. He coordinates closely with MindHarbor therapists so medication and therapy pull in the same direction."},
{id:"maliha",name:"Maliha Siddiqua",role:"Counselling Psychologist",qual:"MSc Counselling Psychology; group facilitation training",spec:["Group Therapy","Stress & Burnout","Couples"],lang:["Bangla","English"],formats:["In-person","Video"],fee:1600,rating:4.8,reviews:176,years:6,img:"images/portrait-w1.jpg",pos:"50% 80%",
bio:"Maliha runs MindHarbor's therapy groups and workshops, and sees individuals for burnout and life transitions. Her groups are known for being structured, kind and quietly funny."}
];

const GROUPS=[
{id:"anxiety-skills",name:"Calm Mind: Anxiety Skills Group",facilitator:"Maliha Siddiqua",when:"Saturdays 4:00–5:30 PM",startOffset:5,weeks:8,price:900,seats:8,img:IMG.breathing,format:"In-person, Dhanmondi",
desc:"Eight weeks of practical anxiety skills — understanding the alarm system, exposure basics, sleep and worry time — practised with people who get it."},
{id:"grief-circle",name:"Grief Circle",facilitator:"Sharmin Akter",when:"Wednesdays 6:00–7:30 PM",startOffset:3,weeks:6,price:800,seats:7,img:IMG.journal,format:"In-person, Dhanmondi",
desc:"A small, gentle circle for anyone carrying a loss. Share as much or as little as you wish; listening is participation too."},
{id:"new-mothers",name:"New Mothers Circle",facilitator:"Sharmin Akter",when:"Mondays 11:00 AM–12:00 PM",startOffset:4,weeks:6,price:700,seats:8,img:IMG.mother,format:"Video (babies welcome)",
desc:"Honest conversation about mood, sleep, feeding and identity in the first year. Cameras on or off, babies feeding or sleeping — all welcome."},
{id:"burnout-reset",name:"Burnout Reset Workshop",facilitator:"Arif Chowdhury",when:"Fridays 5:00–6:30 PM",startOffset:6,weeks:4,price:1200,seats:12,img:IMG.group,format:"In-person, Dhanmondi",
desc:"A four-week working group for professionals: energy audit, boundary scripts, recovery routines and a sustainable weekly rhythm."},
{id:"teen-confidence",name:"Teen Confidence Lab (14–18)",facilitator:"Nusrat Jahan",when:"Saturdays 11:00 AM–12:30 PM",startOffset:7,weeks:6,price:850,seats:8,img:IMG.teen,format:"In-person, Dhanmondi",
desc:"Social confidence, exam stress and phone habits, explored through activities and discussion — never lectures. Parent briefing included."},
{id:"couples-communication",name:"Couples Communication Intensive",facilitator:"Arif Chowdhury",when:"Alternate Sundays 10:00 AM–1:00 PM",startOffset:9,weeks:3,price:3500,seats:6,img:IMG.family,format:"In-person, Dhanmondi",
desc:"Three Sunday-morning intensives for up to six couples: conflict cycles, repair conversations and agreements that hold at home. Price per couple."}
];

const ARTICLES=[
{id:"first-session",title:"What actually happens in a first therapy session?",cat:"Getting Started",read:5,img:IMG.room,author:"Dr. Farhana Rahman",
body:["Most people arrive at their first session with two worries: that they will cry, and that they will not know what to say. Both are completely fine. Your therapist's job in session one is not to fix anything — it is to understand your story, what brought you here now, and what 'better' would look like for you.",
"You will talk about what has been happening, a little about your background, sleep, health and support system, and what you have already tried. Your therapist will explain confidentiality and its limits, how often sessions usually happen, and what approach they suggest.",
"You do not need a polished story or the 'right' words. Many clients start with 'I don't even know where to start' — that is a perfectly good place to start. By the end of the hour you should leave with a shared understanding and a rough plan, not a label."]},
{id:"anxiety-body",title:"Why anxiety lives in the body, not just the mind",cat:"Anxiety",read:6,img:IMG.breathing,author:"Tanvir Ahmed",
body:["A racing heart before a presentation, a tight chest in traffic, a stomach that drops when the phone rings — anxiety is a body alarm before it is a thought. The alarm evolved to keep us alive; in modern Dhaka life it fires for emails, exams and family expectations.",
"Because the alarm is physical, purely logical reassurance rarely switches it off. Slow breathing with a longer out-breath, grounding through the senses, regular sleep and movement all speak the body's language directly.",
"In therapy we pair these body skills with work on the thoughts that keep retriggering the alarm. Neither half alone is as powerful as both together — which is why your plan will probably include a breathing practice and a thought record."]},
{id:"sleep-dhaka",title:"Sleeping badly in a city that never quiets down",cat:"Sleep",read:5,img:IMG.meditation,author:"Tanvir Ahmed",
body:["Generators, traffic, a neighbour's wedding speaker at midnight — Dhaka is not designed for sleep. But the biggest sleep thief is usually not noise; it is the mind rehearsing tomorrow at 2am.",
"CBT-I, the gold-standard insomnia treatment, works on the habits and thoughts around sleep rather than adding medication. A fixed wake time, getting out of bed when wide awake, and a wind-down hour without screens do more than most people expect.",
"If you have relied on sleeping pills for months, do not stop suddenly — talk to a psychiatrist about tapering while you build new sleep skills. Most clients see real change within four to six weeks."]},
{id:"couples-cycle",title:"The argument underneath the argument",cat:"Relationships",read:7,img:IMG.family,author:"Arif Chowdhury",
body:["Couples rarely fight about the dishes. They fight about feeling unheard, unimportant or alone — the dishes are just where it surfaces. In couples therapy we call this the cycle: one partner pursues, the other withdraws, both end up feeling worse.",
"Once you can see the cycle as the shared enemy, the conversation changes. Instead of 'you never listen', it becomes 'when I feel unheard I raise my voice, and then you shut down, and then I feel even more alone.'",
"That shift sounds small and changes everything. It is the foundation of the communication work we do with couples at MindHarbor, in Bangla, English or the mix most couples actually speak at home."]},
{id:"teen-exams",title:"Exam season without the meltdown: a guide for parents of teens",cat:"Young People",read:6,img:IMG.teen,author:"Nusrat Jahan",
body:["Board exams carry the weight of family hopes, and teenagers feel every gram of it. Anxiety before exams is normal; panic, sleeplessness for weeks, or refusing school are signs your teen needs more support.",
"The most protective things parents can do are unglamorous: guard sleep, keep meals regular, limit late-night phone scrolling, and praise effort and strategy rather than only results. Comparisons with cousins help no one.",
"If your teenager has stopped enjoying everything, is withdrawing from friends, or talks about being a burden, please reach out early. Teen therapy works best before crisis, not only during it."]},
{id:"postpartum",title:"The fourth trimester: when new motherhood feels heavy",cat:"New Parents",read:6,img:IMG.mother,author:"Sharmin Akter",
body:["Everyone asks about the baby. Fewer people ask how the mother is sleeping, eating, or feeling when the visitors leave. Postnatal depression and anxiety affect roughly one in five new mothers — and they are treatable.",
"Warning signs include persistent low mood or tearfulness beyond two weeks, constant worry that something will happen to the baby, inability to sleep even when the baby sleeps, and feeling detached or guilty most of the day.",
"Support can be practical and emotional: protected sleep shifts, fewer visitors, and a therapist who understands this season. Our New Mothers Circle and one-to-one video sessions are built around feeding and naps, not against them."]},
{id:"burnout-signs",title:"Burnout is not laziness: reading the early signs",cat:"Work & Life",read:5,img:IMG.video,author:"Maliha Siddiqua",
body:["Burnout rarely arrives as a collapse. It creeps: Sunday dread, irritability with people you love, cynicism about work you once cared about, and a tiredness that weekends no longer fix.",
"High achievers are often the last to notice, because pushing through has always worked before. The body eventually sends the invoice — headaches, gut problems, frequent illness, or a flatness that feels like depression.",
"Recovery is not a holiday; it is a redesign. Workload, boundaries, recovery rituals and the beliefs that equate rest with failure all need attention. That redesign is exactly what our burnout therapy and workshop are built for."]},
{id:"grief-waves",title:"Grief comes in waves, and that is not a setback",cat:"Grief",read:5,img:IMG.journal,author:"Sharmin Akter",
body:["Many grieving people panic when, months after a loss, a song or a smell knocks them flat again. They assume they are 'back to square one'. In reality, grief moves in waves, and a wave is not the whole ocean.",
"Over time, for most people, the waves come less often and knock less hard, and life slowly grows around the loss. The loss does not shrink; your life expands to hold it.",
"If grief is keeping you from work, relationships or basic care many months on, or if you are having thoughts of harming yourself, please seek support promptly. Our Grief Circle and individual counselling are here for exactly this."]}
];

const SEED_REVIEWS=[
{name:"Rahima S.",area:"Dhanmondi",service:"Anxiety Therapy",rating:5,date:"2 weeks ago",text:"I had put off therapy for three years because I thought I would be judged. Dr. Farhana made it feel like talking to a wise elder sister. My panic in traffic has almost gone."},
{name:"Shakil H.",area:"Uttara (video)",service:"Online Therapy",rating:5,date:"1 month ago",text:"Video sessions from home after office hours. Tanvir sir gave me a clear plan for my OCD checking and checked in during the hard weeks. Worth every taka."},
{name:"Farhana & Imran",area:"Mirpur",service:"Couples Therapy",rating:5,date:"3 weeks ago",text:"We came in barely speaking. Arif bhai never took sides and taught us how our arguments actually work. Six sessions in, home feels calm again."},
{name:"Anonymous",area:"Chattogram (video)",service:"Depression Therapy",rating:4,date:"2 months ago",text:"Slow, steady progress. Some weeks were hard, but I am back at work and enjoying food again. The sliding-scale fee made it possible for me to continue."},
{name:"Mrs. Chowdhury",area:"Banani",service:"Child Psychology",rating:5,date:"1 month ago",text:"Nusrat apa understood my son in a way his school never did. The parent feedback sessions alone were worth it. He runs into the centre happily now."},
{name:"Tanisha R.",area:"Sylhet (video)",service:"Postpartum Support",rating:5,date:"2 weeks ago",text:"Sharmin apa did sessions while my baby fed and slept on me. I stopped feeling like a bad mother and started feeling like a tired, normal one. That changed everything."},
{name:"Arman K.",area:"Mohammadpur",service:"Sleep Therapy",rating:5,date:"3 months ago",text:"After two years of sleeping pills I now sleep through most nights. The sleep diary felt tedious at first; by week four I understood why."},
{name:"Nabila T.",area:"Gulshan",service:"Group Therapy",rating:4,date:"1 month ago",text:"The anxiety skills group was the first place I said my fears out loud and heard 'me too' from six people. Maliha apa keeps it structured and kind."},
{name:"Hasan M.",area:"Khulna (video)",service:"Addiction Support",rating:5,date:"2 months ago",text:"No lectures, no shame. Rakib bhai helped me build a plan I could actually follow. Four months sober and counting."}
];

const PACKS=[
{id:"pack4",name:"4-Session Pack",price:6400,was:7200,note:"Four 50-minute individual sessions, valid 3 months. Save ৳800."},
{id:"pack8",name:"8-Session Pack",price:12000,was:14400,note:"Eight 50-minute individual sessions, valid 6 months. Save ৳2,400."},
{id:"pack12",name:"12-Session Pack",price:16800,was:21600,note:"Twelve 50-minute individual sessions, valid 9 months. Save ৳4,800."},
{id:"monthly",name:"MindHarbor Monthly",price:5900,was:7200,note:"4 sessions a month plus messaging check-ins between sessions. Pause anytime."},
{id:"couples-pack",name:"Couples 6-Session Pack",price:13800,was:15600,note:"Six 75-minute couples sessions, valid 4 months. Save ৳1,800."},
{id:"student",name:"Student Plan",price:1100,was:1500,note:"Per-session rate for students with a valid ID, video sessions, weekday daytime."}
];
const PROMOS={HARBOR10:{off:.10,label:"10% off applied"},FIRSTSTEP:{off:.15,label:"15% first-step discount applied"},STUDENT15:{off:.15,label:"15% student discount applied"}};
const CONTACT={phone:"09612-345678",phoneHref:"tel:+8809612345678",mobile:"+880 1712-345678",email:"care@mindharbor.com.bd",
address:"House 12, Road 5, Dhanmondi, Dhaka 1205",hours:"Sat–Thu 9:00 AM – 9:00 PM · Fri 3:00 – 9:00 PM"};

/* ---------- accounts ---------- */
const users=()=>store.get("users",[]);
const saveUsers=u=>store.set("users",u);
const session=()=>store.get("session",null);
const currentUser=()=>{const s=session();return s?users().find(u=>u.email===s.email)||null:null;};
async function hashPw(password,salt){
  const data=new TextEncoder().encode(salt+":"+password);
  const buf=await crypto.subtle.digest("SHA-256",data);
  return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
}
const newSalt=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,"0")).join("");
function requireLogin(next){
  if(currentUser())return true;
  toast("Please sign in first — it takes a minute.");
  location.href="login.html?next="+encodeURIComponent(next||location.pathname.split("/").pop()+location.search);
  return false;
}
const favs=kind=>store.get("fav_"+kind,[]);
function toggleFav(kind,id,btn){
  let f=favs(kind);const on=f.includes(id);
  f=on?f.filter(x=>x!==id):[...f,id];store.set("fav_"+kind,f);
  if(btn){btn.classList.toggle("on",!on);btn.textContent=!on?"♥":"♡";}
  toast(on?"Removed from your saved list.":"Saved to your list.",true);
  return !on;
}
const svcById=id=>SERVICES.find(s=>s.id===id);
const thById=id=>THERAPISTS.find(t=>t.id===id);
const fmtDate=d=>d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
const dateKey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");

/* ---------- header / footer ---------- */
function renderChrome(){
  const page=document.body.dataset.page, u=currentUser();
  const links=[["services.html","Services"],["therapists.html","Therapists"],["match.html","Find Your Therapist"],
  ["groups.html","Groups"],["pricing.html","Fees"],["journal.html","Journal"],["reviews.html","Stories"],["about.html","About"]];
  $("#site-header").innerHTML=`
  <div class="crisis-strip">In immediate danger or crisis? Call <a href="tel:999">999</a> or go to your nearest hospital emergency department. <a href="faq.html#crisis">More crisis guidance</a></div>
  <header class="site"><div class="header-in">
    <a class="logo" href="index.html"><span class="logo-mark">⌂</span>Mind<em class="accent">Harbor</em></a>
    <button class="icon-btn burger" id="burger" aria-label="Menu">☰</button>
    <nav class="main" id="main-nav">${links.map(([h,l])=>`<a href="${h}" class="${page+".html"===h?"active":""}">${l}</a>`).join("")}</nav>
    <div class="header-actions">
      <button class="icon-btn" id="theme-btn" aria-label="Toggle dark and light theme">${store.get("theme","light")==="dark"?"☀":"☾"}</button>
      ${u?`<a class="btn ghost sm" href="dashboard.html">My MindHarbor</a><button class="btn plum sm" id="logout-btn">Sign out</button>`
        :`<a class="btn ghost sm" href="login.html">Sign in</a><a class="btn sm" href="book.html">Book a session</a>`}
    </div>
  </div></header>`;
  $("#site-footer").innerHTML=`
  <footer class="site"><div class="footer-in">
    <div><h4>MindHarbor</h4><p class="small">A calm harbour for the mind — therapy in Dhanmondi, Dhaka, and secure video sessions across Bangladesh, in Bangla and English.</p>
    <p class="small">${CONTACT.address}<br>${CONTACT.hours}</p></div>
    <div><h4>Care</h4><a href="services.html">All services</a><a href="therapists.html">Our therapists</a><a href="match.html">Find your therapist</a><a href="groups.html">Groups &amp; workshops</a><a href="selfcheck.html">Wellbeing self-check</a></div>
    <div><h4>Visit</h4><a href="book.html">Book a session</a><a href="pricing.html">Fees &amp; plans</a><a href="checkout.html">Checkout</a><a href="dashboard.html">My MindHarbor</a><a href="contact.html">Contact us</a></div>
    <div><h4>Learn</h4><a href="journal.html">The Journal</a><a href="reviews.html">Client stories</a><a href="faq.html">Questions &amp; answers</a><a href="about.html">About MindHarbor</a><a href="policies.html">Policies</a></div>
    <div><h4>Reach us</h4><a href="${CONTACT.phoneHref}">Hotline ${CONTACT.phone}</a><a href="tel:+8801712345678">Mobile ${CONTACT.mobile}</a><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>
    <div class="footer-crisis"><strong>Need urgent help?</strong> MindHarbor is not an emergency service. If you or someone near you is in immediate danger, call <a href="tel:999">999</a>, go to the nearest hospital emergency department, and contact a trusted person to stay with you. <a href="faq.html#crisis">Read our crisis guidance</a>.</div>
    <div class="small" style="grid-column:1/-1;opacity:.75">© ${new Date().getFullYear()} MindHarbor, Dhaka. Therapy is confidential within the limits explained in our <a href="policies.html" style="display:inline">policies</a>.</div>
  </div></footer>
  <div class="mobile-bar"><a class="btn" href="book.html">Book a session</a><a class="btn plum" href="${CONTACT.phoneHref}">Call ${CONTACT.phone}</a></div>`;
  $("#burger").onclick=()=>$("#main-nav").classList.toggle("open");
  $("#theme-btn").onclick=()=>{
    const next=store.get("theme","light")==="dark"?"light":"dark";
    store.set("theme",next);document.documentElement.dataset.theme=next;renderChrome();
  };
  const lo=$("#logout-btn");
  if(lo)lo.onclick=()=>{store.set("session",null);toast("Signed out. Take care.",true);location.href="index.html";};
}
document.documentElement.dataset.theme=store.get("theme","light");

/* ---------- shared cards ---------- */
function svcCard(s){
  const fav=favs("services").includes(s.id);
  return `<article class="card svc-card reveal"><div class="thumb"><img src="${s.img}" alt="${esc(s.name)} at MindHarbor" loading="lazy"></div>
  <div class="body"><div style="display:flex;justify-content:space-between;gap:8px;align-items:start">
  <span class="chip">${esc(s.cat)}</span><button class="fav ${fav?"on":""}" data-fav-svc="${s.id}" aria-label="Save ${esc(s.name)}">${fav?"♥":"♡"}</button></div>
  <h3><a href="service.html?id=${s.id}" style="text-decoration:none">${esc(s.name)}</a></h3>
  <div class="small"><span class="stars">${stars(s.rating)}</span> ${s.rating} · ${s.reviews} reviews · ${s.dur} min</div>
  <p class="muted small">${esc(s.desc.slice(0,130))}…</p>
  <div class="foot"><span class="price">${taka(s.price)} <small>/ session</small></span>
  <a class="btn sm" href="book.html?service=${s.id}">Book</a></div></div></article>`;
}
function thCard(t){
  const fav=favs("therapists").includes(t.id);
  return `<article class="card reveal" style="text-align:left">
  <div style="display:flex;justify-content:space-between;align-items:start">
  <img class="avatar" src="${t.img}" alt="Portrait of ${esc(t.name)}" style="object-position:${t.pos}" loading="lazy">
  <button class="fav ${fav?"on":""}" data-fav-th="${t.id}" aria-label="Save ${esc(t.name)}">${fav?"♥":"♡"}</button></div>
  <h3 style="margin-top:14px"><a href="therapist.html?id=${t.id}" style="text-decoration:none">${esc(t.name)}</a></h3>
  <div class="muted small">${esc(t.role)} · ${t.years} years</div>
  <div class="small"><span class="stars">${stars(t.rating)}</span> ${t.rating} · ${t.reviews} reviews</div>
  <div style="margin:8px 0">${t.spec.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>
  <div class="small muted">${t.lang.join(" · ")} · ${t.formats.join(" & ")}</div>
  <div class="foot" style="display:flex;justify-content:space-between;align-items:center;margin-top:14px">
  <span class="price">${taka(t.fee)} <small>/ session</small></span>
  <a class="btn sm" href="book.html?therapist=${t.id}">Book</a></div></article>`;
}
function bindFavs(root=document){
  $$("[data-fav-svc]",root).forEach(b=>b.onclick=()=>toggleFav("services",b.dataset.favSvc,b));
  $$("[data-fav-th]",root).forEach(b=>b.onclick=()=>toggleFav("therapists",b.dataset.favTh,b));
  $$("[data-fav-art]",root).forEach(b=>b.onclick=()=>toggleFav("articles",b.dataset.favArt,b));
}
function reveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.08});
  $$(".reveal").forEach(el=>io.observe(el));
}
function breathingHTML(id){
  return `<div class="card breath-wrap reveal"><p class="eyebrow">A minute of calm</p>
  <h3>Guided breathing · 4 – 4 – 6</h3>
  <div class="breath-circle" id="${id}-circle">Ready</div>
  <p class="muted small" id="${id}-status">Breathe in for 4, hold for 4, let go for 6. Follow the circle.</p>
  <p class="small">Cycles completed: <strong id="${id}-cycles">0</strong></p>
  <button class="btn sage" id="${id}-btn">Start breathing</button></div>`;
}
function bindBreathing(id){
  const circle=$("#"+id+"-circle"),btn=$("#"+id+"-btn"),status=$("#"+id+"-status"),cyc=$("#"+id+"-cycles");
  if(!circle)return;
  let timer=null,cycles=0,running=false;
  const phases=[["Breathe in","in",4000,"Breathe in slowly through your nose…"],
                ["Hold","hold",4000,"Hold gently. Shoulders down."],
                ["Breathe out","out",6000,"Let the breath leave slowly through your mouth…"]];
  function step(i){
    if(!running)return;
    const [label,cls,ms,msg]=phases[i];
    circle.textContent=label;circle.className="breath-circle "+cls;status.textContent=msg;
    timer=setTimeout(()=>{if(i===2){cycles++;cyc.textContent=cycles;}step((i+1)%3);},ms);
  }
  btn.onclick=()=>{
    running=!running;
    if(running){btn.textContent="Stop";step(0);}
    else{clearTimeout(timer);btn.textContent="Start breathing";circle.className="breath-circle";circle.textContent="Ready";
      status.textContent=cycles?`Well done — ${cycles} full cycle${cycles>1?"s":""}. Notice how your body feels now.`:"Breathe in for 4, hold for 4, let go for 6. Follow the circle.";}
  };
}

/* ---------- pages ---------- */
const app=$("#app");
function pageHome(){
  app.innerHTML=`
  <div class="hero">
    <div><p class="eyebrow">Therapy in Dhanmondi · Video across Bangladesh</p>
    <h1>A calm harbour for a <em class="accent">busy mind</em>.</h1>
    <p style="font-size:1.08rem;color:var(--ink2)">MindHarbor is a mental health practice where qualified psychologists and a consultant psychiatrist help with anxiety, depression, relationships, trauma, sleep and life's heavy seasons — in Bangla and English, in person or by secure video.</p>
    <p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="book.html">Book a first session</a>
    <a class="btn ghost" href="match.html">Find your therapist</a></p>
    <div class="stats">
      <div><b>9</b><span>therapists &amp; psychiatrist</span></div>
      <div><b>18</b><span>therapy services</span></div>
      <div><b>4.8★</b><span>average client rating</span></div>
      <div><b>৳1,500</b><span>sessions from</span></div>
    </div></div>
    <div class="arch reveal"><img src="${IMG.hero}" alt="A calm therapy session at MindHarbor"></div>
  </div>

  <section class="block"><p class="eyebrow">Start where you are</p><h2>What brings you <em class="accent">in</em>?</h2>
    <div class="pill-row">${["Anxiety","Depression","Couples","Teen","Trauma & PTSD","Grief & Loss","Stress & Burnout","Sleep","Postpartum"].map(x=>
      `<a class="pill" style="text-decoration:none" href="services.html?q=${encodeURIComponent(x)}">${x}</a>`).join("")}</div>
    <div class="grid g3">${SERVICES.slice(0,6).map(svcCard).join("")}</div>
    <p style="margin-top:18px"><a class="btn ghost" href="services.html">See all 18 services</a></p>
  </section>

  <section class="block"><div class="grid g2" style="align-items:center">
    <div class="rounded reveal" style="aspect-ratio:4/3"><img src="${IMG.room}" alt="A quiet consulting room at MindHarbor Dhanmondi"></div>
    <div><p class="eyebrow">The space</p><h2>Designed to help you <em class="accent">exhale</em></h2>
    <p class="muted">Our Dhanmondi rooms are quiet, private and unhurried — soft light, comfortable chairs, tissues and water within reach, and no waiting-room small talk. Prefer home? Secure video sessions reach every district in Bangladesh.</p>
    <ul>
      <li>Same therapist each week, in Bangla or English</li>
      <li>Evening and weekend appointments for working clients</li>
      <li>Transparent fees with a sliding scale — see <a href="pricing.html">Fees &amp; plans</a></li>
      <li>Confidential within clear, explained limits</li>
    </ul>
    <a class="btn plum" href="about.html">About MindHarbor</a></div>
  </div></section>

  <section class="block"><div class="grid g2">
    ${breathingHTML("home-breath")}
    <div class="card reveal"><p class="eyebrow">Not sure where to begin?</p>
    <h3>Take the two-minute wellbeing self-check</h3>
    <p class="muted">Answer a few questions about mood and anxiety over the past two weeks. You will get a gentle, non-diagnostic reading and suggestions for next steps — saved privately to your account if you sign in.</p>
    <a class="btn" href="selfcheck.html">Start the self-check</a>
    <p class="small muted" style="margin-top:14px">Or answer six questions and let our matcher suggest three therapists who fit you.</p>
    <a class="btn ghost" href="match.html">Match me with a therapist</a></div>
  </div></section>

  <section class="block"><p class="eyebrow">Meet the team</p><h2>Therapists who feel like <em class="accent">people</em>, not panels</h2>
    <div class="grid g3">${THERAPISTS.slice(0,3).map(thCard).join("")}</div>
    <p style="margin-top:18px"><a class="btn ghost" href="therapists.html">Meet all 9 therapists</a></p>
  </section>

  <section class="block"><div class="grid g2" style="align-items:center">
    <div><p class="eyebrow">Together</p><h2>Groups &amp; workshops</h2>
    <p class="muted">Small, therapist-led circles for anxiety skills, grief, new mothers, burnout and more. Hearing "me too" from people who understand is its own kind of medicine.</p>
    <a class="btn sage" href="groups.html">See current groups</a></div>
    <div class="blob reveal" style="aspect-ratio:4/3"><img src="${IMG.group}" alt="A MindHarbor group therapy circle"></div>
  </div></section>

  <section class="block"><p class="eyebrow">Client stories</p><h2>In their <em class="accent">own words</em></h2>
    <div class="grid g3">${SEED_REVIEWS.slice(0,3).map(r=>`<article class="card reveal">
      <div class="stars">${stars(r.rating)}</div><p>“${esc(r.text)}”</p>
      <p class="small muted"><strong>${esc(r.name)}</strong> · ${esc(r.area)} · ${esc(r.service)}</p></article>`).join("")}</div>
    <p style="margin-top:18px"><a class="btn ghost" href="reviews.html">Read more stories</a></p>
  </section>

  <section class="block"><p class="eyebrow">From the Journal</p><h2>Reading for <em class="accent">hard weeks</em></h2>
    <div class="grid g3">${ARTICLES.slice(0,3).map(articleCard).join("")}</div>
  </section>

  <section class="block"><div class="card" style="text-align:center;padding:44px 24px">
    <h2>Your first step can be <em class="accent">small</em>.</h2>
    <p class="muted">Book a first session, call us on <a href="${CONTACT.phoneHref}"><strong>${CONTACT.phone}</strong></a>, or write to <a href="mailto:${CONTACT.email}">${CONTACT.email}</a>. We reply within one working day.</p>
    <p><a class="btn" href="book.html">Book a session</a> <a class="btn ghost" href="contact.html">Contact us</a></p>
  </div></section>`;
  bindFavs();bindBreathing("home-breath");reveal();
}
function articleCard(a){
  const fav=favs("articles").includes(a.id);
  return `<article class="card svc-card reveal"><div class="thumb"><img src="${a.img}" alt="${esc(a.title)}" loading="lazy"></div>
  <div class="body"><div style="display:flex;justify-content:space-between;align-items:start">
  <span class="chip peach">${esc(a.cat)}</span>
  <button class="fav ${fav?"on":""}" data-fav-art="${a.id}" aria-label="Save article">${fav?"♥":"♡"}</button></div>
  <h3><a href="article.html?id=${a.id}" style="text-decoration:none">${esc(a.title)}</a></h3>
  <p class="muted small">${esc(a.body[0].slice(0,120))}…</p>
  <div class="foot"><span class="small muted">${esc(a.author)} · ${a.read} min read</span>
  <a class="btn sm ghost" href="article.html?id=${a.id}">Read</a></div></div></article>`;
}

function pageServices(){
  const cats=["All",...new Set(SERVICES.map(s=>s.cat))];
  app.innerHTML=`<div style="padding-top:36px"><p class="eyebrow">Services</p>
  <h1>Therapy for every <em class="accent">season</em> of life</h1>
  <p class="muted" style="max-width:680px">Eighteen services, transparent fees, in person in Dhanmondi or by secure video anywhere in Bangladesh. Tap the heart to save a service for later.</p></div>
  <div class="toolbar">
    <div><label for="q">Search services</label><input id="q" type="search" value="${esc(qs.get("q")||"")}"></div>
    <div style="flex:0 1 220px"><label for="cat">Category</label><select id="cat">${cats.map(c=>`<option>${c}</option>`).join("")}</select></div>
    <div style="flex:0 1 220px"><label for="sort">Sort by</label><select id="sort">
      <option value="rating">Highest rated</option><option value="price-low">Price: low to high</option>
      <option value="price-high">Price: high to low</option><option value="name">Name A–Z</option></select></div>
  </div>
  <p class="small muted" id="count"></p><div class="grid g3" id="list"></div>`;
  function draw(){
    const q=$("#q").value.trim().toLowerCase(),cat=$("#cat").value,sort=$("#sort").value;
    let list=SERVICES.filter(s=>(cat==="All"||s.cat===cat)&&
      (!q||(s.name+" "+s.cat+" "+s.desc).toLowerCase().includes(q.split(" ")[0])));
    list.sort((a,b)=>sort==="price-low"?a.price-b.price:sort==="price-high"?b.price-a.price:
      sort==="name"?a.name.localeCompare(b.name):b.rating-a.rating);
    $("#count").textContent=list.length+" of 18 services";
    $("#list").innerHTML=list.length?list.map(svcCard).join(""):
      `<div class="empty card" style="grid-column:1/-1">No service matches that search yet. Try “anxiety”, “couples” or clear the category.</div>`;
    bindFavs();reveal();
  }
  ["q","cat","sort"].forEach(id=>$("#"+id).addEventListener("input",draw));
  draw();
}

function pageService(){
  const s=svcById(qs.get("id"))||SERVICES[0];
  const related=SERVICES.filter(x=>x.cat===s.cat&&x.id!==s.id).slice(0,3);
  const team=THERAPISTS.filter(t=>t.spec.some(x=>s.name.toLowerCase().includes(x.split(" ")[0].toLowerCase()))).slice(0,3);
  const fav=favs("services").includes(s.id);
  app.innerHTML=`<p class="small" style="padding-top:26px"><a href="services.html">← All services</a></p>
  <div class="grid g2" style="align-items:start">
    <div class="arch reveal" style="aspect-ratio:4/4.2"><img src="${s.img}" alt="${esc(s.name)} at MindHarbor"></div>
    <div><span class="chip">${esc(s.cat)}</span>
    <h1>${esc(s.name)}</h1>
    <p><span class="stars">${stars(s.rating)}</span> ${s.rating} · ${s.reviews} client reviews</p>
    <p style="font-size:1.05rem;color:var(--ink2)">${esc(s.desc)}</p>
    <div class="card" style="margin:18px 0">
      <div class="kv"><span>Fee per session</span><strong class="price">${taka(s.price)}</strong></div>
      <div class="kv"><span>Session length</span><strong>${s.dur} minutes</strong></div>
      <div class="kv"><span>Formats</span><strong>${s.formats.join(" · ")}</strong></div>
      <div class="kv" style="border:0"><span>Sliding scale</span><strong>Available — see <a href="pricing.html">fees</a></strong></div>
    </div>
    <h3>What to expect</h3>
    <ul>${s.expect.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    <p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px">
      <a class="btn" href="book.html?service=${s.id}">Book ${esc(s.name)}</a>
      <button class="btn ghost" id="fav-btn">${fav?"♥ Saved":"♡ Save for later"}</button>
      <a class="btn ghost" href="match.html">Not sure? Get matched</a></p>
    </div>
  </div>
  ${team.length?`<section class="block"><h2>Therapists for ${esc(s.name)}</h2><div class="grid g3">${team.map(thCard).join("")}</div></section>`:""}
  <section class="block"><h2>You may also find helpful</h2><div class="grid g3">${(related.length?related:SERVICES.slice(0,3)).map(svcCard).join("")}</div></section>`;
  $("#fav-btn").onclick=e=>{const on=toggleFav("services",s.id,null);e.target.textContent=on?"♥ Saved":"♡ Save for later";};
  bindFavs();reveal();
}

function pageTherapists(){
  const specs=["All specialties",...new Set(THERAPISTS.flatMap(t=>t.spec))];
  app.innerHTML=`<div style="padding-top:36px"><p class="eyebrow">Our therapists</p>
  <h1>Find a person you can <em class="accent">talk to</em></h1>
  <p class="muted" style="max-width:680px">Nine qualified psychologists, counsellors and a consultant psychiatrist. Filter by specialty, language, format and fee — or let the matcher suggest three fits.</p>
  <p><a class="btn sage" href="match.html">Take the 1-minute matcher</a></p></div>
  <div class="toolbar">
    <div><label for="q">Search by name or specialty</label><input id="q" type="search"></div>
    <div style="flex:0 1 210px"><label for="spec">Specialty</label><select id="spec">${specs.map(s=>`<option>${esc(s)}</option>`).join("")}</select></div>
    <div style="flex:0 1 170px"><label for="lang">Language</label><select id="lang"><option>Any language</option><option>Bangla</option><option>English</option></select></div>
    <div style="flex:0 1 170px"><label for="format">Format</label><select id="format"><option>Any format</option><option>In-person</option><option>Video</option></select></div>
    <div style="flex:0 1 190px"><label for="fee">Maximum fee</label><select id="fee">
      <option value="99999">Any fee</option><option value="1800">Up to ৳1,800</option>
      <option value="2000">Up to ৳2,000</option><option value="2200">Up to ৳2,200</option></select></div>
    <div style="flex:0 1 190px"><label for="sort">Sort by</label><select id="sort">
      <option value="rating">Highest rated</option><option value="fee-low">Fee: low to high</option>
      <option value="fee-high">Fee: high to low</option><option value="years">Most experienced</option></select></div>
  </div>
  <p class="small muted" id="count"></p><div class="grid g3" id="list"></div>`;
  function draw(){
    const q=$("#q").value.trim().toLowerCase(),spec=$("#spec").value,lang=$("#lang").value,
      format=$("#format").value,fee=+$("#fee").value,sort=$("#sort").value;
    let list=THERAPISTS.filter(t=>
      (spec==="All specialties"||t.spec.includes(spec))&&
      (lang==="Any language"||t.lang.includes(lang))&&
      (format==="Any format"||t.formats.includes(format))&&t.fee<=fee&&
      (!q||(t.name+" "+t.spec.join(" ")+" "+t.role).toLowerCase().includes(q)));
    list.sort((a,b)=>sort==="fee-low"?a.fee-b.fee:sort==="fee-high"?b.fee-a.fee:
      sort==="years"?b.years-a.years:b.rating-a.rating);
    $("#count").textContent=list.length+" of 9 therapists";
    $("#list").innerHTML=list.length?list.map(thCard).join(""):
      `<div class="empty card" style="grid-column:1/-1">No therapist matches all those filters. Try widening the fee or format.</div>`;
    bindFavs();reveal();
  }
  ["q","spec","lang","format","fee","sort"].forEach(id=>$("#"+id).addEventListener("input",draw));
  draw();
}

function pageTherapist(){
  const t=thById(qs.get("id"))||THERAPISTS[0];
  const fav=favs("therapists").includes(t.id);
  const services=SERVICES.filter(s=>t.spec.some(x=>s.name.toLowerCase().includes(x.split(" ")[0].toLowerCase()))).slice(0,3);
  const next=nextOpening(t.id);
  app.innerHTML=`<p class="small" style="padding-top:26px"><a href="therapists.html">← All therapists</a></p>
  <div class="grid" style="grid-template-columns:280px 1fr;gap:36px;align-items:start" id="th-layout">
    <div><img class="avatar lg" src="${t.img}" alt="Portrait of ${esc(t.name)}" style="object-position:${t.pos};width:100%;height:340px">
    <div class="card" style="margin-top:16px">
      <div class="kv"><span>Fee</span><strong>${taka(t.fee)} / session</strong></div>
      <div class="kv"><span>Next opening</span><strong>${esc(next)}</strong></div>
      <div class="kv"><span>Languages</span><strong>${t.lang.join(", ")}</strong></div>
      <div class="kv" style="border:0"><span>Formats</span><strong>${t.formats.join(" & ")}</strong></div>
    </div></div>
    <div><p class="eyebrow">${esc(t.role)}</p><h1>${esc(t.name)}</h1>
    <p><span class="stars">${stars(t.rating)}</span> ${t.rating} · ${t.reviews} client reviews · ${t.years} years of practice</p>
    <p class="muted">${esc(t.qual)}</p>
    <div>${t.spec.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>
    <p style="font-size:1.05rem;color:var(--ink2);margin-top:16px">${esc(t.bio)}</p>
    <h3>How ${esc(t.name.split(" ").slice(-1)[0])} works</h3>
    <ul><li>First session: your story, your goals, and a shared plan — no pressure to share everything at once.</li>
    <li>Regular sessions at a rhythm you agree together, usually weekly at first.</li>
    <li>Brief check-ins on progress every fourth session, and adjustments whenever needed.</li></ul>
    <p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px">
      <a class="btn" href="book.html?therapist=${t.id}">Book with ${esc(t.name.split(" ")[0]==="Dr."?t.name:t.name.split(" ")[0])}</a>
      <button class="btn ghost" id="fav-btn">${fav?"♥ Saved":"♡ Save therapist"}</button>
      <a class="btn ghost" href="contact.html">Ask a question first</a></p>
    </div>
  </div>
  ${services.length?`<section class="block"><h2>Services with ${esc(t.name)}</h2><div class="grid g3">${services.map(svcCard).join("")}</div></section>`:""}
  <section class="block"><h2>Other therapists you may like</h2>
  <div class="grid g3">${THERAPISTS.filter(x=>x.id!==t.id).slice(0,3).map(thCard).join("")}</div></section>
  <style>@media(max-width:760px){#th-layout{grid-template-columns:1fr !important}}</style>`;
  $("#fav-btn").onclick=e=>{const on=toggleFav("therapists",t.id,null);e.target.textContent=on?"♥ Saved":"♡ Save therapist";};
  bindFavs();reveal();
}

/* ---------- availability ---------- */
const SLOT_TIMES=["9:00 AM","10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM","8:00 PM"];
function hashStr(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;}
function slotTaken(therapistId,key,time){
  const mine=store.get("bookings",[]).some(b=>b.status==="Confirmed"&&b.therapistId===therapistId&&b.date===key&&b.time===time);
  if(mine)return "yours";
  return hashStr(therapistId+key+time)%5===0?"booked":null;
}
function nextOpening(therapistId){
  for(let d=1;d<=14;d++){
    const date=new Date();date.setDate(date.getDate()+d);
    if(date.getDay()===5)continue;
    for(const time of SLOT_TIMES){
      if(!slotTaken(therapistId,dateKey(date),time))
        return fmtDate(date)+" · "+time;
    }
  }
  return "Within two weeks";
}

/* ---------- matcher ---------- */
function pageMatch(){
  const questions=[
   {q:"What would you most like support with?",opts:[["Anxiety or constant worry","Anxiety"],["Low mood or depression","Depression"],
     ["My relationship or family","Couples"],["A difficult experience or loss","Trauma & PTSD"],
     ["Stress, burnout or sleep","Stress & Burnout"],["My child or teenager","Teen"]]},
   {q:"Who is the therapy for?",opts:[["Myself","self"],["Me and my partner","Couples"],["My family","Family"],["My child or teen","Teen"]]},
   {q:"How would you like to meet?",opts:[["In person in Dhanmondi","In-person"],["By video from home","Video"],["Either works","either"]]},
   {q:"Which language feels easiest?",opts:[["Bangla","Bangla"],["English","English"],["A mix of both","mix"]]},
   {q:"What style sounds most helpful?",opts:[["Practical tools and structure","practical"],["Space to talk and be understood","talk"],
     ["Understanding patterns from the past","patterns"],["Gentle, at my own pace","gentle"]]},
   {q:"What fee range feels comfortable?",opts:[["Up to ৳1,800","1800"],["৳1,800–2,100","2100"],["৳2,100+ is fine","9999"],["I may need the sliding scale","sliding"]]}
  ];
  let step=0;const answers=[];
  app.innerHTML=`<div style="max-width:760px;margin:0 auto;padding-top:36px">
  <p class="eyebrow">Therapist matcher</p><h1>Six questions, <em class="accent">three good fits</em></h1>
  <p class="muted">There are no wrong answers. We will suggest three therapists and explain why each one fits — you choose, and you can always change later.</p>
  <div class="progress" style="margin:20px 0"><i id="m-prog" style="width:0%"></i></div>
  <div id="m-body"></div></div>`;
  function draw(){
    if(step>=questions.length)return results();
    const item=questions[step];
    $("#m-prog").style.width=(step/questions.length*100)+"%";
    $("#m-body").innerHTML=`<div class="card q-card"><p class="small muted">Question ${step+1} of ${questions.length}</p>
    <h3>${esc(item.q)}</h3><div class="grid g2" style="margin-top:14px">
    ${item.opts.map(([label,val],i)=>`<button class="opt-card" data-i="${i}">${esc(label)}</button>`).join("")}</div>
    ${step?`<p style="margin-top:16px"><button class="btn ghost sm" id="m-back">← Back</button></p>`:""}</div>`;
    $$("#m-body .opt-card").forEach(b=>b.onclick=()=>{answers[step]=item.opts[+b.dataset.i][1];step++;draw();});
    const back=$("#m-back");if(back)back.onclick=()=>{step--;draw();};
  }
  function results(){
    $("#m-prog").style.width="100%";
    const [concern,who,format,lang,style,fee]=answers;
    const scored=THERAPISTS.map(t=>{
      let score=0;const why=[];
      if(t.spec.includes(concern)){score+=4;why.push("specialises in "+concern.toLowerCase());}
      if(who!=="self"&&t.spec.includes(who)){score+=3;why.push("works with "+who.toLowerCase()+"s");}
      if(format!=="either"&&t.formats.includes(format)){score+=2;why.push("offers "+format.toLowerCase()+" sessions");}
      if(lang==="mix"&&t.lang.length>1){score+=2;why.push("speaks Bangla and English");}
      else if(t.lang.includes(lang)){score+=2;why.push("offers therapy in "+lang);}
      if(style==="practical"&&["OCD","Sleep","Anxiety"].some(x=>t.spec.includes(x))){score+=1;why.push("uses structured, practical approaches");}
      if(style==="gentle"&&["Grief & Loss","Postpartum","Trauma & PTSD"].some(x=>t.spec.includes(x))){score+=1;why.push("known for a gentle, unhurried pace");}
      if(fee!=="sliding"&&t.fee<=+fee){score+=2;why.push("fee within your range at "+taka(t.fee));}
      if(fee==="sliding"){score+=1;why.push("sliding-scale places available");}
      score+=t.rating-4.5;
      return {t,score,why};
    }).sort((a,b)=>b.score-a.score).slice(0,3);
    store.set("match",scored.map(x=>x.t.id));
    $("#m-body").innerHTML=`<h2>Your three best fits</h2>
    <div class="grid" style="gap:18px">${scored.map(({t,why},i)=>`
      <article class="card" style="display:flex;gap:20px;flex-wrap:wrap;align-items:center">
        <img class="avatar" src="${t.img}" alt="Portrait of ${esc(t.name)}" style="object-position:${t.pos}">
        <div style="flex:1;min-width:240px">
          <span class="chip peach">${i===0?"Best match":"Also a strong fit"}</span>
          <h3 style="margin:6px 0"><a href="therapist.html?id=${t.id}" style="text-decoration:none">${esc(t.name)}</a></h3>
          <div class="small"><span class="stars">${stars(t.rating)}</span> ${t.rating} · ${esc(t.role)} · ${taka(t.fee)}/session</div>
          <p class="muted small" style="margin:8px 0">Why: ${esc(why.slice(0,3).join(" · ")||"broad experience and high client ratings")}.</p>
          <p class="small">Next opening: <strong>${esc(nextOpening(t.id))}</strong></p>
        </div>
        <a class="btn" href="book.html?therapist=${t.id}">Book with ${esc(t.name.split(" ")[0]==="Dr."?t.name:t.name.split(" ")[0])}</a>
      </article>`).join("")}</div>
    <p style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn ghost" id="m-again">Retake the matcher</button>
      <a class="btn ghost" href="therapists.html">Browse all therapists</a></p>`;
    $("#m-again").onclick=()=>{step=0;answers.length=0;draw();};
    reveal();
  }
  draw();
}

/* ---------- booking ---------- */
function pageBook(){
  const state={service:qs.get("service")||"",therapist:qs.get("therapist")||"",format:"",date:"",time:"",step:1};
  const rescheduleId=qs.get("reschedule")||"";
  if(rescheduleId){
    const b=store.get("bookings",[]).find(x=>x.id===rescheduleId);
    if(b){state.service=b.serviceId;state.therapist=b.therapistId;state.format=b.format;state.step=3;}
  }
  app.innerHTML=`<div style="max-width:900px;margin:0 auto;padding-top:36px">
  <p class="eyebrow">${rescheduleId?"Reschedule":"Book a session"}</p>
  <h1>${rescheduleId?"Choose a <em class=\"accent\">new time</em>":"Book your <em class=\"accent\">first step</em>"}</h1>
  <div class="steps" id="b-steps"></div><div id="b-body"></div></div>`;
  const stepNames=["Service","Therapist","Format & time","Your details"];
  function drawSteps(){
    $("#b-steps").innerHTML=stepNames.map((n,i)=>`<span class="step-dot ${state.step===i+1?"on":""}">${i+1}. ${n}</span>`).join("");
  }
  function draw(){
    drawSteps();const body=$("#b-body");
    if(state.step===1){
      body.innerHTML=`<div class="card"><h3>What kind of support are you looking for?</h3>
      <div class="grid g2" style="margin-top:14px">${SERVICES.map(s=>`
        <button class="opt-card ${state.service===s.id?"on":""}" data-svc="${s.id}">
        <strong>${esc(s.name)}</strong><br><span class="small muted">${s.dur} min · ${taka(s.price)} · ${s.formats.join(" & ")}</span></button>`).join("")}</div>
      <p style="margin-top:18px"><button class="btn" id="b-next" ${state.service?"":"disabled"}>Continue</button></p></div>`;
      $$("[data-svc]").forEach(b=>b.onclick=()=>{state.service=b.dataset.svc;draw();});
      $("#b-next").onclick=()=>{state.step=2;draw();};
    }
    else if(state.step===2){
      const svc=svcById(state.service);
      body.innerHTML=`<div class="card"><h3>Choose your therapist for ${esc(svc.name)}</h3>
      <p class="muted small">Fees vary by therapist; the session fee follows your therapist. Not sure? <a href="match.html">Use the matcher</a>.</p>
      <div class="grid g2" style="margin-top:14px">${THERAPISTS.map(t=>`
        <button class="opt-card ${state.therapist===t.id?"on":""}" data-th="${t.id}" style="display:flex;gap:14px;align-items:center">
        <img class="avatar" src="${t.img}" alt="" style="width:56px;height:56px;object-position:${t.pos}">
        <span><strong>${esc(t.name)}</strong><br><span class="small muted">${esc(t.role)} · ${taka(t.fee)} · ★ ${t.rating}</span><br>
        <span class="small">${t.spec.join(" · ")}</span></span></button>`).join("")}</div>
      <p style="margin-top:18px;display:flex;gap:10px"><button class="btn ghost" id="b-back">← Back</button>
      <button class="btn" id="b-next" ${state.therapist?"":"disabled"}>Continue</button></p></div>`;
      $$("[data-th]").forEach(b=>b.onclick=()=>{state.therapist=b.dataset.th;draw();});
      $("#b-back").onclick=()=>{state.step=1;draw();};
      $("#b-next").onclick=()=>{state.step=3;draw();};
    }
    else if(state.step===3){
      const t=thById(state.therapist),svc=svcById(state.service);
      const formats=t.formats.filter(f=>svc.formats.includes(f));
      if(!formats.includes(state.format))state.format=formats[0]||t.formats[0];
      const days=[];
      for(let d=1;days.length<14&&d<=21;d++){const date=new Date();date.setDate(date.getDate()+d);
        if(date.getDay()!==5)days.push(date);}
      if(!state.date)state.date=dateKey(days[0]);
      const selDate=days.find(d=>dateKey(d)===state.date)||days[0];
      body.innerHTML=`<div class="card"><h3>Format, date &amp; time</h3>
      <p class="muted small">With ${esc(t.name)} · ${esc(svc.name)} · ${svc.dur} minutes · ${taka(t.fee)}</p>
      <label>How will you meet?</label>
      <div class="pill-row">${formats.map(f=>`<button class="pill ${state.format===f?"on":""}" data-format="${f}">${f==="Video"?"Secure video":"In person, Dhanmondi"}</button>`).join("")}</div>
      <label>Choose a day (next two weeks; closed Fridays)</label>
      <div class="date-row">${days.map(d=>`<button class="date-card ${dateKey(d)===state.date?"on":""}" data-date="${dateKey(d)}">
        <span class="small">${d.toLocaleDateString("en-GB",{weekday:"short"})}</span><b>${d.getDate()}</b>
        <span class="small">${d.toLocaleDateString("en-GB",{month:"short"})}</span></button>`).join("")}</div>
      <label>Available times on ${fmtDate(selDate)}</label>
      <div class="slot-grid">${SLOT_TIMES.map(time=>{
        const taken=slotTaken(t.id,state.date,time);
        return `<button class="slot ${state.time===time?"on":""}" data-time="${time}" ${taken?"disabled":""}>${time}${taken==="yours"?" · yours":""}</button>`;
      }).join("")}</div>
      <p class="small muted">Greyed times are already booked. Free cancellation or rescheduling up to 12 hours before your session.</p>
      <p style="margin-top:14px;display:flex;gap:10px"><button class="btn ghost" id="b-back">← Back</button>
      <button class="btn" id="b-next" ${state.time?"":"disabled"}>Continue</button></p></div>`;
      $$("[data-format]").forEach(b=>b.onclick=()=>{state.format=b.dataset.format;draw();});
      $$("[data-date]").forEach(b=>b.onclick=()=>{state.date=b.dataset.date;state.time="";draw();});
      $$("[data-time]").forEach(b=>b.onclick=()=>{state.time=b.dataset.time;draw();});
      $("#b-back").onclick=()=>{state.step=2;draw();};
      $("#b-next").onclick=()=>{state.step=4;draw();};
    }
    else{
      const t=thById(state.therapist),svc=svcById(state.service),u=currentUser();
      const dateObj=new Date(state.date+"T12:00:00");
      body.innerHTML=`<div class="grid g2" style="align-items:start">
      <div class="card"><h3>Your details</h3>
      ${u?"":`<p class="small muted">Booking saves to your MindHarbor account so you can reschedule anytime. <a href="login.html?next=book.html">Sign in</a> or <a href="signup.html?next=book.html">create an account</a> first — your choices here are kept in this tab's address only after sign-in, so note your slot: <strong>${fmtDate(dateObj)} · ${state.time}</strong>.</p>`}
      <form id="b-form" novalidate>
        <label for="b-name">Full name</label><input id="b-name" value="${esc(u?u.name:"")}" autocomplete="name">
        <div class="err" id="e-name">Please enter your name.</div>
        <label for="b-phone">Mobile number</label><input id="b-phone" value="${esc(u?u.phone||"":"")}" autocomplete="tel">
        <div class="err" id="e-phone">Enter a valid Bangladeshi mobile number, like 01712345678.</div>
        <label for="b-email">Email</label><input id="b-email" type="email" value="${esc(u?u.email:"")}" autocomplete="email">
        <div class="err" id="e-email">Enter a valid email address.</div>
        <label for="b-note">Anything your therapist should know? (optional)</label>
        <textarea id="b-note" rows="3"></textarea>
        <label style="display:flex;gap:10px;align-items:start;font-weight:500">
          <input type="checkbox" id="b-consent" style="width:auto;margin-top:5px">
          <span>I understand therapy is confidential within the limits in the <a href="policies.html">policies</a>, and MindHarbor is not an emergency service.</span></label>
        <div class="err" id="e-consent">Please confirm you understand before booking.</div>
        <p style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap">
          <button type="button" class="btn ghost" id="b-back">← Back</button>
          <button class="btn" type="submit">${rescheduleId?"Confirm new time":"Confirm booking"}</button></p>
      </form></div>
      <div class="card"><h3>Booking summary</h3>
        <div class="kv"><span>Service</span><strong>${esc(svc.name)}</strong></div>
        <div class="kv"><span>Therapist</span><strong>${esc(t.name)}</strong></div>
        <div class="kv"><span>Format</span><strong>${state.format==="Video"?"Secure video":"In person, Dhanmondi"}</strong></div>
        <div class="kv"><span>When</span><strong>${fmtDate(dateObj)} · ${state.time}</strong></div>
        <div class="kv"><span>Length</span><strong>${svc.dur} minutes</strong></div>
        <div class="kv" style="border:0"><span>Fee (pay at session or by bKash)</span><strong class="price">${taka(t.fee)}</strong></div>
        <p class="small muted">A reminder goes to your mobile the day before. ${state.format==="Video"?"Your secure video link arrives by email 15 minutes before the session.":"Please arrive 5 minutes early; tea is on us."}</p>
      </div></div>`;
      $("#b-back").onclick=()=>{state.step=3;draw();};
      $("#b-form").onsubmit=e=>{
        e.preventDefault();
        if(!requireLogin("book.html?service="+state.service+"&therapist="+state.therapist))return;
        const name=$("#b-name").value.trim(),phone=$("#b-phone").value.replace(/[\s-]/g,""),
          email=$("#b-email").value.trim(),note=$("#b-note").value.trim();
        let ok=true;
        const check=(id,valid)=>{$("#"+id).style.display=valid?"none":"block";if(!valid)ok=false;};
        check("e-name",name.length>=2);
        check("e-phone",/^(\+880|0)1[3-9]\d{8}$/.test(phone));
        check("e-email",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
        check("e-consent",$("#b-consent").checked);
        if(!ok)return;
        let bookings=store.get("bookings",[]);
        const ref="MH-"+Math.random().toString(36).slice(2,8).toUpperCase();
        if(rescheduleId){
          bookings=bookings.map(b=>b.id===rescheduleId?{...b,date:state.date,time:state.time,format:state.format,status:"Confirmed"}:b);
          store.set("bookings",bookings);
          body.innerHTML=`<div class="card" style="text-align:center;padding:44px 24px">
            <p style="font-size:2.4rem;margin:0">🌿</p><h2>Session rescheduled</h2>
            <p class="muted">Your session with ${esc(t.name)} is now on <strong>${fmtDate(dateObj)} at ${state.time}</strong> (${state.format==="Video"?"secure video":"in person, Dhanmondi"}).</p>
            <p><a class="btn" href="dashboard.html">Go to My MindHarbor</a></p></div>`;
          $("#b-steps").innerHTML="";toast("Session rescheduled.",true);return;
        }
        bookings.push({id:ref,serviceId:svc.id,service:svc.name,therapistId:t.id,therapist:t.name,
          format:state.format,date:state.date,time:state.time,fee:t.fee,name,phone,email,note,
          status:"Confirmed",created:new Date().toISOString()});
        store.set("bookings",bookings);
        body.innerHTML=`<div class="card" style="text-align:center;padding:44px 24px">
          <p style="font-size:2.4rem;margin:0">🌿</p><h2>You're booked, ${esc(name.split(" ")[0])}.</h2>
          <p class="muted">${esc(svc.name)} with ${esc(t.name)}<br>
          <strong>${fmtDate(dateObj)} · ${state.time}</strong> · ${state.format==="Video"?"Secure video":"In person, Dhanmondi"} · ${taka(t.fee)}</p>
          <p>Booking reference: <strong>${ref}</strong></p>
          <p class="small muted">We have saved this to your account. A reminder will go to ${esc(phone)} the day before.
          Need to change it? Reschedule free of charge up to 12 hours before, from your dashboard.</p>
          <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <a class="btn" href="dashboard.html">Go to My MindHarbor</a>
            <a class="btn ghost" href="selfcheck.html">Try the wellbeing self-check</a></p></div>`;
        $("#b-steps").innerHTML="";toast("Booking confirmed — reference "+ref,true);
      };
    }
    reveal();
  }
  draw();
}

/* ---------- self-check ---------- */
function pageSelfcheck(){
  const moodQ=["Little interest or pleasure in things you usually enjoy",
    "Feeling down, flat or hopeless","Trouble falling asleep, staying asleep, or sleeping far too much",
    "Feeling tired or having very little energy","Poor appetite, or eating much more than usual",
    "Feeling bad about yourself, or that you have let yourself or your family down",
    "Trouble concentrating on work, study or reading",
    "Moving or speaking noticeably slowly — or feeling restless and unable to settle",
    "Thoughts that you would be better off not here, or of hurting yourself in some way"];
  const anxQ=["Feeling nervous, anxious or on edge","Not being able to stop or control worrying",
    "Worrying too much about different things","Trouble relaxing",
    "Being so restless it is hard to sit still","Becoming easily annoyed or irritable",
    "Feeling afraid, as if something awful might happen"];
  const opts=["Not at all","Several days","More than half the days","Nearly every day"];
  app.innerHTML=`<div style="max-width:820px;margin:0 auto;padding-top:36px">
  <p class="eyebrow">Wellbeing self-check</p><h1>How have the last <em class="accent">two weeks</em> felt?</h1>
  <p class="muted">Two short questionnaires — one about mood, one about anxiety — adapted in our own words from widely used screening concepts. This is a reflection tool, <strong>not a diagnosis</strong>. Only a qualified clinician who meets you can diagnose.</p>
  <form id="sc-form" novalidate>
  <h2 style="margin-top:34px">Mood check</h2>
  <p class="muted small">Over the last two weeks, how often have you been bothered by each of these?</p>
  ${moodQ.map((q,i)=>`<div class="card q-card"><strong>${i+1}. ${esc(q)}</strong>
    <div class="scale-row">${opts.map((o,v)=>`<button type="button" class="opt-card sc-opt" data-group="mood" data-i="${i}" data-v="${v}">${o}</button>`).join("")}</div></div>`).join("")}
  <h2 style="margin-top:34px">Anxiety check</h2>
  <p class="muted small">And over the last two weeks, how often have you been bothered by these?</p>
  ${anxQ.map((q,i)=>`<div class="card q-card"><strong>${i+1}. ${esc(q)}</strong>
    <div class="scale-row">${opts.map((o,v)=>`<button type="button" class="opt-card sc-opt" data-group="anx" data-i="${i}" data-v="${v}">${o}</button>`).join("")}</div></div>`).join("")}
  <div class="err" id="sc-err">Please answer every question so your scores are meaningful.</div>
  <p style="margin:22px 0"><button class="btn" type="submit">See my results</button></p>
  </form>
  <div id="sc-result"></div>
  <div style="margin-top:30px">${breathingHTML("sc-breath")}</div>
  </div>`;
  const answers={mood:Array(9).fill(null),anx:Array(7).fill(null)};
  $$(".sc-opt").forEach(b=>b.onclick=()=>{
    const g=b.dataset.group,i=+b.dataset.i;
    answers[g][i]=+b.dataset.v;
    $$(`.sc-opt[data-group="${g}"][data-i="${i}"]`).forEach(x=>x.classList.toggle("on",x===b));
  });
  function band(score,max){
    const r=score/max;
    if(r<.2)return["low","Minimal range","Your answers suggest these symptoms have been mild over the past two weeks. Keep doing what protects your wellbeing — sleep, movement, connection — and check in again if things change."];
    if(r<.45)return["mid","Mild range","Some symptoms are showing up. This is a good moment for self-care with intention: regular sleep, daily movement, less late-night scrolling, and talking to someone you trust. If it persists beyond a few weeks, a first therapy session can help you understand it."];
    if(r<.7)return["mid","Moderate range","Your answers suggest symptoms are affecting daily life. We recommend booking a session with a therapist to talk it through properly — earlier support usually means faster recovery."];
    return["high","Severe range","Your answers suggest you are carrying a heavy load right now. Please reach out for professional support soon — book a session, talk to a trusted person today, and use the crisis guidance below if you ever feel unsafe."];
  }
  $("#sc-form").onsubmit=e=>{
    e.preventDefault();
    if(answers.mood.includes(null)||answers.anx.includes(null)){
      $("#sc-err").style.display="block";
      $("#sc-err").scrollIntoView({behavior:"smooth",block:"center"});return;
    }
    $("#sc-err").style.display="none";
    const mood=answers.mood.reduce((a,b)=>a+b,0),anx=answers.anx.reduce((a,b)=>a+b,0);
    const [mc,mt,mg]=band(mood,27),[ac,at,ag]=band(anx,21);
    const crisis=answers.mood[8]>0||mc==="high"||ac==="high";
    const history=store.get("selfchecks",[]);
    history.unshift({date:new Date().toISOString(),mood,anx,moodBand:mt,anxBand:at});
    store.set("selfchecks",history.slice(0,30));
    $("#sc-result").innerHTML=`
    ${crisis?`<div class="crisis-panel"><h3 style="color:#fff;margin-top:0">Please read this first</h3>
      <p>Your answers suggest things may feel very hard right now, and your safety matters more than any score.</p>
      <ul><li>If you are in immediate danger or might act on thoughts of harming yourself, call <a href="tel:999">999</a> now.</li>
      <li>Go to the nearest hospital emergency department, or ask someone to take you.</li>
      <li>Contact a trusted person — family, a friend, a teacher — and tell them honestly how you feel. Stay with people tonight.</li></ul>
      <p>MindHarbor is not an emergency service, but our therapists can support you once you are safe. You deserve support, and asking for it is strength, not weakness.</p></div>`:""}
    <div class="grid g2">
      <div class="score-band band-${mc}"><p class="eyebrow">Mood score</p>
        <h2 style="margin:4px 0">${mood} <span class="small muted">/ 27 · ${mt}</span></h2><p>${mg}</p></div>
      <div class="score-band band-${ac}"><p class="eyebrow">Anxiety score</p>
        <h2 style="margin:4px 0">${anx} <span class="small muted">/ 21 · ${at}</span></h2><p>${ag}</p></div>
    </div>
    <div class="card"><h3>Suggested next steps</h3>
    <ul>
      <li>${mood>=10||anx>=10?"Book a first session — a therapist can turn these numbers into a real plan with you.":"Keep a simple mood note for two weeks; your dashboard has a one-tap mood journal."}</li>
      <li>Try the guided breathing below when anxiety spikes; longer out-breaths calm the body alarm.</li>
      <li>Retake this check in two weeks to see your direction of travel.</li>
    </ul>
    <p style="display:flex;gap:10px;flex-wrap:wrap">
      <a class="btn" href="book.html">Book a session</a>
      <a class="btn ghost" href="match.html">Find my therapist</a>
      ${currentUser()?`<a class="btn ghost" href="dashboard.html">See my saved results</a>`:`<a class="btn ghost" href="signup.html">Create an account to track results</a>`}
    </p>
    <p class="small muted">Your result has been saved on this device${currentUser()?" and appears in your dashboard":""}. This check does not diagnose any condition.</p></div>`;
    $("#sc-result").scrollIntoView({behavior:"smooth"});
    toast("Self-check complete. Be kind to yourself.",true);
  };
  bindBreathing("sc-breath");reveal();
}

/* ---------- pricing & checkout ---------- */
function cart(){return store.get("cart",[]);}
function addToCart(id){
  const c=cart();const line=c.find(x=>x.id===id);
  if(line)line.qty++;else c.push({id,qty:1});
  store.set("cart",c);toast("Added to your checkout.",true);
}
function pagePricing(){
  app.innerHTML=`<div style="padding-top:36px"><p class="eyebrow">Fees &amp; plans</p>
  <h1>Honest fees, <em class="accent">no surprises</em></h1>
  <p class="muted" style="max-width:700px">Individual sessions run ${taka(1500)}–${taka(2500)} depending on therapist and service. Couples ${taka(2600)}, family ${taka(2800)}, groups from ${taka(700)}. Pay at the session, by bKash, or buy a pack below.</p></div>

  <section class="block"><h2>Session packs &amp; plans</h2>
  <div class="grid g3">${PACKS.map(p=>`<article class="card reveal">
    <h3>${esc(p.name)}</h3><p class="muted small">${esc(p.note)}</p>
    <p><span class="price">${taka(p.price)}</span> <span class="muted" style="text-decoration:line-through">${taka(p.was)}</span></p>
    <button class="btn sm" data-pack="${p.id}">Add to checkout</button></article>`).join("")}</div>
  <p class="small muted" style="margin-top:12px">Promo codes: <strong>HARBOR10</strong> (10% off), <strong>FIRSTSTEP</strong> (15% off your first pack), <strong>STUDENT15</strong> (15% with student ID shown at first session).</p></section>

  <section class="block"><div class="grid g2" style="align-items:start">
    <div class="card"><p class="eyebrow">Sliding scale</p><h2 style="margin-top:4px">Therapy should fit your <em class="accent">life</em></h2>
    <p class="muted">A limited number of reduced-fee places are held each month for students, early-career professionals and anyone going through a hard season. Use the calculator to see your adjusted fee, then mention it when you book — no proof of income theatre, just an honest conversation.</p>
    <label for="income">Your monthly household income</label>
    <select id="income">
      <option value="0">Under ৳30,000</option><option value="1">৳30,000 – ৳60,000</option>
      <option value="2" selected>৳60,000 – ৳1,20,000</option><option value="3">৳1,20,000 – ৳2,50,000</option>
      <option value="4">Over ৳2,50,000</option></select>
    <label for="base-fee">Standard session fee</label>
    <select id="base-fee"><option value="1500">৳1,500 (online therapy)</option>
    <option value="1800" selected>৳1,800 (individual therapy)</option>
    <option value="2200">৳2,200 (senior therapist)</option></select>
    <div class="score-band band-low" id="scale-result" style="margin-bottom:0"></div></div>
    <div>
      <div class="rounded reveal" style="aspect-ratio:4/3"><img src="${IMG.video}" alt="A secure video therapy session from home"></div>
      <div class="card" style="margin-top:18px"><h3>Good to know</h3>
      <ul><li>Free cancellation or rescheduling up to 12 hours before.</li>
      <li>Late cancellations are charged at 50% so the hour can be offered to someone waiting.</li>
      <li>Session packs never expire early — validity is printed on each pack.</li>
      <li>Workplace EAP pricing is custom; see <a href="service.html?id=eap">Workplace EAP</a>.</li></ul>
      <a class="btn" href="book.html">Book a session</a></div>
    </div>
  </div></section>

  <section class="block"><h2>Fees by service</h2><div class="card" style="overflow-x:auto">
  <table class="table"><thead><tr><th>Service</th><th>Length</th><th>Fee</th><th></th></tr></thead>
  <tbody>${SERVICES.map(s=>`<tr><td><a href="service.html?id=${s.id}">${esc(s.name)}</a></td><td>${s.dur} min</td>
  <td>${taka(s.price)}</td><td><a class="btn sm ghost" href="book.html?service=${s.id}">Book</a></td></tr>`).join("")}</tbody></table></div></section>`;
  function calc(){
    const band=+$("#income").value,base=+$("#base-fee").value;
    const factors=[.45,.6,.8,1,1],labels=["55% reduction","40% reduction","20% reduction","standard fee","standard fee — thank you for helping fund reduced places"];
    const fee=Math.round(base*factors[band]/50)*50;
    $("#scale-result").innerHTML=`<strong>Your adjusted fee: <span class="price">${taka(fee)}</span> per session</strong>
    <br><span class="small">${labels[band]} on the ${taka(base)} standard fee. Mention “sliding scale” when booking or in the booking note.</span>`;
  }
  $("#income").onchange=calc;$("#base-fee").onchange=calc;calc();
  $$("[data-pack]").forEach(b=>b.onclick=()=>{addToCart(b.dataset.pack);
    if(confirm("Added. Go to checkout now?"))location.href="checkout.html";});
  reveal();
}

function pageCheckout(){
  let promo=store.get("promo",null);
  app.innerHTML=`<div style="max-width:900px;margin:0 auto;padding-top:36px">
  <p class="eyebrow">Checkout</p><h1>Almost <em class="accent">there</em></h1><div id="co-body"></div></div>`;
  function totals(){
    const lines=cart().map(l=>({...PACKS.find(p=>p.id===l.id),qty:l.qty})).filter(x=>x.name);
    const sub=lines.reduce((a,l)=>a+l.price*l.qty,0);
    const discount=promo&&PROMOS[promo]?Math.round(sub*PROMOS[promo].off):0;
    return {lines,sub,discount,total:sub-discount};
  }
  function draw(){
    const {lines,sub,discount,total}=totals(),u=currentUser();
    if(!lines.length){
      $("#co-body").innerHTML=`<div class="empty card"><p style="font-size:2rem;margin:0">🌿</p>
      <h3>Your checkout is empty</h3><p>Session packs and plans live on the fees page.</p>
      <a class="btn" href="pricing.html">See packs &amp; plans</a></div>`;return;
    }
    $("#co-body").innerHTML=`<div class="grid g2" style="align-items:start">
    <div class="card"><h3>Your items</h3>
      ${lines.map(l=>`<div class="kv"><span><strong>${esc(l.name)}</strong><br>
        <span class="small muted">${taka(l.price)} each</span></span>
        <span style="display:flex;gap:6px;align-items:center">
          <button class="icon-btn" data-dec="${l.id}" aria-label="Remove one">−</button>
          <strong>${l.qty}</strong>
          <button class="icon-btn" data-inc="${l.id}" aria-label="Add one">+</button></span></div>`).join("")}
      <label for="promo">Promo code</label>
      <div style="display:flex;gap:8px"><input id="promo" value="${esc(promo||"")}" style="text-transform:uppercase">
      <button class="btn ghost" id="apply-promo" type="button">Apply</button></div>
      <div class="err" id="promo-err">That code is not recognised. Try HARBOR10.</div>
      ${promo&&PROMOS[promo]?`<p class="small" style="color:var(--good)"><strong>${esc(PROMOS[promo].label)}.</strong></p>`:""}
      <div style="margin-top:16px">
        <div class="kv"><span>Subtotal</span><strong>${taka(sub)}</strong></div>
        <div class="kv"><span>Discount</span><strong>− ${taka(discount)}</strong></div>
        <div class="kv" style="border:0"><span>Total</span><strong class="price">${taka(total)}</strong></div>
      </div></div>
    <div class="card"><h3>Payment details</h3>
    ${u?"":`<p class="small muted">Orders save to your account. <a href="login.html?next=checkout.html">Sign in</a> or <a href="signup.html?next=checkout.html">create an account</a> to complete this purchase.</p>`}
    <form id="co-form" novalidate>
      <label for="co-name">Full name</label><input id="co-name" value="${esc(u?u.name:"")}">
      <div class="err" id="e-co-name">Please enter your name.</div>
      <label for="co-email">Email for your receipt</label><input id="co-email" type="email" value="${esc(u?u.email:"")}">
      <div class="err" id="e-co-email">Enter a valid email address.</div>
      <label for="co-method">Payment method</label>
      <select id="co-method"><option>bKash</option><option>Nagad</option><option>Bank transfer</option><option>Pay at the centre</option></select>
      <label for="co-txn">Transaction ID (for bKash / Nagad / bank)</label><input id="co-txn">
      <div class="err" id="e-co-txn">Enter the transaction ID from your payment app, or choose “Pay at the centre”.</div>
      <p class="small muted">Send <strong>${taka(total)}</strong> to our merchant number <strong>01712-345678</strong>, then enter the transaction ID. We verify and activate your pack within one working day.</p>
      <button class="btn" type="submit" style="width:100%;justify-content:center">Place order · ${taka(total)}</button>
    </form></div></div>`;
    $$("[data-inc]").forEach(b=>b.onclick=()=>{addToCart(b.dataset.inc);draw();});
    $$("[data-dec]").forEach(b=>b.onclick=()=>{
      let c=cart();const line=c.find(x=>x.id===b.dataset.dec);
      if(line){line.qty--;if(line.qty<=0)c=c.filter(x=>x.id!==line.id);}
      store.set("cart",c);draw();});
    $("#apply-promo").onclick=()=>{
      const code=$("#promo").value.trim().toUpperCase();
      if(PROMOS[code]){promo=code;store.set("promo",code);toast(PROMOS[code].label+".",true);draw();}
      else{$("#promo-err").style.display="block";}
    };
    $("#co-form").onsubmit=e=>{
      e.preventDefault();
      if(!requireLogin("checkout.html"))return;
      const name=$("#co-name").value.trim(),email=$("#co-email").value.trim(),
        method=$("#co-method").value,txn=$("#co-txn").value.trim();
      let ok=true;
      const check=(id,valid)=>{$("#"+id).style.display=valid?"none":"block";if(!valid)ok=false;};
      check("e-co-name",name.length>=2);
      check("e-co-email",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
      check("e-co-txn",method==="Pay at the centre"||txn.length>=6);
      if(!ok)return;
      const {lines,sub,discount,total}=totals();
      const ref="MH-ORD-"+Math.random().toString(36).slice(2,8).toUpperCase();
      const orders=store.get("orders",[]);
      orders.unshift({id:ref,items:lines.map(l=>({name:l.name,qty:l.qty,price:l.price})),
        subtotal:sub,discount,total,method,txn:txn||"—",name,email,
        status:method==="Pay at the centre"?"Pay at centre":"Verification pending",
        date:new Date().toISOString()});
      store.set("orders",orders);store.set("cart",[]);store.set("promo",null);
      $("#co-body").innerHTML=`<div class="card" style="text-align:center;padding:44px 24px">
        <p style="font-size:2.4rem;margin:0">🌿</p><h2>Order placed, ${esc(name.split(" ")[0])}.</h2>
        <p class="muted">Order reference <strong>${ref}</strong> · Total <strong>${taka(total)}</strong> via ${esc(method)}.</p>
        <p class="small muted">${method==="Pay at the centre"?"Pay at reception before your first session and your pack activates immediately.":
        "We will verify transaction "+esc(txn)+" and email your receipt to "+esc(email)+" within one working day."}</p>
        <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <a class="btn" href="dashboard.html">See my orders</a>
          <a class="btn ghost" href="book.html">Book a session</a></p></div>`;
      toast("Order "+ref+" placed.",true);
    };
  }
  draw();
}

/* ---------- groups ---------- */
function groupStart(g){
  const d=new Date();d.setDate(d.getDate()+g.startOffset);
  return fmtDate(d);
}
function pageGroups(){
  const enrolled=()=>store.get("enrolments",[]);
  app.innerHTML=`<div style="padding-top:36px"><p class="eyebrow">Groups &amp; workshops</p>
  <h1>Healing is easier <em class="accent">together</em></h1>
  <p class="muted" style="max-width:700px">Small, therapist-led groups of six to twelve people. Enrol below and your seat is held; cancel anytime from your dashboard before the group starts.</p></div>
  <div class="grid g3" id="g-list"></div>
  <section class="block"><div class="card"><h3>How groups work</h3>
  <ul><li>A short screening call with the facilitator before your first session, so the group fits you.</li>
  <li>What is shared in the group stays in the group — confidentiality is agreed together in week one.</li>
  <li>Fees are per session unless stated; sliding-scale places exist in every group.</li></ul></div></section>`;
  function draw(){
    const mine=enrolled();
    $("#g-list").innerHTML=GROUPS.map(g=>{
      const isIn=mine.includes(g.id);
      const left=g.seats-(isIn?1:0)- (hashStr(g.id)%3);
      return `<article class="card svc-card reveal"><div class="thumb"><img src="${g.img}" alt="${esc(g.name)}" loading="lazy"></div>
      <div class="body"><span class="chip">${esc(g.format)}</span>
      <h3>${esc(g.name)}</h3>
      <p class="muted small">${esc(g.desc)}</p>
      <div class="small">
        <div class="kv"><span>Facilitator</span><strong>${esc(g.facilitator)}</strong></div>
        <div class="kv"><span>Meets</span><strong>${esc(g.when)}</strong></div>
        <div class="kv"><span>Starts</span><strong>${groupStart(g)} · ${g.weeks} weeks</strong></div>
        <div class="kv" style="border:0"><span>Seats left</span><strong>${left} of ${g.seats}</strong></div>
      </div>
      <div class="foot"><span class="price">${taka(g.price)} <small>/ session</small></span>
      ${isIn?`<button class="btn sm ghost" data-leave="${g.id}">Leave group</button>`
            :`<button class="btn sm" data-join="${g.id}" ${left<=0?"disabled":""}>${left<=0?"Group full":"Enrol"}</button>`}
      </div></div></article>`;
    }).join("");
    $$("[data-join]").forEach(b=>b.onclick=()=>{
      if(!requireLogin("groups.html"))return;
      store.set("enrolments",[...enrolled(),b.dataset.join]);
      toast("Seat held — see you at the first session.",true);draw();reveal();
    });
    $$("[data-leave]").forEach(b=>b.onclick=()=>{
      store.set("enrolments",enrolled().filter(x=>x!==b.dataset.leave));
      toast("Enrolment cancelled. Your seat is released.");draw();reveal();
    });
    reveal();
  }
  draw();
}

/* ---------- journal ---------- */
function pageJournal(){
  const cats=["All",...new Set(ARTICLES.map(a=>a.cat))];
  app.innerHTML=`<div style="padding-top:36px"><p class="eyebrow">The MindHarbor Journal</p>
  <h1>Reading for <em class="accent">hard weeks</em></h1>
  <p class="muted" style="max-width:680px">Plain-language writing from our therapists on anxiety, sleep, relationships, grief and growing up. Save articles with the heart to read later.</p></div>
  <div class="toolbar">
    <div><label for="q">Search articles</label><input id="q" type="search"></div>
    <div style="flex:0 1 220px"><label for="cat">Topic</label><select id="cat">${cats.map(c=>`<option>${esc(c)}</option>`).join("")}</select></div>
  </div>
  <p class="small muted" id="count"></p><div class="grid g3" id="list"></div>`;
  function draw(){
    const q=$("#q").value.trim().toLowerCase(),cat=$("#cat").value;
    const list=ARTICLES.filter(a=>(cat==="All"||a.cat===cat)&&
      (!q||(a.title+" "+a.cat+" "+a.body.join(" ")).toLowerCase().includes(q)));
    $("#count").textContent=list.length+" of 8 articles";
    $("#list").innerHTML=list.length?list.map(articleCard).join(""):
      `<div class="empty card" style="grid-column:1/-1">No article matches that search. Try “sleep” or “anxiety”.</div>`;
    bindFavs();reveal();
  }
  ["q","cat"].forEach(id=>$("#"+id).addEventListener("input",draw));
  draw();
}
function pageArticle(){
  const a=ARTICLES.find(x=>x.id===qs.get("id"))||ARTICLES[0];
  const fav=favs("articles").includes(a.id);
  const more=ARTICLES.filter(x=>x.id!==a.id).slice(0,3);
  app.innerHTML=`<article style="max-width:760px;margin:0 auto;padding-top:32px">
  <p class="small"><a href="journal.html">← The Journal</a></p>
  <span class="chip peach">${esc(a.cat)}</span>
  <h1>${esc(a.title)}</h1>
  <p class="muted">By ${esc(a.author)} · ${a.read} minute read</p>
  <div class="rounded reveal" style="aspect-ratio:16/9;margin:20px 0"><img src="${a.img}" alt="${esc(a.title)}"></div>
  ${a.body.map(p=>`<p style="font-size:1.06rem;color:var(--ink2)">${esc(p)}</p>`).join("")}
  <div class="card" style="margin:28px 0"><h3>Reading this because it feels familiar?</h3>
  <p class="muted">You do not have to carry it alone. A first session is a conversation, not a commitment.</p>
  <p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="book.html">Book a session</a>
  <button class="btn ghost" id="fav-btn">${fav?"♥ Saved":"♡ Save this article"}</button></p></div>
  </article>
  <section class="block"><h2>Keep reading</h2><div class="grid g3">${more.map(articleCard).join("")}</div></section>`;
  $("#fav-btn").onclick=e=>{const on=toggleFav("articles",a.id,null);e.target.textContent=on?"♥ Saved":"♡ Save this article";};
  bindFavs();reveal();
}

/* ---------- reviews ---------- */
function pageReviews(){
  const mine=()=>store.get("myReviews",[]);
  app.innerHTML=`<div style="padding-top:36px"><p class="eyebrow">Client stories</p>
  <h1>In their <em class="accent">own words</em></h1>
  <p class="muted" style="max-width:680px">Shared with permission; names shortened for privacy. Filter by service, or add your own story below.</p></div>
  <div class="toolbar">
    <div style="flex:0 1 260px"><label for="f-service">Service</label><select id="f-service"><option>All services</option></select></div>
    <div style="flex:0 1 200px"><label for="f-rating">Minimum rating</label>
    <select id="f-rating"><option value="0">Any rating</option><option value="5">5 stars</option><option value="4">4 stars and up</option></select></div>
  </div>
  <p class="small muted" id="count"></p><div class="grid g3" id="list"></div>
  <section class="block"><div class="grid g2" style="align-items:start">
    <div class="card"><h2 style="margin-top:0">Share your story</h2>
    <form id="r-form" novalidate>
      <label for="r-name">Your name (or “Anonymous”)</label><input id="r-name">
      <div class="err" id="e-r-name">Please enter a name, or write Anonymous.</div>
      <label for="r-service">Service you used</label>
      <select id="r-service">${SERVICES.map(s=>`<option>${esc(s.name)}</option>`).join("")}</select>
      <label>Your rating</label>
      <div class="pill-row" id="r-stars">${[1,2,3,4,5].map(n=>`<button type="button" class="pill ${n===5?"on":""}" data-star="${n}">${n} ★</button>`).join("")}</div>
      <label for="r-text">Your story</label><textarea id="r-text" rows="4"></textarea>
      <div class="err" id="e-r-text">Please write at least a sentence (20 characters).</div>
      <p style="margin-top:16px"><button class="btn" type="submit">Publish my story</button></p>
    </form></div>
    <div class="rounded reveal" style="aspect-ratio:4/3"><img src="${IMG.family}" alt="A family talking together at home"></div>
  </div></section>`;
  let rating=5;
  $$("#r-stars .pill").forEach(b=>b.onclick=()=>{rating=+b.dataset.star;
    $$("#r-stars .pill").forEach(x=>x.classList.toggle("on",+x.dataset.star<=rating));});
  function all(){return [...mine(),...SEED_REVIEWS];}
  function draw(){
    const svcSel=$("#f-service"),cur=svcSel.value;
    const services=["All services",...new Set(all().map(r=>r.service))];
    svcSel.innerHTML=services.map(s=>`<option ${s===cur?"selected":""}>${esc(s)}</option>`).join("");
    const min=+$("#f-rating").value;
    const list=all().filter(r=>(svcSel.value==="All services"||r.service===svcSel.value)&&r.rating>=min);
    $("#count").textContent=list.length+" stories · average "+
      (all().reduce((a,r)=>a+r.rating,0)/all().length).toFixed(1)+" stars";
    $("#list").innerHTML=list.length?list.map(r=>`<article class="card reveal">
      <div class="stars">${stars(r.rating)}</div><p>“${esc(r.text)}”</p>
      <p class="small muted"><strong>${esc(r.name)}</strong> · ${esc(r.area||"Dhaka")} · ${esc(r.service)} · ${esc(r.date)}</p></article>`).join(""):
      `<div class="empty card" style="grid-column:1/-1">No stories match those filters yet.</div>`;
    reveal();
  }
  ["f-service","f-rating"].forEach(id=>$("#"+id).addEventListener("input",draw));
  $("#r-form").onsubmit=e=>{
    e.preventDefault();
    const name=$("#r-name").value.trim(),text=$("#r-text").value.trim();
    let ok=true;
    const check=(id,valid)=>{$("#"+id).style.display=valid?"none":"block";if(!valid)ok=false;};
    check("e-r-name",name.length>=2);check("e-r-text",text.length>=20);
    if(!ok)return;
    const list=mine();
    list.unshift({name,area:"Dhaka",service:$("#r-service").value,rating,text,date:"Just now"});
    store.set("myReviews",list);
    e.target.reset();draw();
    toast("Thank you — your story is published above.",true);
    $("#list").scrollIntoView({behavior:"smooth"});
  };
  draw();reveal();
}

/* ---------- about / contact / faq / policies ---------- */
function pageAbout(){
  app.innerHTML=`<div class="hero">
    <div><p class="eyebrow">About MindHarbor</p>
    <h1>A harbour, not a <em class="accent">hospital corridor</em>.</h1>
    <p style="color:var(--ink2);font-size:1.05rem">MindHarbor began in 2019 in two rented rooms in Dhanmondi, founded by clinical psychologist Dr. Farhana Rahman on a simple belief: people heal better in places that feel human. Today nine therapists and a consultant psychiatrist see clients in person and by video across Bangladesh.</p>
    <div class="stats"><div><b>2019</b><span>founded in Dhanmondi</span></div>
    <div><b>6,400+</b><span>sessions held</span></div>
    <div><b>64</b><span>districts reached by video</span></div></div></div>
    <div class="arch reveal"><img src="${IMG.hero}" alt="A therapy session at MindHarbor"></div>
  </div>
  <section class="block"><div class="grid g3">
    ${[["Confidential, always","What you share stays between you and your therapist, within clear safety limits we explain in session one."],
       ["Bangla-first care","Therapy in the language you dream in — Bangla, English, or the mix your family actually speaks."],
       ["Honest fees","Transparent pricing, session packs, and a sliding scale so cost is a conversation, not a barrier."],
       ["Qualified, supervised","Every therapist is credentialed and in regular clinical supervision. Our psychiatrist coordinates medication care."],
       ["No judgement","Faith, family, identity, choices — you will be met with curiosity and respect, never lectures."],
       ["Measured progress","We check in on goals every fourth session and adjust together. You should feel the difference."]]
      .map(([h,p])=>`<article class="card reveal"><h3>${h}</h3><p class="muted">${p}</p></article>`).join("")}
  </div></section>
  <section class="block"><div class="grid g2" style="align-items:center">
    <div class="blob reveal" style="aspect-ratio:4/3"><img src="${IMG.meditation}" alt="A quiet moment of meditation"></div>
    <div><h2>Why “harbour”?</h2>
    <p class="muted">A harbour is where boats shelter during rough weather — not forever, just until the sea calms and they can sail again. That is how we see therapy: a safe place to repair, restock and chart the next leg, at your pace.</p>
    <p><a class="btn" href="therapists.html">Meet the team</a> <a class="btn ghost" href="contact.html">Visit us</a></p></div>
  </div></section>`;
  reveal();
}
function pageContact(){
  app.innerHTML=`<div style="padding-top:36px"><p class="eyebrow">Contact</p>
  <h1>Talk to a <em class="accent">human</em> first</h1>
  <p class="muted" style="max-width:680px">Questions about fees, fit, or whether therapy is right for you? Write or call — our care coordinator replies within one working day.</p></div>
  <div class="grid g2" style="align-items:start;margin-top:10px">
    <div class="card"><h3>Send a message</h3>
    <form id="c-form" novalidate>
      <label for="c-name">Your name</label><input id="c-name" autocomplete="name">
      <div class="err" id="e-c-name">Please enter your name.</div>
      <label for="c-contact">Email or mobile number</label><input id="c-contact">
      <div class="err" id="e-c-contact">Enter a valid email or Bangladeshi mobile number.</div>
      <label for="c-topic">Topic</label>
      <select id="c-topic"><option>Booking a session</option><option>Fees &amp; sliding scale</option>
      <option>Choosing a therapist</option><option>Groups &amp; workshops</option>
      <option>Workplace EAP</option><option>Something else</option></select>
      <label for="c-msg">Your message</label><textarea id="c-msg" rows="5"></textarea>
      <div class="err" id="e-c-msg">Please write a few words (at least 10 characters).</div>
      <p style="margin-top:16px"><button class="btn" type="submit">Send message</button></p>
    </form><div id="c-done"></div></div>
    <div>
      <div class="rounded reveal" style="aspect-ratio:16/10"><img src="${IMG.room}" alt="Inside MindHarbor, Dhanmondi"></div>
      <div class="card" style="margin-top:18px"><h3>Visit or call</h3>
        <div class="kv"><span>Address</span><strong>${CONTACT.address}</strong></div>
        <div class="kv"><span>Hotline</span><strong><a href="${CONTACT.phoneHref}">${CONTACT.phone}</a></strong></div>
        <div class="kv"><span>Mobile</span><strong><a href="tel:+8801712345678">${CONTACT.mobile}</a></strong></div>
        <div class="kv"><span>Email</span><strong><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></strong></div>
        <div class="kv" style="border:0"><span>Hours</span><strong>${CONTACT.hours}</strong></div>
        <p class="small muted">Nearest landmarks: Dhanmondi Lake, Road 5. Rickshaw and CNG access at the gate; limited parking on Road 5.</p>
      </div>
    </div>
  </div>`;
  $("#c-form").onsubmit=e=>{
    e.preventDefault();
    const name=$("#c-name").value.trim(),contact=$("#c-contact").value.trim(),
      topic=$("#c-topic").value,msg=$("#c-msg").value.trim();
    let ok=true;
    const check=(id,valid)=>{$("#"+id).style.display=valid?"none":"block";if(!valid)ok=false;};
    check("e-c-name",name.length>=2);
    check("e-c-contact",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)||/^(\+880|0)1[3-9]\d{8}$/.test(contact.replace(/[\s-]/g,"")));
    check("e-c-msg",msg.length>=10);
    if(!ok)return;
    const msgs=store.get("messages",[]);
    msgs.unshift({name,contact,topic,msg,date:new Date().toISOString(),status:"Received"});
    store.set("messages",msgs);
    e.target.reset();
    $("#c-done").innerHTML=`<div class="score-band band-low" style="margin-top:16px">
      <strong>Message received, ${esc(name.split(" ")[0])}.</strong><br>
      <span class="small">Our care coordinator will reply to ${esc(contact)} within one working day. Your message is also saved under My MindHarbor if you are signed in.</span></div>`;
    toast("Message sent to MindHarbor.",true);
  };
  reveal();
}
function pageFaq(){
  const faqs=[
   ["How do I know if therapy is right for me?","If something is affecting your sleep, work, relationships or enjoyment of life for more than a few weeks, therapy is worth trying. You do not need a diagnosis or a crisis. A first session is a conversation about fit — many people decide after one meeting."],
   ["What happens in the first session?","Your therapist listens to your story, asks about your goals, explains confidentiality, and suggests a plan. You share only what you are ready to share. Read our Journal article “What actually happens in a first therapy session?” for a fuller picture."],
   ["Is what I say confidential?","Yes. Session content stays between you and your therapist. The only exceptions are serious risk of harm to you or others, or a court order — and your therapist explains these limits clearly in session one, before you share anything sensitive."],
   ["How much does it cost, and is there a sliding scale?","Individual sessions are ৳1,500–2,500 depending on therapist and service; groups start at ৳700. A sliding scale reduces fees by up to 55% based on household income — try the calculator on the Fees page, then mention it when booking."],
   ["Can I do therapy by video from outside Dhaka?","Yes — secure video sessions reach all of Bangladesh, and many clients join from Chattogram, Sylhet, Khulna and abroad. All you need is a phone or laptop, a private corner, and a reasonable connection."],
   ["How often will I come, and for how long?","Most people start weekly. Some concerns ease in 6–8 sessions; deeper patterns take longer. We review progress every fourth session together, and you can pause or stop whenever you wish."],
   ["Can I change my therapist?","Absolutely, and without awkwardness. Fit matters more than loyalty. Tell our care coordinator or simply book with someone else — your notes transfer only with your consent."],
   ["Do you prescribe medication?","Our consultant psychiatrist, Dr. Imran Kabir, reviews diagnosis and medication and coordinates with your therapist. Psychologists and counsellors do not prescribe, but they will tell you honestly if a psychiatry review could help."],
   ["What is your cancellation policy?","Cancel or reschedule free of charge up to 12 hours before your session, from your dashboard or by phone. Later cancellations are charged at 50%, because that hour could have gone to someone on the waiting list."],
   ["I am a parent. Will you tell me what my teenager says?","Teen sessions are confidential, with parents kept in the loop on themes, safety and progress — not transcripts. We agree the boundaries together in the first family meeting, so everyone knows where they stand."]];
  app.innerHTML=`<div style="max-width:820px;margin:0 auto;padding-top:36px">
  <p class="eyebrow">Questions &amp; answers</p><h1>Everything you are <em class="accent">wondering</em></h1>
  <div id="crisis" class="crisis-panel"><h3 style="color:#fff;margin-top:0">In crisis right now?</h3>
  <p>MindHarbor is not an emergency service and our inbox is not monitored around the clock.</p>
  <ul><li>Immediate danger: call <a href="tel:999">999</a>.</li>
  <li>Go to the nearest hospital emergency department, or ask someone to take you.</li>
  <li>Contact a trusted person and stay with people until you feel safer.</li></ul>
  <p>Once you are safe, we would be honoured to support your recovery. Book a session or call <a href="${CONTACT.phoneHref}">${CONTACT.phone}</a> during opening hours.</p></div>
  ${faqs.map(([q,a])=>`<div class="faq-item"><button class="faq-q">${esc(q)}<span>+</span></button>
    <div class="faq-a">${esc(a)}</div></div>`).join("")}
  <p style="margin-top:26px">Still curious? <a href="contact.html">Ask us directly</a> or read <a href="journal.html">the Journal</a>.</p>
  </div>`;
  $$(".faq-item").forEach(item=>{
    item.querySelector(".faq-q").onclick=()=>{
      const open=item.classList.contains("open");
      $$(".faq-item").forEach(x=>{x.classList.remove("open");x.querySelector(".faq-q span").textContent="+";});
      if(!open){item.classList.add("open");item.querySelector(".faq-q span").textContent="−";}
    };
  });
  if(location.hash==="#crisis")$("#crisis").scrollIntoView();
}
function pagePolicies(){
  const sections=[
   ["Confidentiality","Everything you share in therapy is confidential. Your therapist keeps brief clinical notes stored securely, accessible only to your treating team. We break confidentiality only where there is serious risk of harm to you or another person, suspected abuse of a child or vulnerable adult, or a binding court order — and, wherever safe, we discuss it with you first."],
   ["Cancellations & rescheduling","Cancel or reschedule free of charge up to 12 hours before your session, from your dashboard or by calling "+CONTACT.phone+". Cancellations inside 12 hours, and missed sessions, are charged at 50% of the fee. If we ever need to cancel, you are offered the next available slot or a full refund of any prepaid amount."],
   ["Fees & payment","Fees are shown before you book and never change mid-session. We accept cash, bKash, Nagad and bank transfer. Session packs are valid for the period printed on the pack and are transferable to a family member on request. Sliding-scale fees are agreed for three months at a time and reviewed together."],
   ["Video sessions","Video sessions use an encrypted link sent to your email shortly before the appointment. Please join from a private space and do not record sessions. If the connection fails for more than ten minutes, we reschedule the remainder free of charge."],
   ["Children & teenagers","For clients under 18, a parent or guardian consents to therapy and joins the first meeting. Session content remains confidential to the young person within safety limits, while parents receive themes, progress and guidance."],
   ["Emergencies","MindHarbor is not an emergency or crisis service. If you are in immediate danger, call 999 or go to the nearest hospital emergency department. Our therapists will always help you build a safety plan for difficult moments between sessions."],
   ["Your account & data","Your MindHarbor account, bookings, mood journal and self-check results are stored in this browser on your device. Your password is kept only as a salted cryptographic hash — never in readable form and never sent anywhere. Clearing your browser data removes this local record; contact us if you need help."],
   ["Complaints & feedback","If something about your care does not feel right, please tell your therapist or our care coordinator at "+CONTACT.email+". We acknowledge every concern within two working days and aim to resolve it together."]];
  app.innerHTML=`<div style="max-width:820px;margin:0 auto;padding-top:36px">
  <p class="eyebrow">Policies</p><h1>Clear terms, <em class="accent">kindly kept</em></h1>
  ${sections.map(([h,p])=>`<section class="block" style="margin:30px 0"><h2>${esc(h)}</h2><p class="muted">${esc(p)}</p></section>`).join("")}
  <p>Questions about any policy? <a href="contact.html">Contact us</a> or call <a href="${CONTACT.phoneHref}">${CONTACT.phone}</a>.</p></div>`;
}

/* ---------- auth pages ---------- */
function authShell(title,sub,inner){
  app.innerHTML=`<div style="max-width:520px;margin:0 auto;padding-top:40px">
  <div style="text-align:center"><span class="logo-mark" style="width:54px;height:54px;font-size:1.5rem;display:inline-grid">⌂</span>
  <h1 style="font-size:2.2rem">${title}</h1><p class="muted">${sub}</p></div>
  <div class="card" style="margin-top:22px">${inner}</div></div>`;
}
function pageSignup(){
  if(currentUser()){location.href="dashboard.html";return;}
  authShell("Create your account","Book sessions, track your mood journal and keep your self-check results in one calm place.",`
  <form id="su-form" novalidate>
    <label for="su-name">Full name</label><input id="su-name" autocomplete="name">
    <div class="err" id="e-su-name">Please enter your name.</div>
    <label for="su-email">Email</label><input id="su-email" type="email" autocomplete="email">
    <div class="err" id="e-su-email">Enter a valid email address.</div>
    <label for="su-phone">Mobile number</label><input id="su-phone" autocomplete="tel">
    <div class="err" id="e-su-phone">Enter a valid Bangladeshi mobile number, like 01712345678.</div>
    <label for="su-pass">Password (at least 8 characters)</label><input id="su-pass" type="password" autocomplete="new-password">
    <div class="err" id="e-su-pass">Use at least 8 characters.</div>
    <label for="su-pass2">Repeat password</label><input id="su-pass2" type="password" autocomplete="new-password">
    <div class="err" id="e-su-pass2">Passwords do not match.</div>
    <div class="err" id="e-su-exists">An account with this email already exists. Try signing in instead.</div>
    <p style="margin-top:18px"><button class="btn" type="submit" style="width:100%;justify-content:center">Create my account</button></p>
    <p class="small muted" style="text-align:center">Your password is stored only as a salted cryptographic hash in this browser — never in readable form, never sent anywhere.</p>
    <p class="small" style="text-align:center">Already have an account? <a href="login.html">Sign in</a></p>
  </form>`);
  $("#su-form").onsubmit=async e=>{
    e.preventDefault();
    const name=$("#su-name").value.trim(),email=$("#su-email").value.trim().toLowerCase(),
      phone=$("#su-phone").value.replace(/[\s-]/g,""),pass=$("#su-pass").value,pass2=$("#su-pass2").value;
    let ok=true;
    const check=(id,valid)=>{$("#"+id).style.display=valid?"none":"block";if(!valid)ok=false;};
    check("e-su-name",name.length>=2);
    check("e-su-email",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    check("e-su-phone",/^(\+880|0)1[3-9]\d{8}$/.test(phone));
    check("e-su-pass",pass.length>=8);
    check("e-su-pass2",pass===pass2);
    check("e-su-exists",!users().some(u=>u.email===email));
    if(!ok)return;
    const salt=newSalt(),hash=await hashPw(pass,salt);
    const list=users();list.push({name,email,phone,salt,hash,created:new Date().toISOString()});
    saveUsers(list);store.set("session",{email});
    toast("Welcome to MindHarbor, "+name.split(" ")[0]+".",true);
    location.href=qs.get("next")||"dashboard.html";
  };
}
function pageLogin(){
  if(currentUser()){location.href="dashboard.html";return;}
  authShell("Welcome back","Sign in to manage bookings, your mood journal and saved therapists.",`
  <form id="li-form" novalidate>
    <label for="li-email">Email</label><input id="li-email" type="email" autocomplete="email">
    <div class="err" id="e-li-email">Enter a valid email address.</div>
    <label for="li-pass">Password</label><input id="li-pass" type="password" autocomplete="current-password">
    <div class="err" id="e-li-pass">Please enter your password.</div>
    <div class="err" id="e-li-wrong">That email and password do not match an account here. Check them, or reset your password below.</div>
    <p style="margin-top:18px"><button class="btn" type="submit" style="width:100%;justify-content:center">Sign in</button></p>
    <p class="small" style="text-align:center"><a href="forgot.html">Forgot your password?</a> ·
    New to MindHarbor? <a href="signup.html">Create an account</a></p>
  </form>`);
  $("#li-form").onsubmit=async e=>{
    e.preventDefault();
    const email=$("#li-email").value.trim().toLowerCase(),pass=$("#li-pass").value;
    let ok=true;
    const check=(id,valid)=>{$("#"+id).style.display=valid?"none":"block";if(!valid)ok=false;};
    check("e-li-email",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    check("e-li-pass",pass.length>0);
    if(!ok)return;
    const user=users().find(u=>u.email===email);
    if(!user||await hashPw(pass,user.salt)!==user.hash){check("e-li-wrong",false);return;}
    store.set("session",{email});
    toast("Welcome back, "+user.name.split(" ")[0]+".",true);
    location.href=qs.get("next")||"dashboard.html";
  };
}
function pageForgot(){
  authShell("Reset your password","Enter your account email and we will show a verification code here to confirm it is you.",`
  <div id="fg-body">
  <form id="fg-form" novalidate>
    <label for="fg-email">Account email</label><input id="fg-email" type="email" autocomplete="email">
    <div class="err" id="e-fg-email">Enter a valid email address.</div>
    <div class="err" id="e-fg-none">No account with that email exists in this browser. Check the address, or create an account.</div>
    <p style="margin-top:18px"><button class="btn" type="submit" style="width:100%;justify-content:center">Send verification code</button></p>
    <p class="small" style="text-align:center">Remembered it? <a href="login.html">Sign in</a></p>
  </form></div>`);
  $("#fg-form").onsubmit=e=>{
    e.preventDefault();
    const email=$("#fg-email").value.trim().toLowerCase();
    const user=users().find(u=>u.email===email);
    $("#e-fg-email").style.display=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?"none":"block";
    $("#e-fg-none").style.display=user?"none":"block";
    if(!user)return;
    const code=String(Math.floor(100000+Math.random()*900000));
    store.set("reset",{email,code,expires:Date.now()+10*60*1000});
    $("#fg-body").innerHTML=`
    <div class="score-band band-low"><strong>Your verification code is ${code}</strong><br>
    <span class="small">Shown here because this account lives in your browser. It expires in 10 minutes.</span></div>
    <form id="fg2-form" novalidate>
      <label for="fg-code">Verification code</label><input id="fg-code" inputmode="numeric">
      <div class="err" id="e-fg-code">That code does not match, or it has expired. Request a new one.</div>
      <label for="fg-pass">New password (at least 8 characters)</label><input id="fg-pass" type="password" autocomplete="new-password">
      <div class="err" id="e-fg-pass">Use at least 8 characters.</div>
      <label for="fg-pass2">Repeat new password</label><input id="fg-pass2" type="password" autocomplete="new-password">
      <div class="err" id="e-fg-pass2">Passwords do not match.</div>
      <p style="margin-top:18px"><button class="btn" type="submit" style="width:100%;justify-content:center">Set new password</button></p>
      <p class="small" style="text-align:center"><a href="forgot.html">Request a new code</a></p>
    </form>`;
    $("#fg2-form").onsubmit=async ev=>{
      ev.preventDefault();
      const reset=store.get("reset",null);
      const pass=$("#fg-pass").value;
      let ok=true;
      const check=(id,valid)=>{$("#"+id).style.display=valid?"none":"block";if(!valid)ok=false;};
      check("e-fg-code",!!reset&&reset.email===email&&reset.code===$("#fg-code").value.trim()&&Date.now()<reset.expires);
      check("e-fg-pass",pass.length>=8);
      check("e-fg-pass2",pass===$("#fg-pass2").value);
      if(!ok)return;
      const salt=newSalt(),hash=await hashPw(pass,salt);
      saveUsers(users().map(u=>u.email===email?{...u,salt,hash}:u));
      store.set("reset",null);store.set("session",{email});
      toast("Password updated — you are signed in.",true);
      location.href="dashboard.html";
    };
  };
}

/* ---------- dashboard ---------- */
function pageDashboard(){
  const u=currentUser();
  if(!u){
    app.innerHTML=`<div class="empty card" style="max-width:560px;margin:60px auto">
    <p style="font-size:2.2rem;margin:0">⌂</p><h2>My MindHarbor</h2>
    <p class="muted">Sign in to see your bookings, mood journal, self-check history, saved therapists and orders.</p>
    <p><a class="btn" href="login.html?next=dashboard.html">Sign in</a>
    <a class="btn ghost" href="signup.html?next=dashboard.html">Create an account</a></p></div>`;
    return;
  }
  const today=dateKey(new Date());
  const bookings=store.get("bookings",[]).slice().sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
  const upcoming=bookings.filter(b=>b.status==="Confirmed"&&b.date>=today);
  const past=bookings.filter(b=>!(b.status==="Confirmed"&&b.date>=today));
  const mood=store.get("mood",{});
  const moodDays=Object.keys(mood).sort();
  let streak=0;{const d=new Date();
    if(!mood[dateKey(d)])d.setDate(d.getDate()-1);
    while(mood[dateKey(d)]){streak++;d.setDate(d.getDate()-1);}}
  const checks=store.get("selfchecks",[]);
  const orders=store.get("orders",[]);
  const enrolments=store.get("enrolments",[]);
  const messages=store.get("messages",[]);
  const savedSvc=favs("services").map(svcById).filter(Boolean);
  const savedTh=favs("therapists").map(thById).filter(Boolean);
  const savedArt=favs("articles").map(id=>ARTICLES.find(a=>a.id===id)).filter(Boolean);
  const last14=[];for(let i=13;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);last14.push(d);}

  app.innerHTML=`<div style="padding-top:36px"><p class="eyebrow">My MindHarbor</p>
  <h1>Hello, <em class="accent">${esc(u.name.split(" ")[0])}</em></h1>
  <p class="muted">${esc(u.email)} · ${esc(u.phone||"")} · member since ${new Date(u.created).toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</p></div>

  <section class="block" style="margin-top:26px"><h2>Upcoming sessions</h2>
  ${upcoming.length?`<div class="grid g2">${upcoming.map(b=>`
    <article class="card"><span class="chip">${esc(b.format==="Video"?"Secure video":"In person, Dhanmondi")}</span>
    <h3>${esc(b.service)}</h3>
    <p class="muted">With ${esc(b.therapist)}<br><strong>${fmtDate(new Date(b.date+"T12:00:00"))} · ${esc(b.time)}</strong> · ${taka(b.fee)}</p>
    <p class="small muted">Reference ${esc(b.id)}${b.note?" · Note: "+esc(b.note):""}</p>
    <p style="display:flex;gap:8px;flex-wrap:wrap">
      <a class="btn sm" href="book.html?reschedule=${b.id}">Reschedule</a>
      <button class="btn sm ghost" data-cancel="${b.id}">Cancel session</button></p></article>`).join("")}</div>`
  :`<div class="empty card"><p>No upcoming sessions.</p><a class="btn" href="book.html">Book a session</a></div>`}
  ${past.length?`<h3 style="margin-top:26px">Past &amp; cancelled</h3><div class="card" style="overflow-x:auto">
    <table class="table"><thead><tr><th>Service</th><th>Therapist</th><th>When</th><th>Status</th></tr></thead>
    <tbody>${past.map(b=>`<tr><td>${esc(b.service)}</td><td>${esc(b.therapist)}</td>
    <td>${fmtDate(new Date(b.date+"T12:00:00"))} · ${esc(b.time)}</td><td>${esc(b.status)}</td></tr>`).join("")}</tbody></table></div>`:""}
  </section>

  <section class="block"><div class="grid g2" style="align-items:start">
    <div class="card"><p class="eyebrow">Mood journal</p><h2 style="margin-top:4px">How is today, honestly?</h2>
      <p class="muted small">One tap a day builds a picture your therapist will love. Current streak: <strong>${streak} day${streak===1?"":"s"}</strong> · ${moodDays.length} entries total.</p>
      <div class="pill-row" id="mood-row">${[1,2,3,4,5,6,7,8,9,10].map(n=>
        `<button class="pill ${mood[today]&&mood[today].score===n?"on":""}" data-mood="${n}">${n}</button>`).join("")}</div>
      <p class="small muted">1 = very low · 10 = genuinely good</p>
      <label for="mood-note">A line about today (optional)</label>
      <input id="mood-note" value="${esc(mood[today]?mood[today].note||"":"")}">
      <p style="margin-top:14px"><button class="btn sage" id="mood-save">Save today's mood</button></p>
      <h3 style="margin-top:22px">Last 14 days</h3>
      <div class="mood-chart">${last14.map(d=>{const m=mood[dateKey(d)];
        return `<div class="mood-bar" style="height:${m?m.score*10:5}%;opacity:${m?1:.25}" title="${fmtDate(d)}${m?": "+m.score+"/10":""}">${m?`<span>${m.score}</span>`:""}</div>`;}).join("")}</div>
      <div style="display:flex;justify-content:space-between" class="small muted"><span>${fmtDate(last14[0])}</span><span>Today</span></div>
    </div>
    <div class="card"><p class="eyebrow">Self-check history</p><h2 style="margin-top:4px">Your direction of travel</h2>
      ${checks.length?checks.slice(0,6).map(c=>`<div class="kv"><span>${new Date(c.date).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</span>
        <strong>Mood ${c.mood}/27 · Anxiety ${c.anx}/21</strong></div>`).join("")
      :`<p class="muted">No self-checks yet. The two-minute check gives you a gentle baseline.</p>`}
      <p style="margin-top:16px"><a class="btn ghost" href="selfcheck.html">Take the self-check</a></p>
      <h3 style="margin-top:24px">My groups</h3>
      ${enrolments.length?enrolments.map(id=>{const g=GROUPS.find(x=>x.id===id);if(!g)return "";
        return `<div class="kv"><span><strong>${esc(g.name)}</strong><br><span class="small muted">${esc(g.when)} · starts ${groupStart(g)}</span></span>
        <button class="btn sm ghost" data-leave="${g.id}">Leave</button></div>`;}).join("")
      :`<p class="muted">You are not enrolled in a group yet. <a href="groups.html">See current groups</a>.</p>`}
    </div>
  </div></section>

  <section class="block"><h2>Saved for later</h2>
  ${savedSvc.length||savedTh.length||savedArt.length?`
    ${savedTh.length?`<h3>Therapists</h3><div class="grid g3">${savedTh.map(thCard).join("")}</div>`:""}
    ${savedSvc.length?`<h3 style="margin-top:24px">Services</h3><div class="grid g3">${savedSvc.map(svcCard).join("")}</div>`:""}
    ${savedArt.length?`<h3 style="margin-top:24px">Articles</h3><div class="grid g3">${savedArt.map(articleCard).join("")}</div>`:""}`
  :`<div class="empty card"><p>Nothing saved yet — tap the heart on any service, therapist or article.</p>
     <a class="btn ghost" href="services.html">Browse services</a></div>`}
  </section>

  <section class="block"><div class="grid g2" style="align-items:start">
    <div class="card"><h2 style="margin-top:0">Orders &amp; packs</h2>
    ${orders.length?orders.map(o=>`<div class="kv"><span><strong>${esc(o.id)}</strong><br>
      <span class="small muted">${o.items.map(i=>esc(i.name)+" × "+i.qty).join(", ")} · ${esc(o.method)}</span></span>
      <span style="text-align:right"><strong>${taka(o.total)}</strong><br><span class="small muted">${esc(o.status)}</span></span></div>`).join("")
    :`<p class="muted">No orders yet. Session packs save up to ৳4,800.</p><a class="btn ghost" href="pricing.html">See packs</a>`}
    </div>
    <div class="card"><h2 style="margin-top:0">Messages to MindHarbor</h2>
    ${messages.length?messages.slice(0,5).map(m=>`<div class="kv"><span><strong>${esc(m.topic)}</strong><br>
      <span class="small muted">${esc(m.msg.slice(0,90))}${m.msg.length>90?"…":""}</span></span>
      <span class="small muted">${esc(m.status)}</span></div>`).join("")
    :`<p class="muted">No messages yet.</p><a class="btn ghost" href="contact.html">Contact us</a>`}
    </div>
  </div></section>

  <section class="block"><div class="card" style="max-width:640px"><h2 style="margin-top:0">Profile</h2>
    <form id="pf-form" novalidate>
      <label for="pf-name">Full name</label><input id="pf-name" value="${esc(u.name)}">
      <div class="err" id="e-pf-name">Please enter your name.</div>
      <label for="pf-phone">Mobile number</label><input id="pf-phone" value="${esc(u.phone||"")}">
      <div class="err" id="e-pf-phone">Enter a valid Bangladeshi mobile number.</div>
      <label>Email (sign-in)</label><input value="${esc(u.email)}" disabled>
      <p style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn" type="submit">Save profile</button>
        <a class="btn ghost" href="forgot.html">Change password</a></p>
    </form></div></section>`;

  $$("[data-cancel]").forEach(b=>b.onclick=()=>{
    if(!confirm("Cancel this session? Free cancellation applies up to 12 hours before."))return;
    store.set("bookings",store.get("bookings",[]).map(x=>x.id===b.dataset.cancel?{...x,status:"Cancelled"}:x));
    toast("Session cancelled. We hope to see you soon.");pageDashboard();bindFavs();reveal();
  });
  $$("[data-leave]").forEach(b=>b.onclick=()=>{
    store.set("enrolments",store.get("enrolments",[]).filter(x=>x!==b.dataset.leave));
    toast("Group enrolment cancelled.");pageDashboard();bindFavs();reveal();
  });
  let picked=mood[today]?mood[today].score:null;
  $$("[data-mood]").forEach(b=>b.onclick=()=>{picked=+b.dataset.mood;
    $$("[data-mood]").forEach(x=>x.classList.toggle("on",x===b));});
  $("#mood-save").onclick=()=>{
    if(!picked){toast("Tap a number from 1 to 10 first.");return;}
    const all=store.get("mood",{});
    all[today]={score:picked,note:$("#mood-note").value.trim()};
    store.set("mood",all);
    toast("Mood saved for today. Small steps count.",true);
    pageDashboard();bindFavs();reveal();
  };
  $("#pf-form").onsubmit=e=>{
    e.preventDefault();
    const name=$("#pf-name").value.trim(),phone=$("#pf-phone").value.replace(/[\s-]/g,"");
    let ok=true;
    const check=(id,valid)=>{$("#"+id).style.display=valid?"none":"block";if(!valid)ok=false;};
    check("e-pf-name",name.length>=2);
    check("e-pf-phone",/^(\+880|0)1[3-9]\d{8}$/.test(phone));
    if(!ok)return;
    saveUsers(users().map(x=>x.email===u.email?{...x,name,phone}:x));
    toast("Profile saved.",true);renderChrome();pageDashboard();bindFavs();reveal();
  };
  bindFavs();reveal();
}

/* ---------- router ---------- */
renderChrome();
const routes={index:pageHome,services:pageServices,service:pageService,therapists:pageTherapists,
therapist:pageTherapist,match:pageMatch,book:pageBook,selfcheck:pageSelfcheck,pricing:pagePricing,
groups:pageGroups,journal:pageJournal,article:pageArticle,reviews:pageReviews,about:pageAbout,
contact:pageContact,faq:pageFaq,policies:pagePolicies,login:pageLogin,signup:pageSignup,
forgot:pageForgot,dashboard:pageDashboard,checkout:pageCheckout};
(routes[document.body.dataset.page]||pageHome)();
