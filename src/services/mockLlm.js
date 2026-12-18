import { business, services } from '../data/business.js'

const rules = [
  {
    test: /\b(hi|hello|hey|good (morning|afternoon|evening))\b/,
    reply: () => `Hello! Welcome to ${business.name}. How can I help you today?`,
  },
  {
    test: /\b(help|assist|support)\b/,
    reply: () =>
      'I can help with lockouts, rekeying, new locks, car keys and security systems. What do you need?',
  },
  {
    test: /\b(locked out|lockout|lost (my )?key|stuck outside)\b/,
    reply: () => `Sorry to hear that. We offer emergency lockout help around the clock. Please call ${business.phone} so we can send someone.`,
  },
  {
    test: /\b(service|offer|do you do|residential|commercial|automotive|car|home|business)\b/,
    reply: () =>
      `We cover ${services.map((s) => s.title.toLowerCase()).join(', ')} work. Which one are you interested in?`,
  },
  {
    test: /\b(hour|open|24|when)\b/,
    reply: () => `${business.hours}.`,
  },
  {
    test: /\b(phone|call|contact|email|reach|number)\b/,
    reply: () => `You can reach us at ${business.phone} or ${business.email}.`,
  },
  {
    test: /\b(thanks|thank you|bye|goodbye)\b/,
    reply: () => 'You are welcome! Stay safe, and call us any time you need a locksmith.',
  },
]

const fallback = () =>
  `I am a demo assistant and can only answer basic questions. For anything else, please call ${business.phone}.`

/** Pretends to be an LLM: matches simple intents and answers after a short delay. */
export async function mockLlm(messages) {
  const last = [...messages].reverse().find((m) => m.role === 'user')?.content.toLowerCase() ?? ''
  await new Promise((resolve) => setTimeout(resolve, 600))
  return (rules.find((rule) => rule.test.test(last))?.reply ?? fallback)()
}
