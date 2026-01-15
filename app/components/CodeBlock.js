"use client"

import { Copy, Check } from "lucide-react"
import { useState } from "react"

export default function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    if (typeof navigator === "undefined") return
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="border border-zinc-800 rounded-lg overflow-hidden">
      <div className="flex justify-between items-center px-4 py-2 bg-zinc-900">
        <span className="text-xs text-zinc-500">bash</span>
        <button onClick={copy}>
          {copied ? (
            <Check className="w-4 h-4 text-green-400" />
          ) : (
            <Copy className="w-4 h-4 text-zinc-400" />
          )}
        </button>
      </div>

      <pre className="p-4 text-sm text-zinc-300 bg-zinc-950 overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  )
}
