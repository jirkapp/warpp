import { useState, useEffect } from "react";
import getRemainingTime from "../../utils/countDownTimer";
import CounterAtom from "./CounterAtom";

const CountdownDeadline = new Date("2026-09-15T00:00:00Z").getTime();

const CounterContainer = ({ countDownLimit = CountdownDeadline }) => {
  const defaultRemainingTime = {
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  };
  const [remainingTime, setRemainingTime] = useState(defaultRemainingTime);

  useEffect(() => {
    const updateRemainingTime = () => {
      setRemainingTime(getRemainingTime(countDownLimit));
    };

    updateRemainingTime();
    const timer = setInterval(updateRemainingTime, 1000);

    return () => clearInterval(timer);
  }, [countDownLimit]);

  return (
    <div className="warp-countdown-wrap">
      <p className="warp-countdown-kicker">Countdown to September 15, 2026</p>
      <div className="warp-countdown-grid">
        <CounterAtom time="Days" timeleft={remainingTime.days} />
        <CounterAtom time="Hrs" timeleft={remainingTime.hours} />
        <CounterAtom time="Mins" timeleft={remainingTime.minutes} />
        <CounterAtom time="Secs" isHidden={true} timeleft={remainingTime.seconds} />
      </div>
    </div>
  );
};

export default CounterContainer;
