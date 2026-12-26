import { ArrowRight } from "lucide-react";
import { articles } from "../content/articles";
function Photo({ n, label }: { n: number; label: string }) {
  return (
    <div role="img" aria-label={label} className={"photo photo" + n}>
      <div />
    </div>
  );
}
export function Blog({ openArticle }: { openArticle: (index: number) => void }) {
  return (
    <>
      <h2>From the blog</h2>
      <div className="articles">
        {articles.map((a, i) => (
          <button key={a.title} onClick={() => openArticle(i)}>
            <Photo n={a.image} label={a.category} />
            <div className="article-copy">
              <span>{a.category}</span>
              <h3>{a.title}</h3>
            </div>
            <ArrowRight size={18} />
          </button>
        ))}
      </div>
    </>
  );
}

export function Article({
  index,
  estimate,
  back,
}: {
  index: number;
  estimate: () => void;
  back: () => void;
}) {
  const article = articles[index];
  return (
    <article>
      <Photo n={article.image} label={article.category} />
      <span className="category">{article.category}</span>
      <h2>{article.title}</h2>
      {article.paragraphs.map(([title, body]) => (
        <div className="paragraph" key={title}>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
      ))}
      <button className="primary" onClick={estimate}>
        Calculate freight
      </button>
      <button className="secondary" onClick={back}>
        All articles
      </button>
    </article>
  );
}
