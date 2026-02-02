import React from "react";
import "./InstructionPage.css";

function InstructionPage() {
  return (
    <div className="instruction-container">
      <h2>🎯 How to Use the Mock Interview Platform</h2>

      <ol className="instruction-list">
        <li>
          <strong>Go to Interview Page:</strong> Navigate to the Interview Page from the main menu.
        </li>
        <li>
          <strong>Enter Topic:</strong> Type the topic you want to practice.
        </li>
        <li>
          <strong>Choose Difficulty Level:</strong> Select from Easy, Medium, or Hard.
        </li>
        <li>
          <strong>Click on GO:</strong> Questions related to your topic and difficulty will appear.
        </li>
        <li>
          <strong>Record Your Answer:</strong> Use the camera section to record your video response.
        </li>
        <li>
          <strong>Download Video:</strong> After recording, you can download your video for reference.
        </li>
        <li>
          <strong>Copy Transcript:</strong> Copy the text below the video that shows what you said.
        </li>
        <li>
          <strong>Get Feedback:</strong> Paste your transcript in the Feedback Page and click "Generate Feedback" to see suggestions on how to improve.
        </li>
      </ol>

      <div className="tip-box">
        💡 <strong>Tip:</strong> Speak clearly and try to give examples in your answers for better feedback.
      </div>
    </div>
  );
}

export default InstructionPage;
