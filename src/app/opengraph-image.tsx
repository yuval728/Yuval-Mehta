import { ImageResponse } from 'next/og';
import { CONFIG } from '@/data/config';

export const alt = `${CONFIG.name} | ${CONFIG.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const stats = CONFIG.stats.slice(0, 3);

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#F5F3EE', color: '#161614' }}>
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 4, color: '#625E56' }}>
          {`${CONFIG.name.toUpperCase()}  /  ${CONFIG.title.toUpperCase()}`}
        </div>
        <div style={{ display: 'flex', fontSize: 76, lineHeight: 1.05, maxWidth: 1000, fontFamily: 'serif' }}>
          AI systems for regulated industries, with the evidence attached.
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', gap: 56 }}>
            {stats.map((s) => (
              <div key={s.label} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', fontSize: 56, color: '#C8452D', fontFamily: 'serif' }}>{s.value}</div>
                <div style={{ display: 'flex', fontSize: 20, color: '#625E56', maxWidth: 260 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', fontSize: 24, color: '#625E56' }}>yuvalmehta.vercel.app</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
