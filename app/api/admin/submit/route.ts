import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import type { PortfolioProject } from '@/types/portfolio'

export const runtime = 'nodejs'

// ── GitHub helpers ────────────────────────────────────────────────────────────

const GH_BASE = 'https://api.github.com'

function ghHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github.v3+json',
    'Content-Type': 'application/json',
  }
}

async function getFileMeta(
  token: string,
  owner: string,
  repo: string,
  path: string,
  branch: string
): Promise<{ sha: string; content: string } | null> {
  const res = await fetch(
    `${GH_BASE}/repos/${owner}/${repo}/contents/${path}?ref=${branch}`,
    { headers: ghHeaders(token) }
  )
  if (res.status === 404) return null
  const data = await res.json()
  return { sha: data.sha, content: data.content }
}

async function putFile(
  token: string,
  owner: string,
  repo: string,
  path: string,
  branch: string,
  base64Content: string,
  message: string,
  sha?: string
) {
  const body: Record<string, string> = { message, content: base64Content, branch }
  if (sha) body.sha = sha

  const res = await fetch(`${GH_BASE}/repos/${owner}/${repo}/contents/${path}`, {
    method: 'PUT',
    headers: ghHeaders(token),
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`GitHub API error on ${path}: ${err}`)
  }
}

// ── Slug helper ───────────────────────────────────────────────────────────────

function toSlug(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)
}

// ── Route ─────────────────────────────────────────────────────────────────────

export async function POST(req: Request) {
  // Auth check
  const cookieStore = cookies()
  const token = cookieStore.get('ela_admin')?.value
  if (!token || token !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Env vars
  const ghToken = process.env.GITHUB_TOKEN
  const ghOwner = process.env.GITHUB_OWNER ?? 'selimimre'
  const ghRepo = process.env.GITHUB_REPO ?? 'elina-imre-portfolio'
  const ghBranch = process.env.GITHUB_BRANCH ?? 'main'

  if (!ghToken) {
    return NextResponse.json({ error: 'GITHUB_TOKEN not configured' }, { status: 500 })
  }

  // Parse form data
  const fd = await req.formData()
  const title = fd.get('title') as string
  const category = fd.get('category') as string
  const brief = fd.get('brief') as string
  const accent = (fd.get('accent') as string) || 'coral'
  const confidential = fd.get('confidential') === 'true'
  const deliverables = fd.getAll('deliverables').map(String).filter(Boolean)
  const imageFiles = fd.getAll('images') as File[]

  if (!title || !brief) {
    return NextResponse.json({ error: 'Title and brief are required.' }, { status: 400 })
  }

  const id = `${toSlug(title)}-${Date.now()}`
  const imagePaths: string[] = []

  // Upload images to public/portfolio/<id>/
  for (let i = 0; i < imageFiles.length; i++) {
    const file = imageFiles[i]
    if (!file || file.size === 0) continue

    const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg'
    const filePath = `public/portfolio/${id}/image-${i}.${ext}`
    const arrayBuf = await file.arrayBuffer()
    const base64 = Buffer.from(arrayBuf).toString('base64')

    await putFile(ghToken, ghOwner, ghRepo, filePath, ghBranch, base64, `Add image for project: ${title}`)
    imagePaths.push(`/portfolio/${id}/image-${i}.${ext}`)
  }

  // Read current portfolio.json
  const portfolioPath = 'data/portfolio.json'
  const meta = await getFileMeta(ghToken, ghOwner, ghRepo, portfolioPath, ghBranch)

  let currentProjects: PortfolioProject[] = []
  if (meta) {
    const decoded = Buffer.from(meta.content, 'base64').toString('utf-8')
    currentProjects = JSON.parse(decoded).projects ?? []
  }

  const newProject: PortfolioProject = {
    id,
    createdAt: new Date().toISOString(),
    category,
    title,
    brief,
    deliverables,
    accent: accent as PortfolioProject['accent'],
    confidential,
    images: imagePaths,
  }

  const updatedJson = JSON.stringify({ projects: [newProject, ...currentProjects] }, null, 2) + '\n'
  const updatedBase64 = Buffer.from(updatedJson).toString('base64')

  await putFile(
    ghToken, ghOwner, ghRepo, portfolioPath, ghBranch,
    updatedBase64,
    `Add portfolio project: ${title}`,
    meta?.sha
  )

  return NextResponse.json({ ok: true, id })
}
