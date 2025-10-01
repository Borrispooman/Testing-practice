const reverseString = require("./reverseString.js");

test("reverses string", () => {
	expect(reverseString("hello, world")).toBe("dlrow ,olleh");
});
