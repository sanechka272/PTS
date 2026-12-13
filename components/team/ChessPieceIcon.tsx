import type {ChessPiece} from '@/lib/team'
export default function ChessPieceIcon({piece}:{piece:ChessPiece}){
 return <img className={'pt-chess-reference pt-piece-'+piece} src={'/team/reference-'+piece+'.webp'} alt="" width={piece==='king'?295:220} height={piece==='king'?139:165} decoding="async" aria-hidden="true"/>
}
