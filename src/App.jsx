import { useState } from "react";

function Card({ name }) {
  return (
    <div className="bg-white dark:bg-gray-800 
                    text-gray-800 dark:text-white
                    p-8 rounded-2xl shadow-xl w-64 text-center">
      <h2 className="text-2xl font-bold">{name}</h2>
      <p className="mt-2 opacity-70">Frontend Developer</p>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen flex flex-col items-center justify-center 
                      bg-gray-100 dark:bg-gray-900 gap-8">

        <button
          onClick={() => setDark(!dark)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg">
          Toggle Mode
        </button>

        <div className="flex gap-8">
          <Card name="John" />
          <Card name="Joyce" />
        </div>

      </div>
    </div>
  );
}
