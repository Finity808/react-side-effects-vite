function JokeDisplay({ joke, loading, error }) {
  return (
    <div className="joke-container">
      {loading && <p className="loading">Loading joke...</p>}
      {!loading && error && <p className="error">{error}</p>}
      {!loading && !error && <p className="joke">{joke}</p>}
    </div>
  )
}

export default JokeDisplay
