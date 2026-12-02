import { useEffect, useState } from "react";

export default function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Timer: interval started");

    const intervalId = setInterval(() => {
      setCount((previousCount) => previousCount + 1);
    }, 1000);

    return () => {
      console.log("Timer: interval cleaned up");
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">
        One-Second Counter
      </h3>

      <p className="my-4 text-4xl font-bold text-blue-700">
        {count}
      </p>

      <p className="text-sm text-slate-500">
        The counter increases every second and stops when hidden.
      </p>
    </div>
  );
}