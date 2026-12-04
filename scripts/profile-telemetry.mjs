// Generates assets/telemetry.svg from live GitHub + LeetCode data.
// Runs daily in GitHub Actions; falls back to the last-known values if a source is down.
import { readFile, writeFile } from 'node:fs/promises'

const LOGIN = process.env.GH_LOGIN ?? 'Skeletor-Pirate'
const LEETCODE = process.env.LEETCODE_USER ?? 'SkeletorPirate'
const TOKEN = process.env.GITHUB_TOKEN
const OUT = new URL('../assets/telemetry.svg', import.meta.url)

const FALLBACK = {
  totalContributions: 362,
  currentStreak: 8,
  longestStreak: 13,
  publicRepos: 34,
  stars: 1,
  weeks: [12, 21, 9, 33, 18, 40, 27, 15, 31, 22, 45, 26],
  leetcode: { total: 201, easy: 106, medium: 85, hard: 10 },
}

async function fetchGithub() {
  if (!TOKEN) throw new Error('GITHUB_TOKEN is not set')

  const query = `query($login: String!) {
    user(login: $login) {
      repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER, isFork: false) {
        totalCount
        nodes { stargazerCount }
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount } }
        }
      }
    }
  }`

  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `bearer ${TOKEN}`,
      'Content-Type': 'application/json',
      'User-Agent': 'skeletor-profile-telemetry',
    },
    body: JSON.stringify({ query, variables: { login: LOGIN } }),
  })

  if (!response.ok) throw new Error(`GitHub API ${response.status}`)
  const payload = await response.json()
  if (payload.errors?.length) throw new Error(payload.errors[0].message)

  const user = payload.data.user
  const days = user.contributionsCollection.contributionCalendar.weeks.flatMap((week) => week.contributionDays)
  const byDate = new Map(days.map((day) => [day.date, day.contributionCount]))
  const sorted = [...byDate.keys()].sort()

  let longest = 0
  let run = 0
  for (const date of sorted) {
    run = byDate.get(date) > 0 ? run + 1 : 0
    longest = Math.max(longest, run)
  }

  let current = 0
  const today = new Date()
  const cursor = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()))
  // If today has no contributions yet, start from yesterday.
  if (!byDate.get(cursor.toISOString().slice(0, 10))) cursor.setUTCDate(cursor.getUTCDate() - 1)
  while (byDate.get(cursor.toISOString().slice(0, 10)) > 0) {
    current += 1
    cursor.setUTCDate(cursor.getUTCDate() - 1)
  }

  const weekly = user.contributionsCollection.contributionCalendar.weeks
    .slice(-12)
    .map((week) => week.contributionDays.reduce((total, day) => total + day.contributionCount, 0))

  return {
    totalContributions: user.contributionsCollection.contributionCalendar.totalContributions,
    currentStreak: current,
    longestStreak: longest,
    publicRepos: user.repositories.totalCount,
    stars: user.repositories.nodes.reduce((total, repo) => total + repo.stargazerCount, 0),
    weeks: weekly,
  }
}

async function fetchLeetcode() {
  const query = `query userStats($username: String!) {
    matchedUser(username: $username) {
      submitStatsGlobal { acSubmissionNum { difficulty count } }
    }
  }`

  const response = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: `https://leetcode.com/u/${LEETCODE}/`,
      'User-Agent': 'Mozilla/5.0 (compatible; profile-telemetry/1.0)',
    },
    body: JSON.stringify({ query, variables: { username: LEETCODE } }),
  })

  if (!response.ok) throw new Error(`LeetCode API ${response.status}`)
  const payload = await response.json()
  const stats = payload.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum
  if (!stats) throw new Error('LeetCode payload missing stats')

  const find = (difficulty) => stats.find((row) => row.difficulty === difficulty)?.count ?? 0
  return {
    total: find('All'),
    easy: find('Easy'),
    medium: find('Medium'),
    hard: find('Hard'),
  }
}

async function readPrevious() {
  try {
    const svg = await readFile(OUT, 'utf8')
    return svg
  } catch {
    return null
  }
}

