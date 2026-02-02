import React from "react";
import "./WhyPractice.css";
import { MessageCircle, Users, Lightbulb } from "lucide-react";
import mockImage from "../assets/feedback.png"; 

const WhyPractice = () => {
  return (
    <section className="why-practice">
      <div className="why-practice__container">
        {/* LEFT CONTENT */}
        <div className="why-practice__content">
          <p className="why-practice__tag">Why practice?</p>
          <h5 className="why-practice__title">
            Gain confidence and get real results
          </h5> 

          <div className="why-practice__points">
            <div className="point">
              <MessageCircle className="point__icon" />
              <p>
                Practice and receive feedback on both your technical and
                behavioral interviewing skills.
              </p>
            </div>

            <div className="point">
              <Users className="point__icon" />
              <p>
                Match with serious, like-minded candidates who are actively
                improving their interview skills.
              </p>
            </div>

            <div className="point">
              <Lightbulb className="point__icon" />
              <p>
                Deep dive into the most commonly asked interview questions in
                tech.
              </p>
            </div>
          </div>

          <button className="why-practice__btn">
            Start practicing for free
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="why-practice__image">
          <img src={mockImage} alt="Mock interview preview" />
        </div>
      </div>
    </section>
  );
};

export default WhyPractice;
