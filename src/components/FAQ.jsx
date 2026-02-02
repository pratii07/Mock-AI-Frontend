import { useState } from "react";
import "./FAQ.css";

const faqs = [
  // First 9 questions (Exponent + general)
  {
    question: "How does it work?",
    answer: "You can practice interviews by selecting a role and answering AI-generated questions.",
  },
  {
    question: "What kind of interviews can I practice?",
    answer: "You can practice technical, behavioral, and mock interviews.",
  },
  {
    question: "How do I join an interview?",
    answer: "Simply select an interview and click on start to join.",
  },
  {
    question: "When do interviews happen?",
    answer: "Interviews are available anytime based on your schedule.",
  },
  {
    question: "Will I be reminded about my interview?",
    answer: "Yes, you will receive reminders before your interview starts.",
  },
  {
    question: "Is it free?",
    answer: "Yes, basic interview practice is completely free.",
  },
  {
    question: "I used Pramp before. Do I need an Exponent account?",
    answer:
      "Yes. Pramp is now Exponent. You can schedule the same types of mock interviews on Exponent as you could on Pramp, but you'll need an Exponent account. If you have a Pramp account, you can link it to your Exponent account."
  },
  {
    question: "Where can I share feedback?",
    answer:
      "You can share feedback, suggestions, comments, or concerns about Exponent Practice by emailing practice@tryexponent.com."
  },
  {
    question: "How does the AI interview feedback work?",
    answer:
      "For Behavioral, Product Management, System Design, and Data Science & ML interviews, Exponent provides an automatic transcript of your interview. The AI grades your interview using realistic hiring rubrics, giving a score for each attribute and recommendations to improve. You can view this feedback alongside peer feedback after your session, and you'll get an email notification when it's ready.\n\nNote: This feature is in early access and only available for Exponent members. To access AI feedback and transcripts, a paid membership is required. You can opt-out of AI feedback anytime in your account settings."
  },

  // Matching - next 3 questions
  {
    question: "Can I choose my partner?",
    answer:
      "In most cases, you are automatically matched with a suitable partner based on experience level and interview history. If you get along well, you can use the Intro feature on your dashboard to exchange information with a previous partner and continue practicing together. You can also use the Practice with a Friend feature to practice with someone you know."
  },
  {
    question: "How does the matching process work?",
    answer:
      "The matching algorithm considers several factors to pair you with a suitable peer, including your schedule and availability, current role, experience level, and interviewing history."
  },
  {
    question: "What if I can't attend a scheduled interview?",
    answer:
      "If you can't attend your interview, log in to your account and cancel or reschedule it before the session start time. Your interview credit will be returned to your account."
  },

  // Interviewing - next 3 questions
  {
    question: "What does a typical interview involve?",
    answer:
      "A typical interview involves a timed session where you practice answering questions in your chosen domain, such as behavioral, coding, product management, or system design. A peer or AI will provide feedback after the session."
  },
  {
    question: "What types of questions will I get?",
    answer:
      "You may receive behavioral questions, technical problems (coding or system design), product management scenarios, or data science & ML challenges, depending on your selected interview type."
  },
  {
    question: "What questions should I ask?",
    answer:
      "You can ask clarifying questions about the problem statement, the expectations for your answer, or feedback on your approach and performance."
  },

  // Troubleshooting - next 6 questions
  {
    question: "Are interviews anonymous?",
    answer:
      "Yes, interviews are typically conducted anonymously unless you choose to share your contact information with your partner."
  },
  {
    question: "How do I join an upcoming interview?",
    answer:
      "Log in to your account, navigate to your scheduled interviews, and click the 'Join' button a few minutes before the session starts."
  },
  {
    question: "Can I run code during the interview?",
    answer:
      "Yes, for coding interviews, you can use the built-in code editor to write, run, and test your solutions during the session."
  },
  {
    question: "Why isn't my video or audio working?",
    answer:
      "Check that your browser has permission to access your camera and microphone, that your devices are correctly connected, and try refreshing the page or restarting your browser."
  },
  {
    question: "Can I turn off my video?",
    answer:
      "Yes, you can toggle your video on or off during the interview using the controls in the session interface."
  },
  {
    question: "Which browsers are supported?",
    answer:
      "Exponent supports modern browsers such as Chrome, Firefox, Safari, and Edge. Using the latest version is recommended for the best experience."
  },
  {
    question: "Can I use a mobile device?",
    answer:
      "Mobile devices are generally supported, but for the best experience, especially for coding interviews, using a laptop or desktop is recommended."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const renderFAQs = () => {
    return faqs.map((faq, index) => {
      let title = null;

      if (index === 9) title = <h3 className="faq-category">Matching</h3>;
      if (index === 12) title = <h3 className="faq-category">Interviewing</h3>;
      if (index === 15) title = <h3 className="faq-category">Troubleshooting</h3>;

      return (
        <div key={index}>
          {title}
          <div className="faq-item">
            <button className="faq-question" onClick={() => toggleFAQ(index)}>
              {faq.question}
              <span className={`arrow ${openIndex === index ? "open" : ""}`}>
                ⌄
              </span>
            </button>

            {openIndex === index && <p className="faq-answer">{faq.answer}</p>}
          </div>
        </div>
      );
    });
  };

  return (
    <section className="faq-container">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      {renderFAQs()}
    </section>
  );
};

export default FAQ;
