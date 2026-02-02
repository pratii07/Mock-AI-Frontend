import { useState } from "react";

const API_KEY = "AIzaSyC3taEirC-WTm2kFbbGr9I1wwPVFpoUrvU"; // ⚠️ must start with AIza

function QuestionGenerator({ onQuestionsReady }) {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);

  const generateQuestions = async () => {
    if (!topic) return alert("Please enter a topic");

    setLoading(true);

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Generate exactly 5 interview questions on the topic "${topic}". Return only a numbered list.`
                  }
                ]
              }
            ]
          })
        }
      );

      const data = await res.json();

      if (!data.candidates || !data.candidates.length) {
        throw new Error("No response from Gemini");
      }

      const text = data.candidates[0].content.parts[0].text;

      const parsedQuestions = text
        .split("\n")
        .map(q => q.replace(/^\d+[\).]?\s*/, "").trim())
        .filter(Boolean)
        .slice(0, 5);

      // ✅ SEND TO PARENT
      onQuestionsReady(parsedQuestions);

    } catch (error) {
      console.error(error);
      alert("Failed to generate questions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <button onClick={generateQuestions}>
        {loading ? "Generating..." : "Generate Questions"}
      </button>
    </div>
  );
}

export default QuestionGenerator;
