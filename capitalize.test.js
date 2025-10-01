const capitalize = require("./capitalize.js");

test("capitalizes first char, doesnt change the rest", () => {
	expect(capitalize("hello, world")).toBe("Hello, world");
});
