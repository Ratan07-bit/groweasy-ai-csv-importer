import Groq from "groq-sdk";
import { CRM_PROMPT } from "../prompts/crm.prompt";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function extractCRMData(records: any[]) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0,

    messages: [
      {
        role: "system",
        content: CRM_PROMPT,
      },
      {
        role: "user",
        content: JSON.stringify(records),
      },
    ],
  });

  return completion.choices[0].message.content;
}