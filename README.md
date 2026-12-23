# FlintSyntax — Next.js app

Approved HTML hero ported exactly (same CSS/assets in `src/app/hero.css` + `public/assets/`),
plus data-driven marquee / services / selected work sections.

## Dynamic data — ek hi file
Saara content `src/data/site-data.json` mein hai. Components arrays par map karte hain:
- `hero.cards` mein ek object add karo → naya glass card + black-card entry khud ban jayega (icon: target/chat/layers/nodes)
- `hero.stats`, `nav` — entry add = item add
- `logos` — client logo naam add karo, marquee khud lambi ho jayegi (abhi placeholder names hain)
- `services` — naya object = nayi service row, `items` mein naam add = naya chip
- `work` — naya object = naya project card
Code chhedne ki zaroorat nahi, sirf JSON values badlo.

## Run
npm install && npm run dev   (build: npm run build)

## Notes
- Strike Flint effect component: `src/components/StrikeFlintButton.tsx` (saved, design mein force nahi kiya)
- 320px burger fix hero.css ke end mein hai (22.49em se neeche contents fluid-shrink)
- Admin panel/database abhi nahi — pehle designing, JSON baad mein admin se replace hoga
