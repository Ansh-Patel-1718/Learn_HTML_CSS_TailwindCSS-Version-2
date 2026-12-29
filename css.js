// CSS world. "~ selector" sets the practice page for the cards after it: base CSS --- HTML.
// A card with only declarations goes inside that selector; a card with rules is added as rules; a card starting with < is a full page.
WORLDS.push({ id: 'css', name: 'CSS', place: 'Paint Bay', about: 'The looks. CSS sets colour, size, position and movement.', text: String.raw`
# How CSS works | CSS is a list of rules. Each rule picks elements, then says how they should look.
@ A CSS rule | *selector { property: value; }*. The selector picks, the property is what to change, the value is what to change it to. End each line with a semicolon.
<style>
  h1 {
    color: tomato;
    font-size: 40px;
  }
</style>
<h1>I am styled</h1>
@ Inline CSS | Written in the *style* attribute. Affects one element only. Handy for tests, hard to manage in real sites.
<p style="color: blue">Only me</p>
<p>Not me</p>
@ The <style> tag | CSS inside the page, normally in the head.
<style>
  p { color: green; }
</style>
<p>All paragraphs</p>
<p>turn green</p>
@ External file | The best way for real sites: one *style.css* shared by every page. Join it with *<link>* in the head.
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body><p>In a real project, style.css would paint this page.</p></body>
@ /* comment */ | A note the browser ignores.
<style>
  /* make it purple */
  p { color: purple; }
  /* p { color: red; } this line is switched off */
</style>
<p>Purple</p>
@ The cascade | When two rules are equally strong, the later one wins.
<style>
  p { color: red; }
  p { color: blue; }
</style>
<p>Blue wins because it comes last</p>
@ Specificity | Stronger selectors win, whatever the order: *#id* beats *.class*, which beats a tag. Inline style beats all three.
<style>
  #hero { color: green; }
  .text { color: orange; }
  p { color: red; }
</style>
<p id="hero" class="text">Green: the id is strongest</p>
<p class="text">Orange: class beats tag</p>
<p>Red: only the tag matches</p>
@ !important | Beats almost everything. Avoid it, because it makes CSS hard to fix later.
<style>
  p { color: hotpink !important; }
  #x { color: black; }
</style>
<p id="x">Pink wins by force</p>
@ Inheritance | Text styles (color, font) pass down to children. Box styles (border, padding) do not.
<style>
  div { color: teal; border: 2px solid; padding: 10px; }
</style>
<div>Parent <p>Child: got the colour, not the border</p></div>
@ inherit, initial, unset, revert | *inherit* copies the parent, *initial* uses the CSS default, *unset* picks between those two, *revert* goes back to the browser's style. *all* resets every property at once.
<style>
  div { color: teal; border: 3px solid teal; }
  .a { border: inherit; }
  .b { color: initial; }
  h3 { all: unset; }
</style>
<div>Parent<p class="a">border: inherit</p><p class="b">color: initial</p><h3>all: unset</h3></div>
@ Variables | Save a value under a name that starts with *--* and use it with *var()*. Change it once and everything follows. The second value is a fallback.
<style>
  :root { --brand: tomato; --gap: 16px; }
  h2 { color: var(--brand); }
  p { background: var(--brand); padding: var(--gap); color: var(--text, white); }
</style>
<h2>Same colour</h2>
<p>One variable</p>
? What does each line inside a rule end with? | ; | , | .
? Which selector is strongest? | #menu | .menu | nav
! First paint | Make every paragraph white with a teal background.
<style>

</style>
<p>Paint me</p>
<p>Me too</p>
---
<style>
  p { color: white; background: teal; }
</style>
<p>Paint me</p>
<p>Me too</p>
---
Text is white => css p|color|white
Background is teal => css p|background-color|teal

# Selectors | Selectors decide which elements a rule touches. Yellow shows what was picked.
~ li
body { font-family: sans-serif; }
---
<h2 id="title">Shopping</h2>
<p class="note">Buy today</p>
<ul class="list">
  <li>Milk</li>
  <li class="big">Eggs</li>
  <li>Bread <b>brown</b></li>
</ul>
<p>Bye <b>now</b></p>
<a href="https://example.com">Shop</a>
@ * | Everything.
* { background: gold; }
@ Tag selector | All elements with that tag name.
li { background: gold; }
@ .class | A dot picks every element with that class.
.big { background: gold; }
@ #id | A hash picks the one element with that id.
#title { background: gold; }
@ A, B | A comma means both.
h2, a { background: gold; }
@ A.B | No space: the element must match both.
p.note { background: gold; }
@ A B | A space means anywhere inside.
ul b { background: gold; }
@ A > B | Direct children only.
body > p { background: gold; }
@ A + B | The one element right after.
h2 + p { background: gold; }
@ A ~ B | All later siblings.
h2 ~ p { background: gold; }
@ [attribute] | Has the attribute, whatever its value.
[href] { background: gold; }
@ [attribute="value"] | Exact value. *^=* starts with, *$=* ends with, *\*=* contains, *~=* has the word. Add *i* to ignore capitals.
[class="note"] { background: gold; }
a[href^="https"] { color: red; }
a[href$=".com"] { font-weight: bold; }
a[href*="example"] { font-size: 24px; }
@ Nesting with & | Write rules inside rules. *&* means the parent selector.
.list {
  background: lightyellow;
  li { color: teal; }
  .big { font-size: 24px; }
  &:hover { background: gold; }
}
? Which picks class="card"? | .card | #card | card
? What does ul > li mean? | li directly inside ul | li after ul | ul bigger than li
! Pick carefully | Make only the paragraph with class *note* red, and only the *<b>* inside the list blue.
<style>

</style>
<p class="note">Red please</p>
<p>Leave me</p>
<ul><li>Bread <b>brown</b></li></ul>
<b>Leave me too</b>
---
<style>
  .note { color: red; }
  li b { color: blue; }
</style>
<p class="note">Red please</p>
<p>Leave me</p>
<ul><li>Bread <b>brown</b></li></ul>
<b>Leave me too</b>
---
The note is red => css .note|color|red
Bold in the list is blue => css li b|color|blue
Other paragraph untouched => css p:not(.note)|color|black
Other bold untouched => css body > b|color|black

# Which CSS wins? | Two rules want different things for the same element. This is the priority order that decides, step by step. | which-css-wins | extra
@ Three places to write CSS | *Inline*: in the *style* attribute of one tag. *Internal*: in a *<style>* tag in the head. *External*: in a separate .css file, joined with *<link>*. Most real sites use external.
| Place | Written | Good for | Weak point
| Inline | *style="..."* on a tag | One quick change, emails | Only one element, hard to manage
| Internal | *<style>* in the head | One single page, tests | Other pages cannot use it
| External | *<link rel="stylesheet" href="style.css">* | Whole websites. Saved by the browser, so pages load faster | One more file to load
<style>
  p { color: teal; }
</style>
<p>Internal: teal</p>
<p style="color: tomato">Inline: tomato</p>
@ The priority order | Read it from the top. The first step that gives a winner decides, and everything below is ignored.
| Strength | What | Example
| 1. Strongest | *!important* | *color: red !important;*
| 2. | Inline style | *<p style="color: red">*
| 3. | id selector | *#title*
| 4. | class, attribute, pseudo-class | *.note*, *[type]*, *:hover*
| 5. | tag, pseudo-element | *p*, *::before*
| 6. | Same strength: the later rule wins | the last line
| 7. | Inherited from the parent | text colour of the body
| 8. Weakest | The browser's own style | h1 is big and bold
<style>
  p { color: red; }
  .note { color: orange; }
  #first { color: green; }
</style>
<p>Tag only: red</p>
<p class="note">Class beats tag: orange</p>
<p class="note" id="first">id beats class: green</p>
<p class="note" id="first" style="color: blue">Inline beats id: blue</p>
@ Inline beats internal and external | An inline style is stronger than any selector, even an id. Only *!important* can beat it.
<style>
  #box { color: green; }
</style>
<p id="box" style="color: tomato">Inline wins: tomato</p>
@ Internal or external? | *Neither is stronger by itself.* This is a famous exam question. With equal selectors, the one that comes *later in the head* wins. Here the *<link>* comes first and the *<style>* after it, so internal wins. (The practice file *tomato.css* holds one rule: *p { color: tomato; }*.)
<link rel="stylesheet" href="tomato.css">
<style>
  p { color: teal; }
</style>
<p>Internal comes last, so it wins: teal</p>
@ Now the link comes last | The same two rules in the other order. Now external wins. People often learn "inline, internal, external" as the order: that is only true when the link is written first.
<style>
  p { color: teal; }
</style>
<link rel="stylesheet" href="tomato.css">
<p>External comes last, so it wins: tomato</p>
@ A stronger selector beats the order | The place in the file only counts when the selectors are equally strong. Here the class comes first and still wins.
<style>
  .note { color: teal; }
  p { color: tomato; }
</style>
<p class="note">Teal, although tomato is later</p>
@ Count the points | The strength of a selector is called *specificity*. Count three numbers: ids, classes, tags. Compare the ids first, then the classes, then the tags.
| Selector | ids, classes, tags | School points
| *p* | 0, 0, 1 | 1
| *ul li* | 0, 0, 2 | 2
| *.note* | 0, 1, 0 | 10
| *p.note:hover* | 0, 2, 1 | 21
| *#menu* | 1, 0, 0 | 100
| *#menu .item a* | 1, 1, 1 | 111
| *style="..."* | above all selectors | 1000
<style>
  ul li { color: red; }
  ul .item { color: teal; }
  li { color: orange; }
</style>
<ul><li class="item">0,1,1 beats 0,0,2 and 0,0,1: teal</li></ul>
@ What counts as what | Some parts count as nothing.
| Part | Counts as
| *#id* | an id
| *.class*, *[href]*, *:hover*, *:nth-child()* | a class
| *p*, *::before* | a tag
| *\**, and the signs *>*, *+*, *~* | nothing
| *:where()* | nothing, whatever is inside
| *:is()*, *:not()*, *:has()* | the strongest thing inside the brackets
<style>
  :where(#a) { color: red; }
  p { color: teal; }
</style>
<p id="a">:where() has no strength, so p wins: teal</p>
@ Many classes against one id | The school points 100, 10 and 1 are only a help. Eleven classes are not 110 points: *one id beats any number of classes*.
<style>
  #a { color: teal; }
  .b.b.b.b.b.b.b.b.b.b.b { color: tomato; }
</style>
<p id="a" class="b">One id beats eleven classes: teal</p>
@ Equal strength: last one wins | This is the *C* in CSS: rules flow down like water, and the last one stays. The order of the words in *class="..."* does not matter, only the order in the CSS.
<style>
  .red { color: red; }
  .blue { color: blue; }
</style>
<p class="blue red">Blue: it is later in the CSS</p>
@ !important against everything | It lifts one line above all normal rules, even inline style. If two rules both have it, they fight in the usual way: inline, then specificity, then order.
<style>
  p { color: teal !important; }
  #a { color: red; }
  .c { color: purple !important; }
</style>
<p id="a" style="color: orange">!important beats id and inline: teal</p>
<p class="c">Both important: the class beats the tag: purple</p>
@ Inherited is weak | A value that comes down from a parent loses to *any* rule that touches the child itself, even a weak one.
<style>
  #parent { color: tomato; }
  span { color: teal; }
</style>
<div id="parent">The parent has an id: tomato. <span>The child has its own tag rule: teal.</span></div>
@ What is inherited? | Mostly things about text. Boxes are not inherited, or every child would get its own border. Write *inherit* to pass anything down by force.
| Passed down to children | Not passed down
| color, font-family, font-size, font-weight | margin, padding, border
| line-height, letter-spacing, text-align | width, height, display
| list-style, cursor, visibility | background, position, box-shadow
<style>
  section { color: teal; border: 2px solid; padding: 12px; }
  b { border: inherit; }
</style>
<section>Colour is inherited: <i>teal</i>. The border only by force: <b>inherit</b></section>
@ The browser's own style | Before your CSS, the browser has its own: headings are bold, links are blue, the body has 8px margin. It is the weakest of all, so even *\** beats it.
<style>
  * { font-size: 16px; font-weight: normal; }
</style>
<h1>Not big and not bold any more</h1>
<p>Same size</p>
@ Layers | With *@layer* you choose the order yourself. A later layer beats an earlier one, whatever the selectors. CSS *without a layer beats all layers*. With *!important* this order turns around.
<style>
  @layer base, theme;
  @layer base { #a { color: red; } }
  @layer theme { p { color: teal; } }
</style>
<p id="a">The later layer wins, even against an id: teal</p>
@ Animations and transitions | A running animation beats normal rules, even inline. Only *!important* beats the animation. A running transition is above everything.
<style>
  @keyframes paint { from, to { color: teal; } }
  p { animation: paint 1s infinite; }
  .stop { color: tomato !important; }
</style>
<p style="color: red">The animation beats inline: teal</p>
<p class="stop">!important beats the animation: tomato</p>
@ The full list for experts | The complete cascade, strongest first. *User* means settings a reader made in the browser.
| Order | From
| 1 | Running transitions
| 2 | *!important* from the browser
| 3 | *!important* from the reader
| 4 | *!important* from your CSS
| 5 | Running animations
| 6 | Your normal CSS: inline, then layers, then specificity, then order
| 7 | The reader's normal settings
| 8 | The browser's normal style
<style>
  p { color: tomato; }
  p { color: teal; }
</style>
<p>Same place, same strength, later wins: teal</p>
@ Win without !important | First look which rule wins now, using *Inspect* in your browser: losing lines are crossed out. Then make your selector a little stronger, or move it later. Keep selectors short, and use classes more than ids.
<style>
  .card p { color: gray; }
  .card .price { color: teal; }
</style>
<div class="card"><p>Shoes</p><p class="price">$40: one class more, so it wins</p></div>
? Which is the strongest? | Inline style | An id selector | A class selector
? A page has a style tag and then a link after it. Both set the colour of p. Which wins? | The link, because it comes later | The style tag, because internal is stronger | The one that loads faster
? What is the specificity of #menu .item a? | 1, 1, 1 | 0, 2, 1 | 1, 0, 2
? What beats an inline style? | !important in the CSS | An id selector | A later class
? .a.b.c against #x. Who wins? | #x | .a.b.c | The later one
? Two rules have the same strength. Which wins? | The later one | The first one | The shorter one
? A parent with an id is red. The child has a rule p { color: blue }. What colour is the child? | Blue | Red | Purple
? Which of these is inherited? | color | border | margin
? How strong is the * selector? | 0, 0, 0 | 0, 0, 1 | 0, 1, 0
! Win the fight | The text is red. Make it *green*: add a stronger rule in the CSS. Keep the red rule, do not touch the HTML and do not use *!important*.
<style>
  #box .note { color: red; }

</style>
<div id="box"><p class="note">Make me green</p></div>
---
<style>
  #box .note { color: red; }
  #box p.note { color: green; }
</style>
<div id="box"><p class="note">Make me green</p></div>
---
The text is green => css .note|color|green
The red rule is still there => code #box \.note\s*\{\s*color:\s*red
No !important and no inline style => code ^(?![\s\S]*(!important|style=))

# Pseudo-classes | A single colon picks elements in a certain state or position.
~ button
button { padding: 12px 20px; font-size: 18px; }
---
<button>Try me</button>
@ :hover | The mouse is over it.
button:hover { background: gold; }
@ :active | It is being pressed right now.
button:active { background: tomato; transform: scale(.9); }
~ input
input { padding: 10px; font-size: 16px; }
---
<label>Name <input placeholder="Type here"></label>
@ :focus | It is selected for typing. Click the box.
input:focus { background: lightyellow; outline: 3px solid orange; }
@ :focus-visible | Focused in a way that needs a visible ring, mostly by keyboard. Press Tab. Best choice for buttons and links.
button:focus-visible { outline: 4px solid blue; }
---
<button>Press Tab to reach me</button>
<button>Then me</button>
@ :focus-within | Something inside it has focus.
label:focus-within { background: gold; padding: 10px; }
@ :placeholder-shown | The field is still empty.
input:placeholder-shown { border: 3px dashed gray; }
@ :required and :optional | Fields with or without *required*.
input:required { border: 3px solid red; }
input:optional { border: 3px solid green; }
---
<input required placeholder="Required">
<input placeholder="Optional">
@ :valid and :invalid | The content passes or fails its checks. *:user-invalid* waits until the person has typed.
input:valid { background: palegreen; }
input:invalid { background: pink; }
---
<input type="email" value="wrong">
<input type="email" value="a@b.com">
@ :in-range and :out-of-range | A number inside or outside min and max.
input:in-range { background: palegreen; }
input:out-of-range { background: pink; }
---
<input type="number" min="1" max="10" value="5">
<input type="number" min="1" max="10" value="50">
@ :checked | A ticked box, radio or chosen option.
input:checked + span { color: green; font-weight: bold; }
---
<label><input type="checkbox" checked> <span>Done</span></label>
<label><input type="checkbox"> <span>Click me</span></label>
@ :disabled and :enabled | Switched off or on.
button:disabled { opacity: .3; }
button:enabled { background: gold; }
---
<button disabled>Off</button> <button>On</button>
@ :read-only and :read-write | Fields you cannot or can edit.
input:read-only { background: lightgray; }
input:read-write { background: lightyellow; }
---
<input readonly value="Locked"> <input value="Open">
@ :indeterminate and :default | *indeterminate* is neither yes nor no, like an endless progress bar. *default* is the starting choice.
progress:indeterminate { width: 200px; height: 30px; }
input:default { outline: 4px solid gold; }
---
<progress></progress><br>
<input type="radio" name="r"> <input type="radio" name="r" checked>
@ :link, :visited, :any-link | Links not opened yet, already opened, or both. For the four link states use the order link, visited, hover, active.
a:link { color: blue; }
a:visited { color: purple; }
a:any-link { font-size: 22px; }
---
<a href="https://example.com/new">A link</a>
@ :target | The element whose id is in the address. Click the link.
p:target { background: gold; padding: 10px; }
---
<a href="#one">Go to one</a>
<p id="one">One</p>
~ li
li { font-family: sans-serif; padding: 4px; }
---
<ul>
  <li>1</li><li>2</li><li>3</li><li>4</li><li>5</li><li>6</li>
</ul>
@ :first-child and :last-child | The first or last inside its parent.
li:first-child { background: gold; }
li:last-child { background: skyblue; }
@ :nth-child() | Pick by number: *3*, *odd*, *even*, *3n* (every third), *n+4* (from the fourth). *:nth-last-child()* counts from the end.
li:nth-child(even) { background: #eee; }
li:nth-child(3) { background: gold; }
li:nth-last-child(1) { background: pink; }
@ :nth-of-type() | Counts only the same tag. Also *:first-of-type*, *:last-of-type* and *:only-of-type*.
p:nth-of-type(2) { background: gold; }
---
<h3>Title</h3><p>First p</p><h3>Title</h3><p>Second p</p>
@ :only-child and :empty | The only one in its parent; an element with nothing inside.
b:only-child { background: gold; }
div:empty { height: 30px; background: pink; }
---
<p><b>Alone</b></p>
<div></div>
@ :not() | Everything except.
li:not(:first-child) { background: gold; }
@ :is() and :where() | A short way to list options. *:where()* adds no strength.
:is(h2, h3) b { color: red; }
:where(h2, p) i { color: blue; }
---
<h2>A <b>bold</b> <i>italic</i></h2><h3><b>bold</b></h3><p><i>italic</i></p>
@ :has() | Picks a parent by what is inside it.
div:has(img) { background: gold; padding: 10px; }
---
<div>No picture</div>
<div>Has a picture <img src="cat.jpg" alt="Cat" width="60"></div>
@ :root | The top of the page, the html element. The home for variables.
:root { --c: teal; background: #e6fffb; }
li { color: var(--c); }
@ :lang() and :dir() | By language or text direction.
p:lang(fr) { color: blue; }
p:dir(rtl) { background: gold; }
---
<p lang="fr">Bonjour</p><p dir="rtl">Right to left</p>
@ :open and :modal | An opened details, dialog or select; a dialog opened with showModal(). *:popover-open* is for popovers.
details:open { background: gold; }
---
<details><summary>Open me</summary>Now I am gold</details>
@ :defined and :fullscreen | *defined* means the browser knows the tag. *fullscreen* means it fills the screen.
:not(:defined) { background: pink; }
---
<p>Known</p><my-thing>Unknown tag</my-thing>
? What does li:nth-child(odd) pick? | Items 1, 3, 5... | Items 2, 4, 6... | Only item 1
? Which picks a card that contains an image? | .card:has(img) | .card > img | .card:is(img)
! Zebra list | Give even items a *lightgray* background, and make the last item *red* text.
<style>

</style>
<ul><li>A</li><li>B</li><li>C</li><li>D</li><li>E</li></ul>
---
<style>
  li:nth-child(even) { background: lightgray; }
  li:last-child { color: red; }
</style>
<ul><li>A</li><li>B</li><li>C</li><li>D</li><li>E</li></ul>
---
Item 2 is lightgray => css li:nth-child(2)|background-color|lightgray
Item 4 is lightgray => css li:nth-child(4)|background-color|lightgray
Item 1 is not => css li:nth-child(1)|background-color|transparent
Last item is red => css li:nth-child(5)|color|red

# Pseudo-elements | Two colons style a part of an element, or add something that is not in the HTML.
~ p
p { font: 18px/1.5 sans-serif; }
---
<p>Once upon a time there was a small tag who wanted to become a whole website, one line at a time.</p>
@ ::before and ::after | Adds content at the start or end. *content* is required, even if empty.
p::before { content: "★ "; color: orange; }
p::after { content: " The end."; color: gray; }
@ content | Text, an attribute with *attr()*, a counter, an image, or empty *""* for shapes.
a::after { content: " (" attr(href) ")"; color: gray; }
---
<a href="https://example.com">Example</a>
@ ::first-letter | The first letter, like in old books.
p::first-letter { font-size: 48px; color: tomato; float: left; line-height: 1; }
@ ::first-line | The first line, however long it is.
p::first-line { font-weight: bold; color: teal; }
@ ::selection | Text the reader has selected. Drag over the words.
p::selection { background: gold; color: black; }
@ ::marker | The bullet or number of a list.
li::marker { content: "👉 "; }
---
<ul><li>One</li><li>Two</li></ul>
@ ::placeholder | The hint inside an input.
input::placeholder { color: hotpink; font-style: italic; }
---
<input placeholder="Pink hint">
@ ::file-selector-button | The button of a file input.
input::file-selector-button { background: gold; border: 0; padding: 10px; border-radius: 8px; }
---
<input type="file">
@ ::backdrop | The layer behind an open dialog.
dialog::backdrop { background: rgb(255 80 0 / .6); }
---
<button onclick="d.showModal()">Open</button>
<dialog id="d">Look behind me <form method="dialog"><button>Close</button></form></dialog>
@ ::details-content | The hidden part of a details element. Newer browsers.
details::details-content { background: lightyellow; padding: 10px; }
---
<details open><summary>Title</summary>Styled content</details>
? What must ::before always have? | content | color | display
? How many colons does a pseudo-element use? | Two | One | Three
! Required star | Use *::after* to add a red *\** after each label.
<style>

</style>
<label>Name</label>
<label>Email</label>
---
<style>
  label::after { content: "*"; color: red; }
</style>
<label>Name</label>
<label>Email</label>
---
Uses ::after => code label::?after
Adds a star => css label::after|content|"*"
The star is red => css label::after|color|red

# Colours and units | Every way to write a colour or a size.
~ .box
.box { background: teal; color: white; padding: 24px; font-family: sans-serif; }
---
<div class="box">Paint me</div>
@ Named colours | About 140 names, such as tomato, gold, teal, hotpink, skyblue. Also *transparent*.
background: tomato;
@ Hex | *#rrggbb*: red, green, blue from 00 to ff. *#f60* is short for *#ff6600*. Two more digits set transparency.
background: #ff6600;
@ rgb() | Red, green and blue from 0 to 255. After the slash is transparency.
background: rgb(255 0 100 / 80%);
@ hsl() | Hue is a circle (0 red, 120 green, 240 blue), then saturation, then lightness. Easy to adjust by hand.
background: hsl(280 80% 45%);
@ oklch() | Modern: lightness, chroma (strength), hue. Equal numbers look equally bright. *lab()*, *lch()*, *oklab()* and *hwb()* also exist.
background: oklch(65% 0.2 145);
@ color | The text colour.
color: gold;
@ currentColor | Use the text colour somewhere else.
color: gold;
border: 6px solid currentColor;
@ opacity | Fades the whole element: 0 is invisible, 1 is solid.
opacity: 0.4;
@ color-mix() | Mixes two colours.
background: color-mix(in srgb, red 50%, blue);
@ Relative colours | Start from a colour and change a part of it.
background: hsl(from teal h s calc(l + 30));
@ light-dark() and color-scheme | One colour for light mode and one for dark mode. *color-scheme* says which modes you support.
color-scheme: light dark;
background: light-dark(gold, navy);
color: light-dark(black, white);
@ px | Pixels: a fixed size.
width: 200px;
@ % | A part of the parent's size.
width: 50%;
@ rem and em | *rem* follows the page's text size (normally 16px). *em* follows this element's own text size. Good for text and spacing.
font-size: 2rem;
padding: 1em;
@ vw, vh, vmin, vmax | A percent of the screen's width or height. *dvh*, *svh* and *lvh* handle phone toolbars.
width: 60vw;
height: 40vh;
@ ch, ex, lh | *ch* is the width of a 0, so *60ch* is a nice line length. *lh* is one line of text.
width: 12ch;
@ calc() | Do maths and mix units. Put spaces around + and -.
width: calc(100% - 80px);
@ min(), max(), clamp() | *min* takes the smaller, *max* the larger. *clamp(smallest, ideal, biggest)* grows between limits.
font-size: clamp(16px, 8vw, 60px);
width: min(100%, 300px);
@ Other units | Angles: deg, turn, rad. Time: s, ms. Print: cm, mm, in, pt. Grid: fr.
transform: rotate(-0.02turn);
transition: 200ms;
width: 5cm;
? Which is pure red? | #ff0000 | #00ff00 | #0000ff
? What is 2rem on a normal page? | 32px | 2px | 20px
! Mix it | Give the box a *#ff6600* background, white text, *2rem* text size and *50%* width.
<style>
  .box {

  }
</style>
<div class="box">Mix</div>
---
<style>
  .box { background: #ff6600; color: white; font-size: 2rem; width: 50%; }
</style>
<div class="box">Mix</div>
---
Orange background => css .box|background-color|#ff6600
White text => css .box|color|white
Text is 2rem => css .box|font-size|2rem
Half width => css .box|width|50%

# Fonts and text | Everything about how words look.
~ p
p { font-size: 20px; }
---
<p>The quick brown fox jumps over the lazy dog. Then it takes a very long nap in the warm sun.</p>
@ font-family | The font. List backups, ending with a general one: serif, sans-serif, monospace, cursive or system-ui.
font-family: Georgia, "Times New Roman", serif;
@ @font-face | Loads your own font file and gives it a name.
@font-face {
  font-family: "MyFont";
  src: url("myfont.woff2") format("woff2");
  font-display: swap;
}
p { font-family: "MyFont", cursive; }
@ font-size | How big the letters are.
font-size: 32px;
@ font-weight | How thick, from 100 to 900. 400 is normal and 700 is bold.
font-weight: 800;
@ font-style | italic, oblique or normal.
font-style: italic;
@ font-variant | *small-caps*, *tabular-nums* for equal-width numbers, and more.
font-variant: small-caps;
@ font-stretch | Narrow or wide letters, if the font supports it.
font-family: Arial, sans-serif;
font-stretch: condensed;
@ font (shorthand) | style, weight, size/line-height, family, all in one.
font: italic 700 24px/1.4 Georgia, serif;
@ font-feature-settings, font-variation-settings, font-kerning | Fine control of special font features. Most people rarely need them.
font-kerning: none;
font-feature-settings: "liga" off;
font-variation-settings: "wght" 650;
@ line-height | Space between lines. 1.5 is comfortable for reading.
line-height: 2;
@ letter-spacing | Space between letters.
letter-spacing: 4px;
@ word-spacing | Space between words.
word-spacing: 16px;
@ text-align | left, right, center, justify, start or end. *text-align-last* sets the last line.
text-align: center;
@ text-transform | uppercase, lowercase or capitalize.
text-transform: uppercase;
@ text-decoration | A line on the text: underline, overline or line-through, with a style, colour and thickness.
text-decoration: underline wavy red 2px;
@ text-underline-offset | Distance from the text to its underline.
text-decoration: underline;
text-underline-offset: 8px;
@ text-indent | Pushes the first line in.
text-indent: 50px;
@ text-shadow | x, y, blur, colour. Separate several with commas.
text-shadow: 3px 3px 0 gold, 6px 6px 0 tomato;
@ text-emphasis | Small marks over each letter.
text-emphasis: filled circle tomato;
@ -webkit-text-stroke | An outline around letters. Works in all main browsers.
font-size: 48px;
color: transparent;
-webkit-text-stroke: 2px tomato;
@ white-space | *nowrap* stops line breaks. *pre* and *pre-wrap* keep your spaces.
white-space: nowrap;
@ text-overflow | Shows dots when text is cut. It needs all three lines.
white-space: nowrap;
overflow: hidden;
text-overflow: ellipsis;
@ line-clamp | Cuts after a number of lines. Works through these older-looking properties.
display: -webkit-box;
-webkit-box-orient: vertical;
-webkit-line-clamp: 2;
overflow: hidden;
width: 200px;
@ text-wrap | *balance* evens out headings. *pretty* avoids a lonely last word.
text-wrap: balance;
@ overflow-wrap, word-break, hyphens | How long words break.
width: 90px;
border: 1px solid;
overflow-wrap: break-word;
hyphens: auto;
@ writing-mode | Vertical text. *text-orientation* turns the letters.
writing-mode: vertical-rl;
height: 200px;
@ direction | rtl for right-to-left languages. In real pages, use the HTML *dir* attribute.
direction: rtl;
@ vertical-align | Moves inline things up or down in the line: middle, top, super, sub or a length.
<style>
  img { vertical-align: middle; }
</style>
<p>Text <img src="cat.jpg" alt="Cat" width="70"> in the middle</p>
@ tab-size | How wide a tab is inside pre.
<style>
  pre { tab-size: 8; }
</style>
<pre>	one tab
		two tabs</pre>
@ columns | Splits text into columns like a newspaper. Also *column-gap*, *column-rule*, *column-span*, *break-inside*.
columns: 2;
column-gap: 30px;
column-rule: 2px solid tomato;
@ initial-letter | A big first letter over several lines. Newer browsers.
p::first-letter { initial-letter: 2; -webkit-initial-letter: 2; color: tomato; margin-right: 6px; }
@+ text-decoration-line, text-decoration-style, text-decoration-color | The parts of *text-decoration*, each alone. *text-decoration-thickness* sets how thick the line is.
<style>
  p { font-size: 24px; text-decoration-line: underline; text-decoration-style: wavy; text-decoration-color: tomato; text-decoration-thickness: 2px; }
</style>
<p>Speling mistake</p>
? Which makes text bold? | font-weight: 700 | text-bold: true | font-style: bold
? What does line-height change? | Space between lines | Space between letters | Text size
! Movie title | Make the h1 uppercase, centred, with *10px* letter spacing and any text shadow.
<style>

</style>
<h1>Space cats</h1>
---
<style>
  h1 { text-transform: uppercase; text-align: center; letter-spacing: 10px; text-shadow: 2px 2px red; }
</style>
<h1>Space cats</h1>
---
Uppercase => css h1|text-transform|uppercase
Centred => css h1|text-align|center
10px letter spacing => css h1|letter-spacing|10px
Has a text shadow => cssnot h1|text-shadow|none

# The box model | Every element is a box: content, then padding, then border, then margin.
~ .box
body { font-family: sans-serif; }
.box { background: gold; }
---
<div class="box">I am a box</div>
<div>Neighbour</div>
@ width and height | The size of the box. *auto* fits by itself.
width: 200px;
height: 100px;
@ min-width, max-width, min-height, max-height | Limits. *max-width* keeps pages readable on big screens.
max-width: 300px;
min-height: 120px;
@ fit-content, min-content, max-content | Size from the content. *stretch* fills the space.
width: fit-content;
@ padding | Space inside, between content and border.
padding: 30px;
@ Four sides | One value is all sides. Two are top/bottom, left/right. Four go clockwise: top, right, bottom, left. Works for margin too.
padding: 5px 20px 40px 80px;
@ margin | Space outside, pushing others away.
margin: 30px;
@ margin: auto | Centres a box that has a width.
width: 150px;
margin: 0 auto;
@ Margin collapse | Margins that touch up and down merge: the bigger one wins, they do not add up.
<style>
  p { background: gold; margin: 30px 0; }
</style>
<p>30px below me</p>
<p>30px above me, but the gap is 30, not 60</p>
@ border | width, style, colour. Styles: solid, dashed, dotted, double, groove, ridge, inset, outset.
border: 5px dashed tomato;
@ border-width, border-style, border-color | Each part alone, or one side such as *border-left*.
border-style: solid dotted;
border-width: 2px 10px;
border-color: tomato teal;
@ border-radius | Round corners. 50% makes a circle from a square.
border-radius: 20px;
padding: 20px;
@ corner-shape | Newer: corners that are not round, such as scoop, bevel, notch or squircle.
padding: 24px;
border-radius: 24px;
corner-shape: scoop;
@ border-image | Uses a gradient or picture as the border.
border: 10px solid;
border-image: linear-gradient(red, blue) 1;
padding: 10px;
@ box-sizing | *border-box* counts padding and border inside the width. Most sites set it on everything.
<style>
  div { width: 200px; padding: 20px; border: 5px solid; margin: 8px; }
  .good { box-sizing: border-box; background: palegreen; }
  .old { box-sizing: content-box; background: pink; }
</style>
<div class="good">border-box: 200px</div>
<div class="old">content-box: 250px</div>
@ outline | A line outside the border that takes no space. Used for focus rings.
outline: 4px solid blue;
outline-offset: 6px;
margin: 20px;
@ box-shadow | x, y, blur, spread, colour. *inset* puts it inside.
box-shadow: 0 10px 25px 2px rgb(0 0 0 / .35);
padding: 20px;
margin: 20px;
@ display | *block* takes a full line, *inline* flows in text, *inline-block* flows but has a size, *none* removes it. Also flex, grid, table, contents, flow-root.
display: inline-block;
padding: 20px;
@ visibility | *hidden* is invisible but keeps its space. *display: none* leaves no space.
visibility: hidden;
@ overflow | What happens when content is too big: visible, hidden, scroll, auto or clip.
height: 40px;
width: 80px;
overflow: scroll;
@ aspect-ratio | Keeps a shape, such as 16 / 9.
width: 200px;
aspect-ratio: 16 / 9;
@ resize | Lets the reader drag the corner. Needs overflow.
resize: both;
overflow: auto;
width: 160px;
height: 80px;
@ Logical properties | *inline* is along the text and *block* is across it, so layouts also work right to left: margin-inline, padding-block, border-inline-start, inline-size.
padding-inline: 40px;
padding-block: 10px;
border-inline-start: 8px solid tomato;
@ box-decoration-break | *clone* gives every line of a wrapped inline box its own padding and corners.
<style>
  span { background: gold; padding: 4px 10px; border-radius: 10px; line-height: 2;
    -webkit-box-decoration-break: clone; box-decoration-break: clone; }
</style>
<p style="width: 160px"><span>This text wraps over several lines</span></p>
@+ Every side has its own name | Most box properties have a long name for each side or corner. Learn the pattern and you know about a hundred properties.
| Pattern | Examples
| property-side | margin-top, padding-left, border-bottom
| property-side-part | border-bottom-width, border-left-color, border-top-style
| Corners: up or down first, then left or right | border-top-left-radius, border-bottom-right-radius
| Follows the direction of the text | margin-inline, padding-block-start, border-inline-end, inset-block
<style>
  p { border-bottom-width: 6px; border-bottom-style: solid; border-bottom-color: teal; border-bottom-right-radius: 30px; padding-left: 20px; background: #dfe9e8; }
</style>
<p>Only the bottom and one corner</p>
? Which space is inside the border? | padding | margin | outline
? What does margin: 0 auto do to a box with a width? | Centres it left to right | Removes it | Fills the screen
! Build a card | Style the card: width *200px*, padding *20px*, rounded corners *16px*, a shadow, and centred with auto margins.
<style>
  .card {
    background: gold;

  }
</style>
<div class="card">My card</div>
---
<style>
  .card {
    background: gold; width: 200px; padding: 20px; border-radius: 16px;
    box-shadow: 0 4px 12px gray; margin: 0 auto;
  }
</style>
<div class="card">My card</div>
---
200px wide => css .card|width|200px
20px padding => css .card|padding-top|20px
16px corners => css .card|border-top-left-radius|16px
A shadow => cssnot .card|box-shadow|none
Centred => code margin(-inline)?:\s*(0\s+)?auto|margin:\s*\S+\s+auto

# Backgrounds and gradients | Colours, pictures and smooth blends behind content.
~ .box
.box { height: 180px; padding: 16px; color: white; font: bold 20px sans-serif; }
---
<div class="box">Background</div>
@ background-color | One flat colour.
background-color: tomato;
@ background-image | A picture behind the content.
background-image: url("beach.jpg");
@ background-size | *cover* fills and may crop. *contain* shows it all. Or give a size.
background-image: url("beach.jpg");
background-size: cover;
@ background-repeat | repeat, no-repeat, repeat-x, repeat-y, space or round.
background: teal url("logo.png");
background-size: 60px;
background-repeat: repeat-x;
@ background-position | Where it sits: words, percentages or lengths.
background: teal url("logo.png") no-repeat;
background-size: 80px;
background-position: right bottom;
@ background-attachment | *fixed* stays still while the page scrolls.
background-image: url("beach.jpg");
background-attachment: fixed;
height: 700px;
@ background-clip | How far it reaches: border-box, padding-box, content-box or *text*.
background: linear-gradient(90deg, red, blue);
background-clip: text;
color: transparent;
font-size: 48px;
@ background-origin | Where positioning starts from.
border: 12px dashed gold;
background: teal url("logo.png") no-repeat;
background-size: 60px;
background-origin: content-box;
@ linear-gradient() | A blend in a straight line. Give an angle or a direction, then colours.
background: linear-gradient(to right, tomato, gold);
@ Colour stops | Say where each colour sits. Two stops at the same place give a hard edge.
background: linear-gradient(45deg, tomato 0 33%, gold 33% 66%, teal 66%);
@ radial-gradient() | A blend from the centre outwards.
background: radial-gradient(circle at 30% 30%, gold, tomato, purple);
@ conic-gradient() | A blend around a circle. Makes pie charts.
background: conic-gradient(tomato 0 40%, gold 40% 75%, teal 75%);
width: 180px;
border-radius: 50%;
@ Repeating gradients | *repeating-linear-gradient*, also radial and conic. Makes stripes.
background: repeating-linear-gradient(45deg, teal 0 15px, darkcyan 15px 30px);
@ Many backgrounds | Separate with commas. The first is on top.
background: linear-gradient(rgb(0 0 0 / .6), transparent), url("beach.jpg") center / cover;
@ background (shorthand) | colour, image, position / size, repeat.
background: navy url("logo.png") center / 80px no-repeat;
@ background-blend-mode | Mixes background layers together.
background: tomato url("beach.jpg") center / cover;
background-blend-mode: multiply;
? Which makes a picture fill the box, cropping if needed? | cover | contain | 100px
? Which gradient makes a pie chart? | conic-gradient | linear-gradient | radial-gradient
! Hero banner | Give the box *beach.jpg* as its background, make it cover the box, and centre it.
<style>
  .hero {
    height: 200px;

  }
</style>
<div class="hero"></div>
---
<style>
  .hero {
    height: 200px;
    background-image: url("beach.jpg"); background-size: cover; background-position: center;
  }
</style>
<div class="hero"></div>
---
Beach picture => code url\(["']?beach\.jpg
Covers the box => css .hero|background-size|cover
Centred => css .hero|background-position|center

# Positioning | Put things exactly where you want them: relative, absolute, fixed and sticky, and who is on top. | position-and-layers
~ .b
.wrap { background: #eee; padding: 20px; height: 200px; position: relative; font-family: sans-serif; }
.a, .b, .c { width: 70px; height: 50px; color: white; padding: 6px; }
.a { background: teal; } .b { background: tomato; } .c { background: navy; }
---
<div class="wrap">
  <div class="a">A</div>
  <div class="b">B</div>
  <div class="c">C</div>
</div>
@+ The position property | It has two jobs: it says *what a box is measured from*, and if its *old space stays*. Then *top*, *right*, *bottom* and *left* move it. Click each value below and watch the red box.
position: relative;
top: 20px;
left: 60px;
@ position: static | The default. top, left and z-index do nothing.
position: static;
left: 50px;
@ position: relative | Measured from *its own normal place*: here 50px from the left and 10px down. Its old space stays empty, so A and C do not move.
position: relative;
left: 50px;
top: 10px;
@ position: absolute | Measured from *the nearest parent that is not static*, here the grey box. It leaves the flow and keeps no space, so C moves up to take its place.
position: absolute;
top: 10px;
right: 10px;
@+ Parent relative, child absolute | The pair you will use most. The parent gets *relative* and does not move: it only becomes the thing to measure from. The child gets *absolute* and goes to its corner.
<style>
  body { font-family: sans-serif; padding: 20px; }
  .card { position: relative; width: 200px; padding: 40px 20px; background: #dfe9e8; border-radius: 12px; }
  .badge { position: absolute; top: 10px; right: 10px; background: tomato; color: white; padding: 4px 10px; border-radius: 20px; }
</style>
<div class="card">Shoes <span class="badge">New</span></div>
@+ Forgot the relative parent | The most common mistake. The second card has no *relative*, so its badge measures from the whole page and flies to the page corner. Add *position: relative* to *.two* to bring it home.
<style>
  body { font-family: sans-serif; padding: 50px 20px; }
  div { width: 180px; padding: 30px 20px; margin-bottom: 16px; background: #dfe9e8; border-radius: 12px; }
  .one { position: relative; }
  .two { background: #f1e4d8; }
  span { position: absolute; top: 8px; right: 8px; background: tomato; color: white; padding: 4px 10px; border-radius: 20px; }
</style>
<div class="one">Has relative <span>1</span></div>
<div class="two">Forgot it <span>2</span></div>
@+ Words on a picture | The frame is *relative*, the words are *absolute* at the bottom.
<style>
  body { font-family: sans-serif; }
  .frame { position: relative; width: 280px; }
  .frame img { width: 100%; display: block; }
  .frame p { position: absolute; bottom: 0; left: 0; right: 0; margin: 0; padding: 12px; background: rgb(20 35 45 / 0.75); color: white; }
</style>
<div class="frame"><img src="beach.jpg" alt="Beach"><p>Two days by the sea</p></div>
@+ In the exact middle | *inset: 0* touches all four sides, and *margin: auto* shares the free space equally.
<style>
  .room { position: relative; height: 200px; background: #dfe9e8; }
  .box { position: absolute; inset: 0; margin: auto; width: 90px; height: 60px; background: tomato; }
</style>
<div class="room"><div class="box"></div></div>
@ position: fixed | Measured from *the screen*, so it stays when you scroll. It keeps no space. For menus and chat buttons.
<style>
  .chat { position: fixed; right: 16px; bottom: 16px; background: tomato; color: white; padding: 14px; border-radius: 30px; }
</style>
<div style="height: 900px; background: linear-gradient(white, skyblue)">Scroll me</div>
<div class="chat">I stay</div>
@ position: sticky | Scrolls normally, then sticks at the point you set. It needs an edge such as *top: 0*, or it never sticks.
<style>
  h3 { position: sticky; top: 0; background: gold; margin: 0; padding: 10px; }
  p { height: 200px; }
</style>
<h3>Section A</h3><p>Scroll down</p>
<h3>Section B</h3><p>Keep going</p>
<h3>Section C</h3><p>The end</p>
@+ Which one should I use? | *relative*: small moves, or being the parent. *absolute*: badges, close buttons, words on pictures. *fixed*: always on the screen. *sticky*: headings that stay while you scroll. Scroll the preview to see all four.
<style>
  body { margin: 0; font-family: sans-serif; }
  h3 { position: sticky; top: 0; margin: 0; padding: 12px; background: #2f6f73; color: white; z-index: 1; }
  .card { position: relative; margin: 20px; padding: 50px 20px; background: #dfe9e8; border-radius: 12px; }
  .badge { position: absolute; top: 10px; right: 10px; background: tomato; color: white; padding: 4px 10px; border-radius: 20px; }
  .chat { position: fixed; right: 16px; bottom: 16px; padding: 12px 18px; background: navy; color: white; border-radius: 30px; }
</style>
<h3>sticky</h3>
<div class="card">relative <span class="badge">absolute</span></div>
<div class="card">relative <span class="badge">absolute</span></div>
<div class="card">relative <span class="badge">absolute</span></div>
<div class="chat">fixed</div>
@ top, right, bottom, left and inset | Distances from each edge. *inset* sets all four. *inset: 0* fills the parent.
position: absolute;
inset: 20px;
width: auto;
height: auto;
@ z-index | Who is on top. Higher wins. Needs a position other than static, or a flex or grid parent.
position: relative;
top: -30px;
z-index: 5;
@ isolation | *isolate* starts a new stack, so the z-indexes inside do not mix with the rest.
<style>
  .card { isolation: isolate; position: relative; background: gold; padding: 20px; }
  .card span { position: absolute; inset: 5px; background: orange; z-index: -1; }
</style>
<div class="card">Safe layers<span></span></div>
@ float | Pushes a thing left or right and lets text wrap around it.
<style>
  img { float: left; margin-right: 12px; }
</style>
<img src="cat.jpg" alt="Cat" width="100">
<p>The text flows around the picture, just like in a magazine. Floats were once used for whole layouts. Today we use flexbox and grid.</p>
@ clear | Moves below floated things: left, right or both.
<style>
  img { float: left; }
  .next { clear: both; background: gold; }
</style>
<img src="cat.jpg" alt="Cat" width="80">
<p>Beside the cat</p>
<p class="next">Below the cat</p>
@ object-fit | How a picture fills its box: cover, contain, fill, none or scale-down.
<style>
  img { width: 130px; height: 130px; background: #ccc; }
  .a { object-fit: cover; }
  .b { object-fit: contain; }
  .c { object-fit: fill; }
</style>
<img class="a" src="beach.jpg" alt="cover">
<img class="b" src="beach.jpg" alt="contain">
<img class="c" src="beach.jpg" alt="fill">
@ object-position | Which part of the picture shows.
<style>
  img { width: 100px; height: 150px; object-fit: cover; object-position: right; }
</style>
<img src="beach.jpg" alt="Beach">
@ Anchor positioning | Newer: ties one element to another. Used for tooltips and menus.
<style>
  button { anchor-name: --btn; margin: 80px; }
  .tip { position: absolute; position-anchor: --btn; position-area: top; background: navy; color: white; padding: 8px; }
</style>
<button>Button</button>
<div class="tip">I follow the button</div>
? What does an absolute element measure from? | The nearest parent that is not static | The page's first element | Its next sibling
? Which stays on screen while you scroll? | fixed | relative | static
! Badge | Put the red badge in the top right corner of the icon: *absolute*, with top and right at *0*. Make the icon its anchor with *relative*.
<style>
  .icon { width: 90px; height: 90px; background: teal; }
  .badge { background: red; color: white; padding: 4px 8px; }
</style>
<div class="icon"><span class="badge">3</span></div>
---
<style>
  .icon { width: 90px; height: 90px; background: teal; position: relative; }
  .badge { background: red; color: white; padding: 4px 8px; position: absolute; top: 0; right: 0; }
</style>
<div class="icon"><span class="badge">3</span></div>
---
Icon is relative => css .icon|position|relative
Badge is absolute => css .badge|position|absolute
At the top => css .badge|top|0
On the right => css .badge|right|0

# Flexbox | Lines things up in a row or a column. Best for menus, button groups and centring.
~ .row
.row { display: flex; background: #eee; min-height: 180px; font-family: sans-serif; }
.row div { background: teal; color: white; padding: 16px; margin: 2px; }
.row .b { background: tomato; padding: 26px 16px; }
---
<div class="row">
  <div class="a">1</div>
  <div class="b">2</div>
  <div class="c">3</div>
</div>
@ display: flex | Put it on the parent. The children line up in a row. *inline-flex* keeps the parent small.
display: flex;
@ flex-direction | row, row-reverse, column or column-reverse. This sets the main direction.
flex-direction: column;
@ justify-content | Places items along the main direction: flex-start, center, flex-end, space-between, space-around or space-evenly.
justify-content: space-between;
@ align-items | Places items across: stretch, flex-start, center, flex-end or baseline.
align-items: center;
@ Perfect centring | The famous three lines.
display: flex;
justify-content: center;
align-items: center;
@ gap | Space between items, but not at the edges. *row-gap* and *column-gap* set one direction.
gap: 24px;
@ flex-wrap | Lets items move to a new line when there is no room. *flex-flow* sets direction and wrap together.
.row { flex-wrap: wrap; }
.row div { width: 45%; }
@ align-content | Places the lines when there are several.
.row { flex-wrap: wrap; align-content: space-between; }
.row div { width: 60%; }
@ flex-grow | Takes a share of the free space. 0 means do not grow.
.a { flex-grow: 1; }
.c { flex-grow: 2; }
@ flex-shrink | How much it may shrink when space is short. 0 means never.
.row div { width: 300px; }
.a { flex-shrink: 0; }
@ flex-basis | The starting size before growing or shrinking.
.b { flex-basis: 150px; }
@ flex (shorthand) | grow, shrink, basis. *flex: 1* makes equal columns.
.row div { flex: 1; }
@ align-self | One item places itself across.
.a { align-self: flex-end; }
@ order | Changes the visual order. Screen readers still follow the HTML.
.a { order: 3; }
@ margin auto trick | An auto margin eats all the free space. Pushes a login button to the far side.
.row .c { margin-left: auto; }
? Which one centres items along the row? | justify-content: center | align-items: center | text-align: center
? Which adds space between items? | gap | space | padding-between
! Navbar | Use flex to put the logo on the left and the links on the right, centred up and down, with a *16px* gap.
<style>
  nav { background: gold; height: 70px; }
</style>
<nav>
  <b>Logo</b>
  <div>Home Shop Help</div>
</nav>
---
<style>
  nav { background: gold; height: 70px; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
</style>
<nav>
  <b>Logo</b>
  <div>Home Shop Help</div>
</nav>
---
Uses flex => css nav|display|flex
Pushed apart => css nav|justify-content|space-between
Centred up and down => css nav|align-items|center
16px gap => css nav|column-gap|16px

# Grid | Rows and columns at the same time. Best for whole pages and galleries.
~ .grid
.grid { display: grid; gap: 8px; background: #eee; font-family: sans-serif; }
.grid div { background: teal; color: white; padding: 14px; }
.grid .a { background: tomato; }
---
<div class="grid">
  <div class="a">1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
@ display: grid | Put it on the parent. Nothing much changes until you add columns.
display: grid;
@ grid-template-columns | The columns and their widths. *fr* is a share of free space.
grid-template-columns: 1fr 2fr 1fr;
@ repeat() | Saves typing.
grid-template-columns: repeat(3, 1fr);
@ grid-template-rows | The heights of the rows.
grid-template-columns: 1fr 1fr;
grid-template-rows: 100px 50px 50px;
@ gap, row-gap, column-gap | Space between cells.
grid-template-columns: 1fr 1fr 1fr;
gap: 30px 10px;
@ minmax() | At least this, at most that.
grid-template-columns: minmax(100px, 200px) 1fr;
@ auto-fit and auto-fill | As many columns as fit. A responsive gallery in one line. Drag the preview narrower.
grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
@ grid-column | Which columns an item covers. *span 2* means two wide, *1 / 3* means from line 1 to line 3, *1 / -1* means all.
.grid { grid-template-columns: repeat(3, 1fr); }
.a { grid-column: span 2; }
@ grid-row | Which rows it covers.
.grid { grid-template-columns: repeat(3, 1fr); }
.a { grid-row: span 2; }
@ grid-template-areas | Draw the layout with words. Then give each part its *grid-area*.
.grid {
  grid-template-columns: 90px 1fr;
  grid-template-areas:
    "head head"
    "side main"
    "foot foot";
}
.h { grid-area: head; } .s { grid-area: side; }
.m { grid-area: main; } .f { grid-area: foot; }
---
<div class="grid">
  <div class="h">Header</div><div class="s">Side</div>
  <div class="m">Main</div><div class="f">Footer</div>
</div>
@ grid-auto-rows and grid-auto-columns | The size of rows or columns you did not name.
grid-template-columns: 1fr 1fr;
grid-auto-rows: 90px;
@ grid-auto-flow | *column* fills sideways. *dense* fills holes.
grid-template-rows: 60px 60px;
grid-auto-flow: column;
@ justify-items and align-items | Place content inside each cell. *place-items* does both at once.
grid-template-columns: repeat(3, 1fr);
grid-auto-rows: 80px;
place-items: center;
@ justify-content and align-content | Place the whole grid inside the parent. *place-content* does both.
grid-template-columns: 60px 60px 60px;
justify-content: center;
@ justify-self and align-self | One item places itself. *place-self* does both.
.grid { grid-template-columns: repeat(3, 1fr); grid-auto-rows: 90px; }
.a { place-self: end; }
@ Subgrid | An inner grid uses the lines of the outer one.
.grid { grid-template-columns: 1fr 2fr 1fr; }
.in { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; background: gold; }
---
<div class="grid">
  <div>1</div><div>2</div><div>3</div>
  <section class="in"><div>4</div><div>lines up</div><div>6</div></section>
</div>
? What does 1fr mean? | One share of the free space | One pixel | One row
? How does an item cover two columns? | grid-column: span 2 | grid-row: span 2 | columns: 2
! Photo gallery | Make a grid of *3* equal columns with a *10px* gap. The first item should cover *2* columns.
<style>
  .g div { background: tomato; padding: 20px; }
</style>
<div class="g">
  <div class="first">1</div><div>2</div><div>3</div><div>4</div><div>5</div>
</div>
---
<style>
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .g div { background: tomato; padding: 20px; }
  .first { grid-column: span 2; }
</style>
<div class="g">
  <div class="first">1</div><div>2</div><div>3</div><div>4</div><div>5</div>
</div>
---
Uses grid => css .g|display|grid
Three equal columns => code grid-template-columns:\s*(repeat\(\s*3\s*,\s*1fr\s*\)|1fr\s+1fr\s+1fr)
10px gap => css .g|column-gap|10px
First covers two => code grid-column:\s*(span\s*2|1\s*/\s*(3|span\s*2))|grid-column-end:\s*(3|span 2)

# Lists, tables and controls | Properties for special elements and for how people use them.
~ ul
ul { font: 18px sans-serif; }
---
<ul><li>First</li><li>Second</li><li>Third</li></ul>
@ list-style | The bullet: disc, circle, square, decimal, lower-roman, none or an emoji. *list-style-position* is inside or outside, *list-style-image* uses a picture.
list-style: square inside;
@ Remove bullets | Used in almost every menu.
list-style: none;
padding: 0;
@ Counters | Number anything yourself with *counter-reset*, *counter-increment* and *counter()*. *@counter-style* makes your own numbering.
ul { counter-reset: step; list-style: none; }
li { counter-increment: step; }
li::before { content: "Step " counter(step) ": "; color: tomato; }
@ quotes | The marks used by *<q>*.
<style>
  q { quotes: "«" "»"; }
</style>
<p>She said <q>hello</q>.</p>
~ table
td, th { border: 2px solid teal; padding: 8px; }
---
<table>
  <caption>Scores</caption>
  <tr><th>Name</th><th>Points</th></tr>
  <tr><td>Leo</td><td></td></tr>
</table>
@ border-collapse | *collapse* merges the double borders.
border-collapse: collapse;
@ border-spacing | The gap between cells when they are not merged.
border-spacing: 14px;
@ caption-side | Moves the caption: top or bottom.
caption-side: bottom;
@ empty-cells | Hides cells with nothing in them.
empty-cells: hide;
@ table-layout | *fixed* gives equal columns and ignores the content.
table-layout: fixed;
width: 100%;
~ .box
.box { padding: 24px; background: gold; font-family: sans-serif; width: 200px; }
---
<div class="box">Use the mouse on me</div>
@ cursor | The mouse pointer: pointer, grab, not-allowed, wait, text, move, crosshair, zoom-in, help and more.
cursor: pointer;
@ pointer-events | *none* lets clicks pass through.
button { pointer-events: none; }
---
<button onclick="alert('hi')">You cannot click me</button>
@ user-select | *none* stops text being selected; *all* selects everything with one click.
user-select: none;
@ touch-action | Which finger gestures the browser handles: none, pan-x, pan-y, manipulation.
touch-action: manipulation;
@ accent-color | Colours checkboxes, radios, sliders and progress bars.
input, progress { accent-color: tomato; }
---
<input type="checkbox" checked> <input type="radio" checked> <input type="range"> <progress value=".6"></progress>
@ caret-color | The blinking typing line.
input { caret-color: red; font-size: 28px; }
---
<input value="Click here">
@ appearance | *none* removes the browser's own style so you can draw your own.
input { appearance: none; width: 30px; height: 30px; border: 3px solid teal; border-radius: 8px; }
input:checked { background: teal; }
---
<input type="checkbox" checked> <input type="checkbox">
@ field-sizing | *content* makes a field grow as you type. Newer browsers.
textarea { field-sizing: content; min-width: 100px; }
---
<textarea>Type more here</textarea>
@ scroll-behavior | *smooth* makes jumps glide.
html { scroll-behavior: smooth; }
---
<a href="#end">Glide down</a>
<div style="height: 900px"></div>
<p id="end">Arrived!</p>
@ scroll-snap | Scrolling stops neatly on each item. *scroll-snap-type* goes on the parent and *scroll-snap-align* on the children.
.s { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; }
.s div { flex: 0 0 100%; height: 140px; scroll-snap-align: start; background: teal; }
.s div:nth-child(2) { background: tomato; }
---
<div class="s"><div>Swipe</div><div>Two</div><div>Three</div></div>
@ scroll-margin and scroll-padding | Leaves room above a jump target, for example under a fixed header.
h2 { scroll-margin-top: 60px; }
---
<a href="#t">Jump</a><div style="height: 600px"></div><h2 id="t">60px of room above me</h2><div style="height: 600px"></div>
@ scrollbar-width, scrollbar-color, scrollbar-gutter | Style the scrollbar, or keep space for it.
height: 80px;
overflow: auto;
line-height: 3;
scrollbar-width: thin;
scrollbar-color: tomato lightyellow;
@ overscroll-behavior | *contain* stops the page behind from scrolling when you reach the end.
height: 80px;
overflow: auto;
line-height: 4;
overscroll-behavior: contain;
? How do you remove list bullets? | list-style: none | bullet: 0 | text-decoration: none
? Which colours a checkbox easily? | accent-color | check-color | color
! Clean menu | Remove the bullets and padding from the list, and make each item show the *pointer* cursor.
<style>

</style>
<ul><li>Home</li><li>Shop</li></ul>
---
<style>
  ul { list-style: none; padding: 0; }
  li { cursor: pointer; }
</style>
<ul><li>Home</li><li>Shop</li></ul>
---
No bullets => css ul|list-style-type|none
No padding => css ul|padding-left|0
Pointer cursor => css li|cursor|pointer

# Transforms | Move, turn, stretch and tilt without disturbing the neighbours.
~ .box
body { padding: 40px; }
.box { width: 110px; height: 110px; background: tomato; color: white; font: bold 20px sans-serif; }
.ghost { width: 110px; height: 110px; outline: 2px dashed gray; }
---
<div class="ghost"><div class="box">Box</div></div>
@ translate() | Moves. Percent uses the element's own size. *translateX* and *translateY* move one way.
transform: translate(60px, 30px);
@ rotate() | Turns clockwise. Use a minus for the other way.
transform: rotate(30deg);
@ scale() | Grows or shrinks. 1 is normal. *scaleX(-1)* mirrors.
transform: scale(1.4);
@ skew() | Slants it.
transform: skew(20deg, 5deg);
@ Combine | Put several in one line. The order matters.
transform: translateX(60px) rotate(45deg) scale(.7);
@ translate, rotate, scale properties | Newer: each has its own property, easier to animate separately.
translate: 40px 10px;
rotate: 20deg;
scale: 1.2;
@ transform-origin | The point it turns around.
transform-origin: top left;
transform: rotate(30deg);
@ perspective and 3D | *perspective* on the parent adds depth. Then use rotateX, rotateY, rotateZ, translateZ or rotate3d.
.ghost { perspective: 300px; }
.box { transform: rotateY(50deg); }
@ transform-style and backface-visibility | Together they make a flip card. Hover over it.
.ghost { perspective: 500px; }
.card { width: 110px; height: 110px; position: relative; transform-style: preserve-3d; transition: 0.6s; }
.ghost:hover .card { transform: rotateY(180deg); }
.card div { position: absolute; inset: 0; backface-visibility: hidden; background: gold; padding: 10px; }
.card .back { background: teal; color: white; transform: rotateY(180deg); }
---
<div class="ghost"><div class="card"><div>Front</div><div class="back">Back</div></div></div>
@ matrix() | All transforms as six numbers. Tools write this; people rarely do.
transform: matrix(1, 0.3, -0.3, 1, 30, 0);
? Which turns an element? | rotate() | skew() | translate()
? What does scale(2) do? | Doubles the size | Moves it 2px | Turns it twice
! Tilted photo | Rotate the picture *-8deg* and scale it to *1.2*, in one *transform*.
<style>
  img { width: 140px; margin: 50px; }
</style>
<img src="cat.jpg" alt="Cat">
---
<style>
  img { width: 140px; margin: 50px; transform: rotate(-8deg) scale(1.2); }
</style>
<img src="cat.jpg" alt="Cat">
---
Turned and scaled => css img|transform|rotate(-8deg) scale(1.2)

# Transitions | Make a change happen smoothly instead of at once. Hover over the box in each card.
~ .box
.box { width: 120px; height: 120px; background: teal; color: white; font: 18px sans-serif; }
.box:hover { background: tomato; width: 240px; border-radius: 40px; }
---
<div class="box">Hover me</div>
@ No transition | The change is sudden. Compare it with the next cards.
.box { transition: none; }
@ transition | property, duration, easing, delay. *all* means every change.
transition: all 0.5s ease;
@ transition-property | Which properties move smoothly.
transition-property: width;
transition-duration: 1s;
@ transition-duration | How long: seconds (s) or milliseconds (ms).
transition-property: all;
transition-duration: 2s;
@ transition-timing-function | The rhythm: linear, ease, ease-in, ease-out or ease-in-out.
transition: all 1s;
transition-timing-function: ease-in-out;
@ cubic-bezier() | Your own rhythm. Numbers above 1 overshoot, like a spring.
transition: all 0.6s cubic-bezier(.3, 1.8, .5, 1);
@ steps() | Jumps in steps, like an old clock.
transition: all 1s steps(5);
@ linear() | A rhythm made of many points. Can copy a real bounce.
transition: all 1s linear(0, 0.4 20%, 1 45%, 0.8 60%, 1 75%, 0.95 87%, 1);
@ transition-delay | Wait before starting.
transition: all 0.4s;
transition-delay: 0.5s;
@ Several at once | Separate with commas, each with its own time.
transition: width 0.3s, background 1s, border-radius 0.3s 0.5s;
@ @starting-style and allow-discrete | Lets things fade in from *display: none*. Newer browsers.
[popover] {
  opacity: 0; translate: 0 40px;
  transition: all 0.5s allow-discrete;
}
[popover]:popover-open {
  opacity: 1; translate: 0 0;
  @starting-style { opacity: 0; translate: 0 40px; }
}
---
<button popovertarget="p">Open</button>
<div id="p" popover>I slide in</div>
@ interpolate-size | Lets height animate to *auto*. Newer Chromium browsers.
:root { interpolate-size: allow-keywords; }
.more { height: 24px; overflow: hidden; transition: height 0.5s; background: gold; }
.more:hover { height: auto; }
---
<div class="more">Hover me<br>Line two<br>Line three<br>Line four</div>
? Where do you usually write the transition? | On the normal state | Only on :hover | In the HTML
? Which rhythm keeps one constant speed? | linear | ease | ease-in
! Smooth button | Make the button turn *tomato* on hover, changing smoothly over *0.3s*.
<style>
  button { background: gold; padding: 16px; }
</style>
<button>Buy</button>
---
<style>
  button { background: gold; padding: 16px; transition: 0.3s; }
  button:hover { background: tomato; }
</style>
<button>Buy</button>
---
Takes 0.3 seconds => css button|transition-duration|0.3s
Has a hover rule => code button:hover\s*\{[^}]*tomato

# Animations | Movement that runs by itself. Describe the steps in *@keyframes*, then attach them.
~ .box
body { padding: 30px; }
.box { width: 80px; height: 80px; background: tomato; border-radius: 12px; }
@keyframes slide {
  from { transform: translateX(0); }
  to   { transform: translateX(200px); background: teal; }
}
---
<div class="box"></div>
@ @keyframes | A named list of steps. Use *from* and *to*, or percentages.
@keyframes dance {
  0%   { transform: rotate(0); }
  25%  { transform: rotate(20deg); }
  75%  { transform: rotate(-20deg); }
  100% { transform: rotate(0); }
}
.box { animation: dance 1s infinite; }
@ animation-name and animation-duration | The two you always need: which keyframes, and how long.
animation-name: slide;
animation-duration: 2s;
@ animation-iteration-count | How many times: a number or *infinite*.
animation: slide 1s;
animation-iteration-count: 3;
@ animation-direction | normal, reverse, alternate (there and back) or alternate-reverse.
animation: slide 1s infinite;
animation-direction: alternate;
@ animation-timing-function | The rhythm, same choices as transitions.
animation: slide 1.5s infinite alternate;
animation-timing-function: steps(6);
@ animation-delay | Wait first. A minus value starts part-way through.
animation: slide 1s;
animation-delay: 1s;
@ animation-fill-mode | *forwards* keeps the end look, *backwards* uses the start look during the delay, *both* does both.
animation: slide 1s;
animation-fill-mode: forwards;
@ animation-play-state | *paused* or *running*. Hover to pause.
.box { animation: slide 2s infinite alternate; }
.box:hover { animation-play-state: paused; }
@ animation (shorthand) | name, duration, easing, delay, count, direction, fill.
animation: slide 1.2s ease-in-out 0.2s infinite alternate both;
@ Several animations | Separate with commas.
@keyframes fade { to { opacity: .2; } }
.box { animation: slide 2s infinite alternate, fade 0.5s infinite alternate; }
@ animation-composition | *add* combines the animation with the element's own transform instead of replacing it.
transform: translateY(60px);
animation: slide 2s infinite alternate;
animation-composition: add;
@ animation-timeline: scroll() | The animation follows the scroll position. Scroll the preview. Newer browsers.
@keyframes grow { from { width: 0; } to { width: 100%; } }
.bar { position: fixed; top: 0; left: 0; height: 10px; background: tomato; animation: grow linear; animation-timeline: scroll(); }
---
<div class="bar"></div>
<div style="height: 1200px">Scroll down and watch the bar</div>
@ animation-timeline: view() | The animation runs as the element comes into view. *animation-range* sets when.
@keyframes appear { from { opacity: 0; scale: .5; } }
img { animation: appear linear both; animation-timeline: view(); animation-range: entry 0% cover 40%; }
---
<p>Scroll down</p><div style="height: 400px"></div>
<img src="cat.jpg" alt="Cat" width="200"><div style="height: 400px"></div>
@ offset-path | Moves along a drawn path. *offset-distance* is how far along.
@keyframes go { to { offset-distance: 100%; } }
.box { width: 30px; height: 30px; offset-path: path("M20 60 C 80 -60, 160 180, 260 40"); animation: go 3s infinite alternate ease-in-out; }
@ View transitions | *@view-transition { navigation: auto; }* cross-fades between two pages of your site. With JavaScript, *document.startViewTransition()* does it inside one page.
<style>
  ::view-transition-group(*) { animation-duration: 0.6s; }
  #b { width: 80px; height: 80px; background: tomato; view-transition-name: b; }
  #b.big { width: 220px; background: teal; margin-left: 40px; }
</style>
<button onclick="document.startViewTransition ? document.startViewTransition(() => b.classList.toggle('big')) : b.classList.toggle('big')">Change</button>
<div id="b"></div>
@ will-change | Tells the browser something will move soon. Use it only to fix a real slowdown.
will-change: transform;
animation: slide 1s infinite alternate;
@ Respect reduced motion | Some people feel sick from movement. Switch it off for them.
.box { animation: slide 1s infinite alternate; }
@media (prefers-reduced-motion: reduce) {
  .box { animation: none; }
}
? What must every animation have? | A name and a duration | A delay | A colour
? Which makes it go there and back? | alternate | reverse | both
! Pulse | Write keyframes called *pulse* that scale to *1.2*. Run them on the heart for *1s*, forever, going back and forth.
<style>
  .heart { font-size: 60px; width: 80px; margin: 40px; }

</style>
<div class="heart">❤️</div>
---
<style>
  .heart { font-size: 60px; width: 80px; margin: 40px; animation: pulse 1s infinite alternate; }
  @keyframes pulse { to { transform: scale(1.2); } }
</style>
<div class="heart">❤️</div>
---
Keyframes called pulse => code @keyframes\s+pulse
Heart uses pulse => css .heart|animation-name|pulse
Takes 1 second => css .heart|animation-duration|1s
Runs forever => css .heart|animation-iteration-count|infinite
There and back => css .heart|animation-direction|alternate

# Animation gallery | Ready-made animation styles. Watch, change the numbers, copy.
~ .box
body { padding: 30px; }
.box { width: 90px; height: 90px; background: tomato; border-radius: 14px; }
---
<div class="box"></div>
@ Fade in | From invisible to visible.
@keyframes fadeIn { from { opacity: 0; } }
.box { animation: fadeIn 1.5s infinite alternate; }
@ Slide in | Comes from the side.
@keyframes slideIn { from { transform: translateX(-150px); opacity: 0; } }
.box { animation: slideIn 1s ease-out infinite; }
@ Zoom in | Grows from nothing.
@keyframes zoom { from { transform: scale(0); } }
.box { animation: zoom 1s infinite alternate; }
@ Pop in | Grows a bit too much, then settles.
@keyframes pop { 0% { transform: scale(0); } 70% { transform: scale(1.2); } 100% { transform: scale(1); } }
.box { animation: pop 0.8s infinite 0.4s both; }
@ Blur in | From blurry to sharp.
@keyframes blurIn { from { filter: blur(20px); opacity: 0; } }
.box { animation: blurIn 1.5s infinite alternate; }
@ Bounce | Like a ball.
@keyframes bounce { 0%, 100% { transform: translateY(0); animation-timing-function: ease-out; } 50% { transform: translateY(-60px); animation-timing-function: ease-in; } }
.box { border-radius: 50%; margin-top: 50px; animation: bounce 0.9s infinite; }
@ Pulse | Breathes slowly. Good for a "live" dot.
@keyframes pulse { 50% { transform: scale(1.15); opacity: .6; } }
.box { animation: pulse 1.5s infinite; }
@ Heartbeat | Two quick beats, then a rest.
@keyframes beat { 0%, 40%, 100% { scale: 1; } 10%, 30% { scale: 1.3; } 20% { scale: 1.05; } }
.box { animation: beat 1.3s infinite; }
@ Spin | Turns forever.
@keyframes spin { to { rotate: 360deg; } }
.box { animation: spin 2s linear infinite; }
@ Shake | For errors, like a wrong password.
@keyframes shake { 0%, 100% { translate: 0; } 20%, 60% { translate: -10px; } 40%, 80% { translate: 10px; } }
.box { animation: shake 0.5s infinite; }
@ Swing | Like a sign hanging from a nail.
@keyframes swing { from { rotate: 25deg; } to { rotate: -25deg; } }
.box { transform-origin: top center; animation: swing 1s ease-in-out infinite alternate; }
@ Wobble | Moves and tilts together.
@keyframes wobble { 0%, 100% { transform: none; } 25% { transform: translateX(-20px) rotate(-8deg); } 75% { transform: translateX(20px) rotate(8deg); } }
.box { animation: wobble 1s infinite; }
@ Jello | Soft and wiggly.
@keyframes jello { 0%, 100% { transform: skew(0); } 25% { transform: skew(-12deg, -4deg); } 50% { transform: skew(8deg, 3deg); } 75% { transform: skew(-4deg, -1deg); } }
.box { animation: jello 1s infinite; }
@ Squash and stretch | The cartoon trick.
@keyframes squash { 0%, 100% { transform: scale(1.3, .7); } 50% { transform: scale(.85, 1.15) translateY(-50px); } }
.box { border-radius: 50%; margin-top: 60px; transform-origin: bottom; animation: squash 0.8s infinite; }
@ Flip | Turns over in 3D.
@keyframes flip { to { transform: perspective(300px) rotateY(360deg); } }
.box { animation: flip 2s infinite; }
@ Float | Drifts gently, with a shadow.
@keyframes float { 50% { translate: 0 -20px; box-shadow: 0 35px 20px -10px rgb(0 0 0 / .2); } }
.box { box-shadow: 0 10px 10px rgb(0 0 0 / .3); animation: float 3s ease-in-out infinite; }
@ Glow | A light that pulses.
@keyframes glow { to { box-shadow: 0 0 40px 10px gold; } }
.box { background: gold; animation: glow 1s infinite alternate; }
@ Blob | A shape that melts and changes.
@keyframes blob { 0%, 100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; } 50% { border-radius: 70% 30% 30% 70% / 70% 60% 40% 30%; } }
.box { width: 140px; height: 140px; animation: blob 4s infinite; }
@ Moving gradient | A big background sliding along.
@keyframes shift { to { background-position: 100% 50%; } }
.box { width: 100%; background: linear-gradient(90deg, tomato, gold, teal, tomato); background-size: 300% 100%; animation: shift 4s infinite alternate; }
@ Colour cycle | Goes through the whole rainbow.
@keyframes hue { to { filter: hue-rotate(360deg); } }
.box { animation: hue 3s linear infinite; }
@ Typewriter | Letters appear one by one, using *steps()*.
@keyframes type { from { width: 0; } }
@keyframes caret { 50% { border-color: transparent; } }
h2 { font-family: monospace; width: 14ch; overflow: hidden; white-space: nowrap; border-right: 3px solid; animation: type 3s steps(14) infinite, caret 0.5s infinite; }
---
<h2>Hello, coder!!</h2>
@ Text wave | Each letter gets a later delay.
@keyframes wave { 50% { translate: 0 -16px; } }
span { display: inline-block; font: bold 40px sans-serif; animation: wave 1s infinite; }
span:nth-child(2) { animation-delay: .1s; } span:nth-child(3) { animation-delay: .2s; } span:nth-child(4) { animation-delay: .3s; }
---
<br><span>W</span><span>A</span><span>V</span><span>E</span>
@ Staggered list | Items arrive one after another.
@keyframes up { from { opacity: 0; translate: 0 30px; } }
li { animation: up 0.6s both; font: 20px sans-serif; }
li:nth-child(2) { animation-delay: .25s; } li:nth-child(3) { animation-delay: .5s; }
---
<ul><li>First</li><li>Second</li><li>Third</li></ul>
@ Loading spinner | A ring with one coloured side.
@keyframes spin { to { rotate: 1turn; } }
.box { width: 50px; height: 50px; background: none; border: 7px solid #ddd; border-top-color: tomato; border-radius: 50%; animation: spin 0.8s linear infinite; }
@ Loading dots | Three dots taking turns.
@keyframes dot { 50% { transform: translateY(-14px); } }
i { display: inline-block; width: 16px; height: 16px; margin: 4px; border-radius: 50%; background: teal; animation: dot 0.9s infinite; }
i:nth-child(2) { animation-delay: .15s; } i:nth-child(3) { animation-delay: .3s; }
---
<br><i></i><i></i><i></i>
@ Loading skeleton | Grey bars with a moving shine.
@keyframes shine { to { background-position: -200% 0; } }
div { height: 18px; margin: 10px 0; border-radius: 6px; background: linear-gradient(90deg, #ddd 25%, #f5f5f5 50%, #ddd 75%) 0 0 / 200% 100%; animation: shine 1.4s linear infinite; }
---
<div style="width: 60%"></div><div></div><div></div>
@ Progress stripes | A bar that looks busy.
@keyframes stripes { to { background-position: 40px 0; } }
.box { width: 100%; height: 26px; background: repeating-linear-gradient(90deg, teal 0 20px, darkcyan 20px 40px); animation: stripes 0.8s linear infinite; }
@ Ripple | Rings spreading like water.
@keyframes ripple { to { box-shadow: 0 0 0 40px rgb(255 99 71 / 0); } }
.box { width: 50px; height: 50px; margin: 40px; border-radius: 50%; box-shadow: 0 0 0 0 rgb(255 99 71 / .7); animation: ripple 1.3s infinite; }
@ Scrolling banner | The modern marquee.
@keyframes banner { from { translate: 100% 0; } to { translate: -100% 0; } }
p { overflow: hidden; } b { display: block; font: bold 28px sans-serif; animation: banner 6s linear infinite; }
---
<p><b>Big sale today!</b></p>
@ Line drawing | An SVG line that draws itself.
@keyframes draw { to { stroke-dashoffset: 0; } }
path { fill: none; stroke: tomato; stroke-width: 6; stroke-dasharray: 400; stroke-dashoffset: 400; animation: draw 2.5s infinite alternate; }
---
<svg width="240" height="140"><path d="M20 70 Q 70 0 120 70 T 220 70" /></svg>
@ Orbit | A planet going round.
@keyframes orbit { from { transform: rotate(0) translateX(70px); } to { transform: rotate(360deg) translateX(70px); } }
.box { width: 26px; height: 26px; border-radius: 50%; margin: 80px; animation: orbit 3s linear infinite; }
@ Rotating border | Uses *@property* so an angle can animate.
@property --a { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
@keyframes turn { to { --a: 360deg; } }
.box { width: 150px; background: linear-gradient(white, white) padding-box, conic-gradient(from var(--a), tomato, gold, teal, tomato) border-box; border: 6px solid transparent; animation: turn 3s linear infinite; }
@ Hover lift | A card that rises. Hover over it.
.box { transition: 0.25s; }
.box:hover { translate: 0 -10px; box-shadow: 0 16px 20px rgb(0 0 0 / .3); }
@ Hover underline | A line that grows under a link.
a { position: relative; font: 26px sans-serif; text-decoration: none; }
a::after { content: ""; position: absolute; left: 0; bottom: -4px; width: 100%; height: 4px; background: tomato; scale: 0 1; transform-origin: left; transition: scale 0.3s; }
a:hover::after { scale: 1; }
---
<a href="#x">Hover this link</a>
@ Hover fill | Colour slides in from the left.
button { font-size: 22px; padding: 14px 26px; border: 3px solid teal; background: linear-gradient(teal, teal) no-repeat left / 0 100%; transition: 0.4s; }
button:hover { background-size: 100% 100%; color: white; }
---
<button>Hover me</button>
@ Glitch | Digital noise.
@keyframes glitch { 0%, 100% { text-shadow: 3px 0 red, -3px 0 cyan; } 33% { text-shadow: -4px 1px red, 4px -1px cyan; } 66% { text-shadow: 2px -2px red, -2px 2px cyan; } }
h1 { font: bold 48px monospace; animation: glitch 0.35s infinite; }
---
<h1>ERROR</h1>
@ Reveal wipe | A curtain opens, using *clip-path*.
@keyframes reveal { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
img { width: 240px; animation: reveal 1.6s infinite alternate; }
---
<img src="beach.jpg" alt="Beach">
? Which trick makes a typewriter effect? | steps() | alternate | blur()
? How do list items arrive one by one? | Different animation-delay | Different names | A longer duration
! Your own spinner | Make the ring spin: write keyframes that end at *360deg* and run them forever at *linear* speed.
<style>
  .ring { width: 60px; height: 60px; border: 8px solid #ddd; border-top-color: teal; border-radius: 50%; }
</style>
<div class="ring"></div>
---
<style>
  .ring { width: 60px; height: 60px; border: 8px solid #ddd; border-top-color: teal; border-radius: 50%; animation: s 1s linear infinite; }
  @keyframes s { to { rotate: 360deg; } }
</style>
<div class="ring"></div>
---
Keyframes reach 360deg => code @keyframes[\s\S]*(360deg|1turn)
Ring has an animation => cssnot .ring|animation-name|none
Runs forever => css .ring|animation-iteration-count|infinite
Constant speed => css .ring|animation-timing-function|linear

# Hover gallery | What can happen when the mouse is over something. Point at the box in each card, then change the numbers. | hover-gallery | extra
~ .box
body { padding: 40px; font: 18px system-ui, sans-serif; }
.box { width: 200px; padding: 30px 20px; background: #dfe9e8; border-radius: 14px; text-align: center; }
---
<div class="box">Point at me</div>
@ Lift up | It rises and gets a shadow, as if you picked it up. Good for cards.
.box { transition: 0.25s; }
.box:hover { translate: 0 -10px; box-shadow: 0 14px 24px rgb(0 0 0 / 0.2); }
@ Sink in | It goes down and gets a shadow inside, like a pressed key.
.box { transition: 0.2s; }
.box:hover { translate: 0 3px; box-shadow: inset 0 4px 10px rgb(0 0 0 / 0.25); }
@ Grow | It gets a little bigger. Keep it small: 1.05 is enough on real pages.
.box { transition: 0.25s; }
.box:hover { scale: 1.1; }
@ Shrink | It gets a little smaller, like something soft you push.
.box { transition: 0.25s; }
.box:hover { scale: 0.92; }
@ Background changes | One colour blends into another. The most used hover of all.
.box { transition: background-color 0.3s; }
.box:hover { background-color: #81b29a; }
@ Text and background swap | Light becomes dark and dark becomes light. Change both so the words stay readable.
.box { background: white; color: #2f6f73; border: 2px solid #2f6f73; transition: 0.3s; }
.box:hover { background: #2f6f73; color: white; }
@ Border appears | Give it a see-through border first, so nothing jumps when the colour comes.
.box { border: 3px solid transparent; transition: border-color 0.3s; }
.box:hover { border-color: #2f6f73; }
@ Corners change | Square corners turn round.
.box { transition: border-radius 0.4s; }
.box:hover { border-radius: 60px; }
@ Soft glow | A ring of light. The first two zeros keep it in the middle.
.box { transition: box-shadow 0.3s; }
.box:hover { box-shadow: 0 0 28px #6fa8dc; }
@ Fill from below | A second colour climbs up. The size of the background grows from 0% to 100%.
.box { background: linear-gradient(#2f6f73, #2f6f73) no-repeat bottom / 100% 0 #dfe9e8; transition: 0.4s; }
.box:hover { background-size: 100% 100%; color: white; }
@ Fill from the middle | A colour opens like a curtain, using *::before* behind the words.
.box { position: relative; isolation: isolate; overflow: hidden; transition: color 0.4s; }
.box::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #2f6f73; scale: 0 1; transition: scale 0.4s; }
.box:hover { color: white; }
.box:hover::before { scale: 1 1; }
@ Line from the middle | A line grows to both sides under a link.
a { position: relative; color: #2f6f73; font-size: 26px; text-decoration: none; }
a::after { content: ""; position: absolute; left: 0; bottom: -4px; width: 100%; height: 3px; background: #2f6f73; scale: 0 1; transition: scale 0.3s; }
a:hover::after { scale: 1 1; }
---
<a href="#x">Point at this link</a>
@ Arrow moves | Only the arrow steps forward. It says: this goes somewhere.
a { color: #2f6f73; font-size: 24px; text-decoration: none; }
a span { display: inline-block; transition: translate 0.25s; }
a:hover span { translate: 10px 0; }
---
<a href="#x">Read more <span>→</span></a>
@ Words roll up | One text leaves at the top while another comes from below.
.roll { display: inline-block; height: 1.5em; line-height: 1.5; overflow: hidden; font-size: 26px; }
.roll span { display: block; transition: translate 0.35s; }
.roll:hover span { translate: 0 -100%; }
---
<div class="roll"><span>Buy now</span><span>Only $5</span></div>
@ Picture zooms in its frame | The frame stays still and only the picture grows. The frame needs *overflow: hidden*.
.frame { width: 260px; height: 170px; overflow: hidden; border-radius: 14px; }
.frame img { width: 100%; height: 100%; object-fit: cover; transition: scale 0.5s; }
.frame:hover img { scale: 1.15; }
---
<div class="frame"><img src="beach.jpg" alt="Beach"></div>
@ Words slide over a picture | A caption waits below the frame and comes up.
.frame { position: relative; width: 260px; height: 170px; overflow: hidden; border-radius: 14px; }
.frame img { width: 100%; height: 100%; object-fit: cover; }
.frame p { position: absolute; inset: auto 0 0 0; margin: 0; padding: 14px; background: rgb(20 35 45 / 0.8); color: white; translate: 0 100%; transition: translate 0.35s; }
.frame:hover p { translate: 0 0; }
---
<div class="frame"><img src="beach.jpg" alt="Beach"><p>Two days by the sea</p></div>
@ Grey to colour | A quiet picture wakes up.
img { width: 220px; border-radius: 14px; filter: grayscale(1); transition: filter 0.4s; }
img:hover { filter: grayscale(0); }
---
<img src="cat.jpg" alt="Cat">
@ The others step back | Point at one and the rest fade. *:has()* asks if the list has something under the mouse.
.row { display: flex; gap: 14px; }
.row div { flex: 1; padding: 30px 0; background: #dfe9e8; border-radius: 12px; text-align: center; transition: 0.3s; }
.row:has(div:hover) div:not(:hover) { opacity: 0.35; scale: 0.95; }
---
<div class="row"><div>One</div><div>Two</div><div>Three</div></div>
@ Tilt in 3D | The card leans back like a page.
.box { transition: transform 0.35s; }
.box:hover { transform: perspective(500px) rotateX(14deg) rotateY(-14deg); }
@ Shine passes over | A light stripe runs across, like glass in the sun.
.box { position: relative; overflow: hidden; background: #2f6f73; color: white; }
.box::after { content: ""; position: absolute; inset: 0; background: linear-gradient(110deg, transparent 35%, rgb(255 255 255 / 0.5) 50%, transparent 65%); translate: -100% 0; }
.box:hover::after { translate: 100% 0; transition: translate 0.7s; }
@ Icon turns | A small sign makes a quarter turn, often used for plus and settings.
button { font-size: 22px; padding: 12px 22px; border: 0; border-radius: 12px; background: #dfe9e8; }
button span { display: inline-block; transition: rotate 0.3s; }
button:hover span { rotate: 90deg; }
---
<button><span>+</span> Add photo</button>
@ Hover, focus and press | Phones have no mouse and some people use the keyboard. Give *:focus-visible* and *:active* a look too.
button { font-size: 22px; padding: 14px 26px; border: 0; border-radius: 12px; background: #2f6f73; color: white; transition: 0.2s; }
button:hover { background: #245659; }
button:focus-visible { outline: 4px solid #8fbcbf; }
button:active { scale: 0.95; }
---
<button>Point, press Tab, click</button>
? Where do you write the transition, so it is smooth in both directions? | On the normal state | Only on :hover | On the body
? A picture should zoom but stay in its frame. What does the frame need? | overflow: hidden | position: fixed | display: none
? Why also style :focus-visible? | People who use the keyboard have no hover | It makes the page faster | Hover needs it to work
! Your own hover card | Make a card that rises, changes its background and gets a shadow when you point at it. It must be smooth.
<style>
  body { padding: 40px; font: 18px system-ui, sans-serif; }
  .card { width: 220px; padding: 24px; background: white; border-radius: 14px; }

</style>
<div class="card"><h3>Sunday brunch</h3><p>From 10 to 2.</p></div>
---
<style>
  body { padding: 40px; font: 18px system-ui, sans-serif; }
  .card { width: 220px; padding: 24px; background: white; border-radius: 14px; transition: 0.3s; }
  .card:hover { translate: 0 -8px; background: #eef5f5; box-shadow: 0 12px 24px rgb(0 0 0 / 0.2); }
</style>
<div class="card"><h3>Sunday brunch</h3><p>From 10 to 2.</p></div>
---
It is smooth => cssnot .card|transition-duration|0s
It rises on hover => code \.card:hover\s*\{[^}]*(translate|transform|top|margin-top)
The background changes on hover => code \.card:hover\s*\{[^}]*background
It gets a shadow on hover => code \.card:hover\s*\{[^}]*box-shadow

# Filters, blends and shapes | Photo effects, cut-outs and masks.
~ img
img { width: 240px; }
---
<img src="beach.jpg" alt="Beach">
@ filter: blur() | Makes it soft.
filter: blur(5px);
@ brightness() and contrast() | Lighter, darker, stronger.
filter: brightness(1.3) contrast(1.5);
@ grayscale() and sepia() | Black and white, or an old photo.
filter: sepia(1);
@ saturate(), hue-rotate(), invert() | Stronger colours, shifted colours, opposite colours.
filter: hue-rotate(120deg) saturate(2);
@ drop-shadow() | A shadow that follows the shape, not the box.
<style>
  svg { filter: drop-shadow(8px 8px 4px gray); }
</style>
<svg width="140" height="140"><polygon points="60,10 110,110 10,110" fill="tomato" /></svg>
@ backdrop-filter | Blurs what is behind. The frosted glass look.
div { background: url("beach.jpg") center / cover; padding: 40px; }
p { backdrop-filter: blur(8px); background: rgb(255 255 255 / .3); padding: 24px; border-radius: 16px; }
---
<div><p>Frosted glass</p></div>
@ mix-blend-mode | How it mixes with what is behind: multiply, screen, overlay, difference and more.
div { background: url("beach.jpg") center / cover; padding: 30px; }
h1 { color: white; mix-blend-mode: difference; font: bold 50px sans-serif; }
---
<div><h1>Blend</h1></div>
@ clip-path | Cuts out a shape: circle(), ellipse(), inset(), polygon() or path().
clip-path: polygon(50% 0, 100% 100%, 0 100%);
@ mask | Hides parts using a gradient or picture. Where the mask is clear, the image is clear.
mask-image: linear-gradient(black, transparent);
@ shape-outside | Text flows around a shape. Only for floats.
img { width: 130px; height: 130px; float: left; object-fit: cover; border-radius: 50%; shape-outside: circle(); margin-right: 10px; }
---
<img src="cat.jpg" alt="Cat"><p>The words curve around the round picture instead of standing beside a square. Magazines love this trick, and it only needs one line.</p>
@ image-rendering | *pixelated* keeps small pixel art sharp when it grows.
image-rendering: pixelated;
? Which makes frosted glass? | backdrop-filter | filter | opacity
? Which cuts an element into a triangle? | clip-path | border-radius | mask-size
! Round and grey | Cut the picture into a circle with *clip-path* and make it black and white with *grayscale(1)*.
<style>
  img { width: 200px; }
</style>
<img src="cat.jpg" alt="Cat">
---
<style>
  img { width: 200px; clip-path: circle(); filter: grayscale(1); }
</style>
<img src="cat.jpg" alt="Cat">
---
Cut into a circle => code clip-path:\s*circle\(
Black and white => css img|filter|grayscale(1)

# Responsive and @ rules | One page for phones, tablets and computers. Drag the preview's edge or use the size buttons.
~ .box
body { font-family: sans-serif; }
.box { background: gold; padding: 24px; }
---
<div class="box">Resize the preview</div>
@ @media (min-width) | From this width and up. Start with the phone design, then add rules for bigger screens.
@media (min-width: 450px) {
  .box { background: teal; color: white; }
}
@ @media (max-width) | Up to this width.
@media (max-width: 450px) {
  .box { background: tomato; }
}
@ Range syntax | Newer and easier to read.
@media (300px <= width <= 500px) {
  .box { background: hotpink; }
}
@ and, or, not | Combine conditions. *or* can also be written as a comma.
@media (min-width: 300px) and (orientation: landscape) {
  .box { background: skyblue; }
}
@ orientation | portrait is tall, landscape is wide.
@media (orientation: portrait) { .box { background: pink; } }
@media (orientation: landscape) { .box { background: palegreen; } }
@ prefers-color-scheme | Matches the person's dark mode setting.
@media (prefers-color-scheme: dark) {
  body { background: #222; }
  .box { background: #444; color: white; }
}
@ prefers-reduced-motion | The person asked for less movement. *prefers-contrast* also exists.
@media (prefers-reduced-motion: no-preference) {
  .box { transition: 0.5s; }
  .box:hover { rotate: 5deg; }
}
@ hover and pointer | *hover: hover* means a mouse. *pointer: coarse* means a finger.
@media (hover: hover) { .box:hover { background: tomato; } }
@media (pointer: coarse) { .box { padding: 40px; } }
@ @media print | Styles for paper. *@page* sets the paper margins.
@media print { .box { background: none; border: 1px solid; } }
@page { margin: 2cm; }
@ @container | Reacts to the size of a parent box, not the screen. *cqw* is 1% of that box.
.wrap { container-type: inline-size; resize: horizontal; overflow: auto; width: 220px; border: 2px dashed; }
@container (min-width: 260px) {
  .box { background: teal; color: white; }
}
---
<div class="wrap"><div class="box">Drag my corner wider</div></div>
@ @supports | Use a feature only if the browser knows it.
@supports (display: grid) {
  .box::after { content: " Grid works here!"; }
}
@ @layer | Groups rules into layers. Later layers win, whatever the specificity.
@layer base, theme;
@layer theme { .box { background: skyblue; } }
@layer base { div.box { background: red; } }
@ @import | Loads another CSS file. Must be at the top. A *<link>* is usually faster.
@import url("fonts.css");
.box { background: lightyellow; }
@ @property | Describes a variable, so it can animate.
@property --size { syntax: "<length>"; inherits: false; initial-value: 20px; }
.box { padding: var(--size); transition: --size 0.5s; }
.box:hover { --size: 60px; }
@ @scope | Rules that only work inside one part of the page.
@scope (.box) { p { color: red; } }
---
<div class="box"><p>Red inside the box</p></div><p>Not outside</p>
@ @namespace and @charset | Rare. *@charset "utf-8"* on the first line of a CSS file sets its letters. *@namespace* is for XML.
.box::after { content: " ✓ utf-8"; }
@ if() and @function | Very new, Chromium only so far: choices and your own functions inside CSS.
@function --double(--x) { result: calc(var(--x) * 2); }
.box { padding: 20px; padding: --double(20px); }
@ contain and content-visibility | Speed for very long pages. *auto* skips drawing parts that are off screen.
content-visibility: auto;
contain-intrinsic-size: auto 200px;
? What does @media (min-width: 600px) mean? | Screens 600px or wider | Screens smaller than 600px | Exactly 600px
? Which one reacts to the parent box? | @container | @media | @supports
! Phone first | The columns should be stacked on small screens. From *400px* wide, show *2* columns with grid.
<style>
  .g { display: grid; gap: 10px; }
  .g div { background: tomato; padding: 20px; }
</style>
<div class="g"><div>1</div><div>2</div></div>
---
<style>
  .g { display: grid; gap: 10px; }
  .g div { background: tomato; padding: 20px; }
  @media (min-width: 400px) { .g { grid-template-columns: 1fr 1fr; } }
</style>
<div class="g"><div>1</div><div>2</div></div>
---
Media query from 400px => code @media[^{]*(min-width:\s*400px|width\s*>=\s*400px)
Two columns inside it => code @media[^{]*\{[^}]*grid-template-columns:\s*(1fr\s+1fr|repeat\(\s*2)

# CSS theory | The ideas behind CSS, and the pairs that people mix up. Good to read before an exam. | css-theory | extra
@ What CSS is | *Cascading Style Sheets*. HTML says what things are, CSS says how they look. Keeping them apart means one file can restyle a hundred pages.
| Good things | Limits
| One file changes the whole site | Old browsers miss new features
| Pages are smaller and load faster | Rules can fight each other
| Different looks for phone, screen and paper | It cannot calculate or decide like a real programming language
<style>
  h2 { color: teal; }
</style>
<h2>One rule</h2><h2>styles every h2</h2>
@ Names of the parts | In *p { color: red; }* the *selector* is p. Everything in the braces is the *declaration block*. *color: red* is a *declaration*. *color* is the *property* and *red* is the *value*.
<style>
  p { color: red; font-size: 24px; }
</style>
<p>One rule with two declarations</p>
@ Versions of CSS | There is no CSS4. After CSS2 it was split into modules, and each one grows by itself.
| Version | Year | New
| CSS1 | 1996 | Fonts, colours, margins
| CSS2 | 1998 | Positioning, z-index, media types
| CSS2.1 | 2011 | Corrections
| CSS3 and later | in modules | Rounded corners, shadows, flexbox, grid, animations, media queries
<style>
  p { padding: 16px; background: #dfe9e8; border-radius: 12px; box-shadow: 0 4px 10px gray; }
</style>
<p>Round corners and shadows came with CSS3</p>
@ Block, inline, inline-block | Every element starts as one of these. You can change it with *display*.
| Kind | New line? | Width and height work? | Examples
| block | Yes, takes the full width | Yes | div, p, h1, ul, section
| inline | No, flows in the text | No, and margin and padding do not push lines up or down | span, a, b, em
| inline-block | No, flows in the text | Yes | button, input
<style>
  span { background: gold; width: 120px; height: 50px; }
  .ib { display: inline-block; background: skyblue; }
</style>
<p>Text <span>inline: size ignored</span> text <span class="ib">inline-block</span> text</p>
@ Work out the real width | With *content-box* you add everything: width + both paddings + both borders. Margin is outside and is not part of the box. With *border-box* the width is already the total.
| Part | content-box | border-box
| width | 200 | 200
| padding 20 on both sides | + 40 | inside
| border 5 on both sides | + 10 | inside
| *Total* | *250px* | *200px*
<style>
  div { width: 200px; padding: 20px; border: 5px solid teal; margin: 10px; }
  .b { box-sizing: border-box; }
</style>
<div>250px wide</div>
<div class="b">200px wide</div>
@ Margin or padding? | *Padding* is inside the border and gets the background. *Margin* is outside, always see-through, can be negative, and top and bottom margins can melt together.
<style>
  div { background: gold; border: 2px solid; }
  .p { padding: 24px; }
  .m { margin: 24px; }
</style>
<div class="p">padding: space inside</div>
<div class="m">margin: space outside</div>
@ Three ways to hide | They look alike, but they are not.
| Code | Space stays? | Can be clicked? | Screen reader
| *display: none* | No | No | Skips it
| *visibility: hidden* | Yes | No | Skips it
| *opacity: 0* | Yes | Yes | Reads it
<style>
  .a { display: none; } .b { visibility: hidden; } .c { opacity: 0; }
</style>
<p>1 <b class="a">none</b> no gap</p>
<p>2 <b class="b">hidden</b> gap</p>
<p>3 <b class="c">opacity</b> gap</p>
@ Class or id? | A *class* can be on many elements, and one element can have many. An *id* is only for one element per page, and is also used for jump links and labels. For styling, use classes.
<style>
  .tag { background: gold; }
  #main { color: teal; }
</style>
<p class="tag">Class</p><p class="tag" id="main">Same class, and one id</p>
@ Fixed and relative units | A fixed unit is always the same. A relative unit follows something else, so pages can adapt.
| Unit | Follows
| px, cm, mm, in, pt | Nothing: fixed
| % | The parent
| em | The text size of the element (for font-size: of the parent)
| rem | The text size of the html element, normally 16px
| vw, vh | The screen
| fr | Free space in a grid
<style>
  .big { font-size: 32px; }
  .em { font-size: 0.5em; } .rem { font-size: 1.5rem; }
</style>
<div class="big">32px <span class="em">0.5em = 16px</span> <span class="rem">1.5rem = 24px</span></div>
@ em inside em grows | *em* multiplies at every level. *rem* does not, so it is easier to control.
<style>
  .em { font-size: 1.4em; } .rem { font-size: 1.4rem; }
</style>
<div class="em">em <div class="em">em in em <div class="em">even bigger</div></div></div>
<div class="rem">rem <div class="rem">rem in rem: the same</div></div>
@ Percent of what? | A percent always looks at the *containing block*, normally the parent. *height: 50%* only works if the parent has a height. Percent padding and margin follow the parent's *width*, even at the top.
<style>
  .has { height: 120px; background: #dfe9e8; } .no { background: #f1e4d8; }
  p { height: 50%; margin: 0; background: gold; }
</style>
<div class="has"><p>Half of 120px</p></div><br>
<div class="no"><p>The parent has no height: 50% does nothing</p></div>
@ One colon or two? | A *pseudo-class* (*:hover*) is a state of a real element. A *pseudo-element* (*::before*) is a part of it, or something added that is not in the HTML.
<style>
  p:hover { color: tomato; }
  p::before { content: "★ "; color: orange; }
</style>
<p>Point at me</p>
@ nth-child or nth-of-type? | *p:nth-child(2)* means: the second child, *if it is a p*. *p:nth-of-type(2)* means: the second p, whatever stands between.
<style>
  p:nth-child(2) { background: gold; }
  p:nth-of-type(2) { color: tomato; }
</style>
<div><h3>Heading</h3><p>Second child: gold</p><p>Second p: tomato</p></div>
@ Flexbox or grid? | *Flexbox* works in one direction, a row or a column, and the content decides the sizes. *Grid* works in rows and columns together, and the layout decides. Use flex for menus and buttons, grid for pages and galleries. You can put one in the other.
<style>
  .flex { display: flex; gap: 8px; } .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 16px; }
  i { background: #dfe9e8; padding: 10px; }
</style>
<div class="flex"><i>Home</i><i>About us</i><i>Shop</i></div>
<div class="grid"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>
@ Shorthand and longhand | A shorthand sets many properties in one line. Careful: parts you leave out go back to their first value. Here *background* wipes out the picture set above it.
<style>
  div { height: 70px; padding: 10px; background-image: linear-gradient(teal, gold); }
  .b { background: skyblue; }
</style>
<div>The blend is here</div>
<div class="b">The shorthand removed it</div>
@ Why z-index: 9999 can fail | Some elements start their own *stacking context*: a closed box of layers. A child can never leave the layer of its parent. It starts with position and z-index together, *opacity* below 1, *transform*, *filter* or *isolation*.
<style>
  div { position: relative; height: 60px; padding: 8px; }
  .low { z-index: 1; background: gold; }
  .low b { position: absolute; z-index: 9999; top: 40px; background: tomato; padding: 10px; }
  .high { z-index: 2; background: rgb(135 206 235 / 0.9); }
</style>
<div class="low">z-index 1 <b>9999 inside 1</b></div>
<div class="high">z-index 2 is above it</div>
@ Floats fall out | A parent does not see the height of floated children, so it closes up. *display: flow-root* starts a *block formatting context*, which holds them. Older code uses a *clearfix* or *overflow: hidden*.
<style>
  div { border: 3px solid teal; margin-bottom: 70px; }
  i { float: left; width: 60px; height: 50px; background: gold; }
  .fix { display: flow-root; }
</style>
<div><i></i></div>
<div class="fix"><i></i></div>
@ Wrong CSS is skipped | The browser ignores a line it does not understand and goes on. It shows no error. That is why you can write a safe value first and a new one after it.
<style>
  p { colour: red; color: teal; width: 10 px; background: gold; background: super-new(red); }
</style>
<p>Teal on gold: three wrong lines were skipped</p>
@ Browser prefixes | Before a feature was ready, browsers used their own names. Today you need them rarely. Write the normal line *last*.
| Prefix | Browser
| *-webkit-* | Chrome, Safari, new Edge
| *-moz-* | Firefox
| *-ms-* | Old Edge and Internet Explorer
| *-o-* | Old Opera
<style>
  p { -webkit-user-select: none; user-select: none; background: gold; }
</style>
<p>You cannot select this text</p>
@ CSS reset | Every browser has slightly different spaces and sizes. A *reset* removes them, so you start from the same place everywhere. *Normalize* is softer: it only makes browsers equal.
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
</style>
<h2>No spaces</h2><p>left at all</p><ul><li>Bullets hang outside</li></ul>
@ Words about responsive design | One page that fits every screen.
| Word | Meaning
| Viewport | The part of the page you can see
| Breakpoint | A width where the layout changes
| Mobile first | Write the phone design first, then add *min-width* rules
| Desktop first | The big design first, then *max-width* rules
| Fluid | Sizes in %, fr or vw, so things stretch
| Adaptive | A few fixed layouts for a few widths
<style>
  p { background: gold; padding: 20px; }
  @media (min-width: 500px) { p { background: skyblue; } }
</style>
<p>Gold on small screens, blue from 500px</p>
@ How a browser draws a page | Changing a size makes the browser do *layout* again (reflow). Changing a colour only needs *paint*. *transform* and *opacity* need neither, so they are the smoothest to animate.
| Step | What happens
| 1. DOM | HTML becomes a tree of elements
| 2. CSSOM | CSS becomes a tree of rules
| 3. Render tree | Both together, without hidden things
| 4. Layout | Where is everything, and how big?
| 5. Paint | Colours, text, shadows
| 6. Composite | Layers are put together on the screen
<style>
  div { width: 60px; height: 60px; background: teal; animation: go 1s infinite alternate; }
  @keyframes go { to { transform: translateX(150px); } }
</style>
<div></div>
@ link or @import? | Both load a CSS file. *<link>* files load at the same time. *@import* files wait for each other, so the page is slower. *@import* must stand at the very top of the CSS. The practice file *teal.css* makes p teal.
<link rel="stylesheet" href="teal.css">
<p>Loaded with link</p>
@ Good names: BEM | A way to name classes so everybody understands them. *block__element--modifier*: the thing, a part of it, a different version.
<style>
  .card { padding: 16px; background: #dfe9e8; }
  .card__title { font-size: 24px; }
  .card--dark { background: #2f6f73; color: white; }
</style>
<div class="card"><div class="card__title">Block and element</div></div>
<div class="card card--dark"><div class="card__title">With a modifier</div></div>
? What does CSS stand for? | Cascading Style Sheets | Creative Style System | Computer Style Sheets
? width 200px, padding 20px, border 5px, content-box. How wide is the box? | 250px | 200px | 225px
? Which one hides an element but keeps its space? | visibility: hidden | display: none | float: none
? Which unit follows the text size of the html element? | rem | em | px
? Which is an inline element? | span | div | p
? How many times may the same id be on one page? | Once | Twice | As often as you like
? In p { color: red; } what is color? | The property | The value | The selector
? Which is the best to animate? | transform | width | margin
? When does height: 50% work? | When the parent has a height | Always | Only on images
! Exactly 300px | The box must be *300px* wide in total, with *20px* padding and a *5px* border. Now it is 350px. Keep all the numbers and add one line.
<style>
  .box {
    width: 300px;
    padding: 20px;
    border: 5px solid teal;
  }
</style>
<div class="box">300px in total</div>
---
<style>
  .box {
    width: 300px;
    padding: 20px;
    border: 5px solid teal;
    box-sizing: border-box;
  }
</style>
<div class="box">300px in total</div>
---
Padding and border fit inside => css .box|box-sizing|border-box
Still 300px => css .box|width|300px
Still 20px padding => css .box|padding-left|20px
Still a 5px border => css .box|border-left-width|5px

# Functions and maths | CSS can calculate. These go where a value goes.
~ .box
.box { padding: 20px; background: gold; font: 18px sans-serif; }
---
<div class="box">Calculated</div>
@ min(), max(), clamp() again, plus nesting | You can put functions inside functions. Inside calc you may use *+ - \* /* and brackets.
width: calc((100% - 40px) / 2);
padding: max(10px, min(5vw, 40px));
@ round(), mod(), rem() | Round to a step (*nearest*, *up*, *down*, *to-zero*), or get what is left after dividing.
width: round(up, 173px, 50px);
padding-left: mod(130px, 50px);
@ abs() and sign() | Drops the minus; or gives -1, 0 or 1.
width: abs(-220px);
opacity: calc(0.6 + 0.4 * sign(5));
@ sin(), cos(), tan() | Angles. Good for placing things in a circle.
.dot { position: absolute; width: 24px; height: 24px; border-radius: 50%; background: tomato;
  left: calc(110px + 80px * cos(var(--a))); top: calc(110px + 80px * sin(var(--a))); }
---
<i class="dot" style="--a: 0deg"></i><i class="dot" style="--a: 60deg"></i><i class="dot" style="--a: 120deg"></i>
<i class="dot" style="--a: 180deg"></i><i class="dot" style="--a: 240deg"></i><i class="dot" style="--a: 300deg"></i>
@ asin(), acos(), atan(), atan2() | The other way round: from a number to an angle.
transform: rotate(atan2(20px, 100px));
margin: 40px;
@ pow(), sqrt(), hypot(), log(), exp() | Powers, roots, the long side of a triangle, and logarithms. Handy for text sizes.
font-size: calc(1rem * pow(1.25, 4));
width: hypot(150px, 200px);
@ pi, e, infinity, NaN | Number words you can use inside calc.
width: calc(50px * pi);
border-radius: calc(infinity * 1px);
@ sibling-index() and sibling-count() | An element's own number among its brothers, and how many there are. Newer browsers.
li { width: calc(60px * sibling-index()); background: gold; margin: 4px; }
---
<ul><li>1</li><li>2</li><li>3</li><li>4</li></ul>
@ random() | A random value. Very new: Safari first.
li { width: 100px; width: random(60px, 260px); background: gold; margin: 4px; }
---
<ul><li>A</li><li>B</li><li>C</li></ul>
@ progress(), calc-size(), calc-mix() | Very new. How far a value is between two others; maths on *auto*; and a blend of two sizes.
width: 200px;
width: calc-size(fit-content, size + 60px);
@ env() | Values from the device, such as the notch on a phone: *safe-area-inset-top*, *-right*, *-bottom*, *-left*. Also *titlebar-area-x*, *keyboard-inset-height*, *viewport-segment-width*.
padding-top: calc(20px + env(safe-area-inset-top, 0px));
@ attr() | Reads an HTML attribute. Newer browsers can turn it into a number or colour with *type()*.
.box { width: attr(data-w px, 120px); }
.box::after { content: " " attr(data-note); }
---
<div class="box" data-w="260" data-note="from HTML">Text</div>
@ var() with a fallback | Fallbacks can be nested. A variable holds any piece of a value.
background: var(--missing, var(--also-missing, skyblue));
@ image-set() and cross-fade() | Pictures for sharper screens, and a mix of two pictures. *paint()* and *element()* are rare.
height: 160px;
background: image-set("beach.jpg" 1x, "beach.jpg" 2x) center / cover;
@ Shape functions | *circle()*, *ellipse()*, *inset()*, *rect()*, *xywh()*, *polygon()*, *path()*, *shape()*, for clip-path and offset-path. *ray()* is a line outwards. *superellipse()* is for corner-shape.
height: 120px;
clip-path: xywh(0 0 100% 80% round 30px);
@ Transform functions, all | translate, translateX, translateY, translateZ, *translate3d*, scale, *scaleX*, *scaleY*, *scaleZ*, *scale3d*, rotate, rotateX, rotateY, rotateZ, *rotate3d*, skew, *skewX*, *skewY*, matrix, *matrix3d*, perspective.
margin: 40px;
width: 120px;
transform: perspective(300px) rotate3d(1, 1, 0, 40deg) scale3d(1.1, 1.1, 1);
@ Colour functions, all | rgb, rgba, hsl, *hsla*, hwb, lab, lch, oklab, oklch, *color()*, color-mix, light-dark, *contrast-color()* (picks black or white text), and *device-cmyk()*. System colours such as *Canvas* and *ButtonText* follow the device.
background: color(display-p3 1 0.4 0.2);
color: hwb(240 0% 40%);
@ All length units | px, cm, mm, Q, in, pc, pt; em, rem, ex, *rex*, ch, *rch*, cap, *rcap*, ic, *ric*, lh, *rlh*; vw, vh, vi, *vb*, vmin, vmax, each with small, large and dynamic forms (svw, lvw, dvw); container units cqw, cqh, cqi, cqb, cqmin, cqmax. Resolution: *dpi*, *dpcm*, *dppx*. Angle: deg, *grad*, rad, turn. Frequency: Hz, kHz.
width: 20rch;
height: 4rlh;
@ counters() | Joins the numbers of nested lists.
ol { counter-reset: n; list-style: none; }
li { counter-increment: n; }
li::before { content: counters(n, ".") " "; color: tomato; }
---
<ol><li>One<ol><li>Inside</li><li>Inside</li></ol></li><li>Two</li></ol>
@ revert-layer and revert-rule | Two more words that work on every property: go back to what an earlier layer said, or an earlier rule.
@layer a, b;
@layer a { .box { background: skyblue; } }
@layer b { .box { background: tomato; background: revert-layer; } }
? Which gives the long side of a triangle? | hypot() | tan() | abs()
? What does round(up, 173px, 50px) give? | 200px | 150px | 173px
! Fluid box | Give the box a width of *100%* minus *80px* with calc, and a font size made with *clamp()*.
<style>
  .box {
    background: gold;

  }
</style>
<div class="box">Fluid</div>
---
<style>
  .box {
    background: gold;
    width: calc(100% - 80px);
    font-size: clamp(16px, 5vw, 40px);
  }
</style>
<div class="box">Fluid</div>
---
Width uses calc => css .box|width|calc(100% - 80px)
Font size uses clamp => code font-size:\s*clamp\([^,]+,[^,]+,[^)]+\)

# More selectors and conditions | The last selectors, media features and @ rules.
~ .box
body { font: 18px sans-serif; }
.box { padding: 20px; background: gold; }
---
<div class="box">Conditions</div>
@ :user-valid, :user-invalid, :autofill | Checked only after the person has typed; and filled in by the browser.
input:user-valid { background: palegreen; }
input:user-invalid { background: pink; }
input:autofill { outline: 3px solid gold; }
---
<input type="email" required placeholder="Type, then leave the box">
@ :playing, :paused, :muted, :seeking, :buffering, :stalled, :volume-locked | The state of audio and video. Not in every browser.
audio { outline: 5px solid lightgray; }
audio:playing { outline-color: limegreen; }
---
<audio controls src="song.mp3"></audio>
@ :picture-in-picture, :fullscreen, :popover-open, :modal | Where the element is being shown.
[popover]:popover-open { background: gold; padding: 30px; }
---
<button popovertarget="p">Open</button><div id="p" popover>Open now</div>
@ :host, :host(), ::slotted(), ::part(), :state(), :has-slotted | For web components: the component itself, content put in a slot, named parts and custom states.
<div id="h"><b>Slotted</b></div>
<script>h.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: block; background: gold; padding: 20px } ::slotted(b) { color: red }</style><slot></slot>";</script>
@ :nth-last-of-type() and "of" | Count from the end by tag, or count only matching items: *:nth-child(2 of .a)*.
li:nth-child(2 of .a) { background: gold; }
li:nth-last-of-type(1) { background: skyblue; }
---
<ul><li class="a">a</li><li>b</li><li class="a">a, second of its kind</li><li>last</li></ul>
@ :target-current, :target-before, :target-after, :target-within | Parts of a page menu that match where you are. *:local-link*, *:past* and *:future* are rarely supported.
a:any-link { padding: 6px; }
section:target { background: gold; }
---
<a href="#s1">One</a><a href="#s2">Two</a><section id="s1">One</section><section id="s2">Two</section>
@ :heading, :interest-source, :interest-target, :active-view-transition, :xr-overlay | Very new or special. *:active-view-transition-type()* also exists.
:heading { color: tomato; }
---
<h2>Red where :heading is supported</h2>
@ ::highlight(), ::search-text, ::target-text, ::spelling-error, ::grammar-error | Text marked by a script, found by page search, linked to directly, or underlined by the spell checker.
::highlight(mine) { background: gold; }
---
<p id="t">Some words are marked by a script.</p>
<script>if (window.Highlight) { const r = new Range(); r.setStart(t.firstChild, 5); r.setEnd(t.firstChild, 10); CSS.highlights.set("mine", new Highlight(r)); }</script>
@ ::picker(), ::picker-icon, ::checkmark | Parts of a select that uses *appearance: base-select*. Newer browsers.
select, ::picker(select) { appearance: base-select; }
select::picker-icon { color: tomato; }
option::checkmark { color: green; }
---
<select><option>Apple</option><option>Mango</option></select>
@ ::scroll-button(), ::scroll-marker, ::scroll-marker-group, ::column | A carousel with arrows and dots, with no JavaScript. Newer Chromium browsers.
.s { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scroll-marker-group: after; }
.s div { flex: 0 0 100%; height: 110px; background: teal; scroll-snap-align: center; }
.s div:nth-child(2) { background: tomato; }
.s::scroll-button(right) { content: "▶"; }
.s::scroll-button(left) { content: "◀"; }
.s div::scroll-marker { content: ""; width: 14px; height: 14px; border-radius: 50%; background: silver; margin: 4px; }
.s div::scroll-marker:target-current { background: navy; }
---
<div class="s"><div>1</div><div>2</div><div>3</div></div>
@ ::view-transition-* | *::view-transition*, *-group*, *-image-pair*, *-old* and *-new* (also *-group-children*) are the layers of a view transition. Press the button.
::view-transition-old(root) { animation-duration: 1s; }
::view-transition-new(root) { animation-duration: 1s; }
---
<button onclick="document.startViewTransition?.(() => document.body.style.background = document.body.style.background ? '' : 'gold')">Fade the page</button>
@ ::cue | Styles the captions of a video. *::cue-region* styles their area.
video::cue { background: gold; color: black; }
---
<video controls width="280" src="movie.mp4"><track kind="captions" src="captions.vtt" default></video>
@ any-hover, any-pointer, update, scripting | Is there any mouse at all, any finger, a fast screen, and is JavaScript on?
@media (any-hover: hover) and (any-pointer: fine) { .box { background: palegreen; } }
@media (scripting: enabled) { .box::after { content: " JavaScript is on"; } }
@media (update: fast) { .box { transition: 0.3s; } }
@ prefers-contrast, prefers-reduced-transparency, forced-colors, inverted-colors | What the person needs to see comfortably. *prefers-reduced-data* is not supported yet.
@media (prefers-contrast: more) { .box { border: 4px solid black; } }
@media (forced-colors: active) { .box { border: 1px solid; } }
@media (inverted-colors: inverted) { .box { background: navy; } }
@media (prefers-reduced-transparency: reduce) { .box { opacity: 1; } }
@ resolution, color-gamut, dynamic-range, color, monochrome | The quality of the screen. Also *color-index*, *scan*, *grid*, *video-dynamic-range*, *-webkit-device-pixel-ratio*.
@media (resolution >= 2dppx) { .box::after { content: " Sharp screen"; } }
@media (color-gamut: p3) { .box { background: color(display-p3 1 .8 0); } }
@media (dynamic-range: high) { .box { color: navy; } }
@media (monochrome) { .box { background: white; } }
@ display-mode, device-posture, height, aspect-ratio | An installed app, a folded phone, and shape. Also *horizontal-viewport-segments*, *vertical-viewport-segments*, *overflow-block*, *overflow-inline*.
@media (display-mode: standalone) { .box { background: tomato; } }
@media (device-posture: folded) { .box { background: pink; } }
@media (min-aspect-ratio: 1/1) { .box { background: skyblue; } }
@media (min-height: 300px) { .box { padding: 40px; } }
@ Style and scroll container queries | Ask about a variable or about scrolling instead of width. Newer browsers.
.wrap { --mood: happy; }
@container style(--mood: happy) { .box { background: hotpink; } }
---
<div class="wrap"><div class="box">My parent is happy</div></div>
@ @position-try | Your own backup place for an anchored element.
button { anchor-name: --b; }
.tip { position: absolute; position-anchor: --b; position-area: top; position-try-fallbacks: --right; background: navy; color: white; padding: 8px; }
@position-try --right { position-area: right; margin-left: 10px; }
---
<button>No room above</button><div class="tip">So I go right</div>
@ @font-feature-values, @font-palette-values, @color-profile | Names for special font features, and your own colours for a colour font.
@font-palette-values --warm { font-family: "MyColorFont"; override-colors: 0 tomato, 1 gold; }
@font-feature-values "MyFont" { @styleset { fancy: 1; } }
.box { font-palette: --warm; }
@ Vendor prefixes | Old tests by browser makers: *-webkit-*, *-moz-*, *-ms-*, *-o-*. Tools add them for you. Still useful: *-webkit-text-fill-color*, *-webkit-box-reflect*, *-webkit-tap-highlight-color*, *-webkit-text-security*, *::-webkit-scrollbar*.
.box { font-size: 40px; background: linear-gradient(red, blue); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
@+ :scope | The place where you start. Inside *@scope* it is the element of the scope itself. In JavaScript, *box.querySelectorAll(':scope > p')* means direct children of box.
<style>
  @scope (.card) { :scope { background: #dfe9e8; padding: 16px; } p { color: teal; } }
</style>
<div class="card"><p>Inside the scope</p></div>
<p>Outside</p>
? When does :user-invalid start to match? | After the person has used the field | As soon as the page opens | Never
? Which asks if JavaScript is on? | @media (scripting: enabled) | @supports (js) | :javascript
! Polite styles | Make the box *skyblue* if the device has a mouse that can hover (*any-hover: hover*), and give it a border when *prefers-contrast* is *more*.
<style>

</style>
<div class="box">Polite</div>
---
<style>
  @media (any-hover: hover) { .box { background: skyblue; } }
  @media (prefers-contrast: more) { .box { border: 2px solid; } }
</style>
<div class="box">Polite</div>
---
Checks for hover => code @media[^{]*any-hover:\s*hover
Skyblue inside it => code any-hover:\s*hover\s*\)\s*\{[^}]*skyblue
Checks for contrast => code @media[^{]*prefers-contrast:\s*more
Border inside it => code prefers-contrast:\s*more\s*\)\s*\{[^}]*border

# Rare and advanced CSS | The long tail. You will not need these every day, but now you know they exist.
~ .box
.box { width: 240px; padding: 16px; background: gold; font: 18px sans-serif; }
---
<div class="box">The quick brown fox jumps over the lazy dog and sleeps.</div>
@ Long names (longhands) | Shorthands are made of parts you can set alone: *border-top-color*, *margin-inline-start*, *padding-block-end*, *border-start-end-radius*, *outline-width*, *inset-inline-end*, *overflow-y*, *list-style-type*, *grid-row-start*, *text-decoration-thickness*.
border-bottom-width: 6px;
border-bottom-style: dashed;
border-bottom-color: tomato;
border-top-right-radius: 30px;
@ Logical sizes | *inline-size* is width and *block-size* is height in normal text. Also *min-inline-size*, *max-block-size*.
inline-size: 180px;
block-size: 140px;
@ column-width, column-count, column-fill, column-span | The parts of *columns*. *column-rule-width*, *-style* and *-color* draw the line.
column-count: 2;
column-rule: 2px dotted tomato;
column-fill: auto;
height: 120px;
@ break-before, break-after, break-inside, orphans, widows | Where pages and columns may split. *orphans* and *widows* set the fewest lines left alone. Mostly for printing.
columns: 2;
orphans: 2;
widows: 2;
break-inside: avoid;
@ print-color-adjust | *exact* keeps backgrounds when printing.
print-color-adjust: exact;
@ font-variant-* | Parts of font-variant: *-caps*, *-numeric*, *-ligatures*, *-east-asian*, *-alternates*, *-position*, *-emoji*.
font-variant-caps: all-small-caps;
font-variant-numeric: oldstyle-nums;
@ font-synthesis, font-size-adjust, font-optical-sizing, font-palette | Stop fake bold and italic, match the height of backup fonts, tune detail by size, choose colours of colour fonts.
font-synthesis: none;
font-size-adjust: 0.6;
font-optical-sizing: auto;
@ text-box | *text-box-trim* and *text-box-edge* cut the empty space above and below letters. Newer browsers.
text-box: trim-both cap alphabetic;
@ text-justify, text-autospace, text-spacing-trim, line-break, hanging-punctuation | Fine typography, mostly for Chinese, Japanese and Korean text.
text-align: justify;
text-autospace: normal;
line-break: strict;
@ text-decoration-skip-ink, text-underline-position | Whether the underline jumps over letters like g, and where it sits.
text-decoration: underline 3px;
text-decoration-skip-ink: none;
text-underline-position: under;
@ hyphenate-character, hyphenate-limit-chars, white-space-collapse, text-wrap-mode | Which sign ends a broken word, how short a word may break, and the parts of *white-space*.
width: 100px;
white-space-collapse: preserve;
text-wrap-mode: wrap;
hyphenate-character: "=";
@ text-combine-upright, text-emphasis-position, unicode-bidi | For vertical and right-to-left text.
writing-mode: vertical-rl;
text-combine-upright: all;
@ ruby-position, ruby-align | Where the reading help sits.
ruby { font-size: 40px; ruby-position: under; ruby-align: center; }
---
<ruby>漢字<rt>kanji</rt></ruby>
@ text-rendering, font-smooth, text-size-adjust | Hints about speed, neatness and text size on phones.
text-rendering: optimizeLegibility;
-webkit-font-smoothing: antialiased;
text-size-adjust: 100%;
@ paint-order | Which is drawn first: fill or outline. Keeps thick outlines from eating letters.
font-size: 44px;
color: white;
-webkit-text-stroke: 8px navy;
paint-order: stroke fill;
@ SVG styling | CSS can style SVG: *fill*, *stroke*, *stroke-width*, *stroke-linecap*, *stroke-linejoin*, *stroke-dasharray*, *fill-opacity*, *fill-rule*, *text-anchor*, *dominant-baseline*, *vector-effect*, *stop-color*, *marker-end*, *cx*, *cy*, *r*, *x*, *y*, *d*.
circle { fill: gold; stroke: tomato; stroke-width: 12; stroke-dasharray: 30 18; stroke-linecap: round; }
text { text-anchor: middle; dominant-baseline: middle; }
---
<svg width="180" height="180"><circle cx="90" cy="90" r="70" /><text x="90" y="90">SVG</text></svg>
@ transform-box, perspective-origin | What the transform measures from (needed for SVG), and where the 3D eye stands.
rect { fill: tomato; transform-box: fill-box; transform-origin: center; rotate: 30deg; }
---
<svg width="160" height="160"><rect x="40" y="40" width="80" height="80" /></svg>
@ mask-* and mask-composite | Masks have the same parts as backgrounds: *mask-size*, *mask-position*, *mask-repeat*, *mask-origin*, *mask-clip*, *mask-mode*. *mask-composite* joins several.
height: 140px;
mask-image: radial-gradient(circle, black 60%, transparent 62%);
mask-size: 40px 40px;
mask-repeat: round;
@ border-image-* | Parts: *-source*, *-slice*, *-width*, *-outset*, *-repeat*.
border: 14px solid;
border-image-source: repeating-linear-gradient(45deg, tomato 0 8px, white 8px 16px);
border-image-slice: 14;
@ shape-margin, shape-image-threshold | Extra space around a *shape-outside*, and how clear a pixel must be to count.
i { float: left; width: 90px; height: 90px; background: teal; border-radius: 50%; shape-outside: circle(); shape-margin: 14px; }
---
<i></i><p>Words keep a little more distance from the circle because of the shape margin.</p>
@ image-orientation, object-view-box | Use the camera's rotation or not; crop a picture from inside.
img { width: 200px; object-view-box: inset(10% 10% 40% 40%); }
---
<img src="beach.jpg" alt="Beach, cropped to the sun">
@ offset-rotate, offset-anchor, offset-position | How a thing turns while it follows an *offset-path*, and which point of it follows.
@keyframes go { to { offset-distance: 100%; } }
.box { width: 50px; padding: 8px; offset-path: circle(70px at 130px 110px); offset-rotate: 0deg; animation: go 4s linear infinite; }
---
<div class="box">Go</div>
@ scroll-timeline, view-timeline, timeline-scope | Name a scroll area so another element can animate with it. *animation-range-start* and *-end* set the part used.
@keyframes turn { to { rotate: 360deg; } }
main { height: 200px; overflow: auto; scroll-timeline: --s; border: 2px solid; }
b { position: sticky; top: 50px; display: block; width: 80px; height: 80px; background: tomato; animation: turn linear; animation-timeline: --s; }
---
<main><b>Scroll</b><div style="height: 900px"></div></main>
@ position-try-fallbacks, position-visibility, anchor-scope | Move an anchored tooltip to the other side when there is no room.
button { anchor-name: --b; margin-left: 40px; }
.tip { position: absolute; position-anchor: --b; position-area: top; position-try-fallbacks: flip-block; background: navy; color: white; padding: 10px; }
---
<button>No room above me</button><div class="tip">So I moved below</div>
@ scroll-snap-stop, overflow-anchor, overflow-clip-margin | Never skip an item when swiping; stop the page jumping when content loads above; let clipped content show a little.
.s { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; }
.s div { flex: 0 0 100%; height: 100px; background: teal; scroll-snap-align: start; scroll-snap-stop: always; }
---
<div class="s"><div>1</div><div style="background: tomato">2</div><div>3</div></div>
@ counter-set, math-style, math-depth | Set a counter to an exact number; control the size of maths.
p { counter-set: n 41; }
p::before { counter-increment: n; content: "Answer " counter(n) ": "; }
---
<p>forty-two</p>
@ container-name, container | Name a container so a query can pick it. *container: card / inline-size* sets both.
section { container: card / inline-size; }
@container card (min-width: 200px) { p { color: red; } }
---
<section><p>My container is at least 200px wide</p></section>
@ transition-behavior, view-transition-class | The part behind *allow-discrete*, and one name for many view transitions.
transition-behavior: allow-discrete;
@ interactivity, reading-flow, margin-trim | Very new. *interactivity: inert* switches a part off, *reading-flow* fixes Tab order in flex and grid, *margin-trim* removes the outer margins of children (Safari).
interactivity: inert;
@+ forced-color-adjust | Some people use a mode where the computer picks all colours, for strong contrast. *none* keeps your colours in one place, for example in a colour picker. You can test for the mode with *@media (forced-colors: active)*.
<style>
  .swatch { width: 80px; height: 80px; background: tomato; forced-color-adjust: none; }
</style>
<div class="swatch"></div>
@+ One direction only | Many scrolling and background properties also exist for one direction: *overscroll-behavior-x*, *overflow-y*, *background-position-x*, *scroll-margin-top*, *scroll-padding-left*.
<style>
  div { height: 100px; overflow-y: scroll; overflow-x: hidden; overscroll-behavior-y: contain; background: linear-gradient(teal, teal) no-repeat; background-size: 20px 100%; background-position-x: right; }
</style>
<div><p style="height: 300px">Scroll me</p></div>
? What is border-top-color? | One part of the border shorthand | A new kind of border | An SVG property
? Which property colours the inside of an SVG shape? | fill | background | paint
! Style the drawing | With CSS only, make the circle *gold* inside, with a *tomato* outline that is *10px* thick.
<style>

</style>
<svg width="160" height="160"><circle cx="80" cy="80" r="60" /></svg>
---
<style>
  circle { fill: gold; stroke: tomato; stroke-width: 10px; }
</style>
<svg width="160" height="160"><circle cx="80" cy="80" r="60" /></svg>
---
Gold inside => css circle|fill|gold
Tomato outline => css circle|stroke|tomato
10px thick => css circle|stroke-width|10px

# Project: profile card | No new properties. Put everything together.
~ .card
.card { width: 240px; padding: 24px; border-radius: 20px; background: white; box-shadow: 0 10px 30px rgb(0 0 0 / .2); text-align: center; font-family: sans-serif; margin: 20px auto; }
---
<div class="card">
  <img src="cat.jpg" alt="Milo the cat">
  <h2>Milo</h2>
  <p>Box inspector</p>
  <button>Follow</button>
</div>
@ Step 1: the box | Size, padding, corners, shadow, centring.
.card { border-top: 8px solid tomato; }
@ Step 2: the picture | Round and neatly cropped.
img { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; }
@ Step 3: the text | Clear sizes and quiet colours.
img { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; }
h2 { margin: 12px 0 4px; }
p { margin: 0 0 16px; color: gray; }
@ Step 4: the button | Colour, hover and a smooth change.
img { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; }
h2 { margin: 12px 0 4px; }
p { margin: 0 0 16px; color: gray; }
button { background: tomato; color: white; border: 0; padding: 12px 28px; border-radius: 30px; font-size: 16px; cursor: pointer; transition: 0.2s; }
button:hover { background: teal; scale: 1.08; }
? Which two make a round, uncut-looking photo? | border-radius and object-fit | float and clear | margin and padding
? What makes the hover change smooth? | transition | cursor | z-index
! Boss: pricing card | Build it from nothing: a *.card* with rounded corners and a shadow, an *h2*, a price, and a *button* that changes on hover with a transition.
<style>

</style>
<div class="card">

</div>
---
<style>
  .card { border-radius: 16px; box-shadow: 0 4px 20px gray; padding: 20px; }
  button { background: teal; color: white; transition: 0.3s; }
  button:hover { background: tomato; }
</style>
<div class="card">
  <h2>Pro</h2><p>$9</p><button>Buy</button>
</div>
---
Card with a heading => has .card h2
Price in a paragraph => has .card p
A button => has .card button
Rounded corners => cssnot .card|border-top-left-radius|0
A shadow => cssnot .card|box-shadow|none
Hover rule => code button:hover\s*\{[^}]*:
Smooth change => cssnot button|transition-duration|0s
`});
