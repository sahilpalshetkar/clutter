//You have to write a Node.js program to  clear clutter inside of a directory and organize the contents of that directory into diffenrent folders

import fs from "fs/promises";
import fsn from "fs";
import path from "path";

let basepath = "C:\\Users\\sahil\\Desktop\\clutter";

let files = await fs.readdir(basepath);

for (const item of files) {
  let ext = item.split(".")[item.split(".").length - 1];
  if (ext != "js" && ext != "json" && item.split(".").length > 1) {
    if (fsn.existsSync(path.join(basepath, ext))) {
      //Move the file to this directory if its not a js or json file.
      fs.rename(path.join(basepath, item), path.join(basepath, ext, item));
    } else {
      fs.mkdir(ext);
      fs.rename(path.join(basepath, item), path.join(basepath, ext, item));
    }
  }
}
