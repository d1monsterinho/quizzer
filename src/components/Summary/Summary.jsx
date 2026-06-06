import quizCompletedImg from '../../assets/quiz-complete.png'
import QUESTIONS from '../../questions.js';

function Summary({userAnswers}) {
    let correctlyAnsweredCount = 0;
    let incorrectlyAnsweredCount = 0;
    let skippedCount = 0;

    for (let i = 0; i < userAnswers.length; i++) {
        const answer = userAnswers[i];

        if (answer) {
            if (answer === QUESTIONS[i].answers[0]) correctlyAnsweredCount++;
            else incorrectlyAnsweredCount++;
        } else {
            skippedCount++;
        }
    }

    console.log(correctlyAnsweredCount);

    return (
        <div id="summary">
            <img src={quizCompletedImg} alt="Quiz Completed Image with Trophy Icon"/>
            <h2>Quiz Completed!</h2>
            <div id="summary-stats">
                <p>
                    <span className="number">{Math.trunc(correctlyAnsweredCount * 100 / userAnswers.length)}%</span>
                    <span className="text">answered correctly</span>
                </p>
                <p>
                    <span className="number">{Math.trunc(incorrectlyAnsweredCount * 100 / userAnswers.length)}%</span>
                    <span className="text">answered incorrectly</span>
                </p>
                <p>
                    <span className="number">{Math.trunc(skippedCount * 100 / userAnswers.length)}%</span>
                    <span className="text">skipped</span>
                </p>
            </div>
            <ol>
                {userAnswers.map((answer, index) => (
                        <li key={QUESTIONS[index].text}>
                            <h3>#{index}</h3>
                            <p className="question">{QUESTIONS[index].text}</p>
                            <p className="user-answer">{answer || 'SKIPPED'}</p>
                        </li>
                    )
                )}
            </ol>
        </div>
    );
}

export default Summary;