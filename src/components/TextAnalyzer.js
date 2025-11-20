import React, { useState } from "react";

// TextAnalyzer component analyzes input text for sentence count and word frequency
export default function TextAnalyzer() {
  // State variables to hold the input text, sentence count, and word frequency
  const [text, setText] = useState("");
  const [sentenceCount, setSentenceCount] = useState(0);
  const [wordFreq, setWordFreq] = useState({});

  // Function to analyze the text input
  function analyze() {
    // Trim whitespace and check for empty input
    const trimmed = text.trim();

    // If input is empty, reset counts and return
    if (trimmed === "") {
      setSentenceCount(0);
      setWordFreq({});
      return;
    }

    // Split text into sentences based on periods and count them
    const sentences = trimmed
      .split(".")
      // use map to trim each sentence
      .map((s) => s.trim())
      // use filter to exclude empty sentences
      .filter((s) => s.length > 0);
    setSentenceCount(sentences.length);

    // Process text to calculate word frequency
    const cleaned = trimmed
      // Replace curly quotes with straight quotes
      // u2018: left single quote, u2019: right single quote
      // u201C: left double quote, u201D: right double quote
      .replace(/[\u2018\u2019\u201C\u201D]/g, "'")
      // Remove punctuation except for apostrophes, spaces, and hyphens
      .replace(/[^a-zA-Z0-9'\s-]/g, " ");

    // Split cleaned text into words, convert to lowercase, and filter out empty strings
    const words = cleaned
      // split by whitespace
      .split(/\s+/)
      // convert each word to lowercase
      .map((w) => w.toLowerCase())
      .filter((w) => w.length > 0);

    const freq = {};

    // Count occurrences of each word
    words.forEach((w) => {
      freq[w] = (freq[w] || 0) + 1;
    });
    setWordFreq(freq);
  }

  // Function to reset all input and analysis results
  function resetAll() {
    setText("");
    setSentenceCount(0);
    setWordFreq({});
  }

  // Render the analysis component UI
  return (
    <div
      style={{
        maxWidth: 800,
        margin: "20px auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Text Analyzer</h1>
      <label htmlFor="textInput">Enter text below:</label>
      <textarea
        id="textInput"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={8}
        style={{ width: "100%", padding: 10, fontSize: 16, marginTop: 8 }}
        placeholder="Type or paste your text here..."
      />
      <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
        <button
          onClick={analyze}
          style={{ padding: "8px 12px", cursor: "pointer" }}
        >
          Submit
        </button>
        <button
          onClick={resetAll}
          style={{ padding: "8px 12px", cursor: "pointer" }}
        >
          Reset
        </button>
      </div>

      <div style={{ marginTop: 20 }}>
        <h2>Analysis Report</h2>
        <p>
          <strong>Total sentences (split by period "."):</strong>{" "}
          {sentenceCount}
        </p>

        <div>
          <strong>Word frequency:</strong>
          {Object.keys(wordFreq).length === 0 ? (
            <p>No words to display.</p>
          ) : (
            <table
              style={{
                borderCollapse: "collapse",
                width: "100%",
                marginTop: 8,
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: "left",
                      borderBottom: "1px solid #ddd",
                      padding: 6,
                    }}
                  >
                    Word
                  </th>
                  <th
                    style={{
                      textAlign: "right",
                      borderBottom: "1px solid #ddd",
                      padding: 6,
                    }}
                  >
                    Count
                  </th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(wordFreq)
                  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
                  .map(([w, c]) => (
                    <tr key={w}>
                      <td
                        style={{
                          padding: 6,
                          borderBottom: "1px solid #f3f3f3",
                        }}
                      >
                        {w}
                      </td>
                      <td
                        style={{
                          padding: 6,
                          textAlign: "right",
                          borderBottom: "1px solid #f3f3f3",
                        }}
                      >
                        {c}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
