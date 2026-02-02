import { useEffect } from "react";

const SpeechToText = ({ setTranscript, isRecording }) => {
  useEffect(() => {
    if (!isRecording) return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let text = "";
      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript + " ";
      }
      setTranscript(text);
    };

    recognition.start();

    return () => recognition.stop();
  }, [isRecording, setTranscript]);

  return null; // UI kuch nahi dikhata
};

export default SpeechToText;
