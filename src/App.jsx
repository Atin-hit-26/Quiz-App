import { useState } from 'react';
import './App.css';

const data = [
  {
    question: "What is the most used programming language in 2021?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript",
  },
  {
    question: "Who is the President of US?",
    options: ["Joe Biden", "Donald Trump", "Barack Obama", "George Bush"],
    answer: "Joe Biden",
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hypertext Markup Language",
      "Cascading Style Sheet",
      "Jason Object Notation",
      "Helicopters Terminals Motorboats Lamborginis",
    ],
    answer: "Hypertext Markup Language",
  },
  {
    question: "What year was JavaScript launched?",
    options: ["1996", "1995", "1994", "none of the above"],
    answer: "1995",
  }
];

function App() {
  const [index, setIndex] = useState(0);
  const [selectAnswer, setSelectAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [Result, setResult] = useState(false);

  const question = data[index];

  //this function run when user click any option.
  const handleanswerClick = (option) => {
    if (selectAnswer === "") {
      setSelectAnswer(option);
      if (option === question.answer) {
        setScore(score + 1);
      }
    }
  };
 
  //this function run, when user click next button,for next question.
  const handleNext = () => {
    const nextindex = index + 1;
    if (nextindex < data.length) {
      setIndex(nextindex);
      setSelectAnswer("");
    } else {
      setResult(true);
    }
  };
  
  //option style function.
  const optionStyle = (option) => {
    if (selectAnswer === "") {
      return "";
    }
    if (option === question.answer && selectAnswer === option) {
      return "bg-green-100";
    }
    if (option !== question.answer && selectAnswer === option) {
      return "bg-red-100";
    }
    return "";
  };

  //if all questions finished,show result. 
  return (
    <>
      {Result ? (
        <div className='w-[600px] m-auto mt-30 bg-amber-100 flex flex-col gap-4 px-13 py-12 shadow-2xl rounded-xl'>
          <h1 className='font-semibold text-2xl'>Quiz App</h1>
          <hr />
          <div className="text-xl font-semibold text-center">
            Your score: {score} out of {data.length}
          </div>
        </div>
      ) : (

        //if not finished,then render question.
        <div className='w-[600px] m-auto mt-30 bg-amber-100 flex flex-col gap-4 px-13 py-12 shadow-2xl rounded-xl'>
          <h1 className='font-semibold text-2xl'>Quiz App</h1>
          <hr />
          <h2 className='font-semibold text-xl'>
            {index + 1}. {question.question}
          </h2>

          <ul>
            {question.options.map((option, i) => {
              const style = optionStyle(option);
              return (
                <li
                  key={i}
                  onClick={() => handleanswerClick(option)}
                  className={`flex items-center h-[40px] pl-[15px] border border-gray-400 rounded-md mb-[20px] cursor-pointer text-xl ${style}`}
                >
                  {option}
                </li>
              );
            })}
          </ul>

          <button
            onClick={handleNext}
            className='w-50 h-10 m-auto bg-blue-500 text-white rounded-md hover:bg-blue-700'
            disabled={selectAnswer === ""}
          >
            Next
          </button>

          <div className='m-auto text-md'>
            {index + 1} of {data.length} Questions.
          </div>
        </div>
      )}
    </>
  );
}

export default App;
