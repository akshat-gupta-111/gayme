# Gayme: plan

New characters, names, powers and story on a finished 3D fighting engine. In the first draft nothing old is cleaned up: each new character takes over the **logic** of the existing fighter whose attacks are most like theirs, and gets completely new **visuals**.

## Done
1. Newest engine: rollback netcode, quick match, live spectating, story mode, teammates.
2. Named Gayme, hosted on Vercel from a public GitHub repo.

## Next
3. Agree on the characters, the world and the story (see "Needed").
4. One character from start to finish, as the pattern for the others: model, portrait, poses, effects, texts.
5. The other characters, then their arenas.
6. The new storyline in `src/meta/stories.ts` and the title film.
7. Remove whatever old fighters are left. Balance: everybody wins 40 to 60%.

## Which logic fits which power
What each existing fighter *does*, without its theme. Choose by behaviour; the look is redone anyway.

| Take from | Force (beats Field) | Field (beats Frame) | Frame (beats Force) | Ultimate | Fits a character who |
| --- | --- | --- | --- | --- | --- |
| Gupta Ji | Three waves of shots, each stronger | Blast that homes in on where you stand | Triple stumble | Guardian that shields and dives | commands gadgets, drones or a pet |
| Newton | Charging rush, stronger with distance | Meteor from above | Lock in place | Huge single impact | is a bruiser or tank |
| Einstein | Three quick shots | Pull into a well | Slow time, step behind | Blast of light | controls time or gravity |
| Galileo | Swing that comes back | Two things dropped from above | Floor carries you closer | Four orbiting objects | uses a chain, hammer or flail |
| Raman | One high ray, one low ray | Whole-floor wave with safe spots | Vanish and reappear behind | Flood | is a ninja, or uses light or water |
| Archimedes | Long swing, strongest at the tip | Pool that throws you up | Off balance: moving makes you fall | Many focused beams | has a big weapon or uses water |
| Curie | One heavy shot, a guard stops it | Lingering area that keeps hurting | Halves your energy | Two delayed blasts | uses poison, fire or a curse |
| Tesla | Bolt out and back | Reels you in, throws you out | Hits in rhythm | Lightning storm | uses electricity or music |
| Noether | Stores your hits and returns them | Stronger the more they were hurt | Swaps places with you | Echoes the attacks you used | is a counter-fighter or mirror |
| Aryabhata | Arrow, strongest at middle range | Shadow falls on you, worst at its centre | Reverses your left and right | Giant rolling wheel | is an archer or marksman |
| Bhaskara | Rolling wheel that slows down | Ground pull, worse if you jump | Returns you to where you were caught | Swarm in four groups | throws discs, or commands a swarm |
| Sushruta | Hook that pulls you in | Smoke that hurts you and heals them | No strikes or guard for a moment | A rain of blades | is a healer, assassin or vampire |
| Patanjali | Blast, stronger after standing still | Three rings to jump over | Roots your feet | Eight equal hits | is a monk or a charge-up fighter |
| Hawking | Shot from the front, then from behind | Growing area that drags you in | Swaps sides and pulls you | Five faster and faster bursts | bends space or uses portals |
| Ramanujan | Four hits, each weaker | Centre first, then the ring | Weakens your hits | Storm of five hits | casts spells, cards or runes |
| Ravan | Blade that sharpens as it flies | Rises from under you | Blocks your powers for a while | Ten blows | is the final boss: grab, second form, giant |

## Needed for each character
- Name, one line about who they are, and what they look like (a picture helps)
- Three normal powers, one ultimate, one special move
- Where they fight
- If it is a real person: their consent to be in a public game
