import {useState} from 'react'

export default function Edit(){
  const [text, setText] = useState('')
  const [msg, setMsg] = useState('')

  async function load(){
    const res = await fetch('/api/tools')
    const data = await res.json()
    setText(JSON.stringify(data, null, 2))
  }

  async function save(){
    setMsg('保存中...')
    const secret = prompt('输入编辑密钥（在 Vercel 环境变量 EDITOR_SECRET 中设置）')
    if(!secret){ setMsg('取消'); return }
    const res = await fetch('/api/update', {method:'POST', headers:{'content-type':'application/json','x-editor-secret': secret}, body: JSON.stringify({content: text})})
    const j = await res.json()
    if(res.ok) setMsg('保存成功，已提交到仓库，等待部署')
    else setMsg('保存失败: ' + (j.message || res.status))
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-xl mb-2">编辑工具列表</h2>
      <div className="flex gap-2 mb-3">
        <button onClick={load} className="px-3 py-1 bg-gray-200 rounded">加载当前</button>
        <button onClick={save} className="px-3 py-1 bg-blue-600 text-white rounded">保存并写回仓库</button>
      </div>
      <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full h-80 p-2 border rounded font-mono text-sm" />
      <div className="mt-2 text-sm text-gray-600">{msg}</div>
    </div>
  )
}
