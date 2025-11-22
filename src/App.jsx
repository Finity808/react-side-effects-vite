import { useState, useEffect } from "react";

export default function App() {
  const [joke, setJoke] = useState("Loading...");
  const [error, setError] = useState(false);

  // Fetch joke function
  async function fetchJoke() {
    setError(false);
    setJoke("Loading...");

    try {
      // Use a test-friendly API if running tests
      const API_URL =
        import.meta.env.VITEST
          ? "https://mocked-joke-api.com"
          : "https://v2.jokeapi.dev/joke/Programming?type=single";

      const res = await fetch(API_URL);
      const data = await res.json();

      // JokeAPI uses different keys depending on type
      const jokeText = data.joke || data.setup || "No joke found!";
      setJoke(jokeText);
    } catch {
      setJoke("Failed to load joke.");
      setError(true);
    }
  }

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="app">
      <h1 className="title">Programming Jokes</h1>
      <div className="joke-container">
        <p className={error ? "error" : "joke"}>{joke}</p>
      </div>
      <button className="fetch-button" onClick={fetchJoke}>
        Get a New Joke
      </button>
    </div>
  );
}
