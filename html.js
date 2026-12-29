// HTML world. Format: "# lesson | intro", "@ card | explanation" + code, "? question | right | wrong | wrong",
// "! challenge | task" + starter --- solution --- goals (label => check). *text* shows as code.
window.WORLDS = [];
WORLDS.push({ id: 'html', name: 'HTML', place: 'Tag Canyon', about: 'The bones of every page. HTML says what each thing is.', text: String.raw`
# Your first page | HTML is plain text with tags in it. A tag tells the browser what a piece of text is.
@ Tag and element | *<p>* opens, *</p>* closes. The opening tag, the content and the closing tag together are called an element. Change the words and watch the preview.
<p>Hello, I am a paragraph!</p>
@ Attributes | Extra information inside the opening tag, written *name="value"*. You can add many, with a space between each one.
<p title="I am a tooltip" lang="en">Hover over me for a second.</p>
@ Nesting | Elements can sit inside other elements, so one piece of text can have several meanings. Here *<strong>* says "these words are important" and *<em>* says "stress this word when you read it". Close the inside one first, like boxes inside boxes.
<!-- strong = important, em = stressed -->
<p>Please <strong>do <em>not</em> open</strong> this door.</p>
@ Void elements | Some tags hold no content, so they have no closing tag. The full list: area, base, br, col, embed, hr, img, input, link, meta, source, track, wbr.
<p>Line one<br>Line two</p>
<hr>
<input placeholder="I have no closing tag">
@ <!-- comment --> | A note for people. The browser hides it. Useful for explaining code or switching a line off.
<!-- Nobody sees this on the page -->
<p>You only see this line.</p>
@ <!DOCTYPE html> | The first line of every page. It tells the browser to use modern HTML rules. It is not a tag and is never closed.
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My page</title>
  </head>
  <body>
    <h1>A complete page</h1>
  </body>
</html>
@ <html> | The root. Everything else goes inside it. Set *lang* so browsers and screen readers know the language.
<html lang="en">
  <body>
    <p>I live inside html, then body.</p>
  </body>
</html>
@ <head> | Information about the page: title, styles, settings. Nothing in here is drawn on the page itself.
<html>
  <head>
    <title>Shown on the browser tab</title>
    <style>p { color: crimson; }</style>
  </head>
  <body>
    <p>The head made me red.</p>
  </body>
</html>
@ <body> | Everything people can see goes here. A page has exactly one body.
<body style="background: lightyellow">
  <h1>Visible</h1>
  <p>All of this is in the body.</p>
</body>
@ Entities | Codes for characters HTML uses itself or that are hard to type. They start with *&* and end with *;*.
<p>5 &lt; 10 and 10 &gt; 5</p>
<p>Fish &amp; chips &copy; 2026 &hearts; &euro;5 &rarr;</p>
<p>Two&nbsp;&nbsp;&nbsp;&nbsp;wide spaces</p>
@ Whitespace | Many spaces and new lines collapse into one space. To make a real new line you need a tag.
<p>These      big     gaps
   and new lines
   all    disappear.</p>
? Which is a correct closing tag? | </p> | <p/> | <\p>
? Where does visible content go? | <body> | <head> | <title>
! Say hello | Make a paragraph that says *Hello world*. The word world is the important part, so put it inside a *<strong>* tag.

---
<p>Hello <strong>world</strong></p>
---
Add a paragraph => has p
Put strong inside it => has p strong
Strong says world => text strong world

# Headings and text | The everyday text tags. You will use these on every page.
@ <h1> to <h6> | Six heading levels. h1 is the page title, h2 is a section, h3 is inside h2, and so on. Use one h1 per page and pick by importance, not size.
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>
@ <p> | A paragraph. The browser starts it on a new line and leaves space around it.
<p>First paragraph.</p>
<p>Second paragraph.</p>
@ <br> | A line break inside text. Good for poems and addresses. For space between blocks, use CSS.
<p>Roses are red,<br>Violets are blue.</p>
@ <hr> | A break between topics, drawn as a line.
<p>Chapter one ends.</p>
<hr>
<p>Chapter two begins.</p>
@ <strong> | Important text. Looks bold, and screen readers can stress it.
<p><strong>Warning:</strong> the floor is wet.</p>
@ <b> | Bold only for looks, with no extra importance. Good for keywords and product names.
<p>Add <b>sugar</b> and <b>milk</b>.</p>
@ <em> | Emphasis that changes how you would say the sentence. Looks italic.
<p>I <em>love</em> pizza. I love <em>pizza</em>.</p>
@ <i> | Text in a different voice: foreign words, thoughts, technical terms.
<p>She felt a sense of <i lang="fr">déjà vu</i>.</p>
@ <u> | Underline for a non-spoken note, such as a misspelling. People may mistake it for a link, so use it rarely.
<p>This word is <u>speled</u> wrong.</p>
@ <s> | No longer true or relevant, like an old price.
<p><s>$50</s> Now $30!</p>
@ <small> | Side comments and fine print.
<p>Free trial <small>Terms apply</small></p>
@ <mark> | Highlighted text, like a yellow marker pen.
<p>Search results for <mark>cats</mark>.</p>
@ <sub> | Subscript: small and lower.
<p>Water is H<sub>2</sub>O</p>
@ <sup> | Superscript: small and higher.
<p>E = mc<sup>2</sup></p>
@ <span> | A plain inline wrapper with no meaning. Use it to style part of a line.
<p>My favourite colour is <span style="color: blue">blue</span>.</p>
@ <div> | A plain block wrapper with no meaning. Use it to group things for styling when no better tag fits.
<div style="background: gold; padding: 10px">
  <h2>Grouped</h2>
  <p>We share one box.</p>
</div>
? Which heading is the most important? | <h1> | <h6> | <head>
? Which tag means important, not just bold? | <strong> | <b> | <span>
! Shop label | Make an *h1* that says Sale. Under it, a paragraph with an old price in *<s>* and the new price in *<mark>*.
<!-- Write your code here -->

---
<h1>Sale</h1>
<p><s>$20</s> <mark>$10</mark></p>
---
An h1 that says Sale => text h1 sale
Old price in s => has p s
New price in mark => has p mark

# Text with meaning | Smaller tags that say exactly what a piece of text is.
@ <blockquote> | A long quote in its own block. *cite* can hold the source address.
<blockquote cite="https://example.com">
  <p>Practice a little every day.</p>
</blockquote>
@ <q> | A short quote inside a line. The browser adds the quote marks.
<p>He said <q>see you soon</q> and left.</p>
@ <cite> | The title of a work: a book, film, song or painting.
<p>I just finished <cite>The Hobbit</cite>.</p>
@ <abbr> | A short form. Put the full words in *title*.
<p>I am learning <abbr title="HyperText Markup Language">HTML</abbr>.</p>
@ <dfn> | The place where a term is being defined.
<p>A <dfn>browser</dfn> is a program that shows web pages.</p>
@ <code> | A piece of computer code, in a monospace font.
<p>Use <code>console.log()</code> to print.</p>
@ <pre> | Preformatted text. Keeps every space and new line you type.
<pre>
  /\_/\
 ( o.o )
  > ^ <
</pre>
@ <kbd> | Keys the user should press.
<p>Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy.</p>
@ <samp> | Output from a computer program.
<p>The screen says <samp>File not found</samp>.</p>
@ <var> | A variable in maths or code.
<p>Area = <var>w</var> × <var>h</var></p>
@ <time> | A date or time. *datetime* gives the machine-readable version.
<p>The party is on <time datetime="2027-01-01">New Year's Day</time>.</p>
@ <data> | Links text to a value for machines, using *value*.
<p><data value="10042">Blue T-shirt</data></p>
@ <address> | Contact details for the page or article.
<address>
  Written by Sam<br>
  <a href="mailto:sam@example.com">sam@example.com</a>
</address>
@ <del> | Text that was removed from the document.
<p>We open at <del>9 am</del>.</p>
@ <ins> | Text that was added to the document.
<p>We open at <del>9 am</del> <ins>10 am</ins>.</p>
@ <bdi> | Isolates text that may run right to left, so it does not scramble the text around it.
<p>User <bdi>إيان</bdi>: 3 posts</p>
@ <bdo> | Forces text direction with *dir*.
<p><bdo dir="rtl">This runs backwards</bdo></p>
@ <ruby>, <rt>, <rp> | Small reading help above characters. *rt* holds the reading, *rp* holds brackets for browsers without ruby support.
<p style="font-size: 32px">
  <ruby>漢<rp>(</rp><rt>kan</rt><rp>)</rp>字<rp>(</rp><rt>ji</rt><rp>)</rp></ruby>
</p>
@ <wbr> | A place where a long word may break if there is no room.
<p style="width: 120px; border: 1px solid">super<wbr>cali<wbr>fragilistic<wbr>expiali<wbr>docious</p>
? Which tag keeps your spaces and new lines? | <pre> | <code> | <p>
? Which tag adds quote marks for you? | <q> | <cite> | <blockquote>
! Shortcut card | Write a paragraph telling people to press Ctrl and S. Wrap each key in its own *<kbd>*. Then add a *<pre>* with two lines of text.
<p>Press Ctrl + S to save.</p>

---
<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save.</p>
<pre>line one
line two</pre>
---
Two kbd tags => count p kbd 2
A pre block => has pre

# Links | Links join pages together. They are the reason it is called a web.
@ <a href> | A link. *href* is the address it opens. (Inside this game, links do not leave the page.)
<a href="https://example.com">Visit example.com</a>
@ Relative links | A path without *https://* points at a file in your own site. *../* goes up one folder.
<p><a href="about.html">Same folder</a></p>
<p><a href="blog/post.html">Inside the blog folder</a></p>
<p><a href="../index.html">One folder up</a></p>
@ target="_blank" | Opens the link in a new tab.
<a href="https://example.com" target="_blank" rel="noopener">Open in a new tab</a>
@ Jump links | *href="#name"* jumps to the element with that *id*. Click it!
<a href="#bottom">Jump to the bottom</a>
<div style="height: 500px; background: linear-gradient(skyblue, white)"></div>
<h2 id="bottom">You made it!</h2>
@ mailto and tel | Open the email app or the phone dialer.
<p><a href="mailto:hi@example.com?subject=Hello">Email us</a></p>
<p><a href="tel:+15550100">Call us</a></p>
@ download | Saves the file instead of opening it.
<a href="cat.jpg" download="my-cat.jpg">Download the cat</a>
@ Image link | Anything can be a link, not only text.
<a href="https://example.com">
  <img src="cat.jpg" alt="Go to the cat page" width="140">
</a>
@ rel | Describes the relationship. *nofollow* tells search engines not to endorse the link; *noopener* and *noreferrer* protect privacy.
<a href="https://example.com" rel="nofollow noopener noreferrer">A careful link</a>
? What does href hold? | The address to open | The link colour | The link text
? How do you link to the element with id="top"? | href="#top" | href=".top" | href="top"
! Table of contents | Make a link that jumps to the *h2* below. Give the h2 the id *news*, then link to it.
<a>Go to news</a>
<h2>News</h2>
---
<a href="#news">Go to news</a>
<h2 id="news">News</h2>
---
The h2 has id news => has h2#news
The link points to it => has a[href="#news"]

# Lists | Three kinds of list: bullets, numbers, and term with description.
@ <ul> | Unordered list: bullets, when order does not matter.
<ul>
  <li>Milk</li>
  <li>Eggs</li>
  <li>Bread</li>
</ul>
@ <ol> | Ordered list: numbers, when order matters.
<ol>
  <li>Boil water</li>
  <li>Add tea</li>
  <li>Wait 3 minutes</li>
</ol>
@ <li> | One item. It must be inside *ul*, *ol* or *menu*. In an ol, *value* sets its number.
<ol>
  <li>One</li>
  <li value="10">Ten</li>
  <li>Eleven</li>
</ol>
@ ol attributes | *type* changes the style (1, A, a, I, i), *start* sets the first number, *reversed* counts down.
<ol type="A"><li>Letter</li><li>Letter</li></ol>
<ol type="I" start="5"><li>Roman</li><li>Roman</li></ol>
<ol reversed><li>Three</li><li>Two</li><li>One</li></ol>
@ Nested lists | Put a whole list inside an *<li>*.
<ul>
  <li>Fruit
    <ul>
      <li>Apple</li>
      <li>Mango</li>
    </ul>
  </li>
  <li>Vegetables</li>
</ul>
@ <dl>, <dt>, <dd> | Description list. *dt* is the term, *dd* is its description.
<dl>
  <dt>HTML</dt>
  <dd>The structure</dd>
  <dt>CSS</dt>
  <dd>The style</dd>
</dl>
@ <menu> | A list of commands, such as toolbar buttons. Works like *ul*.
<menu>
  <li><button>Copy</button></li>
  <li><button>Paste</button></li>
</menu>
? Which list is numbered? | <ol> | <ul> | <dl>
? What goes directly inside a <ul>? | <li> | <p> | <dt>
! Top three | Make a numbered list with three items. The second item must contain a bullet list with at least one item.

---
<ol>
  <li>Games</li>
  <li>Food<ul><li>Pizza</li></ul></li>
  <li>Music</li>
</ol>
---
A numbered list => has ol
Three items in it => count ol>li 3
A bullet list in item two => has ol>li:nth-child(2) ul>li

# Images and media | Pictures, sound and video. This game has practice files: *cat.jpg*, *beach.jpg*, *logo.png*, *song.mp3* and *movie.mp4*.
@ <img> | Shows a picture. *src* is the file and *alt* describes it for people who cannot see it. Always write alt.
<img src="cat.jpg" alt="An orange cat">
@ Broken image | If the file is missing, the alt text shows instead. That is one reason alt matters.
<img src="missing.jpg" alt="A dog playing in snow">
@ width and height | Size in pixels. Setting both saves the space before the picture loads, so the page does not jump.
<img src="beach.jpg" alt="Beach" width="200" height="130">
@ loading="lazy" | Waits to load the picture until the reader scrolls near it. Use it for images far down the page.
<img src="beach.jpg" alt="Beach" loading="lazy" width="240">
@ srcset and sizes | Offers several file sizes and lets the browser choose the best one for the screen.
<img src="beach.jpg"
     srcset="beach.jpg 480w, beach.jpg 960w"
     sizes="(max-width: 600px) 100vw, 300px"
     alt="Beach">
@ <figure>, <figcaption> | A picture, chart or code sample with its caption.
<figure>
  <img src="beach.jpg" alt="Sunny beach" width="240">
  <figcaption>Our summer trip</figcaption>
</figure>
@ <picture>, <source> | Different pictures for different screens. The first *source* that matches wins; *img* is the fallback. Make the preview narrow to see the cat.
<picture>
  <source media="(max-width: 400px)" srcset="cat.jpg">
  <img src="beach.jpg" alt="Cat on small screens, beach on big ones" width="260">
</picture>
@ <audio> | Plays sound. *controls* shows the buttons. Others: autoplay, loop, muted, preload.
<audio controls src="song.mp3"></audio>
@ <video> | Plays video. *poster* is the picture shown before it plays. Autoplay only works together with *muted*.
<video controls width="280" poster="beach.jpg" loop muted>
  <source src="movie.mp4" type="video/mp4">
  Your browser cannot play video.
</video>
@ <track> | Captions for a video, from a *.vtt* file. *kind* can be subtitles, captions, descriptions or chapters.
<video controls width="280">
  <source src="movie.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English" default>
</video>
@ <map>, <area> | Clickable zones on a picture. *coords* are in pixels, and *shape* is rect, circle or poly. Click the sun or the sea.
<img src="beach.jpg" alt="Beach" width="300" height="200" usemap="#zones">
<map name="zones">
  <area shape="circle" coords="225,50,35" href="#sun" alt="Sun">
  <area shape="rect" coords="0,100,300,150" href="#sea" alt="Sea">
</map>
<p id="sun">You can click the sun</p>
<p id="sea">and the sea</p>
? Why write alt text? | It describes the image for people who cannot see it | It makes the image load faster | It is the file name
? Which attribute shows play buttons on audio? | controls | buttons | play
! Photo card | Show *cat.jpg* with alt text inside a *<figure>*, and give it a caption.

---
<figure>
  <img src="cat.jpg" alt="A cat" width="200">
  <figcaption>My cat</figcaption>
</figure>
---
Image inside a figure => has figure img[src]
It has alt text => has img[alt]:not([alt=""])
A caption => has figure figcaption

# Tables | Rows and columns for data. Do not use tables for page layout.
@ <table> | The wrapper for the whole table.
<table border="1">
  <tr><td>One</td><td>Two</td></tr>
  <tr><td>Three</td><td>Four</td></tr>
</table>
@ <tr> | Table row. Cells go inside it.
<table border="1">
  <tr><td>Row 1</td></tr>
  <tr><td>Row 2</td></tr>
  <tr><td>Row 3</td></tr>
</table>
@ <td> | Table data: a normal cell.
<table border="1">
  <tr><td>Apple</td><td>$1</td></tr>
</table>
@ <th> | Table heading: a bold title cell. *scope* says if it names a column (col) or a row (row).
<table border="1">
  <tr><th scope="col">Name</th><th scope="col">Age</th></tr>
  <tr><th scope="row">Mia</th><td>12</td></tr>
</table>
@ <thead>, <tbody>, <tfoot> | Group rows into head, body and foot. Helps with styling, printing and accessibility.
<table border="1">
  <thead><tr><th>Item</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Pen</td><td>$2</td></tr>
    <tr><td>Book</td><td>$8</td></tr>
  </tbody>
  <tfoot><tr><th>Total</th><td>$10</td></tr></tfoot>
</table>
@ <caption> | The title of the table. It must be the first thing inside *table*.
<table border="1">
  <caption>Class scores</caption>
  <tr><td>Leo</td><td>95</td></tr>
</table>
@ <colgroup>, <col> | Style whole columns at once.
<table border="1">
  <colgroup>
    <col style="background: lightyellow">
    <col span="2" style="background: lightblue">
  </colgroup>
  <tr><td>A</td><td>B</td><td>C</td></tr>
  <tr><td>D</td><td>E</td><td>F</td></tr>
</table>
@ colspan | One cell stretches over several columns.
<table border="1">
  <tr><th colspan="2">Full name</th></tr>
  <tr><td>Ada</td><td>Lovelace</td></tr>
</table>
@ rowspan | One cell stretches over several rows.
<table border="1">
  <tr><th rowspan="2">Monday</th><td>Maths</td></tr>
  <tr><td>Art</td></tr>
</table>
? What does <tr> make? | A row | A column | A cell
? How do you make a cell two columns wide? | colspan="2" | rowspan="2" | width="2"
! Score board | Build a table with a heading row (*Player*, *Score*) and two rows of data.
<table border="1">

</table>
---
<table border="1">
  <tr><th>Player</th><th>Score</th></tr>
  <tr><td>Ana</td><td>10</td></tr>
  <tr><td>Ben</td><td>8</td></tr>
</table>
---
Two heading cells => count th 2
Three rows => count tr 3
Four data cells => count td 4

# Forms | Forms collect information from people. Submit one here and the game shows you what would be sent.
@ <form> | Wraps the fields. *action* is where data goes and *method* is get or post. Press the button to see the data.
<form action="/signup" method="post">
  <input name="nickname" value="Sky">
  <button>Send</button>
</form>
@ <label> | The name of a field. *for* must match the input's *id*. Click the label: the box is focused.
<label for="city">City</label>
<input id="city" name="city">
@ <input> | One field. The *type* attribute changes what kind. The next lesson shows every type.
<input type="text" name="user" placeholder="Your name">
@ <button> | A button. *type* is submit (the default in a form), reset or button.
<form>
  <input name="word" value="Change me">
  <button type="submit">Submit</button>
  <button type="reset">Reset</button>
  <button type="button" onclick="this.textContent = 'Clicked!'">Plain</button>
</form>
@ <textarea> | Text with many lines. The starting text goes between the tags.
<textarea name="bio" rows="4" cols="30">Tell us about you</textarea>
@ <select>, <option> | A drop-down list. *selected* picks the first choice shown.
<select name="size">
  <option value="s">Small</option>
  <option value="m" selected>Medium</option>
  <option value="l">Large</option>
</select>
@ <optgroup> | Groups options under a title.
<select>
  <optgroup label="Fruit">
    <option>Apple</option>
    <option>Mango</option>
  </optgroup>
  <optgroup label="Snacks">
    <option>Chips</option>
  </optgroup>
</select>
@ <selectedcontent> | Newer: with *appearance: base-select* in CSS, a select can be fully styled. This tag copies the chosen option into the button. Browsers without it show a normal select.
<style>
  select, ::picker(select) { appearance: base-select; }
  select { padding: 10px; border-radius: 10px; background: gold; }
</style>
<select>
  <button><selectedcontent></selectedcontent></button>
  <option>🍎 Apple</option>
  <option>🍌 Banana</option>
</select>
@ <datalist> | Suggestions for a text field. Join them with *list* and *id*. Type a letter.
<input list="pets" placeholder="Pick a pet">
<datalist id="pets">
  <option value="Cat">
  <option value="Dog">
  <option value="Rabbit">
</datalist>
@ <fieldset>, <legend> | A box around related fields, with a title.
<fieldset>
  <legend>Pizza size</legend>
  <label><input type="radio" name="p"> Small</label>
  <label><input type="radio" name="p"> Large</label>
</fieldset>
@ <output> | Shows the result of a calculation.
<form oninput="sum.value = Number(a.value) + Number(b.value)">
  <input type="number" name="a" value="2"> +
  <input type="number" name="b" value="3"> =
  <output name="sum">5</output>
</form>
@ <progress> | A bar for a task being done. Leave out *value* for an endless one.
<progress value="70" max="100"></progress><br>
<progress></progress>
@ <meter> | A bar for a measurement, such as battery or disk space. low, high and optimum change its colour.
<meter min="0" max="100" low="30" high="70" optimum="100" value="90"></meter><br>
<meter min="0" max="100" low="30" high="70" optimum="100" value="50"></meter><br>
<meter min="0" max="100" low="30" high="70" optimum="100" value="15"></meter>
? What must a label's for attribute match? | The input's id | The input's name | The input's type
? Which tag gives a multi-line text box? | <textarea> | <input> | <text>
! Contact form | Build a form with a label joined to an input, a textarea, and a button.
<form>

</form>
---
<form>
  <label for="n">Name</label>
  <input id="n" name="n">
  <textarea name="msg"></textarea>
  <button>Send</button>
</form>
---
A label with for => has form label[for]
An input with an id => has form input[id]
A textarea => has form textarea
A button => has form button

# Every input type | One tag, 22 types. The right type gives people the right keyboard and checks for free.
@ type="text" | One line of plain text. The default.
<input type="text" value="Any text">
@ type="password" | Hides the letters.
<input type="password" value="secret">
@ type="email" | Checks that it looks like an email address. Phones show the @ key.
<form><input type="email" name="mail" value="not an email"> <button>Check</button></form>
@ type="number" | Numbers only, with little arrows.
<input type="number" min="0" max="10" step="2" value="4">
@ type="tel" | A phone number. Phones show a number pad.
<input type="tel" placeholder="555 0100">
@ type="url" | A web address, checked on submit.
<form><input type="url" name="site" value="https://example.com"> <button>Check</button></form>
@ type="search" | A search box, with a clear button in some browsers.
<input type="search" value="Clear me">
@ type="checkbox" | On or off. You can pick many.
<label><input type="checkbox" name="a" checked> Cheese</label>
<label><input type="checkbox" name="b"> Olives</label>
@ type="radio" | Pick only one. Radios with the same *name* form a group.
<label><input type="radio" name="size" value="s"> Small</label>
<label><input type="radio" name="size" value="l" checked> Large</label>
@ type="range" | A slider.
<input type="range" min="0" max="100" value="40" oninput="n.textContent = this.value"> <b id="n">40</b>
@ type="color" | A colour picker.
<input type="color" value="#ff7a3d">
@ type="date" | A calendar.
<input type="date" value="2027-01-01">
@ type="time" | A time of day.
<input type="time" value="09:30">
@ type="datetime-local" | Date and time together.
<input type="datetime-local" value="2027-01-01T09:30">
@ type="month" | A month and year. Some browsers show plain text instead.
<input type="month" value="2027-01">
@ type="week" | A week of the year. Some browsers show plain text instead.
<input type="week" value="2027-W05">
@ type="file" | Choose a file. *accept* limits the kind and *multiple* allows many.
<input type="file" accept="image/*" multiple>
@ type="hidden" | Not shown, but sent with the form. Press Send to see it.
<form>
  <input type="hidden" name="product" value="42">
  <button>Send</button>
</form>
@ type="submit" | A button that sends the form. *<button>* is more flexible.
<form><input name="q" value="hi"> <input type="submit" value="Send it"></form>
@ type="reset" | Puts all fields back to their starting values.
<form><input value="Change me"> <input type="reset" value="Start again"></form>
@ type="button" | A button that does nothing until JavaScript is added.
<input type="button" value="Press" onclick="this.value = 'Pressed!'">
@ type="image" | A picture that submits the form.
<form><input name="q" value="hi"> <input type="image" src="logo.png" alt="Send" width="50"></form>
? How do radios become one group? | They share the same name | They share the same id | They sit in a <div>
? Which type makes a slider? | range | slider | number
! Pizza order | Make an email field, two radios in one group called *size*, and one checkbox.
<form>

</form>
---
<form>
  <input type="email" name="mail">
  <input type="radio" name="size" value="s">
  <input type="radio" name="size" value="l">
  <input type="checkbox" name="cheese">
</form>
---
An email field => has input[type=email]
Two radios named size => count input[type=radio][name=size] 2
A checkbox => has input[type=checkbox]

# Input rules | Attributes that check, limit and help, with no JavaScript needed.
@ name and value | *name* is the key sent to the server and *value* is the content. A field without a name is not sent.
<form><input name="fruit" value="mango"> <input value="no name, not sent"> <button>Send</button></form>
@ placeholder | A light hint that vanishes when you type. It does not replace a label.
<input placeholder="e.g. Alex">
@ required | The form will not send until it is filled. Press the button.
<form><input name="n" required> <button>Send</button></form>
@ minlength and maxlength | The fewest and most letters allowed.
<form><input name="code" minlength="3" maxlength="6" placeholder="3 to 6 letters" required> <button>Send</button></form>
@ min, max, step | Limits for numbers, dates and ranges.
<input type="number" min="10" max="50" step="5" value="10">
@ pattern | A rule the text must match, written as a regular expression. *title* explains it.
<form><input name="zip" pattern="[0-9]{5}" title="Five digits" placeholder="12345" required> <button>Send</button></form>
@ readonly | You can read, select and send it, but not change it.
<input value="You cannot edit me" readonly>
@ disabled | Switched off and not sent.
<input value="Off" disabled> <button disabled>Off</button>
@ checked and selected | The starting choice for checkboxes, radios and options.
<input type="checkbox" checked>
<select><option>A</option><option selected>B</option></select>
@ autocomplete | Tells the browser what to fill in: name, email, street-address, new-password, one-time-code, or off.
<input name="email" autocomplete="email" placeholder="Email">
@ autofocus | The cursor starts in this field. Use it once per page at most.
<input autofocus placeholder="Ready to type">
@ multiple | Lets people pick several files, emails or options. Hold Ctrl or Cmd.
<select multiple><option>Red</option><option>Green</option><option>Blue</option></select>
@ inputmode | Picks the phone keyboard: numeric, decimal, tel, email, url or search.
<input inputmode="numeric" placeholder="Number pad on phones">
@ size | How many letters wide the box is.
<input size="4" value="4"> <input size="30" value="30">
@ form | Connects a field to a form it is not inside of, using the form's id.
<form id="f1"><button>Send</button></form>
<input form="f1" name="outside" value="I still get sent">
@ novalidate | Switches off the browser's checks for the whole form.
<form novalidate><input type="email" name="m" value="wrong" required> <button>Send anyway</button></form>
? A field is not being sent. What is probably missing? | name | placeholder | id
? Which stops an empty field from being sent? | required | disabled | readonly
! Strict sign-up | Make a form with a required text field of at least 3 letters, and a number field that only allows 1 to 10.
<form>
  <input type="text">
  <input type="number">
  <button>Join</button>
</form>
---
<form>
  <input type="text" required minlength="3">
  <input type="number" min="1" max="10">
  <button>Join</button>
</form>
---
Text field is required => has input[type=text][required]
At least 3 letters => has input[type=text][minlength="3"]
Number from 1 to 10 => has input[type=number][min="1"][max="10"]

# Page layout tags | Semantic tags name the parts of a page. They look like divs, but search engines and screen readers understand them.
@ <header> | The top of a page or article: logo, title, menu.
<header style="background: gold; padding: 12px">
  <h1>My site</h1>
</header>
@ <nav> | The main links.
<nav>
  <a href="#home">Home</a> | <a href="#shop">Shop</a> | <a href="#help">Help</a>
</nav>
@ <main> | The main content. Only one visible per page.
<header>Logo</header>
<main style="background: lightblue; padding: 20px">The important part</main>
<footer>Contact</footer>
@ <section> | A part of the page about one theme, usually with a heading.
<section>
  <h2>Our team</h2>
  <p>Five people and a dog.</p>
</section>
@ <article> | Something that makes sense alone: a post, news story, comment or product.
<article>
  <h2>Cat saves town</h2>
  <p>It was an ordinary Tuesday.</p>
</article>
@ <aside> | Extra content beside the main content: tips, ads, related links.
<p>The main story.</p>
<aside style="border: 2px dashed; padding: 10px">Did you know? Cats sleep 13 hours a day or more.</aside>
@ <footer> | The bottom of a page or article: copyright, contacts.
<footer style="background: #ddd; padding: 12px">© 2026 My site</footer>
@ <hgroup> | A heading together with its subtitle.
<hgroup>
  <h1>Frozen lake</h1>
  <p>A winter guide</p>
</hgroup>
@ <search> | A wrapper around search or filter controls.
<search>
  <form><input type="search" name="q" placeholder="Search"> <button>Go</button></form>
</search>
@ A full page | All of them together. This skeleton fits most websites.
<style>
  body { margin: 0; font-family: sans-serif; }
  body > * { padding: 12px; }
  header { background: #ffb38a; } nav { background: #ffe08a; }
  main { background: #d8f0ff; } footer { background: #ddd; }
</style>
<header><h1>Pet blog</h1></header>
<nav><a href="#a">Home</a> <a href="#b">About</a></nav>
<main>
  <article>
    <h2>Meet Milo</h2>
    <p>He likes boxes.</p>
  </article>
</main>
<footer>© 2026</footer>
? How many visible <main> tags may a page have? | One | Two | As many as you like
? Which tag fits a blog post? | <article> | <aside> | <nav>
! Page skeleton | Build a page with *header*, *nav* holding two links, *main* holding an *article*, and *footer*.

---
<header><h1>Hi</h1></header>
<nav><a href="#a">A</a> <a href="#b">B</a></nav>
<main><article><h2>Post</h2></article></main>
<footer>Bye</footer>
---
A header => has header
A nav with two links => count nav a 2
An article in main => has main article
A footer => has footer

# Interactive tags | Things that open, close and pop up, plus the tags that carry JavaScript.
@ <details>, <summary> | Click to open and close. No JavaScript. Add *open* to start opened. The same *name* on several lets only one be open.
<details>
  <summary>What is the answer?</summary>
  <p>42!</p>
</details>
@ <dialog> | A pop-up window. *showModal()* opens it. A form with method="dialog" closes it.
<button onclick="box.showModal()">Open</button>
<dialog id="box">
  <p>Hello from the dialog!</p>
  <form method="dialog"><button>Close</button></form>
</dialog>
@ popover | Any element can pop up. *popovertarget* on a button opens it, with no JavaScript. Click outside to close.
<button popovertarget="tip">Show tip</button>
<div id="tip" popover>I am a popover!</div>
@ commandfor and command | Newer: a button that controls a dialog or popover without JavaScript.
<button commandfor="d" command="show-modal">Open dialog</button>
<dialog id="d">
  <p>No JavaScript!</p>
  <button commandfor="d" command="close">Close</button>
</dialog>
@ <script> | Holds or loads JavaScript. Use *src* for a file, *defer* to run after the page is ready, *type="module"* for modules.
<p id="msg">Before</p>
<script>
  document.getElementById("msg").textContent = "JavaScript changed me!";
</script>
@ <noscript> | Shown only when JavaScript is switched off. You will not see it here.
<p>JavaScript is on.</p>
<noscript>Please turn on JavaScript.</noscript>
@ <template> | HTML that is stored but not shown until JavaScript copies it.
<button onclick="document.body.append(card.content.cloneNode(true))">Add a card</button>
<template id="card">
  <p style="background: gold; padding: 8px">A new card!</p>
</template>
@ <slot> | A gap inside a web component that your content fills.
<fancy-box>I fill the slot</fancy-box>
<script>
  if (!customElements.get("fancy-box"))
    customElements.define("fancy-box", class extends HTMLElement {
      connectedCallback() {
        this.attachShadow({ mode: "open" }).innerHTML =
          "<div style='border: 3px solid tomato; padding: 12px'><slot></slot></div>";
      }
    });
</script>
@ <canvas> | A blank area you draw on with JavaScript.
<canvas id="c" width="260" height="140" style="border: 1px solid"></canvas>
<script>
  const ctx = document.getElementById("c").getContext("2d");
  ctx.fillStyle = "tomato";
  ctx.fillRect(20, 20, 90, 90);
  ctx.beginPath();
  ctx.arc(190, 65, 45, 0, 7);
  ctx.fillStyle = "gold";
  ctx.fill();
</script>
? Which tag must come first inside <details>? | <summary> | <title> | <legend>
? How do you open a popover without JavaScript? | popovertarget | href | onclick
! FAQ | Make two *details* boxes. Each needs a *summary* and a paragraph. The first one should start open.

---
<details open><summary>Q1</summary><p>A1</p></details>
<details><summary>Q2</summary><p>A2</p></details>
---
Two details with summaries => count details>summary 2
A paragraph in each => count details>p 2
The first starts open => has details[open]

# Embeds, SVG and maths | Put other things inside your page: another page, drawings, formulas.
@ <iframe> | A page inside your page, used for maps and videos. *title* describes it, and *sandbox* limits what it can do.
<iframe title="Tiny page" width="260" height="100"
  srcdoc="<h3>I am another page</h3>"></iframe>
@ <embed> | Embeds an outside file such as a PDF. No fallback content. Here it is given a picture.
<embed type="image/svg+xml" src="logo.png" width="100" height="100">
@ <object> | Embeds a file and shows the inside content if it cannot load. Some places, such as this game online, block it, and then you see the fallback.
<object data="logo.png" type="image/svg+xml" width="100" height="100">
  <p>Fallback: the file could not load.</p>
</object>
@ <svg> | Drawings made of shapes. Sharp at any size.
<svg width="240" height="110">
  <rect x="5" y="10" width="80" height="80" rx="10" fill="tomato" />
  <circle cx="140" cy="50" r="40" fill="gold" stroke="black" stroke-width="3" />
  <line x1="200" y1="10" x2="230" y2="90" stroke="blue" stroke-width="5" />
</svg>
@ SVG path and text | *path* draws any shape. M is move, L is line, C and Q are curves, Z closes.
<svg viewBox="0 0 200 100" width="260">
  <path d="M10 80 Q 60 10 110 80 T 190 60" fill="none" stroke="teal" stroke-width="5" />
  <polygon points="20,40 40,5 60,40" fill="orange" />
  <ellipse cx="150" cy="25" rx="30" ry="14" fill="pink" />
  <text x="125" y="30" font-size="14">Hello SVG</text>
</svg>
@ <math> | MathML: real formulas. *mfrac* is a fraction, *msup* a power, *msqrt* a root.
<math display="block" style="font-size: 28px">
  <mi>x</mi><mo>=</mo>
  <mfrac>
    <mrow><mi>a</mi><mo>+</mo><msqrt><mi>b</mi></msqrt></mrow>
    <msup><mi>c</mi><mn>2</mn></msup>
  </mfrac>
</math>
? What does an <iframe> show? | Another page | A picture frame | A border
? Why use SVG for a logo? | It stays sharp at any size | It is always animated | It needs no code
! Traffic light | Draw an SVG with three circles filled red, yellow and green.
<svg width="100" height="240">
  <rect width="100" height="240" rx="16" fill="#333" />
</svg>
---
<svg width="100" height="240">
  <rect width="100" height="240" rx="16" fill="#333" />
  <circle cx="50" cy="45" r="28" fill="red" />
  <circle cx="50" cy="120" r="28" fill="yellow" />
  <circle cx="50" cy="195" r="28" fill="green" />
</svg>
---
Three circles => count svg circle 3
One red => has circle[fill="red"]
One yellow => has circle[fill="yellow"]
One green => has circle[fill="green"]

# Inside the head | Settings for browsers, search engines and sharing. You cannot see most of them on the page.
@ <title> | The name on the browser tab and in search results. Every page needs one.
<head>
  <title>Pancake recipe</title>
</head>
<body><p>Look at the tab above this preview.</p></body>
@ <meta charset> | Makes letters, accents and emoji show correctly. Always use UTF-8, near the top of the head.
<head>
  <meta charset="UTF-8">
</head>
<body><p>é ñ 日本 🎉</p></body>
@ <meta name="viewport"> | Makes the page fit phones. Without it, phones show a tiny desktop page.
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body><p>Phone friendly.</p></body>
@ <meta> for search and sharing | *description* appears in search results. *og:* tags make the card when someone shares your link.
<head>
  <meta name="description" content="Easy pancakes in 10 minutes">
  <meta name="theme-color" content="#ff7a3d">
  <meta property="og:title" content="Pancakes">
  <meta property="og:image" content="beach.jpg">
</head>
<body><p>These work behind the scenes.</p></body>
@ <link> | Connects other files. Most often a stylesheet or the tab icon.
<head>
  <link rel="stylesheet" href="style.css">
  <link rel="icon" href="logo.png">
</head>
<body><p>In a real site, style.css would style this.</p></body>
@ <style> | CSS written inside the page.
<head>
  <style>
    h1 { color: tomato; }
  </style>
</head>
<body><h1>Styled!</h1></body>
@ <base> | Sets the starting address for all relative links. One per page.
<head>
  <base href="https://example.com/">
</head>
<body><a href="about">This goes to example.com/about</a></body>
@ The perfect head | Copy this into every new page.
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My page</title>
  <meta name="description" content="What this page is about">
  <link rel="icon" href="logo.png">
  <link rel="stylesheet" href="style.css">
  <script src="app.js" defer></script>
</head>
<body>
  <h1>Ready to build</h1>
</body>
</html>
? What does the viewport meta tag do? | Makes the page fit phones | Sets the page colour | Loads a font
? How do you connect a CSS file? | <link rel="stylesheet" href="style.css"> | <style src="style.css"> | <css href="style.css">
! Start a real page | Write a head with a title, the UTF-8 charset and the viewport tag. Put an *h1* in the body.
<head>

</head>
<body>

</body>
---
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mine</title>
</head>
<body>
  <h1>Hi</h1>
</body>
---
A title => code <title>.+</title>
UTF-8 charset => code charset=["']?utf-8
The viewport tag => code name=["']viewport["']
An h1 in the body => has body h1

# Global attributes | These work on almost every tag.
@ id | A unique name for one element. Use it once per page.
<h2 id="about">About</h2>
<a href="#about">Jump to About</a>
@ class | A name shared by many elements. CSS uses it most.
<style>.big { font-size: 28px; color: tomato; }</style>
<p class="big">Big</p>
<p>Normal</p>
<p class="big">Big too</p>
@ style | CSS for this one element.
<p style="color: white; background: teal; padding: 10px">Styled here</p>
@ title | A tooltip. Phones and many screen readers miss it, so do not hide important text here.
<p title="Hi there!">Hold the mouse here</p>
@ hidden | The element is not shown.
<p>You see me.</p>
<p hidden>You do not see me.</p>
@ lang and dir | The language, and the direction: ltr, rtl or auto.
<p lang="es">¡Hola!</p>
<p lang="ar" dir="rtl">مرحبا</p>
@ contenteditable | People can edit the text on the page. Click and type.
<p contenteditable="true">Click and change me!</p>
@ tabindex | *0* lets the Tab key reach it. *-1* takes it out of Tab order. Avoid bigger numbers.
<div tabindex="0">Press Tab to reach me</div>
@ data-* | Your own hidden data, read by CSS or JavaScript.
<button data-price="25" onclick="this.textContent = 'Costs $' + this.dataset.price">Price?</button>
@ draggable | Lets the element be dragged.
<p draggable="true" style="background: gold; padding: 12px">Drag me</p>
@ spellcheck | Turns red spelling lines on or off.
<textarea spellcheck="false">No red lines heer</textarea>
@ translate | *no* tells translation tools to leave this text alone.
<p>Welcome to <span translate="no">Tag Quest</span></p>
@ accesskey | A keyboard shortcut. It can clash with other shortcuts, so use it with care.
<button accesskey="s" onclick="this.textContent = 'Saved'">Save (Alt+S or Ctrl+Option+S)</button>
@ inert | The whole part cannot be clicked, focused or read by a screen reader.
<div inert style="opacity: .5"><button>Cannot click</button> <a href="#x">Cannot open</a></div>
@ enterkeyhint | The word on the phone's Enter key: search, send, next, done, go.
<input enterkeyhint="search" placeholder="Phone key says Search">
@ role and aria-* | Extra help for screen readers when plain HTML is not enough. *aria-label* names things, *aria-hidden* hides them, *aria-expanded* says open or closed.
<button aria-label="Close">✕</button>
<div role="alert">Saved!</div>
@+ aria-live and aria-describedby | *aria-live="polite"* makes a screen reader say text that changes later, such as "Saved". *aria-describedby* joins a field to a longer explanation, by its id.
<label for="pw">Password</label>
<input id="pw" type="password" aria-describedby="help">
<p id="help">At least 8 letters.</p>
<button onclick="msg.textContent = 'Saved'">Save</button>
<p id="msg" aria-live="polite"></p>
? Which can be used many times on one page? | class | id | <main>
? What is data-price? | Your own custom data | A built-in price tag | A CSS property
! Name tags | Give the heading the id *top*, give both paragraphs the class *note*, and add a hidden paragraph.
<h1>Title</h1>
<p>One</p>
<p>Two</p>
---
<h1 id="top">Title</h1>
<p class="note">One</p>
<p class="note">Two</p>
<p hidden>Shh</p>
---
Heading has id top => has h1#top
Two notes => count p.note 2
A hidden paragraph => has p[hidden]

# HTML theory | The ideas behind HTML, and the pairs that people mix up. Good to read before an exam. | html-theory | extra
@ What HTML is | *HyperText Markup Language*. HyperText is text with links. Markup means marking what each piece is. It is *not a programming language*: it cannot calculate or decide.
| Language | Job | Like a house
| HTML | What is on the page | The walls
| CSS | How it looks | The paint
| JavaScript | What it does | The electricity
<h1>HTML: a heading</h1>
<p style="color: teal">CSS: a colour</p>
<button onclick="this.textContent = 'It works'">JavaScript: click</button>
@ How a page reaches you | You type an address. The browser asks a *server* for the page, using *HTTP* or the safe *HTTPS*. The server sends HTML. The browser reads it from top to bottom, asks for the CSS, pictures and scripts, and draws the page. If you name no file, the server normally sends *index.html*.
<a href="https://example.com/index.html">Ask a server for a page</a>
@ Parts of an address | *https://shop.com:443/shoes/red.html?size=40#price*
| Part | Name | Job
| https | Protocol | How to talk
| shop.com | Domain | Which server
| :443 | Port | Which door. Mostly left out
| /shoes/red.html | Path | Which file
| ?size=40 | Query | Extra answers
| #price | Fragment | Jump to this id
<a href="https://example.com/shoes/red.html?size=40#price">A long address</a>
@ Absolute and relative addresses | *Absolute* has the full address and works from anywhere: use it for other sites. *Relative* starts from the file you are in: use it for your own site.
| Address | Means
| *about.html* | Same folder
| *img/cat.jpg* | Inside the folder img
| *../index.html* | One folder up
| */index.html* | From the top of the site
| *https://example.com* | Another site
<a href="about.html">Relative</a>
<a href="https://example.com">Absolute</a>
@ Versions of HTML | Tim Berners-Lee made HTML in 1991. Today there are no more version numbers: it is a *Living Standard*, kept by a group called WHATWG.
| Version | Year
| HTML 2.0 | 1995
| HTML 3.2 | 1997
| HTML 4.01 | 1999
| XHTML 1.0 | 2000
| HTML5 | 2014
| Living Standard | today
<!DOCTYPE html>
<p>This first line means: modern HTML</p>
@ What HTML5 brought | Before it, sites needed plugins such as Flash.
| Kind | New
| Meaning | header, nav, main, section, article, aside, footer, figure, time, mark
| Media | audio, video, canvas, and SVG inside the page
| Forms | email, date, range, color, number, placeholder, required, pattern
| For JavaScript | localStorage, geolocation, drag and drop, web workers
| Easier | *<!DOCTYPE html>* and *<meta charset="utf-8">*
<article><h2>New tag</h2><input type="date"> <input type="range"></article>
@ Why the DOCTYPE matters | It is not a tag. It tells the browser to use *standards mode*. Without it the browser uses *quirks mode* and copies mistakes of old browsers, so sizes can be wrong.
<!DOCTYPE html>
<html lang="en">
<head><title>Shop</title></head>
<body><p>Standards mode</p></body>
</html>
@ Tag, element, attribute | In *<a href="x.html">Shop</a>*: *<a>* is the opening *tag*. The whole thing with its content is the *element*. *href* is an *attribute* and *x.html* is its *value*. A *void* or *empty* element, such as *<br>*, has no content and no closing tag.
<a href="x.html">Shop</a>
@ Block and inline elements | A *block* starts on a new line and takes the full width. An *inline* element stays in the line and is as wide as its content.
| Block | Inline
| div, p, h1 to h6 | span, a, b, strong, i, em
| ul, ol, li, table, form | img, input, button, label
| header, main, section, footer | code, mark, small, sub, sup
<div style="background: gold">div: full width</div>
<span style="background: skyblue">span</span> <span style="background: skyblue">span</span>
@ What may go inside what | Inline elements should not hold blocks. A *<p>* cannot hold a *<div>*: the browser closes the p early, as you see here. Close tags in the opposite order you opened them. Only *<li>* goes directly into a list.
<style>p { border: 2px solid tomato; padding: 8px; }</style>
<p>The p starts <div>the div pushed it closed</div> and this is outside</p>
@ Tags with and without meaning | A *semantic* tag says what its content is: header, nav, article, table, form. *div* and *span* say nothing. Meaning helps screen readers, search engines and other people who read your code.
| Instead of | Write
| *<div class="top">* | *<header>*
| *<div class="menu">* | *<nav>*
| *<div class="post">* | *<article>*
| *<div onclick>* | *<button>*
<header><nav><a href="#x">Home</a></nav></header>
<main><article><h2>News</h2></article></main>
@ Tags that look the same | The look can be equal while the meaning is not.
| Pair | Difference
| b and strong | b only looks bold. strong is important
| i and em | i is another voice. em is stressed when you read it
| s and del | s is no longer true. del was removed from the text
| section and article | article makes sense alone. section is a part of something
| div and span | div is a block. span is inline
| link and a | link loads a file in the head. a is what people click
<p><b>b</b> <strong>strong</strong> <i>i</i> <em>em</em> <s>s</s> <del>del</del></p>
@ id, class and name | Three names with three jobs.
| Attribute | How often | Used by
| id | Once per page | Jump links, labels, JavaScript, CSS with *#*
| class | Many times | CSS with a dot, JavaScript
| name | On form fields | The server, as the key of the answer
<label for="mail">Email</label>
<input id="mail" class="field" name="email">
@ GET or POST? | The two ways to send a form.
| Question | GET | POST
| Where the data goes | In the address, everybody can see it | In the body of the request
| Good for | Searching, filters | Passwords, long text, files
| Can be saved as a bookmark | Yes | No
| Length | Limited | Much larger
| Changes something on the server | No | Yes
<form method="get" action="/search">
  <input name="q" value="shoes"> <button>Send</button>
</form>
@ readonly or disabled? | Both stop people from typing. *readonly* can be selected, reached with Tab and *is sent*. *disabled* cannot be used at all and is *not sent*. Press Send and look.
<form>
  <input name="a" value="readonly" readonly>
  <input name="b" value="disabled" disabled>
  <button>Send</button>
</form>
@ The DOM | *Document Object Model*. The browser turns your HTML into a tree: html is the root, head and body are its *children*, and elements side by side are *siblings*. CSS selectors and JavaScript work on this tree.
<ul>
  <li>First child</li>
  <li>Its sibling</li>
</ul>
@ Picture formats | Choose by what is in the picture.
| Format | Good for | See-through | Moves
| JPG | Photos | No | No
| PNG | Screenshots, sharp edges | Yes | No
| GIF | Very simple moving pictures | Yes or no only | Yes
| SVG | Logos and icons, sharp at any size | Yes | Yes
| WebP, AVIF | Nearly everything, small files | Yes | Yes
<img src="cat.jpg" alt="An orange cat" width="150">
@ Sound and video formats | Give more than one *<source>*: the browser takes the first one it can play.
| Kind | Formats
| Video | MP4 (works everywhere), WebM (smaller), Ogg (old)
| Sound | MP3 (works everywhere), WAV (large), Ogg
<video controls width="260">
  <source src="movie.mp4" type="video/mp4">
  Your browser cannot play this.
</video>
@ Where to put scripts | A normal *<script>* in the head stops the page until it has run. Put it at the end of the body, or use *defer* in the head. *async* runs as soon as it arrives, in any order.
| Written | Loads | Runs
| *<script>* | Page waits | At once
| *async* | Beside the page | When it arrives
| *defer* | Beside the page | After the page is read, in order
<p id="x">Before</p>
<script>
  x.textContent = 'The script stands after the p, so it can find it';
</script>
@ Pages for everybody | *Accessibility* means people who cannot see, hear or use a mouse can still use the page.
| Do this | Why
| *alt* on pictures | Is read aloud
| *<label>* for every field | Says what to type
| Headings in order | People jump from heading to heading
| *lang* on html | The right voice
| Real buttons and links | They work with the keyboard
| Strong contrast | Easier to read
<label for="n">Your name</label> <input id="n">
<img src="cat.jpg" alt="An orange cat" width="100">
@ Found by search engines | This is called *SEO*. Help machines understand the page: a good *<title>*, a *description*, one clear *<h1>*, semantic tags, alt text, links with real words (not "click here"), and a page that is fast and fits phones.
<title>Red running shoes | Shop</title>
<meta name="description" content="Light red shoes for runners.">
<h1>Red running shoes</h1>
<a href="#x">See all sizes</a>
@ Clean HTML | HTML forgives mistakes: the browser repairs them quietly, but not always as you want. Write tags in small letters, put values in quotes, close what you open, indent children, and check the page with the *W3C validator*. *XHTML* was a strict version where every mistake was an error.
<ul>
  <li>Small letters</li>
  <li class="ok">Quotes around values</li>
</ul>
? What does HTML stand for? | HyperText Markup Language | HighText Machine Language | Home Tool Markup Language
? Is HTML a programming language? | No, a markup language | Yes | Only with CSS
? Which is a block element? | section | span | a
? Which method is right for a password? | POST | GET | Both are equal
? Which one is sent with the form? | A readonly field | A disabled field | Neither
? What does the DOCTYPE do? | Turns on standards mode | Loads the CSS | Sets the language
? Which is a void element? | br | p | div
? Which tag says "this is important"? | strong | b | span
? In shop.com/shoes?size=40, what is size=40? | The query | The path | The domain
? Best format for a logo that must be sharp at any size? | SVG | JPG | GIF
? When does a script with defer run? | After the page has been read | At once | Never
! Give it meaning | This page is made of divs. Use *header*, *nav*, *main* and *footer* instead, and give the picture a real *alt* text.
<div class="top">
  <h1>Cat club</h1>
  <div class="menu"><a href="#join">Join</a></div>
</div>
<div class="content"><img src="cat.jpg"></div>
<div class="bottom">Made by us</div>
---
<header>
  <h1>Cat club</h1>
  <nav><a href="#join">Join</a></nav>
</header>
<main><img src="cat.jpg" alt="An orange cat"></main>
<footer>Made by us</footer>
---
The heading is in a header => has header h1
The link is in a nav => has nav a
The picture is in main => has main img
There is a footer => has footer
The picture has alt text => has img[alt]:not([alt=""])
No divs are left => code ^(?![\s\S]*<div)

# Less common attributes | Everything else you can write inside a tag. Most work quietly: they change speed, safety or how forms send.
@ formaction, formmethod, formenctype, formtarget, formnovalidate | On a submit button. They override the form's own action, method, enctype, target and checks, for that button only.
<form action="/save">
  <input name="title" value="My post" required>
  <button>Save</button>
  <button formaction="/draft" formmethod="post" formnovalidate>Save draft</button>
</form>
@ enctype and accept-charset | How the form's data is packed. Sending files needs *multipart/form-data* and method post.
<form method="post" enctype="multipart/form-data" accept-charset="utf-8">
  <input type="file" name="photo"> <button>Upload</button>
</form>
@ wrap | On a textarea: *soft* sends the text as typed, *hard* adds real line breaks where it wraps (needs *cols*), *off* never wraps.
<textarea wrap="off" cols="20" rows="3">This long line does not wrap, it scrolls sideways</textarea>
@ dirname | Also sends the direction of the typed text, ltr or rtl. Press Send.
<form><input name="msg" dirname="msg.dir" value="Hello"> <button>Send</button></form>
@ list on other inputs | *list* and *<datalist>* also work with range, color, date and number.
<input type="range" list="marks" min="0" max="100">
<datalist id="marks"><option value="0"><option value="50"><option value="100"></datalist>
@ capture | On a file input: opens the phone's camera. *user* is the front camera and *environment* the back one.
<input type="file" accept="image/*" capture="environment">
@ switch, alpha, colorspace, webkitdirectory | Not in every browser. *switch* turns a checkbox into a toggle (Safari), *alpha* and *colorspace* extend the colour picker, *webkitdirectory* picks a whole folder.
<label><input type="checkbox" switch checked> Toggle in Safari</label><br>
<input type="color" alpha value="#ff7a3d"> <input type="file" webkitdirectory>
@ popovertargetaction | Whether the button will show, hide or toggle the popover.
<button popovertarget="p" popovertargetaction="show">Show only</button>
<div id="p" popover>Click outside to close me</div>
@ closedby | On a dialog: *any* closes when you click outside, *closerequest* with Esc only, *none* only by your own button.
<button onclick="d.showModal()">Open</button>
<dialog id="d" closedby="any">Click outside of me</dialog>
@ interestfor | Very new. Shows a popover when someone hovers or focuses a link or button.
<button interestfor="hint">Hover or focus me</button>
<div id="hint" popover="hint">A hint, with no JavaScript</div>
@ decoding and fetchpriority | *decoding="async"* lets text appear before the picture is ready. *fetchpriority="high"* loads your main image first; it also works on link and script.
<img src="beach.jpg" alt="Beach" width="220" decoding="async" fetchpriority="high">
@ crossorigin | Asks another site for permission to use its file fully, for example to draw its image on a canvas. *anonymous* or *use-credentials*. For img, audio, video, link and script.
<img src="cat.jpg" alt="Cat" width="140" crossorigin="anonymous">
@ referrerpolicy | How much of your page's address is shared with the site you load from or link to: no-referrer, origin, strict-origin-when-cross-origin and others.
<a href="https://example.com" referrerpolicy="no-referrer">A private link</a>
@ hreflang, type and ping | *hreflang* is the language of the linked page, *type* its file type, and *ping* reports the click to an address.
<a href="https://example.com/fr" hreflang="fr" type="text/html">French version</a>
@ ismap | Inside a link, sends the place you clicked on the picture to the server.
<a href="/map"><img src="beach.jpg" alt="Beach map" width="200" ismap></a>
@ Media switches | *playsinline* stops phones going full screen. *controlslist*, *disablepictureinpicture* and *disableremoteplayback* remove buttons. *preload* is none, metadata or auto.
<video controls playsinline disablepictureinpicture disableremoteplayback controlslist="nodownload" preload="metadata" width="260" src="movie.mp4"></video>
@ headers | On a table cell: the ids of the headings that describe it. For complicated tables.
<table border="1">
  <tr><th id="n">Name</th><th id="a">Age</th></tr>
  <tr><td headers="n">Mia</td><td headers="a">12</td></tr>
</table>
@ async, defer, type and nomodule | *async* runs a script as soon as it arrives. *defer* waits for the page. *type="module"* allows import, and *nomodule* is for very old browsers.
<script type="module">
  document.body.append("A module ran.");
</script>
<script nomodule>/* only very old browsers run this */</script>
@ integrity, nonce and blocking | Safety and timing for scripts and styles. *integrity* checks the file was not changed, *nonce* is a one-time password for your security rules, *blocking="render"* holds the first paint.
<script nonce="r4nd0m" blocking="render">document.body.append("I had a nonce.");</script>
@ link rel values | *preload*, *preconnect*, *dns-prefetch*, *modulepreload* and *prefetch* make pages faster. *canonical*, *alternate*, *manifest*, *apple-touch-icon* describe the site. *as*, *media*, *sizes*, *imagesrcset*, *imagesizes* and *disabled* add details.
<head>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="image" href="beach.jpg" imagesrcset="beach.jpg 480w" imagesizes="50vw">
  <link rel="canonical" href="https://example.com/">
</head>
<body><p>These work behind the scenes.</p></body>
@ meta http-equiv | Acts like a message from the server: *refresh* reloads or redirects, *content-security-policy* sets safety rules. Other meta names: *robots*, *color-scheme*, *referrer*, *author*.
<head>
  <meta http-equiv="refresh" content="60">
  <meta name="robots" content="noindex">
  <meta name="color-scheme" content="light dark">
</head>
<body><p>A real page would reload every 60 seconds.</p></body>
@ iframe permissions | *allow* gives rights such as camera or fullscreen, *allowfullscreen* is the older way, *sandbox* takes rights away, *credentialless* loads it without cookies.
<iframe title="Safe page" sandbox="allow-scripts" allow="fullscreen" loading="lazy" referrerpolicy="no-referrer" srcdoc="<p>Locked down</p>" height="70"></iframe>
@ Shadow DOM in HTML | *shadowrootmode* on a template makes a private area whose styles do not leak. Others: *shadowrootclonable*, *shadowrootdelegatesfocus*, *shadowrootserializable*. (This preview needs a real page load to show it, so the card uses JavaScript too.)
<!-- In a real page:
<my-card><template shadowrootmode="open"><style>p { color: red }</style><p>Private</p></template></my-card> -->
<div id="h"></div><p>Outside: not red</p>
<script>h.attachShadow({ mode: "open" }).innerHTML = "<style>p { color: red }</style><p>Inside: red</p>";</script>
@ slot, part, exportparts, is | *slot* names which gap to fill. *part* and *exportparts* let outside CSS style inside a component. *is* upgrades a normal tag.
<style>#c::part(name) { color: tomato; font-size: 24px; }</style>
<div id="c"><b slot="x">Filling the slot</b></div>
<script>c.attachShadow({ mode: "open" }).innerHTML = "<p part='name'>Styled from outside</p><slot name='x'></slot>";</script>
@ hidden="until-found" and popover values | *until-found* hides text but lets page search open it. *popover* can be auto, manual or hint.
<p>Search this page for the word mango.</p>
<div hidden="until-found">A hidden mango!</div>
@ autocapitalize, autocorrect, writingsuggestions, virtualkeyboardpolicy | Typing help: capital letters, spelling fixes, suggestions, and when the phone keyboard opens.
<input autocapitalize="words" autocorrect="off" writingsuggestions="false" placeholder="First letters become capital on phones">
@ itemscope, itemprop, itemtype, itemid, itemref | Microdata: labels that tell search engines what things are.
<div itemscope itemtype="https://schema.org/Recipe">
  <h2 itemprop="name">Pancakes</h2>
  <p>Ready in <time itemprop="totalTime" datetime="PT15M">15 minutes</time></p>
</div>
@ Event attributes | *onclick*, *oninput*, *onchange*, *onsubmit*, *onkeydown*, *onload* and about 90 more run JavaScript when something happens. In real projects use addEventListener.
<button onclick="this.textContent = 'Clicked'" onmouseenter="this.style.background = 'gold'" onmouseleave="this.style.background = ''">Hover and click</button>
@ Being tested | You may read about these, but they are new or not standard: *<geolocation>*, *<usermedia>*, *<camera>*, *<microphone>*, *<install>*, *<model>*, *<fencedframe>*, and the attributes *anchor*, *elementtiming*, *containertiming*, *containertimingignore*, *headingoffset*, *headingreset*, *focusgroup*, *focusgroupstart*, *drawable*, *hreftranslate*, *attributionsourceid*, *csp*, *xmlns*.
<geolocation></geolocation>
<p>If you only see this line, your browser does not have the geolocation element yet.</p>
? Which button skips the form's checks? | <button formnovalidate> | <button disabled> | <button type="reset">
? What does defer do? | Runs the script after the page is read | Deletes the script | Runs the script twice
! Two ways to send | Make a form with a required input and two submit buttons. The second goes to */draft* and skips the checks.
<form action="/save">

</form>
---
<form action="/save">
  <input name="a" required>
  <button>Save</button>
  <button formaction="/draft" formnovalidate>Draft</button>
</form>
---
A required field => has form input[required]
Two buttons => count form button 2
One goes to /draft => has button[formaction="/draft"]
It skips the checks => has button[formaction][formnovalidate]

# SVG in depth | All the drawing tags. They go inside *<svg>*, and many can be styled with CSS.
@ viewBox and preserveAspectRatio | *viewBox* is the drawing's own coordinate space: x, y, width, height. The picture then scales to any size. *preserveAspectRatio* says how it fits.
<svg viewBox="0 0 100 50" width="280" style="background: #eee">
  <circle cx="50" cy="25" r="20" fill="tomato" />
</svg>
@ <rect>, <circle>, <ellipse>, <line> | The basic shapes.
<svg viewBox="0 0 200 60" width="300">
  <rect x="5" y="10" width="40" height="40" rx="6" fill="teal" />
  <circle cx="75" cy="30" r="20" fill="gold" />
  <ellipse cx="125" cy="30" rx="22" ry="12" fill="tomato" />
  <line x1="160" y1="50" x2="195" y2="10" stroke="navy" stroke-width="4" />
</svg>
@ <polygon> and <polyline> | A closed shape and an open line, made from a list of points.
<svg viewBox="0 0 200 80" width="300">
  <polygon points="40,5 75,70 5,70" fill="gold" />
  <polyline points="100,70 120,20 140,60 160,10 190,50" fill="none" stroke="tomato" stroke-width="4" />
</svg>
@ <path> commands | M move, L line, H and V straight lines, C and S curves, Q and T simpler curves, A arc, Z close. Small letters count from the last point.
<svg viewBox="0 0 200 100" width="300">
  <path d="M10 90 H60 V40 Z" fill="teal" />
  <path d="M80 90 A 30 30 0 0 1 140 90" fill="none" stroke="tomato" stroke-width="5" />
  <path d="M150 90 C150 20 190 20 190 90" fill="gold" />
</svg>
@ <text>, <tspan>, <textPath> | Writing. *tspan* styles a part, and *textPath* bends words along a path.
<svg viewBox="0 0 200 100" width="300">
  <text x="10" y="20">Big <tspan fill="tomato" font-weight="bold">news</tspan></text>
  <path id="curve" d="M10 90 Q100 20 190 90" fill="none" stroke="#ccc" />
  <text font-size="14"><textPath href="#curve">Words on a curved road</textPath></text>
</svg>
@ <g> | Groups shapes so they can be coloured, moved or turned together.
<svg viewBox="0 0 120 80" width="260">
  <g fill="teal" transform="rotate(10 60 40)">
    <rect x="20" y="20" width="30" height="40" /><circle cx="80" cy="40" r="20" />
  </g>
</svg>
@ <defs>, <symbol>, <use> | Draw once and reuse. *defs* hides things for later, *symbol* is a reusable drawing, *use* places a copy.
<svg viewBox="0 0 150 50" width="300">
  <defs>
    <symbol id="star" viewBox="0 0 24 24"><path d="M12 2l3 7h7l-6 5 2 8-6-5-6 5 2-8-6-5h7z" /></symbol>
  </defs>
  <use href="#star" x="0" width="40" height="40" fill="gold" />
  <use href="#star" x="50" width="40" height="40" fill="tomato" />
  <use href="#star" x="100" width="40" height="40" fill="teal" />
</svg>
@ <linearGradient>, <radialGradient>, <stop> | Colour blends. Give each an id and use *fill="url(#id)"*.
<svg viewBox="0 0 200 80" width="300">
  <defs>
    <linearGradient id="g1"><stop offset="0" stop-color="gold" /><stop offset="1" stop-color="tomato" /></linearGradient>
    <radialGradient id="g2"><stop offset="0" stop-color="white" /><stop offset="1" stop-color="teal" /></radialGradient>
  </defs>
  <rect width="100" height="80" fill="url(#g1)" /><circle cx="155" cy="40" r="38" fill="url(#g2)" />
</svg>
@ <pattern> | A small tile that repeats as a fill.
<svg width="260" height="120">
  <defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="5" fill="tomato" /></pattern></defs>
  <rect width="260" height="120" fill="url(#dots)" />
</svg>
@ <clipPath> and <mask> | *clipPath* cuts with a hard edge. *mask* uses light and dark, so it can fade: white shows, black hides.
<svg viewBox="0 0 220 100" width="320">
  <defs>
    <clipPath id="c"><circle cx="50" cy="50" r="45" /></clipPath>
    <linearGradient id="f"><stop stop-color="white" /><stop offset="1" stop-color="black" /></linearGradient>
    <mask id="m"><rect x="110" width="110" height="100" fill="url(#f)" /></mask>
  </defs>
  <image href="beach.jpg" width="150" height="100" x="-20" clip-path="url(#c)" />
  <rect x="110" y="5" width="105" height="90" fill="teal" mask="url(#m)" />
</svg>
@ <marker> | Arrowheads and dots on the ends of lines.
<svg viewBox="0 0 200 60" width="300">
  <defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="tomato" /></marker></defs>
  <path d="M10 45 Q90 0 180 35" fill="none" stroke="tomato" stroke-width="4" marker-end="url(#arrow)" />
</svg>
@ <image> and <foreignObject> | A picture inside SVG, and normal HTML inside SVG.
<svg viewBox="0 0 300 120" width="320">
  <image href="cat.jpg" width="110" height="110" />
  <foreignObject x="130" y="10" width="160" height="100"><p style="margin: 0; background: gold">Real HTML that wraps</p></foreignObject>
</svg>
@ <title>, <desc>, <metadata> | Names for screen readers. Hover to see the title.
<svg width="120" height="120" role="img"><title>A gold coin</title><desc>A round yellow coin</desc><circle cx="60" cy="60" r="50" fill="gold" /></svg>
@ <a>, <view>, <switch> | A link inside a drawing, a named viewpoint, and a choice by language.
<svg width="240" height="70"><a href="https://example.com"><rect width="120" height="60" rx="10" fill="teal" /><text x="30" y="36" fill="white">Click me</text></a>
  <switch><text x="140" y="36" systemLanguage="fr">Bonjour</text><text x="140" y="36">Hello</text></switch></svg>
@ <animate> | Changes one attribute over time, with no CSS.
<svg width="260" height="80">
  <circle cx="30" cy="40" r="20" fill="tomato"><animate attributeName="cx" values="30;230;30" dur="3s" repeatCount="indefinite" /></circle>
</svg>
@ <animateTransform>, <animateMotion>, <mpath>, <set> | Turning or growing, following a path, and changing a value at a set time.
<svg viewBox="0 0 220 110" width="320">
  <rect x="20" y="30" width="40" height="40" fill="teal"><animateTransform attributeName="transform" type="rotate" from="0 40 50" to="360 40 50" dur="3s" repeatCount="indefinite" /></rect>
  <path id="road" d="M100 80 Q150 0 200 80" fill="none" stroke="#ccc" />
  <circle r="8" fill="tomato"><animateMotion dur="2s" repeatCount="indefinite"><mpath href="#road" /></animateMotion><set attributeName="fill" to="gold" begin="2s" /></circle>
</svg>
@ <filter>: blur and shadow | A filter is a chain of steps. *feGaussianBlur*, *feOffset*, *feFlood*, *feComposite*, *feMerge* with *feMergeNode*, and the shortcut *feDropShadow*.
<svg width="280" height="120">
  <filter id="b"><feGaussianBlur stdDeviation="5" /></filter>
  <filter id="s"><feDropShadow dx="6" dy="6" stdDeviation="3" flood-color="gray" /></filter>
  <circle cx="60" cy="60" r="40" fill="tomato" filter="url(#b)" />
  <circle cx="190" cy="60" r="40" fill="gold" filter="url(#s)" />
</svg>
@ <filter>: texture and warping | *feTurbulence* makes clouds and noise. *feDisplacementMap* bends the picture with it. *feMorphology* thickens or thins.
<svg width="300" height="130">
  <filter id="w"><feTurbulence baseFrequency="0.03" numOctaves="2" /><feDisplacementMap in="SourceGraphic" scale="30" /></filter>
  <text x="10" y="80" font-size="60" font-weight="bold" fill="teal" filter="url(#w)">Wavy</text>
</svg>
@ <filter>: colour, light and the rest | *feColorMatrix* and *feComponentTransfer* (with *feFuncR*, *feFuncG*, *feFuncB*, *feFuncA*) change colours. *feBlend* mixes, *feImage* loads, *feTile* repeats, *feConvolveMatrix* sharpens. *feDiffuseLighting* and *feSpecularLighting* add light from *fePointLight*, *feSpotLight* or *feDistantLight*.
<svg width="300" height="130">
  <filter id="gray"><feColorMatrix type="saturate" values="0" /></filter>
  <filter id="lit"><feDiffuseLighting lighting-color="gold"><fePointLight x="220" y="40" z="40" /></feDiffuseLighting></filter>
  <image href="beach.jpg" width="140" height="95" filter="url(#gray)" />
  <rect x="160" width="130" height="95" filter="url(#lit)" />
</svg>
? Which tag places a copy of a drawing? | <use> | <copy> | <defs>
? What does viewBox set? | The drawing's own coordinate space | The border | The background colour
! Sunset gradient | Make an SVG with a *linearGradient* that has two stops, and a *rect* filled with it.
<svg width="260" height="160">

</svg>
---
<svg width="260" height="160">
  <defs><linearGradient id="g"><stop offset="0" stop-color="gold" /><stop offset="1" stop-color="tomato" /></linearGradient></defs>
  <rect width="260" height="160" fill="url(#g)" />
</svg>
---
A gradient with an id => has linearGradient[id]
Two stops => count linearGradient stop 2
A rect filled with it => has rect[fill^="url(#"]

# Maths with MathML | Real formulas, written with tags inside *<math>*.
@ <mi>, <mn>, <mo>, <mrow> | A letter, a number, an operator, and a group.
<math display="block" style="font-size: 32px"><mrow><mi>y</mi><mo>=</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>1</mn></mrow></math>
@ <mfrac> | A fraction: top first, then bottom.
<math display="block" style="font-size: 32px"><mfrac><mn>1</mn><mn>2</mn></mfrac></math>
@ <msup>, <msub>, <msubsup> | Power, small lower index, or both.
<math display="block" style="font-size: 32px"><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mo>+</mo><msubsup><mi>b</mi><mn>1</mn><mn>2</mn></msubsup></math>
@ <msqrt> and <mroot> | Square root, and any other root.
<math display="block" style="font-size: 32px"><msqrt><mn>16</mn></msqrt><mo>=</mo><mroot><mn>64</mn><mn>3</mn></mroot></math>
@ <munder>, <mover>, <munderover> | Things below, above, or both, as in sums.
<math display="block" style="font-size: 32px"><munderover><mo>∑</mo><mrow><mi>n</mi><mo>=</mo><mn>1</mn></mrow><mn>10</mn></munderover><mi>n</mi><mo>+</mo><mover><mi>v</mi><mo>→</mo></mover><mo>+</mo><munder><mi>lim</mi><mi>x</mi></munder></math>
@ <mtable>, <mtr>, <mtd> | A matrix.
<math display="block" style="font-size: 28px"><mo>[</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>]</mo></math>
@ <mtext>, <ms>, <mspace>, <mpadded>, <mphantom>, <mstyle> | Words, quoted text, a gap, padding, invisible space, and a style group.
<math display="block" style="font-size: 26px"><mtext>speed</mtext><mspace width="1em" /><mo>=</mo><mphantom><mn>9</mn></mphantom><mstyle style="color: tomato"><mn>5</mn></mstyle></math>
@ <mmultiscripts>, <mprescripts>, <merror>, <semantics>, <annotation>, <annotation-xml> | Marks on both sides, an error box, and extra notes for other programs. *<menclose>* also exists but is not standard.
<math display="block" style="font-size: 32px"><mmultiscripts><mi>C</mi><mprescripts /><mn>6</mn><mn>14</mn></mmultiscripts><semantics><mi>x</mi><annotation encoding="text/plain">x</annotation></semantics></math>
? Which tag makes a fraction? | <mfrac> | <mover> | <mdiv>
? What does <mn> hold? | A number | A name | A new line
! Pythagoras | Write a² + b² = c² with MathML. Use three *msup* tags.
<math display="block">

</math>
---
<math display="block"><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup><mo>=</mo><msup><mi>c</mi><mn>2</mn></msup></math>
---
Three powers => count math msup 3
A plus and an equals => count math mo 2
Letters in mi => count math mi 3

# Old tags to avoid | You may meet these in old code. Some still work, but do not use them. Each card gives the modern way.
@ <center> | Old way to centre. Now: CSS *text-align: center*.
<center>Old</center>
<p style="text-align: center">New</p>
@ <font>, <basefont> | Old colours and fonts. Now: CSS *color*, *font-family*, *font-size*.
<font color="red" size="5">Old</font>
<p style="color: red; font-size: 24px">New</p>
@ <big> | Old bigger text. Now: CSS *font-size*.
<p>Normal <big>old big</big> <span style="font-size: larger">new big</span></p>
@ <strike> | Old crossed-out text. Now: *<s>* or *<del>*.
<p><strike>Old</strike> <s>New</s></p>
@ <tt> | Old typewriter text. Now: *<code>*, *<kbd>* or *<samp>*.
<p><tt>Old</tt> <code>New</code></p>
@ <marquee> | Old scrolling text. Now: a CSS animation.
<marquee>I am from 1996!</marquee>
@ <blink> | Made text blink. No modern browser supports it. Now: a CSS animation, used gently.
<blink>I do not blink any more</blink>
@ <acronym> | Now: *<abbr>*.
<p><acronym title="As soon as possible">ASAP</acronym> <abbr title="As soon as possible">ASAP</abbr></p>
@ <dir> | Old list. Now: *<ul>*.
<dir><li>Old list</li></dir>
<ul><li>New list</li></ul>
@ <nobr> | Stopped line breaks. Now: CSS *white-space: nowrap*.
<p style="width: 120px; border: 1px solid"><nobr>I never break onto a new line</nobr></p>
@ <frameset>, <frame>, <noframes> | Split the window into many pages. Now: CSS layout, or *<iframe>*.
<iframe title="Modern way" srcdoc="<p>I replaced frames</p>" height="70"></iframe>
@ <applet>, <param>, <noembed> | For Java and old plugins. Now: *<video>*, *<audio>*, *<canvas>* or *<iframe>*.
<video controls width="220" src="movie.mp4"></video>
@ <xmp>, <plaintext>, <listing> | Showed raw code. Now: *<pre>* with *<code>* and entities.
<pre><code>&lt;p&gt;Shown as code&lt;/p&gt;</code></pre>
@ <rb>, <rtc>, <image>, <menuitem>, <keygen>, <isindex>, <bgsound>, <spacer>, <multicol>, <nextid>, <content>, <shadow> | Old or never finished. Now: plain *<ruby>* with *<rt>*, *<img>*, *<button>*, *<audio>*, CSS spacing and columns, and *<slot>*.
<ruby>漢<rt>kan</rt></ruby> is enough without rb or rtc.
? What replaces <center>? | CSS text-align | <middle> | <align>
? What replaces <acronym>? | <abbr> | <dfn> | <cite>
! Modernise | Rewrite this 1998 code with no old tags. Keep the text centred and red, using CSS.
<center><font color="red">Welcome!</font></center>
---
<p style="text-align: center; color: red">Welcome!</p>
---
No center tag => no center
No font tag => no font
The text is centred => css p|text-align|center
The text is red => css p|color|red
`});
