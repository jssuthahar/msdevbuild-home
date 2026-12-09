/** AIS-104 user flows and use cases. Metrics are illustrative, for comparing designs. */
import type { UserFlowDef } from '../../../components/sysdesign/UserFlow.astro';
import type { UseCase } from '../../../components/sysdesign/UseCases.astro';

export const SUP_FLOWS: UserFlowDef[] = [
  {
    id: 'wismo', icon: '📦', persona: 'Ana asks where her order is', goal: '“Where is my order A1042?”',
    outcome: 'Answered in 3 seconds with live tracking. No human needed.',
    steps: [
      { screen: '💬', title: 'Chat', user: 'Types the question in the app.', system: 'Signed-in session; message checked by Prompt Shields.', services: ['Communication Services', 'Content Safety'], ms: 100 },
      { screen: '🤖', title: 'Intent', user: '—', system: 'Intent: order status, confidence 0.97.', services: ['Foundry Agent Service'], ms: 600 },
      { screen: '🧰', title: 'Track', user: '—', system: 'track_order(A1042) with her customer scope.', services: ['Order APIs'], ms: 200 },
      { screen: '✅', title: 'Answer', user: 'Sees “Arriving Thursday” and a tracking link.', system: 'Grounded in the tool result; logged for QA.', services: ['Application Insights'], ms: 300, tone: 'fix' },
    ],
  },
  {
    id: 'handoff', icon: '🙋', persona: 'Leo’s refund goes to a human', goal: '“My $400 blender never arrived. Refund me.”',
    outcome: 'Human approved in 4 minutes; Leo never repeated himself.',
    steps: [
      { screen: '💬', title: 'Request', user: 'Asks for a $400 refund.', system: 'Intent: refund, amount over the $50 cap.', services: ['Foundry Agent Service'], ms: 600 },
      { screen: '🔎', title: 'Checks', user: '—', system: 'Carrier says delivered; account is 3 years old; no prior claims.', services: ['Order APIs'], ms: 300 },
      { screen: '📝', title: 'Summary', user: 'Sees “A specialist will reply within 10 minutes.”', system: 'Prepared refund + 5-line summary to the billing queue.', services: ['Ticketing system'], ms: 100, tone: 'fix' },
      { screen: '🧑‍💻', title: 'Human', user: '—', system: 'Agent reads the summary, approves in one click.', services: ['Ticketing system', 'Order APIs'], ms: 0 },
      { screen: '✅', title: 'Done', user: 'Gets the refund confirmation.', system: 'Outcome logged; QA samples it.', services: ['Application Insights'], ms: 0, tone: 'fix' },
    ],
  },
  {
    id: 'incident', icon: '🌩️', persona: 'An outage hits', goal: 'Checkout is down for 40 minutes.',
    outcome: 'Thousands answered by the AI; humans kept their queue.',
    steps: [
      { screen: '📟', title: 'Incident', user: 'Status page goes red.', system: 'Agent switches to incident mode.', services: ['Foundry Agent Service'], ms: 0, tone: 'bad' },
      { screen: '📥', title: 'Surge', user: '9,000 tickets in 30 minutes.', system: 'Intent match: “checkout broken”.', services: ['Communication Services'], ms: 0 },
      { screen: '💬', title: 'Known answer', user: 'Customers get status link + $5 credit.', system: 'Credit within the pre-approved cap, once per customer.', services: ['Order APIs'], ms: 0, tone: 'fix' },
      { screen: '🧑‍💻', title: 'Humans', user: '—', system: 'Only 300 unusual tickets reach people.', services: ['Ticketing system'], ms: 0 },
    ],
  },
];

export const SUP_USECASES: UseCase[] = [
  { icon: '📦', title: 'Order status', who: 'Every customer', problem: '40% of tickets ask “where is it?”', solution: 'track_order with live carrier data.', metric: { label: 'Answered by AI', before: 0, after: 95, unit: '%', better: 'higher' }, patterns: ['Typed tools', 'Customer scope'] },
  { icon: '💵', title: 'Small refunds', who: 'Customers with issues', problem: 'Simple refunds waited 2 days.', solution: 'AI refunds ≤ $50, once per order.', metric: { label: 'Time to refund (h)', before: 48, after: 0.1, unit: 'h', better: 'lower' }, patterns: ['Caps', 'Once per order'] },
  { icon: '🙋', title: 'Warm handoffs', who: 'Human agents', problem: 'Agents re-asked everything.', solution: 'Structured summaries and skills routing.', metric: { label: 'Handle time (min)', before: 9, after: 4, unit: 'm', better: 'lower' }, patterns: ['Summary', 'Skills routing'] },
  { icon: '🕵️', title: 'Takeover defence', who: 'Security team', problem: 'Social engineering via chat.', solution: 'OTP before account changes.', metric: { label: 'Takeovers via support / month', before: 31, after: 0, unit: '', better: 'lower' }, patterns: ['Verify identity', 'Audit'] },
  { icon: '🌩️', title: 'Incident surges', who: 'Everyone during outages', problem: 'Queues collapsed for days.', solution: 'Incident mode with known answer and capped credit.', metric: { label: 'Tickets reaching humans', before: 100, after: 3, unit: '%', better: 'lower' }, patterns: ['Incident mode', 'Pre-approved credit'] },
  { icon: '⭐', title: 'Honest metrics', who: 'Support leadership', problem: 'High containment, falling CSAT.', solution: 'Resolution, reopen and CSAT with auto-QA.', metric: { label: 'CSAT', before: 3.4, after: 4.4, unit: '', better: 'higher' }, patterns: ['Auto-QA', 'Reopen rate'] },
];
