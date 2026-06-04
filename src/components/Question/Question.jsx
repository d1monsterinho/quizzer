import QuestionTimer from "../QuestionTimer/QuestionTimer.jsx";
import Answers from "../Answers/Answers.jsx";
import {useState} from "react";

import QUESTIONS from '../../questions.js';
import {ANSWER_STATES} from "../Quiz/Quiz.jsx";

function Question({ index, handleSelectAnswer, handleTimerExpires }) {
    const [selectedAnswer, setSelectedAnswer] = useState({
        answer: null,
        isCorrect: null,
    });

    let answerState = ANSWER_STATES.notAnswered;

    if (selectedAnswer.isCorrect !== null) {
        answerState = selectedAnswer.isCorrect ? ANSWER_STATES.correct : ANSWER_STATES.wrong;
    } else if (selectedAnswer.answer !== null) {
        answerState = ANSWER_STATES.answered;
    }

    let questionTimer = 10000;
    const selectedQuestionTimer = 1000;
    const isCorrectQuestionTimer = 1500;

    if (selectedAnswer.answer !== null) {
        questionTimer = selectedQuestionTimer + isCorrectQuestionTimer;
    }

    function onSelectAnswer(answer) {
        setSelectedAnswer({
            answer: answer,
            isCorrect: null
        });

        setTimeout(() => {
            setSelectedAnswer({
                answer: answer,
                isCorrect: answer === QUESTIONS[index].answers[0],
            })

            setTimeout(() => {
                handleSelectAnswer(answer);
            }, isCorrectQuestionTimer);
        }, selectedQuestionTimer);
    }

    return (
        <div id="question">
            <QuestionTimer
                key={questionTimer}
                answered={answerState !== ANSWER_STATES.notAnswered ? 'answered' : undefined}
                time={questionTimer}
                onTimeExpires={selectedAnswer.answer === null ? handleTimerExpires : undefined}
            />
            <h2>{QUESTIONS[index].text}</h2>
            <Answers
                answers={QUESTIONS[index].answers}
                selectedAnswer={selectedAnswer.answer}
                handleSelectAnswer={onSelectAnswer}
                answerState={answerState}
            />
        </div>
    );
}

export default Question;