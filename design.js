// Design world. A card is: @ name | the idea | why it works, then the weak CSS, "===", the better CSS, "---", the HTML, "---", the checks.
// If the code starts with < it is a whole example. A check is: label => test => hint. The tests are in game.js (HELPER).
WORLDS.push({ id: 'design', name: 'Design', place: 'Gallery Hill', about: 'Make pages that look good and are easy to use. See a weak design, learn why, and fix it.', text: String.raw`
# See like a designer | People do not read a page, they scan it. Your job is to decide what they see first, second and third. This is called visual hierarchy.
@ One main heading | Make the most important words clearly bigger than everything else. | The eye goes to the biggest thing first. If all text is the same size, nothing stands out.
h1 { font-size: 18px; font-weight: 400; }
p { font-size: 17px; }
===
h1 { font-size: 40px; font-weight: 700; line-height: 1.1; margin: 0 0 12px; }
p { font-size: 17px; margin: 0; }
---
<h1>Fresh bread every morning</h1>
<p>Baked at 5 am. Delivered before breakfast.</p>
---
The heading is at least twice as big as the text => times h1|p|font-size|2 => font-size: 40px;
The heading is bold => atleast h1|font-weight|600 => font-weight: 700;
@ Quiet the small details | Give dates, notes and labels a smaller size and a softer colour. | When the small things step back, the big things come forward. You do not always need to make something louder.
h2 { font-size: 20px; }
.note { font-size: 20px; color: #26323a; }
===
h2 { font-size: 24px; margin: 0 0 4px; }
.note { font-size: 14px; color: #5f6f78; margin: 0; }
---
<h2>Beach cleaning day</h2>
<p class="note">Saturday, 9 am. Meet at the north gate.</p>
---
The note is smaller than the heading => times h2|.note|font-size|1.4 => font-size: 14px;
The note has a softer colour => cssnot .note|color|#26323a => color: #5f6f78;
The note is still easy to read => contrast .note|4.5 => A grey such as #5f6f78 is soft but clear.
@ One main button | Only one button on a screen should be the loud one. | Two loud buttons fight each other and people stop to think. One filled button shows the next step.
button { font: inherit; padding: 12px 20px; border-radius: 8px; border: 2px solid #2f6f73; background: #2f6f73; color: white; }
===
button { font: inherit; padding: 12px 20px; border-radius: 8px; border: 2px solid #2f6f73; background: #2f6f73; color: white; }
.quiet { background: white; color: #2f6f73; border-color: #cfd9dc; }
---
<button>Book a table</button>
<button class="quiet">See the menu</button>
---
The second button has a light background => cssnot .quiet|background-color|#2f6f73 => .quiet { background: white; }
Its text is easy to read => contrast .quiet|4.5 => color: #2f6f73;
The main button stays filled => css button|background-color|#2f6f73 => Leave the first rule as it is.
@ Show what matters in a price | Make the number big and the words around it small. | People look for the price. When the number is large they find it in a moment.
.price { font-size: 18px; }
.price b { font-weight: 400; }
===
.price { font-size: 15px; color: #5f6f78; }
.price b { font-size: 44px; font-weight: 700; color: #26323a; }
---
<h3>Monthly pass</h3>
<p class="price"><b>$12</b> per month</p>
---
The number is at least twice as big as the words => times .price b|.price|font-size|2 => font-size: 44px;
The number is bold => atleast .price b|font-weight|600 => font-weight: 700;
@ Remove the noise | Take away lines, boxes and shadows that do not help. | Every border is one more thing to look at. Space can separate things without drawing anything.
.card { border: 3px solid black; box-shadow: 6px 6px 0 gray; padding: 12px; }
.card p, .card h3 { border: 1px solid gray; padding: 6px; }
===
.card { background: #f5f7f7; border-radius: 12px; padding: 24px; }
.card h3 { margin: 0 0 8px; }
.card p { margin: 0; }
---
<div class="card">
  <h3>Morning yoga</h3>
  <p>45 minutes, for beginners. Bring a towel.</p>
</div>
---
No borders inside the card => atmost .card p|border-top-width|0 => Remove border from .card p, .card h3
No heavy shadow => css .card|box-shadow|none => Remove box-shadow
There is space inside the card => atleast .card|padding-left|20 => padding: 24px;
@ The most useful thing first | Put the answer at the top and the story below it. | Many people read only the first lines. Give them what they came for before anything else.
<h2>Harbour Museum</h2>
<p>Our building was made in 1902 by two brothers who loved ships.</p>
<p>It has three floors and a small garden.</p>
<p class="open"><strong>Open today until 6 pm. Free entry.</strong></p>
===
<h2>Harbour Museum</h2>
<p class="open"><strong>Open today until 6 pm. Free entry.</strong></p>
<p>Our building was made in 1902 by two brothers who loved ships.</p>
<p>It has three floors and a small garden.</p>
---
The opening time comes right after the heading => has h2 + .open => Move the line with class="open" up.
The story is still there => count p 3 => Keep all three paragraphs.
? What do people see first on a page? | The biggest, strongest thing | The first link | The smallest text
? How many loud buttons should one screen have? | One | As many as possible | At least three
? A page feels noisy. What do you try first? | Remove borders and shadows | Add more colours | Make all text bold
! Fix the event card | Everything here shouts at the same level. Make the title big, the date quiet, and only one button filled.
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  h2 { font-size: 16px; }
  .date { font-size: 16px; }
  button { font: inherit; padding: 12px 20px; border-radius: 8px; border: 2px solid #2f6f73; background: #2f6f73; color: white; }
</style>
<p class="date">Friday 14 March</p>
<h2>Night market</h2>
<p>Street food, music and local makers.</p>
<button>Get a ticket</button>
<button class="quiet">Share</button>
---
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  h2 { font-size: 36px; line-height: 1.1; margin: 0 0 8px; }
  .date { font-size: 14px; color: #5f6f78; margin: 0; }
  button { font: inherit; padding: 12px 20px; border-radius: 8px; border: 2px solid #2f6f73; background: #2f6f73; color: white; }
  .quiet { background: white; color: #2f6f73; }
</style>
<p class="date">Friday 14 March</p>
<h2>Night market</h2>
<p>Street food, music and local makers.</p>
<button>Get a ticket</button>
<button class="quiet">Share</button>
---
The title is at least twice as big as the date => times h2|.date|font-size|2
The date has a softer colour => cssnot .date|color|#26323a
The date is still easy to read => contrast .date|4.5
Share is not filled => cssnot .quiet|background-color|#2f6f73
Share is easy to read => contrast .quiet|4.5

# Space and lining up | Most beginner pages look messy for one reason: the spacing. Good space costs nothing and changes everything.
@ Give things room | Add generous padding inside boxes. | Text that touches the edge feels squeezed. Room around it feels calm and expensive.
.box { background: #e3eeee; padding: 2px; }
===
.box { background: #e3eeee; padding: 28px; border-radius: 12px; }
.box h3 { margin-top: 0; }
.box p { margin-bottom: 0; }
---
<div class="box">
  <h3>Free delivery</h3>
  <p>On every order over $30, all week.</p>
</div>
---
At least 20px of padding on the side => atleast .box|padding-left|20 => padding: 28px;
At least 20px of padding on the top => atleast .box|padding-top|20 => padding: 28px;
@ Keep friends close | Put related things near each other and unrelated things apart. | The brain reads things that sit together as one group. This is called proximity. It works better than lines.
h3 { margin: 24px 0; }
p { margin: 24px 0; }
===
h3 { margin: 0 0 4px; }
p { margin: 0 0 32px; }
---
<h3 id="a">Pickup</h3>
<p id="b">From our shop, ready in one hour.</p>
<h3 id="c">Delivery</h3>
<p>To your door, tomorrow morning.</p>
---
Each heading is close to its own text and far from the group above => near #a|#b|#c|2 => h3 { margin: 0 0 4px; } p { margin: 0 0 32px; }
@ Use steps of 8 | Choose every space from one short list: 8, 16, 24, 32, 48. | Random numbers look like accidents. Numbers from one list make the page feel planned.
.a { margin-bottom: 13px; padding: 11px; }
.b { margin-bottom: 21px; padding: 19px; }
.c { padding: 7px; }
===
.a { margin-bottom: 16px; padding: 16px; }
.b { margin-bottom: 16px; padding: 16px; }
.c { padding: 16px; }
---
<div class="a" style="background: #e3eeee">Breakfast</div>
<div class="b" style="background: #e3eeee">Lunch</div>
<div class="c" style="background: #e3eeee">Dinner</div>
---
All three boxes have the same padding => few .a, .b, .c|padding-left|1 => padding: 16px;
The padding is a step of 8 => step .a, .b, .c|padding-left|8 => 8px, 16px, 24px …
The gaps between them are equal => few .a, .b|margin-bottom|1 => margin-bottom: 16px;
The gaps are a step of 8 => step .a, .b|margin-bottom|8 => margin-bottom: 16px;
@ Line things up | Give everything the same left edge. | The eye follows edges. One straight edge looks tidy, three different edges look like a mistake.
h2 { text-align: center; }
p { margin-left: 40px; }
button { margin-left: 90px; }
===
h2 { text-align: left; }
p { margin-left: 0; }
button { margin-left: 0; }
---
<h2>Learn to swim</h2>
<p>Small groups, warm water, kind teachers.</p>
<button>Join a class</button>
---
Everything starts at the same left edge => few h2, p, button|left|1 => margin-left: 0;
The heading is not centred => cssnot h2|text-align|center => text-align: left;
@ When to centre | Centre short things. Keep long text on the left. | In centred paragraphs each line starts in a new place, so the eye has to search. Two short lines are fine.
.intro, .text { text-align: center; }
===
.intro { text-align: center; }
.text { text-align: left; }
---
<h2 class="intro">Our story</h2>
<p class="text">We started with one table and four chairs in a small street near the harbour. Today we cook for two hundred people a day, but the soup is still made the way our grandmother made it, slowly and with a lot of garlic.</p>
---
The long text starts on the left => css .text|text-align|left => text-align: left;
The short heading is still centred => css .intro|text-align|center => text-align: center;
@ Equal gaps with gap | Use flex or grid with *gap* and let the browser do the spacing. | Separate margins are easy to get wrong. One gap keeps every space the same.
.row { display: flex; }
.row div { background: #e3eeee; padding: 16px; flex: 1; }
.row div:nth-child(2) { margin: 0 4px 0 22px; }
===
.row { display: flex; gap: 16px; }
.row div { background: #e3eeee; padding: 16px; flex: 1; }
---
<div class="row"><div>Red</div><div>Green</div><div>Blue</div></div>
---
The row has a gap => atleast .row|column-gap|8 => gap: 16px;
No box has its own margin => atmost .row div|margin-left|0 => Delete the :nth-child(2) rule.
? What tells people that two things belong together? | They are close to each other | They have the same number of words | They are both blue
? Which text should not be centred? | A long paragraph | A short heading | One line under a logo
? Which set of spaces looks planned? | 8, 16, 24, 32 | 7, 13, 22, 31 | 5, 6, 7, 8
! Tidy the contact box | The parts are squeezed, crooked and evenly spread. Give it padding, one left edge and clear groups.
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  .box { background: #e3eeee; padding: 4px; }
  h3 { margin: 20px 0; }
  p { margin: 20px 0 20px 30px; }
</style>
<div class="box">
  <h3 id="a">Call us</h3>
  <p id="b">0800 123 456</p>
  <h3 id="c">Visit us</h3>
  <p>12 Harbour Street</p>
</div>
---
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  .box { background: #e3eeee; padding: 24px; border-radius: 12px; }
  h3 { margin: 0 0 4px; }
  p { margin: 0 0 24px; }
</style>
<div class="box">
  <h3 id="a">Call us</h3>
  <p id="b">0800 123 456</p>
  <h3 id="c">Visit us</h3>
  <p>12 Harbour Street</p>
</div>
---
The box has at least 20px of padding => atleast .box|padding-left|20
Headings and text share one left edge => few .box h3, .box p|left|1
Each heading is close to its own text => near #a|#b|#c|2

# Choose your type | Most of a website is words. If the words look good, the website looks good.
@ Comfortable line height | Give body text a line height of about 1.5. | Tight lines make the eye jump to the wrong line. A little air makes long text easy.
p { line-height: 1; max-width: 480px; }
===
p { line-height: 1.6; max-width: 480px; }
---
<p>The sea was quiet when the boats came home. Nobody spoke. The fishermen tied the ropes, lifted the boxes, and walked slowly up the hill, where the windows were already yellow and the soup was already hot.</p>
---
The line height is between 1.4 and 1.8 => lines p|1.4|1.8 => line-height: 1.6;
@ Short lines | Stop text from stretching over the whole screen. Aim for about 60 letters in a line. | After a very long line the eye cannot find the next one. The unit *ch* is about as wide as one letter.
p { max-width: none; }
===
p { max-width: 60ch; }
---
<p>Choose Computer in the preview menu to see the problem. This paragraph runs from one side of the screen to the other, and by the time you reach the end of the line you have forgotten where the next one starts. Newspapers have used narrow columns for hundreds of years for exactly this reason.</p>
---
The text has a maximum width => atmost p|max-width|760 => max-width: 60ch;
It is not too narrow => atleast p|max-width|300 => 45ch to 75ch is comfortable.
@ A type scale | Pick a few sizes that grow by the same step, and use only those. | Sizes such as 16, 20, 25, 31 and 39 grow by a quarter each time, like notes in music. They always fit together.
h1 { font-size: 23px; }
h2 { font-size: 22px; }
h3 { font-size: 21px; }
===
h1 { font-size: 39px; line-height: 1.1; }
h2 { font-size: 31px; line-height: 1.2; }
h3 { font-size: 20px; }
---
<h1>Garden guide</h1>
<h2>Spring</h2>
<h3>What to plant</h3>
<p>Peas, onions and salad.</p>
---
h1 is clearly bigger than h2 => times h1|h2|font-size|1.2 => 39px and 31px
h2 is clearly bigger than h3 => times h2|h3|font-size|1.2 => 31px and 20px
h3 is bigger than the text => times h3|p|font-size|1.1 => font-size: 20px;
@ Two fonts are enough | Use one font for headings and one for text, or one font for both. | Each font has its own voice. Two can talk, five make a crowd.
h1 { font-family: Impact, sans-serif; }
h2 { font-family: "Comic Sans MS", cursive; }
p { font-family: "Courier New", monospace; }
===
h1, h2 { font-family: Georgia, serif; }
p { font-family: system-ui, sans-serif; }
---
<h1>The Tea House</h1>
<h2>Leaves from five countries</h2>
<p>Come in, sit down and take your time.</p>
---
At most two different fonts => few h1, h2, p|font-family|2 => h1, h2 { font-family: Georgia, serif; }
Both headings use the same one => few h1, h2|font-family|1 => Put h1 and h2 in one rule.
@ Big text needs less air | Set headings to a line height near 1.1 and pull the letters slightly together. | Space grows with size. What looks right at 16px looks like a hole at 48px.
h1 { font-size: 46px; line-height: 1.8; }
===
h1 { font-size: 46px; line-height: 1.1; letter-spacing: -0.02em; text-wrap: balance; }
---
<h1>Small boats for big adventures</h1>
---
The line height is between 1 and 1.3 => lines h1|1|1.3 => line-height: 1.1;
The letters are a little closer => atmost h1|letter-spacing|-0.1 => letter-spacing: -0.02em;
@ Do not shout | Avoid long text in capitals. Use capitals only for tiny labels, with extra letter space. | Words in small letters have shapes we know. Capitals are all rectangles, so we read them slowly.
.label { font-size: 13px; }
p { text-transform: uppercase; }
===
.label { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #5f6f78; }
p { text-transform: none; }
---
<div class="label">New course</div>
<p>Learn to repair your own bicycle in one weekend. We bring the tools, you bring the bicycle.</p>
---
The paragraph uses normal letters => css p|text-transform|none => text-transform: none;
The small label is in capitals => css .label|text-transform|uppercase => text-transform: uppercase;
The label has extra letter space => atleast .label|letter-spacing|0.5 => letter-spacing: 0.08em;
? About how many letters fit well in one line? | 60 | 15 | 200
? How many fonts does a good website usually need? | One or two | Five or six | A new one for each page
? Which line height suits normal text? | 1.5 | 1 | 3
! Fix the article | Make this page a pleasure to read. Choose clear sizes, good line height and a comfortable width.
<style>
  body { font: 16px/1.1 system-ui, sans-serif; color: #26323a; margin: 24px; }
  h1 { font-size: 18px; }
  h2 { font-size: 17px; }
</style>
<h1>How to rest well</h1>
<h2>Start with the evening</h2>
<p>Put the phone in another room an hour before bed. Read something slow. Keep the window open a little, even in winter, because cool air helps you fall asleep.</p>
---
<style>
  body { font: 16px/1.6 system-ui, sans-serif; color: #26323a; margin: 24px; }
  h1 { font-size: 39px; line-height: 1.1; }
  h2 { font-size: 25px; line-height: 1.2; }
  p { max-width: 60ch; }
</style>
<h1>How to rest well</h1>
<h2>Start with the evening</h2>
<p>Put the phone in another room an hour before bed. Read something slow. Keep the window open a little, even in winter, because cool air helps you fall asleep.</p>
---
h1 is clearly bigger than h2 => times h1|h2|font-size|1.2
h2 is clearly bigger than the text => times h2|p|font-size|1.2
The text has a line height from 1.4 to 1.8 => lines p|1.4|1.8
The text has a maximum width => atmost p|max-width|760

# Choose your colours | Good colour is mostly restraint: a lot of quiet, a little loud.
@ 60, 30, 10 | Use about 60% background colour, 30% second colour and 10% accent. | One colour leads, one supports and one points. When all colours are equal, none of them means anything.
.page { background: hotpink; color: black; }
.bar { background: yellow; }
.page button { background: lime; color: black; }
===
.page { background: #f5f7f7; color: #26323a; }
.bar { background: #dfe9e8; }
.page button { background: #2f6f73; color: white; }
---
<style>.page, .bar { padding: 20px } .page button { font: inherit; border: 0; padding: 10px 18px; border-radius: 8px }</style>
<div class="page">
  <div class="bar">Pine Lodge</div>
  <h2>Sleep in the forest</h2>
  <button>Find a room</button>
</div>
---
The large background is calm => calm .page|background-color|40 => background: #f5f7f7;
The second colour is calm too => calm .bar|background-color|60 => background: #dfe9e8;
The button stands out from the page => apart .page button|.page|3 => background: #2f6f73;
The button text is easy to read => contrast .page button|4.5 => color: white;
@ Text people can read | Text needs a contrast of at least 4.5 to 1 with its background. | Light grey text looks elegant on your screen and disappears on a phone in the sun. Many people see less contrast than you.
p { color: #c3cbcf; }
===
p { color: #55646c; }
---
<h2>Opening hours</h2>
<p>Monday to Friday, 8 am to 6 pm. Closed on holidays.</p>
---
The contrast is 4.5 or more => contrast p|4.5 => color: #55646c;
It is still softer than the heading => cssnot p|color|#26323a => Choose a middle grey.
@ Softer than black | Use a very dark grey or blue instead of pure black on pure white. | Pure black on white is the strongest contrast there is, and it can tire the eyes. A dark tint feels gentler and more designed.
.card { background: #ffffff; color: #000000; padding: 24px; }
===
.card { background: #fbfcfc; color: #26323a; padding: 24px; }
---
<div class="card"><h2>Slow mornings</h2><p>Coffee, a window and nothing to do until ten.</p></div>
---
The text is not pure black => cssnot .card|color|#000000 => color: #26323a;
The background is not pure white => cssnot .card|background-color|#ffffff => background: #fbfcfc;
The contrast is still very good => contrast .card|7 => Keep the text dark.
@ One colour, many shades | Build a palette from one hue. Change only how light it is. | Shades of one colour always match. With *oklch()* the first number is lightness, the second is strength and the third is the hue.
.a { background: #e3eeee; } .b { background: orange; } .c { background: purple; color: white; }
===
.a { background: oklch(95% 0.02 200); }
.b { background: oklch(80% 0.06 200); }
.c { background: oklch(45% 0.07 200); color: white; }
---
<style>div { padding: 20px }</style>
<div class="a">Light, for backgrounds</div>
<div class="b">Middle, for borders</div>
<div class="c">Dark, for buttons</div>
---
All three have nearly the same hue => hue .a, .b, .c|background-color|40 => oklch(80% 0.06 200)
They are clearly different in lightness => apart .a|.c|3 => 95% and 45%
The text on the dark one is easy to read => contrast .c|4.5 => color: white;
@ Colour with a meaning | Keep red for problems, green for success and one accent for actions. | People already know these meanings. If your normal buttons are red, a real warning loses its power.
.ok { color: red; }
.error { color: green; }
===
.ok { color: #2c6b48; }
.error { color: #a3323c; }
---
<p class="ok">✓ Your order is confirmed</p>
<p class="error">✕ Your card was not accepted</p>
---
The good news is green => tone .ok|green => color: #2c6b48;
The problem is red => tone .error|red => color: #a3323c;
Both are easy to read => contrast .ok, .error|4.5 => Choose darker shades.
@ Never colour alone | Add a word or a sign next to the colour. | About one man in twelve cannot see some colours well. For them, a red field and a green field can look the same.
<label>Email <input class="bad" value="maya@"></label>
<style>.bad { border: 2px solid #a3323c; }</style>
===
<label>Email <input class="bad" value="maya@" aria-describedby="help"></label>
<p id="help">✕ Add the part after @, for example maya@mail.com</p>
<style>.bad { border: 2px solid #a3323c; } #help { color: #a3323c; margin: 4px 0; }</style>
---
There is a message with the id help => has #help => <p id="help"> … </p>
The message says something => text #help \w+ => Say how to fix it.
The field points to the message => has input[aria-describedby="help"] => aria-describedby="help"
? In 60, 30, 10, what is the 10? | The accent colour | The background | The black text
? What contrast does normal text need at least? | 4.5 to 1 | 1 to 1 | 2 to 1
? How do you show an error so everybody understands it? | Colour and words | Only red | Only a sound
! Calm the colours | This card hurts the eyes. Give it a calm background, readable text and one button that stands out.
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  .card { background: yellow; color: red; padding: 24px; }
  .card p { color: lime; }
  .card button { font: inherit; border: 0; padding: 12px 20px; background: orange; color: white; }
</style>
<div class="card">
  <h2>Weekend sale</h2>
  <p>All plants are half price until Sunday.</p>
  <button>See the plants</button>
</div>
---
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  .card { background: #eef4f0; color: #26323a; padding: 24px; border-radius: 12px; }
  .card p { color: #4f6068; }
  .card button { font: inherit; border: 0; border-radius: 8px; padding: 12px 20px; background: #2c6b48; color: white; }
</style>
<div class="card">
  <h2>Weekend sale</h2>
  <p>All plants are half price until Sunday.</p>
  <button>See the plants</button>
</div>
---
The card has a calm background => calm .card|background-color|50
The heading is easy to read => contrast .card h2|4.5
The text is easy to read => contrast .card p|4.5
The button stands out from the card => apart .card button|.card|3
The button text is easy to read => contrast .card button|4.5

# Plan the page | Designers draw boxes before they choose colours. Plan first and the code gets easy.
@ Start with grey boxes | Build the layout with plain boxes and no details. This is a wireframe. | It is quick to move a grey box. It is slow to move a finished design, so solve the layout first.
.page { display: block; }
.page div { background: #d5dddf; padding: 16px; }
===
.page { display: grid; grid-template-columns: 1fr 2fr; gap: 12px; }
.page div { background: #d5dddf; padding: 16px; }
.top, .foot { grid-column: 1 / -1; }
.main { min-height: 140px; }
---
<div class="page">
  <div class="top">Logo and menu</div>
  <div class="side">Filters</div>
  <div class="main">Products</div>
  <div class="foot">Contact</div>
</div>
---
The page is a grid => css .page|display|grid => display: grid;
Filters and products are side by side => few .side, .main|top|1 => grid-template-columns: 1fr 2fr;
The top goes over the whole width => css .top|grid-column-end|-1 => grid-column: 1 / -1;
@ A frame for the content | Put everything in one box with a maximum width in the middle. | On a big screen a full-width page falls apart. A frame keeps it together on every screen.
.wrap { background: #e3eeee; }
===
.wrap { background: #e3eeee; max-width: 1100px; margin: 0 auto; padding: 0 24px; }
---
<div class="wrap"><h1>City bikes</h1><p>Pick Computer in the preview menu to see the frame.</p></div>
---
It has a maximum width => atmost .wrap|max-width|1400 => max-width: 1100px;
It is centred => code margin(-inline)?\s*:\s*[^;]*auto => margin: 0 auto;
Text does not touch the edge on phones => atleast .wrap|padding-left|16 => padding: 0 24px;
@ Logo left, action right | Put the name on the left and the main action on the right of the top bar. | Almost every site does this, so people look there without thinking. Use surprises for your content, not for your menu.
nav { display: block; padding: 16px; background: #f5f7f7; }
===
nav { display: flex; justify-content: space-between; align-items: center; padding: 16px; background: #f5f7f7; }
---
<nav><b>Milo</b><button>Sign up</button></nav>
---
The bar is a flex row => css nav|display|flex => display: flex;
The two ends are pushed apart => css nav|justify-content|space-between => justify-content: space-between;
They share one middle line => css nav|align-items|center => align-items: center;
@ Phone first | Write the small screen first, then add columns when there is room. | Most visits come from phones. It is easier to add space to a simple page than to squeeze a wide one.
.grid { display: grid; gap: 16px; grid-template-columns: 1fr 1fr 1fr; }
.grid div { background: #e3eeee; padding: 20px; }
===
.grid { display: grid; gap: 16px; }
.grid div { background: #e3eeee; padding: 20px; }
@media (min-width: 700px) {
  .grid { grid-template-columns: 1fr 1fr 1fr; }
}
---
<div class="grid"><div>Learn at home</div><div>Meet your teacher</div><div>Get your paper</div></div>
---
Columns are added inside a min-width rule => code @media[^{]*min-width[^{]*\{[^}]*grid-template-columns => @media (min-width: 700px) { … }
Without the rule there is one column => code \.grid\s*\{(?![^}]*grid-template-columns)[^}]*\} => Take the columns out of the first rule.
@ Cards that find their own place | Let the grid choose how many columns fit. | One line works for every screen, so you do not have to guess all the sizes.
.grid { display: grid; gap: 16px; grid-template-columns: 1fr; }
.grid div { background: #e3eeee; padding: 20px; }
===
.grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); }
.grid div { background: #e3eeee; padding: 20px; }
---
<div class="grid"><div>Tea</div><div>Coffee</div><div>Juice</div><div>Water</div></div>
---
The columns repeat and fit by themselves => code repeat\(\s*auto-fi[tl]+\s*,\s*minmax\( => repeat(auto-fit, minmax(140px, 1fr))
There is a gap => atleast .grid|column-gap|8 => gap: 16px;
@ Each section has one job | Give every section one message and the same generous space above and below. | A steady rhythm helps people scan. Two messages in one section means people remember neither.
section { padding: 4px 24px; }
===
section { padding: 56px 24px; }
section:nth-child(even) { background: #eef3f3; }
---
<section><h2>What it is</h2><p>A quiet room to work in.</p></section>
<section><h2>What it costs</h2><p>$8 a day, coffee included.</p></section>
<section><h2>How to start</h2><p>Walk in and choose a chair.</p></section>
---
At least 40px above => atleast section|padding-top|40 => padding: 56px 24px;
At least 40px below => atleast section|padding-bottom|40 => padding: 56px 24px;
Every section has the same rhythm => few section|padding-top|1 => One rule for all sections.
? What is a wireframe? | A plan of the page with plain boxes | A border around a picture | A kind of font
? Which do you design first? | The phone screen | The biggest screen | The footer
? Why does a page need a maximum width? | So it stays together on big screens | So it loads faster | So the menu can move
! Lay out the home page | Turn these stacked parts into a planned page: a frame, a top bar and a grid of cards.
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 0; }
  .card { background: #e3eeee; }
</style>
<div class="wrap">
  <nav><b>Wool & Co</b><button>Shop</button></nav>
  <h1>Warm things, made slowly</h1>
  <div class="grid">
    <div class="card">Hats</div><div class="card">Socks</div><div class="card">Scarves</div>
  </div>
</div>
---
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 0; }
  .wrap { max-width: 1000px; margin: 0 auto; padding: 24px; }
  nav { display: flex; justify-content: space-between; align-items: center; }
  .grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); }
  .card { background: #e3eeee; padding: 24px; border-radius: 12px; }
</style>
<div class="wrap">
  <nav><b>Wool & Co</b><button>Shop</button></nav>
  <h1>Warm things, made slowly</h1>
  <div class="grid">
    <div class="card">Hats</div><div class="card">Socks</div><div class="card">Scarves</div>
  </div>
</div>
---
The frame has a maximum width => atmost .wrap|max-width|1400
The frame has space at the sides => atleast .wrap|padding-left|16
Name left, button right => css nav|justify-content|space-between
The cards are in a grid with a gap => atleast .grid|column-gap|8
The cards have padding => atleast .card|padding-left|16

# Easy to use | A beautiful page that confuses people is a bad design. This is user experience, or UX.
@ Buttons that say what happens | Start the button with a verb and name the result. | "Submit" and "OK" make people guess. A clear label removes the fear of clicking.
<h3>Remove this photo?</h3>
<button>OK</button>
<button>Submit</button>
===
<h3>Remove this photo?</h3>
<button>Remove photo</button>
<button>Keep it</button>
---
No button says only OK => no-text button ^\s*ok\s*$ => Say what the button does.
No button says Submit => no-text button submit => Use the real action.
One button names the action => text button remove|delete => <button>Remove photo</button>
@ Big enough for a thumb | Make things people tap at least 44px high. | A finger covers about 44px. Small targets cause wrong taps and angry people.
nav a { font-size: 13px; color: #2f6f73; }
===
nav { display: flex; flex-wrap: wrap; }
nav a { display: flex; align-items: center; min-height: 44px; padding: 0 16px; color: #2f6f73; }
---
<nav><a href="#">Home</a> <a href="#">Rooms</a> <a href="#">Contact</a></nav>
---
Every link is at least 44px high => atleast nav a|height|44 => min-height: 44px;
Every link has space at the sides => atleast nav a|padding-left|8 => padding: 0 16px;
@ Labels that stay | Put a real label above each field. Do not use the placeholder as a label. | A placeholder disappears when you type. Then people forget what the field was for.
<input placeholder="Your name">
<input placeholder="Phone">
===
<style>label { display: block; margin: 12px 0 4px; font-weight: 600; } input { font: inherit; padding: 10px; }</style>
<label for="name">Your name</label>
<input id="name">
<label for="phone">Phone</label>
<input id="phone" type="tel">
---
There are two labels => count label[for] 2 => <label for="name">Your name</label>
The first label belongs to a field => labels input => for="name" needs id="name"
The labels sit above the fields => css label|display|block => label { display: block; }
@ Ask for less | Only ask for what you need today. | Each extra field makes more people give up. You can ask for the rest later.
<form>
  <p><label>Email <input type="email"></label></p>
  <p><label>First name <input></label></p>
  <p><label>Last name <input></label></p>
  <p><label>Birthday <input type="date"></label></p>
  <p><label>Street <input></label></p>
  <button>Get our weekly letter</button>
</form>
===
<form>
  <p><label>Email <input type="email"></label></p>
  <button>Get our weekly letter</button>
</form>
---
At most two fields are left => most input 2 => A letter only needs an email address.
The email field is still there => has input[type="email"] => <input type="email">
The button is still there => has form button => <button>Get our weekly letter</button>
@ Show that it reacts | Change a button when the mouse is over it, when it has focus and when it is pressed. | A reaction says "yes, you can click me". Without it, people wonder if the page is broken.
button { font: inherit; border: 0; border-radius: 8px; padding: 12px 20px; background: #2f6f73; color: white; }
===
button { font: inherit; border: 0; border-radius: 8px; padding: 12px 20px; background: #2f6f73; color: white; cursor: pointer; transition: 0.2s; }
button:hover { background: #245659; }
button:focus-visible { outline: 3px solid #8fbcbf; outline-offset: 2px; }
button:active { transform: translateY(1px); }
---
<button>Save changes</button>
---
There is a hover rule => code button:hover\s*\{[^}]*: => button:hover { background: #245659; }
There is a focus rule for the keyboard => code :focus(-visible)?\s*\{[^}]*: => button:focus-visible { outline: 3px solid #8fbcbf; }
The change is smooth => cssnot button|transition-duration|0s => transition: 0.2s;
@ Helpful errors | Say what went wrong and how to fix it, next to the place it happened. | "Error 402" helps nobody. A kind sentence brings people back on track.
<label for="pw">Password</label> <input id="pw" type="password">
<p class="error">Error: invalid input</p>
===
<label for="pw">Password</label> <input id="pw" type="password" aria-describedby="e">
<p class="error" id="e">Use at least 8 letters or numbers. You have 5.</p>
---
The message no longer says invalid => no-text .error invalid => Say it in normal words.
The message says how to fix it => text .error use|add|choose|try|enter|type|write|at least => Use at least 8 letters or numbers.
@ An empty screen is a chance | When a list is empty, say why and show the first step. | New people see the empty screen first. Do not leave them alone in a white room.
<h2>Your recipes</h2>
<div class="empty"></div>
===
<style>.empty { background: #f5f7f7; border-radius: 12px; padding: 40px 24px; text-align: center; }</style>
<h2>Your recipes</h2>
<div class="empty">
  <p>You have not saved a recipe yet.</p>
  <button>Add your first recipe</button>
</div>
---
The empty box explains itself => has .empty p => <p>You have not saved a recipe yet.</p>
It offers the first step => has .empty button, .empty a => <button>Add your first recipe</button>
It has space => atleast .empty|padding-top|20 => padding: 40px 24px;
? Which is the best button text? | Send message | Submit | OK
? How high should something you tap be, at least? | 44px | 12px | 200px
? Where do you put the name of a field? | In a label above it | Only in the placeholder | In the page title
! Repair the sign-up form | People leave this form. Add labels, make it easy to tap and name the button well.
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  input, button { font: inherit; }
</style>
<form>
  <input type="email" placeholder="Email">
  <input type="password" placeholder="Password">
  <button>Submit</button>
</form>
---
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  input, button { font: inherit; min-height: 44px; padding: 0 14px; border-radius: 8px; border: 1px solid #8a999f; }
  label { display: block; margin: 16px 0 4px; font-weight: 600; }
  button { display: block; margin-top: 20px; background: #2f6f73; color: white; border: 0; }
  button:hover { background: #245659; }
</style>
<form>
  <label for="e">Email</label> <input type="email" id="e">
  <label for="p">Password</label> <input type="password" id="p">
  <button>Create my account</button>
</form>
---
Two labels belong to the two fields => labels input
The fields are at least 44px high => atleast input|height|44
The button is at least 44px high => atleast button|height|44
The button names the result => no-text button ^\s*(submit|ok|send)?\s*$
The button reacts to the mouse => code button:hover\s*\{[^}]*:

# Page patterns | You do not have to invent every page. These patterns work because people already know them.
@ Hero section | The top of a page says what it is, who it is for and what to do next. | You have about five seconds. One heading, one sentence and one button are enough.
<h1>Welcome to our website</h1>
<p>We are a company that was founded in 2009 and we are passionate about many different things.</p>
===
<style>
  .hero { padding: 56px 24px; background: #e3eeee; border-radius: 16px; }
  .hero h1 { font-size: 40px; line-height: 1.1; margin: 0 0 12px; }
  .hero p { margin: 0 0 24px; }
  .hero a { display: inline-block; background: #2f6f73; color: white; padding: 12px 22px; border-radius: 8px; text-decoration: none; }
</style>
<section class="hero">
  <h1>Fix your bike at home</h1>
  <p>Short video lessons for people who never held a tool.</p>
  <a href="#">Watch the first lesson</a>
</section>
---
A section holds one big heading => has section h1 => <section class="hero"> <h1> … </h1>
The heading is large => atleast section h1|font-size|32 => font-size: 40px;
There is a next step => has section a, section button => <a href="#">Watch the first lesson</a>
It has generous space => atleast section|padding-top|40 => padding: 56px 24px;
It does not say Welcome => no-text h1 welcome => Say what people get.
@ Feature list | Show three or four benefits. Give each a short title and one sentence. | People scan titles. Say what the person gets, not what the machine does.
.features { display: block; }
.features h3 { font-size: 16px; font-weight: 400; }
===
.features { display: grid; gap: 24px; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); }
.features h3 { font-size: 20px; margin: 0 0 4px; }
.features p { margin: 0; color: #55646c; }
---
<div class="features">
  <div><h3>Sleep better</h3><p>It gets dark slowly.</p></div>
  <div><h3>Wake softly</h3><p>Light before sound.</p></div>
  <div><h3>No phone needed</h3><p>One button does it all.</p></div>
</div>
---
The features are in a grid => css .features|display|grid => display: grid;
They have space between them => atleast .features|column-gap|16 => gap: 24px;
The titles are stronger than the text => times .features h3|.features p|font-size|1.15 => font-size: 20px;
@ Pricing table | Put the plans side by side and mark the one most people should take. | Too many equal choices stop people. A gentle hint helps them decide.
.plans { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.plan { padding: 20px; border: 2px solid #d5dddf; border-radius: 12px; }
===
.plans { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.plan { padding: 20px; border: 2px solid #d5dddf; border-radius: 12px; }
.best { border-color: #2f6f73; background: #eef5f5; }
.plan b { font-size: 32px; }
---
<div class="plans">
  <div class="plan"><h3>Basic</h3><b>$5</b><p>For one person</p></div>
  <div class="plan best"><h3>Family</h3><b>$9</b><p>Most people choose this</p></div>
</div>
---
The best plan has its own border colour => cssnot .best|border-top-color|#d5dddf => .best { border-color: #2f6f73; }
The best plan has its own background => cssnot .best|background-color|transparent => background: #eef5f5;
The prices are big => atleast .plan b|font-size|24 => .plan b { font-size: 32px; }
@ Words from real people | Show a short quote with a name and a face. | We trust people more than adverts. Only use true quotes from real customers.
<p>Our customers say we are the best in the world!!!</p>
===
<style>
  figure { margin: 0; background: #f5f7f7; border-radius: 12px; padding: 24px; }
  blockquote { margin: 0 0 16px; font-size: 20px; }
  figcaption { display: flex; gap: 12px; align-items: center; color: #55646c; }
  img { width: 48px; height: 48px; border-radius: 50%; }
</style>
<figure>
  <blockquote>I fixed my first flat tyre in ten minutes.</blockquote>
  <figcaption><img src="cat.jpg" alt=""> Lena, nurse from Bergen</figcaption>
</figure>
---
The quote is in a blockquote => has figure blockquote => <figure> <blockquote> … </blockquote>
A caption says who it is => text figcaption \w+ => <figcaption>Lena, nurse</figcaption>
There is a small round picture => css figcaption img|border-top-left-radius|50% => border-radius: 50%;
@ Dashboard numbers | Put the most important numbers on top, big, each with a clear label. | People open a dashboard to answer one question quickly. A number without a label is only decoration.
.stat { display: inline-block; margin-right: 10px; }
===
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.stat { background: #f5f7f7; border-radius: 12px; padding: 16px; }
.stat b { display: block; font-size: 30px; line-height: 1.2; }
.stat span { font-size: 14px; color: #55646c; }
---
<div class="stats">
  <div class="stat"><b>128</b><span>Orders today</span></div>
  <div class="stat"><b>$2,940</b><span>Sales</span></div>
  <div class="stat"><b>4</b><span>To pack</span></div>
</div>
---
The numbers sit in a grid => css .stats|display|grid => display: grid;
Each number is much bigger than its label => times .stat b|.stat span|font-size|1.8 => 30px and 14px
Each one has padding => atleast .stat|padding-left|12 => padding: 16px;
@ Portfolio grid | Show few projects, with large pictures of the same shape. | Your work should speak. Equal shapes look calm even when the pictures are different.
.work img { width: 40%; }
.work img:last-child { width: 25%; }
===
.work { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.work img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 12px; }
---
<div class="work"><img src="beach.jpg" alt="Website for a beach hotel"><img src="cat.jpg" alt="Logo for a cat shelter"></div>
---
The pictures sit in a grid => css .work|display|grid => display: grid;
They have the same width => few .work img|width|1 => width: 100%;
They have the same height => few .work img|height|1 => aspect-ratio: 4 / 3;
Nothing is stretched => css .work img|object-fit|cover => object-fit: cover;
? What belongs in a hero section? | One heading, one sentence, one button | The whole history of the company | All your links
? Why do you mark one price plan? | It helps people decide | It makes the page longer | It hides the others
? What makes a quote believable? | A real name and person | Many exclamation marks | Capital letters
! Build a product section | Put a heading and three features together. Each feature needs a title and a sentence.
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }

</style>
<section>

</section>
---
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  section { padding: 48px 24px; background: #f5f7f7; border-radius: 16px; }
  h2 { font-size: 32px; line-height: 1.1; margin: 0 0 24px; }
  .grid { display: grid; gap: 24px; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); }
  h3 { margin: 0 0 4px; }
  .grid p { margin: 0; color: #55646c; }
</style>
<section>
  <h2>A lamp that knows the night</h2>
  <div class="grid">
    <div><h3>Soft</h3><p>Warm light after nine.</p></div>
    <div><h3>Simple</h3><p>One button.</p></div>
    <div><h3>Small</h3><p>Fits on any table.</p></div>
  </div>
</section>
---
A heading in the section => has section h2
Three feature titles => count section h3 3
Three sentences => count section p 3
The heading is clearly bigger than the titles => times section h2|section h3|font-size|1.4
The section has generous space => atleast section|padding-top|32
A grid is used => code display\s*:\s*grid

# One style everywhere | Big teams use a design system: a small set of decisions that every page shares.
@ Name your decisions | Save colours and spaces as variables. These are called design tokens. | Change one line and the whole site changes. Names also tell the next person what a colour is for.
.card { background: #e3eeee; padding: 24px; }
.card a { color: #2f6f73; }
===
:root { --accent: #2f6f73; --soft: #e3eeee; --space: 24px; }
.card { background: var(--soft); padding: var(--space); }
.card a { color: var(--accent); }
---
<div class="card"><h3>River walk</h3><a href="#">See the map</a></div>
---
At least two variables are made => code --[\w-]+\s*:[^;]+;[\s\S]*--[\w-]+\s*:[^;]+; => :root { --accent: #2f6f73; --soft: #e3eeee; }
The card uses a variable => code \.card\s*\{[^}]*var\(-- => background: var(--soft);
The link uses a variable => code \.card a\s*\{[^}]*var\(-- => color: var(--accent);
@ One button, a few versions | Make one base button, then small changes for each version. | Ten slightly different buttons look careless. One family looks like a brand.
.save { padding: 10px 14px; border-radius: 3px; background: teal; color: white; border: 0; }
.back { padding: 14px 30px; border-radius: 30px; background: white; border: 1px solid gray; }
===
.btn { font: inherit; padding: 12px 20px; border-radius: 8px; border: 2px solid #2f6f73; }
.save { background: #2f6f73; color: white; }
.back { background: white; color: #2f6f73; }
---
<button class="btn save">Save</button>
<button class="btn back">Go back</button>
---
There is a base rule for .btn => code \.btn\s*\{[^}]*padding => .btn { padding: 12px 20px; }
Both have the same corners => few .btn|border-top-left-radius|1 => Put border-radius in .btn only.
Both have the same height => few .btn|height|1 => Put padding in .btn only.
They still look different => cssnot .back|background-color|#2f6f73 => .back { background: white; }
@ The same corners | Choose one corner size for small things and one for big things. | Corners give a page its character. Mixed corners look like parts from different sites.
.x { border-radius: 0; } .y { border-radius: 30px; } .z { border-radius: 5px; }
===
.x, .y, .z { border-radius: 12px; }
---
<style>div { background: #e3eeee; padding: 20px; margin-bottom: 12px }</style>
<div class="x">Photos</div><div class="y">Videos</div><div class="z">Music</div>
---
All boxes have the same corners => few .x, .y, .z|border-top-left-radius|1 => .x, .y, .z { border-radius: 12px; }
The corners are soft => atleast .x|border-top-left-radius|4 => border-radius: 12px;
@ Soft depth | Use one or two light shadows. Higher things get a bigger, softer shadow. | In real life shadows are blurry and faint. Hard black shadows look like old software.
.card { background: white; padding: 24px; box-shadow: 8px 8px 0 black; }
===
.card { background: white; padding: 24px; border-radius: 12px; box-shadow: 0 6px 24px rgb(38 50 58 / 0.12); }
---
<style>body { background: #f1f4f4 }</style>
<div class="card"><h3>Your ticket</h3><p>Seat 14, by the window.</p></div>
---
The card has a shadow => cssnot .card|box-shadow|none => box-shadow: 0 6px 24px rgb(38 50 58 / 0.12);
The shadow is soft and light => code box-shadow\s*:[^;]*(rgba?\([^)]*[\/,]\s*(0?\.[0-3]\d*|[12]?\d%)\s*\)|#[0-9a-f]{6}[0-4][0-9a-f]\b) => Use a colour that is nearly transparent.
It is not hard black => code ^(?![\s\S]*box-shadow\s*:[^;]*black) => Take the word black out.
@ Dark mode with tokens | Change the variables, not every rule. | If your colours have names, dark mode is only a few lines. Use dark grey, not pure black.
:root { --bg: #fbfcfc; --text: #26323a; }
body { background: var(--bg); color: var(--text); }
===
:root { --bg: #fbfcfc; --text: #26323a; }
@media (prefers-color-scheme: dark) {
  :root { --bg: #1c2327; --text: #d9e0e0; }
}
body { background: var(--bg); color: var(--text); }
---
<h2>Good evening</h2>
<p>This page follows the setting of your computer.</p>
---
A rule for people who like dark screens => code @media[^{]*prefers-color-scheme\s*:\s*dark => @media (prefers-color-scheme: dark) { … }
The variables change inside it => code prefers-color-scheme\s*:\s*dark\s*\)\s*\{[^{}]*\{[^}]*--[\w-]+\s*: => :root { --bg: #1c2327; }
@ Icons from one family | Use icons with the same line width, size and style. | One thin icon next to one fat icon looks broken, even when people cannot say why.
svg { fill: none; stroke: #2f6f73; }
.one { width: 20px; stroke-width: 1; }
.two { width: 44px; stroke-width: 4; }
===
svg { fill: none; stroke: #2f6f73; width: 32px; stroke-width: 2; }
---
<svg class="one" viewBox="0 0 24 24" aria-label="Search"><circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/></svg>
<svg class="two" viewBox="0 0 24 24" aria-label="Home"><path d="M3 11l9-8 9 8v10H3z"/></svg>
---
Both have the same size => few svg|width|1 => width: 32px;
Both have the same line width => few svg|stroke-width|1 => stroke-width: 2;
? What is a design token? | A named decision, such as a colour | A coin for users | A kind of image
? What changes in dark mode if you use variables? | Only the variables | Every single rule | The HTML
? Which shadow looks natural? | Soft and faint | Hard and black | Bright red
! Make a mini design system | Build one set of tokens and use it for a card and two buttons.
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  :root {

  }

</style>
<div class="card">
  <h3>Pottery class</h3>
  <button class="btn main">Join</button>
  <button class="btn">Ask a question</button>
</div>
---
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  :root {
    --accent: #2f6f73;
    --soft: #eef3f3;
    --round: 10px;
  }
  .card { background: var(--soft); padding: 24px; border-radius: var(--round); }
  .btn { font: inherit; padding: 12px 20px; border-radius: var(--round); border: 2px solid var(--accent); background: white; color: var(--accent); }
  .main { background: var(--accent); color: white; }
</style>
<div class="card">
  <h3>Pottery class</h3>
  <button class="btn main">Join</button>
  <button class="btn">Ask a question</button>
</div>
---
Three variables are made => code (--[\w-]+\s*:[^;]+;[\s\S]*){3}
The card uses a variable => code \.card\s*\{[^}]*var\(--
The buttons use a variable => code \.btn\s*\{[^}]*var\(--
Both buttons have the same corners => few .btn|border-top-left-radius|1
Only the main one is filled differently => few .btn|background-color|2|2
Both are easy to read => contrast .btn|4.5

# Repair shop | Fixing bad designs is the fastest way to train your eye. Look first, name the problem, then change it.
@ The crowded menu | Too many links, all touching. Give them space and quiet them. | Seven or fewer links are easy to scan. Space makes each one a clear target.
nav a { font-weight: 700; color: red; }
===
nav { display: flex; flex-wrap: wrap; gap: 24px; }
nav a { font-weight: 500; color: #3c4b53; text-decoration: none; }
nav a:hover { color: #2f6f73; }
---
<nav><a href="#">Home</a><a href="#">Menu</a><a href="#">Events</a><a href="#">About</a></nav>
---
The links have space between them => atleast nav|column-gap|12 => nav { display: flex; gap: 24px; }
The links are a calm colour => calm nav a|color|60 => color: #3c4b53;
A link reacts to the mouse => code a:hover\s*\{[^}]*: => nav a:hover { color: #2f6f73; }
@ Text on a photo | White words on a bright picture are hard to read. Put a dark layer between them. | A photo has light and dark spots, so contrast changes from letter to letter. A layer makes it even.
.photo { background: url(beach.jpg) center / cover; color: white; padding: 60px 24px; }
===
.photo { background: linear-gradient(rgb(20 35 45 / 0.6), rgb(20 35 45 / 0.6)), url(beach.jpg) center / cover; color: white; padding: 60px 24px; }
---
<div class="photo"><h2>Two weeks by the sea</h2></div>
---
A gradient lies over the picture => code background[\w-]*\s*:[^;]*gradient\([\s\S]*?\)\s*,\s*url\( => linear-gradient( … ), url(beach.jpg)
The words are still white => css .photo|color|white => color: white;
@ The stretched picture | A picture pulled out of shape looks careless. | People notice wrong faces and shapes at once. *object-fit: cover* cuts the picture instead of squeezing it.
img { width: 300px; height: 120px; }
===
img { width: 300px; height: 120px; object-fit: cover; border-radius: 12px; }
---
<img src="cat.jpg" alt="An orange cat">
---
The picture is cut, not squeezed => css img|object-fit|cover => object-fit: cover;
It keeps its place in the layout => atleast img|width|200 => width: 300px;
@ The wall of text | Break long text into a heading, short parts and a list. | Nobody reads a wall. Small parts let people jump to what they need.
<p>To join you need a photo, a form and five dollars. Bring them to the desk on the first floor. The desk is open from nine to five. After that you get your card and you can borrow ten books at a time for three weeks.</p>
===
<h2>How to join the library</h2>
<p>Bring these to the desk on the first floor:</p>
<ul>
  <li>a photo</li>
  <li>the form</li>
  <li>five dollars</li>
</ul>
<h3>What you get</h3>
<p>Ten books at a time, for three weeks.</p>
---
There is a heading => has h1, h2, h3 => <h2>How to join the library</h2>
Three things are in a list => count li 3 => <ul> <li>a photo</li> … </ul>
The text is split into short parts => count p 2 => Use two or more paragraphs.
@ The moving circus | Everything moves, so nothing is important. Keep one small movement. | Movement pulls the eye like nothing else. Use it once, for the thing that matters.
@keyframes shake { 50% { transform: translateX(8px); } }
h2, p, button { animation: shake 0.4s infinite; }
===
button { transition: transform 0.2s; }
button:hover { transform: translateY(-2px); }
---
<h2>Summer camp</h2>
<p>Seven days in the mountains.</p>
<button>Save a place</button>
---
The heading stands still => css h2|animation-name|none => Remove the animation.
The text stands still => css p|animation-name|none => Remove the animation.
The button moves only when you point at it => code button:hover\s*\{[^}]*(transform|translate|scale) => button:hover { transform: translateY(-2px); }
@ The lost form | Fields of every width in a crooked row. Stack them and make them equal. | One column has one path down. Side by side fields make people skip some.
input { width: 60px; }
input + label { margin-left: 30px; }
===
label { display: block; margin: 16px 0 4px; font-weight: 600; }
input { display: block; width: 100%; max-width: 320px; box-sizing: border-box; font: inherit; padding: 10px 12px; }
---
<label for="n">Name</label> <input id="n"> <label for="c">City</label> <input id="c" type="text"> <label for="m">Message</label> <input id="m" type="text">
---
All fields start at the same left edge => few input|left|1 => display: block;
All fields have the same width => few input|width|1 => width: 100%; max-width: 320px;
The fields are wide enough => atleast input|width|200 => width: 100%;
The labels share the same edge => few label|left|1 => label { display: block; margin: 16px 0 4px; }
? A photo has words on it that are hard to read. What helps? | A dark layer between them | A bigger photo | Blinking words
? What does object-fit: cover do? | Cuts the picture to fit without squeezing | Hides the picture | Adds a border
? How much should move on a page? | One small thing that matters | Everything | Only the text
! The worst card in town | This card breaks every rule you learned. Find five problems and fix them all.
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  .card { border: 5px dashed red; padding: 3px; text-align: center; background: yellow; }
  .card img { width: 100%; height: 60px; }
  .card h2 { font-size: 15px; }
  .card p { color: orange; line-height: 1; }
  .card button { font-size: 10px; }
</style>
<div class="card">
  <img src="beach.jpg" alt="A quiet beach">
  <h2>Three days at the sea</h2>
  <p>A small house, a long beach and breakfast at your door every morning.</p>
  <button>Book now</button>
</div>
---
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }
  .card { background: #f5f7f7; border-radius: 16px; padding: 24px; max-width: 360px; }
  .card img { width: 100%; height: 180px; object-fit: cover; border-radius: 10px; }
  .card h2 { font-size: 28px; line-height: 1.15; margin: 16px 0 8px; }
  .card p { color: #55646c; line-height: 1.5; margin: 0 0 20px; }
  .card button { font: inherit; min-height: 44px; padding: 0 20px; border: 0; border-radius: 8px; background: #2f6f73; color: white; }
</style>
<div class="card">
  <img src="beach.jpg" alt="A quiet beach">
  <h2>Three days at the sea</h2>
  <p>A small house, a long beach and breakfast at your door every morning.</p>
  <button>Book now</button>
</div>
---
A calm background and no dashed border => calm .card|background-color|50
Space inside the card => atleast .card|padding-left|16
The picture is not squeezed => css .card img|object-fit|cover
The title is clearly bigger than the text => times .card h2|.card p|font-size|1.4
The text is easy to read => contrast .card p|4.5
The text has air between the lines => lines .card p|1.4|1.8
The button is big enough to tap => atleast .card button|height|44

# Work like a professional | The habits that turn a nice page into real work: speed, care for everyone, feedback and a portfolio.
@ From Figma to code | Figma is a free tool for drawing screens. Its *Auto layout* is the same idea as flexbox. | Designers and coders share the same words. In Figma: direction, gap and padding. In CSS: *flex-direction*, *gap* and *padding*.
.frame { background: #e3eeee; }
===
.frame { background: #e3eeee; display: flex; flex-direction: column; gap: 12px; padding: 24px; }
---
<div class="frame"><b>Auto layout: vertical</b><span>Gap 12</span><span>Padding 24</span></div>
---
Direction: vertical => css .frame|flex-direction|column => flex-direction: column;
It is a flex box => css .frame|display|flex => display: flex;
Gap 12 => css .frame|row-gap|12px => gap: 12px;
Padding 24 => css .frame|padding-left|24px => padding: 24px;
@ Pictures that do not jump | Write the width and height of every picture. | The browser can keep the place free while the picture loads. Without it the text jumps and people click the wrong thing.
<img src="beach.jpg" alt="A beach in the morning">
<p>I do not want to jump.</p>
===
<style>img { max-width: 100%; height: auto; }</style>
<img src="beach.jpg" alt="A beach in the morning" width="600" height="400">
<p>I do not want to jump.</p>
---
The picture has a width => has img[width] => width="600"
The picture has a height => has img[height] => height="400"
It still shrinks on phones => atmost img|max-width|100 => img { max-width: 100%; height: auto; }
@ Load pictures late | Pictures far down the page can wait. | A fast page feels better and costs people less data. Only the first picture must come at once.
<img src="beach.jpg" alt="Beach" width="300" height="200">
<p>A lot of text here …</p>
<img src="cat.jpg" alt="Cat" width="200" height="200">
===
<img src="beach.jpg" alt="Beach" width="300" height="200">
<p>A lot of text here …</p>
<img src="cat.jpg" alt="Cat" width="200" height="200" loading="lazy">
---
The last picture loads late => has p ~ img[loading="lazy"] => loading="lazy"
The first picture loads at once => no img:first-of-type[loading="lazy"] => Only the picture far down waits.
@ Respect people who feel sick | Turn movement off for people who ask for it. | Big movement can make some people dizzy. They have set this on their computer, so listen to it.
@keyframes float { 50% { transform: translateY(-12px); } }
.ball { width: 60px; height: 60px; border-radius: 50%; background: #2f6f73; margin: 30px; animation: float 2s infinite; }
===
@keyframes float { 50% { transform: translateY(-12px); } }
.ball { width: 60px; height: 60px; border-radius: 50%; background: #2f6f73; margin: 30px; animation: float 2s infinite; }
@media (prefers-reduced-motion: reduce) {
  .ball { animation: none; }
}
---
<div class="ball"></div>
---
A rule for people who want less movement => code @media[^{]*prefers-reduced-motion\s*:\s*reduce => @media (prefers-reduced-motion: reduce) { … }
The animation stops inside it => code reduced-motion\s*:\s*reduce\s*\)\s*\{[^{}]*\{[^}]*animation[\w-]*\s*:\s*(none|0) => .ball { animation: none; }
@ Look good in search results | Write a clear title and description for every page. | This is often the first thing people see of your site, before they see your design.
<head>
  <title>Home</title>
</head>
<body><h1>Lena repairs bikes</h1></body>
===
<head>
  <title>Bike repair in Bergen | Lena</title>
  <meta name="description" content="Bring your bike in the morning and ride it home in the evening. No booking needed.">
</head>
<body><h1>Lena repairs bikes</h1></body>
---
The title says more than Home => code <title>(?!\s*home\s*<)[^<]{12,} => <title>Bike repair in Bergen</title>
There is a description => has meta[name="description"][content] => <meta name="description" content=" … ">
@ Show your thinking | In a portfolio, tell the story: the problem, what you did and what changed. | A client buys your thinking, not only a picture. Three good stories are better than twenty pictures.
<h2>Project 1</h2>
<img src="beach.jpg" alt="" width="300">
===
<h2>A booking page for a beach hotel</h2>
<img src="beach.jpg" alt="The new booking page" width="300">
<h3>Problem</h3>
<p>Guests called because the form was too long.</p>
<h3>What I did</h3>
<p>I cut twelve fields to four and tested it with five people.</p>
<h3>Result</h3>
<p>Guests now book by themselves in one minute.</p>
---
The title names the project => no-text h2 project\s*\d => Say what you made and for whom.
There are three parts => count h3 3 => Problem, What I did, Result
Each part has a text => count h3 + p 3 => <h3>Problem</h3> <p> … </p>
The picture has a description => no img[alt=""] => alt="The new booking page"
@ Ask for useful feedback | Watch somebody use your page and ask open questions. | "Do you like it?" gets a polite yes. Watching shows you where people stop.
<h3>Questions</h3>
<ol>
  <li>Do you like it?</li>
</ol>
===
<h3>Questions</h3>
<ol>
  <li>What do you think this page is for?</li>
  <li>Please try to book a room. What are you looking at now?</li>
  <li>What was harder than you expected?</li>
</ol>
---
There are at least three questions => count ol li 3 => <li>What do you think this page is for?</li>
Nobody is asked if they like it => no-text li do you like => Ask what they see and do.
Questions start open => text li ^\s*(what|how|where|why|when|please|show|tell) => What, how and where
? What is the same as Auto layout in Figma? | Flexbox | A table | A gradient
? Why do you write the width and height of a picture? | So the page does not jump | So it gets sharper | So people can copy it
? What does a good portfolio project show? | Problem, work and result | Only the final picture | How many hours you worked
! Final build: your landing page | Design a small landing page from nothing. Use everything: one clear message, calm colours, good type, space, a grid and one main button.
<style>
  body { font: 16px/1.5 system-ui, sans-serif; margin: 0; }

</style>
<nav>

</nav>
<section class="hero">

</section>
<section class="features">

</section>
<footer>

</footer>
---
<style>
  :root { --ink: #26323a; --soft: #eef3f3; --accent: #2f6f73; }
  body { font: 16px/1.6 system-ui, sans-serif; margin: 0; color: var(--ink); background: #fbfcfc; }
  nav { display: flex; justify-content: space-between; align-items: center; padding: 16px 24px; }
  nav a { color: var(--ink); }
  .hero { background: var(--soft); padding: 72px 24px; }
  .hero h1 { font-size: 44px; line-height: 1.1; margin: 0 0 12px; max-width: 14ch; }
  .hero p { max-width: 50ch; margin: 0 0 24px; }
  .btn { display: inline-flex; align-items: center; min-height: 48px; padding: 0 24px; border-radius: 10px; background: var(--accent); color: white; text-decoration: none; }
  .btn:hover { background: #245659; }
  .features { padding: 56px 24px; display: grid; gap: 24px; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); }
  .features h3 { margin: 0 0 4px; }
  .features p { margin: 0; color: #55646c; }
  footer { padding: 24px; color: #55646c; font-size: 14px; }
</style>
<nav><b>Pedal</b><a href="#">Log in</a></nav>
<section class="hero">
  <h1>Fix your bike at home</h1>
  <p>Short video lessons for people who never held a tool.</p>
  <a class="btn" href="#">Watch the first lesson</a>
</section>
<section class="features">
  <div><h3>Ten minutes</h3><p>Every lesson is short.</p></div>
  <div><h3>No tools</h3><p>Start with what you have.</p></div>
  <div><h3>Real help</h3><p>Ask a person, not a robot.</p></div>
</section>
<footer>Made in Bergen</footer>
---
The bar has two ends => css nav|justify-content|space-between
The hero has one big heading => atleast .hero h1|font-size|32
The heading is easy to read => contrast .hero h1|4.5
The hero has generous space => atleast .hero|padding-top|48
One main button, big enough to tap => atleast .hero a, .hero button|height|44
The button stands out => apart .hero a, .hero button|.hero|3
The button is easy to read => contrast .hero a, .hero button|4.5
Three features in a grid => css .features|display|grid
Each feature has a title => count .features h3 3
Colours or spaces are saved as variables => code (--[\w-]+\s*:[^;]+;[\s\S]*){2}var\(--
The footer has some words => text footer \w+
`});
