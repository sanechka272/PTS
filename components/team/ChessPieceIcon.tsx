import type {ChessPiece} from '@/lib/team'

// Original chess symbols from the first approved PTS team layout.
const symbols:Record<ChessPiece,string>={king:'♚',queen:'♛',rook:'♜',knight:'♞',bishop:'♝',pawn:'♟'}

export default function ChessPieceIcon({piece}:{piece:ChessPiece}){
 return <span className="pt-classic-chess-symbol" aria-hidden="true">{symbols[piece]}</span>
}
