import {useState, useCallback} from 'react';

import QUESTIONS from '../../questions.js';
import Question from "../Question/Question.jsx";
import Summary from "../Summary/Summary.jsx";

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

    function handleSelectAnswer(selectedAnswer) {
        setUserAnswers(prev => [...prev, selectedAnswer]);
    }

    const handleTimerExpires = useCallback(function handleTimerExpires() {
        setUserAnswers(prev => [...prev, null]);
    }, []);

    if (quizIsCompleted) {
        return <Summary userAnswers={userAnswers}/>
    }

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