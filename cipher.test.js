const cipher = require("./cipher.js");

test("non alphabetical chars remain unchanged", () => {
	expect(cipher('hello, world!', 3)).toBe('khoor, zruog!');
});

test("preserves case", () => {
	expect(cipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test("wraps from z to a", () => {
	expect(cipher('xyz', 3)).toBe('abc');
});

