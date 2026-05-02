const {addItem, getItems} = require("./cart");

describe("cart test", () =>{
    beforeEach(() => {
        getItems().length = 0
    })

    test("Add 1 item to cart , length should be 1", ()=>{
        addItem("itm 1")
        expect(getItems().length).toBe(1)
    })

    test("Add 2 items to cart , length should be 2", () =>{
        addItem("itm 1")
        addItem("itm 2")
        expect(getItems().length).toBe(2)
    })
})