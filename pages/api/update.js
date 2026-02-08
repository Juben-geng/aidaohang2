import { Octokit } from '@octokit/rest'

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end()
  const secret = req.headers['x-editor-secret']
  if(!secret || secret !== process.env.EDITOR_SECRET) return res.status(401).json({message:'unauthorized'})

  const OWNER = process.env.REPO_OWNER
  const REPO = process.env.REPO_NAME
  const PATH = process.env.FILE_PATH || 'data/tools.json'
  const BRANCH = process.env.BRANCH || 'main'
  const token = process.env.GITHUB_TOKEN

  if(!token) return res.status(500).json({message:'GITHUB_TOKEN 未配置'})

  try{
    const oct = new Octokit({ auth: token })
    const getRes = await oct.repos.getContent({ owner: OWNER, repo: REPO, path: PATH, ref: BRANCH })
    const sha = getRes.data.sha
    const body = req.body && req.body.content ? req.body.content : null
    if(!body) return res.status(400).json({message:'missing content'})
    const contentBase64 = Buffer.from(body, 'utf8').toString('base64')
    await oct.repos.createOrUpdateFileContents({ owner: OWNER, repo: REPO, path: PATH, message: 'Update tools.json via web editor', content: contentBase64, sha, branch: BRANCH })
    res.status(200).json({ok:true})
  }catch(err){
    res.status(500).json({message: err.message || String(err)})
  }
}
