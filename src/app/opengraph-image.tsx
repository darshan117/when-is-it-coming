import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'When Is It Coming?';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#f6f0e6',
          color: '#1c1712',
          padding: 72,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#c98412',
              color: '#1c1406',
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            WI
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 28, letterSpacing: 4 }}>WHEN IS IT COMING?</div>
            <div style={{ fontSize: 18, color: '#6d6358', letterSpacing: 3 }}>EXPANSION TRACKER</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 700 }}>
            See what is already nearby, and what is still on the way.
          </div>
          <div style={{ fontSize: 28, color: '#6d6358' }}>
            Share a dated opening, or a menu that changes by country.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
