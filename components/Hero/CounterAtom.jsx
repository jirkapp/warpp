const CounterAtom = ({ time, timeleft, isHidden = false }) => {
  return (
    <div className={`${isHidden ? "hidden md:flex" : "flex"} warp-countdown-card`}>
      <p className="warp-countdown-card__value">{timeleft}</p>
      <p className="warp-countdown-card__label">{time}</p>
    </div>
  );
};

export default CounterAtom;
