import {ANSWER_STATES} from "../Quiz/Quiz.jsx";
import {useRef} from "react";

function Answers({answers, selectedAnswer, handleSelectAnswer, answerState}) {
    const shuffledAnswersRef = useRef();

    if (!shuffledAnswersRef.current) {
        console.log('shuffling')
        shuffledAnswersRef.current = answers;
        shuffledAnswersRef.current.sort(() => Math.random() - 0.5);
    }

    return (
        <ul id="answers">
            {shuffledAnswersRef.current.map(answer => {
                const isSelected = selectedAnswer === answer;
                let answerButtonCssClass = '';

                if (answerState === ANSWER_STATES.answered && isSelected) {
                    answerButtonCssClass = answerState;
                }

                if ((answerState === ANSWER_STATES.correct || answerState === ANSWER_STATES.wrong) && isSelected) {
                    answerButtonCssClass = answerState;
                }

                return (
                    <li className="answer" key={answer}>
                        <button
                            className={answerButtonCssClass}
                            onClick={() => handleSelectAnswer(answer)}
                            disabled={answerState !== ANSWER_STATES.notAnswered}
                        >
                            {answer}
                        </button>
                    </li>
                );
            })}
        </ul>
    );
}

export default Answers;