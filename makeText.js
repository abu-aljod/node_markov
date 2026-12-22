const { MarkovMachine } = require("./markov");
const fs = require('fs').promises;
const axios = require('axios');

function generateText(text) {
  let mm = new MarkovMachine(text);
  let output = mm.makeText();
  console.log(output);
  return output;
}

async function makeTextFromFile(path) {
  try {
    let data = await fs.readFile(path, "utf8");
    return generateText(data);
  } catch (error) {
    console.error(`Cannot read file: ${path}: ${error}`);
    process.exit(1);
  }
}

async function makeTextFromUrl(url) {
    try {
        let response = await axios.get(url);

        return generateText(response.data);
    } catch(error) {
        console.error(`Cannot read URL: ${url}: ${error}`);
        process.exit(1);
    }
}

const arg1 = process.argv[2];
const arg2 = process.argv[3];

if (require.main === module) {
    if (!arg1) {
      console.error("Usage: node makeText.js [file|url] <path or url>");
      process.exit(1);
    } else if (arg1 === "file") {
      makeTextFromFile(arg2);
    } else if (arg1 === "url") {
      makeTextFromUrl(arg2);
    } else if (arg1.startsWith("http://") || arg1.startsWith("https://")) {
      makeTextFromUrl(arg1);
    } else {
      makeTextFromFile(arg1);
    }
}

module.exports = { generateText, makeTextFromFile, makeTextFromUrl };