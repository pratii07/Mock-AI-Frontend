function InterviewQuestions({ questions, currentIndex }) {
  return (
    <div className="question-box">
      <h3>
        Question {currentIndex + 1} of {questions.length}
      </h3>

      <p>{questions[currentIndex]}</p>
    </div>
  );
}

export default InterviewQuestions;
