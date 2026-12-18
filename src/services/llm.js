import { mockLlm } from './mockLlm.js'

// Set VITE_LLM_ENDPOINT to your own backend/proxy that talks to the LLM.
// Never put an LLM API key in this app: everything here is public in the browser.
const endpoint = import.meta.env.VITE_LLM_ENDPOINT

/**
 * Sends the conversation to the LLM and resolves with the assistant's reply text.
 * @param {{ role: 'user' | 'assistant', content: string }[]} messages
 * @returns {Promise<string>}
 */
export async function sendToLlm(messages) {
  if (!endpoint) return mockLlm(messages)

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  })
  if (!response.ok) throw new Error(`LLM request failed (${response.status})`)
  const { reply } = await response.json()
  if (typeof reply !== 'string') throw new Error('LLM response had no reply')
  return reply
}
