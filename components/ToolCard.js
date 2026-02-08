export default function ToolCard({tool}){
  return (
    <div className="p-4 bg-white rounded shadow-sm">
      <a href={tool.url} target="_blank" rel="noreferrer" className="text-blue-600 font-medium">{tool.title}</a>
      <div className="text-sm text-gray-600">{tool.description}</div>
    </div>
  )
}
