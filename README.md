# PTS Cooperation

Next.js 15 App Router, React 19, GSAP 3.13+, ScrollTrigger, SplitText, @gsap/react, Lenis. No Framer Motion.

## Local setup
```sh
npm install
npm run typecheck
npm run build
npm run dev
```

Cloudflare: `npm run preview` / `npm run deploy` using OpenNext.

## Frame assets
The repository starts with original SVG fallback posters (not photographic production artwork). No real motion footage was provided. The canvas remains transparent until a valid manifest exists and a frame loads; scrolling still works. Generate 120 desktop hero frames / 90 case and flag frames and 60 mobile frames with:
```sh
bash scripts/make-frames.sh king.mp4 hero-king
bash scripts/make-frames.sh pawn.mp4 cases-pawn
bash scripts/make-frames.sh flag.mp4 flag-wave
```
Requires ffmpeg and ffprobe. Commit generated WebP assets and manifests. Replace SVGs with final approved artwork and posters. Verify first frame alignment and pin timing.

## Verification
Run typecheck/build, test navigation/back/forward, reduced motion, resize, no-JS, ScrollTrigger counts after route changes, and Lighthouse mobile. No score is claimed without measurements. Confirm case metrics, project URLs and contact information before launch. The page transition is mounted in the persistent layout so it survives app/template remounts.

## Generated editorial artwork
`npm run prepare:art` generates 480 WebP frames and project imagery, using freely licensed photographic sources where accessible and local illustrations otherwise. The art is an approximation of the reference, not the original photographic artwork or captured video. The build generates assets locally; the deployed Worker does not request Wikimedia at runtime. Source credits are on /credits. Original footage can replace these procedural compositions using the existing ffmpeg script. The Cloudflare build command must run OpenNext and invoke the package build script.