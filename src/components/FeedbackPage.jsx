import { useState } from "react";
import { Link } from "react-router-dom";
import Interview from "../pages/Interview";
import "./FeedbackPage.css";

function FeedbackPage() {
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState(null);

  const generateFeedback = () => {
    if (!text.trim()) return;

    let positives = [];
    let improvements = [];
    let score = 0;

    const lowerText = text.toLowerCase();
    const wordCount = text.trim().split(" ").length;

    // ✅ Confidence & clarity
    if (wordCount > 80) {
      positives.push("You explained your thoughts in detail.");
      score += 2;
    } else {
      improvements.push("Try to elaborate your answers more.");
    }

    // ✅ Communication words
    if (
      lowerText.includes("because") ||
      lowerText.includes("example") ||
      lowerText.includes("experience")
    ) {
      positives.push("You supported answers with reasoning or examples.");
      score += 2;
    } else {
      improvements.push("Add examples or reasoning to strengthen answers.");
    }

    // ❌ Filler words
    if (
      lowerText.includes("um") ||
      lowerText.includes("uh") ||
      lowerText.includes("you know")
    ) {
      improvements.push("Reduce filler words for better clarity.");
    } else {
      positives.push("Minimal use of filler words.");
      score += 1;
    }

    // ❌ Very short answer
    if (wordCount < 30) {
      improvements.push("Answers were too short for an interview.");
    }

    // ⭐ Final verdict
    let verdict = "Average Interview";
    if (score >= 4) verdict = "Good Interview 👍";
    if (score >= 5) verdict = "Excellent Interview 🌟";

    setFeedback({
      positives,
      improvements,
      verdict
    });
  };

  return (
    <div className="feedback-container">
      <h2>🎤 Interview Feedback</h2>

      <textarea
        rows="8"
        placeholder="Paste your interview transcript here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={generateFeedback}>
        Generate Feedback
      </button>

      {feedback && (
        <div className="feedback-result">
          <h3>{feedback.verdict}</h3>

          <div className="section good">
            <h4>✅ What went well</h4>
            <ul>
              {feedback.positives.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="section improve">
            <h4>❌ Needs improvement</h4>
            <ul>
              {feedback.improvements.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          <Link to="/interview">
            <button>Back</button>
          </Link>
           
        </div>
      )}
    </div>
  );
}

export default FeedbackPage;
