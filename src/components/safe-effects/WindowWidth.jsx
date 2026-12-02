import { useEffect, useState } from "react";

export default function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    console.log("Resize listener: attached");

    window.addEventListener("resize", handleResize);

    return () => {
      console.log("Resize listener: removed");
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">
        Live Window Width
      </h3>

      <p className="my-4 text-4xl font-bold text-green-700">
        {width}px
      </p>

      <p className="text-sm text-slate-500">
        Resize your browser to see the width update.
      </p>
    </div>
  );
}