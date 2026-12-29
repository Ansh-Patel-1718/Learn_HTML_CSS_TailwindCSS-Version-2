// Extra knowledge for the assistant (ask.js). ATTR = attributes of each tag, PROP = exact meaning of long property names
// (a name that ends with * covers all names that start like that), FAQ = "# search words | title", an answer, then maybe an example.
window.KNOW = { attr: String.raw`
html: lang=The language of the page, such as en
body: onload=JavaScript to run when the page is ready
meta: charset=The letter set. Always utf-8; name=Which fact this is: viewport, description, theme-color, robots; content=The value of that fact; http-equiv=Acts like a server header, such as refresh; media=When a theme-color applies
link: rel=What the file is for; href=Address of the file; type=The kind of file; media=Only for these screens; as=What a preload is: font, image, style; sizes=Size of an icon; crossorigin=How to ask another site; integrity=A check that the file was not changed; hreflang=Language of the linked page; disabled=Do not use this stylesheet; fetchpriority=How urgent it is
style: media=Only for these screens
base: href=Start address for relative links; target=Where all links open
script: src=Address of the JavaScript file; defer=Runs after the page is read, in order; async=Runs as soon as it arrives; type=module, importmap or data; crossorigin=How to ask another site; integrity=A check that the file was not changed; nomodule=Only for very old browsers; fetchpriority=How urgent it is
blockquote: cite=Address of the source
q: cite=Address of the source
abbr: title=The full words
dfn: title=The word being explained
time: datetime=The date or time in a form computers can read
data: value=The value for computers
del: cite=Address of the reason; datetime=When it was removed
ins: cite=Address of the reason; datetime=When it was added
bdi: dir=Direction of the text
bdo: dir=Forced direction: ltr or rtl
a: href=Where the link goes; target=Where it opens; rel=How the other page is related; download=Save the file instead of opening it; hreflang=Language of the other page; type=Kind of file; ping=Addresses told about the click; referrerpolicy=How much the other site learns
ol: type=Numbers or letters; start=The first number; reversed=Counts down
li: value=The number of this item, inside ol
img: src=Address of the picture; alt=Words for people who cannot see it; width=Width in pixels, without a unit; height=Height in pixels, without a unit; srcset=The same picture in several sizes; sizes=How wide it will be shown; loading=When to load it; decoding=How to unpack it; fetchpriority=How urgent it is; usemap=Name of a map with clickable areas; ismap=Sends the click position to the server; crossorigin=How to ask another site; referrerpolicy=How much the other site learns
source: srcset=Pictures to choose from, inside picture; src=Address of sound or video, inside audio or video; type=Kind of file; media=When to use it; sizes=How wide it will be shown; width=Width in pixels; height=Height in pixels
audio: src=Address of the sound; controls=Shows the play buttons; autoplay=Starts by itself. Often blocked; loop=Plays again and again; muted=Starts silent; preload=How much to load first; crossorigin=How to ask another site; controlslist=Hides some buttons
video: src=Address of the film; controls=Shows the play buttons; poster=Picture shown before it plays; autoplay=Starts by itself. Needs muted; muted=Starts silent; loop=Plays again and again; playsinline=Plays inside the page on phones; preload=How much to load first; width=Width in pixels; height=Height in pixels; crossorigin=How to ask another site; controlslist=Hides some buttons; disablepictureinpicture=No small floating window
track: src=Address of the .vtt file; kind=What the text is; srclang=Its language; label=Name in the menu; default=On from the start
map: name=The name that usemap points to
area: shape=The shape; coords=Its corners in pixels; href=Where it goes; alt=Words for the area; target=Where it opens; download=Save the file; rel=How the other page is related
th: scope=What it is a heading for; colspan=How many columns wide; rowspan=How many rows high; headers=The ids of its headings; abbr=A short name
td: colspan=How many columns wide; rowspan=How many rows high; headers=The ids of its headings
colgroup: span=How many columns it covers
col: span=How many columns it covers
form: action=Address that gets the answers; method=How they are sent; enctype=How they are packed; target=Where the reply opens; autocomplete=on or off; novalidate=Skips the browser checks; name=Name of the form; accept-charset=The letter set. Always utf-8; rel=How the other page is related
label: for=The id of the field it names
input: type=What kind of field; name=Name sent with the answer; value=The starting or sent value; placeholder=A grey hint; required=Must be filled in; disabled=Cannot be used and is not sent; readonly=Cannot be changed but is sent; min=Smallest value; max=Largest value; step=Size of each step; minlength=Fewest letters; maxlength=Most letters; pattern=A rule the text must match; checked=Ticked from the start; multiple=More than one answer; accept=Which files are allowed; capture=Opens the camera; autocomplete=What the browser may fill in; inputmode=Which phone keyboard; list=The id of a datalist; size=Width in letters; autofocus=Ready to type at once; form=The id of its form; src=Picture for type image; alt=Words for type image; width=Width for type image; height=Height for type image; formaction=Another address, for a send button; formmethod=Another method; formenctype=Another packing; formnovalidate=Skips the checks; formtarget=Another place for the reply; popovertarget=The id of a popover to open; popovertargetaction=show, hide or toggle; dirname=Also sends the text direction
button: type=What it does; name=Name sent with the form; value=Value sent with the form; disabled=Cannot be pressed; form=The id of its form; popovertarget=The id of a popover to open; popovertargetaction=show, hide or toggle; commandfor=The id of the element to control; command=What to do with it, such as show-modal or close; formaction=Another address; formmethod=Another method; formenctype=Another packing; formnovalidate=Skips the checks; formtarget=Another place for the reply; autofocus=Has the focus at once
textarea: name=Name sent with the answer; rows=Height in lines; cols=Width in letters; placeholder=A grey hint; required=Must be filled in; minlength=Fewest letters; maxlength=Most letters; wrap=How long lines are sent; disabled=Cannot be used; readonly=Cannot be changed; autocomplete=What the browser may fill in; form=The id of its form; dirname=Also sends the text direction
select: name=Name sent with the answer; multiple=More than one answer; size=How many lines are visible; required=Must be chosen; disabled=Cannot be used; autocomplete=What the browser may fill in; form=The id of its form
option: value=What is sent; selected=Chosen from the start; disabled=Cannot be chosen; label=A short name
optgroup: label=Name of the group; disabled=The whole group cannot be chosen
fieldset: disabled=Switches off every field inside; name=Name of the group; form=The id of its form
output: for=The ids of the fields it came from; name=Name of the result; form=The id of its form
progress: value=How much is done; max=The full amount
meter: value=The amount now; min=Smallest; max=Largest; low=Below this is low; high=Above this is high; optimum=The best value
details: open=Open from the start; name=Only one with the same name can be open
dialog: open=Shown from the start; closedby=How people can close it: any, closerequest or none
template: shadowrootmode=Makes a shadow tree: open or closed; shadowrootdelegatesfocus=Focus goes to the first field; shadowrootclonable=May be copied; shadowrootserializable=May be written out as HTML
slot: name=The name that content asks for
canvas: width=Width in pixels; height=Height in pixels
iframe: src=Address of the page; srcdoc=HTML written right here; title=What it is, for screen readers; width=Width in pixels; height=Height in pixels; loading=When to load it; sandbox=What it may do. Empty means nothing; allow=Camera, full screen and other rights; allowfullscreen=May fill the screen; name=A name that target can use; referrerpolicy=How much the other site learns
embed: src=Address of the file; type=Kind of file; width=Width in pixels; height=Height in pixels
object: data=Address of the file; type=Kind of file; width=Width in pixels; height=Height in pixels; name=Its name; form=The id of its form
svg: viewBox=The drawing area: left, top, width, height; width=Width on the page; height=Height on the page; fill=Colour inside; stroke=Colour of the line; preserveAspectRatio=How it fits its box
math: display=block for its own line, inline inside text
`, global: [["id","A name used once on the page"],["class","Names shared by many elements, for CSS"],["style","CSS for this element only"],["title","A small tip on hover"],["lang","The language of this part"],["dir","The direction of the text"],["hidden","Hides it"],["tabindex","0 lets the Tab key reach it, -1 only JavaScript"],["data-*","Your own hidden data, such as data-price"],["role and aria-*","Extra facts for screen readers"],["contenteditable","People can edit the text"],["draggable","Can be dragged"],["spellcheck","Checks the spelling"],["translate","May be translated"],["popover","Makes it a pop-up"],["inert","Cannot be clicked or reached"],["accesskey","A keyboard shortcut"],["autofocus","Has the focus when the page opens"],["enterkeyhint","The word on the Enter key of a phone"],["inputmode","Which phone keyboard"],["autocapitalize","Capital letters on phones"],["autocorrect","Correction while typing: on or off"],["slot","Which slot it goes into"],["part","A name that CSS can reach from outside a shadow tree"],["is","Uses a custom built-in element"],["nonce","A secret that allows this script or style"],["itemscope, itemprop, itemtype","Facts for search engines"],["on...","JavaScript for an event, such as onclick"]], prop: String.raw`
alignment-baseline=Which line of the text an SVG text part sits on.
anchor-scope=Limits where an anchor name can be found.
baseline-shift=Moves text up or down from its line, as in small raised letters.
baseline-source=Uses the first or the last line of a box to line it up.
caret-animation=Whether the text cursor blinks.
caret-shape=The shape of the text cursor: bar, block or underscore.
clip-rule=How overlapping lines of an SVG clip shape count as inside.
column-height=The height of each text column.
column-wrap=Whether text columns continue in a new row.
contain=Tells the browser that this box does not affect the rest, for speed.
contain-intrinsic-*=The size to use while the content is skipped by content-visibility or contain.
corner*=Changes the form of rounded corners: round, scoop, bevel, notch or squircle.
cx=The middle of an SVG circle, from the left.
cy=The middle of an SVG circle, from the top.
d=The drawing steps of an SVG path.
dynamic-range-limit=How bright HDR pictures may be.
fit-tolerance=How loosely items may be fitted into the lanes of a layout.
flood-color=The fill colour of an SVG filter.
flood-opacity=How see-through that fill colour is.
frame-sizing=Lets an iframe take the size of its content.
grid=Short form for all the grid settings.
grid-template=Short form for rows, columns and areas.
hanging-punctuation=Lets quotes and commas hang outside the text edge.
hyphenate-limit-chars=The shortest word that may be split with a hyphen.
hyphenate-limit-lines=How many lines in a row may end with a hyphen.
image-orientation=Whether a photo is turned the way the camera says.
interest-delay*=How long to wait before a hover hint opens or closes.
justify-items=Lines up all grid items sideways inside their cells.
lighting-color=The colour of the light in an SVG filter.
line-clamp=Cuts the text after some lines and adds dots.
marker*=The arrow or dot on the points of an SVG line.
math-depth=How deep a formula part is, which sets its size.
math-shift=How high raised parts of a formula go.
math-style=A formula at full height or a flat one.
max-block-size=The greatest height, in the direction the lines stack.
max-inline-size=The greatest width, in the direction of the text.
min-block-size=The smallest height, in the direction the lines stack.
min-inline-size=The smallest width, in the direction of the text.
offset=Short form for moving something along a path.
offset-anchor=Which point of the box sits on the path.
offset-position=Where the path starts.
overlay=Whether a pop-up stays in the top layer while it closes.
page=Which named @page rule is used for printing.
place-content=Short form for align-content and justify-content.
r=The radius of an SVG circle.
reading-flow=The order for the Tab key and screen readers in flex or grid.
reading-order=Moves one item earlier or later in that order.
row-gap=The space between rows.
row-rule*=The line drawn between rows.
ruby-overhang=Whether small ruby text may lie over its neighbours.
rule*=The lines drawn between rows and columns together.
rx=The sideways radius of an SVG shape.
ry=The up-down radius of an SVG shape.
scroll-axis-lock=Whether a finger scroll stays in one direction.
scroll-initial-target=Which child the scroll area shows first.
scroll-target-group=Joins links into a group that follows the scroll.
shape-image-threshold=How solid a picture must be before text flows around it.
shape-rendering=Draw SVG shapes fast, crisp or exact.
speak*=How a screen reader says the text.
stop-color=One colour of an SVG gradient.
stop-opacity=How see-through that colour is.
text-fit=Grows or shrinks text to fit its line.
text-justify=How space is shared when text is justified.
text-orientation=How letters stand in vertical text.
text-spacing-trim=Trims the space around Chinese and Japanese punctuation.
timeline-scope=Lets other elements use a named scroll timeline.
timeline-trigger*=Starts an animation when you scroll to a certain place.
trigger-scope=Limits where a trigger name can be found.
unicode-bidi=How left-to-right and right-to-left text are mixed.
vector-effect=Keeps an SVG line the same thickness when it is scaled.
view-transition-class=A shared name for styling view transitions.
view-transition-group=Which group a view transition goes into.
view-transition-scope=Limits where view transition names count.
window-drag=Lets people move an installed app window by this part.
word-break=Where long words may break.
wrap-inside=Whether a line break inside this part should be avoided.
x=The left position of an SVG shape.
y=The top position of an SVG shape.
zoom=Makes it bigger or smaller, and the layout moves with it.
animation-composition=How the animation joins with a value that is already there: replace, add or accumulate.
animation-delay=How long to wait before the animation starts.
animation-direction=Forwards, backwards, or back and forth.
animation-duration=How long one round takes.
animation-fill-mode=Whether the first or last step stays before and after the animation.
animation-iteration-count=How many rounds. infinite never stops.
animation-name=Which @keyframes to play.
animation-play-state=Playing or paused.
animation-range=Which part of the scrolling runs the animation.
animation-range-end=Where in the scrolling the animation ends.
animation-range-start=Where in the scrolling the animation starts.
animation-timeline=What drives the animation: time or scrolling.
animation-timing-function=The rhythm: steady, slow start, slow end or jumps.
animation-trigger=What starts the animation, such as a scroll position.
background-attachment=Whether the picture scrolls with the page or stays still.
background-blend-mode=How background layers mix their colours.
background-origin=Which box the picture is placed from: border, padding or content.
background-position=Where the picture sits.
background-position-x=Where the picture sits, sideways.
background-position-y=Where the picture sits, up and down.
background-repeat=Whether the picture repeats, and in which direction.
border-image=Short form for using a picture as the border.
border-image-outset=How far the picture border goes outside the box.
border-image-repeat=Whether the edge pieces stretch or repeat.
border-image-slice=Where the picture is cut into nine pieces.
border-image-source=Which picture or gradient makes the border.
border-image-width=How thick the picture border is.
border-spacing=The space between table cells.
border-collapse=Whether table cells share one line.
color-interpolation=Which colour system SVG uses to mix colours.
color-interpolation-filters=Which colour system SVG filters use.
color-scheme=Says the element works in light mode, dark mode or both, so fields and scrollbars match.
column-rule-color=Colour of the line between text columns.
column-rule-style=Style of the line between text columns.
column-rule-width=Thickness of the line between text columns.
container-name=A name for a container, so @container can choose it.
container-type=Which size of the box its children can measure.
content-visibility=Skips drawing content that is off the screen, for speed.
fill-opacity=How see-through the inside of an SVG shape is.
fill-rule=How overlapping parts of an SVG shape count as inside.
flex-flow=Short form for flex-direction and flex-wrap.
flex-line-count=How many lines a wrapped flex box aims for.
font-feature-settings=Switches on special letter forms by their code. A last resort.
font-kerning=Whether pairs such as AV move closer.
font-language-override=Uses the letter forms of another language.
font-optical-sizing=Adjusts letter shapes to small or large text.
font-palette=Picks the colours of a colour font.
font-size-adjust=Keeps the size of small letters the same when the font changes.
font-smooth=Smoothing of letter edges. Not standard.
font-stretch=Narrow or wide letters. Old name of font-width.
font-width=Narrow or wide letters.
font-synthesis=Whether the browser may fake bold, italic or small capitals.
font-synthesis-position=Whether it may fake raised and lowered letters.
font-synthesis-small-caps=Whether it may fake small capitals.
font-synthesis-style=Whether it may fake italic.
font-synthesis-weight=Whether it may fake bold.
font-variant=Short form for special letter forms.
font-variant-alternates=Uses other shapes of the same letters.
font-variant-caps=Small capitals and similar forms.
font-variant-east-asian=Forms for Chinese and Japanese signs.
font-variant-emoji=Shows an emoji in colour or as plain text.
font-variant-ligatures=Whether letters such as fi join together.
font-variant-numeric=Number forms, such as equal widths or a slashed zero.
font-variant-position=Real raised and lowered letters.
font-variation-settings=Sets the sliders of a variable font by code.
grid-column-end=The line where an item ends, sideways.
grid-column-start=The line where an item starts, sideways.
grid-row-end=The line where an item ends, downwards.
grid-row-start=The line where an item starts, downwards.
list-style-image=Uses a picture as the bullet.
list-style-position=Bullet inside or outside the text box.
list-style-type=Which bullet or numbering: disc, square, decimal and more.
margin-trim=Removes the outer margins of the first and last child.
mask-clip=Which part of the box the mask covers.
mask-composite=How several masks are joined.
mask-image=The picture or gradient used as the mask.
mask-mode=Whether the mask uses transparency or brightness.
mask-origin=Which box the mask is placed from.
mask-position=Where the mask sits.
mask-repeat=Whether the mask repeats.
mask-size=How big the mask is.
mask-type=Whether an SVG mask uses transparency or brightness.
mask-border*=Uses a picture as a mask for the edge of the box.
outline-color=Colour of the outline.
outline-offset=Space between the box and its outline.
outline-style=Solid, dashed, dotted and so on.
outline-width=Thickness of the outline.
overflow-anchor=Stops the page from jumping when content loads above.
overflow-block=What happens to extra content in the direction the lines stack.
overflow-clip-margin=How far content may show outside before it is cut.
overflow-inline=What happens to extra content in the direction of the text.
overflow-wrap=Lets a very long word break so that it fits.
overflow-x=What happens to content that is too wide.
overflow-y=What happens to content that is too tall.
overscroll-behavior-x=The same, only sideways.
overscroll-behavior-y=The same, only up and down.
overscroll-behavior-inline=The same, only in the direction of the text.
overscroll-behavior-block=The same, only in the direction the lines stack.
perspective-origin=The point you look from in a 3D scene.
position-anchor=Which anchor this element is attached to.
position-area=Which side of the anchor it goes to.
position-try=Short form for the other places to try.
position-try-fallbacks=Other places to try when there is no room.
position-try-order=Which of those places to try first.
position-visibility=Whether to hide it when its anchor is off the screen.
scroll-timeline-axis=Which scroll direction drives the timeline.
scroll-timeline-name=The name of the scroll timeline.
stroke-color=Colour of an SVG line.
stroke-dasharray=Turns an SVG line into dashes: length and gap.
stroke-dashoffset=Where the dashes start. Used for drawing effects.
stroke-linecap=The ends of an SVG line: flat, round or square.
stroke-linejoin=The corners of an SVG line: sharp, round or cut.
stroke-miterlimit=How long a sharp corner may get.
stroke-opacity=How see-through an SVG line is.
stroke-width=Thickness of an SVG line.
text-align-last=Where the last line of a paragraph goes.
text-box-edge=Which edges of the letters text-box-trim cuts to.
text-box-trim=Whether to cut the space above, below or both.
text-decoration-color=Colour of the line on text.
text-decoration-inset=Makes the underline shorter or longer at its ends.
text-decoration-line=Which line: under, over or through.
text-decoration-skip-ink=Whether the line skips letters such as g and y.
text-decoration-style=Solid, double, dotted, dashed or wavy.
text-decoration-thickness=Thickness of the line.
text-emphasis-color=Colour of the small marks.
text-emphasis-position=Marks above or below the letters.
text-emphasis-style=Which mark: dot, circle, triangle or your own.
text-wrap-mode=Whether lines may wrap at all.
text-wrap-style=How wrapping is balanced: balance, pretty or stable.
transform-box=Which box the transform measures from.
transform-origin=The point that the element turns or grows around.
transform-style=Whether children keep their own depth in 3D.
transition-behavior=Lets values such as display change at the right moment.
transition-delay=How long to wait before the change starts.
transition-duration=How long the change takes.
transition-property=Which properties change smoothly.
transition-timing-function=The rhythm of the change.
view-timeline-axis=Which scroll direction counts.
view-timeline-inset=Moves the start and end of being in view.
view-timeline-name=The name of the timeline.
white-space-collapse=Whether many spaces become one.
white-space-trim=Removes spaces at the start or end of a part.
`, faq: String.raw`
# centre center middle align div box element horizontally vertically both page | Centre something
The easiest way is on the *parent*: make it a grid and place the content in the middle. It needs a height if you also want the vertical middle. To centre only sideways, give the box a width and *margin: 0 auto*. For text, use *text-align: center*.
<style>
.parent { display: grid; place-items: center; height: 160px; background: #e2e9e7; }
</style>
<div class="parent"><div>I am in the middle</div></div>
# css not working apply change style stylesheet connect | My CSS does not work
Check these in order: 1. The file is linked in the head with *<link rel="stylesheet" href="style.css">* and the name is exactly the same, with the same capital letters. 2. The file is saved, and the page is reloaded without the cache: Ctrl + Shift + R, or Cmd + Shift + R on a Mac. 3. The selector is right: a dot for a class, a hash for an id. 4. Every line ends with *;* and every rule with *}*. 5. A stronger rule is not winning. Ask me "Which CSS wins?".
# image picture img not showing broken load display visible | My picture does not show
Nearly always the address is wrong. *src* starts from the folder your HTML file is in, so a picture in a folder is *img/cat.jpg*. Capital letters count on GitHub: *Cat.JPG* and *cat.jpg* are different files. Check that the picture was uploaded too, and do not use an address from your own computer such as *C:\Users\...*.
<img src="cat.jpg" alt="A cat" width="150">
# z-index not working behind front top overlap | z-index does not work
*z-index* only works on an element whose position is not static, or on a flex or grid child. Give it *position: relative* first. If it is still behind, its parent has made its own layer group (with opacity, transform or its own z-index), so raise the parent instead.
# position absolute wrong place goes corner page not inside parent | My absolute element is in the wrong place
An absolute element measures from the nearest parent that is not static. Give the box around it *position: relative*, and it will stay inside that box.
<style>
.card { position: relative; width: 200px; height: 100px; background: #e2e9e7; }
.badge { position: absolute; top: 8px; right: 8px; background: tomato; color: white; padding: 2px 8px; }
</style>
<div class="card"><span class="badge">New</span></div>
# height 100% percent not working full screen | height: 100% does not work
A percent height needs a parent that has a height. For a full screen use *min-height: 100vh* on the box, or *100dvh* on phones.
# page zoomed tiny small phone mobile not responsive looks | My page looks tiny on a phone
The viewport line is missing. Put it in the head: *<meta name="viewport" content="width=device-width, initial-scale=1">*. After that, use *@media* for different screen sizes.
# horizontal sideways scroll scrollbar page wider overflow remove | My page scrolls sideways
Something is wider than the screen. Give pictures *max-width: 100%*, use *max-width* instead of *width* for boxes, and set *box-sizing: border-box* so padding does not add width. In the browser's tools, look for the element that sticks out.
<style>
* { box-sizing: border-box; }
img { max-width: 100%; height: auto; }
</style>
# margin collapse space between disappears not adding top parent | Margins that disappear
Top and bottom margins of two blocks join into one: the bigger one wins. A child's top margin can also slip out of its parent. Use *padding* on the parent, or make the parent *display: flow-root*, flex or grid and use *gap*.
# remove underline link text decoration | Remove the line under a link
Set *text-decoration: none* on the link. Keep some other sign, such as a colour, so people still see that it is a link.
<style>
a { text-decoration: none; color: teal; }
a:hover { text-decoration: underline; }
</style>
<a href="#">A link without a line</a>
# remove bullets dots list points | Remove the bullets of a list
Set *list-style: none* and *padding: 0* on the list.
<style>
ul { list-style: none; padding: 0; }
</style>
<ul><li>One</li><li>Two</li></ul>
# round circle image picture avatar rounded | Make a round picture
Give it the same width and height, then *border-radius: 50%*. *object-fit: cover* stops the picture from being squashed.
<style>
img { width: 120px; height: 120px; border-radius: 50%; object-fit: cover; }
</style>
<img src="cat.jpg" alt="A cat">
# navbar navigation bar menu header make build create | Make a navigation bar
Put the links in a *nav* and make it a flex row. *justify-content: space-between* sends the logo left and the links right.
<style>
nav { display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: #25383d; }
nav a { color: white; text-decoration: none; margin-left: 16px; }
</style>
<nav><a href="#">Logo</a><div><a href="#">Home</a><a href="#">Shop</a><a href="#">Contact</a></div></nav>
# card make build create product box shadow | Make a card
A card is a box with padding, round corners and a soft shadow.
<style>
.card { max-width: 260px; padding: 20px; border-radius: 14px; background: white; box-shadow: 0 6px 20px rgb(0 0 0 / .12); font-family: sans-serif; }
</style>
<div class="card"><h3>Card title</h3><p>A few words about it.</p></div>
# responsive website layout different screen sizes make build | Make a page responsive
Start with the phone. Use *max-width* instead of fixed widths, flex or grid that can wrap, and *@media (min-width: 700px)* for changes on bigger screens. This grid needs no @media at all:
<style>
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
.grid div { background: #b5d3ca; padding: 24px; }
</style>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>
# link connect css file stylesheet html external add | Join a CSS file to a page
Write this line in the head: *<link rel="stylesheet" href="style.css">*. The file *style.css* must be in the same folder. Inside it write only CSS, without a style tag.
# favicon icon tab browser add | Add an icon to the browser tab
Put this in the head: *<link rel="icon" href="logo.png">*.
# html css javascript difference job what is | HTML, CSS and JavaScript
*HTML* says what is on the page, *CSS* says how it looks, and *JavaScript* says what it does. In a house, HTML is the walls, CSS is the paint and JavaScript is the electricity.
# tailwind not working classes style install cdn setup add start | Tailwind does not work, or how to start it
For learning, put one line in the head: *<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>*. For a real site, install it with Vite or the CLI. If only some classes fail: check the spelling, and never build a class name from pieces, because Tailwind must see the whole word in your files.
# tailwind css better difference should use learn first versus or | CSS or Tailwind
Learn CSS first, because every Tailwind class is a CSS rule with a short name. Tailwind is quick to write and keeps sizes and colours even. Plain CSS needs no setup, and keeps the HTML shorter.
# publish website online github pages host free upload | Put your website online
1. Name the main file *index.html*. 2. Make a repository on GitHub and upload all the files, not inside a folder. 3. Open Settings, then Pages, choose the branch *main* and press Save. After a minute or two your site is online.
# install program software need write code editor vs begin start | What you need to start
Only a browser and a text editor, such as VS Code. Save a file as *index.html*, write your code in it and open it in the browser. Here you can practise in the *Playground* without installing anything.
# stars level finish complete three unlock open final project locked site game | How stars and the final project work
Every level has three stars: open all its cards, pass the quiz, and build the challenge. The *Project* opens when every HTML, CSS and Tailwind level has its three stars. Levels that were added later are extra, so they do not lock it.
# xp points badge streak save saved progress lost delete reset site game | How your progress is saved
XP, stars and code are saved in this browser only. Another browser or computer starts from zero, and clearing the browser's data removes it. You can see everything under *Progress*.
# order learn first path roadmap long next begin where start site | What to learn first
HTML first, then CSS, then Tailwind, and Design next to it. Follow the *Map* from level 1. Write the code yourself in every card, do the quiz, and make small pages of your own as soon as you can.
# debug find error mistake inspect tools developer console browser | How to find a mistake
Right-click the page and choose *Inspect*. On the left you see the real HTML, and on the right the CSS of the element. A line through a rule means a stronger one won. A warning sign means the browser did not understand it. You can also paste your code here, and I will check it.
# exam interview prepare revise study questions test important | Prepare for an exam
Read the levels *HTML theory*, *CSS theory* and *Which CSS wins?*, because they hold the comparisons that are asked most. Then say "quiz me on CSS" here, and I will ask you questions.
# font google custom add use different typeface | Use your own font
Copy the link line from Google Fonts into the head, then use its name in CSS with a spare after it: *font-family: "Poppins", sans-serif*. With your own file, use *@font-face*.
# background image full cover screen hero | A picture behind the whole section
Use *background-image* with *background-size: cover* and *background-position: center*, and give the section a height.
<style>
.hero { min-height: 180px; background: url(beach.jpg) center / cover; display: grid; place-items: center; color: white; font: 700 28px sans-serif; text-shadow: 0 2px 8px #0008; }
</style>
<div class="hero">Hello beach</div>
# two columns side by side next to each other row boxes | Put boxes side by side
Make the parent *display: flex* and add *gap*. Give the children *flex: 1* if they should be equally wide.
<style>
.row { display: flex; gap: 12px; }
.row div { flex: 1; background: #b5d3ca; padding: 20px; }
</style>
<div class="row"><div>Left</div><div>Right</div></div>
# sticky header fixed stay top scroll navbar | A header that stays at the top
*position: sticky* with *top: 0*. It does not work if a parent has *overflow: hidden*, or if you forget *top*.
# hover effect button change color animation smooth | A button that changes on hover
Write the change in *:hover* and put *transition* on the button itself, so it is smooth both ways.
<style>
button { background: teal; color: white; border: 0; padding: 12px 20px; border-radius: 10px; transition: background .3s, translate .3s; }
button:hover { background: darkslategray; translate: 0 -3px; }
</style>
<button>Point at me</button>
# dark mode theme add website | Add dark mode
Ask for the computer's setting with *@media (prefers-color-scheme: dark)*, and keep your colours in variables so you only change them once. In Tailwind, use the prefix *dark:*.
<style>
:root { --bg: white; --ink: #222; }
@media (prefers-color-scheme: dark) { :root { --bg: #1c2327; --ink: #d2dbda; } }
body { background: var(--bg); color: var(--ink); }
</style>
<p>I follow your computer.</p>
# how many heading tags headings h1 h2 h3 h4 h5 h6 six levels | Six heading tags
There are six: *<h1>* to *<h6>*. *<h1>* is the biggest and most important, once per page. Do not skip a level only to get smaller letters: use CSS *font-size* for that.
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
# flexbox flex layout | What is Flexbox
Flexbox puts the children of one box in a *row or a column*. Write *display: flex* on the parent. *justify-content* places them along the row, *align-items* places them across it, and *gap* makes space between them. Use it for menus, buttons and small groups. For rows and columns together, use grid.
<style>
.row { display: flex; justify-content: space-between; align-items: center; gap: 12px; background: #e2e9e7; padding: 12px; }
.row div { background: teal; color: white; padding: 14px; }
</style>
<div class="row"><div>One</div><div>Two</div><div>Three</div></div>
# grid layout | What is Grid
Grid places the children in *rows and columns* at the same time. Write *display: grid* on the parent, and set the columns with *grid-template-columns*. One *fr* is a share of the free space. Use it for pages and galleries.
<style>
.grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
.grid div { background: teal; color: white; padding: 18px; }
</style>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>
# semantic semantics tag meaning | What is semantic HTML
Semantic tags say *what a part is*, not how it looks: *<header>*, *<nav>*, *<main>*, *<article>*, *<section>*, *<footer>*. A *<div>* says nothing. Search engines and screen readers understand the page better, and your code is easier to read.
<header>My site</header>
<main><article><h1>News</h1><p>Text</p></article></main>
<footer>© 2026</footer>
# priority specificity cascade order wins stronger rule | What wins in CSS
From strongest to weakest: 1. *!important*. 2. The *style* attribute (inline). 3. An *#id*. 4. A *.class*, *[attribute]* or *:hover*. 5. A tag, such as *p*. If two are equally strong, the *later* one wins. A file with *<link>* and a *<style>* tag have the same strength, so only their order counts.
<style>
p { color: blue; }
.a { color: green; }
#b { color: red; }
</style>
<p class="a" id="b">I am red: the id wins</p>
# image insert | Put a picture on the page
Use *<img>*. *src* is the address of the file and *alt* says in words what is on it. *<img>* has no closing tag.
<img src="cat.jpg" alt="An orange cat" width="180">
# hover effect | What is a hover effect
It is a style that only counts while the mouse is over the element. Write it with *:hover*, and put *transition* on the element itself so the change is smooth. The CSS level *Hover gallery* has many ready examples.
<style>
.box { width: 120px; padding: 24px; background: teal; color: white; transition: .3s; }
.box:hover { translate: 0 -6px; background: tomato; box-shadow: 0 10px 20px #0003; }
</style>
<div class="box">Point at me</div>
` };
