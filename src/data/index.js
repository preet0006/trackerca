export const SUBJECTS = [
  { id:'fr',    name:'FR & FSA',           icon:'📒', color:'#F5C842', chapters:30 },
  { id:'afm',   name:'AFM',                icon:'📈', color:'#6C9FFF', chapters:20 },
  { id:'audit', name:'Audit & Ethics',     icon:'🔍', color:'#4ECCA3', chapters:22 },
  { id:'law',   name:'Corp & Other Law',   icon:'⚖️', color:'#FF9A3C', chapters:18 },
  { id:'dt',    name:'Direct Tax',         icon:'💰', color:'#B185FF', chapters:25 },
  { id:'idt',   name:'Indirect Tax (GST)', icon:'🧾', color:'#FF7EB3', chapters:15 },
]

export const CHAPTERS = {
  fr: [
    'IND AS 1 - Presentation of FS','IND AS 2 - Inventories','IND AS 7 - Cash Flow',
    'IND AS 8 - Accounting Policies','IND AS 10 - Events after Reporting','IND AS 12 - Income Taxes',
    'IND AS 16 - PPE','IND AS 19 - Employee Benefits','IND AS 21 - Foreign Exchange',
    'IND AS 23 - Borrowing Costs','IND AS 24 - Related Party','IND AS 27 - Separate FS',
    'IND AS 28 - Investment in Associates','IND AS 32 - Financial Instruments','IND AS 36 - Impairment',
    'IND AS 37 - Provisions','IND AS 38 - Intangibles','IND AS 101 - First Time Adoption',
    'IND AS 103 - Business Combinations','IND AS 105 - Non-Current Assets','IND AS 108 - Operating Segments',
    'IND AS 109 - Financial Instruments','IND AS 110 - Consolidated FS','IND AS 111 - Joint Arrangements',
    'IND AS 113 - Fair Value','Consolidated Financial Statements','EPS & Diluted EPS',
    'Cash Flow Advanced','Valuation of Shares','FSA - Ratio Analysis',
  ],
  afm: [
    'Financial Policy & Corp Strategy','Risk Management','Security Analysis','Security Valuation',
    'Portfolio Management','Securitization','Mutual Funds','Futures & Forwards',
    'Options - Basics','Options - Advanced Strategies','Swaps','Foreign Exchange Risk',
    'International Finance','Interest Rate Risk','Mergers & Acquisitions','Corporate Restructuring',
    'Startup Finance','Financial Modeling','Real Options','Dividend Policy',
  ],
  audit: [
    'Nature of Auditing','Company Audit I','Company Audit II','Audit Sampling',
    'Analytical Procedures','Risk-Based Audit','Internal Audit','Due Diligence',
    'Forensic Audit','Professional Ethics','Code of Ethics','Audit of Banks',
    'Audit of NBFCs','Audit of Insurance','Management Audit','Environmental Audit',
    'Peer Review','Quality Review','SA 200 Series','SA 300 Series','SA 500 Series',
    'Engagement & Quality Control',
  ],
  law: [
    'Companies Act - Key Provisions','Board of Directors','Meetings','Audit & Accounts',
    'Compromise & Arrangement','Corporate Restructuring','Prevention of Oppression',
    'SEBI Regulations','FEMA Overview','IBC - Insolvency Code','Competition Act','PMLA',
    'Negotiable Instruments Act','IT Act','Intellectual Property Law','Corporate Governance',
    'Recent Amendments','CSR Provisions',
  ],
  dt: [
    'Basics & Residential Status','Salary Income','House Property','Business & Professional Income',
    'Capital Gains','Other Sources','PGBP Special Provisions','Set Off & Carry Forward',
    'Deductions from GTI','Agricultural Income','HUF & Partnership','Companies Taxation',
    'Assessment Procedures','TDS & TCS','Advance Tax','Transfer Pricing','DTAA Provisions',
    'Minimum Alternate Tax','Assessment of Trusts','Search & Seizure','Tax Planning',
    'Recent Finance Act','GAAR','Business Connection','Miscellaneous',
  ],
  idt: [
    'GST Overview & Constitutional Background','Supply under GST','Time of Supply','Value of Supply',
    'Input Tax Credit','Registration','GST Returns','Payment of GST','GST Refund','Job Work',
    'E-Commerce','GST Audit','Demand & Recovery','Penalties & Prosecution',
    'Zero-Rated Supply & Exports',
  ],
}

