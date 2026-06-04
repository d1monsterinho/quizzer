import {useState, useEffect} from 'react';

function QuestionTimer({time, onTimeExpires}) {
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
        <progress id="question-time" value={timeRemaining} max={time}/>
    )
}

export default QuestionTimer;