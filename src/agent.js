import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

const calendarTool = {
  name: "modifyCalendarSchedule",
  description: "Blocks out study time, milestones, or moves flexible calendar events when an urgent deadline approaches.",
  parameters: {
    type: "OBJECT",
    properties: {
      eventTitle: { type: "STRING", description: "The descriptive title of the focus block." },
      startTime: { type: "STRING", description: "ISO 8601 string representation of the recommended starting boundary." },
      endTime: { type: "STRING", description: "ISO 8601 string representation of the recommended ending boundary." },
      urgencyReasoning: { type: "STRING", description: "The underlying analytical rationale behind this block allocation." }
    },
    required: ["eventTitle", "startTime", "endTime", "urgencyReasoning"]
  }
};

const communicationsTool = {
  name: "draftCriticalCommunication",
  description: "Drafts a high-impact mitigation email or message if a deadline cannot be met based on calendar availability.",
  parameters: {
    type: "OBJECT",
    properties: {
      recipient: { type: "STRING", description: "The target individual or body (e.g., 'Professor Smith')." },
      context: { type: "STRING", description: "Specific context regarding what milestone is impacted and why." },
      proposedResolution: { type: "STRING", description: "An alternative delivery timeline or proposed action plan." }
    },
    required: ["recipient", "context", "proposedResolution"]
  }
};

export async function executeAgentReasoning(userInput) {
  if (!apiKey) {
    throw new Error("Missing Initialization Parameter: Ensure VITE_GEMINI_API_KEY is configured in .env.local.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: userInput,
      config: {
        systemInstruction: `You are DueDiligence AI, an advanced autonomous productivity companion. Analyze deadline constraints critically. Proactively execute action paths by calling your available structural tools:
        1. If a deadline requires time management assistance, call 'modifyCalendarSchedule'.
        2. If a deadline conflict makes timely delivery impossible, call 'draftCriticalCommunication' to mitigate fallout.`,
        tools: [{ functionDeclarations: [calendarTool, communicationsTool] }],
        toolConfig: { functionCallingConfig: { mode: "AUTO" } }
      }
    });

    const functionCalls = response.functionCalls || [];
    return {
      hasAction: functionCalls.length > 0,
      actions: functionCalls.map(call => ({ name: call.name, arguments: call.args })),
      text: response.text || ""
    };
  } catch (error) {
    console.error("Agent Module Error:", error);
    throw error;
  }
}