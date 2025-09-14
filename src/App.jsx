import { useEffect, useState } from "react";
import "./App.css";

function App() {
  let [quiz, setQuiz] = useState([]);
  let [index, setIndex] = useState(0);
  let [selectedOption, setSelectedOption] = useState("");
  let [score, setScore] = useState(0);
  let [showResult, setShowResult] = useState(false);



let [color , setColor] = useState('Red')

const changeColor = () => {
  setColor('blue')
}

return (

  <div>
    <h1>The color of FLower is {color}</h1>
    <button onClick={changeColor}>change</button>
  </div>

)
}
//   useEffect(() => {
//     getDataFromAPI();
//   }, []);

//   function getDataFromAPI() {
//     fetch("https://the-trivia-api.com/v2/questions")
//       .then((res) => res.json())
//       .then((data) => {
//         setQuiz(data);
//       });
//   }

//   if (quiz.length === 0) {
//     return <h2>Loading...</h2>;
//   }

//   const question = quiz[index];
//   const options = [...question.incorrectAnswers, question.correctAnswer].sort();

//   function handleNext() {
//     if (selectedOption === question.correctAnswer) {
//       setScore(score + 1);
//     }

//     if (index + 1 < quiz.length) {
//       setIndex(index + 1);
//       setSelectedOption("");
//     } else {
//       setShowResult(true);
//     }
//   }

//   function restartQuiz() {
//     setIndex(0);
//     setScore(0);
//     setSelectedOption("");
//     setShowResult(false);
//     getDataFromAPI(); // reload quiz
//   }

//   return (
//     <div className="quiz-container">
//       <h2>Quiz App</h2>
//       <hr />

//       {showResult ? (
//         <div className="result">
//           <h3>Your Score: {score} / {quiz.length}</h3>
//           <button className="restart-btn" onClick={restartQuiz}>
//            Restart Quiz
//           </button>
//         </div>
//       ) : (
//         <>
//           <h3>{question.question.text}</h3>
//           <div className="options">
//             {options.map((option, i) => (
//               <label key={i} className="option">
//                 <input
//                   type="radio"
//                   name="answer"
//                   value={option}
//                   checked={selectedOption === option}
//                   onChange={() => setSelectedOption(option)}
//                 />
//                 <span>{option}</span>
//               </label>
//             ))}
//           </div>

//           <button
//             className="next-btn"
//             disabled={!selectedOption}
//             onClick={handleNext}
//           >
//             {index + 1 === quiz.length ? "Finish" : "Next"}
//           </button>
//         </>
//       )}
//     </div>
//   );
// }

export default App;

// let [bool, setBool] = useState(false) // let [count, setCount] = useState(0)
// function handleClick(){ // setBool(!bool) // setCount(count + 1) // }
{/* <div> <button onClick={handleClick}>+</button> <h2>{count}</h2> <button disabled={count == 0} onClick={() => setCount(count - 1)}>-</button> </div> <br /> <button onClick={() => setBool(!bool)}>Click</button> */ }