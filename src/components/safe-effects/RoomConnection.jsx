import { useEffect, useState } from "react";

export default function RoomConnection() {
  const [roomId, setRoomId] = useState("general");

  useEffect(() => {
    const options = {
      room: roomId,
      server: "campus-chat-server",
    };

    console.log("Connecting with:", options);

    return () => {
      console.log(`Disconnecting from room: ${roomId}`);
    };
  }, [roomId]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-slate-900">
        Room Connection
      </h3>

      <label
        htmlFor="room"
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        Select a room
      </label>

      <select
        id="room"
        value={roomId}
        onChange={(event) => setRoomId(event.target.value)}
        className="w-full rounded-lg border border-slate-300 p-3"
      >
        <option value="general">General</option>
        <option value="development">Development</option>
        <option value="design">Design</option>
      </select>

      <p className="mt-3 text-sm text-slate-500">
        Currently connected to: <strong>{roomId}</strong>
      </p>
    </div>
  );
}