import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhoIsUsing from "./components/WhoIsUsing";
import Session from "./components/Session";
import WhyPractice from "./components/WhyPractice";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import SignUp from "./pages/SignUp";
// import SpeechToText from "./components/SpeechToText";
// import VideoRecorder from "./components/VideoRecorder";
import Interview from "./pages/Interview";
import FeedbackPage from "./components/FeedbackPage";
import InstructionPage from "./components/InstructionPage";

function Home() {
  return (
    <>      
      <Hero />
      <WhoIsUsing />
      <Session />
      <WhyPractice />
      <Testimonials />
      <FAQ />
      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/instruction" element={<InstructionPage />} />
        <Route path="/signup" element={<SignUp />} />
        {/* <Route path="/speechtotext" element={<SpeechToText />} /> */}
        {/* <Route path="/videoRecorder" element={<VideoRecorder />} /> */}
      </Routes>
    </>
  );
}

export default App;
