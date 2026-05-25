'use client'

import { useState, useCallback } from 'react'

const INSTALL_CMD = 'npm install @paraspatankar/f1js'

export default function InstallBar() {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback: silently fail
    }
  }, [])

  return (
    <div
      className="install-bar"
      onClick={handleCopy}
      role="button"
      tabIndex={0}
      aria-label="Copy install command"
      onKeyDown={(e) => e.key === 'Enter' && handleCopy()}
    >
      <span className="prompt">$</span>
      <span>{INSTALL_CMD}</span>
      <button
        className="copy-btn"
        aria-label="Copy install command"
        onClick={(e) => {
          e.stopPropagation()
          handleCopy()
        }}
      >
        {copied ? 'copied!' : 'copy'}
      </button>
    </div>
  )
}
