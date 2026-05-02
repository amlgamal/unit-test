const ProductService = require("./product.service.js");

describe("Product Service Tests", () => {
  let db;
  let service;

  beforeEach(() => {
    db = {
      find: jest.fn(),
      insert: jest.fn(),
    };

    service = new ProductService(db);
  });

  test("getProduct calls db.find with correct id", async () => {
    db.find.mockResolvedValue({
      id: "1",
      name: "Laptop",
    });

    const result = await service.getProduct("1");

    expect(db.find).toHaveBeenCalledWith("1");
    expect(result).toEqual({
      id: "1",
      name: "Laptop",
    });
  });

  test("createProduct calls db.insert", async () => {
    const product = { name: "Phone" };

    db.insert.mockResolvedValue(product);

    const result = await service.createProduct(product);

    expect(db.insert).toHaveBeenCalledWith(product);
    expect(result).toEqual(product);
  });

  test("failure case -> db.find rejects", async () => {
    db.find.mockRejectedValue(new Error("DB Error"));

    await expect(service.getProduct("1")).rejects.toThrow("DB Error");
  });
});