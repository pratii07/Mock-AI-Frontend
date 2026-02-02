import React, { useState } from "react";
import QuestionGenerator from "../components/QuestionGenerator.jsx";
import VideoRecorder from "../components/VideoRecorder.jsx";
import SpeechToText from "../components/SpeechToText.jsx";
import "./interview.css";
import { useNavigate } from "react-router-dom";

function Interview() {
  const [questions, setQuestions] = useState([]);
  const [difficulty, setDifficulty] = useState("easy");

  // 🔥 NEW STATES
  const [transcript, setTranscript] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const navigate = useNavigate();

  const handleQuestionsReady = (generatedQuestions) => {
    setQuestions(generatedQuestions);
  };

  return (
    <div className="interview-container">

      {/* LEFT SIDE */}
      {questions.length === 0 ? (
        <div className="image-panel">
          <img src="/src/assets/AI_interview.jpg" alt="Interview Practice" />
        </div>
      ) : (
        <div className="video-panel">
          <VideoRecorder
            onStartRecording={() => setIsRecording(true)}
            onStopRecording={() => setIsRecording(false)}
          />
        </div>
      )}

      {/* RIGHT SIDE */}
      <div className="questions-panel">
        <h2>Interview Questions</h2>

        {/* BEFORE QUESTIONS */}
        {questions.length === 0 && (
          <>
            <label>
              Select Difficulty:{" "}
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option value="easy">Easy</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </label>

            <QuestionGenerator
              difficulty={difficulty}
              onQuestionsReady={handleQuestionsReady}
            />

            <h4 className="quote">
              “Success is where preparation and opportunity meet.”
            </h4>
            <h3>All the best for your interview!</h3>
          </>
        )}

        {/* AFTER QUESTIONS */}
        {questions.length > 0 && (
          <>
            <ol className="questions-list">
              {questions.map((q, index) => (
                <li key={index}>{q}</li>
              ))}
            </ol>

            <button onClick={() => window.location.reload()}>
              Give Another Shot
            </button>

            {/* 🔥 TRANSCRIPT PASS HO RAHA HAI */}
            <button
              onClick={() =>
                navigate("/feedback", {
                  state: { transcript }
                })
              }
            >
              Get Feedback
            </button>
          </>
        )}

        {/* 🔥 SPEECH → TEXT (INVISIBLE) */}
        <SpeechToText
          isRecording={isRecording}
          setTranscript={setTranscript}
        />
      </div>
    </div>
  );
}

export default Interview;
