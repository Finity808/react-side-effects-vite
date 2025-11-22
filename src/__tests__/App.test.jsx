import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import App from "../App";

// Mock fetch for all tests
beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve({ joke: "Why do programmers prefer dark mode?" }),
    })
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

test("displays a loading message before joke is loaded", async () => {
  render(<App />);
  expect(screen.getByText(/Loading.../i)).toBeInTheDocument();

  // Wait for joke to appear
  await waitFor(() =>
    expect(screen.getByText(/Why do programmers prefer dark mode?/i)).toBeInTheDocument()
  );
});

test("fetches and displays a joke on load", async () => {
  render(<App />);
  await waitFor(() =>
    expect(screen.getByText(/Why do programmers prefer dark mode?/i)).toBeInTheDocument()
  );
});

test("fetches a new joke when button is clicked", async () => {
  render(<App />);
  const button = screen.getByText(/Get a New Joke/i);
  fireEvent.click(button);

  await waitFor(() =>
    expect(screen.getByText(/Why do programmers prefer dark mode?/i)).toBeInTheDocument()
  );
});
