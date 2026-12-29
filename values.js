// What each value means. "# name" starts a property (or several that share values), then: value | meaning.
// VALUES.css is for CSS properties, VALUES.html is for HTML attributes. Used by the levels and by the suggestion list.
window.VALUES = { css: String.raw`
# transition-timing-function, animation-timing-function
ease | Starts a little slow, speeds up, ends slow. The default.
linear | The same speed all the way. Good for spinning and progress bars.
ease-in | Starts slow and gets faster. Good for things that leave.
ease-out | Starts fast and slows down. Good for things that arrive.
ease-in-out | Slow at both ends, fast in the middle. Good for back and forth.
step-start | Jumps to the end at once, without moving.
step-end | Waits, then jumps at the last moment.
steps(4) | Moves in 4 jumps, like an old clock.
cubic-bezier(.3, 1.8, .5, 1) | Your own rhythm. This one goes too far and comes back, like a spring.
linear(0, 0.4 20%, 1 45%, 0.8 60%, 1 75%, 0.95 87%, 1) | A rhythm made of points. This one bounces.
# transition
all 0.3s | Every change takes 0.3 seconds.
all 0.5s ease | Every change, with a rhythm.
background 1s | Only the background changes smoothly.
width 0.5s ease-out | Only the width, fast first.
all 0.4s 0.5s | The second time is the wait before it starts.
width 0.3s, background 1s | Each change has its own time.
none | No smooth change. It jumps.
# transition-property
all | Everything that can change moves smoothly.
none | Nothing is smooth.
width | Only the width.
background-color | Only the background colour.
width, border-radius | A list of properties.
# transition-duration
0s | At once. The default.
0.2s | Quick. Good for buttons.
0.5s | Easy to see.
2s | Slow.
300ms | Milliseconds. 1000ms is one second.
# transition-delay
0s | Starts at once.
0.5s | Waits half a second first.
-0.5s | Starts as if half a second had already passed.
# transition-behavior
normal | Only changes that can be smooth.
allow-discrete | Also lets display and other on or off changes wait for the animation.
# animation
slide 2s | Name and time: the two parts you always need.
slide 1s infinite | Runs for ever.
slide 1s infinite alternate | There and back, for ever.
slide 1s ease-in-out 3 | A rhythm, three times.
slide 1s 0.5s both | Waits 0.5s and keeps the first and last look.
none | No animation.
# animation-name
slide | The name you wrote after @keyframes.
none | No animation.
# animation-duration
0.5s | Fast.
2s | Slow enough to follow.
6s | Very slow. Good for backgrounds.
# animation-iteration-count
1 | Plays once. The default.
3 | Plays three times.
infinite | Never stops.
0.5 | Stops half-way.
# animation-direction
normal | From start to end, then jumps back and starts again.
reverse | From end to start.
alternate | To the end, then back again.
alternate-reverse | Starts at the end, then goes there and back.
# animation-delay
0s | Starts at once.
1s | Waits one second.
-0.5s | Starts part-way through.
# animation-fill-mode
none | Before and after, the element has its normal look. The default.
forwards | Keeps the look of the last step when it ends.
backwards | Uses the look of the first step during the delay.
both | Does forwards and backwards.
# animation-play-state
running | It plays.
paused | It stands still where it is.
# animation-composition
replace | The animation takes the place of the element's own value. The default.
add | Adds the animation to the element's own value.
accumulate | Joins the numbers of both, such as two blurs into one bigger blur.
# animation-timeline
auto | Runs by time, like normal.
scroll() | Runs when the page scrolls.
view() | Runs while the element passes through the screen.
none | Does not run.
# transform
translateX(60px) | Moves right. A minus moves left.
translateY(-20px) | Moves up. A plus moves down.
translate(50%, 20px) | Moves sideways and down. Percent uses its own size.
rotate(15deg) | Turns clockwise.
scale(1.3) | Grows by 30%.
scale(0.7) | Shrinks.
scaleX(-1) | Mirrors it.
skew(15deg) | Slants it.
perspective(300px) rotateY(45deg) | Turns in 3D, like a door.
rotate(10deg) scale(1.2) | Two at once.
none | No change.
# translate
60px | Moves right.
0 -20px | Moves up.
50% 0 | Moves by half its own width.
none | Stays in place.
# rotate
15deg | Turns clockwise.
-15deg | Turns the other way.
0.5turn | Half a circle.
y 45deg | Turns like a door.
none | No turn.
# scale
1.3 | Bigger.
0.7 | Smaller.
1 1.5 | Only taller.
-1 1 | Mirrored.
none | Normal size.
# transform-origin
center | Turns around the middle. The default.
top left | Turns around the top left corner.
bottom | Turns around the middle of the bottom edge.
100% 50% | Turns around the right edge.
# transform-style
flat | Children are pressed flat into the parent. The default.
preserve-3d | Children keep their own 3D position.
# backface-visibility
visible | You can see the back, mirrored.
hidden | The back is invisible. Needed for flip cards.
# perspective
200px | Very close: strong 3D.
800px | Natural.
2000px | Far away: weak 3D.
none | No depth.
# will-change
auto | The browser decides. The default.
transform | It will move, turn or grow soon.
opacity | It will fade soon.
scroll-position | It will scroll soon.
# filter
blur(4px) | Soft, out of focus.
brightness(1.4) | Lighter. Below 1 is darker.
contrast(1.6) | Stronger light and dark.
grayscale(1) | Black and white.
sepia(1) | Old brown photo.
saturate(2.5) | Stronger colours.
hue-rotate(120deg) | Moves every colour around the colour circle.
invert(1) | Opposite colours.
opacity(0.5) | Half see-through.
drop-shadow(6px 6px 6px gray) | A shadow that follows the shape.
none | No effect.
# backdrop-filter
blur(8px) | Frosted glass.
brightness(0.6) | Darkens what is behind.
grayscale(1) | What is behind loses its colour.
none | No effect.
# mix-blend-mode, background-blend-mode
normal | No mixing. The top one covers the bottom one.
multiply | Darker, like two colour pens on top of each other.
screen | Lighter, like two lamps on one wall.
overlay | Dark gets darker, light gets lighter.
darken | Keeps the darker colour of the two.
lighten | Keeps the lighter colour of the two.
color-dodge | Very bright, almost burnt out.
color-burn | Very dark and strong.
hard-light | A strong lamp.
soft-light | A soft lamp.
difference | The distance between the colours. Same colours become black.
exclusion | Like difference, but softer.
hue | Only the kind of colour from the top.
saturation | Only the strength of colour from the top.
color | Colour from the top, light and dark from below.
luminosity | Light and dark from the top, colour from below.
# clip-path
circle(40%) | A circle.
ellipse(50% 30%) | An oval.
inset(10% 20%) | Cuts from each side.
polygon(50% 0, 100% 100%, 0 100%) | Any shape from points. This is a triangle.
inset(0 round 30px) | Round corners.
none | Not cut.
# object-fit
fill | Pulls the picture to fill the box. It can look squeezed. The default.
cover | Fills the box and cuts what is too much.
contain | Shows the whole picture, with empty space.
none | Its own size, cut by the box.
scale-down | Like contain, but never bigger than its own size.
# object-position
center | The middle. The default.
top | Shows the top part.
left bottom | Shows the lower left part.
20% 80% | Any place.
# image-rendering
auto | Smooth. The default.
pixelated | Keeps hard pixels when it grows.
crisp-edges | Keeps edges sharp.
# display
block | Takes the whole line. You can set its size.
inline | Flows inside the text. Width and height do nothing.
inline-block | Flows inside the text, and you can set its size.
flex | A box that puts its children in a row.
inline-flex | The same, but the box itself flows in the text.
grid | A box that puts its children in rows and columns.
inline-grid | A grid that flows in the text.
contents | The box disappears, its children stay.
flow-root | A block that holds its floats inside.
table | Behaves like a table.
none | Gone. It leaves no space.
# visibility
visible | You can see it. The default.
hidden | Invisible, but its space stays.
collapse | For table rows: hides the row and closes the space.
# overflow
visible | Content runs out of the box. The default.
hidden | Cuts off what does not fit.
clip | Cuts off, and it cannot scroll at all.
scroll | Always has scrollbars.
auto | Scrollbars only when needed.
# position
static | Normal place. top and left do nothing. The default.
relative | Moves from its normal place and keeps the old space.
absolute | Leaves the flow. Placed inside the nearest parent that has a position.
fixed | Stays on the screen when you scroll.
sticky | Scrolls, then sticks at the edge you set.
# inset
0 | Touches all four sides.
10px | 10px from every side.
0 auto auto 0 | Top left corner. The order is top, right, bottom, left.
auto | Its normal place.
# z-index
auto | Normal order. The default.
1 | Above things without a number.
10 | Above 1.
-1 | Behind the parent's content.
# isolation
auto | Layers can mix with the page. The default.
isolate | Starts a new stack of layers.
# float
none | Stays in place. The default.
left | Goes left and text runs around it.
right | Goes right and text runs around it.
inline-start | The side where a line starts.
# clear
none | May sit next to floated things.
left | Goes below things floated left.
right | Goes below things floated right.
both | Goes below all floated things.
# flex-direction
row | Side by side, from the start. The default.
row-reverse | Side by side, from the end.
column | On top of each other.
column-reverse | On top of each other, last one first.
# flex-wrap
nowrap | All on one line. Items may shrink. The default.
wrap | Goes to a new line when there is no room.
wrap-reverse | New lines go above.
# flex
1 | Takes an equal share of the space.
2 | Takes a double share.
none | Keeps its own size.
auto | Starts from its own size, then grows.
0 0 120px | Exactly 120px.
# flex-grow
0 | Does not grow. The default.
1 | Takes a share of the free space.
3 | Takes three shares.
# flex-shrink
1 | Shrinks when space is short. The default.
0 | Never shrinks.
3 | Shrinks three times as much.
# flex-basis
auto | Its own size. The default.
120px | Starts at 120px.
50% | Starts at half of the parent.
0 | Starts from nothing, then grows.
# justify-content
flex-start | All at the start. The default for flex.
center | All in the middle.
flex-end | All at the end.
space-between | First and last at the edges, equal space between.
space-around | Space around each one. The edges get half.
space-evenly | Exactly equal space everywhere.
# align-items, align-self
stretch | As tall as the row.
flex-start | At the top.
center | In the middle.
flex-end | At the bottom.
baseline | The text stands on one line.
# align-content
stretch | The lines fill the box.
flex-start | Lines at the top.
center | Lines in the middle.
flex-end | Lines at the bottom.
space-between | First and last line at the edges.
space-around | Space around each line.
space-evenly | Equal space everywhere.
# justify-items, justify-self
stretch | Fills the cell.
start | Left side of the cell.
center | Middle of the cell.
end | Right side of the cell.
# order
0 | Normal place. The default.
1 | Goes after the others.
-1 | Goes before the others.
# gap, row-gap, column-gap
0 | No space.
8px | A little space.
2rem | A lot of space. 1rem is the page's text size.
5% | Part of the box.
# grid-template-columns
1fr 1fr | Two equal columns. fr is a share of the free space.
100px 1fr | A fixed one, and one that takes the rest.
2fr 1fr | The first is twice as wide.
repeat(3, 1fr) | Three equal columns.
repeat(auto-fit, minmax(80px, 1fr)) | As many as fit, at least 80px each.
auto 1fr | The first is as wide as its content.
none | One column.
# grid-template-rows, grid-auto-rows, grid-auto-columns
auto | As big as the content. The default.
80px | Exactly 80px.
1fr | A share of the free space.
minmax(60px, auto) | At least 60px, more if needed.
min-content | As small as the content allows.
# grid-column, grid-row
auto | The next free cell. The default.
span 2 | Covers two cells.
1 / 3 | From line 1 to line 3.
1 / -1 | From the first line to the last.
2 | Starts at line 2.
# grid-auto-flow
row | Fills row after row. The default.
column | Fills column after column.
dense | Goes back to fill holes.
# color
teal | A name.
#e07a5f | A hex code: red, green, blue.
rgb(60 120 180) | Red, green and blue from 0 to 255.
hsl(280 50% 45%) | Colour circle, strength, lightness.
oklch(55% 0.12 200) | Modern: lightness, strength, colour.
currentColor | The text colour that is already used.
inherit | The same as the parent.
# background-color
gold | A name.
#81b29a | A hex code.
rgb(60 120 180 / 0.4) | With a slash you make it see-through.
transparent | No colour. You see what is behind. The default.
# opacity
1 | Solid. The default.
0.5 | Half see-through.
0.1 | Almost gone.
0 | Invisible, but it can still be clicked.
# background-size
auto | The picture's own size. The default.
cover | Fills the box and cuts what is too much.
contain | Shows the whole picture.
60px | A width. The height follows.
100% 50% | Width and height.
# background-repeat
repeat | Fills the box with copies. The default.
no-repeat | Only once.
repeat-x | Copies side by side.
repeat-y | Copies on top of each other.
space | Whole copies with space between.
round | Whole copies, made to fit.
# background-position
center | In the middle.
top right | In a corner.
left 20px bottom 10px | Measured from two sides.
25% 75% | Part of the free space.
# background-attachment
scroll | Moves with the page. The default.
fixed | Stands still while the page moves.
local | Moves with the content inside the box.
# background-clip, background-origin
border-box | Reaches under the border.
padding-box | Stops at the border.
content-box | Only behind the content.
# background-image
linear-gradient(to right, teal, gold) | From one colour to another.
radial-gradient(circle, gold, teal) | From the middle out.
conic-gradient(teal, gold, teal) | Around a circle.
url(cat.jpg) | A picture.
none | Nothing. The default.
# background
teal | One colour.
linear-gradient(45deg, teal, gold) | A blend.
url(beach.jpg) center / cover | A picture that fills the box.
none | Nothing.
# border
2px solid teal | Width, style, colour.
4px dashed tomato | Short lines.
4px dotted tomato | Dots.
6px double teal | Two lines.
none | No border.
# border-style
solid | One line.
dashed | Short lines.
dotted | Dots.
double | Two lines.
groove | Looks carved in.
ridge | Looks raised.
inset | The box looks pressed in.
outset | The box looks raised.
none | No line, and no space for it. The default.
hidden | Like none, but wins in tables.
# outline-style
auto | The browser's own focus ring.
solid | One line.
dashed | Short lines.
dotted | Dots.
double | Two lines.
none | No line. The default.
# border-width
1px | Thin and quiet.
thick | A word: thin, medium or thick.
6px | A strong line.
2px 10px | Top and bottom, then left and right.
0 | No line.
# border-color
teal | One colour for all sides.
teal gold | Top and bottom, then left and right.
transparent | Invisible, but it keeps the space.
currentColor | The text colour. The default.
# border-radius
8px | Soft corners.
50% | A circle or an oval.
999px | A pill.
20px 0 | Two corners round, two sharp.
0 | Sharp corners. The default.
# corner-shape
round | A normal round corner. The default.
squircle | Between a square and a circle.
bevel | A straight cut.
scoop | Curves inwards.
notch | A square cut out.
# outline
3px solid orange | Width, style, colour.
3px dashed teal | Short lines.
none | No line. Do not do this without another focus style.
# box-sizing
content-box | Padding and border make the box bigger. The default.
border-box | Padding and border fit inside the width. Easier.
# box-shadow
0 4px 12px gray | Right, down, blur, colour.
8px 8px 0 teal | No blur: a hard edge.
0 0 20px gold | No distance: a glow.
0 0 0 4px teal | The fourth number makes it bigger: a ring.
inset 0 0 12px gray | Inside the box.
none | No shadow. The default.
# width, height
auto | The browser decides. The default.
200px | Exactly this size.
50% | Part of the parent.
50vw | Half of the screen width.
fit-content | As big as the content, but not wider than the parent.
min-content | As small as the content allows.
max-content | Everything on one line.
# min-width, min-height
0 | May become very small.
200px | Never smaller than this.
50% | At least half of the parent.
# max-width, max-height
none | No limit. The default.
200px | Never bigger than this.
100% | Never bigger than the parent.
60ch | About 60 letters.
# padding
10px | All four sides.
10px 30px | Top and bottom, then left and right.
5px 10px 20px 40px | Top, right, bottom, left.
1rem | Follows the page's text size.
0 | None.
# margin
10px | All four sides.
0 auto | Centres a box that has a width.
20px 0 | Only above and below.
-10px | A minus pulls it over its neighbour.
0 | None.
# aspect-ratio
1 | A square.
16 / 9 | A video.
4 / 3 | A photo.
9 / 16 | A phone screen.
auto | Its own shape. The default.
# resize
none | Cannot be dragged. The default.
both | Wider and taller.
horizontal | Only wider.
vertical | Only taller.
# box-decoration-break
slice | The box is cut where the line ends. The default.
clone | Every line gets its own box.
# font-family
serif | Letters with small feet.
sans-serif | Plain letters.
monospace | Every letter has the same width.
cursive | Like handwriting.
system-ui | The font of the computer.
Georgia, serif | A list: if the first is missing, the next is used.
# font-size
16px | Normal text on most pages.
2rem | Two times the page's text size.
1.5em | One and a half times the parent's size.
small | A word: small, medium, large, x-large.
clamp(16px, 5vw, 40px) | Grows with the screen, between two limits.
# font-weight
400 | Normal. The default.
700 | Bold.
100 | Very thin, if the font has it.
900 | Very thick, if the font has it.
bolder | One step thicker than the parent.
# font-style
normal | Upright. The default.
italic | The slanted letters of the font.
oblique 20deg | Upright letters, pushed over.
# font-variant
normal | Normal letters. The default.
small-caps | Small letters look like small capitals.
tabular-nums | All numbers have the same width. Good for tables.
# font-stretch
normal | The default.
condensed | Narrow, if the font has it.
expanded | Wide, if the font has it.
75% | Any width.
# font
italic 700 24px Georgia, serif | Style, weight, size, family.
16px/1.6 sans-serif | Size, line height, family.
caption | The font your computer uses for labels.
# font-kerning
auto | The browser decides. The default.
normal | Pairs such as AV move closer.
none | No help for pairs.
# line-height
normal | About 1.2. The default.
1 | Very tight.
1.5 | Comfortable for reading.
2 | Very open.
30px | A fixed height.
# letter-spacing, word-spacing
normal | The default.
2px | More space.
0.2em | Follows the text size.
-1px | Closer together.
# text-align
left | The left edge is straight.
right | The right edge is straight.
center | In the middle.
justify | Both edges are straight.
start | The side where reading starts.
end | The side where reading ends.
# text-align-last
auto | Like the other lines. The default.
center | The last line is in the middle.
right | The last line is on the right.
justify | The last line fills the width.
# text-transform
none | As you wrote it. The default.
uppercase | ALL CAPITALS.
lowercase | all small letters.
capitalize | Every Word Starts With A Capital.
# text-decoration
none | No line. Often used for links.
underline | A line under the text.
overline | A line above the text.
line-through | A line through the text.
underline wavy tomato | Style and colour too.
underline dotted 3px | Dots, with a thickness.
# text-decoration-line
underline | A line under the text.
overline | A line above the text.
line-through | A line through the text.
underline overline | Two lines at once.
none | No line. The default.
# text-decoration-style
solid | One line. The default.
double | Two lines.
dotted | Dots.
dashed | Short lines.
wavy | A wave, like a spelling mistake.
# text-decoration-color
currentColor | Like the text. The default.
tomato | Any colour.
# text-underline-offset
auto | The browser decides. The default.
6px | Further from the text.
0.3em | Follows the text size.
# text-indent
0 | No space. The default.
40px | Pushes the first line in.
-20px | Pulls the first line out.
# text-shadow
2px 2px 4px gray | Right, down, blur, colour.
0 0 10px gold | A glow.
3px 3px 0 teal | A hard copy.
none | No shadow. The default.
# text-emphasis
dot | A small dot over each letter.
circle | A circle.
triangle tomato | A shape with a colour.
none | Nothing. The default.
# white-space
normal | Many spaces become one. Lines break by themselves. The default.
nowrap | Everything stays on one line.
pre | Keeps your spaces and lines, never breaks.
pre-wrap | Keeps your spaces and lines, and breaks when needed.
pre-line | Keeps your lines, but not extra spaces.
break-spaces | Like pre-wrap, and spaces at the end count too.
# text-overflow
clip | The text is simply cut. The default.
ellipsis | Shows three dots.
# text-wrap
wrap | Breaks when needed. The default.
nowrap | Never breaks.
balance | Makes lines about equally long. For headings.
pretty | No lonely last word. For paragraphs.
stable | Lines above do not change while you type.
# overflow-wrap
normal | Long words stick out. The default.
break-word | Breaks a long word when it does not fit.
anywhere | The same, and the box may get narrower too.
# word-break
normal | Breaks between words. The default.
break-all | Breaks anywhere, even in short words.
keep-all | Never breaks Chinese, Japanese or Korean words.
# hyphens
none | Never adds a hyphen.
manual | Only where you wrote &shy;. The default.
auto | The browser adds hyphens. The page needs a lang.
# writing-mode
horizontal-tb | Normal lines. The default.
vertical-rl | Lines go down, starting on the right.
vertical-lr | Lines go down, starting on the left.
sideways-rl | Everything is turned on its side.
# text-orientation
mixed | Latin letters lie on their side. The default.
upright | Letters stand upright.
sideways | All letters lie on their side.
# direction
ltr | Left to right. The default.
rtl | Right to left, for Arabic, Hebrew and Urdu.
# vertical-align
baseline | Stands on the line. The default.
middle | In the middle of small letters.
top | At the top of the line.
bottom | At the bottom of the line.
super | A little higher, like m².
sub | A little lower, like H₂O.
10px | Any distance up.
# tab-size
8 | 8 letters wide. The default.
2 | 2 letters wide.
4 | 4 letters wide.
# columns
2 | Two columns.
3 | Three columns.
120px | As many as fit, each about 120px.
auto | One column. The default.
# content
"→ " | Any text.
"" | Empty. For drawing shapes.
attr(class) | The text of an attribute.
open-quote | An opening quote mark.
none | Nothing.
# list-style, list-style-type
disc | A filled dot.
circle | An empty dot.
square | A square.
decimal | 1, 2, 3.
decimal-leading-zero | 01, 02, 03.
lower-alpha | a, b, c.
upper-roman | I, II, III.
"👉 " | Any text or emoji.
none | No sign.
# list-style-position
outside | The sign stands outside the text. The default.
inside | The sign is part of the text.
# border-collapse
separate | Each cell has its own border. The default.
collapse | Neighbours share one border.
# border-spacing
0 | No space between cells.
10px | The same space everywhere.
20px 4px | Sideways, then up and down.
# caption-side
top | Above the table. The default.
bottom | Below the table.
# empty-cells
show | Empty cells have a border. The default.
hide | Empty cells are invisible.
# table-layout
auto | Columns follow the content. The default.
fixed | Columns are equal, or follow the first row. Faster.
# cursor
auto | The browser decides. The default.
pointer | A hand. You can click this.
text | You can write or select here.
grab | You can take this.
grabbing | You are holding this.
move | You can move this.
not-allowed | You cannot do this.
wait | Please wait.
progress | It is working, but you can go on.
help | There is help here.
crosshair | Pick an exact point.
zoom-in | Click to make it bigger.
zoom-out | Click to make it smaller.
col-resize | Drag to change the column.
ew-resize | Drag left or right.
copy | A copy will be made.
none | No pointer at all.
# pointer-events
auto | Can be clicked. The default.
none | Clicks go through to what is behind.
# user-select
auto | Text can be selected. The default.
none | Text cannot be selected.
all | One click selects everything.
text | Only the text can be selected.
# touch-action
auto | All finger moves work. The default.
none | No finger moves. For drawing and games.
pan-x | Only scrolling sideways.
pan-y | Only scrolling up and down.
manipulation | Scroll and zoom, but no double tap zoom.
# accent-color
auto | The browser's own colour. The default.
tomato | Any colour.
#81b29a | A hex code.
# caret-color
auto | Like the text. The default.
tomato | Any colour.
transparent | An invisible line.
# appearance
auto | The browser's own look.
none | No look. You draw it yourself.
# field-sizing
fixed | Keeps its size. The default.
content | Grows with the text.
# scroll-behavior
auto | Jumps at once. The default.
smooth | Glides there.
# scroll-snap-type
none | Stops anywhere. The default.
x mandatory | Sideways, always stops on an item.
x proximity | Sideways, stops only when an item is near.
y mandatory | Up and down, always on an item.
# scroll-snap-align
start | The start of the item meets the edge.
center | The item stops in the middle.
end | The end of the item meets the edge.
none | No stop here. The default.
# scrollbar-width
auto | Normal. The default.
thin | A thin one.
none | Hidden, but you can still scroll.
# scrollbar-gutter
auto | Space only when there is a scrollbar. The default.
stable | Always keeps the space, so nothing jumps.
stable both-edges | Keeps the space on both sides.
# overscroll-behavior
auto | The page behind scrolls too. The default.
contain | The page behind stays still.
none | Stays still, and no bounce at the end.
# color-scheme
normal | No choice made. The default.
light | Only light.
dark | Only dark: also scrollbars and fields.
light dark | Follows the user's computer.
# shape-outside
circle(50%) | Text flows around a circle.
ellipse(40% 50%) | Around an oval.
polygon(0 0, 100% 0, 0 100%) | Around a triangle.
none | Around the box. The default.
# top, right, bottom, left
auto | Its normal place. The default.
0 | Touches this edge.
20px | 20px away from this edge.
50% | Half of the parent.
-10px | A minus goes past the edge.
# grid-template-areas
"a b" "c c" | Each pair of quotes is one row, each word is one cell.
none | No names. The default.
# quotes
auto | The marks of the page's language. The default.
"«" "»" | Your own opening and closing mark.
none | No marks.
# border-image
linear-gradient(teal, gold) 1 | A blend as the border.
none | A normal border. The default.
# mask
linear-gradient(black, transparent) | Fades out to the bottom.
radial-gradient(circle, black 50%, transparent 52%) | Shows only a circle.
none | Shows everything. The default.
# mask-composite
add | Shows both masks. The default.
subtract | Takes the second away from the first.
intersect | Only where both are.
exclude | Only where one of them is.
# scroll-margin, scroll-padding
0 | The target touches the edge.
80px | Leaves 80px free, for example under a fixed menu.
# scrollbar-color
auto | Normal colours. The default.
tomato lightgray | The handle, then the track.
# interpolate-size
numeric-only | Only numbers can move smoothly. The default.
allow-keywords | Words such as auto can move smoothly too.
# offset-path
path("M20 60 C 80 -60, 160 180, 260 40") | Follows a drawn line.
circle(60px) | Follows a circle.
none | Follows nothing. The default.
# offset-rotate
auto | Turns with the path. The default.
0deg | Always stays upright.
reverse | Looks backwards.
# offset-anchor, offset-position
auto | The normal point. The default.
center | The middle.
top left | A corner.
# contain
none | No borders for the browser's work. The default.
content | What happens inside does not change the outside. Faster.
layout | Only the layout is kept inside.
paint | Nothing is drawn outside the box.
strict | Everything is kept inside. You must give a size.
# content-visibility
visible | Always drawn. The default.
auto | Only drawn when it is near the screen. Faster.
hidden | Not drawn, but ready to come back quickly.
# all
initial | Every property gets its first value.
inherit | Every property copies the parent.
unset | Text styles copy the parent, the rest starts new.
revert | Back to the browser's own style.
# container
card / inline-size | A name and a type.
none | Not a container. The default.
# container-name
card | The name you use after @container.
none | No name. The default.
# container-type
normal | Its size cannot be asked. The default.
inline-size | You can ask for its width.
size | You can ask for its width and height.
# column-count
auto | Follows the width. The default.
2 | Two columns.
3 | Three columns.
# column-width
auto | Follows the count. The default.
120px | Each column is at least about 120px.
# column-fill
balance | All columns are about equally long. The default.
auto | Fills the first one, then the next. Needs a height.
# column-span
none | Stays in one column. The default.
all | Goes over all columns, good for headings.
# column-rule
2px solid teal | A line between the columns.
1px dotted gray | A quiet line.
none | No line. The default.
# break-before, break-after
auto | Breaks where it wants. The default.
avoid | Tries not to break here.
page | Starts a new page when you print.
column | Starts a new column.
# break-inside
auto | May be cut in two. The default.
avoid | Tries to stay in one piece.
# orphans, widows
2 | At least 2 lines stay together. The default.
4 | At least 4 lines stay together.
# print-color-adjust
economy | The printer may leave out backgrounds. The default.
exact | Prints the colours as they are.
# font-synthesis
weight style | The browser may make missing bold and italic letters.
none | It may not make them.
# font-size-adjust
none | No change. The default.
0.5 | Makes small letters equally tall in every font.
# font-optical-sizing
auto | The font changes its shape for small and big text. The default.
none | It does not.
# font-palette
normal | The font's own colours. The default.
light | Colours for a light page.
dark | Colours for a dark page.
# font-feature-settings
normal | The default.
"smcp" | Small capitals, if the font has them.
"tnum" | Numbers of equal width.
"liga" 0 | Switches joined letters off.
# font-variation-settings
normal | The default.
"wght" 650 | Any thickness, for variable fonts.
# text-box
normal | Keeps the extra space above and below. The default.
trim-both cap alphabetic | Cuts the space above capitals and below the line.
# text-justify
auto | The browser decides. The default.
inter-word | Makes the spaces between words wider.
inter-character | Makes the spaces between letters wider.
none | Does not fill the line.
# text-autospace
normal | Adds a little space between Chinese letters and Latin ones.
no-autospace | Adds none.
# text-spacing-trim
normal | Cuts extra space around some Chinese and Japanese signs.
space-all | Keeps it all.
trim-start | Cuts it at the start of each line.
# line-break
auto | Normal rules. The default.
loose | Breaks more often.
strict | Breaks less often.
anywhere | Breaks at any letter.
# hanging-punctuation
none | Marks stay inside the box. The default.
first | An opening quote may hang outside.
last | A closing quote may hang outside.
# text-decoration-skip-ink
auto | The line leaves a gap at letters like g and y. The default.
none | The line runs through them.
# text-underline-position
auto | The browser decides. The default.
under | Below letters like g and y.
from-font | Where the font wants it.
# hyphenate-character
auto | A normal hyphen. The default.
"=" | Any sign you like.
# hyphenate-limit-chars
auto | The browser decides. The default.
8 3 3 | Words of 8 letters or more, with at least 3 before and 3 after.
# white-space-collapse
collapse | Many spaces become one. The default.
preserve | Keeps spaces and lines.
preserve-breaks | Keeps only the lines.
break-spaces | Keeps all, and lines can break after every space.
# text-wrap-mode
wrap | Lines may break. The default.
nowrap | Lines do not break.
# text-combine-upright
none | Normal. The default.
all | Puts several letters into the space of one, in vertical text.
# text-emphasis-position
over right | Above the letters.
under right | Below the letters.
# unicode-bidi
normal | Normal order. The default.
isolate | Keeps its direction apart from the text around it.
bidi-override | Forces the order that direction gives.
plaintext | Looks at the text itself.
# ruby-position
over | The small text stands above. The default.
under | It stands below.
# ruby-align
space-around | Space around the small letters. The default.
center | In the middle.
start | At the start.
space-between | Spread out to the edges.
# text-rendering
auto | The browser decides. The default.
optimizeSpeed | Fast.
optimizeLegibility | Easy to read, with better letter pairs.
geometricPrecision | Exact shapes, good when you zoom.
# font-smooth
auto | The system decides.
never | Hard edges.
# text-size-adjust
auto | Phones may make text bigger. The default.
none | They may not.
100% | Keeps your size.
# paint-order
normal | Fill first, outline on top. The default.
stroke | Outline first, so the letters stay full.
# transform-box
view-box | Measured from the whole drawing. The default.
fill-box | Measured from the shape itself.
border-box | Measured from the box with its border.
# perspective-origin
center | You look from the front. The default.
top left | You look from the top left.
50% 200% | You look from far below.
# shape-margin
0 | Text touches the shape. The default.
20px | Text stays 20px away.
# shape-image-threshold
0 | Counts every pixel you can see a little. The default.
0.5 | Counts only pixels that are more than half solid.
# image-orientation
from-image | Turns the photo as the camera says. The default.
none | Does not turn it.
# object-view-box
none | The whole picture. The default.
inset(20% 20% 20% 20%) | Shows only the middle, like a zoom.
# scroll-timeline, view-timeline
--page block | A name, and the direction up and down.
--page inline | A name, and the direction sideways.
none | No timeline. The default.
# timeline-scope
none | Only its own children know the name. The default.
--page | Other elements may use this name too.
# position-try-fallbacks
none | Stays, even when there is no room. The default.
flip-block | Jumps to the other side, above or below.
flip-inline | Jumps to the other side, left or right.
# position-visibility
always | Always shown.
anchors-visible | Hides when its partner is off the screen.
no-overflow | Hides when it does not fit.
# anchor-scope
none | The name is known everywhere. The default.
all | Names stay inside this element.
# scroll-snap-stop
normal | A fast swipe may skip items. The default.
always | Stops at every item.
# overflow-anchor
auto | The page does not jump when something loads above. The default.
none | It may jump.
# overflow-clip-margin
0px | Cut exactly at the edge. The default.
20px | 20px may stick out.
# counter-set
none | No change. The default.
step 5 | Sets the counter called step to 5.
# math-style
normal | Big, open formulas. The default.
compact | Small ones, to fit in a line of text.
# math-depth
0 | Normal size. The default.
auto-add | One level smaller.
# view-transition-class
none | No group. The default.
card | A group name, to style many at once.
# interactivity
auto | Can be used. The default.
inert | Cannot be clicked, selected or reached with Tab.
# reading-flow
normal | Tab follows the HTML. The default.
flex-visual | Tab follows what you see in a flex box.
grid-rows | Tab goes row by row in a grid.
# margin-trim
none | Keeps all margins. The default.
block | Cuts the first top margin and the last bottom margin.
# grid
"a b" 60px / 1fr 1fr | Areas, row height and columns in one line.
auto-flow / 1fr 1fr | Rows by themselves, two columns.
none | Nothing set. The default.
# fill
teal | Any colour for the inside of an SVG shape.
none | No inside, only the line.
currentColor | The text colour.
`, html: String.raw`
# target
_self | Opens in the same tab. The default.
_blank | Opens in a new tab.
_parent | Opens in the page that holds this frame.
_top | Opens over all frames.
# rel
noopener | The new page cannot control yours. Use it with _blank.
noreferrer | The new page does not learn where people came from.
nofollow | Search engines should not count this link.
stylesheet | On link: this file is CSS.
icon | On link: the small picture on the tab.
# loading
eager | Loads at once. The default.
lazy | Waits until it is nearly on the screen.
# decoding
auto | The browser decides. The default.
async | The text does not wait for the picture.
sync | The picture appears together with the text.
# preload
none | Loads nothing before you press play.
metadata | Loads only the length and size.
auto | May load everything.
# method
get | Puts the answers in the address. For searches.
post | Sends the answers inside the request. For passwords and long text.
dialog | Closes the dialog that holds the form.
# enctype
application/x-www-form-urlencoded | Normal text. The default.
multipart/form-data | Needed when you send files.
text/plain | Plain text, only for tests.
# button:type
submit | Sends the form. The default inside a form.
reset | Clears the form.
button | Does nothing by itself. For JavaScript.
# ol:type
1 | 1, 2, 3. The default.
a | a, b, c.
A | A, B, C.
i | i, ii, iii.
I | I, II, III.
# input:type
text | One line of any text.
email | Checks for an @ and shows the @ keyboard.
password | Hides the letters.
number | Only numbers, with small arrows.
tel | Shows the phone keyboard.
url | Checks for a web address.
search | A search field with a small x.
date | Picks a day.
time | Picks a time.
datetime-local | Picks a day and a time.
month | Picks a month.
week | Picks a week.
color | Picks a colour.
range | A slider.
checkbox | On or off. You can tick many.
radio | Pick only one of a group.
file | Chooses a file.
hidden | Invisible, but it is sent.
submit | A button that sends the form.
reset | A button that clears the form.
button | A button that does nothing by itself.
image | A picture that sends the form.
# inputmode
text | The normal keyboard.
numeric | Only numbers.
decimal | Numbers and a comma or point.
tel | The phone keyboard.
email | Has the @ sign.
url | Has the / sign.
search | Has a search button.
none | No keyboard.
# autocomplete
on | The browser may fill it in.
off | The browser should not fill it in.
name | The full name.
email | The email address.
tel | The phone number.
street-address | The street.
new-password | A new password. The browser can suggest one.
one-time-code | The code from a text message.
# enterkeyhint
send | The Enter key says send.
search | It says search.
next | It says next.
done | It says done.
go | It says go.
# scope
col | This heading is for the column below it.
row | This heading is for the row beside it.
colgroup | For a group of columns.
rowgroup | For a group of rows.
# dir
ltr | Left to right.
rtl | Right to left.
auto | The browser looks at the first letter.
# contenteditable
true | People can change the text.
plaintext-only | They can change it, but not paste bold or colours.
false | They cannot change it.
# draggable
true | You can drag it.
false | You cannot drag it.
# spellcheck
true | Marks wrong words.
false | No marks.
# translate
yes | May be translated. The default.
no | Keep it as it is. For names and code.
# popover
auto | Closes when you click outside. Only one at a time.
manual | Stays open until you close it.
hint | For small tips. Newer browsers.
# shape
rect | A rectangle: left, top, right, bottom.
circle | A circle: middle x, middle y, radius.
poly | Any shape made of points.
default | The whole picture.
# kind
subtitles | The words in another language.
captions | The words and sounds, for people who cannot hear.
descriptions | Says what can be seen.
chapters | Titles for jumping around.
# wrap
soft | Breaks lines on the screen only. The default.
hard | Sends the line breaks too.
off | Never breaks lines.
# hidden
hidden | Not shown at all.
until-found | Hidden, but Find on page can open it.
# capture
user | Opens the front camera.
environment | Opens the back camera.
# fetchpriority
high | Load this first.
low | Load this later.
auto | The browser decides. The default.
# sandbox
allow-scripts | JavaScript may run.
allow-forms | Forms may be sent.
allow-popups | May open new tabs.
allow-same-origin | May use its own saved data.
` };
for (const k in VALUES) { // turn the text into { name: [{ v, m }] }
  const out = {}; let names = [];
  for (const line of VALUES[k].trim().split('\n')) {
    if (line.startsWith('# ')) { names = line.slice(2).split(', '); names.forEach(n => { out[n] = []; }); continue; }
    const i = line.indexOf(' | '); names.forEach(n => out[n].push({ v: line.slice(0, i), m: line.slice(i + 3) }));
  }
  VALUES[k] = out;
}
