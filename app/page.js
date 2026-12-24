"use client";

import { useRef, useState } from "react";
import meetings from "../data/mock.json";
import { findActionItems, NO_OWNER } from "../lib/parse";

export default function Page() {
  const [notes, setNotes] = useState("");
  const [groups, setGroups] = useState(null); // null = not run yet
  const resultHeading = useRef(null);

  function changeNotes(text) {
    setNotes(text);
    setGroups(null); // old results no longer match the notes
  }

  function handleSubmit(event) {
    event.preventDefault();
    setGroups(findActionItems(notes));
    resultHeading.current.focus();
  }

  return (
    <main className="page">
      <header className="intro">
        <h1>Who does what after this meeting?</h1>
        <p>Paste your notes. Get the action items, sorted by owner.</p>
      </header>

      <div className="workspace">
        <form onSubmit={handleSubmit} className="stack">
          <div className="stack-tight" role="group" aria-labelledby="samples-label">
            <p id="samples-label" className="label">Try a sample meeting</p>
            <div className="samples">
              {meetings.map((meeting) => (
                <button
                  key={meeting.id}
                  type="button"
                  className="btn btn--secondary"
                  aria-pressed={notes === meeting.notes}
                  onClick={() => changeNotes(meeting.notes)}
                >
                  {meeting.title}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="notes">Meeting notes</label>
            <textarea
              id="notes"
              className="input notes"
              value={notes}
              onChange={(event) => changeNotes(event.target.value)}
              placeholder={"@Ani send the pricing draft by Friday\nTODO: book the user interviews"}
              aria-describedby="notes-help"
            />
            <p id="notes-help" className="help">
              Your notes stay in this browser. A refresh clears them.
            </p>
          </div>

          <button className="btn submit">Find action items</button>
        </form>

        <section aria-labelledby="results-title" className="stack">
          <h2 id="results-title" ref={resultHeading} tabIndex={-1}>Action items</h2>
          <Results groups={groups} />
        </section>
      </div>
    </main>
  );
}

function Results({ groups }) {
  if (groups === null) {
    return <p className="help">Pick a sample or paste notes, then click Find action items.</p>;
  }

  if (groups.length === 0) {
    return (
      <div className="alert">
        <div>
          <p className="alert__title">No action items found</p>
          <p>Start a line with a name or with TODO:</p>
          <ul>
            <li><code>@Ani send the pricing draft by Friday</code></li>
            <li><code>TODO: book the user interviews</code></li>
          </ul>
        </div>
      </div>
    );
  }

  return groups.map(({ owner, tasks }) => (
    <article key={owner} className="owner">
      <h3>
        <mark className={owner === NO_OWNER ? "mark-missing" : undefined}>{owner}</mark>
      </h3>
      <ul>
        {tasks.map((task, index) => <li key={index}>{task}</li>)}
      </ul>
    </article>
  ));
}
