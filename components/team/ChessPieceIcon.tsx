import type {ChessPiece} from '@/lib/team'
const pieceIndex:Record<ChessPiece,number>={king:0,queen:1,rook:2,knight:3,bishop:4,pawn:5}
// Render one frame of the generated chess artwork; no icon font or external requests.
export default function ChessPieceIcon({piece}:{piece:ChessPiece}){
 return <svg className="pt-chess-render" viewBox="0 0 108 116" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" overflow="hidden"><image href="/team/chess-metal-renders.webp" x={-108*pieceIndex[piece]} y="0" width="648" height="116" preserveAspectRatio="none"/></svg>
}
