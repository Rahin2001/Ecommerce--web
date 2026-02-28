const test = () => {
  const $ = document;
  expect($.querySelector('div.product').length).toBeAtLeast(1);
};