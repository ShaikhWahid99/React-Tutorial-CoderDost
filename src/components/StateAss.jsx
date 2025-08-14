import { useEffect, useState } from "react";

function StateAss() {
  const [running, setRunning] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      setDate(new Date());
    }, 1000);

    return () => clearInterval(id); // cleanup
  }, [running]);

  const formatTime = (time) => (time < 10 ? "0" + time : time);

  let elapsed = 0;
  if (startDate) {
    elapsed = Math.floor((date - startDate) / 1000);
  }

  const hours = formatTime(Math.floor(elapsed / 3600));
  const minutes = formatTime(Math.floor((elapsed % 3600) / 60));
  const seconds = formatTime(elapsed % 60);

  return (
    <div className="stateAss" style={{ border: "2px solid yellowGreen" }}>
      <h1>
        {formatTime(date.getHours())}:{formatTime(date.getMinutes())}:
        {formatTime(date.getSeconds())}
      </h1>

      <div
        className="timer"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "5px",
        }}
      >
        <button
          onClick={() => {
            setStartDate(new Date());
            setRunning(true);
          }}
        >
          Start Timer
        </button>

        <button
          onClick={() => {
            setStartDate(new Date());
            setDate(new Date());
          }}
        >
          Reset
        </button>

        <h1>
          {hours}:{minutes}:{seconds}
        </h1>
      </div>
    </div>
  );
}

export default StateAss;
