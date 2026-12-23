import type {Scene} from './flows';

export type Project = {
  slug: string;
  title: string;
  type: string;
  headline: string;
  summary: string;
  problem: string;
  approach: string;
  handoff: string;
  tools: string[];
  caption: string;
  focus?: string;
  decision: string;
  value: string;
  scene: Scene;
};

export const projects: Project[] = [
  {
    slug:'tax-firm-management', title:'AI-Powered Tax Firm Management', type:'Tax practice software',
    caption:'Trace a figure in a draft workpaper to the exact page it came from.',
    headline:'Can a CPA trace a number back to the page it came from?',
    summary:'A client uploads a stack of documents. The platform drafts the workpaper and links each figure to its source, so the accountant can check the numbers in context.',
    problem:'A reviewer spots an unexpected expense in a draft return. Finding the right receipt can mean scrolling through dozens of uploads and guessing which total someone copied.',
    approach:'The client sees one request list in the portal. A phone photo or a PDF goes into the right file. The platform drafts the workpaper and keeps the original page available beside each entry.',
    focus:'Our team worked on the client portal, questionnaires, document scanning and workload tracking. These are the steps that connect an upload to the person responsible for reviewing it.',
    value:'The AI matches a figure to a document, page and field. It flags uncertain readings and unusual changes from the previous year. The reviewer can open the evidence directly from the line in question.',
    handoff:'The CPA confirms the value, corrects it or asks the client for a clearer document. Manual changes carry forward when the file is processed again. The firm keeps its own tax software for filing.',
    tools:['Gemini','Next.js','TanStack Query','Supabase'],
    decision:'Can the reviewer verify the figure?',
    scene:'scan'
  },
  {
    slug:'fleet-dispatch', title:'AI-Assisted Fleet Dispatch', type:'Field operations',
    caption:'Find a crew with time for a late pickup before the next stop.',
    headline:'Who can take an overdue pickup without delaying the next job?',
    summary:'The dispatch platform brings the fleet map, work orders and crew schedules together. An AI recommendation helps dispatch compare routes before moving a pickup to another driver.',
    problem:'The truck nearest a late pickup may already be committed to another job. A dispatcher needs to know where the equipment is, who has time and what a change would do to the rest of the route.',
    approach:'A tracker identifies the unit on the map. Its work order shows the pickup window and the assigned crew. Dispatch can compare the original route with another driver’s availability and see the job history in one place.',
    focus:'Our team worked on equipment tracking, geofence alerts and the handoff between dispatch and the mobile app. A boundary crossing can trigger a rule even when nobody is watching the map.',
    value:'The assistant can surface overdue work and suggest a reassignment using location and workload. In this example, a nearby crew has a gap before its next stop. The dispatcher can see why that crew is a candidate.',
    handoff:'Dispatch chooses the route. The driver opens the assigned work order on mobile, follows directions and adds photos or notes. The office sees the completion on the same job.',
    tools:['Next.js','NestJS','Supabase','GPS'],
    decision:'Should dispatch change the assignment?',
    scene:'fleet'
  },
  {
    slug:'mobile-nutrition-tracker', title:'AI Nutrition Tracker', type:'Mobile AI',
    caption:'Turn a meal photo into a food log with editable portions.',
    headline:'What if logging breakfast started with a photo?',
    summary:'The mobile app turns a photo of a meal into an editable food log. The person holding the phone can check the ingredients and portions before anything counts toward the day.',
    problem:'A homemade meal rarely matches a single entry in a food database. Logging it can mean searching for each ingredient, estimating portions and starting over at the next meal.',
    approach:'The camera handles a mixed plate. A barcode lookup draws on Open Food Facts for packaged food. A written description works when the meal is already gone. Each path leads to a record the user can check.',
    focus:'Our team worked on food recognition, the React Native meal log and personal goals. We also used PostHog to examine where people stopped during onboarding and which features they used.',
    value:'The model suggests the foods and portions it can see, then estimates calories, protein, carbohydrates and fat. A confidence indicator helps the user decide what to double-check.',
    handoff:'A camera can miss an ingredient or misjudge the size of a serving. The user can replace an item or change the amount before saving. The daily summary updates from the saved meal.',
    tools:['React Native','Supabase','PostHog'],
    decision:'Does the estimate match the plate?',
    scene:'meal'
  },
  {
    slug:'voice-claims-intake', title:'Insurance Claims Voice Agent', type:'Voice AI',
    caption:'Give an adjuster the caller’s account of a loss in their own words.',
    headline:'How can an adjuster pick up where the caller left off?',
    summary:'A bilingual voice agent turns a caller’s account of an incident into a structured report that an insurance adjuster can pick up.',
    problem:'When a caller reports damage after hours, a name and callback number tell the adjuster very little. The next person has to ask for the same story all over again.',
    approach:'The voice agent asks for recording consent, verifies the caller and policy, and checks immediate safety. It can continue in English or French, ask follow-up questions and read the report back for corrections.',
    handoff:'The caller can request a person. The system routes the report with reasons and leaves any decision to deny a claim to a human reviewer.',
    tools:['Pipecat','WebRTC','Python'],
    decision:'What if the caller needs a person?',
    value:'Speech recognition makes a spoken description available to the intake system. Guided prompts fill in details a caller may leave out, such as the cause of the damage or whether it is still happening.',
    scene:'voice'
  },
  {
    slug:'campaign-review', title:'Campaign Performance Review', type:'Marketing operations',
    caption:'Compare three ad accounts before changing a campaign.',
    headline:'Which ad needs attention, and who gets to change it?',
    summary:'A campaign manager compares results across Meta, Google Ads and TikTok, then reviews proposed changes before they reach a live campaign.',
    problem:'When the same campaign runs in three places, deciding which creative to rotate can mean opening three reports and rebuilding the comparison by hand.',
    approach:'A shared dashboard brings the accounts together. An AI agent reads performance data and proposes a specific action, such as rotating a creative or moving part of a budget.',
    handoff:'Every proposed change needs human approval. A campaign manager can leave a successful campaign alone even when a model suggests changing it.',
    tools:['React','Claude','Meta','Google Ads','TikTok'],
    decision:'Should the creative change?',
    value:'A drop in click-through rate tells a manager where to look. The assistant connects that signal to a specific experiment, such as rotating one ad while leaving the budget unchanged.',
    scene:'campaign'
  },
  {
    slug:'crop-forecasting', title:'Crop Yield Forecasting', type:'Machine learning',
    caption:'Follow a single plot across a season of satellite images.',
    headline:'What did the latest satellite pass reveal about this field?',
    summary:'Satellite images become field-level crop readings and yield forecasts that farming teams can check on a phone.',
    problem:'A satellite pass covers far more land than a single farm. A grower needs to see a particular plot over time, and fetching the same imagery separately for each field wastes work.',
    approach:'The system retrieves a pass once and clips the imagery to field boundaries. The system keeps a history of vegetation measurements for each plot and uses a forecasting model to estimate yield.',
    handoff:'A field team can open a plot on mobile, review its crop readings and plan an inspection. The forecast gives context for the visit and the grower decides what to do next.',
    tools:['Earth Engine','TensorFlow','Django','React Native'],
    decision:'Does the field need a visit?',
    value:'A single image can be misleading. A model working with a series of readings can estimate yield for the selected field. The forecast helps the grower decide which plot to check first.',
    scene:'field'
  },
  {
    slug:'policy-search', title:'Policy Search Assistant', type:'Document search',
    caption:'Find the policy passage behind an answer to a staff question.',
    headline:'Where does the handbook answer this question?',
    summary:'Staff ask a question in plain language. The assistant searches the company’s uploaded documents and uses the relevant passages to answer.',
    problem:'A staff member trying to expense a train ticket might know neither the name of the travel policy nor the phrase used to describe supporting documents.',
    approach:'The search service parses uploaded PDFs into searchable passages. It matches the meaning of the question to the text, then gives the language model the relevant excerpts to compose a response.',
    handoff:'A staff member gets a short answer based on the uploaded material. The policy owner still writes and updates the rules that the assistant draws on.',
    tools:['React','Node.js','OpenAI','Vector search'],
    decision:'What if the handbook is silent?',
    value:'Someone searching for “train fare” can find a section titled “rail travel.” The assistant uses that passage to explain which documents to attach, even when the original wording is different.',
    scene:'search'
  },
  {
    slug:'ai-workflow-builder', title:'AI Workflow Builder', type:'AI agents',
    caption:'Draft a sales reply and hold it for the person who will send it.',
    headline:'How do you automate sales replies without sending one too early?',
    summary:'An operations lead describes a recurring task. AI agents find the tools, build the steps and test the result before anyone relies on it.',
    problem:'“Draft a reply to every new lead and let me review it” sounds simple. Someone still has to connect an inbox, find the right action and check that no reply goes out too soon.',
    approach:'The builder splits the work between specialist agents. One looks for available tools, another builds the sequence and a separate check compares the test run with the original request. A logic mistake goes back for repair.',
    handoff:'Missing access goes back to the person who can grant it. When a workflow needs a decision, it can wait for days and resume from the same step without repeating earlier work.',
    tools:['AutoGen','Temporal','MCP','FastAPI'],
    decision:'What if the draft needs work?',
    value:'The hard part is turning a written instruction into a sequence of available actions. The agents can try an alternative sequence after a failed test while keeping the approval step in place.',
    scene:'agent'
  }
];

export const projectUrl = (project: Project) => '/portfolio/' + project.slug + '/';
