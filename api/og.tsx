import { ImageResponse } from '@vercel/og';

export const config = { runtime: 'edge' };

type Node = {
  type: string;
  props: { style: Record<string, string | number>; children?: Node[] | string };
};

const div = (style: Record<string, string | number>, children: Node[] | string): Node => ({
  type: 'div',
  props: { style, children },
});

export default function handler() {
  const tree = div(
    {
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
    },
    [
      div(
        { fontSize: 30, letterSpacing: 3, color: '#b8b0a2', fontWeight: 700 },
        'PRAIA GRANDE · SP — OPERAÇÃO → PRODUTO',
      ),
      div({ fontSize: 104, fontWeight: 800, marginTop: 36 }, 'Heitor Delfino'),
      div(
        { fontSize: 46, lineHeight: 1.3, marginTop: 28, maxWidth: 920 },
        'Gestão de operação, produto e soluções com IA como método.',
      ),
      div(
        { fontSize: 32, fontWeight: 700, color: '#e05a4a', marginTop: 44 },
        'ERP/PDV · Implantação · Automação',
      ),
    ],
  );

  return new ImageResponse(tree as never, { width: 1200, height: 630 });
}
