// Tailwind world (v4). "~" sets the practice HTML; $ is where a card's classes go. A card starting with < is a full example.
WORLDS.push({ id: 'tw', name: 'Tailwind', place: 'Windy Peaks', about: 'CSS made of small ready-made classes. Style without leaving your HTML.', text: String.raw`
# Meet Tailwind | Tailwind gives you hundreds of tiny classes. Each one does one CSS job, and you mix them right in the HTML. This game uses version 4.
~
<div class="$">Hello Tailwind</div>
@ Utility classes | *p-6* is padding, *bg-teal-600* is background, *text-white* is colour. No CSS file, no names to invent.
bg-teal-600 text-white p-6 rounded-xl
@ The same thing in CSS | Both boxes look alike. Tailwind is just CSS with shorter names.
<div class="bg-orange-500 p-4 rounded-lg text-white">Tailwind</div>
<br>
<div style="background: oklch(70.5% 0.213 47.604); padding: 1rem; border-radius: 0.5rem; color: white">Plain CSS</div>
@ Try it quickly: CDN | One script tag in the head. Great for learning, not for real websites. The game already loads it for you.
<head>
  <!-- <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script> -->
</head>
<body>
  <h1 class="text-3xl font-bold underline">It works!</h1>
</body>
@ Real project: Vite | In a terminal run *npm install tailwindcss @tailwindcss/vite*. Add the plugin to vite.config, then write one line in your CSS: *@import "tailwindcss";*
<pre class="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-auto">
// vite.config.js
import tailwindcss from "@tailwindcss/vite"
export default { plugins: [tailwindcss()] }

/* style.css */
@import "tailwindcss";
</pre>
@ Real project: CLI | No bundler? Run *npx @tailwindcss/cli -i input.css -o output.css --watch* and link output.css. Tailwind reads your files and keeps only the classes you use.
<pre class="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-auto">
npm install tailwindcss @tailwindcss/cli
npx @tailwindcss/cli -i input.css -o output.css --watch
</pre>
@ Preflight | Tailwind first removes the browser's own styles. Headings look like plain text and lists lose bullets until you style them.
<h1>Plain h1</h1>
<h1 class="text-3xl font-bold">Styled h1</h1>
<ul><li>No bullet</li></ul>
<ul class="list-disc pl-6"><li>Bullet is back</li></ul>
@ The number scale | Spacing numbers are multiplied by 0.25rem, which is 4px. So *p-1* is 4px, *p-4* is 16px, *p-10* is 40px.
<div class="space-y-2 text-white">
  <div class="w-4 h-6 bg-teal-500"></div>
  <div class="w-16 h-6 bg-teal-600"></div>
  <div class="w-40 h-6 bg-teal-700"></div>
</div>
@ Arbitrary values | Square brackets take any CSS value. Use an underscore for a space.
bg-[#ff6b4a] w-[217px] p-[13px] text-[22px] grid-cols-[1fr_2fr]
@ Arbitrary properties | Any CSS property at all, in brackets. For variables use *bg-(--name)*.
[text-shadow:2px_2px_0_gold] [--mine:tomato] bg-(--mine) p-4 text-2xl
@ Negative values | Put a minus in front.
<div class="bg-gray-300 p-6 m-6"><div class="-mt-10 -ml-10 bg-teal-500 p-4 w-32">Pulled out</div></div>
@ Important | Add *!* at the end to beat other rules.
<p class="text-red-600! text-3xl" style="color: blue">Red beats the inline blue</p>
@+ Which class wins? | Tailwind classes all have the same strength, so the later one *in Tailwind's CSS file* wins. The order inside *class="..."* does nothing. So never put two classes for the same thing on one element. States come after normal classes, larger screens after smaller ones.
| Strength | Example
| 1. Strongest | *bg-red-500!* with the exclamation mark
| 2. | *style="..."*
| 3. | *hover:*, *md:* and other prefixes, while they are active
| 4. | *bg-red-500*
| 5. Weakest | Your CSS inside *@layer base*
<div class="p-2 p-8 bg-teal-100 mb-3">p-2 p-8</div>
<div class="p-8 p-2 bg-teal-100">p-8 p-2: the same result</div>
@+ Tailwind, plain CSS or Bootstrap? | All three end as CSS. They differ in who decides the look.
| Way | Good | Weak
| Plain CSS | Full control, nothing to install | You invent names, files grow
| Tailwind | Fast, own design, only used classes are kept | Long class lists, needs a build step
| Bootstrap | Finished buttons and menus at once | Many sites look the same
<button class="bg-teal-700 text-white px-4 py-2 rounded-lg">Built from small classes</button>
? How many pixels is p-4? | 16px | 4px | 40px
? How do you write an exact width of 217px? | w-[217px] | w-217px | w:217
! First utilities | Give the box a *bg-teal-600* background, white text, *p-6* padding and *rounded-xl* corners. Use classes only.
<div class="">Style me</div>
---
<div class="bg-teal-600 text-white p-6 rounded-xl">Style me</div>
---
Teal background => has div.bg-teal-600
White text => css div|color|white
24px padding => css div|padding-top|24px
Rounded corners => has div.rounded-xl

# Colours | 26 colour families with 11 shades each, from 50 (palest) to 950 (darkest).
~
<div class="p-6 text-lg $">Colour me</div>
@ bg-{color}-{shade} | Background colour.
bg-orange-400
@ text-{color}-{shade} | Text colour.
text-blue-700
@ All colour names | red orange amber yellow lime green emerald teal cyan sky blue indigo violet purple fuchsia pink rose, the greys slate gray zinc neutral stone taupe mauve mist olive, and *black*, *white*, *transparent*, *current*.
<div class="grid grid-cols-6 gap-1 text-xs text-white">
  <div class="bg-red-500 p-2">red</div><div class="bg-orange-500 p-2">orange</div>
  <div class="bg-amber-500 p-2">amber</div><div class="bg-lime-500 p-2">lime</div>
  <div class="bg-green-500 p-2">green</div><div class="bg-teal-500 p-2">teal</div>
  <div class="bg-sky-500 p-2">sky</div><div class="bg-blue-500 p-2">blue</div>
  <div class="bg-violet-500 p-2">violet</div><div class="bg-pink-500 p-2">pink</div>
  <div class="bg-rose-500 p-2">rose</div><div class="bg-slate-500 p-2">slate</div>
</div>
@ All shades | Low numbers are pale, high numbers are dark.
<div class="flex text-xs">
  <div class="bg-sky-50 p-3">50</div><div class="bg-sky-200 p-3">200</div><div class="bg-sky-400 p-3">400</div>
  <div class="bg-sky-600 p-3 text-white">600</div><div class="bg-sky-800 p-3 text-white">800</div><div class="bg-sky-950 p-3 text-white">950</div>
</div>
@ Transparency | Add a slash and a percent to any colour.
<div class="bg-[url(beach.jpg)] bg-cover p-8"><div class="bg-black/50 text-white p-4">bg-black/50</div></div>
@ opacity-{n} | Fades the whole element.
bg-rose-600 text-white opacity-40
@ border-{color}, outline, ring, decoration, accent, caret, fill, stroke | The same colour names work with all of these.
border-4 border-pink-500 underline decoration-teal-500 decoration-4
@ Gradients | Direction, then *from-*, *via-* and *to-*. Directions: t, tr, r, br, b, bl, l, tl.
bg-linear-to-r from-orange-400 via-pink-500 to-sky-500 text-white
@ Radial and conic gradients | *bg-radial*, *bg-conic*, and angles such as *bg-linear-45*.
bg-radial from-yellow-300 to-orange-600 h-32
@ Gradient text | Clip the background to the letters.
text-5xl font-bold bg-linear-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent
? Which is darkest? | bg-blue-900 | bg-blue-500 | bg-blue-50
? What does bg-black/50 mean? | Black at 50% opacity | Shade 50 of black | Half the box is black
! Sunset | Give the box a gradient to the right, from *orange-400* to *pink-600*, with white text.
<div class="p-10 text-2xl">Sunset</div>
---
<div class="p-10 text-2xl bg-linear-to-r from-orange-400 to-pink-600 text-white">Sunset</div>
---
Gradient to the right => has div.bg-linear-to-r
From orange => has div.from-orange-400
To pink => has div.to-pink-600
White text => css div|color|white

# Space and size | Padding, margin, width and height.
~
<div class="bg-teal-500 text-white $">Box</div>
<div class="bg-gray-300">Neighbour</div>
@ p-{n} | Padding on all sides.
p-8
@ px, py, pt, pr, pb, pl | One direction. x is left and right, y is top and bottom. *ps* and *pe* are start and end.
px-10 py-2
@ m-{n} | Margin, with the same letters: mx, my, mt, mr, mb, ml, ms, me.
m-8
@ mx-auto | Centres a box that has a width.
w-40 mx-auto
@ space-x and space-y | Space between children.
<div class="space-y-4"><p class="bg-teal-200">One</p><p class="bg-teal-200">Two</p><p class="bg-teal-200">Three</p></div>
@ w-{n} | Width. Also fractions: *w-1/2*, *w-2/3*.
w-1/2
@ w-full, w-screen, w-fit, w-min, w-max, w-auto | Word sizes for width.
w-fit
@ h-{n} | Height: numbers, *h-full*, *h-screen*, *h-dvh*, *h-fit*, *h-1/2*.
h-32
@ size-{n} | Width and height together.
size-24
@ min-w, max-w, min-h, max-h | Limits. *max-w-md*, *max-w-prose* and others give named sizes.
max-w-xs min-h-24
@ box-border and box-content | Whether padding counts inside the width. Border is the default.
box-content w-32 p-6
@ aspect-{ratio} | *aspect-video*, *aspect-square* or *aspect-3/2*.
aspect-video w-60
? What does px-4 change? | Left and right padding | Top and bottom padding | All padding
? Which makes a 96px square? | size-24 | size-96 | w-24
! Centred box | Make the box half as wide as the page, centred, *32px* padding on all sides and *16px* margin on top.
<div class="bg-amber-300">Me</div>
---
<div class="bg-amber-300 w-1/2 mx-auto p-8 mt-4">Me</div>
---
Half width => css div|width|50%
Centred => has div.mx-auto
32px padding => css div|padding-top|32px
16px on top => css div|margin-top|16px

# Words | Size, weight and shape of text.
~
<p class="$">The quick brown fox jumps over the lazy dog and then sleeps all day.</p>
@ text-{size} | xs, sm, base, lg, xl, 2xl up to 9xl. Each also sets a good line height.
text-3xl
@ font-{weight} | thin, extralight, light, normal, medium, semibold, bold, extrabold, black.
font-bold
@ font-sans, font-serif, font-mono | The kind of font.
font-serif text-2xl
@ italic and not-italic | Slanted or not.
italic
@ text-left, center, right, justify | Alignment. Also *text-start* and *text-end*.
text-center
@ uppercase, lowercase, capitalize, normal-case | Letter case.
uppercase
@ underline, overline, line-through, no-underline | Lines. Style them with *decoration-wavy*, *decoration-2* and *underline-offset-4*.
underline decoration-wavy decoration-red-500 underline-offset-8
@ leading-{size} | Line height: none, tight, snug, normal, relaxed, loose or a number. You can also write *text-lg/8*.
leading-loose
@ tracking-{size} | Letter spacing: tighter, tight, normal, wide, wider, widest.
tracking-widest
@ truncate | One line that ends in dots.
truncate w-40
@ line-clamp-{n} | Cuts after a number of lines.
line-clamp-2 w-40
@ text-balance and text-pretty | Nicer line endings.
text-balance text-2xl text-center
@ whitespace, break, hyphens | *whitespace-nowrap*, *whitespace-pre*, *break-words*, *break-all*, *hyphens-auto*, *wrap-anywhere*.
whitespace-nowrap
@ indent-{n} | Pushes the first line in.
indent-12
@ align-{position} | Vertical place in a line: *align-top*, *align-middle*, *align-super*.
<p>Text <span class="inline-block h-16 w-6 bg-teal-500 align-middle"></span> beside a bar</p>
@ Number styles | *tabular-nums*, *slashed-zero*, *ordinal*, *diagonal-fractions*.
tabular-nums slashed-zero text-3xl
@ text-shadow-{size} | A shadow on the letters: 2xs, xs, sm, md, lg.
text-shadow-lg text-4xl font-bold text-sky-500
@ list-{style} | *list-disc*, *list-decimal*, *list-none*, *list-inside*.
<ol class="list-decimal list-inside"><li>One</li><li>Two</li></ol>
@ columns-{n} | Newspaper columns.
columns-2 gap-8
@ antialiased | Smoother letters on a Mac.
antialiased text-2xl
? Which is bigger? | text-2xl | text-lg | text-base
? What does truncate do? | Cuts to one line with dots | Deletes the text | Makes text smaller
! Headline | Make the heading *text-4xl*, bold, centred and uppercase, with wide *tracking-wide* letters.
<h1 class="">Big news</h1>
---
<h1 class="text-4xl font-bold text-center uppercase tracking-wide">Big news</h1>
---
Size 4xl => css h1|font-size|36px
Bold => css h1|font-weight|700
Centred => css h1|text-align|center
Uppercase => css h1|text-transform|uppercase
Wide letters => has h1.tracking-wide

# Borders and shadows | Edges, corners, rings and depth.
~
<div class="p-6 m-4 bg-white $">Box</div>
@ border and border-{n} | *border* is 1px. Also 0, 2, 4, 8. Sides: *border-t*, *border-x-4*.
border-4 border-teal-500
@ border-{style} | solid, dashed, dotted, double, hidden, none.
border-4 border-dashed border-orange-500
@ rounded-{size} | xs, sm, md, lg, xl, 2xl, 3xl, 4xl, full, none.
rounded-2xl bg-sky-300
@ One corner or side | *rounded-t-xl*, *rounded-l-lg*, *rounded-br-3xl*.
rounded-br-3xl rounded-tl-3xl bg-pink-300
@ rounded-full | A pill, or a circle if the box is square.
rounded-full bg-lime-300 text-center
@ divide-x and divide-y | Lines between children.
<ul class="divide-y divide-gray-300"><li class="py-2">One</li><li class="py-2">Two</li><li class="py-2">Three</li></ul>
@ outline | *outline-2*, *outline-dashed*, *outline-offset-4*.
outline-2 outline-offset-4 outline-blue-600
@ ring-{n} | A ring made from a shadow, so it takes no space. *inset-ring* goes inside.
ring-4 ring-pink-400
@ shadow-{size} | 2xs, xs, sm, md, lg, xl, 2xl, none.
shadow-xl rounded-xl
@ Coloured shadow | Add a colour after the size.
shadow-xl shadow-orange-500/60 rounded-xl
@ inset-shadow-{size} | A shadow inside the box.
inset-shadow-sm bg-gray-100 rounded-xl
? What makes a perfect pill or circle? | rounded-full | rounded-xl | circle
? Which draws lines between list items? | divide-y | border-between | space-y
! Card edges | Give the card large rounded corners (*rounded-2xl*), a *2px* border and a *shadow-lg*.
<div class="p-6 m-4 bg-white">Card</div>
---
<div class="p-6 m-4 bg-white rounded-2xl border-2 shadow-lg">Card</div>
---
Rounded corners => css div|border-top-left-radius|16px
2px border => css div|border-top-width|2px
Large shadow => has div.shadow-lg

# Flex with Tailwind | The flexbox you know, with shorter names.
~
<div class="bg-gray-200 min-h-40 $">
  <div class="bg-teal-500 text-white p-4">1</div>
  <div class="bg-orange-500 text-white p-6">2</div>
  <div class="bg-sky-600 text-white p-4">3</div>
</div>
@ flex | Turns on flexbox. *inline-flex* too.
flex
@ flex-row, flex-col | Direction. Add *-reverse* to turn around.
flex flex-col
@ justify-{place} | start, center, end, between, around, evenly.
flex justify-between
@ items-{place} | start, center, end, stretch, baseline.
flex items-center
@ gap-{n} | Space between. *gap-x-4*, *gap-y-2* for one direction.
flex gap-6
@ Centre anything | The three classes you will use most.
flex items-center justify-center
@ flex-wrap and content-{place} | Lets items wrap, and places the lines.
flex flex-wrap content-between
@ flex-1, flex-auto, flex-none | Share space equally, by content, or not at all.
<div class="flex gap-2 text-white"><div class="bg-teal-500 p-4 flex-none">none</div><div class="bg-orange-500 p-4 flex-1">flex-1</div></div>
@ grow, shrink-0, basis-{size} | Each part alone.
<div class="flex gap-2 text-white"><div class="bg-teal-500 p-4 basis-1/3">1/3</div><div class="bg-orange-500 p-4 grow">grow</div></div>
@ self-{place} | One item places itself.
<div class="flex h-32 gap-2 bg-gray-200"><div class="bg-teal-500 p-4 self-end">end</div><div class="bg-orange-500 p-4 self-center">center</div></div>
@ order-{n} | Changes the visual order: *order-first*, *order-last*, *order-2*.
<div class="flex gap-2"><div class="bg-teal-500 p-4 order-last">1</div><div class="bg-orange-500 p-4">2</div></div>
? Which centres items across the row, up and down? | items-center | justify-center | text-center
? Which pushes items to both ends? | justify-between | gap-full | items-between
! Toolbar | Make a flex row: items at both ends, centred up and down, with *gap-4*.
<div class="bg-gray-200 h-20 p-2">
  <b>Logo</b><button>Menu</button>
</div>
---
<div class="bg-gray-200 h-20 p-2 flex justify-between items-center gap-4">
  <b>Logo</b><button>Menu</button>
</div>
---
Flex is on => css div|display|flex
Both ends => css div|justify-content|space-between
Centred => css div|align-items|center
16px gap => css div|column-gap|16px

# Grid with Tailwind | Columns and rows in a few letters.
~
<div class="$">
  <div class="bg-teal-500 text-white p-4">1</div><div class="bg-orange-500 text-white p-4">2</div>
  <div class="bg-sky-600 text-white p-4">3</div><div class="bg-pink-500 text-white p-4">4</div>
  <div class="bg-lime-600 text-white p-4">5</div><div class="bg-rose-600 text-white p-4">6</div>
</div>
@ grid and grid-cols-{n} | Equal columns.
grid grid-cols-3 gap-2
@ grid-rows-{n} and grid-flow-col | Rows, and filling sideways.
grid grid-rows-2 grid-flow-col gap-2
@ Custom columns | Use brackets.
grid grid-cols-[100px_1fr_2fr] gap-2
@ Automatic gallery | As many columns as fit.
grid grid-cols-[repeat(auto-fit,minmax(110px,1fr))] gap-2
@ col-span-{n} | How many columns an item covers. *col-span-full* is all of them.
<div class="grid grid-cols-3 gap-2 text-white"><div class="col-span-2 bg-teal-500 p-4">two wide</div><div class="bg-orange-500 p-4">1</div><div class="col-span-full bg-sky-600 p-4">full</div></div>
@ row-span-{n} | How many rows it covers.
<div class="grid grid-cols-2 gap-2 text-white"><div class="row-span-2 bg-teal-500 p-4">tall</div><div class="bg-orange-500 p-4">1</div><div class="bg-sky-600 p-4">2</div></div>
@ col-start and col-end | Exact lines.
<div class="grid grid-cols-4 gap-2 text-white"><div class="col-start-2 col-end-4 bg-teal-500 p-4">2 to 4</div></div>
@ place-items, place-content, place-self | Align both ways at once. *justify-items-* and *justify-self-* also exist.
grid grid-cols-3 h-48 place-items-center
@ auto-rows and auto-cols | Size for rows or columns you did not name.
grid grid-cols-2 auto-rows-[90px] gap-2
@ grid-cols-subgrid | Uses the lines of the outer grid.
<div class="grid grid-cols-3 gap-2 text-white"><div class="bg-teal-500 p-3">1</div><div class="bg-teal-500 p-3">2</div><div class="bg-teal-500 p-3">3</div><div class="col-span-3 grid grid-cols-subgrid"><div class="bg-orange-500 p-3 col-start-2">lines up</div></div></div>
? How do you make four equal columns? | grid grid-cols-4 | grid columns-4-fr | cols-4
? What does col-span-full do? | Covers all columns | Fills the screen height | Hides the columns
! Bento box | Make a *3* column grid with *gap-4*. The first box covers *2* columns and *2* rows.
<div class="">
  <div class="bg-teal-400 p-6">Big</div>
  <div class="bg-orange-400 p-6">2</div>
  <div class="bg-sky-400 p-6">3</div>
</div>
---
<div class="grid grid-cols-3 gap-4">
  <div class="bg-teal-400 p-6 col-span-2 row-span-2">Big</div>
  <div class="bg-orange-400 p-6">2</div>
  <div class="bg-sky-400 p-6">3</div>
</div>
---
Three columns => has body > .grid.grid-cols-3
16px gap => css body > div|column-gap|16px
Two columns wide => has div > .col-span-2:first-child
Two rows tall => has div > .row-span-2:first-child

# Display and position | Show, hide, place and stack.
~
<div class="relative bg-gray-200 h-48 p-4">
  <div class="bg-teal-500 text-white p-3 w-24 $">Me</div>
  <div class="bg-orange-300 p-3 w-24">Next</div>
</div>
@ block, inline-block, inline, hidden | The display value. *hidden* is display none. Also *contents*, *flow-root*, *table*.
hidden
@ invisible and visible | Invisible keeps the space.
invisible
@ relative, absolute, fixed, sticky, static | The position value.
absolute top-4 right-4
@ top, right, bottom, left, inset | Distances: *top-0*, *-left-4*, *inset-x-0*, *top-1/2*.
absolute inset-x-4 bottom-2 w-auto
@ Centre with absolute | Half way, then back by half of its own size.
absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
@ z-{n} | Stack order: 0 to 50 or any number.
relative top-6 z-10
@ overflow-{value} | auto, hidden, scroll, visible, clip. Also *overflow-x-auto*.
<div class="h-20 w-48 overflow-auto bg-teal-100">Scroll me.<br>Line<br>Line<br>Line<br>Line<br>The end</div>
@ overscroll-{value} | *overscroll-contain* stops the page behind from moving.
<div class="h-20 w-48 overflow-auto overscroll-contain bg-teal-100">Scroll me.<br>Line<br>Line<br>Line<br>Line<br>The end</div>
@ object-{fit} | cover, contain, fill, none; and *object-top*, *object-right* for the place.
<img src="beach.jpg" alt="Beach" class="size-32 object-cover object-right">
@ float and clear | *float-left*, *float-right*, *clear-both*.
<img src="cat.jpg" alt="Cat" class="float-left w-24 mr-3"><p>Words flow around the cat, as in a magazine.</p>
@ isolate and box-decoration-clone | A new stack; and padding on every wrapped line.
<p class="w-40 leading-8"><span class="box-decoration-clone bg-yellow-300 px-2 rounded">This text wraps on many lines</span></p>
? What is the difference between hidden and invisible? | invisible keeps its space | They are the same | hidden keeps its space
? Which sticks to the screen? | fixed | absolute | relative
! Notification dot | Put the red dot in the top right corner of the bell box. Use *relative* and *absolute*.
<div class="size-20 bg-sky-300">
  <span class="size-4 rounded-full bg-red-500"></span>
</div>
---
<div class="size-20 bg-sky-300 relative">
  <span class="size-4 rounded-full bg-red-500 absolute top-0 right-0"></span>
</div>
---
Box is relative => css div|position|relative
Dot is absolute => css span|position|absolute
At the top => css span|top|0
On the right => css span|right|0

# Backgrounds, filters and masks | Pictures and photo effects.
~
<img src="beach.jpg" alt="Beach" class="w-64 $">
@ blur-{size} | xs, sm, md, lg, xl, 2xl, 3xl.
blur-sm
@ brightness and contrast | 100 is normal.
brightness-125 contrast-150
@ grayscale, sepia, invert | Classic photo effects.
sepia
@ saturate and hue-rotate | Stronger or shifted colours.
hue-rotate-90 saturate-200
@ drop-shadow-{size} | A shadow that follows the shape. Can take a colour.
drop-shadow-xl drop-shadow-orange-500
@ mask-{side} | Fades out one side. Also *mask-radial-from-50%* and more.
mask-b-from-20%
@ backdrop-blur-{size} | Frosted glass. Every filter has a *backdrop-* version.
<div class="bg-[url(beach.jpg)] bg-cover p-10"><p class="backdrop-blur-md bg-white/30 p-6 rounded-xl">Frosted glass</p></div>
@ bg-[url()], bg-cover, bg-center, bg-no-repeat | A picture as background, with its size, place and repeat.
<div class="h-40 bg-[url(beach.jpg)] bg-cover bg-center"></div>
@ bg-fixed, bg-local, bg-scroll | How it moves with scrolling.
<div class="h-[700px] bg-[url(beach.jpg)] bg-cover bg-fixed text-white p-4">Scroll</div>
@ mix-blend and bg-blend | multiply, screen, overlay, difference and others.
<div class="bg-[url(beach.jpg)] bg-cover p-8"><h1 class="text-5xl font-bold text-white mix-blend-difference">Blend</h1></div>
? Which makes frosted glass? | backdrop-blur-md | blur-md | opacity-50
? What does brightness-100 do? | Nothing, it is normal | Makes it white | Doubles the light
! Old photo | Make the picture black and white with *grayscale*, a *little* blurry with *blur-xs*, and round with *rounded-full*.
<img src="cat.jpg" alt="Cat" class="size-40">
---
<img src="cat.jpg" alt="Cat" class="size-40 grayscale blur-xs rounded-full">
---
Black and white => has img.grayscale
A little blurry => has img.blur-xs
Round => has img.rounded-full

# States | A prefix with a colon means "only when". You can put any class after it.
~
<button class="bg-teal-600 text-white px-6 py-3 rounded-lg $">Button</button>
@ hover: | When the mouse is over it.
hover:bg-orange-500
@ active: | While it is pressed.
active:scale-90
@ focus: and focus-visible: | When selected. Press Tab to see it.
focus-visible:ring-4 focus-visible:ring-orange-400 outline-none
@ disabled: | When switched off.
<button disabled class="bg-teal-600 text-white px-6 py-3 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed">Off</button>
@ Stacking | Put several prefixes together.
hover:active:bg-red-600 hover:bg-orange-500
@ Form states | *required:*, *valid:*, *invalid:*, *user-invalid:*, *checked:*, *placeholder-shown:*, *read-only:*.
<input type="email" value="wrong" class="border-2 p-2 rounded invalid:border-red-500 invalid:bg-red-50 valid:border-green-500">
@ first:, last:, odd:, even: | By position. Also *only:*, *nth-3:*, *empty:*.
<ul><li class="p-2 odd:bg-sky-100 last:font-bold">One</li><li class="p-2 odd:bg-sky-100 last:font-bold">Two</li><li class="p-2 odd:bg-sky-100 last:font-bold">Three</li></ul>
@ before: and after: | Extra pieces. Tailwind adds the empty content for you.
<p class="before:content-['★_'] before:text-orange-500 after:content-['!']">Star</p>
@ placeholder:, file:, marker:, selection:, first-letter:, backdrop: | The other pseudo-elements.
<input placeholder="Pink hint" class="border p-2 placeholder:text-pink-500 placeholder:italic">
<p class="first-letter:text-5xl selection:bg-yellow-300 mt-4">Select this text</p>
@ group | The child reacts when the parent is hovered. Put *group* on the parent and *group-hover:* on the child.
<div class="group bg-gray-100 p-6 hover:bg-teal-600">
  <h3 class="font-bold group-hover:text-white">Hover the card</h3>
  <p class="group-hover:translate-x-4 transition">I move</p>
</div>
@ peer | Reacts to a brother that comes before it. Put *peer* on the first one.
<label><input type="checkbox" class="peer"> <span class="peer-checked:line-through peer-checked:text-gray-400">Do homework</span></label>
@ has-[]: | A parent reacts to what is inside it.
<label class="block p-4 border-2 rounded-lg has-checked:bg-teal-100 has-checked:border-teal-600"><input type="checkbox"> Choose me</label>
@ data-[]: and aria-*: | Reacts to attributes.
<div data-state="open" class="p-4 data-[state=open]:bg-lime-300">data-state is open</div>
<button aria-expanded="true" class="p-4 aria-expanded:bg-orange-300">aria-expanded</button>
@ open: | An opened details or dialog.
<details class="p-3 bg-gray-100 open:bg-yellow-200"><summary>Open me</summary>Hello</details>
@ not-*: and in-*: | *not-hover:* is when it is not hovered. *in-hover:* is when any parent is hovered.
not-hover:opacity-50
@ *: and **: | *\*:* styles all direct children, *\*\*:* all descendants.
<ul class="*:p-2 *:bg-sky-100 *:mb-1"><li>All children</li><li>styled once</li></ul>
@ [&_p]: | Your own selector in brackets. *&* is this element.
<div class="[&_p]:text-red-600 [&_p]:font-bold"><p>Written by a custom selector</p></div>
? How do you change colour on hover? | hover:bg-red-500 | bg-red-500:hover | bg-hover-red-500
? What goes on the parent for group-hover? | group | parent | peer
! Lively button | On hover the button turns *orange-500*; while pressed it shrinks with *scale-95*; when focused it gets a *ring-4*.
<button class="bg-teal-600 text-white px-6 py-3 rounded-lg">Go</button>
---
<button class="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-orange-500 active:scale-95 focus:ring-4">Go</button>
---
Orange on hover => code hover:bg-orange-500
Shrinks when pressed => code active:scale-95
Ring on focus => code focus(-visible)?:ring-4

# Screens and dark mode | Prefixes for screen sizes, parent sizes and settings.
~
<div class="p-6 bg-teal-500 text-white $">Resize the preview</div>
@ sm: md: lg: xl: 2xl: | From this width up: 640, 768, 1024, 1280 and 1536px. No prefix means every size, so design for phones first. Use the size buttons.
sm:bg-orange-500 md:bg-pink-600
@ max-md: and friends | Below that size.
max-sm:bg-red-500
@ A range | Two prefixes together.
sm:max-md:bg-sky-600
@ Custom width | Any size, in brackets.
min-[400px]:bg-orange-500
@ Responsive grid | One column on phones, more on bigger screens.
<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-white"><div class="bg-teal-500 p-4">1</div><div class="bg-teal-500 p-4">2</div><div class="bg-teal-500 p-4">3</div><div class="bg-teal-500 p-4">4</div></div>
@ Show and hide by screen | A phone menu button and a computer menu.
<nav class="bg-gray-200 p-4"><button class="sm:hidden">☰ Menu</button><div class="hidden sm:flex gap-6"><a>Home</a><a>Shop</a><a>Help</a></div></nav>
@ @container | Put *@container* on a parent, then *@sm:* or *@md:* inside reacts to its width.
<div class="@container w-64 resize-x overflow-auto border-2 border-dashed"><div class="bg-teal-500 p-4 @xs:bg-orange-500">Drag my corner wider</div></div>
@ dark: | For dark mode. It follows the device setting by default.
<style type="text/tailwindcss">
  /* follow a class instead of the device */
  @custom-variant dark (&:where(.dark, .dark *));
</style>
<div class="dark"><div class="p-6 bg-white text-black dark:bg-gray-900 dark:text-white">I am dark</div></div>
<div class="p-6 bg-white text-black dark:bg-gray-900">I am light</div>
@ Other settings | *motion-reduce:*, *motion-safe:*, *print:*, *portrait:*, *landscape:*, *contrast-more:*, *pointer-coarse:*, *supports-[]:*, *rtl:*.
landscape:bg-lime-600 motion-reduce:animate-none
? What does md:p-8 mean? | From 768px wide, padding is 32px | Only on medium phones | Below 768px, padding is 8px
? Where do you start designing? | Small screens, no prefix | Big screens, with 2xl: | Tablets, with md:
! Responsive cards | One column on small screens, *2* columns from *sm*, and *3* from *lg*.
<div class="gap-3">
  <div class="bg-teal-300 p-4">1</div><div class="bg-teal-300 p-4">2</div><div class="bg-teal-300 p-4">3</div>
</div>
---
<div class="gap-3 grid sm:grid-cols-2 lg:grid-cols-3">
  <div class="bg-teal-300 p-4">1</div><div class="bg-teal-300 p-4">2</div><div class="bg-teal-300 p-4">3</div>
</div>
---
Grid is on => css body > div|display|grid
Two columns from sm => code sm:grid-cols-2
Three from lg => code lg:grid-cols-3

# Movement | Transforms, transitions and animations.
~
<div class="m-10 size-28 bg-orange-500 text-white p-3 rounded-lg $">Hover</div>
@ translate, rotate, scale, skew | Move, turn, grow, slant. *-rotate-6* turns the other way.
translate-x-6 rotate-12 scale-110
@ origin-{place} | The turning point.
origin-top-left rotate-12
@ transition | Makes changes smooth. Also *transition-all*, *transition-colors*, *transition-transform*, *transition-opacity*.
transition hover:scale-125 hover:bg-teal-600
@ duration-{ms} | How long.
transition duration-1000 hover:rotate-180
@ ease-{type} | linear, in, out, in-out.
transition duration-700 ease-in-out hover:translate-x-20
@ delay-{ms} | Wait first.
transition delay-300 hover:bg-pink-600
@ animate-spin | Turns forever, for loading.
animate-spin
@ animate-ping | A ring that spreads and fades.
animate-ping size-6 rounded-full
@ animate-pulse | Fades in and out, for loading blocks.
animate-pulse
@ animate-bounce | Jumps up and down.
animate-bounce
@ Your own animation | Name it in *@theme* with its keyframes.
<style type="text/tailwindcss">
  @theme {
    --animate-wiggle: wiggle 0.5s ease-in-out infinite;
    @keyframes wiggle {
      0%, 100% { transform: rotate(-8deg); }
      50% { transform: rotate(8deg); }
    }
  }
</style>
<div class="animate-wiggle m-10 size-24 bg-pink-500 rounded-xl"></div>
@ One-time animation | Write it in brackets.
<style>@keyframes slide { from { transform: translateX(-100px); opacity: 0; } }</style>
<div class="animate-[slide_1s_ease-out_infinite] size-24 bg-teal-500 m-6"></div>
@ 3D | *perspective-normal* on the parent, then *rotate-x-*, *rotate-y-*, *translate-z-*. For flip cards: *transform-3d* and *backface-hidden*.
<div class="perspective-normal m-8"><div class="size-32 bg-sky-500 transition duration-700 hover:rotate-y-180">Hover</div></div>
@ starting: | The look before it first appears.
<button popovertarget="p" class="bg-gray-200 p-3">Open</button>
<div id="p" popover class="p-6 bg-yellow-200 m-auto transition-discrete duration-500 starting:open:opacity-0 starting:open:translate-y-10">Hello</div>
? Which class makes hover changes smooth? | transition | smooth | animate
? Which shows a loading block breathing? | animate-pulse | animate-spin | animate-ping
! Lift card | On hover the card should move up with *-translate-y-2* and get a *shadow-xl*, smoothly over *300* ms.
<div class="m-8 p-6 bg-white border rounded-xl">Card</div>
---
<div class="m-8 p-6 bg-white border rounded-xl transition duration-300 hover:-translate-y-2 hover:shadow-xl">Card</div>
---
Moves up on hover => code hover:-translate-y-2
Shadow on hover => code hover:shadow-xl
300 ms => css div|transition-duration|0.3s

# Controls, tables and helpers | The last set of utilities.
~
<div class="bg-teal-100 p-6 w-56 $">Use the mouse on me</div>
@ cursor-{type} | pointer, grab, not-allowed, wait, help, text, move and others.
cursor-pointer
@ select-{type} | *select-none*, *select-all*, *select-text*.
select-all
@ pointer-events-none | Clicks pass through it.
pointer-events-none
@ resize | *resize*, *resize-x*, *resize-y*, *resize-none*.
resize overflow-auto
@ accent and caret | Colours for checkboxes and for the typing line.
<input type="checkbox" checked class="accent-pink-600 size-6"> <input value="Click" class="caret-red-500 border p-2">
@ appearance-none and field-sizing-content | Remove the browser style; grow as you type.
<textarea class="field-sizing-content border p-2 min-w-32">Type more here</textarea>
@ scroll-smooth, snap-x, snap-start | Smooth jumps and scrolling that stops neatly. Also *scroll-mt-*.
<div class="flex overflow-x-auto snap-x snap-mandatory"><div class="snap-start shrink-0 w-full h-32 bg-teal-400">Swipe</div><div class="snap-start shrink-0 w-full h-32 bg-orange-400">Two</div></div>
@ touch and will-change | *touch-pan-x*, *touch-manipulation*, *will-change-transform*.
touch-manipulation will-change-transform
@ Tables | *table-auto*, *table-fixed*, *border-collapse*, *border-spacing-2*, *caption-bottom*.
<table class="table-fixed border-collapse w-full"><tr><th class="border p-2">Name</th><th class="border p-2">Age</th></tr><tr><td class="border p-2">Mia</td><td class="border p-2">12</td></tr></table>
@ SVG: fill and stroke | Colour drawings with *fill-*, *stroke-* and *stroke-2*.
<svg class="size-32 fill-yellow-300 stroke-orange-600 stroke-4" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" /></svg>
@ sr-only | Hidden from eyes but read by screen readers. *not-sr-only* brings it back.
<button class="bg-gray-200 p-3">✕ <span class="sr-only">Close</span></button>
@ forced-color-adjust and scheme | *scheme-dark* asks for dark scrollbars and form fields.
<input type="date" class="scheme-dark bg-gray-800 text-white p-2">
? What is sr-only for? | Text only for screen readers | Small round corners | Scrolling right
? Which removes the browser's own style? | appearance-none | style-none | reset
! Round check | Make the checkbox bigger with *size-8*, give it an *accent-pink-600* colour and the *cursor-pointer* mouse pointer.
<input type="checkbox" checked>
---
<input type="checkbox" checked class="size-8 accent-pink-600 cursor-pointer">
---
32px big => css input|width|32px
Pink => has input.accent-pink-600
Pointer cursor => css input|cursor|pointer

# Every other prefix | The variants not shown yet. Put any of them before a class with a colon.
~
<div class="p-6 bg-teal-100 $">Try me</div>
@ focus-within:, visited:, target:, enabled: | Something inside has focus; a link already opened; the element in the address; a control that is on.
<label class="block p-4 focus-within:bg-yellow-200">Name <input class="border p-2 enabled:border-teal-600"></label>
<a href="#here" class="visited:text-purple-600 underline">Jump</a> <p id="here" class="target:bg-lime-200">Here</p>
@ optional:, user-valid:, in-range:, out-of-range:, indeterminate:, default:, autofill: | More states of form fields.
<input type="number" min="1" max="10" value="50" class="border-2 p-2 in-range:border-green-500 out-of-range:border-red-500">
<input placeholder="Optional" class="border-2 p-2 optional:border-dashed user-valid:border-green-500 autofill:bg-yellow-100">
@ nth-*:, nth-last-*:, nth-of-type-*:, nth-last-of-type-*: | Pick by number or formula. Also *first-of-type:*, *last-of-type:*, *only-of-type:*.
<ul><li class="nth-[3n+1]:bg-orange-300 nth-last-1:bg-sky-300">1</li><li class="nth-[3n+1]:bg-orange-300 nth-last-1:bg-sky-300">2</li><li class="nth-[3n+1]:bg-orange-300 nth-last-1:bg-sky-300">3</li><li class="nth-[3n+1]:bg-orange-300 nth-last-1:bg-sky-300">4</li><li class="nth-[3n+1]:bg-orange-300 nth-last-1:bg-sky-300">5</li></ul>
@ first-line:, details-content: | The first line of text, and the hidden part of a details.
<p class="w-40 first-line:font-bold first-line:text-orange-600">The first line is bold and the rest is not.</p>
<details class="details-content:bg-yellow-100"><summary>Open</summary>Styled inside</details>
@ inert: | An element that is switched off.
<div inert class="p-4 bg-teal-200 inert:opacity-40">Switched off</div>
@ min-*:, max-*:, @min-*:, @max-*: | Any screen or container width. *@max-sm:* works below a container size.
min-[300px]:bg-orange-200 max-[299px]:bg-red-200
@ Named groups, peers and containers | Give a name after a slash when they are nested: *group/card*, *peer/email*, *@container/side*.
<div class="group/card p-6 bg-gray-200"><p class="group-hover/card:text-red-600">Hover anywhere in the card</p></div>
@ Any state with group-, peer-, has-, not-, in- | They mix with all other variants: *group-focus:*, *group-aria-expanded:*, *peer-invalid:*, *has-[img]:*, *not-first:*, *in-data-open:*.
<div><input type="email" value="wrong" class="peer border p-2"><p class="hidden peer-invalid:block text-red-600">That is not an email address</p></div>
<div class="group p-3 bg-gray-100"><button aria-expanded="true">Menu</button><p class="not-first:mt-2 group-has-aria-expanded:text-teal-700">The menu is open</p></div>
@ supports-[]: and not-supports-[]: | Only if the browser knows a CSS feature.
supports-[display:grid]:bg-lime-200
@ ltr:, rtl: | By text direction.
<p dir="rtl" class="p-4 rtl:bg-pink-200 ltr:bg-sky-200">Right to left</p>
@ contrast-less:, forced-colors:, inverted-colors: | More settings for people who need them.
<div class="p-6 bg-teal-100 forced-colors:border contrast-less:text-gray-500 inverted-colors:bg-black">Polite styles</div>
@ pointer-fine:, pointer-none:, any-pointer-fine:, any-pointer-coarse:, any-pointer-none:, noscript: | What kind of pointer the device has, and whether JavaScript is off.
pointer-fine:bg-orange-200 any-pointer-coarse:p-10
@ Any at-rule or selector | *[@media_print]:* or *[&.active]:* cover everything that has no name.
<div class="p-4 active-tab [&.active-tab]:bg-yellow-300 [@media(min-width:300px)]:text-2xl">Anything goes</div>
? Which reacts when a field inside has focus? | focus-within: | focus: | peer-focus:
? How do you name a group? | group/card | group-card | group:card
! Error message | The message under the field should be *hidden*, and shown (*block*) only when the field is invalid. Use *peer*.
<input type="email" value="wrong" class="border p-2">
<p class="text-red-600">Wrong email</p>
---
<input type="email" value="wrong" class="border p-2 peer">
<p class="text-red-600 hidden peer-invalid:block">Wrong email</p>
---
The field is a peer => has input.peer
Hidden at first => has p.hidden
Shown when invalid => code peer-invalid:block
You can see it now => css p|display|block

# Every other class | The families that are left, with all their choices.
~
<div class="bg-teal-100 p-4 w-60 $">The quick brown fox jumps over the lazy dog.</div>
@ Logical sides | Follow the reading direction: *ps pe pbs pbe*, *ms me mbs mbe*, *inset-s inset-e inset-bs inset-be*, *border-s border-e border-bs border-be*, *rounded-s rounded-e rounded-ss rounded-se rounded-es rounded-ee*, *inline-\* block-\**.
ps-10 border-s-8 border-orange-500 rounded-e-3xl
@ break-before, break-after, break-inside | Where columns and printed pages may split.
<div class="columns-2"><p class="bg-teal-200">One</p><p class="bg-teal-300 break-before-column">I start the next column</p><p class="break-inside-avoid">I stay in one piece</p></div>
@ contain-{type} | Speed hints: *contain-content*, *contain-layout*, *contain-paint*, *contain-size*, *contain-strict*, *contain-style*, *contain-inline-size*.
contain-content
@ All cursors | auto, default, pointer, wait, text, move, help, not-allowed, none, context-menu, progress, cell, crosshair, vertical-text, alias, copy, no-drop, grab, grabbing, all-scroll, col-resize, row-resize, n e s w and corner resizes, ew-resize, ns-resize, nesw-resize, nwse-resize, zoom-in, zoom-out.
cursor-zoom-in
@ All blend modes | multiply, screen, overlay, darken, lighten, color-dodge, color-burn, hard-light, soft-light, difference, exclusion, hue, saturation, color, luminosity, plus-lighter, plus-darker. Use *mix-blend-* or *bg-blend-*.
bg-[url(beach.jpg)] bg-cover bg-orange-500 bg-blend-luminosity h-40
@ Safe alignment | *-safe* keeps content reachable when it is too big: *items-center-safe*, *justify-end-safe*. Also *items-baseline-last*, *justify-stretch*, *content-evenly*.
<div class="flex justify-center-safe w-32 overflow-auto bg-teal-100"><p class="shrink-0 w-60 bg-orange-200">You can scroll to my start</p></div>
@ Background box | *bg-clip-border*, *bg-clip-padding*, *bg-clip-content*; *bg-origin-border*, *-padding*, *-content*; *bg-repeat-x*, *-y*, *-round*, *-space*; *bg-contain*, *bg-auto*, *bg-size-[50px]*, *bg-position-[10px_20px]*.
bg-[url(logo.png)] bg-size-[40px] bg-repeat-space bg-clip-content h-40
@ Backdrop filters | *backdrop-blur*, *-brightness*, *-contrast*, *-grayscale*, *-hue-rotate*, *-invert*, *-opacity*, *-saturate*, *-sepia*.
<div class="bg-[url(beach.jpg)] bg-cover p-8"><p class="backdrop-grayscale backdrop-contrast-150 p-8 text-white">Grey behind me</p></div>
@ Masks, all | Sides *mask-t mask-r mask-b mask-l mask-x mask-y* with *-from-* and *-to-*; *mask-linear-45*, *mask-radial-at-top*, *mask-conic-from-50%*; *mask-circle*, *mask-ellipse*, *mask-add*, *mask-subtract*, *mask-intersect*, *mask-exclude*, *mask-alpha*, *mask-luminance*.
<img src="beach.jpg" alt="Beach" class="w-64 mask-x-from-70% mask-x-to-100% mask-t-from-50%">
@ Font width and number styles | *font-stretch-condensed* to *font-stretch-ultra-expanded*; *lining-nums*, *oldstyle-nums*, *proportional-nums*, *stacked-fractions*, *normal-nums*; *font-features-[...]*; *tab-4*.
<p class="font-stretch-condensed oldstyle-nums text-3xl">12345 Condensed if the font can</p>
@ Text wrapping, all | *text-wrap*, *text-nowrap*, *text-ellipsis*, *text-clip*; *whitespace-pre-line*, *whitespace-pre-wrap*, *whitespace-break-spaces*; *wrap-break-word*, *wrap-anywhere*, *break-keep*.
text-nowrap overflow-hidden text-ellipsis
@ Transform helpers | *scale-x*, *scale-y*, *scale-z*, *skew-x*, *skew-y*, *rotate-z*, *translate-3d*; *transform-gpu*, *transform-none*; *perspective-near*, *-dramatic*, *-midrange*, *-distant*; *perspective-origin-top*; *backface-visible*.
m-6 skew-x-12 scale-y-125
@ Table display | *table*, *table-row*, *table-cell*, *table-caption*, *table-header-group*, *table-row-group*, *table-footer-group*, *table-column*, *border-separate*, *collapse*.
<div class="table border-separate border-spacing-2"><div class="table-row"><div class="table-cell bg-teal-200 p-2">Cell</div><div class="table-cell bg-teal-200 p-2">Cell</div></div></div>
@ Scroll, snap and touch | *scroll-m*, *scroll-p* with every side; *snap-y*, *snap-both*, *snap-center*, *snap-end*, *snap-proximity*, *snap-always*; *overscroll-x-contain*; *overflow-x-clip*, *overflow-y-auto*; *touch-pan-up*, *touch-pinch-zoom*, *touch-none*.
<div class="h-32 overflow-y-auto snap-y snap-mandatory scroll-pt-2"><div class="h-28 snap-center bg-teal-300">1</div><div class="h-28 snap-center bg-orange-300">2</div><div class="h-28 snap-center bg-sky-300">3</div></div>
@ Scrollbars and zoom | Newer in version 4: *scrollbar-thin*, *scrollbar-none*, *scrollbar-thumb-{color}*, *scrollbar-track-{color}*, *scrollbar-gutter-stable*, and *zoom-150*.
h-20 overflow-auto scrollbar-thin scrollbar-thumb-orange-500 scrollbar-track-orange-100 text-2xl
@ Reverse helpers and order | *space-x-reverse*, *divide-x-reverse*, *flex-row-reverse*, *flex-wrap-reverse*, *order-first*, *grid-flow-row-dense*, *row-start-2*, *row-end-4*.
<div class="flex flex-row-reverse space-x-4 space-x-reverse"><b class="bg-teal-200 p-3">1</b><b class="bg-teal-200 p-3">2</b></div>
@ The rest | *inline-grid*, *inline-table*, *list-item*, *list-outside*, *list-image-[url()]*, *float-start*, *clear-end*, *ring-inset*, *ring-offset-2*, *outline-hidden*, *shadow-inner*, *subpixel-antialiased*, *transition-shadow*, *transition-normal*, *will-change-scroll*, *field-sizing-fixed*, *scheme-light-dark*, *flex-initial*, *flex-nowrap*, *isolation-auto*. The Library's A to Z shows each one with the CSS it makes.
ring-4 ring-inset ring-orange-500
@ --alpha(), --spacing() and @variant | Helpers for your own CSS: a see-through theme colour, a spacing number, and a prefix used inside a rule. Older files may use *theme()*, *@tailwind*, *@config* and *@screen*.
<style type="text/tailwindcss">
  .mine {
    background: --alpha(var(--color-orange-500) / 40%);
    padding: --spacing(8);
    @variant hover { background: var(--color-lime-300); }
  }
</style>
<div class="mine">Hover me</div>
? What does ps-4 set in English text? | Left padding | Top padding | A plain style
? What does justify-center-safe protect? | The start of content that is too big | The page from hackers | The colours
! Right-to-left ready | Use logical classes only: *ps-6* for start padding, *border-s-4* for a start border, *rounded-e-xl* for the end corners.
<div class="bg-teal-100 py-4">Any direction</div>
---
<div class="bg-teal-100 py-4 ps-6 border-s-4 rounded-e-xl">Any direction</div>
---
Start padding => css div|padding-inline-start|24px
Start border => css div|border-inline-start-width|4px
End corners => has div.rounded-e-xl

# Make it yours | Your own colours, fonts, classes and rules. In version 4 this is all written in CSS.
@ @theme | Add design values. *--color-brand* makes *bg-brand*, *text-brand* and more.
<style type="text/tailwindcss">
  @theme {
    --color-brand: #ff6b4a;
    --font-fun: "Comic Sans MS", cursive;
    --radius-huge: 3rem;
  }
</style>
<div class="bg-brand font-fun rounded-huge text-white text-2xl p-8">My own theme</div>
@ Theme name parts | *--color-*, *--font-*, *--text-*, *--spacing*, *--radius-*, *--shadow-*, *--breakpoint-*, *--ease-*, *--animate-*. Each creates its own classes.
<style type="text/tailwindcss">
  @theme { --spacing: 8px; --text-giant: 5rem; }
</style>
<p class="text-giant">Giant</p><div class="p-4 bg-teal-300">p-4 is now 32px</div>
@ @apply | Put utilities inside a normal class. Use it now and then, for things you repeat a lot.
<style type="text/tailwindcss">
  .btn { @apply bg-teal-600 text-white px-5 py-2 rounded-full hover:bg-teal-800; }
</style>
<button class="btn">One</button> <button class="btn">Two</button>
@ @utility | Make your own utility that works with hover:, md: and the rest.
<style type="text/tailwindcss">
  @utility stripes {
    background: repeating-linear-gradient(45deg, gold 0 10px, orange 10px 20px);
  }
</style>
<div class="hover:stripes bg-gray-200 p-10">Hover me</div>
@ @custom-variant | Make your own prefix.
<style type="text/tailwindcss">
  @custom-variant party (&:where(.party *));
</style>
<div class="party"><p class="p-4 party:bg-pink-300">Party time</p></div>
@ @layer base and components | Where to put default styles and component classes, so utilities can still beat them.
<style type="text/tailwindcss">
  @layer base { h1 { @apply text-3xl font-bold; } }
  @layer components { .card { @apply p-6 bg-yellow-200 rounded-xl; } }
</style>
<div class="card"><h1>Styled by layers</h1></div>
@ @source, @plugin, @reference | *@source* names extra folders to search for classes, *@plugin* loads a plugin such as typography, *@reference* lets @apply work in Vue or Svelte files.
<pre class="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-auto">
@import "tailwindcss";
@source "../node_modules/my-ui";
@plugin "@tailwindcss/typography";
</pre>
@ Do not build class names from pieces | Tailwind reads your code as text, so *"bg-" + color* is never found. Write whole names.
<p class="text-red-600">Wrong: "text-" + color + "-600"</p>
<p class="text-green-700">Right: ok ? "text-green-700" : "text-red-600"</p>
@ Version 3 code | Older guides use tailwind.config.js, *@tailwind base*, *bg-gradient-to-r*, *flex-shrink-0* and *!p-4*. In version 4: @theme, *@import "tailwindcss"*, *bg-linear-to-r*, *shrink-0* and *p-4!*.
<div class="bg-linear-to-r from-teal-400 to-sky-500 p-4! text-white">Version 4</div>
? Where do you add a brand colour in version 4? | @theme | tailwind.colors | @apply
? Which makes bg-brand work? | --color-brand | --bg-brand | --brand
! Brand it | Add a theme colour called *brand* with the value *#e11d48* and use it as the background with *bg-brand*.
<style type="text/tailwindcss">

</style>
<div class="p-6 text-white">Brand</div>
---
<style type="text/tailwindcss">
  @theme { --color-brand: #e11d48; }
</style>
<div class="p-6 text-white bg-brand">Brand</div>
---
Colour in the theme => code @theme\s*\{[\s\S]*--color-brand:\s*#e11d48
Box uses it => has div.bg-brand
Background is right => css div|background-color|#e11d48

# Project: real components | Pieces you will build on every site. Click each one, read it, change it.
@ Buttons | Main, outline and quiet.
<div class="flex flex-wrap gap-3 p-4">
  <button class="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-5 py-2 rounded-lg transition">Save</button>
  <button class="border-2 border-teal-600 text-teal-700 hover:bg-teal-50 font-semibold px-5 py-2 rounded-lg transition">Edit</button>
  <button class="text-gray-600 hover:bg-gray-100 px-5 py-2 rounded-lg transition">Cancel</button>
</div>
@ Navbar | Links hide on small screens.
<nav class="flex items-center justify-between bg-white shadow px-6 py-4">
  <a class="text-xl font-bold text-orange-600">Milo</a>
  <div class="hidden sm:flex gap-6 text-gray-600">
    <a class="hover:text-orange-600">Home</a><a class="hover:text-orange-600">Shop</a><a class="hover:text-orange-600">Help</a>
  </div>
  <button class="bg-orange-600 text-white px-4 py-2 rounded-full">Log in</button>
</nav>
@ Product card | Picture, text, price, button.
<div class="m-4 w-64 rounded-2xl overflow-hidden shadow-lg bg-white group">
  <div class="overflow-hidden"><img src="beach.jpg" alt="Beach" class="w-full h-36 object-cover group-hover:scale-110 transition duration-500"></div>
  <div class="p-5">
    <h3 class="font-bold text-lg">Beach trip</h3>
    <p class="text-gray-600 text-sm mt-1">Two days of sun and sand.</p>
    <div class="flex items-center justify-between mt-4"><b class="text-xl">$120</b><button class="bg-sky-600 text-white px-4 py-2 rounded-lg">Book</button></div>
  </div>
</div>
@ Alert and badge | Small messages.
<div class="flex gap-3 items-center bg-red-50 border border-red-300 text-red-800 p-4 rounded-lg" role="alert"><b>Oops!</b> Your card was declined.</div>
<span class="inline-block mt-3 bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">In stock</span>
@ Login form | Labels, focus rings and a full-width button.
<form class="max-w-xs m-4 p-6 bg-white rounded-xl shadow space-y-4">
  <div><label for="e" class="block text-sm font-medium mb-1">Email</label>
  <input id="e" type="email" name="email" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"></div>
  <button class="w-full bg-sky-600 text-white py-2 rounded-lg hover:bg-sky-700">Log in</button>
</form>
@ Toggle switch | A real checkbox under a nice skin.
<label class="inline-flex items-center gap-3 p-4 cursor-pointer">
  <input type="checkbox" class="peer sr-only" checked>
  <span class="relative w-12 h-7 rounded-full bg-gray-300 peer-checked:bg-teal-600 transition after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5"></span>
  Sound
</label>
@ Loading skeleton | Grey blocks while waiting.
<div class="animate-pulse flex gap-4 p-4"><div class="size-14 rounded-full bg-gray-300"></div><div class="flex-1 space-y-3 py-1"><div class="h-4 bg-gray-300 rounded w-3/4"></div><div class="h-4 bg-gray-300 rounded"></div></div></div>
@ Hero section | The top of a landing page.
<section class="bg-linear-to-br from-sky-600 to-teal-500 text-white text-center px-6 py-16">
  <h1 class="text-4xl sm:text-5xl font-extrabold text-balance">Learn to build websites</h1>
  <p class="mt-4 text-lg text-white/90">One tag at a time.</p>
  <button class="mt-8 bg-white text-sky-700 font-bold px-8 py-3 rounded-full hover:scale-105 transition">Start</button>
</section>
? Which hides a menu on phones only? | hidden sm:flex | sm:hidden flex | flex hidden
? What rounds the corners of a picture inside a card? | overflow-hidden on the card | rounded on the page | object-fit
! Final boss: landing page | Build a *nav* that is flex, a hero *section* with a gradient and a big *h1*, and a *grid* that goes to 3 columns from *md* with three cards. Add a hover effect somewhere.
<nav class="">

</nav>
<section class="">

</section>
<div class="">

</div>
---
<nav class="flex justify-between p-4"><b>Logo</b><a>Login</a></nav>
<section class="bg-linear-to-r from-orange-500 to-pink-500 p-12 text-white"><h1 class="text-5xl font-bold">Hello</h1></section>
<div class="grid md:grid-cols-3 gap-4 p-4">
  <div class="p-4 rounded-xl shadow hover:shadow-xl">1</div><div class="p-4 rounded-xl shadow">2</div><div class="p-4 rounded-xl shadow">3</div>
</div>
---
Nav is flex => css nav|display|flex
Hero has a gradient => has section[class*="bg-linear"], section[class*="bg-radial"], section[class*="bg-conic"]
A big heading in the hero => has section h1[class*="text-"]
Three columns from md => has .md\:grid-cols-3
Three cards => count .md\:grid-cols-3 > * 3
A hover effect => code hover:
`});
