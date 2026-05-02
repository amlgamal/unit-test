const { isValidPassword } = require("./validator");

describe("Password Validator", () => {

  // 1. Happy path
  test("should return valid for strong password", () => {
    const result = isValidPassword("Abcdef12");
    expect(result.valid).toBe(true);
    expect(result.reason).toBe("");
  });

  // 2. Too short
  test("should fail if password is less than 8 characters", () => {
    const result = isValidPassword("Abc12");
    expect(result.valid).toBe(false);
    expect(result.reason).toBe("Too short (min 8 characters)");
  });

  // 3. No uppercase
  test("should fail if no uppercase letters", () => {
    const result = isValidPassword("abcdef12");
    expect(result.valid).toBe(false);
    expect(result.reason).toBe("Must contain an uppercase letter");
  });

  // 4. No number
  test("should fail if no numbers", () => {
    const result = isValidPassword("Abcdefgh");
    expect(result.valid).toBe(false);
    expect(result.reason).toBe("Must contain a number");
  });

  // 5. Wrong type
  test("should fail if input is not a string", () => {
    expect(isValidPassword(12345678).reason).toBe("Password must be a string");
    expect(isValidPassword(null).reason).toBe("Password must be a string");
    expect(isValidPassword(undefined).reason).toBe("Password must be a string");
  });

  // 6. Edge case 
  test("should pass for exactly 8 characters valid password", () => {
    const result = isValidPassword("Abcdeff1");
    expect(result.valid).toBe(true);
  });

  //try to break it
  test("should fail for empty string", () => {
    const result = isValidPassword("");
    expect(result.valid).toBe(false);
    expect(result.reason).toBe("Too short (min 8 characters)");
  });

});