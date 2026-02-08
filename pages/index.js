import {useEffect, useState} from 'react'
import ToolCard from '../components/ToolCard'

export default function Home(){
  const [tools, setTools] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    fetch('/api/tools')
      .then(r=>r.json())
      .then(d=>{ setTools(d); setLoading(false)})
      .catch(()=>{
        // fallback to bundled data
        import('../data/tools.json').then(m=>{ setTools(m.default || m); setLoading(false) })
      })
  },[])

  return (
    <div className="max-w-3xl mx-auto p-4">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">个人主页 · AI 工具导航</h1>
        <p className="text-sm text-gray-600">移动优先 • 可在线编辑并写回仓库</p>
      </header>

      <nav className="mb-4">
        <a className="text-sm text-blue-600" href="/edit">编辑工具列表</a>
      </nav>

      {loading ? <div>加载中…</div> : (
        <div className="grid grid-cols-1 gap-3">
          {tools.map((t, i)=> <ToolCard key={i} tool={t} />)}
        </div>
      )}
    </div>
  )
}
