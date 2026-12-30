import { useEffect, useState } from "react";

function SessionTimer() {

  const [seconds, setSeconds] = useState(0);

  useEffect(() => {

    const timerId = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
    };

  }, []);

  return <h2>Elapsed: {seconds} seconds</h2>;
}

export default SessionTimer;
