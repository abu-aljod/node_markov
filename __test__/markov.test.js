const { MarkovMachine } = require("../markov");

describe("MarkovMachine", function () {
  test("makeChains builds expected Map of word transitions", function () {
    let mm = new MarkovMachine("the cat in the hat");

    expect(mm.chains).toEqual(
      new Map([
        ["the", ["cat", "hat"]],
        ["cat", ["in"]],
        ["in", ["the"]],
        ["hat", [null]],
      ])
    );
  });

  test("paasing a numWords limit limits the generated text to have at most the numWords value", 
    function() {
        let mm = new MarkovMachine("the cat in the hat");
        let result = mm.makeText(4).split(" ");

        expect(result.length).toBeLessThanOrEqual(4);
        expect(result.length).toBeGreaterThan(0);
    })

   test("all words in the new generated sentance are from the original one", 
    function(){
        let mm = new MarkovMachine("the cat in the hat");
        let words = mm.words;
        let result = mm.makeText(10).split(" ");

        for (let word of result) {
            expect(words).toContain(word);
        }
    })
});
