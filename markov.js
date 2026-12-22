/** Textual markov chain generator */

function  pickRandomWord(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

class MarkovMachine {

  /** build markov machine; read in text.*/

  constructor(text) {
    let words = text.split(/[ \r\n]+/);
    this.words = words.filter(c => c !== "");
    this.makeChains();
  }

  /** set markov chains:
   *
   *  for text of "the cat in the hat", chains will be
   *  {"the": ["cat", "hat"], "cat": ["in"], "in": ["the"], "hat": [null]} */

  makeChains() {
    let words = new Map();
    let word;
    for (let i = 0; i < this.words.length; i++) {
      word = this.words[i];
      if (words.has(word)) {
        words.get(word).push(this.words[i + 1] || null);
      } else {
        words.set(word, [this.words[i + 1] || null]);
      }
    }

    this.chains = words;
  }

  /** return random text from chains */

  makeText(numWords = 100) {
    let keys = Array.from(this.chains.keys());

    if (keys.length === 0) {
      console.error("At least one charecter should be passed");
      return false;
    }

    let key = pickRandomWord(keys);
    let sentence = [];

    while (sentence.length < numWords && key !== null) {
      sentence.push(key);
      key = pickRandomWord(this.chains.get(key));
    }

    return sentence.join(" ");
  }
}

module.exports = { MarkovMachine };