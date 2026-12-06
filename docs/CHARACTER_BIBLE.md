# Character Bible & Design System

All characters are drawn by one component: `src/components/illustrations/Character.tsx`.
Change a value there and it updates in every scene.

## Shared rules
- Original, soft 2D anime-inspired style: large expressive eyes with two highlights, simple nose line, soft blush for shy and happy expressions.
- The same face shape, eye shape, hair and skin tone at every age. Ages are shown through body proportion (school 0.8×, college 0.95×, adult 1×) and through hair and outfits.
- School-age versions are innocent and age-appropriate: uniforms, braids, no adult styling.
- Expressions: `neutral`, `happy`, `shy`, `laugh`, `thoughtful`, `emotional`, `closed`.
- Poses: `stand`, `hold`, `wave`, `cheer`, `phone`, `hide`, `reach`, `wrestle`, `rest`, plus `seated="floor"` and `facing="back"`.

## Bhavishya
| | |
|---|---|
| Skin | Warm medium brown `#bf825c` (shade `#a26948`) — a touch deeper than Arjun's |
| Eyes | Dark brown `#4a2b1c`, softly arched brows, small flick at the outer lash |
| Hair | Long, straight, dark black (`#1b1626`, blue-violet shine), soft side part sweeping right, strands framing the face, falling past the shoulders |
| Smile | Warm and recognisable; `happy` is her default |
| Jewellery (adult) | Small gold earrings, delicate gold necklace with a round pendant |
| School | Twin braids with white ribbons, white shirt, navy pinafore |
| Outfits | `school`, `college` (lavender kurta), `casual` (muted rose top), `white` (sleeveless white button-front with wooden buttons, from the reference), `birthday` (soft lavender dress), `coat` (camel coat for Melbourne), `home` |
| Personality | Reserved and quiet at school, shy when showing affection, warm, intelligent, focused, independent, quietly playful |

## Arjun
| | |
|---|---|
| Skin | Warm medium brown `#c98f69` (shade `#ab7351`) — subtly lighter than Bhavishya's; never whitened or exaggerated |
| Eyes | Dark brown, thick dark brows |
| Hair | Thick, black, voluminous, swept up and slightly to the side (adult). Shorter and simpler at school. |
| Face | Soft, slightly rounded jaw. Light moustache and subtle stubble (adult; faint at college; none at school). |
| Outfits | `school` (white shirt, navy trousers), `college` (blue shirt), `casual` (navy tee), `black-polo`, `maroon-polo`, `shirt` (light blue, present day), `home` |
| Rule | The complexion difference is subtle and natural. |
| Personality | Playful, a little mischievous, shy around her, competitive at PT, supportive |

## Palette
| Token | Hex | Use |
|---|---|---|
| midnight-950 / 900 | `#070a1c` / `#0d1330` | Page background, night skies |
| navy | `#18224d` | Panels |
| lavender | `#b9a7e8` | Accents, kickers |
| violet-soft | `#8f7bd6` | Secondary accent |
| cream | `#fbf3e4` | Text, letters, notes |
| blush | `#f6d3dc` | Birthday highlights |
| champagne | `#e8c98f` | Primary buttons, gold details |
| rose-muted | `#c98a9b` | Hearts, emphasis |

## Typography
- Emotional headings: **Cormorant Garamond** (serif)
- Body: **Nunito** (sans)
- Letters and personal notes: **Caveat** (handwritten)
