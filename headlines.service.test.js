const HeadlinesService = require("./headlines.service");

describe("Headlines Service Tests", () => {
  let db;
  let api;
  let service;

  beforeEach(() => {
    db = {
      get: jest.fn(),
      set: jest.fn(),
    };

    api = {
      fetch: jest.fn(),
    };

    service = new HeadlinesService(db, api);
  });

  test("Cache exists -> API should NOT be called", async () => {
    db.get.mockResolvedValue(["cached news"]);

    const result = await service.getHeadlines();

    expect(api.fetch).not.toHaveBeenCalled();
    expect(result).toEqual(["cached news"]);
  });

  test("Cache missing -> API should be called", async () => {
    db.get.mockResolvedValue(null);
    api.fetch.mockResolvedValue(["fresh news"]);

    const result = await service.getHeadlines();

    expect(api.fetch).toHaveBeenCalled();
    expect(db.set).toHaveBeenCalledWith(
      "headlines",
      ["fresh news"]
    );
    expect(result).toEqual(["fresh news"]);
  });

  test("API fails -> DB.set should NOT be called", async () => {
    db.get.mockResolvedValue(null);
    api.fetch.mockRejectedValue(
      new Error("API Failed")
    );

    await expect(
      service.getHeadlines()
    ).rejects.toThrow("API Failed");

    expect(db.set).not.toHaveBeenCalled();
  });
});