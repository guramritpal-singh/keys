import { useCallback, useRef, useState } from 'react'
import { sendToLlm } from '../../services/llm.js'
import { business } from '../../data/business.js'

const greeting = {
  id: 0,
  role: 'assistant',
  content: `Hi! I am the ${business.name} assistant. How can I help?`,
}

export default function useChat() {
  const [messages, setMessages] = useState([greeting])
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const nextId = useRef(1)

  const send = useCallback(
    async (text) => {
      const content = text.trim()
      if (!content || pending) return

      const userMessage = { id: nextId.current++, role: 'user', content }
      const history = [...messages, userMessage]
      setMessages(history)
      setPending(true)
      setError('')

      try {
        const reply = await sendToLlm(history.map(({ role, content }) => ({ role, content })))
        setMessages((current) => [...current, { id: nextId.current++, role: 'assistant', content: reply }])
      } catch {
        setError('Sorry, something went wrong. Please try again.')
      } finally {
        setPending(false)
      }
    },
    [messages, pending],
  )

  return { messages, pending, error, send }
}
