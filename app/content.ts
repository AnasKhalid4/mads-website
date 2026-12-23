export const services=[
 ['AI agents & integration','Draft answers from approved sources and flag uncertain requests.','We define what an agent can read, which tools it can use and when it should stop for approval. We test it against representative requests before connecting it to a live workflow.'],
 ['Workflow automation','Route approvals and follow up when a request gets stuck.','We connect your existing forms, inboxes and internal tools. Rules handle repeatable steps and send exceptions back to the right person with the details they need.'],
 ['APIs & integrations','Keep orders, stock and invoices in sync across systems.','We decide which system owns each field, then build and document the connections. Retries, duplicate checks and a record of changes help your team resolve sync issues.'],
 ['Custom software & SaaS','Customer portals, subscription products and internal tools.','For a subscription product, we can build the flow from inviting a teammate to changing a plan. We connect billing and set permissions so only the account owner can approve a charge.'],
 ['Web applications','Give staff one place to check orders, stock and customer requests.','Instead of copying updates between tabs, a support agent can look up the order, check its history and send the customer a reply in one browser window.'],
 ['Mobile apps','Use the phone’s camera and sensors to simplify everyday tasks.','A photo can replace a long form. We design capture, review and correction together, so a person can spot a mistake and fix it before saving.'],
 ['UI/UX design','Test how people complete a task before committing to a build.','We turn a real task into a clickable prototype, test the sequence and refine confusing steps. Reusable interface components carry the decisions into development.']
];

export const offerings=[
  {label:'AI agents',slug:'ai-agents',drawing:3,example:'policy-search',deliverable:'A working agent connected to your approved data, a set of test questions and an escalation path for requests it cannot answer.'},
  {label:'Automation',slug:'workflow-automation',drawing:4,example:'ai-workflow-builder',deliverable:'A workflow map, the connected automation, approval rules and a way to restart interrupted tasks without duplicating work.'},
  {label:'API integration',slug:'api-integration',drawing:5,example:'campaign-review',deliverable:'Documented API connections, data mapping, access controls and checks that flag failed or duplicate updates.'},
  {label:'Software & SaaS',slug:'custom-software',drawing:0,example:'tax-firm-management',deliverable:'A deployed product with account management, permissions, core workflows and a release plan for the next set of features.'},
  {label:'Web apps',slug:'web-apps',drawing:1,example:'fleet-dispatch',deliverable:'A responsive application with the dashboards, forms and reporting views your team needs to do the work.'},
  {label:'Mobile apps',slug:'mobile-apps',drawing:2,example:'mobile-nutrition-tracker',deliverable:'An iOS and Android app connected to your backend, with device testing, release builds and handover notes.'},
  {label:'UI/UX design',slug:'product-design',drawing:6,example:'voice-claims-intake',deliverable:'A tested task flow, clickable prototype, interface components and the edge cases engineers need for implementation.'}
] as const;

export const steps=[
 ['Walk us through a task','Show us a real order, booking or support request. We trace it through your tools and agree on a first release, a price estimate and what can wait.'],
 ['Try a working version','The people who do the work test a prototype. We build the agreed features, then check what happens when details are missing or a system goes offline.'],
 ['Launch and hand over','We review the release with you, deploy it and walk your team through the code, account access and support arrangements.']
];

export const faq=[
 ['How do you decide what AI can do on its own?','We map the cost of a mistake with you. A model might extract fields or propose a reply, while your team keeps control of payments, publishing or changes to customer accounts. We test those boundaries with sample cases.'],
 ['What does a project cost?','The main factors are the number of user roles, the systems involved and the work needed for launch. Describe one typical task in your brief so we can scope a first release.'],
 ['Can you work with our current software?','Yes. We start by checking which integrations, exports and permissions your tools offer. That tells us what can stay in place and where a new connection is needed.'],
 ['Who owns the code and design files?','Ownership, repository access and handover are agreed in the project contract. Any third-party software, fonts or services have their own licences. We identify those dependencies during scoping.'],
 ['How do you handle changes during a build?','We compare each change with the agreed scope and explain its effect on cost and timing. You can swap a feature, extend the release or save the idea for later.'],
 ['What happens after launch?','We plan the handover before release. That includes deployment notes, account access and a clear owner for support. Ongoing maintenance can be scoped separately.']
];

