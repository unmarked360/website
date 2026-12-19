import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { ArticleImage } from "@/components/media/article-image";
import type {
  ArticleBodyBlock,
  BarComparison,
  InlineArt,
  PullQuote,
  ScoutingNote,
  StatCallout,
} from "@/lib/content/types";

function BarFigure({ value }: { value: BarComparison }) {
  const max = Math.max(...value.bars.map((bar) => bar.value), 1);
  return (
    <figure>
      <figcaption className="section-title" style={{ fontSize: "1.2rem" }}>
        {value.title}
      </figcaption>
      <div
        className="bar-chart"
        role="img"
        aria-label={`${value.title}. ${value.bars
          .map((bar) => `${bar.label}: ${bar.value} ${value.unit}`)
          .join(". ")}. Period: ${value.period}. Source: ${value.source}.`}
      >
        {value.bars.map((bar) => (
          <div className="bar-row" key={bar.label}>
            <div>
              <div className="meta">{bar.label}</div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${(bar.value / max) * 100}%` }}
                />
              </div>
            </div>
            <div className="meta">
              {bar.value} {value.unit}
            </div>
          </div>
        ))}
      </div>
      <table>
        <caption className="sr-only">{value.title} data table</caption>
        <thead>
          <tr>
            <th>Label</th>
            <th>{value.unit}</th>
          </tr>
        </thead>
        <tbody>
          {value.bars.map((bar) => (
            <tr key={bar.label}>
              <td>{bar.label}</td>
              <td>{bar.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="meta">
        Period: {value.period}. Source: {value.source}.
        {value.sampleSize ? ` Sample: ${value.sampleSize}.` : ""}
      </p>
    </figure>
  );
}

const components: PortableTextComponents = {
  types: {
    pullQuote: ({ value }: { value: PullQuote }) => (
      <blockquote className="display" style={{ fontSize: "1.8rem", fontWeight: 700 }}>
        {value.quote}
        {value.attribution ? (
          <footer className="meta">{value.attribution}</footer>
        ) : null}
      </blockquote>
    ),
    statCallout: ({ value }: { value: StatCallout }) => (
      <aside>
        <p className="stat-figure">{value.value}</p>
        <p className="meta">{value.unit}</p>
        <p>{value.interpretation}</p>
        <p className="meta">
          Period: {value.period}. Source: {value.source}.
          {value.sampleSize ? ` Sample: ${value.sampleSize}.` : ""}
        </p>
      </aside>
    ),
    barComparison: ({ value }: { value: BarComparison }) => <BarFigure value={value} />,
    inlineArt: ({ value }: { value: InlineArt }) => (
      <ArticleImage image={value.image} />
    ),
    scoutingNote: ({ value }: { value: ScoutingNote }) => (
      <aside>
        <h3 className="section-title" style={{ fontSize: "1.2rem" }}>
          {value.title}
        </h3>
        <p>{value.body}</p>
      </aside>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "#";
      return (
        <a href={href} rel="noreferrer">
          {children}
        </a>
      );
    },
  },
};

export function PortableBody({ value }: { value: ArticleBodyBlock[] }) {
  return (
    <div className="prose">
      <PortableText value={value} components={components} />
    </div>
  );
}
