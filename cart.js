let items = [];

const addItem = (item) => items.push(item);
const getItems = () => items;

module.exports = {
  addItem,
  getItems
};