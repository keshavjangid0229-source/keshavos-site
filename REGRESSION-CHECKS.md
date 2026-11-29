# Regression checks

## Appearance choices expose the selected state

Change an appearance option and inspect its accessibility state. The newly selected choice should be announced as selected. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/e308a5a3f3dbd92e5e20a2ef8f832e1c206babda)

## Spotlight respects text composition

Use an input method in Spotlight and press Enter to confirm a composition. Check that the shortcut does not open a result during composition. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/d4f3568a832e6ef92bd89e1c5ca7787c9687c1a8)

## Spotlight keeps keyboard focus inside

Open Spotlight and press Tab repeatedly. Focus should cycle between its search field and close control. Activate the close control to dismiss it. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/5fc11071c4fdcf0572ea15ae65ab09d0e2b5e6ce)

## Opened apps stay in front during startup

Launch an app while the desktop is starting. Check that startup activity leaves the opened window in front. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/536095e20da7e6aec42728da61e6e226fcbd2670)

## Mobile home pages snap after a swipe

On a narrow touch display, swipe between home pages and release. Check that the viewport settles on a page. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/4f5cb8ff72030d4fc4a387a8ec4793cdecd0232e)

## Desktop cat resumes walking after a drag

With reduced motion disabled, drag the cat and move the pointer away. Leave the tab visible and check that the cat resumes wandering. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/4330c8cd68666749e5159c7c345473fa5c57d049)

## The music player uses the full Tough recording

Open the player, select Tough and seek beyond the opening excerpt. Playback should continue in the full recording. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/a4d938b83a101d27fa03de26283b2eba7254d95e)

## The lock screen displays the KeshavOS mark

Reload the desktop and inspect the lock screen before unlocking. The visible mark should be the KeshavOS K. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/ff9575d38c94799a4bb8d5d57189c74c80fcc081)