export const notes=[
 {
  img:'switch',art:'A chrome toggle switch on a dark block',caption:'Who decides?',category:'AI agents',
  title:'When should an AI agent ask for approval?',
  summary:'Reading an order and redirecting a shipment carry very different risks. Where should the agent stop?',
  text:[
    'A customer asks to redirect a package. Finding the order and checking the shipping status are read-only tasks. Changing the address tells a courier to take a parcel somewhere else. That’s where we put the approval step.',
    'Let the agent prepare a comparison of the old and new addresses. Show the shipping status and the customer’s original words beside it. Give a person the decision when the change affects a shipment or the identity is uncertain.',
    'Before launch, test a shipment that has left the warehouse, two orders with the same name and a message with an incomplete address. A useful failure is a clearly explained handoff.'
  ]
 },
 {
  img:'sheet',art:'A spreadsheet folded into a staircase',caption:'Outgrowing a sheet',category:'Operations',
  title:'The order that two people edited at once',
  summary:'An overwritten cell can tell you more about the limits of a spreadsheet than its row count.',
  text:[
    'A spreadsheet is useful when one person can explain every column. Friction starts when the sheet has to manage who is allowed to edit a value, what happens next and who gets notified.',
    'Watch one job cross teams. Write down each message sent to confirm a status or fix an overwritten cell. Those messages are often the first features worth building.',
    'Start small. Give one team a form, a queue and a history of changes. Keep the spreadsheet export for reporting until the team is ready to retire it.'
  ]
 },
 {
  img:'scope',art:'A precision caliper measuring a stack of tiles',caption:'The first release',category:'Product',
  title:'A booking app’s first release',
  summary:'Two people choose the same appointment. Which features do you need before you can take the first booking?',
  text:[
    'For a booking product, a customer must find an available slot, confirm it and receive a record of the booking. An administrator needs to see it and correct mistakes.',
    'Test the awkward parts early. What if two people choose the same slot? What happens when a confirmation email fails? These questions uncover work that a list of screens often misses.',
    'Put secondary features in a separate list. A calendar theme or referral programme can wait until a real booking has travelled through the entire system.'
  ]
 },
 {
  img:'sync',art:'Two telephone handsets facing each other',caption:'Keeping stock in sync',category:'Integration',
  title:'Why don’t your stock counts match?',
  summary:'Follow one sale from checkout to the warehouse to spot missed updates and duplicate records.',
  text:[
    'Pick one item and one order number. Compare the payment time, the stock reservation and the warehouse dispatch. The first mismatch tells you which connection deserves attention.',
    'Define exactly when stock decreases and which system owns that number. Send a unique reference with each event so retries can be recognised.',
    'Once a day, compare the lists of paid orders and stock movements. Give the warehouse team a short list of unmatched orders to check.'
  ]
 }
];

export const newsroom=[
  {img:'delivery',alt:'Parcel on a roller conveyor',type:'Automation',title:'When an order changes after checkout',text:[
    'A customer corrects their address at 10:03. The warehouse printed the label at 10:02. Changing the address in the shop now would leave two different destinations for the same parcel.',
    'An order change needs a fresh check of the warehouse status at the moment of approval. If a label already exists, send the request to dispatch and keep both addresses visible. If the courier has collected the parcel, tell support which carrier to contact.',
    'A useful test is to print a label while the approval screen is open. The software should explain what changed and give the operator a safe next step.'
  ]},
  {img:'field',alt:'Field technician checking pipework',type:'Mobile development',title:'What happens to a field report when the signal drops?',text:[
    'Imagine a technician with six photos, a signature and one bar of reception. The notes upload first. The third photo stalls. The office sees a report with two images and assumes the work is complete.',
    'Save the visit on the phone as one record with a list of expected files. Let the technician move on to the next job. The office can see that the visit happened and which attachments are still on their way.',
    'Test the recovery by closing the app halfway through a transfer and reopening it. The remaining photos should upload without creating a second visit.'
  ]},
  {img:'paper',alt:'An order pad and pencil beside a laptop',type:'Product design',title:'A practical brief for replacing a paper form',text:[
    'Bring one completed form to the first conversation. Include the scribbles in the margin and the email someone had to send to clarify a missing field.',
    'Follow that form to its next reader. Which details do they type into another system? What can they approve themselves? Who do they call when the total looks wrong?',
    'Those answers give the designer a useful first prototype. The test is whether the next reader can finish their task with the information in front of them.'
  ]}
] as const;
