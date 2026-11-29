# Regression checks

## Appearance choices expose the selected state

Change an appearance option and inspect its accessibility state. The newly selected choice should be announced as selected. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/e308a5a3f3dbd92e5e20a2ef8f832e1c206babda)

## Spotlight respects text composition

Use an input method in Spotlight and press Enter to confirm a composition. Check that the shortcut does not open a result during composition. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/d4f3568a832e6ef92bd89e1c5ca7787c9687c1a8)

## Spotlight keeps keyboard focus inside

Open Spotlight and press Tab repeatedly. Focus should cycle between its search field and close control. Activate the close control to dismiss it. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/5fc11071c4fdcf0572ea15ae65ab09d0e2b5e6ce)

## Opened apps stay in front during startup

Launch an app while the desktop is starting. Check that startup activity leaves the opened window in front. [Original change](https://github.com/keshavjangid0229-source/keshavos-site/commit/536095e20da7e6aec42728da61e6e226fcbd2670)
