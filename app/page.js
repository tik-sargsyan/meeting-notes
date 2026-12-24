"use client";

import { useRef, useState } from "react";
import meetings from "../data/mock.json";
import { findActionItems, NO_OWNER, parseLine } from "../lib/parse";

export default function Page() {
  const [notes, setNotes] = useState("");
  const [groups, setGroups] = useState(null); // null = not run yet
  const boardTitle = useRef(null);

  function changeNotes(text) {
    setNotes(text);
    setGroups(null); // old results no longer match the notes
  }

  function handleSubmit(event) {
    event.preventDefault();
    setGroups(findActionItems(notes));
    boardTitle.current.focus();
  }

  return (
    <main className="page">
      <header className="intro">
        <h1>Who does what after this meeting?</h1>
        <p>Paste your notes. Get the action items, sorted by owner.</p>
      </header>

      <div className="samples" role="group" aria-labelledby="samples-label">
        <p id="samples-label" className="label">Sample meetings</p>
        <div className="samples__list">
          {meetings.map((meeting) => (
            <button
              key={meeting.id}
              type="button"
              className="btn btn--ghost"
              aria-pressed={notes === meeting.notes}
              onClick={() => changeNotes(meeting.notes)}
            >
              {meeting.title}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="notes">
        <label htmlFor="notes" className="label">Meeting notes</label>
        <div className="sheet">
          {groups && <HighlightedLines notes={notes} />}
          <textarea
            id="notes"
            className="input"
            value={notes}
            onChange={(event) => changeNotes(event.target.value)}
            placeholder="Paste your notes here, or pick a sample meeting."
            aria-describedby="notes-help"
          />
          {/* Invisible copy of the text: it makes the sheet as tall as the notes. */}
          <div className="sheet__copy" aria-hidden="true">{notes + "\n"}</div>
        </div>
        <div className="notes__actions">
          <button className="btn">Find action items</button>
          <p id="notes-help" className="help">Your notes stay in this browser. A refresh clears them.</p>
        </div>
      </form>

      <section className="board" aria-labelledby="board-title">
        <div className="board__content">
          <h2 id="board-title" ref={boardTitle} tabIndex={-1}>{boardHeading(groups)}</h2>
          {groups?.length ? <Owners groups={groups} /> : <Formats />}
        </div>
      </section>
    </main>
  );
}

function boardHeading(groups) {
  if (groups === null) return "Action items";
  const count = groups.flatMap((group) => group.tasks).length;
  if (count === 0) return "No action items found";
  return count === 1 ? "1 action item" : `${count} action items`;
}

// Sits behind the textarea and draws the pen strokes on the action lines.
function HighlightedLines({ notes }) {
  return (
    <div className="sheet__copy" aria-hidden="true">
      {notes.split("\n").map((line, index) => {
        const item = parseLine(line);
        return (
          <div key={index}>
            {item ? <mark data-missing={item.owner === NO_OWNER}>{line}</mark> : line || "\u200b"}
          </div>
        );
      })}
    </div>
  );
}

function capitalize(text) {
  return text[0].toUpperCase() + text.slice(1);
}

function Owners({ groups }) {
  return groups.map(({ owner, tasks }) => (
    <article key={owner} className="owner">
      <h3><mark data-missing={owner === NO_OWNER}>{owner}</mark></h3>
      <ul>
        {tasks.map((task, index) => <li key={index}>{capitalize(task)}</li>)}
      </ul>
    </article>
  ));
}

function Formats() {
  return (
    <div className="formats">
      <p>Start a line with @ and a name. Use TODO: when nobody owns it yet.</p>
      <ul>
        <li><mark>@Ani</mark> send the pricing draft by Friday</li>
        <li><mark data-missing="true">TODO:</mark> book the user interviews</li>
      </ul>
    </div>
  );
}
