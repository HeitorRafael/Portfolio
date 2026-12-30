import { ImageResponse } from '@vercel/og';

export const config = { runtime: 'edge' };

export default function handler() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          backgroundColor: '#0d0d0d',
          color: '#f2ede4',
          padding: '72px 88px',
          borderLeft: '18px solid #c0392b',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 3, color: '#b8b0a2', fontWeight: 700 }}>
          PRAIA GRANDE · SP — OPERAÇÃO → PRODUTO
        </div>
        <div style={{ fontSize: 104, fontWeight: 800, marginTop: 36 }}>Heitor Delfino</div>
        <div style={{ fontSize: 46, lineHeight: 1.3, marginTop: 28, maxWidth: 920 }}>
          Gestão de operação, produto e soluções com IA como método.
        </div>
        <div style={{ fontSize: 32, fontWeight: 700, color: '#e05a4a', marginTop: 44 }}>
          ERP/PDV · Implantação · Automação
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
