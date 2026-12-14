import React, { useState } from "react";

export default function VivaPractice() {
  const [subject, setSubject] = useState("Data Structures & Algorithms");
  const [question, setQuestion] = useState("Explain BST vs B+ Tree.");
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleEvaluate = async () => {
    if (!transcript.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/viva/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          question,
          transcript,
          durationSec: 45,
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Evaluation failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">TalkSmart AI — Virtual Viva</h1>

      <label className="block mb-1 font-medium">Subject Domain</label>
      <select
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      >
        <option>Data Structures & Algorithms</option>
        <option>Web Dev & MERN Architecture</option>
        <option>Database Management (DBMS)</option>
        <option>Operating Systems & Concurrency</option>
        <option>Computer Networks & Protocols</option>
        <option>OOP & Core Java / Python</option>
      </select>

      <p className="mb-2 font-medium">Question: {question}</p>

      <textarea
        rows={5}
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
        placeholder="Speak or type your viva answer here..."
        className="border p-3 rounded w-full mb-4"
      />

      <button
        onClick={handleEvaluate}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? "Evaluating..." : "Submit Answer"}
      </button>

      {result && (
        <div className="mt-6 border p-4 rounded bg-gray-50">
          <p><strong>Score:</strong> {result.score}/100</p>
          <p><strong>Pace:</strong> {result.wpm} WPM</p>
          <p><strong>Filler Words:</strong> {result.fillerCount}</p>
          <p><strong>Feedback:</strong> {result.feedback}</p>
        </div>
      )}
    </div>
  );
}
