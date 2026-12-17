#!/usr/bin/env node

/*
 * Copyright (c) 2026.
 * Jean-Pierre Höhmann
 * All rights reserved.
 */

"use strict";

const fs = require("fs");

/*
 * Backlinks plugin for dompteur.
 *
 * This plugin will add a list of backlinks to any note that is referenced by
 * other notes. The list of backlinks will be added as a third-level header
 * directly before the first other header in the note.
 */

const BACKLINKS = "\n# Backlinks\n";

const notes = JSON.parse(fs.readFileSync(0, "utf-8"));

for (const i of notes) {
    let escapedTitle = i.title.replace(/[-\\^$*+?.()|[\]{}]/g, "\\$&");
    let backlinkRegexp = new RegExp(String.raw`(?<!#\sBacklinks\n\n(-\s\[\[.*\]\]\n)*-\s)\[\[${escapedTitle}'\]\]`);
    let refs = [];
    for (const j of notes) {
        // FIXME This will not find direct links to headings, if the order of
        // url parameters is reversed.
        if (j.note.match(backlinkRegexp) || j.note.includes(`bear://x-callback-url/open-note?id=${i.identifier}`)) {
            refs.push(j.title);
        }
    }

    if (! refs.length) {
        if (i.note.includes(BACKLINKS)) {
            console.log(
                "bear://x-callback-url/add-text"
                + `?id=${i.identifier}`
                + `&text=${encodeURIComponent(i.note.replace(/\n#\sBacklinks\s+/, "\n"))}`
                + `&mode=replace_all`
                + `&show_window=no`);
        }
    } else {
        if (! i.note.includes(BACKLINKS)) {
            console.log(
                "bear://x-callback-url/add-text"
                + `?id=${i.identifier}`
                + `&text=${
                    encodeURIComponent(
                        /\n#+\s/.test(i.note)
                            ? i.note.replace(/\n#+\s/, BACKLINKS + "$&")
                            : i.note + "\n" + BACKLINKS)
                }`
                + `&mode=replace_all`
                + `&show_window=no`);
        }

        const result = refs.map(x => `- [[${x}]]`).join("\n");
        console.log(
            "bear://x-callback-url/add-text"
            + `?id=${i.identifier}`
            + `&header=Backlinks`
            + `&text=${encodeURIComponent(result + "\n\n")}`
            + `&mode=replace`
            + `&show_window=no`);
    }
}

