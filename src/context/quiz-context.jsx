import { useState } from "react";
import PropTypes from "prop-types";
import { QuizContext } from "./QuizContext";

// QuizProvider component wraps our app and provides quiz state and methods
export const QuizProvider = ({ children }) => {
  // Sample quiz questions stored as an array of objects
  const quizData = [
    {
      question: "What will be the output of: console.log(typeof NaN);",
      options: ["number", "NaN", "undefined", "object"],
      answer: "number",
    },
    {
      question: "Which method converts a JSON string into a JavaScript object?",
      options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
      answer: "JSON.parse()",
    },
    {
      question: "What is the purpose of the 'this' keyword in JavaScript?",
      options: [
        "Refers to the current function",
        "Refers to the global object always",
        "Refers to the object that owns the function",
        "Refers to the parent function"
      ],
      answer: "Refers to the object that owns the function",
    },
    {
      question: "What is a closure in JavaScript?",
      options: [
        "A function inside another function that remembers its outer variables",
        "A function that executes immediately",
        "A block-scoped variable",
        "A function without a return statement"
      ],
      answer: "A function inside another function that remembers its outer variables",
    },
    {
      question: "Which array method creates a new array with elements that pass a test?",
      options: ["map()", "filter()", "reduce()", "forEach()"],
      answer: "filter()",
    },
    {
      question: "What will be the output of: console.log(0 == false);",
      options: ["true", "false", "undefined", "error"],
      answer: "true",
    },
    {
      question: "Which statement about 'let' is true?",
      options: [
        "It is function scoped",
        "It is block scoped",
        "It can be redeclared in the same scope",
        "It is hoisted like var"
      ],
      answer: "It is block scoped",
    },
    {
      question: "Which JavaScript feature allows a function to accept unlimited arguments?",
      options: ["Spread operator", "Rest parameter", "Arguments keyword", "Callback"],
      answer: "Rest parameter",
    },
    {
      question: "What does the async keyword do to a function?",
      options: [
        "Makes it synchronous",
        "Returns a Promise",
        "Stops execution",
        "Executes in a new thread"
      ],
      answer: "Returns a Promise",
    },
    {
      question: "Which method is used to handle errors in Promises?",
      options: [".then()", ".catch()", ".finally()", ".error()"],
      answer: ".catch()",
    },

  ];

  // Initialize userAnswers as an array with a null value for each question
  const initialAnswers = quizData.map(() => null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState(initialAnswers);

  // Function to update the answer for a given question index
  const setAnswerForQuestion = (index, answer) => {
    setUserAnswers((prevAnswers) => {
      const newAnswers = [...prevAnswers];
      newAnswers[index] = answer;
      return newAnswers;
    });
  };

  // Reset function to restart the quiz
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setUserAnswers(quizData.map(() => null));
  };

  return (
    <QuizContext.Provider
      value={{
        quizData,
        currentQuestion,
        setCurrentQuestion,
        userAnswers,
        setAnswerForQuestion,
        resetQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

QuizProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
