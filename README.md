# The Learning Village · World prototype v0.1.8

See UPDATE-018.txt for installation, new features and test notes. This update preserves the original five guided kindergarten days and adds a persistent satchel, interior cottage, customizable treasure shelf, crafting, woodland collecting, and a daily kindness interaction.


A separate, early browser-game prototype. Upload the contents of this folder to a new GitHub repository named `learning-village-world`; enable Pages from the main branch root. Do not overwrite the existing learning-village repository.

## Try it
- Enter; swipe or drag horizontally to explore. Arrow buttons and arrow keys also work.
- Visit the shop; touch the seed packets or grain barrel to purchase seeds or hens. Six starter coins; the sample counting activity earns three more once.
- Return home; touch the soil to plant, water, or use the parent preview controls to advance growth. In ordinary play, sprouts appear after 1 day, buds after 3, flowers after 6. Simulated timing, not a real botanical claim.
- Buy hens; touch the yard to scatter feed and watch hens approach. Touch the coop to count eggs.
- State is stored on the current browser/device only.

## Architecture and scope
Native Canvas and ES modules, no external dependencies. This is a vertical slice, not yet a Phaser migration or a complete curriculum. The cottage and shop use the approved painted backgrounds; animals and plant overlays are procedural temporary artwork, not final hand-painted animation. Device speech synthesis stands in for Mrs. Willow. No existing profiles are imported. Four original synthesized jingle auditions are in jingles/; no jingle is selected by default. The current academic app is linked from the sample lesson. No custom font files included.
