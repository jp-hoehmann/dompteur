#!/usr/bin/env node

/*
 * Copyright (c) 2026.
 * Jean-Pierre Höhmann
 * All rights reserved.
 */

"use strict";

const fs = require("fs");

/*
 * Tag plugin for dompteur.
 *
 * This plugin will tag each note according to its content.
 */

for (const i of JSON.parse(fs.readFileSync(0, "utf-8"))) {
    let result = i.note.split("\n");
    result[1] = (result[1] || "");
    if (! /^#/.test(result[1])) {
        result.splice(1, 0, "", "");
    }
    result[1] = result[1]
        .replace(/(\s|^)#(bookmarks|checklists|docs|images|lists|quotes|snippets|stub|terminal|wiki)\b/gi, "");

    if (/\bhttps?:\/\/\w+/.test(i.note)) {
        result[1] += " #bookmarks";
    }
    if (/\n\s+-\s\[[\sx]]\s/.test(i.note)) {
        result[1] += " #checklists";
    }
    if (/\s\[file:/.test(i.note)) {
        result[1] += " #docs";
    }
    if (/\s\[image:/.test(i.note)) {
        result[1] += " #images";
    }
    if (/\n\s+(\d+\.|-|\.)\s/.test(i.note)) {
        result[1] += " #lists";
    }
    if (/\n>\s/.test(i.note)) {
        result[1] += " #quotes";
    }
    if (/\n```\w+\n/.test(i.note) || /`.*`/.test(i.note)) {
        result[1] += " #snippets";
    }
    if (! /\n#\sTable\sof\sContents\n/.test(i.note)) {
        result[1] += " #stub";
    }
    if (/\n```((b?a|z)?sh|powershell)\n/.test(i.note) || /`(\$|PS>).*`/.test(i.note)) {
        result[1] += " #terminal";
    }
    if (/\n#\sBacklinks\n/.test(i.note)) {
        result[1] += " #wiki";
    }

    result[1] = result[1]
        .replace(/\s+/g, " ")
        .replace(/^\s+/, "")
        .replace(/\s+$/, "");
    console.log(
        "bear://x-callback-url/add-text"
        + `?id=${i.identifier}`
        + `&text=${encodeURIComponent(result.join("\n"))}`
        + `&mode=replace_all`
        + `&show_window=no`);
}

