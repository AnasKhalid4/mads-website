// The records in each simulation are fictional. No form data or live services are used.
export const brands={
  meta:'Meta',googleads:'Google Ads',tiktok:'TikTok',react:'React',earth:'Earth Engine',
  tensorflow:'TensorFlow',next:'Next.js',node:'Node.js',python:'Python',fastapi:'FastAPI',
  supabase:'Supabase',django:'Django',nest:'NestJS',webrtc:'WebRTC',temporal:'Temporal',
  autogen:'AutoGen',claude:'Claude',openai:'OpenAI',gemini:'Gemini',mcp:'MCP',
  pipecat:'Pipecat',query:'TanStack Query'
} as const;
export type Brand=keyof typeof brands;
export type Scene = 'agent'|'scan'|'campaign'|'voice'|'search'|'field'|'fleet'|'meal';
export type SymbolName = 'camera'|'voice'|'file'|'edit'|'review'|'send'|'stop'|'merge'|'filter'|'record'|'phone'|'user'|'mail'|'boundary'|'pin'|'sensor'|'router'|'querybox'|'history'|'reply'|'crop'|'clock';
export type Task={
  title:string; icon:Brand|SymbolName; source:string; input:string; result:string; explain:string;
}
function task(title:string, icon:Task['icon'], input:string, result:string, explain:string,source?:string):Task {
  return {title,icon,input,result,explain,source:source??(icon in brands?brands[icon as Brand]:'')};
}
export type Flow={
  sources:Task[];prepare:Task;tools:[Task,Task];agent:Task;check:Task;outcomes:[Task,Task];routes:[string,string]
}

