import {useState, useCallback} from 'react';

import QuestionTimer from "../QuestionTimer/QuestionTimer.jsx";

import QUESTIONS from '../../questions.js';
import quizCompletedImg from '../../assets/quiz-complete.png'

const ANSWER_STATES = {
    notAnswered: '',
    answered: 'selected',
    correct: 'correct',
    wrong: 'wrong',
};

function Quiz() {
    const [userAnswers, setUserAnswers] = useState([]);
    const [answerState, setAnswerState] = useState(ANSWER_STATES.notAnswered);

    const currentQuestionIndex = answerState === ANSWER_STATES.notAnswered
        ? userAnswers.length
        : userAnswers.length - 1;

    const quizIsCompleted = currentQuestionIndex === QUESTIONS.length;

    if (quizIsCompleted) {
        return (
            <div id="summary">
                <img src={quizCompletedImg} alt="Quiz Completed Image with Trophy Icon"/>
                <h2>Quiz Completed!</h2>
            </div>
        )
    }

    const shuffledAnswers = [...QUESTIONS[currentQuestionIndex].answers];
    shuffledAnswers.sort(() => Math.random() - 0.5);

    function handleSelectAnswer(selectedAnswer) {
        setUserAnswers(prev => [...prev, selectedAnswer]);
        setAnswerState(ANSWER_STATES.answered);

        setTimeout(() => {
            if (selectedAnswer === QUESTIONS[currentQuestionIndex].answers[0]) {
                setAnswerState(ANSWER_STATES.correct);
            } else {
                setAnswerState(ANSWER_STATES.wrong);
            }

            setTimeout(() => {
                setAnswerState(ANSWER_STATES.notAnswered);
            }, 1000);
        }, 1000);
    }

    const handleTimerExpires = useCallback(function handleTimerExpires() {
        setUserAnswers(prev => [...prev, null]);
    }, []);

    return (
        <div id="quiz">
            <div id="questions">
                <QuestionTimer
                    key={QUESTIONS[currentQuestionIndex].id}
                    time={10000}
                    onTimeExpires={handleTimerExpires}
                />
                <h2>{QUESTIONS[currentQuestionIndex].text}</h2>
                <ul id="answers">
                    {shuffledAnswers.map(answer => {
                        const isSelected = userAnswers[userAnswers.length - 1] === answer;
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
                                >
                                    {answer}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    )
}

export default Quiz;