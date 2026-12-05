"use client";

import { useState } from "react";
import { CHALLENGES } from "@/lib/challenges";

export function ChallengeMachine() {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const challenge = CHALLENGES[index];

  function next() {
    setIndex((value) => {
      const offset = 1 + Math.floor(Math.random() * (CHALLENGES.length - 1));
      return (value + offset) % CHALLENGES.length;
    });
    setDone(false);
  }

  return (
    <div className="challenge">
      <p className="challenge__place">{challenge.place}</p>
      <h2>{challenge.task}</h2>
      <p>{challenge.hint}</p>
      <div className="challenge__actions">
        <button type="button" onClick={() => setDone((value) => !value)}>
          {done ? "Completed" : "Mark complete"}
        </button>
        <button type="button" onClick={next}>Another challenge</button>
      </div>
    </div>
  );
}
