THE LEARNING VILLAGE — COMMUNITY PROTOTYPE v0.4.0

DEPLOYMENT (GitHub Pages)
1. Extract this ZIP. It contains a folder named v040.
2. Open https://github.com/kendrytr/learning-village-world and choose the branch that publishes the current GitHub Pages site.
3. Upload the entire v040 folder, retaining its internal files and assets folder, to the root of the publishing directory (usually the repository root). Do not replace the existing root index.html or sw.js.
4. Commit the changes. After GitHub Pages publishes them, open:
   https://kendrytr.github.io/learning-village-world/v040/
5. The original game remains at https://kendrytr.github.io/learning-village-world/.

FEATURES
- Approved scene backgrounds, optimized WebP assets; a few prior images serve as provisional locations.
- First-person, 2D point-and-click travel via map, directional buttons, and arrow keys; horizontal scroll/panning on suitable wide views.
- Morning bell, bottom dialogue, browser speech, optional prior instrumental music.
- Complete first day: four short learning areas, letter counting, three deliveries, map keepsake and an end-of-day closing.
- Woodland deer observation -> reading room research -> permanent journal entry and question.
- Local save, practice menu, parent summary, confirmed restart and erase controls.
- PWA manifest and scoped service worker; offline/install behavior requires testing on the deployed site.

LIMITATIONS
- Only Day 1 is implemented. Bakery, shop and woodworking missions on subsequent days are not implemented yet. Other locations are exploratory.
- Current map is a simplified illustrated destination selector. Street movement is discrete scene-to-scene, not a continuous walking simulation. There is no 360-degree panning or lip animation.
- Cottage exterior is the approved wide image with garden and henhouse visible; a separate matching street-facing exterior and backyard are pending. Some street and school exterior art is provisional. Villagers have named dialogue but no custom portraits yet.
- Storybook reuses world images; letter tiles and certain learning choices are simplified. Audio is browser-dependent; individual consonant phoneme quality and actual audio on mobile need manual verification. The bell has an automatic timer and a manual fallback.
- The profile data is separate from the earlier prototype; no migration or deletion of older data.

TEST REPORT
JavaScript syntax checked with Node. Tested actual DOM interactions in Chromium with a 390x760 mobile-sized viewport by loading HTML/CSS/JS directly and substituting in-memory localStorage; browser navigation to local and synthetic HTTP URLs was blocked by the execution environment. The test completed all four lessons, all three letters, a wrong-recipient retry, end of day, deer research and both reset paths without JavaScript page errors. This is not a test of live deployment, actual localStorage reload, imagery loading, sound output, or service-worker installation. Those need manual testing after deployment.
