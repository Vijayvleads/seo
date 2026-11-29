import Link from 'next/link';

export default function CompareTable({ id = 'compare-title' }: { id?: string }) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-labelledby={id}>
      <table className="compare">
        <caption>How the three kinds of search optimization differ. Time to impact shows typical ranges, not guarantees.</caption>
        <thead>
          <tr><td /><th scope="col"><Link href="/services/seo">SEO</Link></th><th scope="col"><Link href="/services/aeo">AEO</Link></th><th scope="col"><Link href="/services/geo">GEO</Link></th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">Where you appear</th><td>Google and Bing search results</td><td>Featured snippets, Google AI Overviews, voice assistants</td><td>ChatGPT, Perplexity, Gemini, Claude and Copilot answers</td></tr>
          <tr><th scope="row">What it rewards</th><td>Relevance, links and technical health</td><td>Direct answers under question headings, structured data</td><td>Consistent entity facts, citable data, third-party mentions</td></tr>
          <tr><th scope="row">Main metric</th><td>Rankings, organic traffic, conversions</td><td>Snippets and AI Overview citations owned</td><td>Brand mentions and citations across a set of buyer prompts</td></tr>
          <tr><th scope="row">Typical time to impact</th><td>3 to 6 months</td><td>4 to 12 weeks</td><td>2 to 6 months</td></tr>
        </tbody>
      </table>
    </div>
  );
}