export const PUNJAB_TOPICS = [
  { id:1,  title:'Ancient Punjab — Harappan Civilization',   sub:'IVC culture, Mohenjo-daro, Harappa sites in NW India' },
  { id:2,  title:'Vedic & Early Historical Period',          sub:'Rig Vedic Punjab, Gandhara, Taxila as learning center' },
  { id:3,  title:'Mauryan & Post-Mauryan Punjab',            sub:"Ashoka's edicts, Indo-Greek kingdoms, Kushana rule" },
  { id:4,  title:'Medieval Period — Sultanate & Mughal Era', sub:'Delhi Sultanate, Mughal administration, Lahore Subah' },
  { id:5,  title:'Bhakti & Sufi Movement',                  sub:'Guru Nanak Dev Ji, Kabir influence, Chishti silsila' },
  { id:6,  title:'Evolution of Sikhism — 10 Gurus',         sub:'From Guru Nanak to Guru Gobind Singh Ji' },
  { id:7,  title:'Sikh Misls — Rise of Confederacies',      sub:"12 Misls, Dal Khalsa, Ranjit Singh's consolidation" },
  { id:8,  title:'Sikh Empire — Maharaja Ranjit Singh',     sub:'Administration, Lahore Darbar, military modernization' },
  { id:9,  title:'Anglo-Sikh Wars & British Annexation',    sub:'1845–1849 wars, Treaty of Lahore, Annexation' },
  { id:10, title:'Punjab Under British Rule',               sub:'Land settlements, canal colonies, agrarian Punjab' },
  { id:11, title:'Punjab in Freedom Struggle',              sub:'Jallianwala Bagh 1919, Bhagat Singh, HSRA, Civil Disobedience' },
  { id:12, title:'Partition of Punjab 1947',                sub:'Radcliffe Line, mass migration, rehabilitation' },
]

export const SCHEDULE = [
  { time:'05:30', label:'Wake Up & Morning Routine',      type:'break' },
  { time:'06:00', label:'CA Final — Deep Focus Study',    type:'ca'    },
  { time:'09:00', label:'Breakfast Break',                type:'break' },
  { time:'09:30', label:'CA Final — Problem Solving',     type:'ca'    },
  { time:'12:30', label:'Lunch Break & Rest',             type:'break' },
  { time:'13:30', label:'UPSC / Punjab History Hobby',    type:'upsc'  },
  { time:'14:15', label:'CA Final — Revision & Tests',   type:'ca'    },
  { time:'17:30', label:'Evening Break & Exercise',       type:'break' },
  { time:'18:30', label:'CA Final — Evening Session',     type:'ca'    },
  { time:'20:30', label:'Dinner',                         type:'break' },
  { time:'21:00', label:'Quick Notes & Planning',         type:'ca'    },
  { time:'22:30', label:'Wind Down & Sleep',              type:'break' },
]

export const QUICK_TESTS = [
  { subject:'FR & FSA',    chapter:'IND AS 21 - Foreign Exchange' },
  { subject:'AFM',         chapter:'Options & Derivatives'        },
  { subject:'Audit',       chapter:'SA 200 Series'                },
  { subject:'Direct Tax',  chapter:'Capital Gains'                },
  { subject:'Indirect Tax',chapter:'Input Tax Credit'             },
  { subject:'Law',         chapter:'Companies Act - Board'        },
]

export const MOCK_TESTS = [
  { icon:'📋', name:'Group 1 Mock',  info:'FR + AFM + Audit + Law',  topic:'Group 1 CA Final covering FR FSA AFM Audit and Law'   },
  { icon:'📊', name:'Group 2 Mock',  info:'DT + IDT',                topic:'Group 2 CA Final covering Direct Tax and GST'          },
  { icon:'🏆', name:'Full Mock',     info:'All 6 subjects',          topic:'Mixed CA Final all subjects comprehensive'             },
  { icon:'⚡', name:'Quick 10 MCQs', info:'Mixed revision',          topic:'Mixed CA Final revision all subjects'                  },
]

export const TABS = [
  { label:'Dashboard', icon:'🏠' },
  { label:'Subjects',  icon:'📚' },
  { label:'Tests',     icon:'📝' },
  { label:'UPSC',      icon:'🏛️' },
  { label:'Schedule',  icon:'⏰' },
]

export const EXAM_DATE = new Date(import.meta.env.VITE_EXAM_DATE || '2027-11-01')
