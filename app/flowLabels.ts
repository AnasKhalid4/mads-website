import type {Scene} from './flows';

// Short annotations for the records travelling along each path.
// The full input, output, explanation and tool name live in flows.ts.
type Notes={
  heading:string;
  sources:string[];
  tools:[string,string];
  results:[string,string];
};

export const flowLabels:Record<Scene,Notes>={
  fleet:{
    heading:'From ping to pickup',
    sources:['GPS · Unit 62','Order 214'],
    tools:['24 vs 8 min','45 min free'],
    results:['Crew B · 8 min','Crew A · 24 min']
  },
  scan:{
    heading:'From receipt to workpaper',
    sources:['Receipts.pdf','File 024'],
    tools:['$480 · Page 3','Up $160'],
    results:['$480 verified','Clearer copy']
  },
  meal:{
    heading:'From photo to food log',
    sources:['Breakfast · 08:15'],
    tools:['One slice','Per serving'],
    results:['320 kcal','160 kcal']
  },
  campaign:{
    heading:'Testing a new ad',
    sources:['70 clicks','48 clicks','32 clicks'],
    tools:['1.2% click rate','Fixed spend'],
    results:['Test creative B','No change']
  },
  voice:{
    heading:'A claim starts with a call',
    sources:['Consent given'],
    tools:['One window','Property loss'],
    results:['Intake queue','Adjuster']
  },
  field:{
    heading:'Forecasting one plot',
    sources:['June 6','Plot 04'],
    tools:['Vegetation','Prior passes'],
    results:['Visit plot 04','Next pass']
  },
  search:{
    heading:'Finding the right passage',
    sources:['Handbook','Train fare'],
    tools:['Rail travel','Section 2'],
    results:['Ticket + receipt','Missing rule']
  },
  agent:{
    heading:'A reply ready for review',
    sources:['Demo request'],
    tools:['Email drafts','No auto-send'],
    results:['Queued','Unsent']
  },
};
