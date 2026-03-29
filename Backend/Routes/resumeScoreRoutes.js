require("dotenv").config();
const Groq = require("groq-sdk");

let groq = null;

function getGroqClient() {
  if (groq) return groq;

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return null;

  groq = new Groq({ apiKey });
  return groq;
}

exports.calculateScore = async (req, res) => {
  try {
    const groqClient = getGroqClient();
    if (!groqClient) {
      return res.status(500).json({
        error: "GROQ_API_KEY is not configured on the server.",
      });
    }

    const { resume, jobDescription } = req.body;

    if (!resume || !jobDescription) {
      return res
        .status(400)
        .json({ error: "Both resume and job description are required" });
    }

    const prompt = `You are an expert ATS (Applicant Tracking System).
      Compare the Resume against the Job Description.

      JOB DESCRIPTION:
      ${jobDescription}

      RESUME:
      ${resume}

      Task:
      1. Calculate a match score (0-100) based on skills, experience, and keywords.
      2. List missing keywords.
      3. Provide brief feedback.

      Output JSON ONLY in this exact format (no markdown, no backticks):
      {
        "score": number,
        "missingKeywords": ["keyword1", "keyword2"],
        "feedback": "string"
      }`;

    const completion = await groqClient.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.1,
      response_format: { type: "json_object" },
    });

    const result = completion.choices[0]?.message?.content || "";
    const jsonResponse = JSON.parse(result);

    res.json(jsonResponse);
  } catch (error) {
    console.error("Error generating score:", error);
    res.status(500).json({ error: "Failed to generate score details." });
  }
};
