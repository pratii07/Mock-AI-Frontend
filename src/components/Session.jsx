import React from "react";
import "./Session.css";
import { Calendar, Sparkles, RefreshCcw } from "lucide-react";

const Session = () => {
  return (
    <section className="how-it-works">
      <p className="how-it-works__tag">How it works</p>
      <h2 className="how-it-works__title">
        How to schedule a practice session
      </h2>

      <div className="how-it-works__grid">
        {/* Card 1 */}
        <div className="how-it-works__card" id="card-1">
          <div className="icon-title">
            <Calendar className="how-it-works__icon" />
            <h3>Schedule a time</h3>
          </div>
          <p>
            Join later today or pre-schedule an hour-long mock interview
            session that suits your availability, experience, and skills.
            Practice anytime that fits.
          </p>
        </div>

        {/* Card 2 */}
        <div className="how-it-works__card" id="card-2">
          <div className="icon-title">
            <Sparkles className="how-it-works__icon" />
            <h3>Get matched</h3>
          </div>
          <p>
            Automatically match with peers preparing for the same interviews.
            Each match is picked just for you. Take turns role-playing as
            interviewer and interviewee.
          </p>
        </div>

        {/* Card 3 */}
        <div className="how-it-works__card" id="card-3">
          <div className="icon-title">
            <RefreshCcw className="how-it-works__icon" />
            <h3>Exchange feedback</h3>
          </div>
          <p>
            Trade detailed notes with your partner using realistic rubrics
            after the session ends. Get honest, actionable feedback from your
            peer partner and our AI.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Session;
