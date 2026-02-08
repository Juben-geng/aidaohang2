import { Octokit } from '@octokit/rest'

export default async function handler(req, res){
  const OWNER = process.env.REPO_OWNER
  const REPO = process.env.REPO_NAME
  const PATH = process.env.FILE_PATH || 'data/tools.json'
  const BRANCH = process.env.BRANCH || 'main'
  const token = process.env.GITHUB_TOKEN

  try{
    const oct = new Octokit({ auth: token })
    const r = await oct.repos.getContent({ owner: OWNER, repo: REPO, path: PATH, ref: BRANCH })
    const content = Buffer.from(r.data.content, r.data.encoding).toString('utf8')
    const json = JSON.parse(content)
    res.setHeader('cache-control', 's-maxage=60, stale-while-revalidate=120')
    res.status(200).json(json)
  }catch(err){
    // fallback to local file
    try{
      const local = await import('../../../data/tools.json')
      res.status(200).json(local.default || local)
    }catch(e){
      res.status(500).json({message:'无法读取工具列表'})
    }
  }
}
