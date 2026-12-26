/**
 * Shows article text. It supports paragraphs, "## " headings and "- " lists.
 * The text is never inserted as HTML, so an article cannot run scripts.
 */
export default function ArticleBody({ text }) {
  const blocks = text.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  return blocks.map((block, index) => {
    if (block.startsWith('## ')) return <h2 key={index} className="mt-8 mb-2">{block.slice(3)}</h2>;
    if (block.startsWith('- ')) {
      return (
        <ul key={index} className="mb-4 list-disc space-y-1 pl-5">
          {block.split('\n').map((line) => <li key={line}>{line.replace(/^- /, '')}</li>)}
        </ul>
      );
    }
    return <p key={index} className="mb-4">{block}</p>;
  });
}
