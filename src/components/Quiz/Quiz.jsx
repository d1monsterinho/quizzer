import {useState, useCallback} from 'react';

import QUESTIONS from '../../questions.js';
import quizCompletedImg from '../../assets/quiz-complete.png'
import Question from "../Question/Question.jsx";

export const ANSWER_STATES = {
    notAnswered: '',
    answered: 'selected',
    correct: 'correct',
    wrong: 'wrong',
};

function Quiz() {
    const [userAnswers, setUserAnswers] = useState([]);

    const currentQuestionIndex = userAnswers.length;

    const quizIsCompleted = currentQuestionIndex === QUESTIONS.length;

    if (quizIsCompleted) {
        return (
            <div id="summary">
                <img src={quizCompletedImg} alt="Quiz Completed Image with Trophy Icon"/>
                <h2>Quiz Completed!</h2>
            </div>
        )
    }

    function handleSelectAnswer(selectedAnswer) {
        setUserAnswers(prev => [...prev, selectedAnswer]);
    }

    const handleTimerExpires = useCallback(function handleTimerExpires() {
        setUserAnswers(prev => [...prev, null]);
    }, []);

    return (
        <div id="quiz">
            <Question
                key={currentQuestionIndex}
                index={currentQuestionIndex}
                handleSelectAnswer={handleSelectAnswer}
                handleTimerExpires={handleTimerExpires}
            />
        </div>
    )
}

export default Quiz;