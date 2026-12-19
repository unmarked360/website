import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleImage } from "@/components/media/article-image";
import { EditionState } from "@/components/status/edition-state";
import { StoryCard } from "@/components/story/story-card";
import { currentMode, getAuthor } from "@/lib/content";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getAuthor(slug);
  if (!data) return { title: "Author not found", robots: { index: false } };
  return {
    title: data.author.name,
    description: data.author.bio,
    alternates: { canonical: `/author/${data.author.slug}` },
  };
}

export default async function AuthorPage({ params }: Props) {
  const mode = currentMode();
  if (mode === "setup" || mode === "unpublished") {
    return <EditionState mode={mode} />;
  }
  const { slug } = await params;
  const data = await getAuthor(slug);
  if (!data) notFound();

  return (
    <main className="site-shell">
      <h1 className="article-title">{data.author.name}</h1>
      {data.author.photo ? (
        <div style={{ maxWidth: 240 }}>
          <ArticleImage image={data.author.photo} sizes="240px" />
        </div>
      ) : null}
      <p>{data.author.bio}</p>
      {data.author.links.length > 0 ? (
        <ul>
          {data.author.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} rel="noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      <h2 className="section-title">Published work</h2>
      {data.articles.length === 0 ? (
        <p>No published stories yet.</p>
      ) : (
        data.articles.map((article) => <StoryCard key={article.id} article={article} />)
      )}
    </main>
  );
}
