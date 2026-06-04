import {useState, useEffect} from 'react';

function QuestionTimer({answered, time, onTimeExpires}) {
    const [timeRemaining, setTimeRemaining] = useState(time);

    useEffect(() => {
        const timer = setTimeout(onTimeExpires, time);
        return () => clearTimeout(timer);
    }, [time, onTimeExpires]);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeRemaining(prev => prev - 10);
        }, 10);

        return () => clearInterval(interval);
    }, []);

    return (
        <progress className={answered} id="question-time" value={timeRemaining} max={time}/>
    )
}

export default QuestionTimer;