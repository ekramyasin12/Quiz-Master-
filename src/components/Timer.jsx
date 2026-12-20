
import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

function Timer({ duration = 20, onTimeUp, isActive }) {
  const [seconds, setSeconds] = useState(duration);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setSeconds((previous) => {
        if (previous <= 1) {
          clearInterval(interval);
          onTimeUp();
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, onTimeUp]);

  const percentage = (seconds / duration) * 100;

  return (
    <div className="timer">
      <div className="timer-heading">
        <Clock size={18} />
        <span>Time Remaining</span>
        <strong>{seconds}s</strong>
      </div>

      <div className="timer-track">
        <div
          className={`timer-fill ${seconds <= 5 ? "danger" : ""}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default Timer;
