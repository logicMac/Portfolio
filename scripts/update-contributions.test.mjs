import test from 'node:test'
import assert from 'node:assert/strict'
import { buildSnapshot, readUsername } from './update-contributions.mjs'

test('reads the configured username without treating placeholder brackets as a username', () => {
  assert.equal(readUsername("githubUsername: 'logicMac',"), 'logicMac')
  assert.throws(() => readUsername("githubUsername: '[GITHUB_USERNAME]',"), /Set githubUsername/)
})

test('reports commit totals including private commits without repository details', () => {
  const snapshot = buildSnapshot({
    totalCommitContributions: 1400,
    restrictedContributionsCount: 55,
    contributionCalendar: {
      weeks: [{ contributionDays: [{ date: '2026-10-19', contributionCount: 12, contributionLevel: 'FOURTH_QUARTILE' }] }],
    },
  }, 'logicMac', '2026-10-19T00:00:00.000Z')
  assert.equal(snapshot.total, 1455)
  assert.equal(snapshot.metric, 'commits')
  assert.deepEqual(snapshot.weeks[0][0], { date: '2026-10-19', count: 12, level: 'FOURTH_QUARTILE' })
  assert.equal(JSON.stringify(snapshot).includes('repository'), false)
})

test('rejects malformed contribution data rather than publishing a misleading graph', () => {
  assert.throws(() => buildSnapshot({ totalCommitContributions: 10, restrictedContributionsCount: 0, contributionCalendar: { weeks: [{ contributionDays: [{ date: 'bad', contributionCount: -1, contributionLevel: 'NONE' }] }] } }, 'logicMac', ''), /invalid contribution day/)
  assert.throws(() => buildSnapshot({ contributionCalendar: { weeks: [{ contributionDays: [{ date: '2026-10-19', contributionCount: 1, contributionLevel: 'FIRST_QUARTILE' }] }] } }, 'logicMac', ''), /invalid commit total/)
})
