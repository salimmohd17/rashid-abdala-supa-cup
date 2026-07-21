export const ArticleBody = ({ content }) => {
  return (
    <section className="prose prose-lg mt-12 max-w-none text-slate-700">

      {content
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

    </section>
  );
};