export const metadata={title:'Джерела ілюстрацій'}
const sources=[
 ['David — Statens Museum for Kunst, CC0','Michelangelo Buonarroti, Hoved fra statuen af David, , KAS2232, Statens Museum for Kunst.jpg'],
 ['Portrait Bust of a Woman — Art Institute of Chicago, CC0','Portrait Bust of a Woman - side (Chicago Art Institute 2002.11).jpg'],
 ['Hiker descending from the Aiguillette du Brévent — Stephan Sprinz, CC BY 4.0','Hiker descending from the Aiguillette du Brévent.jpg'],
 ['Never Say Never — Holly Mandarich, CC0','Never Say Never (Unsplash).jpg'],
 ['Solar panels on the edge of farm — Wikimedia Commons, CC0','Solar panels on the edge of farm.jpg']
]
export default function Credits(){return <section className="detail"><h1>ART<span className="dot">.</span></h1><p>Джерела фотографій, використаних для стилізованих ілюстрацій. Матеріали обрізано, переведено в монохром та адаптовано для композицій. Вони не є фотографіями клієнтів.</p>{sources.map(([label,file])=><p key={file} style={{marginTop:24}}><a className="text-link" href={'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replaceAll(' ','_'))} target="_blank" rel="noreferrer">{label} ↗</a></p>)}<p style={{marginTop:24}}><a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a></p></section>}
