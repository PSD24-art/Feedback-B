exports.getFacultyAiSummary = async (req, res) => {
  try {
    const { facultyName, criteriaAnalysis, subjectAnalysis } = req.body;

    const prompt = `
You are an AI evaluator assessing a faculty member based on feedback data.

Faculty Name: ${facultyName}

Criteria Analysis:
Average Rating: ${criteriaAnalysis.avg} (${criteriaAnalysis.performanceLevel})
Strongest Area: ${criteriaAnalysis.strongest.criteria}
Weakest Area: ${criteriaAnalysis.weakest.criteria}

Subject Analysis:
Average Rating: ${subjectAnalysis.avg} (${subjectAnalysis.performanceLevel})
Best Subject: ${subjectAnalysis.strongest.subjectName}
Weakest Subject: ${subjectAnalysis.weakest.subjectName}

TASK:
Return ONLY valid JSON in the following structure.

{
  "points": [
    {
      "title": "string",
      "type": "strength | improvement | overall",
      "description": "qualitative explanation without numbers"
    }
  ]
}

Rules:
- Write 4–6 points
- Each point must be independent (can be shown as a separate card)
- Avoid numbers completely
- Use professional, constructive language
- End with ONE overall remark with type = "overall"
- Do not include any extra text outside JSON
`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openrouter/free",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }, // Routes to models supporting JSON mode
        temperature: 0.7,
        max_tokens: 2048, // High enough so reasoning models don't truncate output
      }),
    });

    const data = await response.json();

    // 1. Check API errors BEFORE accessing data.choices
    if (!response.ok || data.error) {
      console.error("AI API Error:", data.error || data);
      return res.status(response.status || 500).json({
        error: data.error?.message || "OpenRouter API request failed",
      });
    }

    const rawContent = data.choices?.[0]?.message?.content;
    console.log("Model used:", data.model);
    console.log("Raw content:", rawContent);

    if (!rawContent) {
      return res.status(502).json({
        error: "AI returned an empty response (likely exhausted tokens on reasoning).",
        points: [],
      });
    }

    // 2. Strip markdown code fences (```json ... ```) if the model included them
    const cleanedContent = rawContent
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    let parsed;
    try {
      parsed = JSON.parse(cleanedContent);
    } catch (err) {
      console.error("Invalid JSON from AI:", cleanedContent);
      return res.status(500).json({
        error: "AI returned malformed JSON",
        points: [],
      });
    }

    if (!parsed || !Array.isArray(parsed.points)) {
      console.error("Unexpected JSON schema:", parsed);
      return res.status(500).json({
        error: "AI returned invalid structured data",
        points: [],
      });
    }

    return res.json({ points: parsed.points });
  } catch (error) {
    console.error("AI Summary Error:", error);
    return res.status(500).json({ error: "AI summarization failed." });
  }
};
