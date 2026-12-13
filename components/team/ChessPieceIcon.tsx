import type {ChessPiece} from '@/lib/team'

// Original scalable monochrome vector silhouettes. No external font or image requests.
export default function ChessPieceIcon({piece}:{piece:ChessPiece}){
 const bodies:Record<ChessPiece,React.ReactNode>={
  king:<><path d="M55 9h10v13h13v10H65v13H55V32H42V22h13z"/><path d="M42 45c-16-13-31 1-23 17l18 26h46l18-26c8-16-7-30-23-17l-18 19z"/><path d="M38 88h44l8 10H30z"/></>,
  queen:<><circle cx="15" cy="25" r="6"/><circle cx="37" cy="15" r="6"/><circle cx="60" cy="10" r="6"/><circle cx="83" cy="15" r="6"/><circle cx="105" cy="25" r="6"/><path d="m15 34 18 49h54l18-49-25 22-1-32-19 30-19-30-1 32z"/><path d="M33 84h54l5 14H28z"/></>,
  rook:<><path d="M27 14h15v14h11V14h14v14h11V14h15v31l-13 11v28H40V56L27 45z"/><path d="M37 84h46l9 14H28z"/><path d="M31 42h58" fill="none" stroke="#b0b0b0" strokeWidth="3"/></>,
  knight:<><path d="M43 14 51 28 67 17l-1 12c25 4 38 27 32 55H48c1-15 8-23 20-31l-16 5-13 10-20-13 19-25z"/><path d="M47 84h50l-4 14H28z"/><circle cx="49" cy="39" r="3.5" fill="#b0b0b0"/><path d="m23 53 12 3" fill="none" stroke="#b0b0b0" strokeWidth="3" strokeLinecap="round"/></>,
  bishop:<><circle cx="60" cy="13" r="7"/><path d="M60 23c-20 15-29 30-25 42 3 10 12 16 25 16s22-6 25-16c4-12-5-27-25-42z"/><path d="m56 34 17 25" fill="none" stroke="#b0b0b0" strokeWidth="5" strokeLinecap="round"/><path d="M43 79h34l12 19H31z"/></>,
  pawn:<><circle cx="60" cy="32" r="22"/><path d="M43 53h34l-5 16c0 10 7 19 17 29H31c10-10 17-19 17-29z"/></>,
 }
 return <svg className="pt-chess-icon" viewBox="0 0 120 128" fill="currentColor" aria-hidden="true" focusable="false">{bodies[piece]}<path d="M29 96h62l9 10v8H20v-8z"/><rect x="16" y="116" width="88" height="6" rx="2"/><path d="M29 104h62" stroke="#b0b0b0" strokeWidth="2.5" strokeLinecap="round" opacity=".65"/></svg>
}
