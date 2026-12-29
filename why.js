// Plain explanations. Tags: name | what it is | why it exists | when to use it (and when not).
// Properties: name | what it does | when to use it. A long name such as margin-top falls back to margin.
window.WHY = { tags: String.raw`
html | The root that holds the whole page. | The browser needs one outer box, and lang tells screen readers and translators which language it is. | Once per page, always with lang.
head | The page's settings. Nothing here is drawn. | Browsers and search engines need facts about the page before they draw it. | Once per page, before body: title, meta, link, style.
body | Everything people can see. | It separates the content from the settings. | Once per page, after head.
title | The page's name on the tab, in bookmarks and in search results. | People with many tabs find your page by it, and it is the blue line in search results. | On every page, different each time. Do not mix it up with h1, which is on the page.
meta | One small fact about the page. | It sets the letters (charset), makes phones show the right size (viewport) and describes the page. | Charset and viewport on every page.
link | Connects another file, such as a stylesheet or icon. | One CSS file can then style every page. | In the head. For links people click, use a.
style | CSS written inside the page. | Quick for one page or for learning. | Small tests. For a real site use a separate .css file and link.
base | The starting address for relative links. | Saves repeating a long address. | Rarely. It changes every link on the page.
script | JavaScript, written inside or loaded with src. | HTML shows things, JavaScript makes them react. | When HTML and CSS cannot do it. Add defer when loading a file.
noscript | Shown only if JavaScript is off. | So people without JavaScript are not left with an empty page. | When part of your page needs JavaScript.
h1 | The main heading, the name of this page. | Readers, search engines and screen readers learn the topic from it. | Once per page. Not just to make text big: use CSS for size.
h2 | The heading of a main section. | Headings build an outline, so people can skim and screen readers can jump. | For each section under h1. Do not skip levels.
h3 | A heading inside an h2 section. | It shows this part belongs to the section above. | For sub-topics under an h2.
h4 | A heading inside an h3 part. | Deeper outline for long pages. | Long documents only.
h5 | A heading inside an h4 part. | Deeper outline. | Rarely needed.
h6 | The lowest heading level. | Deepest outline. | Very rarely needed.
p | A paragraph: one block of sentences. | The browser puts space around it, and tools know it is normal text. | For every normal block of text. Not as an empty spacer.
br | A new line inside the same text. | HTML ignores your Enter key, so you need a tag. | Poems and addresses. Not for space between blocks: use margin.
hr | A change of topic, drawn as a line. | It tells the reader a new subject starts. | Between two topics. For a line that is only decoration, use border.
strong | Marks text as very important, serious or urgent. It looks bold. | Bold alone only changes the look. strong also tells browsers and screen readers "this matters". | Warnings, deadlines, key facts: <strong>Do not touch</strong>. Not for looks only: use CSS font-weight or b.
em | Stress emphasis: the word you would say louder. It looks italic. | Moving the stress changes the meaning: "<em>I</em> did not eat it" is not the same as "I did not <em>eat</em> it". | When your voice would change on that word. For importance use strong. For italic looks only, use i or CSS.
b | Bold with no extra importance. | Sometimes you only want a word to catch the eye. | Keywords, product names, the first words of an article. If it is important, use strong.
i | Text in a different voice, shown in italic. | It marks words that are not normal speech, with no stress. | Foreign words, thoughts, ship names, technical terms. If you stress the word, use em.
u | An underlined note, such as a wrong spelling. | It marks text that has something to say about it. | Rarely. People think underlined text is a link.
s | Text that is no longer true. | The reader sees the old fact and that it changed. | Old prices, sold-out items. For edits in a document use del.
small | Side notes and small print. | It says "less important than the main text". | Copyright, terms, notes. For small letters only, use CSS font-size.
mark | Highlighted text. | It shows what matters to this reader right now. | Search words, a quoted part you want seen. Not for importance: use strong.
sub | Small and lower text. | The position carries meaning, as in H₂O. | Chemistry, maths, footnotes.
sup | Small and higher text. | The position carries meaning, as in x² or 1st. | Powers, ordinals, footnote numbers.
span | An inline wrapper with no meaning. | Sometimes you need to style a few words and no tag fits. | Last choice, for styling part of a line. First ask if strong, em, mark or code fits.
div | A block wrapper with no meaning. | Layouts need boxes to group things. | For styling and layout. First ask if section, article, nav or header fits.
blockquote | A long quote from somewhere else. | It shows these are not your words. | Quotes of a sentence or more. Not just to indent text.
q | A short quote inside a line. | The browser adds the right quote marks for the language. | A few quoted words in a sentence.
cite | The title of a work. | It separates the title from the rest of the sentence. | Books, films, songs, papers. Not for a person's name.
abbr | A short form of longer words. | Readers may not know it, so title gives the full words. | The first time you use an abbreviation. Also write the full words in the text, because phones cannot hover.
dfn | The word being explained here. | It marks the one place where a term is defined. | In a sentence that explains a new word.
code | A piece of computer code. | Code needs equal-width letters so 1, l and I look different. | Tag names, commands, file names. For many lines put it inside pre.
pre | Text that keeps its spaces and new lines. | Normal HTML squashes spaces, which would break code. | Blocks of code, text drawings.
kbd | Keys or words the user types. | It separates what to press from the rest. | Shortcuts and instructions.
samp | What a program printed. | It shows this came from the computer, not from you. | Error messages and output.
var | A variable name in maths or code. | It shows this stands for a value. | Formulas in text.
time | A date or time. | Machines cannot read "next Friday", but they can read datetime. | Events, posts, opening hours.
data | Text joined to a value for machines. | People see a name and scripts see a code. | Product numbers. For dates use time.
address | Contact details of the author or site. | Tools can find who to contact. | Usually in the footer. Not for any postal address.
del | Text that was removed. | Readers can see what changed. | Edited documents. For old prices use s.
ins | Text that was added. | Readers can see what changed. | Edited documents, together with del.
bdi | Keeps text of unknown direction apart. | An Arabic or Hebrew name can scramble the words beside it. | Names typed by users.
bdo | Forces the text direction. | Sometimes the automatic direction is wrong. | Very rarely.
ruby | Text with a small reading guide above. | Helps people read characters they do not know. | Japanese and Chinese.
rt | The reading guide inside ruby. | It holds the pronunciation. | Inside ruby only.
rp | Brackets for browsers without ruby. | The text stays readable there. | Around rt.
wbr | A place where a long word may break. | Long words can push the page sideways. | Long addresses and very long words.
a | A link. | Links are what join pages into a web. | To go somewhere: a page, a place on this page, an email. To do something, use button.
ul | A list where order does not matter. | Screen readers say how many items there are, and readers see one group. | Features, menus, shopping. If the order matters use ol.
ol | A list where order matters. | The numbers have meaning, and they update by themselves. | Steps, rankings, recipes.
li | One item of a list. | The list needs to know where each item starts and ends. | Only directly inside ul, ol or menu.
dl | A list of terms and their descriptions. | It joins each name to its explanation. | Word lists, questions and answers, facts such as Price: $5.
dt | The term in a dl. | It names what is described. | Inside dl, before dd.
dd | The description in a dl. | It explains the dt above. | Inside dl, after dt.
menu | A list of buttons. | It says "these are commands", not reading text. | Toolbars. For site links use nav.
img | A picture. | Pictures explain and attract, and alt describes them to those who cannot see them. | For pictures that carry meaning. Decoration can be a CSS background, or have alt="".
picture | Several versions of one picture. | Phones can get a small or differently cropped file. | When screens need different pictures. Otherwise img is enough.
source | One file choice for picture, video or audio. | The browser takes the first one it can use. | Inside those tags only.
figure | Something with a caption. | It joins the picture and its caption. | Photos, charts, code samples that the text refers to.
figcaption | The caption of a figure. | Everyone sees it, unlike alt. | First or last thing inside figure.
audio | A sound player. | No extra program is needed. | Music, podcasts. Always add controls.
video | A video player. | No extra program is needed. | Your own video files. For YouTube use iframe.
track | Captions for a video. | Deaf people, and anyone with the sound off, can follow. | On every video with speech.
map | Clickable zones over a picture. | One picture can lead to many places. | Simple maps and diagrams. It does not resize well.
area | One clickable zone. | It says where and to which page. | Inside map.
table | Data in rows and columns. | Each cell is tied to its headings. | Prices, timetables, results. Never for page layout: use grid.
caption | The title of a table. | Readers know what it shows before reading. | First thing inside table.
thead | The heading rows. | Prints again on each paper page and is easy to style. | Around the top row.
tbody | The data rows. | It separates data from headings and totals. | Around the main rows.
tfoot | The closing rows. | Marks totals. | Sums at the bottom.
tr | One row. | Tables are built row by row. | Around each group of cells.
th | A heading cell. | Screen readers read it with each data cell. | Top row or first column. Not only for bold.
td | A data cell. | It holds one value. | Every normal cell.
colgroup | A group of columns. | Style whole columns at once. | Right after caption.
col | One column inside colgroup. | It carries the style. | Inside colgroup.
form | A group of fields that is sent together. | One button, or Enter, sends all of it. | Whenever you collect information.
label | The name of a field. | Clicking it focuses the field, and screen readers read it aloud. | For every field. A placeholder is not a label.
input | One field, or a tick box, slider or picker. | type gives the right keyboard and checks. | Short answers. For long text use textarea.
button | Something to press. | It works with mouse, keyboard and screen readers by itself. | To do something. To go to a page use a. Do not build buttons from div.
textarea | Text over several lines. | An input holds only one line. | Messages and comments.
select | A drop-down with choices. | Saves space and prevents typing mistakes. | About 5 or more choices. For fewer, radios are easier to see.
option | One choice. | It holds the text people see and the value that is sent. | Inside select or datalist.
optgroup | A titled group of options. | Long lists become easier to scan. | Inside a long select.
datalist | Suggestions for an input. | People can type freely and still get help. | When you know common answers but allow others.
fieldset | A box around related fields. | Screen readers say the group's name with each field. | Groups of radios or checkboxes, parts of long forms.
legend | The title of a fieldset. | It asks the question the group answers. | First thing inside fieldset.
output | A result. | Screen readers announce it when it changes. | Totals and calculations.
progress | How far a task has come. | People wait more calmly when they can see it. | Uploads and steps. For a level use meter.
meter | A measurement in a known range. | You see at once if it is low or high. | Battery, disk space, score. For tasks use progress.
selectedcontent | A copy of the chosen option. | Lets you style what a closed select shows. | Inside the button of a styled select.
header | The top of a page or article. | Tells tools where the introduction is. | Logo, title, menu. Not the same as head or h1.
nav | The main links. | Screen reader users can jump straight to it or skip it. | Main menu, table of contents. Not for every group of links.
main | The main content of this page. | People can skip the menu and go straight to it. | Once per page. No repeated things such as the menu.
section | A part of the page with one theme. | It builds the outline of the page. | When the part has its own heading. If you only need a box, use div.
article | Content that makes sense alone. | It could be shared or shown in a feed. | Posts, news, products, comments.
aside | Something beside the main topic. | Readers can skip it without losing the story. | Tips, related links, ads.
footer | The end of a page or article. | People look there for contacts and legal text. | Copyright, contacts, small links.
hgroup | A heading and its subtitle. | The subtitle does not become a second heading. | When a title has a tagline.
search | The search area. | Screen reader users can jump to it. | Around a search form or filters.
details | A box that opens and closes. | Hides extra text with no JavaScript. | Questions and answers, extra details. Not for things everybody must read.
summary | The visible line of a details. | It tells what is inside. | First thing inside details.
dialog | A pop-up window. | Handles focus, the Esc key and the dark layer for you. | Confirmations and small forms. Do not interrupt people without need.
template | Stored HTML that is not shown. | JavaScript can copy it many times. | Repeated cards or rows made by a script.
slot | A gap in a web component. | The user of the component fills it. | Inside shadow DOM only.
canvas | An empty area to draw on with JavaScript. | Fast for thousands of moving things. | Games and image editing. For icons use svg.
iframe | Another page inside yours. | You can show maps and videos from other sites safely. | YouTube, maps. Always add title. Not for your own layout.
embed | An outside file. | Shows files the browser can open. | Rarely. Prefer img, video or iframe.
object | An outside file with a fallback. | If it fails, the inside content is shown. | Rarely, for PDF files.
svg | A drawing made of shapes. | Sharp at any size, small, and CSS can style it. | Logos, icons, charts. For photos use img.
math | A formula. | Screen readers can read real maths, unlike a picture. | Fractions, roots, sums.
` , props: String.raw`
color | Colours the text. | To set mood or meaning. Keep strong contrast with the background so everyone can read it.
background | Paints behind the content. | To separate areas or show a picture. Check the text on top is still readable.
background-clip | Sets how far the background reaches. | For gradient text, with the value text.
background-size | Sets the size of the picture. | cover for full banners, contain when nothing may be cut off.
opacity | Makes the whole element see-through, with its text. | For fades and switched-off things. For only the background, use a colour with transparency.
font-family | Chooses the font. | On body, so the whole page follows. Always end with a general one like sans-serif.
font-size | Sets how big the letters are. | To show what is important. Use rem so it follows the reader's own settings.
font-weight | Sets how thick the letters are. | For titles and buttons. If the text is important, also use strong in the HTML.
font-style | Makes letters slanted. | For a style choice. For stress, use em in the HTML.
font | Sets style, weight, size and family together. | When you set them all at once.
line-height | Sets the space between lines. | About 1.5 for reading, about 1.1 for big titles.
letter-spacing | Sets the space between letters. | A little on capitals. Rarely on normal text.
word-spacing | Sets the space between words. | Rarely.
text-align | Places text left, right or centre. | Centre short titles. Keep long text at the start side: it is easier to read.
text-transform | Changes capital letters by style only. | For labels. The real text stays the same.
text-decoration | Draws lines on text. | Keep links inside text underlined so people see them.
text-shadow | Puts a shadow on letters. | To lift text off a busy picture. Keep it soft.
text-overflow | Shows dots for cut text. | One-line titles in cards.
white-space | Controls line breaks and spaces. | nowrap on buttons and menu links.
width | Sets how wide the box is. | When a thing needs a fixed size. For pages, max-width is safer on phones.
height | Sets how tall the box is. | Pictures and icons. Avoid it on text boxes, because text may overflow. Use min-height.
max-width | Sets the most width allowed. | On page content, so lines do not become too long.
min-height | Sets the least height allowed. | Banners that may need to grow.
min-width | Sets the least width allowed. | 0 on flex children that refuse to shrink.
max-height | Sets the most height allowed. | Boxes that scroll.
padding | Space inside the box, around the content. | When content sits too close to its own edge. The background covers it.
margin | Space outside the box. | To push neighbours away, or auto to centre. In flex and grid, gap is easier.
gap | Space between flex or grid items. | Instead of margins on each child. No extra space at the edges.
border | A line around the box. | To separate or outline. It takes up space.
border-radius | Rounds the corners. | Friendly cards and buttons, 50% for circles.
outline | A line outside the border that takes no space. | To show keyboard focus. Never remove it without a replacement.
box-shadow | Puts a shadow under the box. | To show that something floats, such as a card or menu.
box-sizing | Decides if padding counts inside the width. | border-box on everything makes sizes easy to predict.
display | Chooses how the box and its children are laid out. | flex for one line, grid for rows and columns, none to hide.
visibility | Hides a thing but keeps its space. | When the layout must not jump.
overflow | Decides what happens to content that does not fit. | auto to scroll, hidden to cut it, for example rounded pictures.
aspect-ratio | Keeps the shape while the size changes. | Videos and photo frames.
position | Chooses how a thing is placed. | relative as an anchor, absolute for badges, fixed or sticky for menus. For normal layout use flex or grid.
top | Distance from the top. | Only with a position that is not static.
right | Distance from the right. | Only with a position that is not static.
bottom | Distance from the bottom. | Only with a position that is not static.
left | Distance from the left. | Only with a position that is not static.
inset | All four distances at once. | inset: 0 to cover the parent.
z-index | Decides who is on top. | When things overlap in the wrong order. Use small numbers.
float | Lets text flow around a thing. | A picture inside an article. Not for page layout.
object-fit | Fits a picture into its box. | cover, so photos are not squashed.
flex | Decides how much of the space an item takes. | 1 on each child for equal columns.
flex-direction | Lines items up in a row or a column. | column on phones, row on big screens.
flex-wrap | Lets items go to the next line. | Tags, buttons and cards that must fit any screen.
justify-content | Shares space along the main direction. | center to centre, space-between to push apart.
align-items | Places items across the main direction. | center to line up an icon with text.
align-self | Places one item differently from the rest. | One exception in a row.
order | Changes the order you see. | Rarely. Keyboard and screen reader order does not change.
grid-template-columns | Sets the columns. | Galleries and page layouts.
grid-template-rows | Sets the rows. | When rows need certain heights.
grid-template-areas | Draws the layout with names. | Whole pages: you can see the layout in the code.
grid-column | Decides which columns an item covers. | To make one item wider.
grid-row | Decides which rows an item covers. | To make one item taller.
place-items | Aligns both ways at once. | center is the shortest way to centre in grid.
transform | Moves, turns or scales without moving neighbours. | Hover effects and animation: it is fast for the browser.
translate | Moves the element. | Hover lifts and slide-ins.
rotate | Turns the element. | Icons and spinners.
scale | Makes it bigger or smaller. | Small hover effects, about 1.05.
transform-origin | Sets the point it turns around. | Doors, clock hands, swinging signs.
perspective | Gives 3D depth. | On the parent of a 3D card.
transition | Makes a change smooth. | On hover and focus, 0.15 to 0.3 seconds. Put it on the normal state.
animation | Plays keyframes by itself. | Loading signs or to catch the eye. Keep it small, and respect reduced motion.
filter | Photo effects such as blur or grey. | To calm a picture, or for hover effects.
backdrop-filter | Applies effects to what is behind. | Frosted glass menus.
mix-blend-mode | Mixes colours with what is behind. | Artistic titles over photos.
clip-path | Cuts the element into a shape. | Slanted banners and reveal effects.
mask | Hides parts with a picture or gradient. | Soft fades at the edge.
cursor | Changes the mouse pointer. | pointer on clickable things, not-allowed on switched-off ones.
list-style | Chooses the bullets. | none in menus.
content | Adds text or an empty shape with ::before and ::after. | Decoration only. Real text belongs in the HTML.
columns | Splits text into columns. | Long lists. Long text in columns is hard to read on a screen.
accent-color | Colours checkboxes, radios and sliders. | To match your brand with one line.
appearance | Removes the browser's own look. | When you draw your own form control.
scroll-behavior | Makes jumps glide. | On html, for pages with jump links.
scroll-snap-type | Makes scrolling stop on each item. | Carousels.
scroll-snap-align | Says where each item stops. | On the children of a carousel.
border-collapse | Joins the double borders of a table. | Almost every table.
counter-increment | Counts up. | Automatic numbering of steps.
counter-reset | Starts a counter. | On the parent of the things you count.
container-type | Lets children react to this box's size. | Cards used in both wide and narrow places.
user-select | Controls if text can be selected. | none on buttons and icons. Never on normal text.
pointer-events | Lets clicks pass through. | Decoration that lies on top of a button.
fill | The inside colour of an SVG shape. | Icons. currentColor makes them follow the text.
stroke | The outline colour of an SVG shape. | Line icons.
text-indent | Pushes the first line in. | Book-style paragraphs. Use it instead of typing spaces.
text-emphasis | Puts small marks over letters. | Emphasis in East Asian text.
text-wrap | Chooses how lines are balanced. | balance on titles, pretty on paragraphs.
tab-size | Sets how wide a tab is. | Code blocks.
quotes | Chooses the quote marks. | When your language uses other marks.
caption-side | Moves the table caption. | When the title should be under the table.
empty-cells | Shows or hides empty table cells. | Rarely, for tables with gaps.
touch-action | Chooses which finger moves the browser handles. | Drawing areas, maps and games.
scroll-margin | Leaves room around a jump target. | When a sticky header would cover the heading.
scroll-padding | Leaves room inside the scrolling box. | On html, with a sticky header.
image-rendering | Chooses how a picture is enlarged. | pixelated for pixel art.
inline-size | The width in normal text. | Sites that also support vertical or other writing directions.
block-size | The height in normal text. | Sites that also support vertical or other writing directions.
print-color-adjust | Keeps or drops colours when printing. | Tickets and charts that need their colours on paper.
text-box | Trims the empty space around letters. | Buttons and labels that must look perfectly centred.
text-rendering | Chooses speed or neat letters. | Rarely. The browser usually chooses well.
interactivity | Switches a part off. | Slides that are off screen.
background-image | Puts a picture or gradient behind the content. | Banners and textures. If the picture carries meaning, use img with alt.
background-color | Fills the box with one colour. | To separate areas. Check the text on it is easy to read.
grid-auto-flow | Chooses how items fill the grid. | dense to fill holes, column to fill sideways.
flex-grow | Lets an item take free space. | One item that should fill the rest of the row.
flex-shrink | Decides if an item may get smaller. | 0 on icons and logos that must keep their size.
flex-basis | The starting size of an item. | When items should begin at a certain width.
transition-duration | How long the change takes. | 0.15 to 0.3 seconds feels quick and smooth.
transition-delay | Waits before the change. | Rarely. People notice waiting.
font-variant-numeric | Chooses the style of numbers. | tabular-nums in tables, so the numbers line up.
isolation | Starts a new stack of layers. | When z-index inside a part disturbs the rest.
resize | Lets people drag the corner. | Text boxes.
direction | The direction of the text. | Use the HTML dir attribute instead.
writing-mode | Turns the text vertical. | Labels on the side, East Asian text.
vertical-align | Moves inline things up or down in the line. | Icons in text, table cells. Not for centring boxes: use flex.
all | Resets every property of an element at once. | To clean a widget from the styles around it.
text-underline-offset | Moves the underline away from the letters. | Links that are easier to read.
-webkit-text-stroke | Draws a line around letters. | Large titles only. Small text gets hard to read.
-webkit-box-orient | An old helper that line-clamp needs. | Only together with -webkit-line-clamp.
-webkit-line-clamp | Cuts text after a number of lines and shows dots. | Card texts that must all be equally long.
hyphens | Splits long words with a hyphen at the end of a line. | Narrow columns. The page needs a lang.
column-gap | Space between columns only. | When rows and columns need different space.
column-rule | A line between text columns. | Newspaper texts.
column-count | How many text columns. | Long texts on wide screens.
column-width | The smallest width of a text column. | When the browser should choose how many columns fit.
column-fill | Fills columns equally, or one after the other. | Columns with a fixed height.
column-span | Lets one element go over all columns. | A heading in the middle of a column text.
initial-letter | A big first letter over several lines. | The start of a story or article.
corner-shape | Changes what a corner looks like. | Decoration. Set border-radius too.
box-decoration-break | How a box looks when its line breaks. | Highlighted text over several lines.
clear | Goes below floated things. | After a floated picture, when the next part must start below it.
object-position | Chooses which part of a cropped picture shows. | Faces that object-fit: cover cuts off.
anchor-name | Gives an element a name others can hold on to. | Tooltips and menus next to a button.
align-content | Places all lines or rows together. | Wrapped flex boxes or grids with space left over.
grid-area | Puts an item in a named part of the grid. | Page layouts with header, side and main.
grid-auto-rows | The height of rows you did not name. | Galleries where you do not know how many pictures come.
grid-auto-columns | The width of columns you did not name. | Grids that grow sideways.
justify-self | Places one grid item sideways in its cell. | One item that should be different.
place-self | align-self and justify-self in one line. | Putting one grid item in a corner or the middle.
table-layout | How a table works out its columns. | fixed for equal columns and fast, long tables.
caret-color | The colour of the blinking typing line. | Fields that match your brand.
field-sizing | Lets a field grow with its text. | Comment boxes.
scrollbar-width | Makes the scrollbar thin or hides it. | Small scrolling areas. Do not hide it if people need it.
scrollbar-color | The colours of the scrollbar. | Dark designs.
scrollbar-gutter | Keeps space free for the scrollbar. | To stop the page jumping when it appears.
overscroll-behavior | What happens when you scroll past the end. | Pop-ups and chats, so the page behind stays still.
backface-visibility | Shows or hides the back of a turned element. | Flip cards.
interpolate-size | Lets sizes move smoothly to auto. | Opening and closing boxes.
offset-path | The line an element moves along. | Animations that follow a curve.
offset-distance | How far along the line it is. | Animate it from 0% to 100%.
offset-rotate | Whether it turns with the line. | Planes and cars that look where they go.
view-transition-name | Joins the same thing on two screens. | A picture that grows from a list into its own page.
will-change | Warns the browser that something will move. | Only when an animation is not smooth.
shape-outside | Text flows around a shape. | Round floated pictures in magazines.
shape-margin | Space between the shape and the text. | Together with shape-outside.
contain-intrinsic-size | A guessed size for parts not drawn yet. | With content-visibility, so the scrollbar does not jump.
-webkit-user-select | The same as user-select, for Safari. | Write it before user-select.
scroll-marker-group | Adds dots to a scrolling row. | Picture sliders without JavaScript.
-webkit-background-clip | The older name of background-clip. | Text filled with a gradient, in older browsers.
-webkit-text-fill-color | The inside colour of letters. | transparent, for text filled with a gradient.
orphans | The fewest lines left at the bottom of a page. | Printed pages.
widows | The fewest lines at the top of the next page. | Printed pages.
break-inside | Allows or stops cutting a box in two. | avoid for cards in columns and for pictures in print.
break-before | A new page or column before this. | Chapters in print.
break-after | A new page or column after this. | A cover page in print.
text-autospace | A little space between Chinese or Japanese and Latin letters. | Pages that mix both.
line-break | How strict line breaks are. | Chinese, Japanese and Korean text.
text-underline-position | Puts the underline lower. | Text with many letters like g and y.
hyphenate-character | The sign shown where a word is split. | Languages that use another sign.
text-combine-upright | Puts a few letters side by side in vertical text. | Dates in vertical Japanese.
ruby-position | Puts the small reading help above or below. | Japanese and Chinese lessons.
ruby-align | Spreads the small reading help. | When it is shorter than the word below.
-webkit-font-smoothing | Makes letters look thinner on a Mac. | Light text on dark. It is not a standard.
text-size-adjust | Stops phones from making text bigger. | 100% in a reset.
paint-order | What is drawn first: the inside or the outline. | stroke first, so outlined letters stay readable.
text-anchor | Where SVG text starts from its point. | middle, to centre words in a drawing.
dominant-baseline | Moves SVG text up or down on its line. | middle, to centre words in a drawing.
object-view-box | Shows only a part of a picture. | Zooming in without editing the file.
scroll-timeline | Gives a scrolling box a name for animations. | Progress bars that follow another box.
view-timeline | Gives an element's way through the screen a name. | Animations that start when something else appears.
scroll-snap-stop | Stops at every item, even after a fast swipe. | Slides that people should not skip.
counter-set | Sets a counter to a number. | Lists that go on from another number.
container | Makes a box that its children can measure. | Cards that change when their box is narrow.
forced-color-adjust | Keeps your colours in strong contrast mode. | Colour pickers and charts.
position-anchor | Says which named element to hold on to. | With anchor-name.
position-area | Which side of that element to stand on. | Tooltips above or below a button.
` };
