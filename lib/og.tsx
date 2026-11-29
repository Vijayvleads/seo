import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const ogSize = { width: 1200, height: 630 };

export async function renderOg({ kicker, title, subtitle, portrait = false }: { kicker: string; title: string; subtitle: string; portrait?: boolean }) {
  const root = process.cwd();
  const [heavy, regular, logo, photo] = await Promise.all([
    readFile(join(root, 'assets/fonts/archivo-heavy.ttf')),
    readFile(join(root, 'assets/fonts/archivo-regular.ttf')),
    readFile(join(root, 'public/brand/vleads-logo-reverse.svg')),
    portrait ? readFile(join(root, 'public/images/vijay-kumar-bengaluru.jpg')) : Promise.resolve(null),
  ]);
  const logoSrc = `data:image/svg+xml;base64,${logo.toString('base64')}`;
  const photoSrc = photo ? `data:image/jpeg;base64,${photo.toString('base64')}` : null;
  const size = title.length > 34 ? 66 : 84;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#172030', color: '#F4F5F6', padding: '60px 68px', fontFamily: 'Archivo' }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={240} height={60} alt="" style={{ objectFit: 'contain', objectPosition: 'left' }} />
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: photoSrc ? 700 : 1040 }}>
            <div style={{ fontSize: 28, color: '#E2AA45', fontWeight: 500, marginBottom: 18 }}>{kicker}</div>
            <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.0, letterSpacing: -2 }}>{title}</div>
            <div style={{ fontSize: 30, color: 'rgba(244,245,246,.78)', fontWeight: 500, marginTop: 24, lineHeight: 1.3 }}>{subtitle}</div>
          </div>
        </div>
        {photoSrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photoSrc} width={340} height={425} alt="" style={{ borderRadius: 36, objectFit: 'cover', alignSelf: 'center', marginLeft: 40 }} />
        )}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Archivo', data: heavy, weight: 800, style: 'normal' },
        { name: 'Archivo', data: regular, weight: 500, style: 'normal' },
      ],
    }
  );
}
