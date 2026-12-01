import type { Metric } from '../types'

export const metrics: Record<string, Metric> = {
  scan: { value: '115×', label: 'faster player scans', note: '61.6 min → 32 s · Mitus AI', tone: 'signal', compare: { before: 61.6, after: 0.53 } },
  tests: { value: '1,325', label: 'of 1,325 tests green at deploy', note: 'eSteps care platform', tone: 'signal' },
  leadTime: { value: '−52%', label: 'lead processing time', note: '8 → 3.8 min · production trial', tone: 'signal', compare: { before: 8, after: 3.8 } },
  workflows: { value: '140', label: 'n8n workflows in 17 systems', note: '118 live · Oct 2026', tone: 'plain' },
  hoursSaved: { value: '14 h', label: 'ops time saved per week', note: 'AI ops control plane', tone: 'signal' },
  aiCost: { value: '$0.24', label: 'for 1,042 AI calls', note: 'tracked in a cost ledger', tone: 'plain' },
  guarded: { value: '72', label: 'bad sends stopped before they left', note: 'copy linter and consent guards', tone: 'signal' },
  commits: { value: '1,750', label: 'commits since May 2026', note: 'plus 374 merged pull requests', tone: 'plain' },
  releases: { value: '81', label: 'production release notes', note: 'no release without my sign-off', tone: 'plain' },
  pullRequests: { value: '451', label: 'merged pull requests', note: 'of 467 across eSteps repos', tone: 'plain' },
  response: { value: '47 min', label: 'critical incident response', note: 'was 4–8 h', tone: 'signal', compare: { before: 360, after: 47 } },
  dataLoss: { value: '0', label: 'data lost in recovery', note: '5-month silent outage', tone: 'signal' }
}
