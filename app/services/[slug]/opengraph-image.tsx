import { renderOg, ogSize } from '@/lib/og';
import { getService, services } from '@/lib/services';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'vleads service';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug)!;
  return renderOg({ kicker: s.fit, title: s.name, subtitle: s.answer.length > 120 ? s.answer.slice(0, 117).replace(/\s\S*$/, '') + '…' : s.answer });
}
