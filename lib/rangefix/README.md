Workaround for browser bugs in Range.prototype.getClientRects and Range.prototype.getBoundingClientRect.

In particular:

* Chrome <= 54: Selections spanning multiple nodes return rectangles for all the parents of the endContainer. See https://code.google.com/p/chromium/issues/detail?id=324437.
* Chrome = 55: Images get no rectangle when they are wrapped in a node and you select across them.
* Safari: Similar to the Chrome <= 54 bug, but only triggered near the edge of a block node, or programmatically near an inline node.
* Firefox: Similar to the Chrome <= 54 bug, but only triggered near the edge of an inline node.
* Chrome: Selection across a space which spans two lines results in a bounding rectangle which doesn't cover all the individual rectangles.
* Firefox: Selections across a space which spans two lines, and text on the next line results in a bounding rectangle which doesn't cover all the individual rectangles.

There are no known issues in non-Chromium Edge. When no issues are detected the library will fall through to native behaviour.

Install
=======

```bash
$ npm install rangefix
```

Usage
=====

**CommonJS**

```javascript
const RangeFix = require( 'rangefix' );
```

**AMD**

```javascript
define( [ 'rangefix' ], ( RangeFix ) => {
	// ...
} );
```

**Browser global**

```html
<script src="path/to/rangefix.js"></script>
```

**API**

Replace instances of `Range.prototype.getClientRects`/`getBoundingClientRect` with `RangeFix.getClientRects`/`getBoundingClientRect`:

Before:

```javascript
const range = document.getSelection().getRangeAt( 0 );
const rects = range.getClientRects();
const boundingRect = range.getBoundingClientRect();
```

After:

```javascript
const range = document.getSelection().getRangeAt( 0 );
const rects = RangeFix.getClientRects( range );
const boundingRect = RangeFix.getBoundingClientRect( range );
```

`RangeFix.getBoundingClientRect` returns `null` if the range has no rectangles.

Demo
====
https://edg2s.github.io/rangefix/
