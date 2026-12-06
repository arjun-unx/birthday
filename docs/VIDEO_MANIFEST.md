# Video Asset Manifest — The Story of Us

No video-generation tool was available while building this site, so film mode currently uses the original vector scenes with camera moves. If you generate real clips later, use this list.

**Rules for every clip**

- Use the same character reference sheets for every shot (see `CHARACTER_BIBLE.md`). Bhavishya: warm medium-brown skin, long straight black hair with a soft side part, expressive dark-brown eyes, warm smile, small gold earrings and a round gold pendant (adult). Arjun: warm medium-brown skin a touch lighter than hers, thick voluminous black hair swept up and slightly to the side, dark-brown eyes, light moustache and stubble (adult only).
- School-age versions are innocent and age-appropriate (uniforms; her hair in two braids).
- No dialogue audio. The only quoted words are on the phone screen in Chapter 3: “I think we are in love.” — spelled exactly.
- Deliver MP4 (H.264) plus WebM (VP9), ≤ 4 MB each, with a poster frame (WebP).
- File naming: `public/film/<chapter>-<shot>.mp4`, e.g. `ch3-6.mp4`.

**Shared style:** Original hand-painted 2D anime feature-film style, soft cinematic lighting, gentle film grain, consistent with docs/CHARACTER_BIBLE.md. No real people, no photographs, no real landmarks. 16:9 (also export a 4:5 crop for phones), 6–8 seconds, slow camera move as listed, no on-screen text.

## Chapter 1 — Before We Knew What Was Coming
*School · 9th & 10th standard*

1. **`ch1-1`** · base scene `school-campus` · camera **pull** · subtitle: “Section A. Section C. The same school, the same tuition class.” · caption: Section A and Section C — the same school, two different worlds.
2. **`ch1-2`** · base scene `school-campus` · camera **pan-right** · subtitle: “You knew who I was. I didn't really know you yet.”

## Chapter 2 — The First Glances
*11th standard*

1. **`ch2-1`** · base scene `classroom` · camera **push** · subtitle: “You sat on the first bench. I sat on the floor — and kept looking your way.” · caption: You on the first bench. Me on the floor, looking your way.
2. **`ch2-2`** · base scene `pt-ground` · camera **pan-left** · subtitle: “Every goal during PT was secretly for one person.” · caption: Scoring during PT — and checking whether you noticed.
3. **`ch2-3`** · base scene `pt-ground` · camera **push** · subtitle: “And sometimes, you smiled.”

## Chapter 3 — The Words That Changed Everything
*26 January 2019 · Republic Day*

1. **`ch3-1`** · base scene `republic-stage` · camera **pull** · subtitle: “26 January 2019. Republic Day.” · caption: Republic Day. A decorated stage. The House Captain award.
2. **`ch3-2`** · base scene `republic-stage` · camera **push** · subtitle: “My name was called for the House Captain award.”
3. **`ch3-3`** · base scene `crowd-search` · camera **pan-right** · subtitle: “The whole school was cheering. I was looking for just one person.” · caption: The crowd applauding — and me searching it for you.
4. **`ch3-4`** · base scene `crowd-smile` · camera **push** · subtitle: “There you were. You hid your face — and smiled.” · caption: There you were. You hid your face, and smiled.
5. **`ch3-5`** · base scene `evening-phone` · camera **rise** · subtitle: “Later that evening, we were chatting from home…” · caption: That evening. A quiet room. A phone lights up.
6. **`ch3-6`** · base scene `phone-message` · camera **push** · subtitle: ““I think we are in love.””
7. **`ch3-7`** · base scene `two-rooms` · camera **pull** · subtitle: “Two rooms. Two people. The same smile.” · caption: Two rooms. Two people. The same smile.

## Chapter 4 — Little Moments and School Memories
*After the confession · 12th standard*

1. **`ch4-1`** · base scene `corridor-cheeks` · camera **push** · subtitle: “One day, you pinched my cheeks.” · caption: A school corridor, and one very cute cheek pinch.
2. **`ch4-2`** · base scene `study-apart` · camera **pan-left** · subtitle: “In 12th, we chose to focus — and kept chatting after school.” · caption: 12th standard: studying hard, chatting after school.
3. **`ch4-3`** · base scene `farewell` · camera **pull** · subtitle: “At farewell, our friends spun a bottle…” · caption: Farewell. A spinning bottle. The first time our hands met.
4. **`ch4-4`** · base scene `farewell` · camera **push** · subtitle: “…and for the first time, I touched your hand.”

## Chapter 5 — Different Cities, Same Feelings
*After 12th results*

1. **`ch5-1`** · base scene `two-cities` · camera **pan-right** · subtitle: “Chennai and Coimbatore. Two colleges, one road between them.” · caption: Two cities, one road between them.
2. **`ch5-2`** · base scene `two-cities` · camera **push** · subtitle: “We knew we wanted to keep choosing each other.”

## Chapter 6 — The COVID Years
*The COVID years*

1. **`ch6-1`** · base scene `covid-call` · camera **push** · subtitle: “Some days, we talked for twelve hours.” · caption: Two rooms, two glowing screens, and a clock that kept moving.
2. **`ch6-2`** · base scene `covid-call` · camera **pan-left** · subtitle: “Studies, assignments, life — we figured it out together.”

## Chapter 7 — Visits That Meant So Much
*College years*

1. **`ch7-1`** · base scene `secret-visit` · camera **pan-right** · subtitle: “A travel bag. A window seat. A city getting closer.” · caption: A window seat, and a city getting closer.
2. **`ch7-2`** · base scene `secret-visit` · camera **push** · subtitle: “And finally, the same place.”

## Chapter 8 — Two Different Dreams, One Relationship
*Your Master's · my first job*

1. **`ch8-1`** · base scene `australia` · camera **pan-left** · subtitle: “You moved to Australia for your Master's in Data Science.” · caption: A plane across the sky, and a new chapter that was entirely yours.
2. **`ch8-2`** · base scene `australia` · camera **push** · subtitle: “A new country — and you made it your own.”
3. **`ch8-3`** · base scene `same-moon` · camera **rise** · subtitle: “Different countries. Different clocks. The same moon.” · caption: Different countries. Different clocks. The same moon.

## Chapter 9 — When Our Families Found Out
*27 December 2025*

1. **`ch9-1`** · base scene `families` · camera **pull** · subtitle: “27 December 2025. Our families found out.” · caption: A long night, and a sunrise that took its time.
2. **`ch9-2`** · base scene `families` · camera **rise** · subtitle: “Six months of patience — and then, acceptance.”

## Chapter 10 — Today, and Everything Still Ahead
*Today · December 2026*

1. **`ch10-1`** · base scene `future-dream` · camera **push** · subtitle: “Almost eight years since January 26, 2019.” · caption: Not a memory yet. A dream we are walking towards.
2. **`ch10-2`** · base scene `future-dream` · camera **rise** · subtitle: “Not a memory yet — a future we're walking towards.”

## Integrating clips

Film mode (`src/components/story/StoryFilm.tsx`) currently renders `<Scene>` for each shot. To use video, add an optional `video` field to `StoryFrame` in `src/data/story.ts` and render a `<video muted playsInline preload="none" poster=…>` in place of the scene when it's set. Keep the SVG scene as the fallback.
