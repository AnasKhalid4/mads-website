import { offerings, services } from '../content';
import { projects } from '../projects';

type Slug=(typeof offerings)[number]['slug'];
type Pair=readonly [string,string];
type Profile={
  art:string;
  lead:string;
  scope:readonly [Pair,Pair,Pair];
  decision:string;
  choices:readonly [Pair,Pair];
  question:Pair;
};

const profiles:Record<Slug, Profile>={
  'ai-agents':{
    art:'agents',
    lead:'Give staff an assistant that can find a policy, cite the relevant passage and pass an unanswered question to the right person.',
    scope:[
      ['Knowledge and sources','We connect your approved handbooks, help articles or product records. Each answer links to the passage it draws from. Access follows the permissions of the person asking.'],
      ['Actions and approvals','An agent can look up a case, draft a reply or prepare a change in your existing tools. We agree which actions need a person to sign off.'],
      ['Testing and review','We turn real questions, ambiguous requests and missing documents into a test set. Your team can check the answers before release and again when a source changes.']
    ],
    decision:'Can the handbook answer this expense question?',
    choices:[['Train ticket','Section 2 covers rail travel. The assistant asks for the ticket and receipt, and links to the exact passage.'],['Car hire','The example handbook has no car hire rule. The assistant passes the question to the policy owner without guessing.']],
    question:['What if a policy changes?','We can refresh the affected documents, retire older passages and rerun the questions that depend on them. The source link gives reviewers a way to check the current wording.']
  },
  'workflow-automation':{
    art:'automation',
    lead:'Connect the steps between an incoming request and a completed task. Let software move routine work forward and flag exceptions for the people responsible.',
    scope:[
      ['Workflow mapping','We follow a real request from the first email to the final update, including the work that happens in spreadsheets, meetings and private messages.'],
      ['Routing and follow-up','We connect forms, inboxes and business systems. The workflow can assign an owner, request approval and send a reminder if the task sits too long.'],
      ['Recovery and audit history','We record which steps ran and why a job stopped. The team can correct a missing detail and resume from the failed step without repeating a completed action.']
    ],
    decision:'When should the sales reply leave the outbox?',
    choices:[['Approve reply','The workflow queues the reviewed draft for sending. The request and sign-off stay linked to the same conversation.'],['Request edits','The draft stays in the inbox. The sales lead can edit it, then return to the approval step without creating a second reply.']],
    question:['Can we automate just one part of a process?','Yes. A useful first release might prepare a reply or reconcile a file while the team continues to approve the result in its usual tool.']
  },
  'api-integration':{
    art:'integration',
    lead:'Give teams a consistent view of records held in different tools. Connect customer, billing, inventory or campaign data without the weekly spreadsheet merge.',
    scope:[
      ['Data mapping','We agree which system owns each field. We match identifiers, currency, units and dates before two records are allowed to update each other.'],
      ['Connectors and APIs','We build the endpoints, webhooks or scheduled imports your systems support. Each connection gets the permissions it needs and a documented data format.'],
      ['Sync monitoring','We detect duplicate events and failed requests. The team can identify an incomplete sync, fix the cause and retry the missing records.']
    ],
    decision:'Are the campaign reports ready to compare?',
    choices:[['All sources ready','Three reports contain 150 clicks from 15,000 impressions. The combined rate is 1.0%. A manager can now review the proposed change.'],['One source missing','A partial total would be misleading. In this scenario the comparison waits for the missing source and marks the period incomplete.']],
    question:['What if a system has no API?','We first check for a supported export, report or file import. If a reliable connection is unavailable, we identify the part that still needs a person before committing to the build.']
  },
  'custom-software':{
    art:'saas',
    lead:'Build a product around the way your customers and staff work. We design the first release, develop it and give your team the tools to run it.',
    scope:[
      ['Product scope','We define the first customer journey and the internal steps needed to support it. A working prototype lets you test the sequence before adding more features.'],
      ['Accounts, roles and billing','We separate customer workspaces, define who can see or change each record and connect subscription and billing events when the product needs them.'],
      ['Launch and ownership','We prepare imports, release checks and the admin tools staff need after launch. The handover covers the code, environments and the next release.']
    ],
    decision:'Is this workpaper entry ready to confirm?',
    choices:[['Source matches','The reviewer sees the $480 entry beside the original receipt on page three. Confirming records the check against the draft.'],['Unreadable source','The reviewer requests a clearer copy of this receipt. Other documents stay in the file and the entry remains open.']],
    question:['Can we start with an internal version?','Yes. We can release the core task to one team first, then add customer access, onboarding or subscriptions once the workflow has been tested.']
  },
  'web-apps':{
    art:'web',
    lead:'Put the information a team needs to act in one browser window. We build operational dashboards, customer portals and tools for reviewing work together.',
    scope:[
      ['Task and screen design','We start with a decision someone needs to make. Then we bring the relevant records, history and next actions onto the same screen.'],
      ['Live operational views','We build responsive tables, maps, search and forms that connect to your systems. Changes remain visible when more than one person works on the same record.'],
      ['Access and release','We test keyboard navigation, permissions, narrow screens and interrupted connections. Staff get a walkthrough of the tasks they will handle each day.']
    ],
    decision:'Which crew should take the pickup?',
    choices:[['Reassign to B','Crew B is eight minutes away with a gap before its next call. The dispatcher can send the same work order to that crew.'],['Keep crew A','The original crew is 24 minutes away. If only they have site access, dispatch can keep the assignment and its history intact.']],
    question:['Can the app sit on top of an existing database?','Often. We check the supported access methods and add a controlled API where needed, so existing tools can keep working while the new screens roll out.']
  },
  'mobile-apps':{
    art:'mobile',
    lead:'Use the camera, location and storage already on a phone. We build iOS and Android apps for tasks people need to finish away from a desk.',
    scope:[
      ['Mobile capture','We design the shortest path from opening the app to capturing a photo, location or note. The design covers permission requests, retakes and manual entry.'],
      ['Review and correction','We make estimates editable and show what will be saved. Someone can change a quantity or correct an item without starting the task again.'],
      ['Device and network testing','We test on different screen sizes and connection speeds. Where the task requires offline use, we queue updates locally and show when they have synced.']
    ],
    decision:'How much of the photographed meal was eaten?',
    choices:[['Whole serving','The example photo produces an estimate of 320 kcal. The user checks the egg, avocado and toast before saving the entry.'],['Half serving','Changing the portion to half updates the example to 160 kcal. The photo and ingredient list stay attached to the same meal.']],
    question:['Can people keep working without a signal?','We can store selected records and queue changes on the phone. During planning we separate tasks that can run offline from actions that require a live check.']
  },
  'product-design':{
    art:'design',
    lead:'See how people would use your product before the engineering work begins. We test real tasks in a clickable prototype and refine the parts that cause confusion.',
    scope:[
      ['User journeys','We review the current process with the people who use it. We map the common path, exceptions and the information each person needs at a handoff.'],
      ['Prototypes and testing','We build a clickable version of the most uncertain task. Watching someone complete it reveals where labels, layout or instructions need to change.'],
      ['Interface system','We document type, colour, controls and responsive behaviour. Engineers get reusable patterns for loading, error, empty and completed states.']
    ],
    decision:'What should happen after the incident is read back?',
    choices:[['Confirm details','The caller confirms that wind broke one window. The next screen gives the adjuster a short report with the caller’s description.'],['Ask for help','The flow offers a person instead. The adjuster receives the details already collected, so the caller can continue from the last question.']],
    question:['Can our in-house developers build from the designs?','Yes. The handover can include the prototype, component states, responsive layouts and a review with your engineers as they implement the first screens.']
  }
};

export const directory=offerings.map((item,index)=>{
  const [name,summary,copy]=services[index];
  const example=projects.find(p=>p.slug===item.example);
  if(!example)throw Error('Missing case for '+item.slug);
  return {...item,...profiles[item.slug],name,summary,copy,example,url:'/services/'+item.slug+'/'};
});
