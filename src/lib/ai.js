const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages'
const ANTHROPIC_MODEL   = 'claude-sonnet-4-20250514'
const MAX_TOK = 600

// ── Core fetch wrappers ───────────────────────────────────────────
async function claudeChat({ system, userMsg, maxTokens = MAX_TOK }) {
  const key = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!key) throw new Error('VITE_ANTHROPIC_API_KEY not set in .env')

  const body = {
    model: ANTHROPIC_MODEL,
    max_tokens: maxTokens,
    messages: [{ role: 'user', content: userMsg }],
  }
  if (system) body.system = system

  const res = await fetch(ANTHROPIC_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // Anthropic auth + required version header
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `HTTP ${res.status}`)
  }

  const data = await res.json()
  return data.content.map(c => c.text || '').join('')
}

async function geminiChat({ system, userMsg, maxTokens = 8192 }) {
  const key = import.meta.env.VITE_GEMINI_API_KEY;
  if (!key) throw new Error('VITE_GEMINI_API_KEY not set in .env');

  // Updated to the current production-ready model
  const model = 'gemini-3.5-flash'; 
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`;

  const contents = [];
  // Correct structure for system instructions in the latest API
  if (system) {
    contents.push({ role: 'user', parts: [{ text: system }] });
    contents.push({ role: 'model', parts: [{ text: 'Understood.' }] });
  }
  contents.push({ role: 'user', parts: [{ text: userMsg }] });

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: contents,
      generationConfig: {
        maxOutputTokens: maxTokens,
        temperature: 0.4,
      },
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg = err?.error?.message || err?.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
  
  if (!text) throw new Error('Gemini returned empty content');
  return text;
}
async function smartChat({ system, userMsg, maxTokens = MAX_TOK }) {
  // Prefer Gemini if key exists.
  const hasGemini = !!import.meta.env.VITE_GEMINI_API_KEY
  if (hasGemini) return geminiChat({ system, userMsg, maxTokens })

  // If Gemini isn't configured, fall back to Anthropic.
  // (If you want Gemini-only behavior, set VITE_GEMINI_API_KEY.)
  return claudeChat({ system, userMsg, maxTokens })
}



// ── CA Advisor ───────────────────────────────────────────────────
export async function askAdvisor({ question, daysLeft, chapsDone }) {
  const system = `You are an expert CA Final tutor. The student has ${daysLeft} days until their CA Final exam in November 2027. They have completed ${chapsDone} chapters. Subjects: FR & FSA, AFM, Audit & Ethics, Corporate Law, Direct Tax, Indirect Tax. They also study Punjab History as a hobby. Give concise, practical, exam-focused advice. Be warm and motivating.`
  return smartChat({ system, userMsg: question })
}


// ── Daily greeting ───────────────────────────────────────────────
export async function getDailyGreeting({ daysLeft, chapsDone, streak }) {
  const hour = new Date().getHours()
  const tod  = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening'
  const msg  = `Student: ${daysLeft} days to CA Final Nov 2027. ${chapsDone} chapters done. Current streak: ${streak} days. Time of day: ${tod}. Write 2–3 sentences of warm, specific motivation + one study tip for today. No greeting word, start directly.`
  return smartChat({ userMsg: msg, maxTokens: 200 })
}


// ── MCQ Test Generator ───────────────────────────────────────────
export async function generateMCQs({ subject, chapter, count = 5 }) {
  const userMsg = `Generate exactly ${count} MCQ questions for CA Final ICAI exam on "${chapter}" from ${subject}.
Return ONLY valid JSON array, no markdown, no extra text.
Format: [{"q":"question text","opts":["A. ...","B. ...","C. ...","D. ..."],"ans":0,"exp":"brief explanation"}]
"ans" is 0-indexed. Make questions at ICAI CA Final difficulty.`

  const raw = await smartChat({ userMsg, maxTokens: 1200 })

  const clean = raw.replace(/```json|```/g, '').trim()
  return JSON.parse(clean)
}

// ── Schedule Builder ─────────────────────────────────────────────
export async function buildSchedule({ prompt, daysLeft }) {
  const system = `You are a CA Final study planner. Student has ${daysLeft} days to November 2027 CA Final. Create practical time-blocked schedules. Include short breaks. Keep UPSC/Punjab History to max 45 mins as hobby. Prioritise weak subjects. Use clear time blocks like "6:00–8:00 AM".`
  return smartChat({ system, userMsg: prompt })
}


// ── UPSC / Punjab History tutor ──────────────────────────────────
export async function askUPSC({ question }) {
  const system = 'You are a UPSC history tutor specialising in Punjab history. Give clear, factual, exam-relevant answers. Use bullet points where helpful. Keep responses concise and informative.'
  return smartChat({ system, userMsg: question, maxTokens: 500 })
}

