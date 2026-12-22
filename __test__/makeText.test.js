const axios = require("axios");
const path = require("path");
const { makeTextFromFile, makeTextFromUrl } = require("../makeText");

describe("generating text", function () {
  test("reads from a local file and generates text", async function () {
    let filePath = path.join(__dirname, "../eggs.txt");
    let result = await makeTextFromFile(filePath);

    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });

  test("fetches from a URL and generates text", async function () {
    jest.spyOn(axios, "get").mockResolvedValue({ data: "the cat in the hat" });

    let result = await makeTextFromUrl("http://example.com");

    expect(typeof result).toBe("string");
    expect(["the", "cat", "in", "hat"]).toContain(result.split(" ")[0]);

    axios.get.mockRestore();
  });

    test("exits with code 1 when file cannot be read", async function () {
    const exitSpy = jest.spyOn(process, "exit").mockImplementation((code) => {
      throw new Error(`process.exit: ${code}`);
    });
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    await expect(makeTextFromFile("nonexistent-file.txt")).rejects.toThrow(
      "process.exit: 1"
    );
    expect(exitSpy).toHaveBeenCalledWith(1);
    expect(errorSpy).toHaveBeenCalled();

    exitSpy.mockRestore();
    errorSpy.mockRestore();
  });

  test("exits with code 1 when URL fetch fails", async function () {
    const exitSpy = jest.spyOn(process, "exit").mockImplementation((code) => {
      throw new Error(`process.exit: ${code}`);
    });
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
    jest.spyOn(axios, "get").mockRejectedValue(new Error("Request failed"));

    await expect(makeTextFromUrl("http://example.com")).rejects.toThrow(
      "process.exit: 1"
    );
    expect(exitSpy).toHaveBeenCalledWith(1);

    exitSpy.mockRestore();
    errorSpy.mockRestore();
    axios.get.mockRestore();
  });

});
