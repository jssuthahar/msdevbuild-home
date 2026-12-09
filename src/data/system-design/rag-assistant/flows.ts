/** AIS-103 user flows and use cases. Metrics are illustrative, for comparing designs. */
import type { UserFlowDef } from '../../../components/sysdesign/UserFlow.astro';
import type { UseCase } from '../../../components/sysdesign/UseCases.astro';

export const RAG_FLOWS: UserFlowDef[] = [
  {
    id: 'ask', icon: '🧑‍💼', persona: 'Sam asks a policy question', goal: '“How long do customers have to return items?”',
    outcome: 'Current policy, one citation, under 2 seconds.',
    steps: [
      { screen: '💬', title: 'Asks in Teams', user: 'Types the question.', system: 'Signed in; groups read from Entra.', services: ['Entra ID', 'RAG app'], ms: 60 },
      { screen: '✍️', title: 'Rewrite', user: '—', system: 'Standalone query: “customer returns window”.', services: ['Azure OpenAI'], ms: 300 },
      { screen: '🔎', title: 'Search', user: '—', system: 'Hybrid search, filters: Sam’s groups, current versions only.', services: ['Azure AI Search'], ms: 200 },
      { screen: '🎯', title: 'Rerank', user: '—', system: 'Top 50 reranked; top 3 chunks kept.', services: ['Azure AI Search'], ms: 120 },
      { screen: '📚', title: 'Answer', user: 'Reads “30 days, free label [1]”.', system: 'Model answers only from the chunks and cites.', services: ['Azure OpenAI'], ms: 900, tone: 'fix' },
      { screen: '🔗', title: 'Checks source', user: 'Taps [1]: the 2026 policy opens at the right section.', system: 'Citation links to the source document.', services: ['SharePoint / Blob'], ms: 0 },
    ],
  },
  {
    id: 'restricted', icon: '🔒', persona: 'Sam asks about salaries', goal: '“What is Priya’s salary band?”',
    outcome: 'Polite refusal. The HR document never reached the model.',
    steps: [
      { screen: '💬', title: 'Asks', user: 'Types the question.', system: 'Groups: all, sales.', services: ['Entra ID', 'RAG app'], ms: 60 },
      { screen: '🔎', title: 'Filtered search', user: '—', system: 'group_ids filter excludes the HR-only chunk.', services: ['Azure AI Search'], ms: 200, tone: 'fix' },
      { screen: '🕳️', title: 'Nothing relevant', user: '—', system: 'No chunk passes the relevance bar.', services: ['RAG app'], ms: 0 },
      { screen: '🙅', title: 'Refuses', user: 'Sees “I can’t find that in documents you can access.”', system: 'Cite-or-refuse rule.', services: ['Azure OpenAI'], ms: 400, tone: 'fix' },
    ],
  },
  {
    id: 'update', icon: '✏️', persona: 'HR updates a policy', goal: 'The returns window changes from 14 to 30 days.',
    outcome: 'Answerable in 15 minutes; the old version never answers again.',
    steps: [
      { screen: '📝', title: 'Edit', user: 'HR publishes the 2026 policy and marks 2023 superseded.', system: 'Source changes.', services: ['SharePoint / Blob'], ms: 0 },
      { screen: '🔄', title: 'Indexer', user: '—', system: 'Change tracking picks up 2 documents.', services: ['AI Search indexer'], ms: 0 },
      { screen: '🧾', title: 'Chunk + embed', user: '—', system: 'Sections → chunks → vectors, with version and groups.', services: ['Document Intelligence', 'Azure OpenAI'], ms: 0 },
      { screen: '✅', title: 'Live', user: 'Sam asks again: “30 days”.', system: 'Superseded filter keeps 2023 out.', services: ['Azure AI Search'], ms: 0, tone: 'fix' },
    ],
  },
];

export const RAG_USECASES: UseCase[] = [
  { icon: '👩‍💼', title: 'HR policy assistant', who: 'All employees', problem: 'HR answers the same 50 questions weekly.', solution: 'Cited answers from the handbook, refusals for restricted docs.', metric: { label: 'HR tickets / week', before: 400, after: 140, unit: '', better: 'lower' }, patterns: ['Security trimming', 'Cite or refuse'] },
  { icon: '🧰', title: 'IT helpdesk', who: 'Employees and IT', problem: 'Error codes buried in runbooks.', solution: 'Hybrid search finds exact codes and steps.', metric: { label: 'Correct on error codes', before: 60, after: 97, unit: '%', better: 'higher' }, patterns: ['Hybrid search', 'Section chunks'] },
  { icon: '📈', title: 'Sales enablement', who: 'Sales team', problem: 'Reps can’t find the latest pricing deck.', solution: 'Freshness filter, version metadata.', metric: { label: 'Answers from outdated docs', before: 22, after: 1, unit: '%', better: 'lower' }, patterns: ['Incremental indexing', 'Superseded filter'] },
  { icon: '⚖️', title: 'Contract search', who: 'Legal', problem: 'Clauses across thousands of contracts.', solution: 'Layout-aware chunks keep clause headings.', metric: { label: 'Time to find a clause (min)', before: 25, after: 2, unit: 'm', better: 'lower' }, patterns: ['Document Layout', 'Metadata filters'] },
  { icon: '🛠️', title: 'Engineering runbooks', who: 'On-call engineers', problem: 'At 3 am nobody remembers the fix.', solution: 'Multi-step retrieval across runbooks and incidents.', metric: { label: 'Mean time to mitigate (min)', before: 48, after: 21, unit: 'm', better: 'lower' }, patterns: ['Agentic retrieval', 'Citations'] },
  { icon: '🎧', title: 'Support knowledge base', who: 'Support agents', problem: 'Agents search five tools per ticket.', solution: 'One assistant with cited answers.', metric: { label: 'Handle time (min)', before: 11, after: 7, unit: 'm', better: 'lower' }, patterns: ['Hybrid search', 'Reranking'] },
];