const round = (value) => Math.round(value * 10) / 10
const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function buildSvg(data, updated) {
  const circumference = 2 * Math.PI * 56
  const segments = [
    { label: 'EASY', count: data.leetcode.easy, color: '#6EF2C4' },
    { label: 'MEDIUM', count: data.leetcode.medium, color: '#F3C98B' },
    { label: 'HARD', count: data.leetcode.hard, color: '#FF8C8C' },
  ]

  let offset = 0
  const donut = segments
    .map((segment) => {
      const fraction = data.leetcode.total ? segment.count / data.leetcode.total : 0
      const dash = round(fraction * circumference)
      const gap = round(circumference - dash)
      const element = `      <circle r="56" fill="none" stroke="${segment.color}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${dash} ${gap}" stroke-dashoffset="${round(-offset)}">
        <animate attributeName="stroke-dasharray" from="0 ${round(circumference)}" to="${dash} ${gap}" dur="1s" fill="freeze"/>
      </circle>`
      offset += dash
      return element
    })
    .join('\n')

  const legend = segments
    .map((segment, index) => {
      const y = 152 + index * 38
      const width = data.leetcode.total ? round((segment.count / data.leetcode.total) * 286) : 0
      return `    <g transform="translate(850 ${y})">
      <circle cx="0" cy="-3" r="3.5" fill="${segment.color}"/>
      <text x="12" y="0" font-size="9" letter-spacing="1.1" fill="#94A3B0">${segment.label}</text>
      <text x="286" y="0" text-anchor="end" font-size="11.5" font-weight="700" fill="#E9EEF4">${segment.count}</text>
      <rect x="0" y="10" width="286" height="3" rx="1.5" fill="#ffffff" fill-opacity="0.06"/>
      <rect x="0" y="10" width="0" height="3" rx="1.5" fill="${segment.color}">
        <animate attributeName="width" from="0" to="${width}" dur="0.9s" begin="${0.2 + index * 0.15}s" fill="freeze"/>
      </rect>
    </g>`
    })
    .join('\n')

  const chartMax = Math.max(...data.weeks, 1)
  const bars = data.weeks
    .map((value, index) => {
      const height = Math.max(2, round((value / chartMax) * 42))
      const x = 32 + index * 50
      const y = 296 - height
      return `    <g>
      <rect x="${x}" y="${296 - height}" width="34" height="${height}" rx="2" fill="#6EF2C4" fill-opacity="${round(0.18 + (value / chartMax) * 0.55)}">
        <animate attributeName="height" from="1" to="${height}" dur="0.8s" begin="${index * 0.05}s" fill="freeze"/>
        <animate attributeName="y" from="295" to="${y}" dur="0.8s" begin="${index * 0.05}s" fill="freeze"/>
      </rect>
    </g>`
    })
    .join('\n')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="320" viewBox="0 0 1200 320" role="img" aria-label="Telemetry: ${data.totalContributions} contributions, ${data.currentStreak} day streak, ${data.leetcode.total} LeetCode problems solved.">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0A0E13"/>
      <stop offset="1" stop-color="#070b10"/>
    </linearGradient>
    <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#6EF2C4" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#6EF2C4" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#6EF2C4" stop-opacity="0"/>
    </linearGradient>
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M24 0H0V24" fill="none" stroke="#ffffff" stroke-opacity="0.03" stroke-width="1"/>
    </pattern>
  </defs>

  <rect x="1" y="1" width="1198" height="318" rx="14" fill="url(#bg)" stroke="#16242e"/>
  <rect x="1" y="1" width="1198" height="318" rx="14" fill="url(#grid)"/>
  <rect x="1" y="1" width="1198" height="1.2" fill="url(#edge)"/>

  <circle cx="32" cy="32" r="4" fill="#6EF2C4">
    <animate attributeName="opacity" values="1;0.2;1" dur="2.4s" repeatCount="indefinite"/>
  </circle>
  <text x="46" y="36" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="9.5" letter-spacing="2.2" fill="#6EF2C4">TELEMETRY / LIVE</text>
  <text x="1168" y="36" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="9" letter-spacing="1.6" fill="#5c6b78">UPDATED ${esc(updated)}</text>

  <text x="32" y="84" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="9" letter-spacing="2" fill="#94A3B0">GITHUB · LAST 12 MONTHS</text>
  <text x="30" y="140" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif" font-size="46" font-weight="700" letter-spacing="-2" fill="#E9EEF4">${data.totalContributions}</text>
  <text x="34" y="160" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="8" letter-spacing="2" fill="#5c6b78">CONTRIBUTIONS</text>

  <g font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace">
    <text x="200" y="112" font-size="9" letter-spacing="1.6" fill="#5c6b78">CURRENT STREAK</text>
    <text x="200" y="138" font-size="22" font-weight="700" fill="#E9EEF4" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif">${data.currentStreak}<tspan font-size="10" font-weight="400" fill="#94A3B0" dx="4">days</tspan></text>

    <text x="360" y="112" font-size="9" letter-spacing="1.6" fill="#5c6b78">LONGEST STREAK</text>
    <text x="360" y="138" font-size="22" font-weight="700" fill="#E9EEF4" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif">${data.longestStreak}<tspan font-size="10" font-weight="400" fill="#94A3B0" dx="4">days</tspan></text>

    <text x="520" y="112" font-size="9" letter-spacing="1.6" fill="#5c6b78">PUBLIC REPOS</text>
    <text x="520" y="138" font-size="22" font-weight="700" fill="#E9EEF4" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif">${data.publicRepos}</text>

    <text x="620" y="112" font-size="9" letter-spacing="1.6" fill="#5c6b78">STARS</text>
    <text x="620" y="138" font-size="22" font-weight="700" fill="#E9EEF4" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif">${data.stars}</text>
  </g>

  <text x="32" y="248" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="8.5" letter-spacing="1.8" fill="#5c6b78">WEEKLY ACTIVITY</text>
${bars}
  <line x1="32" y1="296" x2="620" y2="296" stroke="#ffffff" stroke-opacity="0.07"/>

  <line x1="668" y1="54" x2="668" y2="284" stroke="#ffffff" stroke-opacity="0.08"/>

  <text x="704" y="84" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="9" letter-spacing="2" fill="#94A3B0">LEETCODE / DSA</text>

  <g transform="translate(770 172)">
    <circle r="56" fill="none" stroke="#ffffff" stroke-opacity="0.07" stroke-width="10"/>
    <g transform="rotate(-90)">
${donut}
    </g>
    <text x="0" y="-2" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif" font-size="32" font-weight="700" fill="#E9EEF4">${data.leetcode.total}</text>
    <text x="0" y="16" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="7.5" letter-spacing="2" fill="#94A3B0">SOLVED</text>
  </g>

${legend}

  <text x="704" y="286" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="8.5" letter-spacing="1.2" fill="#5c6b78">leetcode.com/u/${esc(LEETCODE)}</text>
  <text x="1168" y="286" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="8.5" letter-spacing="1.2" fill="#5c6b78">AUTO-REFRESHED DAILY</text>
</svg>
`
}

const github = await fetchGithub().catch((error) => {
  console.warn(`GitHub telemetry fallback: ${error.message}`)
  return null
})

const leetcode = await fetchLeetcode().catch((error) => {
  console.warn(`LeetCode telemetry fallback: ${error.message}`)
  return null
})

const previous = await readPrevious()
const data = {
  ...FALLBACK,
  ...(github ?? {}),
  leetcode: leetcode ?? FALLBACK.leetcode,
}

const updated = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
  timeZone: 'UTC',
}).format(new Date())

const svg = buildSvg(data, updated)

if (svg === previous) {
  console.log('Telemetry unchanged.')
} else {
  await writeFile(OUT, svg)
  console.log(`Telemetry written: ${data.totalContributions} contributions, ${data.currentStreak}d streak, ${data.leetcode.total} solved.`)
}
