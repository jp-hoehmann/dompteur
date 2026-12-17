# dompteur

Script to teach Bear.app new tricks.

Run a set of scripts
against all your notes in Bear
to augment them with things
Bear doesn't natively support.

## Getting Started

* Install [xcall](https://github.com/martinfinke/xcall)
* Copy the scripts from `lib`
* Mark ones you want to use as executable
* Install `bin/dompteur` on your PATH
* Update the file with your api token and the path to your scripts
* Run `dompteur` (callback urls are slow, this will take a while, especially if you have lots of notes)

## Available Scripts

### `00-cat.js`

Example script that will replace the text in all notes
with the exact same text as before.
Read this to understand how the scripts work
and how you can write your own.
It has no practical purpose beyond debugging.

### `10-ref.js`

Adds a list of backlinks to each note
that has incoming links from other notes.

### `20-toc.js`

Adds a table of contents to all notes with headings.
The table of contents will include all first and second level headings,
This has to run after `10-ref.js`,
because that might add or remove a heading.

### `90-tag.js`

Automatically tag notes based on their content:

* `#bookmarks` - notes with HTTP links.
* `#checklists` - notes with checkboxes.
* `#docs` - notes with file attachments.
* `#images` - notes with images.
* `#lists` - notes with bullet points or numbered lists.
* `#quotes` - notes with blockquotes.
* `#snippets` - notes with multi-line code blocks.
* `#stub` - notes with no table of contents.
* `#wiki` - notes with backlinks.

This has to run after `10-ref.js` and `20-toc.js`.

## Writing new Scripts

You can write new scripts in your language of choice.
Each script will be passed a JSON list of all existing notes on stdin
and is expected to return
a list of X-Callback-URLs to call,
one per line.
The scripts will be run in alphabetical order.
