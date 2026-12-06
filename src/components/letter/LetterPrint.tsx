import { birthdayLetter } from "@/data/birthday";

/** The printed letter: paper-like, generous margins, minimal ink. */
export function LetterPrint() {
  const L = birthdayLetter;
  return (
    <article className="print-letter">
      <header className="print-letter-head">
        <p className="print-date">{L.date}</p>
        <p className="print-to">To {L.recipient}</p>
      </header>
      <h1 className="print-title">{L.heading}</h1>
      <p className="print-salutation">{L.salutation}</p>
      {L.paragraphs.map((p, i) => (
        <p key={i} className="print-p">
          {p}
        </p>
      ))}
      <footer className="print-sign">
        <p>{L.signoff}</p>
        <p className="print-name">{L.name}</p>
      </footer>
      <p className="print-ornament">✦</p>
    </article>
  );
}
