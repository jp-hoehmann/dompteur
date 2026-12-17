#!/usr/bin/env node

/*
 * Copyright (c) 2026.
 * Jean-Pierre Höhmann
 * All rights reserved.
 */

"use strict";

const fs = require("fs");

/*
 * Table of contents plugin for dompteur.
 *
 * This plugin will add a table of contents to any note containing second-level
 * headers. The table of contents will be added as a third-level header directly
 * before the first second-level header. The table of contents will contain all
 * second-level headers, as well as all third level headers that are under
 * a second level header.
 */

const TOC = "\n# Table of Contents\n";

for (const i of JSON.parse(fs.readFileSync(0, "utf-8"))) {
    if (! i.note.includes(TOC)) {
        if (/\n#\s/.test(i.note)) {
            console.log(
                "bear://x-callback-url/add-text"
                + `?id=${i.identifier}`
                + `&text=${encodeURIComponent(i.note.replace(/\n#\s/, TOC + "$&"))}`
                + `&mode=replace_all`
                + `&show_window=no`);
        } else { continue; }
    }

    let result = "";
    for (const j of i.note.split("\n").filter(x => x.match(/^##?\s/))) {
        const header = j.replace(/^#+\s*/, "");
        const url = `bear://x-callback-url/open-note?id=${i.identifier}&header=${encodeURIComponent(header)}`;
        result += `${(j[1] === "#" ? "\t" : "")}* [${header}](${url})\n`;
    }
    result += "\n";

    console.log(
        "bear://x-callback-url/add-text"
        + `?id=${i.identifier}`
        + `&header=Table%20of%20Contents`
        + `&text=${encodeURIComponent(result)}`
        + `&mode=replace`
        + `&show_window=no`);
}
