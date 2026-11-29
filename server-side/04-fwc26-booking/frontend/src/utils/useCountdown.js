import { useEffect, useRef, useState } from "react";

const EXPIRED_STATE = {
  hour: "00",
  minute: "00",
  second: "00",
  isExpired: true,
};


export function useCountdown(dueDate, options) {
  const [time, setTime] = useState(EXPIRED_STATE);

  const timeoutCalled = useRef(false);
  const onTimeoutRef = useRef(options?.onTimeout);

  useEffect(() => {
    onTimeoutRef.current = options?.onTimeout;
  }, [options?.onTimeout]);

  useEffect(() => {
    const target = new Date(dueDate);

    if (Number.isNaN(target.getTime())) {
      throw new Error("Invalid due date");
    }

    timeoutCalled.current = false;

    const update = () => {
      const diff = target.getTime() - Date.now();

      if (diff <= 0) {
        setTime(EXPIRED_STATE);

        if (!timeoutCalled.current) {
          timeoutCalled.current = true;
          onTimeoutRef.current?.();
        }

        return true;
      }

      const totalSeconds = Math.floor(diff / 1000);

      setTime({
        hour: String(Math.floor(totalSeconds / 3600)).padStart(2, "0"),
        minute: String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0"),
        second: String(totalSeconds % 60).padStart(2, "0"),
        isExpired: false,
      });

      return false;
    };

    if (update()) {
      return;
    }

    const interval = setInterval(() => {
      if (update()) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [dueDate]);

  return time;
}