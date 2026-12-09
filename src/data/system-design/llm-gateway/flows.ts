/**
 * AIS-102 user flows and use cases. Metrics are illustrative, for comparing designs.
 */
import type { UserFlowDef } from '../../../components/sysdesign/UserFlow.astro';
import type { UseCase } from '../../../components/sysdesign/UseCases.astro';

export const GW_FLOWS: UserFlowDef[] = [
  {
    id: 'request', icon: '📨', persona: 'One request’s journey', goal: 'The shop agent asks a model for 3 product picks.',
    outcome: 'Six checks, one model call, one metric, under a second.',
    steps: [
      { screen: '🔑', title: 'Auth', user: 'App sends its Entra token.', system: 'validate-jwt: shop-agent, team Commerce.', services: ['API Management', 'Entra ID'], ms: 5 },
      { screen: '🎟️', title: 'Limit', user: '—', system: 'Commerce has 6k of 10k TPM left this minute.', services: ['API Management'], ms: 2 },
      { screen: '⚡', title: 'Cache', user: '—', system: 'Personal context: cache skipped.', services: ['Managed Redis'], ms: 5 },
      { screen: '🛡️', title: 'Shield', user: '—', system: 'Prompt Shields: clean.', services: ['Content Safety'], ms: 40 },
      { screen: '🔀', title: 'Route', user: '—', system: 'PTU has room: sent there with managed identity.', services: ['PTU East US 2'], ms: 600, tone: 'fix' },
      { screen: '📈', title: 'Measure', user: 'App gets the answer.', system: '1,500 tokens recorded for team Commerce.', services: ['Application Insights'], ms: 2 },
    ],
  },
  {
    id: 'onboard', icon: '👥', persona: 'A team onboards', goal: 'The Support team wants to use a model next week.',
    outcome: 'From request to first call in one day, no keys shared.',
    steps: [
      { screen: '📝', title: 'Request', user: 'Fills the form: “Support bot, Standard product.”', system: 'Request logged for approval.', services: ['API Management'], ms: 0 },
      { screen: '✅', title: 'Approve', user: 'Platform lead approves.', system: 'Subscription created: 6k TPM, chat-default only, 2M tokens/month.', services: ['API Management'], ms: 0, tone: 'fix' },
      { screen: '🔑', title: 'Identity', user: 'Team registers its app.', system: 'Entra app registration; no model key exists for them to hold.', services: ['Entra ID'], ms: 0 },
      { screen: '🚀', title: 'First call', user: 'Calls chat-default.', system: 'Routed, cached, measured like everyone else.', services: ['API Management', 'PTU East US 2', 'Application Insights'], ms: 0, tone: 'fix' },
    ],
  },
  {
    id: 'incident', icon: '🚨', persona: 'On-call during an outage', goal: 'East US 2 starts failing at 09:12.',
    outcome: 'Users saw a blip; traffic moved to Sweden automatically.',
    steps: [
      { screen: '📟', title: 'Alert', user: 'Pager: 5xx rate 30% on PAYG East.', system: 'Alert on gateway backend errors.', services: ['Application Insights'], ms: 0, tone: 'bad' },
      { screen: '⚡', title: 'Breaker', user: 'Opens the dashboard.', system: 'Circuit breaker already open for East.', services: ['API Management'], ms: 0 },
      { screen: '🇸🇪', title: 'Failover', user: 'Watches traffic shift.', system: 'Priority 3 backend takes the load.', services: ['PAYG Sweden Central'], ms: 0, tone: 'fix' },
      { screen: '📝', title: 'Postmortem', user: 'Writes it up.', system: 'Adds a capacity alert on Sweden too.', services: ['Application Insights'], ms: 0 },
    ],
  },
];

export const GW_USECASES: UseCase[] = [
  { icon: '🏢', title: 'Shared AI platform', who: '40 product teams', problem: 'Every team built its own access, keys and limits.', solution: 'One gateway with products per team.', metric: { label: 'Onboarding time (days)', before: 14, after: 1, unit: 'd', better: 'lower' }, patterns: ['Products', 'Entra identity', 'Allow lists'] },
  { icon: '🌊', title: 'Noisy neighbour', who: 'Interactive apps', problem: 'Nightly batch jobs drained the shared quota.', solution: 'Token limit per app + queue for batch.', metric: { label: 'Outages caused by batch / month', before: 6, after: 0, unit: '', better: 'lower' }, patterns: ['llm-token-limit', 'Queues'] },
  { icon: '⚡', title: 'FAQ-heavy support', who: 'Support bot', problem: 'The same questions cost full price every time.', solution: 'Semantic cache, partitioned, with TTL.', metric: { label: 'Model calls', before: 100, after: 55, unit: '%', better: 'lower' }, patterns: ['Semantic cache', 'TTL', 'Partitions'] },
  { icon: '💸', title: 'Cost chargeback', who: 'Finance', problem: 'A shared bill nobody could split.', solution: 'Token metrics with team dimensions.', metric: { label: 'Spend attributed to a team', before: 0, after: 100, unit: '%', better: 'higher' }, patterns: ['llm-emit-token-metric', 'Dashboards'] },
  { icon: '🌍', title: 'Region outage', who: 'Everyone', problem: 'One region down meant every app down.', solution: 'Priority pool + circuit breaker + second region.', metric: { label: 'User impact (minutes)', before: 60, after: 1, unit: 'm', better: 'lower' }, patterns: ['Backend pool', 'Circuit breaker'] },
  { icon: '🆕', title: 'Model upgrades', who: 'Platform team', problem: 'A new version broke a dozen apps at once.', solution: 'Alias + canary + eval gate.', metric: { label: 'Apps broken per upgrade', before: 12, after: 0, unit: '', better: 'lower' }, patterns: ['Aliases', 'Canary', 'Eval gate'] },
];
