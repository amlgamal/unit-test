jest.mock("./pricing.js", () => ({
  getDiscount: jest.fn(),
}));

const { calculatePrice } = require("./order.js");
const { getDiscount } = require("./pricing.js");

describe("order tests", () => {
  test(" when discount = 0.5 → price is reduced correctly", () => {
    getDiscount.mockReturnValue(0.5);

    const res = calculatePrice(150); //  150 * 0.5 = 75
    expect(res).toBe(75);
    expect(getDiscount).toHaveBeenCalled();
  });
});
