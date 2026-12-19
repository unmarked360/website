import { SLOGAN } from "@/lib/site";

export const metadata = {
  title: "About",
  description: SLOGAN,
};

export default function AboutPage() {
  return (
    <main className="site-shell prose">
      <h1 className="article-title">About UNMARKED</h1>
      <p className="display" style={{ fontSize: "2rem" }}>
        {SLOGAN}
      </p>
      <p>
        UNMARKED is an independent football magazine at @unmarked360. It combines timely
        news with scouting, tactical analysis, football culture and original art. Even a
        short news item should leave the reader with one unexpected detail and a second
        story worth opening.
      </p>
      <h2>Editorial approach</h2>
      <p>
        Confirmed facts, sourced reports and the writer’s interpretation are kept apart.
        A transfer note can still explain which teammate gains room. All statistics in
        this edition are entered by editors.
      </p>
      <h2>Art process</h2>
      <p>
        Covers and inline figures are original editorial artwork: tactical lines,
        movement, texture and numerals. Headlines stay in live text so they can be
        edited, translated and read aloud. Editors replace artwork in the studio without
        touching code.
      </p>
      <h2>Sourcing</h2>
      <p>
        Stories list sources at the end. Numerical claims in structured blocks need a
        period and a source. Sample edition figures are labelled as illustrative.
      </p>
      <h2>Corrections</h2>
      <p>
        If a published story needs a correction, the note appears on the article with a
        meaningful update date. Write to the desk address in the footer.
      </p>
      <h2>Contact</h2>
      <p>
        Use the contact address in the footer when it is configured. Social links appear
        only when the publication has set them.
      </p>
    </main>
  );
}