export const flows:Record<Scene,Flow>={
  agent:{
    sources:[task('New inquiry','mail','Subject · Pricing','“Can we book a demo?”','A sales inquiry starts the example. The rule is to draft a reply and wait for a person to send it.','Sales inbox')],
    prepare:task('Read request','fastapi','Message · 042','Intent · book a demo','The workflow turns the incoming message into a task with a clear stopping point.'),
    tools:[
      task('Find tools','mcp','Required · email draft','Available · create draft','Tool discovery checks which inbox actions the agent can actually use.'),
      task('Check rules','filter','Rule · no auto-send','Trial · stops for review','A test run checks that creating a draft cannot send it. A logic error goes back for repair.','Sandbox')
    ],
    agent:task('Draft a reply','autogen','Demo request + rules','“Which day works for you?”','The agent writes a short response to the specific inquiry. It leaves the final action to the sales lead.'),
    check:task('Wait for review','temporal','Reply · draft 042','State · awaiting sign-off','The run can pause while the sales lead reads the draft. Approval resumes the same run without recreating the draft.'),
    outcomes:[
      task('Send reply','send','Approved draft · 042','Reply queued','The approved text moves to the send queue. The example ends without delivering a real email.','Sales inbox'),
      task('Keep draft','edit','Needs edits · 042','Unsent draft','The reply stays editable. The sales lead can add context before sending it.','Sales inbox')
    ],routes:['Approve','Edit first']
  },
  scan:{
    sources:[
      task('Client upload','next','Request · receipts','Receipts.pdf · 3 pages','The client attaches a PDF to an item on the request list. Staff can see which request it satisfies.'),
      task('Client record','supabase','Client file · 024','Active year + checklist','The record identifies the year and the documents the firm expects to receive.')
    ],
    prepare:task('Match file','file','Checklist + PDF','Office supplies · page 3','The intake step keeps the uploaded file with the right request. A reviewer can reopen the original page.','Document intake'),
    tools:[
      task('Read receipt','querybox','Receipts.pdf · p. 3','Total · $480','The scan identifies the total separately from the subtotal and the tax line.','Page reader'),
      task('Compare years','history','Last year · $320','Increase · $160','A comparison with the previous workpaper gives the accountant a reason to look more closely.','Prior workpaper')
    ],
    agent:task('Draft entry','gemini','Total + source page','Supplies · $480 · p. 3','The model connects the figure to its workpaper line and attaches the page reference. An unusual change is a prompt to check the source.'),
    check:task('Check source','query','Supplies · $480','CPA review','The reviewer opens the linked page. The same figure and the original receipt are in view together.'),
    outcomes:[
      task('Confirm entry','review','Source verified','Review recorded','The accountant accepts the amount or corrects it. A later scan preserves a manual correction.','Workpaper'),
      task('Request copy','reply','Total unreadable','Open request · clearer copy','The client sees which receipt needs replacing. The other documents remain in place.','Client portal')
    ],routes:['Confirm','Ask client']
  },
  meal:{
    sources:[task('Meal photo','react','Camera · breakfast','One plate','A food photo replaces the first round of typing. This sample shows an egg on avocado toast.','React Native')],
    prepare:task('Frame meal','crop','Photo · 08:15','Toast, avocado, egg','The scanner locates the meal and proposes individual foods that can be checked separately.','Image analysis'),
    tools:[
      task('Portion size','record','Visible portion','One slice · one egg','A portion estimate is a starting point. A photo cannot reliably show how much oil or spread was used.','Visual estimate'),
      task('Food values','querybox','Identified foods','Nutrient estimates','The app combines the estimated serving with nutrition data for each food. The values here are illustrative.','Food data')
    ],
    agent:task('Estimate meal','camera','Items + portions','Draft · 320 kcal','A food recognition model turns the picture into an editable meal. The user can inspect the suggested foods, portions and nutrients.','Vision model'),
    check:task('Review serving','react','Suggested · 1 serving','Eat all or half?','The person logging breakfast can correct the serving or change an ingredient before the meal is added.','React Native'),
    outcomes:[
      task('Save serving','supabase','1 serving','Log entry · 320 kcal','The confirmed portion is recorded and the day’s totals are updated from the saved entry.'),
      task('Adjust portion','edit','½ serving','Adjusted · 160 kcal','Changing the portion scales the estimate before saving. The user keeps the other meal details.','Meal editor')
    ],routes:['Full','Half']
  },
  campaign:{
    sources:[
      task('Meta','meta','Creative A · 70 clicks','7,000 impressions · 1.0% CTR','Read the current creative’s clicks and impressions for the review period.','Campaign report'),
      task('Google Ads','googleads','Creative A · 48 clicks','6,000 impressions · 0.8% CTR','The same reporting period keeps the comparison consistent across platforms.','Campaign report'),
      task('TikTok','tiktok','Creative A · 32 clicks','2,000 impressions · 1.6% CTR','The final report completes the sample. All the campaign numbers shown here are fictional.','Campaign report')
    ],
    prepare:task('Merge reports','merge','3 reports · 150 clicks','15,000 impressions · 1.0% CTR','The workflow adds the clicks and impressions before calculating the combined rate.','Campaign A'),
    tools:[
      task('Prior period','history','Previous · 180 / 15,000','1.2% click-through rate','The previous period gives the assistant a baseline for comparison.','Reporting history'),
      task('Budget rule','filter','Manager preference','Hold spend constant','The proposed test must keep the same budget.','Campaign settings')
    ],
    agent:task('Compare ads','claude','1.2% → 1.0% click rate','Proposal · try creative B','Claude flags the decline and proposes testing different creative. The comparison alone cannot establish why clicks fell.'),
    check:task('Review change','react','Creative B · same budget','Manager decision','A manager checks the recommendation alongside the original account results. No account changes happen before approval.','React dashboard'),
    outcomes:[
      task('Rotate to B','send','Manager approved B','Ad B enters rotation','Only the approved creative changes. The budget stays fixed.','Approved'),
      task('Keep ad A','stop','Change declined','Current ad remains live','The manager can keep the current creative. The workflow ends with no change to the campaign.','Declined')
    ],routes:['Test B','Keep A']
  },
  voice:{
    sources:[task('Incoming call','webrtc','Language · English','Recording consent · yes','The agent starts by requesting consent. This example follows a caller who agrees to continue.')],
    prepare:task('Check caller','user','Caller + policy reference','Verified · safe to continue','The call follows identity and safety checks before collecting the loss description.','Guided intake'),
    tools:[
      task('Speech input','voice','Caller’s speech','“Wind broke a window.”','Speech recognition turns the caller’s words into a transcript for the intake flow.','Transcription'),
      task('Intake rules','python','Property incident','Cause + damage + safety','The dialogue chooses the relevant questions for this type of incident.')
    ],
    agent:task('Build report','pipecat','“Wind broke a window.”','Cause · wind / Damage · glass','The voice pipeline combines the transcript with guided questions so an adjuster can start with a structured report.'),
    check:task('Read back','phone','Wind damage · one window','Caller checks details','The agent reads back the report. The caller can correct it or ask for a person.','Caller'),
    outcomes:[
      task('Route report','router','Details confirmed','Report ready for routing','Confirmed information goes to the appropriate review queue. The intake workflow makes no coverage decision.','Intake queue'),
      task('Human handoff','user','Caller asks for help','Transfer with context','The next person gets the information already collected so the caller can continue the conversation.','Adjuster')
    ],routes:['Confirm','Transfer']
  },
  search:{
    sources:[
      task('Travel policy','file','Employee handbook','Rail travel · section 2','The company supplies the handbook that defines the answer.','Uploaded PDF'),
      task('Staff question','react','“I took the train.”','“What do I attach?”','An employee asks in everyday language from the question interface.')
    ],
    prepare:task('Index text','node','Handbook + question','Searchable passages','The document is parsed into short passages. A later question can use that index again.'),
    tools:[
      task('Match meaning','querybox','Query · train fare','Related topic · rail travel','Semantic search can match “train” with the policy wording “rail travel”.','Vector search'),
      task('Read excerpt','file','Section 2 · rail travel','“Attach ticket and receipt.”','Only the passage relevant to the question is supplied as evidence for the answer.','Policy text')
    ],
    agent:task('Draft answer','openai','Question + excerpt','“Attach your ticket and receipt.”','The model turns the retrieved passage into a direct answer. The handbook remains the authority.'),
    check:task('Check source','review','Answer + section 2','Evidence available?','The reader can compare the answer with the applicable rule. Try the second path for a question the document does not cover.','Policy check'),
    outcomes:[
      task('Show answer','react','Rail travel · section 2','Ticket and receipt','The employee gets the two items needed for this example without searching the entire handbook.','Staff view'),
      task('Ask the owner','user','No matching passage','Clarification needed','For a question outside the handbook, the policy owner needs to supply the missing rule.','Policy owner')
    ],routes:['Found','Missing']
  },
  field:{
    sources:[
      task('Satellite pass','earth','Regional image · 06 Jun','Imagery for all fields','A single pass covers multiple farms. The same image can serve several plots.'),
      task('Plot boundary','django','Field record · 04','Polygon · plot 04','The field record identifies the exact area the grower needs to inspect.')
    ],
    prepare:task('Clip imagery','crop','Image + polygon','Plot 04 only','Clipping isolates the field from its neighbours and avoids downloading the full scene again.','Spatial processing'),
    tools:[
      task('Crop indices','python','Field pixels','Vegetation readings','The pipeline calculates vegetation measurements for this field.'),
      task('Field history','history','Earlier satellite passes','Readings over time','The model receives a series of readings so it can account for changes between observations.','Field records')
    ],
    agent:task('Estimate yield','tensorflow','Plot history + recent pass','Field-level forecast','A trained model uses the field’s history to estimate yield. The forecast gives the grower a reason to inspect the plot.'),
    check:task('Review plot','react','Latest forecast + map','Grower decision','A grower can compare the forecast with conditions on the ground in the field app.','React Native'),
    outcomes:[
      task('Plan visit','pin','Plot 04 selected','Inspection task','The team can take the field reference into a scheduled visit.','Mobile tasks'),
      task('Keep watching','clock','No visit requested','Wait for next pass','The current reading remains in the history for the next comparison.','Monitoring')
    ],routes:['Inspect','Watch']
  },
  fleet:{
    sources:[
      task('Tracker ping','sensor','Tracker · 062','Unit 62 · north yard','The last known position ties a pickup to the equipment the crew needs to collect.','GPS device'),
      task('Pickup order','next','Work order · 214','Crew A · delayed','Dispatch sees an open pickup and the driver currently assigned to it.')
    ],
    prepare:task('Join records','supabase','Unit 62 + order 214','Pickup · north yard','The tracker and work order share an equipment record. Nobody has to match a map pin with a separate job list.'),
    tools:[
      task('Check route','nest','Crew positions','A · 24 min / B · 8 min','The route comparison gives dispatch a travel estimate for each crew. The times are fictional.'),
      task('Check capacity','history','Upcoming stops','Crew B · 45 min free','A nearby driver is only useful if the next appointment leaves enough time to complete the pickup.','Crew schedule')
    ],
    agent:task('Suggest crew','router','Travel + open window','Proposal · crew B','The dispatch assistant brings the route and the available window together, then recommends a crew for review. The assignment is still unchanged.','Dispatch AI'),
    check:task('Review pickup','next','Crew B · 8 min away','Dispatcher decision','The dispatcher checks the job history, access notes and upcoming stops before accepting or overriding the suggestion.'),
    outcomes:[
      task('Reassign job','send','Crew B accepted','Mobile order · 214','The new crew receives the job on mobile. Photos, notes and completion flow back to dispatch on the original order.','Crew app'),
      task('Keep crew A','record','Original crew retained','Schedule unchanged','Dispatch can keep the existing assignment when access requirements or a customer commitment outweigh the shorter drive.','Work order')
    ],routes:['Reassign','Keep A']
  }
};
