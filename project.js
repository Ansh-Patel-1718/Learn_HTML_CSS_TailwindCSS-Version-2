// The final project. "# step | world | task", then goals (label => check), then --- and an example.
window.PROJECT = String.raw`
# The skeleton | html | Every website starts here. Write the full page: doctype, *<html lang>*, a head with charset, viewport and title, and a body with *header*, *nav* with 3 links, *main* and *footer*. Choose any subject you like: a café, a football team, yourself.
Starts with the doctype => code ^\s*<!doctype html>
html has a language => has html[lang]
UTF-8 charset => code charset=["']?utf-8
Viewport for phones => code name=["']viewport["']
A title => code <title>[^<]+</title>
A header => has body header
A nav with 3 links => count nav a[href] 3
A main and a footer => has main ~ footer
---
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Milo's Café</title>
  <style>
  </style>
</head>
<body>
  <header>
    <nav><a href="#about">About</a> <a href="#menu">Menu</a> <a href="#contact">Contact</a></nav>
  </header>
  <main>
  </main>
  <footer>© 2026 Milo's Café</footer>
</body>
</html>
# Words with meaning | html | Inside main, add one *h1*, then a *section* with the id *about* that has an *h2* and a paragraph. Mark something important with *<strong>*, stress a word with *<em>*, and add a quote. Your nav should link to #about.
One h1 in main => has main h1
A section with id about => has section#about
It has an h2 => has #about h2
Something important => has #about p strong
A stressed word => has #about p em
A quote => has main blockquote, main q
The nav links to it => has nav a[href="#about"]
---
<h1>Milo's Café</h1>
<section id="about">
  <h2>About us</h2>
  <p>We bake <em>every</em> morning. <strong>Closed on Mondays.</strong></p>
  <blockquote>The best cake in town.</blockquote>
</section>
# Pictures and lists | html | Add a *figure* with a picture, good alt text and a caption, a *ul* with 3 items, and an *ol* with 3 steps.
A figure with a picture => has main figure img[src]
The picture has alt text => has figure img[alt]:not([alt=""])
A caption => has figure figcaption
A bullet list of 3 => count main ul>li 3
A numbered list of 3 => count main ol>li 3
---
<section>
  <h2>How it works</h2>
  <figure><img src="cat.jpg" alt="Milo, an orange cat"><figcaption>Milo, the boss</figcaption></figure>
  <ul><li>Fresh coffee</li><li>Warm cake</li><li>Calm cats</li></ul>
  <ol><li>Come in</li><li>Order</li><li>Relax</li></ol>
</section>
# A table | html | Add a table with a *caption*, a *thead* with heading cells, and a *tbody* with 3 rows. Prices, opening hours or results all work.
A table with a caption => has main table caption
Two headings in thead => count thead th 2
Three rows in tbody => count tbody tr 3
Six data cells => count tbody td 6
---
<section id="menu">
  <h2>Menu</h2>
  <table>
    <caption>Prices</caption>
    <thead><tr><th scope="col">Drink</th><th scope="col">Price</th></tr></thead>
    <tbody>
      <tr><td>Tea</td><td>$2</td></tr>
      <tr><td>Coffee</td><td>$3</td></tr>
      <tr><td>Cocoa</td><td>$4</td></tr>
    </tbody>
  </table>
</section>
# A contact form | html | Add a form with a *required* email field, two *radio* buttons in one group, a *select* with 3 options, a *textarea* and a *button*. Give the email field a *label* with *for*.
An email field that is required => has form input[type=email][required]
A label joined to a field => has form label[for]
The email field has an id => has form input[type=email][id]
Two radios with a name => count form input[type=radio][name] 2
A select with 3 options => count form select option 3
A textarea => has form textarea
A button => has form button
---
<section id="contact">
  <h2>Book a table</h2>
  <form>
    <label for="mail">Email</label> <input id="mail" type="email" name="mail" required>
    <fieldset><legend>When?</legend>
      <label><input type="radio" name="when" value="day" checked> Day</label>
      <label><input type="radio" name="when" value="evening"> Evening</label>
    </fieldset>
    <label for="n">People</label> <select id="n" name="people"><option>1</option><option>2</option><option>3</option></select>
    <label for="msg">Message</label> <textarea id="msg" name="msg"></textarea>
    <button>Send</button>
  </form>
</section>
# Things that react | html | Add two *details* questions with *summary*, a *popover* opened by a button, a video or audio player with *controls*, and a small *svg* drawing.
Two questions => count main details>summary 2
A button opens a popover => has button[popovertarget]
The popover => has [popover][id]
A player with controls => has video[controls], audio[controls]
An SVG shape => has svg circle, svg rect, svg path, svg polygon
---
<section>
  <h2>Questions</h2>
  <details><summary>Can I touch the cats?</summary><p>Yes, gently.</p></details>
  <details><summary>Is there wifi?</summary><p>Yes.</p></details>
  <button type="button" popovertarget="hours">Opening hours</button>
  <div id="hours" popover>9 to 5</div>
  <audio controls src="song.mp3"></audio>
  <svg width="60" height="60"><circle cx="30" cy="30" r="25" fill="tomato" /></svg>
</section>
# Set the style | css | Now CSS, inside *<style>* in the head. Set *box-sizing: border-box* on everything, make a colour variable *--brand* on *:root* and use it, and give the body a font and a *line-height*. Pictures should never be wider than the page: *max-width: 100%*.
border-box on everything => css main|box-sizing|border-box
A --brand variable => code --brand\s*:
The variable is used => code var\(\s*--brand
Body has its own font => code body\s*\{[^}]*font(-family)?\s*:
A line-height => code line-height\s*:
Pictures fit => css img|max-width|100%
---
* { box-sizing: border-box; }
:root { --brand: #c2410c; }
body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.6; }
h1, h2 { color: var(--brand); }
img { max-width: 100%; }
# Flex the menu | css | Make the *nav* a flex row with a *gap*, items centred up and down. Make the *header* stick to the top while scrolling.
Nav uses flex => css nav|display|flex
Centred up and down => css nav|align-items|center
A gap => code nav\s*\{[^}]*gap\s*:
The header sticks => css header|position|sticky
At the top => css header|top|0
---
header { position: sticky; top: 0; background: white; padding: 12px; z-index: 1; }
nav { display: flex; align-items: center; gap: 20px; }
# A grid of cards | css | Add a div with class *cards* holding 3 *article* elements with class *card*. Lay them out with grid. Give each card padding, rounded corners and a shadow.
Three cards => count .cards > .card 3
Grid is on => css .cards|display|grid
Columns are set => code grid-template-columns\s*:
Cards have padding => cssnot .card|padding-top|0
Rounded corners => cssnot .card|border-top-left-radius|0
A shadow => cssnot .card|box-shadow|none
---
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }
.card { padding: 20px; border-radius: 16px; box-shadow: 0 4px 16px rgb(0 0 0 / .2); }
=== 
<div class="cards">
  <article class="card"><h3>Coffee</h3><p>Hot and strong.</p></article>
  <article class="card"><h3>Cake</h3><p>Baked today.</p></article>
  <article class="card"><h3>Cats</h3><p>Seven of them.</p></article>
</div>
# States and details | css | Links and buttons need a *:hover* look, buttons a *transition* and a *:focus-visible* ring. Colour every second table row with *:nth-child*. Add a decoration with *::before* or *::after*.
Links react to hover => code a:hover
Buttons react to hover => code button:hover
Smooth buttons => cssnot button|transition-duration|0s
A focus ring => code :focus-visible
Striped rows => code tr:nth-child\(
A pseudo-element with content => code ::?(before|after)\s*\{[^}]*content\s*:
---
a:hover { color: var(--brand); }
button { padding: 12px 20px; background: var(--brand); color: white; border: 0; border-radius: 10px; transition: 0.2s; }
button:hover { background: black; }
:focus-visible { outline: 3px solid blue; outline-offset: 2px; }
tbody tr:nth-child(even) { background: #eee; }
h2::after { content: " ✦"; }
# Bring it to life | css | Write *@keyframes* and use them on something. Move a card on hover with *transform*, *translate* or *scale*. Switch the animation off for people who ask for *prefers-reduced-motion*.
Keyframes => code @keyframes\s+[\w-]+
Something uses them => code animation(-name)?\s*:\s*(?!none)
Cards move on hover => code \.card:hover\s*\{[^}]*(transform|translate|scale|rotate)\s*:
Respects reduced motion => code @media[^{]*prefers-reduced-motion
---
@keyframes rise { from { opacity: 0; translate: 0 30px; } }
h1 { animation: rise 0.8s; }
.card { transition: 0.2s; }
.card:hover { transform: translateY(-6px); }
@media (prefers-reduced-motion: reduce) { h1 { animation: none; } }
# Every screen | css | Make the h1 grow with *clamp()*. Add a *@media* rule for wide or narrow screens. Keep main at a comfortable *max-width* and centre it. Try the Phone and Computer buttons.
A flexible h1 => code h1[^{]*\{[^}]*font-size:\s*clamp\(
A width media query => code @media[^{]*width
main has a max-width => cssnot main|max-width|none
main is centred => code main[^{]*\{[^}]*margin(-inline)?\s*:[^;}]*auto
---
h1 { font-size: clamp(2rem, 7vw, 4rem); }
main { max-width: 900px; margin: 0 auto; padding: 16px; }
@media (max-width: 500px) { nav { justify-content: space-between; } }
# Tailwind: start again | tw | You built it by hand. Now build a landing page for the same subject with classes only. Add a *@theme* colour called *brand*, a flex *nav*, and a hero *section* with a gradient and a big bold *h1*.
A brand colour in @theme => code @theme\s*\{[\s\S]*--color-brand\s*:
It is used => code (bg|text|border|from|to|via)-brand
Nav is flex => css nav|display|flex
Hero has a gradient => has section[class*="bg-linear"], section[class*="bg-radial"], section[class*="bg-conic"]
Big h1 => has section h1[class*="text-"]
Bold h1 => has section h1[class*="font-"]
---
<style type="text/tailwindcss">
  @theme { --color-brand: #c2410c; }
</style>
<nav class="flex items-center justify-between p-4"><b class="text-xl text-brand">Milo's</b><a href="#join" class="hover:underline">Join</a></nav>
<section class="bg-linear-to-br from-brand to-pink-600 text-white text-center p-12">
  <h1 class="text-4xl sm:text-6xl font-extrabold">Coffee with cats</h1>
</section>
# Tailwind: cards | tw | Add a grid with one column on phones and 3 from *md*. Put 3 *article* cards in it with padding, rounded corners and a shadow. Use a *hover:* class with *transition*, and *group* with *group-hover:*.
One column, then three => has [class*="md:grid-cols-3"]
Grid is on => css [class*="md:grid-cols-3"]|display|grid
Three cards => count [class*="md:grid-cols-3"] > article 3
Rounded corners => has article[class*="rounded"]
A shadow => has article[class*="shadow"]
Smooth hover => code class="[^"]*transition[^"]*"
A hover class => code [\s"]hover:
Group and group-hover => code group-hover:
---
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
  <article class="group p-6 rounded-2xl shadow-lg transition hover:-translate-y-1"><h2 class="font-bold group-hover:text-brand">Coffee</h2><p>Hot.</p></article>
  <article class="group p-6 rounded-2xl shadow-lg transition hover:-translate-y-1"><h2 class="font-bold group-hover:text-brand">Cake</h2><p>Fresh.</p></article>
  <article class="group p-6 rounded-2xl shadow-lg transition hover:-translate-y-1"><h2 class="font-bold group-hover:text-brand">Cats</h2><p>Soft.</p></article>
</div>
# Tailwind: finish | tw | Add a form with a labelled email field that has a *focus:* ring, a button, a *dark:* class somewhere, one *animate-* class, and a *footer*. Then look at it on every screen size. This is your website!
An email field => has form input[type=email]
With a label => has form label
A focus ring => code focus(-visible)?:(ring|outline)
A button => has form button
Something for dark mode => code dark:
An animation => has [class*="animate-"]
A footer => has footer
---
<form id="join" class="max-w-sm mx-auto p-6 space-y-3">
  <label for="m" class="block font-medium">Email</label>
  <input id="m" type="email" name="mail" class="w-full border rounded-lg p-2 focus:ring-2 focus:ring-brand">
  <button class="w-full bg-brand text-white rounded-lg p-2 hover:opacity-90">Join us</button>
</form>
<footer class="p-6 text-center text-gray-600 dark:text-gray-300"><span class="inline-block animate-bounce">🐾</span> © 2026</footer>
`;
