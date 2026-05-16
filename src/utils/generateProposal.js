import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
})

function buildSystemPrompt() {
  return `You are an expert business proposal writer. Your proposals are highly professional, specific, and persuasive. Never use placeholder text — always write actual, detailed content tailored to the inputs provided.

Structure every proposal using exactly these markdown sections in this order, with no extra sections:

## Executive Summary
## Understanding of Requirements
## Proposed Solution
## Scope of Work
## Timeline & Milestones
## Investment
## Why Choose Us
## Terms & Next Steps

Rules:
- Scope of Work must use bullet points for all deliverables
- Timeline & Milestones must be broken into numbered phases
- Investment must include a markdown table with columns: Item | Description | Cost
- Write in the specified tone throughout — do not switch tones mid-proposal
- Do not include a top-level H1 title — the app renders that separately
- Keep each section substantial (at least 3–5 sentences or equivalent structure)`
}

function buildUserPrompt(data) {
  const {
    businessName,
    industry,
    yourName,
    designation,
    clientBusiness,
    clientContact,
    projectTitle,
    projectScope,
    budget,
    timeline,
    tone,
  } = data

  return `Write a business proposal with the following details:

**Proposing Company:** ${businessName} (${industry})
**Prepared By:** ${yourName}, ${designation}
**Client Company:** ${clientBusiness}
**Client Contact:** ${clientContact}
**Project Title:** ${projectTitle}
**Project Scope:** ${projectScope}
**Budget Range:** ${budget}
**Timeline:** ${timeline}
**Tone:** ${tone}

Write the full proposal now. Be specific and detailed — no generic filler text.`
}

export async function generateProposal(formData) {
  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: buildUserPrompt(formData),
      },
    ],
    system: buildSystemPrompt(),
  })

  const block = message.content?.[0]
  if (!block || block.type !== 'text') {
    throw new Error('Unexpected response from Claude — no text content returned.')
  }
  return block.text
}
