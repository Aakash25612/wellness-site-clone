

## Plan: Add Team Photos and New Members

### Summary
Add photos for 6 existing team members, add 2 new team members (Jason Hymes and Barbara C. Pavlo), and update Tina Aghai's bio.

### Photo Assignments (Existing Members)
1. **Jordan Aronoff** — WhatsApp_Image_2026-04-09_at_01.44.03_1.jpeg
2. **Tina Aghai** — WhatsApp_Image_2026-04-09_at_01.44.03_2.jpeg
3. **Joe Stabley** — WhatsApp_Image_2026-04-09_at_01.44.03_3.jpeg
4. **Jonathan Chia** — WhatsApp_Image_2026-04-09_at_01.44.03.jpeg
5. **Raul Alarcon** — WhatsApp_Image_2026-04-09_at_01.44.05.jpeg
6. **Ish Ververa** — image-17.png

### New Team Members
7. **Jason Hymes, M.D., MPH, FAPCM, FASAM, QME** (image-15.png) — Added to the **Medical Director** subsection of the Clinical Team. Harvard-trained board-certified physician with 40+ years in addiction and pain medicine. Serves as Medical Director providing oversight of withdrawal management and complex medical care.

8. **Barbara C. Pavlo, Ph.D.** (image-16.png) — Added as a new subsection or under **Trauma and Addiction Counselors** in the Clinical Team. Licensed clinical psychologist with 25+ years experience, LAPD police psychologist since 2006, co-author of The Blue Morale Project.

### Bio Update
- **Tina Aghai**: Replace "Information coming soon" with the provided bio about her work as an addiction specialist using insight-oriented, skills-based approach.

### Technical Steps

1. **Copy 8 images** to `src/assets/team/` with appropriate names (jordan-aronoff.png, tina-aghai.png, joe-stabley.png, jonathan-chia.png, raul-alarcon.png, ish-ververa.png, jason-hymes.png, barbara-pavlo.png)

2. **Update `src/pages/OurTeam.tsx`**:
   - Add 8 new image imports
   - Add `image` property to Jordan Aronoff, Tina Aghai, Joe Stabley, Jonathan Chia, Raul Alarcon, and Ish Ververa entries
   - Add Jason Hymes entry to the Medical Director subsection
   - Add Barbara C. Pavlo entry (likely as a new "Clinical Psychologist" subsection or within an appropriate existing subsection)
   - Update Tina Aghai's bio text

3. **Update `src/components/TeamSection.tsx`**:
   - Add image imports for Jonathan Chia and Ish Ververa (if they appear in this component too)
   - Add `image` property to their entries

