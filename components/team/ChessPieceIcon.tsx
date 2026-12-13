import type {ChessPiece} from '@/lib/team'
export default function ChessPieceIcon({piece}:{piece:ChessPiece}){
 return <img className={'pt-chess-render pt-piece-'+piece} src={piece==='king'?'/brand/king-isolated.webp':'/team/piece-'+piece+'.svg'} alt="" width={220} height={334} decoding="async" aria-hidden="true"/>
}
