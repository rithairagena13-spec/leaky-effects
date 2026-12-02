import { useState } from "react";
import Timer from "./Timer";
import WindowWidth from "./WindowWidth";
import UserDetails from "./UserDetails";
import ProductTitle from "./ProductTitle";
import RoomConnection from "./RoomConnection";

export default function SafeEffectsDashboard() {
  const [isVisible, setIsVisible] = useState(true);
  const [userId, setUserId] = useState("1");
  const [productName, setProductName] = useState("Safe Effects Dashboard");

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-700">
            React Hooks Practice · Week 8
          </p>

          <h1 className="text-4xl font-bold text-slate-900">
            Safe Effects Dashboard
          </h1>

          <p className="mt-3 max-w-2xl text-slate-600">
            Explore useEffect cleanup, dependency arrays, intervals,
            event listeners, and asynchronous requests.
          </p>
        </header>

        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Component Visibility
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Hide the components to test Effect cleanup.
              </p>
            </div>

            <button
              onClick={() => setIsVisible((visible) => !visible)}
              className="rounded-lg bg-blue-700 px-5 py-3 font-medium text-white transition hover:bg-blue-800"
            >
              {isVisible ? "Hide Components" : "Show Components"}
            </button>
          </div>
        </section>

        {isVisible && (
          <section className="mb-8 grid gap-6 md:grid-cols-2">
            <Timer />
            <WindowWidth />
          </section>
        )}

        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            User Selector
          </h2>

          <label
            htmlFor="user"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Select a user
          </label>

          <select
            id="user"
            value={userId}
            onChange={(event) => setUserId(event.target.value)}
            className="w-full max-w-xs rounded-lg border border-slate-300 p-3"
          >
            {[1, 2, 3, 4, 5].map((id) => (
              <option key={id} value={id}>
                User {id}
              </option>
            ))}
          </select>

          <div className="mt-5">
            <UserDetails userId={userId} />
          </div>
        </section>

        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            Document Title
          </h2>

          <label
            htmlFor="productName"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Change product name
          </label>

          <input
            id="productName"
            type="text"
            value={productName}
            onChange={(event) => setProductName(event.target.value)}
            className="mb-3 w-full max-w-md rounded-lg border border-slate-300 p-3"
          />

          <ProductTitle productName={productName} />
        </section>

        <RoomConnection />

        <footer className="mt-10 text-center text-sm text-slate-500">
          Built with React useEffect and useState.
        </footer>
      </div>
    </main>
  );
}