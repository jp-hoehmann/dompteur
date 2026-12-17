#!/usr/bin/env node

/*
 * Copyright (c) 2026.
 * Jean-Pierre Höhmann
 * All rights reserved.
 */

"use strict";

const fs = require("fs");

/*
 * Touch plugin for dompteur.
 *
 * This plugin will make no changes to the existing notes, but will touch each
 * note by rewriting it with the exact same contents as before.  I have written
 * it for debugging purposes.
 */

for (const i of JSON.parse(fs.readFileSync(0, "utf-8"))) {
    console.log(
        "bear://x-callback-url/add-text"
        + `?id=${i.identifier}`
        + `&text=${encodeURIComponent(i.note)}`
        + `&mode=replace_all`
        + `&show_window=no`);
}

