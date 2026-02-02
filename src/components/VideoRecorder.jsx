import { useEffect, useRef, useState } from "react";
import "./VideoRecorder.css";

function VideoRecorder() {
  const videoRef = useRef(null);
  const recordedVideoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);

  const recognitionRef = useRef(null);

  const [recording, setRecording] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState("");
  const [transcript, setTranscript] = useState("");

  useEffect(() => {
    async function initCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        videoRef.current.srcObject = stream;

        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) {
            recordedChunksRef.current.push(e.data);
          }
        };

        mediaRecorder.onstop = () => {
          const blob = new Blob(recordedChunksRef.current, {
            type: "video/webm",
          });
          const url = URL.createObjectURL(blob);
          setDownloadUrl(url);
        };

        // 🎙 Speech Recognition setup
        const SpeechRecognition =
          window.SpeechRecognition || window.webkitSpeechRecognition;

        if (SpeechRecognition) {
          const recognition = new SpeechRecognition();
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.lang = "en-IN"; // change if needed

          recognition.onresult = (event) => {
            let text = "";
            for (let i = 0; i < event.results.length; i++) {
              text += event.results[i][0].transcript + " ";
            }
            setTranscript(text);
          };

          recognitionRef.current = recognition;
        } else {
          alert("Speech Recognition not supported in this browser");
        }
      } catch (err) {
        alert("Camera access denied");
      }
    }

    initCamera();
  }, []);

  const startRecording = () => {
    recordedChunksRef.current = [];
    setTranscript("");
    mediaRecorderRef.current.start();
    recognitionRef.current?.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    recognitionRef.current?.stop();
    setRecording(false);
  };

  const copyToClipboard = () => {
    if (!transcript) return;
    navigator.clipboard.writeText(transcript);
    alert("Text copied ✅");
  };

  return (
    <div className="recorder-container">
      <video ref={videoRef} autoPlay muted width="300" className="live-video" />

      <div className="controls">
        <button onClick={startRecording} disabled={recording}>
          Start Recording
        </button>

        <button onClick={stopRecording} disabled={!recording}>
          Stop Recording
        </button>
      </div>

      {/* 📝 Live Speech Text */}
      <div className="speech-text">
        <h4>🗣 What you are saying:</h4>
        <p>{transcript || "Start speaking..."}</p>

        <button
          onClick={copyToClipboard}
          disabled={!transcript}
          className="copy-btn"
        >
          📋 Copy Text
        </button>
      </div>

      {downloadUrl && (
        <div className="preview-section">
          <h4 className="preview-title">🎥 Preview of your interview</h4>

          <video
            ref={recordedVideoRef}
            src={downloadUrl}
            controls
            width="300"
          />

          <br />

          <a href={downloadUrl} download="interview.webm">
            Download
          </a>
        </div>
      )}
    </div>
  );
}

export default VideoRecorder;
