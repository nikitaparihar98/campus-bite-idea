import { useEffect, useState } from 'react';

const titles = ['Cover', 'The problem', 'Research approach', 'Key findings', 'Target users', 'Personas', 'Needs & pain points', 'Problem definition', 'CampusBite solution', 'Success & next steps'];
const green = '#214c3b';

function Icon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: <><path d="M5 12h14m-5-5 5 5-5 5" /></>,
    clock: <><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    edit: <><path d="m15 4 5 5-11 11H4v-5L15 4Z" /><path d="m12 7 5 5" /></>,
    play: <path d="m8 4 12 8-12 8V4Z" />,
    check: <path d="m5 12 4 4L19 6" />,
    people: <><circle cx="9" cy="8" r="3" /><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m2 3a6 6 0 0 1 3 5" /></>,
    menu: <><path d="M4 5h16M4 12h16M4 19h16" /></>,
    leaf: <><path d="M19 4C7 2 2 9 7 15s15 1 12-11Z" /><path d="M5 21 15 10" /></>,
    chevron: <path d="m9 5 7 7-7 7" />,
    expand: <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`${className} shrink-0`}>{paths[name] || paths.menu}</svg>;
}

function CampusArt({ small = false }: { small?: boolean }) {
  return <svg viewBox="0 0 600 640" fill="none" role="img" aria-label="Illustration of a campus canteen, a fresh meal and a pre-order pickup ticket" className={small ? 'h-full w-full' : 'absolute inset-0 h-full w-full'}>
    <circle cx="330" cy="290" r="230" fill="#e8e4d2" />
    <circle cx="470" cy="117" r="43" fill="#efb08d" />
    <path d="M65 450h490" stroke="#b9c3ae" strokeWidth="2" />
    <path d="M125 220 300 124l175 96" fill="#b8c7ae" stroke="#214c3b" strokeWidth="3" />
    <path d="M151 223h300v221H151z" fill="#f7f4e9" stroke="#214c3b" strokeWidth="3" />
    <path d="M132 222h338v20H132z" fill="#214c3b" />
    <path d="M178 270h247v42H178z" fill="#e9ad8b" />
    <text x="301" y="298" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="600" fill="#214c3b" letterSpacing="5">CAMPUS CANTEEN</text>
    <path d="M179 337h100v107H179zm148 0h98v107h-98z" fill="#b8c7ae" stroke="#214c3b" strokeWidth="2" />
    <path d="M229 338v105m147-105v105" stroke="#214c3b" strokeWidth="2" />
    <path d="M83 439V314m0 81c-71-13-57-89-26-85-26-62 59-89 62-18 58-2 51 81-36 103Z" fill="#738c69" />
    <path d="M510 443V336m0 68c-59-9-48-73-22-72-15-50 48-62 52-13 46 4 36 69-30 85Z" fill="#738c69" />
    <g transform="rotate(-10 430 430)"><rect x="362" y="337" width="154" height="191" rx="12" fill="#214c3b" /><rect x="372" y="347" width="134" height="169" rx="7" fill="#faf7ed" /><rect x="403" y="357" width="71" height="8" rx="4" fill="#d4dac8" /><circle cx="438" cy="401" r="20" fill="#dce5d4" /><path d="m429 401 6 6 13-14" stroke="#214c3b" strokeWidth="3" /><text x="438" y="446" textAnchor="middle" fill="#214c3b" fontSize="16" fontFamily="Inter" fontWeight="600">Lunch, sorted.</text><path d="M395 463h84m-84 11h61" stroke="#c0c8b7" strokeWidth="5" strokeLinecap="round" /><rect x="393" y="488" width="89" height="13" rx="6" fill="#e9ad8b" /></g>
    <ellipse cx="240" cy="514" rx="130" ry="32" fill="#214c3b" fillOpacity=".1" />
    <ellipse cx="239" cy="486" rx="127" ry="48" fill="#fbfaf5" stroke="#214c3b" strokeWidth="2" />
    <ellipse cx="239" cy="481" rx="101" ry="33" fill="#e7d1a3" />
    <path d="M165 472c0-32 70-41 78-6-2 23-76 31-78 6Z" fill="#e58f67" />
    <path d="M248 473c2-31 70-30 75-5-3 27-72 31-75 5Z" fill="#71885b" />
    <path d="m192 457 7 14m-22-6 9 12m89-13 12 14m4-18 11 11" stroke="#f8e3bb" strokeWidth="4" strokeLinecap="round" />
    <path d="M206 409c-12-14 13-19 1-35m26 29c-12-14 13-19 1-35" stroke="#738c69" strokeWidth="3" strokeLinecap="round" />
    <path d="m119 156 5-12 5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill="#df916e" />
    <path d="M468 567c-32 4-47 0-68-9" stroke="#9cae90" strokeWidth="2" strokeDasharray="5 7" />
  </svg>;
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="mb-5 flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[.2em] text-[#47634e]"><span className="h-1.5 w-1.5 rounded-full bg-[#da906d]" />{children}</div>;
}
function Heading({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return <><Label>{label}</Label><h2 className="max-w-[1020px] text-[52px] leading-[1.12] font-semibold tracking-[-2px]">{title}</h2>{subtitle && <p className="mt-5 max-w-[1000px] text-[20px] leading-relaxed text-[#62655b]">{subtitle}</p>}</>;
}
function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-[20px] border border-[#dedfd2] bg-[#fffef9] p-7 ${className}`}>{children}</div>;
}

function Slide({ index }: { index: number }) {
  if (index === 0) return <div className="relative flex h-full">
    <div className="relative z-10 flex w-[58%] flex-col justify-center pb-12">
      <Label>Research first. Better experiences.</Label>
      <h1 className="mt-6 text-[105px] leading-none font-semibold tracking-[-7px]">Campus<span className="text-[#d98e68]">Bite</span><span className="text-[#d98e68]">.</span></h1>
      <h2 className="mt-7 text-[34px] leading-[1.3] font-medium tracking-[-1px]">User Research &<br />Problem Definition</h2>
      <p className="mt-8 text-[23px] text-[#68705f]">Less waiting. More eating.</p>
      <div className="mt-14 flex items-center gap-3"><span className="rounded-full border border-[#ccd3c1] px-4 py-2 text-sm font-medium">UX RESEARCH</span><span className="rounded-full border border-[#ccd3c1] px-4 py-2 text-sm font-medium">CAMPUS FOOD · CONCEPT</span></div>
      <div className="mt-14 border-l-2 border-[#d99572] pl-4 text-base leading-7 text-[#5a6256]"><p className="font-semibold text-[#214c3b]">SWYNEX Technologies</p><p>UI/UX Design Internship <span className="mx-2">/</span> Task 1</p><p className="mt-2">Intern: <span className="font-semibold text-[#214c3b]">Nikita</span></p></div>
    </div>
    <div className="absolute -right-12 top-4 h-[680px] w-[620px]"><CampusArt /><div className="absolute bottom-4 left-24 flex items-center gap-3 rounded-full border border-[#d9ddcf] bg-[#fffdf5] px-5 py-3 text-sm shadow-sm"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e5ebdc]"><Icon name="check" className="h-4 w-4" /></span>A better break starts here.</div></div>
  </div>;
  if (index === 1) return <>
    <Heading label="01 / The problem" title="The lunch break is too short for the queue." subtitle="A quick meal shouldn’t mean choosing between lunch and the next class." />
    <div className="mt-12 grid grid-cols-[1.35fr_1fr] gap-8">
      <Card><div className="mb-10 flex items-center gap-3 font-medium"><Icon name="clock" /> A break, by the minute</div><div className="mb-3 flex justify-between text-lg"><span>Time between classes</span><strong>30–40 min</strong></div><div className="h-16 rounded-lg bg-[#dce5d2]" /><div className="mt-8 mb-3 flex justify-between text-lg"><span>Time spent in the queue</span><strong className="text-[#a55637]">10–25 min</strong></div><div className="flex h-16"><div className="w-[62.5%] rounded-lg bg-[#e5a07b]" /></div><p className="mt-6 text-sm text-[#666b60]">Reported ranges · bars show upper bounds on a 40-minute scale</p></Card>
      <div className="flex flex-col gap-5"><div className="rounded-[20px] bg-[#214c3b] p-9 text-[#fffdf3]"><span className="text-[76px] leading-none font-semibold tracking-[-4px]">10–25</span><p className="mt-3 text-xl text-[#e1e7d8]">minutes lost waiting for food</p></div><Card><h3 className="mb-3 text-xl font-semibold">A ripple effect, not just a queue.</h3><p className="text-lg leading-relaxed text-[#62655b]">Students may miss class or skip meals, while the canteen struggles to serve everyone quickly.</p></Card></div>
    </div>
  </>;
  if (index === 2) return <>
    <Heading label="02 / Research approach" title="Understand before designing." subtitle="A focused mix of student perspectives, real-world context and existing experiences." />
    <div className="relative mt-20 grid grid-cols-4 gap-5"><div className="absolute top-6 right-12 left-12 h-px bg-[#bac7af]" />{[
      ['01', 'Survey', '20 students', 'A broad view of campus food habits and challenges.'],
      ['02', 'Interviews', '5 students', '10–15 minutes each to understand individual experiences.'],
      ['03', 'In context', 'Observation', 'Observation and informal conversations.'],
      ['04', 'Landscape', 'Secondary research', 'Research of existing food-ordering apps.'],
    ].map(([n, title, metric, text]) => <div key={n} className="relative"><div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-[#214c3b] font-medium text-white">{n}</div><Card className="h-[280px]"><p className="mb-7 text-sm uppercase tracking-widest text-[#67715e]">{title}</p><h3 className="text-[27px] leading-tight font-semibold">{metric}</h3><p className="mt-5 text-lg leading-relaxed text-[#62655b]">{text}</p></Card></div>)}</div>
    <p className="mt-12 border-l-2 border-[#d99470] pl-5 text-xl text-[#5d6656]">The focus: understand the lunch-break experience before proposing screens.</p>
  </>;
  if (index === 3) return <>
    <Heading label="03 / Key findings" title="Five insights. Clear design directions." subtitle="What the research revealed — and what the concept should respond to." />
    <div className="mt-10 grid grid-cols-6 gap-4">{[
      ['01', 'Waiting is the bottleneck', '15/20 students wait 10+ minutes; all 5 interviewees mentioned queues.', 'Pickup slots + express counter'],
      ['02', 'Every minute matters', 'Most students have 30–40 minutes between classes.', 'Quick, scheduled collection'],
      ['03', 'Payment adds friction', 'Report records 60% cash, rest UPI; exact-change complaints common.', 'Clear payment options'],
      ['04', 'The menu is a mystery', "Students sometimes go elsewhere when today’s menu is unknown.", 'Live menu + availability'],
      ['05', 'Early should still be fresh', 'Students worry about cold food if they order early.', 'Prep timing + order status'],
    ].map(([n, title, text, implication], i) => <Card key={n} className={`${i < 3 ? 'col-span-2' : 'col-span-3'} flex flex-col p-6`}><div className="mb-3 text-sm font-medium text-[#a65d3b]">{n} / INSIGHT</div><h3 className="text-[22px] font-semibold">{title}</h3><p className="mt-3 flex-1 text-[17px] leading-relaxed text-[#62655b]">{text}</p><div className="mt-5 flex items-center gap-2 border-t border-[#e5e5db] pt-4 text-base font-medium"><Icon name="arrow" className="h-4 w-4" />{implication}</div></Card>)}</div>
  </>;
  if (index === 4) return <>
    <Heading label="04 / Target users" title="Designed around campus life." subtitle="A focused audience keeps the research grounded and the concept practical." />
    <div className="mt-12 grid grid-cols-[1.45fr_1fr] gap-6"><div className="rounded-[24px] bg-[#214c3b] p-10 text-[#fffdf3]"><Icon name="people" className="mb-8 h-12 w-12" /><Label><span className="text-[#dae4d1]">Primary audience</span></Label><h3 className="text-[40px] font-semibold">College students</h3><p className="mt-4 text-xl text-[#dce6d5]">Aged 18–24 · Frequent canteen users</p><div className="mt-10 grid grid-cols-2 gap-4">{['Smartphone owners', 'Cash or UPI users'].map(t => <div key={t} className="rounded-xl border border-[#698170] p-5 text-lg">{t}</div>)}</div></div><div className="flex flex-col gap-6"><Card className="flex-1"><Label>Secondary audience</Label><h3 className="text-[28px] font-semibold">Canteen staff & vendors</h3><p className="mt-4 text-lg leading-relaxed text-[#62655b]">The people preparing meals and managing peak-hour service.</p></Card><div className="rounded-[20px] bg-[#ede9de] p-7"><p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#6c6b5e]">Out of scope</p><p className="text-xl">Faculty / staff ordering<br /><span className="mt-2 block">Off-campus delivery</span></p></div></div></div>
  </>;
  if (index === 5) return <>
    <Heading label="05 / Personas" title="Two students. One time-starved break." />
    <div className="mt-9 grid grid-cols-2 gap-6">{[
      { name: 'Aarav', initial: 'A', detail: '20 · B.Tech student · Hostel resident', usage: 'Canteen 5–6 days/week · ₹40–80 meal budget', goals: 'Quick lunch, know the menu, avoid cash.', pain: '20-minute queues, sold-out food, no time to eat.', tech: 'Very high — online food apps and UPI.', quote: "If I could see the menu and order from class, I'd never stand in that line again." },
      { name: 'Meera', initial: 'M', detail: "22 · Master’s student · Commuter", usage: 'Limited campus time · Motivated by predictability', goals: 'Reliable pre-order before afternoon lab.', pain: 'Unpredictable prep, unknown menu, asking friends to queue.', tech: 'High.', quote: 'I skip lunch half the week — the line eats my whole break.' },
    ].map((p, i) => <Card key={p.name} className="overflow-hidden p-0"><div className={`flex items-center gap-5 p-7 ${i ? 'bg-[#f0d9c7]' : 'bg-[#e0e7d7]'}`}><div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-4xl font-medium ${i ? 'bg-[#e5b696]' : 'bg-[#b9c9a8]'}`}>{p.initial}</div><div><h3 className="text-[32px] font-semibold">{p.name}</h3><p className="mt-1 text-base text-[#4e5d4b]">{p.detail}</p></div></div><div className="p-7"><p className="mb-5 text-sm font-medium text-[#6b6a5c]">{p.usage}</p>{[['GOALS', p.goals], ['FRUSTRATIONS', p.pain], ['TECH COMFORT', p.tech]].map(([k,v]) => <div key={k} className="mb-4"><p className="mb-1 text-xs font-semibold tracking-widest text-[#67715e]">{k}</p><p className="text-[17px] leading-relaxed">{v}</p></div>)}<blockquote className="mt-5 border-l-2 border-[#d99470] pl-4 text-lg leading-relaxed font-medium">“{p.quote}”</blockquote></div></Card>)}</div>
  </>;
  if (index === 6) return <>
    <Heading label="06 / Needs & pain points" title="Turn friction into a clear user need." subtitle="Each need connects directly to the barriers students described." />
    <div className="mt-10 grid grid-cols-[1fr_60px_1.3fr] items-center gap-x-5 gap-y-4"><p className="mb-2 text-sm font-semibold tracking-widest text-[#956244]">PAIN POINT</p><span /><p className="mb-2 text-sm font-semibold tracking-widest">USER NEED</p>{[
      ['Long queues', 'Collect food in under 2 minutes.'],
      ['Unknown menu', 'See the menu and prices in advance.'],
      ['Slow cash handling', 'Pay quickly and trust the order status.'],
      ['Fear of cold food', 'Trust prep timing and know when food is ready.'],
      ['Uncertain availability', 'Get notified about unavailable items and substitutions.'],
    ].map(([pain, need], i) => <div key={pain} className="contents"><div className="flex h-[77px] items-center gap-5 rounded-xl bg-[#eee5d8] px-6 text-xl"><span className="text-sm text-[#956244]">0{i + 1}</span>{pain}</div><Icon name="arrow" className="mx-auto h-6 w-6 text-[#8a967f]" /><div className="flex h-[77px] items-center rounded-xl border border-[#d5ddca] bg-[#e9eedf] px-6 text-xl font-medium">{need}</div></div>)}</div>
  </>;
  if (index === 7) return <>
    <Heading label="07 / Problem definition" title="The problem worth solving." />
    <div className="relative mt-9 rounded-[24px] bg-[#214c3b] px-12 py-10 text-[#fffdf3]"><span className="absolute top-3 left-6 text-[80px] leading-none text-[#a8bca0]">“</span><p className="relative text-[29px] leading-[1.55] font-medium">College students with tight lunch breaks lose 10–25 minutes standing in the canteen queue every day, and cannot see the day's menu, prices or item availability in advance. This causes missed class time, skipped meals and lost sales for the canteen.</p></div>
    <h3 className="mt-9 mb-5 text-sm font-semibold uppercase tracking-[.2em]">How might we…</h3><div className="grid grid-cols-3 gap-5">{["Let students see today's menu before leaving class?", 'Cut peak-hour collection time to under 2 minutes?', 'Build trust in prep time and avoid cold food?'].map((t, i) => <Card key={t} className="p-6"><span className="text-sm text-[#a65d3b]">0{i + 1}</span><p className="mt-3 text-[21px] leading-relaxed font-medium">{t}</p></Card>)}</div>
  </>;
  if (index === 8) return <>
    <Heading label="08 / Proposed solution · concept" title="Less queue. More lunch." subtitle="CampusBite — a campus food pre-ordering experience." />
    <div className="mt-9 grid grid-cols-[1fr_330px] gap-10"><div><div className="grid grid-cols-3 gap-3">{['Browse menu', 'Select food', 'Choose pickup time', 'Pay', 'Track order', 'Express pickup'].map((t,i) => <div key={t} className="rounded-xl border border-[#d8dece] bg-[#fffdf7] p-5"><p className="mb-4 text-sm text-[#a65d3b]">0{i+1}</p><p className="text-lg font-medium">{t}</p><Icon name="arrow" className="mt-4 h-5 w-5 text-[#6b7d61]" /></div>)}</div><div className="mt-7 space-y-4">{['Daily menu, prices and item availability', 'Pre-order slots that fit the class schedule', 'UPI or pay-at-counter options'].map(t => <p key={t} className="flex items-center gap-3 text-lg"><Icon name="check" className="h-5 w-5" />{t}</p>)}</div><div className="mt-6 rounded-xl bg-[#e2e9d8] px-5 py-4 text-base font-medium">Confirmed <span className="mx-3">→</span> Preparing <span className="mx-3">→</span> Ready</div></div><div className="rounded-[32px] border-[6px] border-[#294d3a] bg-[#fffdf7] p-5 shadow-lg"><div className="mx-auto mb-6 h-1.5 w-16 rounded-full bg-[#cbd3c0]" /><div className="flex items-center gap-2 text-xl font-semibold"><Icon name="leaf" />CampusBite</div><p className="mt-8 text-xs uppercase tracking-widest text-[#68735e]">Concept preview</p><h3 className="mt-2 text-[26px] font-semibold">Your break,<br />without the wait.</h3><div className="mt-6 rounded-xl bg-[#e5eadb] p-5"><p className="text-sm text-[#526047]">Your pickup slot</p><p className="mt-2 text-xl font-semibold">Choose a time</p></div><div className="mt-5 rounded-xl border border-[#d8dece] p-4"><p className="text-sm text-[#526047]">Order status</p><p className="mt-2 flex items-center gap-2 font-semibold"><span className="h-2 w-2 rounded-full bg-[#527b45]" />Preparing</p></div><div className="mt-6 rounded-xl bg-[#214c3b] py-4 text-center text-sm font-medium text-white">Express pickup</div><p className="mt-5 text-center text-xs text-[#6b705f]">Illustrative concept · not a live app</p></div></div>
  </>;
  return <>
    <Heading label="09 / Success & next steps" title="Research sets the direction." subtitle="Proposed success criteria to evaluate in future usability testing — not test results." />
    <div className="mt-10 grid grid-cols-3 gap-5">{[['< 3 min', 'Pre-order completed', 'In usability testing'], ['< 2 min', 'Expected pickup time', 'What users should expect'], ['Zero', 'Order-status confusion', 'Clear at every step']].map(([n,t,s]) => <Card key={n}><p className="text-[55px] leading-tight font-semibold tracking-[-2px]">{n}</p><h3 className="mt-4 text-xl font-semibold">{t}</h3><p className="mt-2 text-base text-[#62655b]">{s}</p></Card>)}</div>
    <div className="mt-9 flex items-center gap-6 rounded-2xl bg-[#e6ebdc] px-8 py-6"><span className="text-sm font-semibold uppercase tracking-widest">Up next</span><div className="h-10 w-px bg-[#bdc9af]" /><p className="flex-1 text-lg"><strong>Task 2</strong><br />Information architecture & low-fidelity wireframes</p><Icon name="arrow" /><p className="flex-1 text-lg"><strong>Task 3</strong><br />High-fidelity UI design</p></div>
    <p className="mt-12 text-center text-[31px] font-medium tracking-[-1px]">“Good design starts with understanding the problem.”</p><p className="mt-4 text-center text-sm text-[#68715e]">Nikita · SWYNEX Technologies · UI/UX Design Internship</p>
  </>;
}

export default function App() {
  const [active, setActive] = useState(0);
  const [editing, setEditing] = useState(false);
  const [presenting, setPresenting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [edits, setEdits] = useState<Record<number, string>>(() => {
    try { return JSON.parse(localStorage.getItem('campusbite-slides') || '{}'); } catch { return {}; }
  });
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (editing || (e.target as HTMLElement).isContentEditable) return;
      if (e.key === 'ArrowRight') setActive(v => Math.min(9, v + 1));
      if (e.key === 'ArrowLeft') setActive(v => Math.max(0, v - 1));
      if (e.key === 'Escape') setPresenting(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [editing]);
  function save() {
    const element = document.getElementById(`slide-content-${active}`);
    if (!element) return;
    const next = { ...edits, [active]: element.innerHTML };
    setEdits(next); setEditing(false);
    try { localStorage.setItem('campusbite-slides', JSON.stringify(next)); setSaved(true); } catch { setSaved(false); }
  }
  return <div className="min-h-screen overflow-x-hidden bg-[#eeeee8] font-sans text-[#214c3b] selection:bg-[#e6be9f]">
    {!presenting && <header className="flex min-h-[76px] flex-wrap items-center justify-between gap-3 border-b border-[#dddfd5] bg-[#fbfbf7] px-5 py-3 lg:px-7"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#214c3b] text-[#faf6e9]"><Icon name="leaf" className="h-6 w-6" /></div><div><p className="text-base font-semibold tracking-tight">CampusBite <span className="ml-2 rounded bg-[#e9eddf] px-2 py-1 text-xs font-medium text-[#526047]">CASE STUDY</span></p><p className="mt-1 text-xs text-[#6a7062]">Nikita’s workspace <span className="mx-1">/</span> User Research & Problem Definition</p></div></div><div className="flex items-center gap-2"><span className="mr-3 hidden text-xs text-[#626b59] lg:block">{saved ? 'Edits saved on this device' : 'Research presentation · 10 slides'}</span><button onClick={() => editing ? save() : setEditing(true)} aria-pressed={editing} className="flex min-h-11 items-center gap-2 rounded-lg border border-[#d6dccb] bg-white px-4 text-sm font-medium focus-visible:ring-2"><Icon name={editing ? 'check' : 'edit'} className="h-4 w-4" />{editing ? 'Save edits' : 'Edit text'}</button><button onClick={() => { if (editing) save(); setPresenting(true); }} className="flex min-h-11 items-center gap-2 rounded-lg bg-[#214c3b] px-4 text-sm font-medium text-white focus-visible:ring-2"><Icon name="play" className="h-4 w-4" />Present</button></div></header>}
    <div className="flex min-h-[calc(100vh-76px)]">
      {!presenting && <aside className="hidden w-[224px] shrink-0 border-r border-[#dddfd5] bg-[#f8f8f3] px-4 py-6 lg:block"><div className="mb-5 flex items-center justify-between px-2 text-xs font-semibold tracking-widest text-[#68715f]"><span>SLIDES</span><span>10</span></div><nav aria-label="Presentation slides" className="space-y-3">{titles.map((title, i) => <button key={title} onClick={() => { if (editing) save(); setActive(i); }} aria-current={active === i ? 'page' : undefined} className={`group w-full rounded-lg p-2 text-left focus-visible:ring-2 ${active === i ? 'bg-[#e7ecdf]' : 'hover:bg-[#eeefe7]'}`}><div className={`relative h-[91px] overflow-hidden rounded border bg-[#f8f5e9] p-3 ${active === i ? 'border-[#52704e] ring-1 ring-[#52704e]' : 'border-[#dcdfd2]'}`}><p className="text-[6px] font-semibold uppercase tracking-widest text-[#67745f]">CAMPUSBITE / UX RESEARCH</p><p className="relative z-10 mt-3 max-w-[100px] text-[13px] leading-tight font-semibold">{i === 0 ? 'CampusBite.' : title}</p>{i === 0 ? <div className="absolute -right-2 top-0 h-[100px] w-[92px]"><CampusArt small /></div> : <div className="mt-3 flex gap-1">{[0,1,2].map(n => <div key={n} className={`h-5 flex-1 rounded-sm ${n === i % 3 ? 'bg-[#d7b092]' : 'bg-[#dce3cf]'}`} />)}</div>}</div><div className="mt-2 flex gap-2 px-1 text-xs"><span className="text-[#74796a]">{String(i + 1).padStart(2, '0')}</span><span className={active === i ? 'font-semibold' : 'text-[#5d6754]'}>{title}</span></div></button>)}</nav><div className="mt-6 border-t border-[#dce0d3] pt-4 text-xs leading-relaxed text-[#68715f]">TASK 1 · SWYNEX<br />Research before pixels.</div></aside>}
      <main className={`flex min-w-0 flex-1 flex-col ${presenting ? 'min-h-screen bg-[#dee2d6]' : ''}`}>
        <div className="flex items-center justify-between px-5 py-5 lg:px-9"><div className="flex items-center gap-2 text-sm text-[#64705a]"><Icon name="grid" className="h-4 w-4" /><span>Task 1</span><span className="mx-1 text-[#68715e]">/</span><span className="font-medium text-[#284b36]">{titles[active]}</span></div><div className="flex items-center gap-3"><span className="text-xs text-[#66705c]">{editing ? 'Click any text to edit · saved locally' : '1440 × 900'}</span>{presenting && <button onClick={() => setPresenting(false)} className="min-h-11 rounded-lg border border-[#b7c2ad] px-4 text-sm focus-visible:ring-2">Exit presentation</button>}<button onClick={() => setPresenting(!presenting)} aria-label={presenting ? 'Exit presentation' : 'Expand presentation'} className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-[#dfe5d7] focus-visible:ring-2"><Icon name="expand" className="h-4 w-4" /></button></div></div>
        <div className="flex flex-1 items-start justify-center px-3 pb-4 md:px-7 lg:px-9">
          <div className="w-full max-w-[1440px] overflow-hidden rounded-sm border border-[#deded0] bg-[#faf7ed] shadow-[0_5px_30px_#2436200b]" style={{ containerType: 'inline-size' }}>
            <div className="relative h-[62.5cqw] w-full">
              <section aria-label={`Slide ${active + 1}: ${titles[active]}`} className="absolute left-0 top-0 h-[900px] w-[1440px] origin-top-left px-[88px] pt-[65px] pb-[85px]" style={{ transform: 'scale(calc(100cqw / 1440px))' }}>
                <div className="mb-8 flex items-center justify-between border-b border-[#d9dfcf] pb-5 text-[12px] font-medium uppercase tracking-[.16em]"><span className="flex items-center gap-2"><Icon name="leaf" className="h-4 w-4" /> CampusBite <span className="ml-3 font-normal text-[#6e7566]">A better campus break</span></span><span className="text-[#68715f]">SWYNEX TECHNOLOGIES / TASK 1</span></div>
                <div id={`slide-content-${active}`} key={`${active}-${editing}`} className={`h-[660px] outline-none ${editing ? 'rounded-lg ring-2 ring-[#d69a74] ring-offset-8 ring-offset-[#faf7ed]' : ''}`} contentEditable={editing} suppressContentEditableWarning {...(edits[active] ? { dangerouslySetInnerHTML: { __html: edits[active] } } : { children: <Slide index={active} /> })} />
                <footer className="absolute right-[88px] bottom-[32px] left-[88px] flex items-center justify-between border-t border-[#d9dfcf] pt-5 text-[12px] text-[#68715f]"><span>UI/UX DESIGN INTERNSHIP <span className="mx-3">·</span> NIKITA</span><span>{active === 0 ? 'USER RESEARCH & PROBLEM DEFINITION' : titles[active].toUpperCase()}</span><span className="font-medium text-[#214c3b]">{String(active + 1).padStart(2, '0')} <span className="mx-2 text-[#68715f]">/</span> 10</span></footer>
              </section>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5 lg:px-9"><p className="text-xs text-[#69725e]">{editing ? 'Text changes stay in this browser. Select “Save edits” when finished.' : 'A research story, from understanding to opportunity.'}</p><div className="flex items-center gap-4"><span className="hidden text-xs text-[#68715f] md:block">Use ← → to navigate</span><button aria-label="Previous slide" disabled={active === 0 || editing} onClick={() => setActive(active - 1)} className="flex h-11 w-11 rotate-180 items-center justify-center rounded-lg border border-[#d1d8c7] bg-[#f9faf5] disabled:cursor-not-allowed disabled:bg-[#e4e7dc] focus-visible:ring-2"><Icon name="chevron" className="h-4 w-4" /></button><span className="min-w-12 text-center text-sm font-medium">{active + 1} <span className="text-[#68715e]">/ 10</span></span><button aria-label="Next slide" disabled={active === 9 || editing} onClick={() => setActive(active + 1)} className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#d1d8c7] bg-[#f9faf5] disabled:cursor-not-allowed disabled:bg-[#e4e7dc] focus-visible:ring-2"><Icon name="chevron" className="h-4 w-4" /></button></div></div>
        {!presenting && <nav aria-label="Mobile slide selection" className="flex gap-2 overflow-x-auto px-5 pb-5 lg:hidden">{titles.map((t,i) => <button key={t} onClick={() => { if (editing) save(); setActive(i); }} aria-label={`Slide ${i+1}: ${t}`} aria-current={i === active ? 'page' : undefined} className={`min-h-11 min-w-11 rounded-lg border focus-visible:ring-2 ${i === active ? 'border-[#214c3b] bg-[#214c3b] text-white' : 'border-[#ccd4c1]'}`}>{i + 1}</button>)}</nav>}
      </main>
    </div>
  </div>;
}
