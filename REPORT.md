# Assignment 5 & 6 Write-Up

## 1. What feature did you build, and what does it do?
I built a Halo fact cycler on the home page. A button labeled "Next Halo Fact" steps through an array of facts one by one and displays the current one. It uses an array of facts, a function that advances the index, a loop that finds the current fact, a conditional, and a click event listener.

## 2. Which line of your JavaScript was hardest to get working, and how did you figure it out?
The hardest part was making sure the button correctly updated the paragraph with textContent instead of trying to set innerHTML. I kept getting null errors at first because I had the script in the head. Moving the script tag to the bottom of the body and double-checking the id selectors fixed it.

## 3. How many accessibility errors did your audit find, and what were the most common?
I ran WAVE on all pages. The most common issues were missing or weak focus indicators and a couple of contrast problems on the dark background. After adding the focus-visible rule and checking text colors, the errors dropped to zero on re-scan.

## 4. What did you change about your site that you would not have thought to change without running the audit?
I added a clear focus outline for keyboard users and made sure every image has descriptive alt text. I also confirmed all form inputs already had proper labels. Those changes were not obvious just from looking at the site on a mouse.
