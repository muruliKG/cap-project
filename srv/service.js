const cds = require('@sap/cds');

module.exports = (srv) => {

  const { Products } = srv.entities;

  // 1️⃣ Validation before creating product
  srv.before('CREATE', 'Products', (req) => {

    if (!req.data.name) {
      req.error(400, 'Product name is required');
    }

    if (req.data.price <= 0) {
      req.error(400, 'Price must be greater than 0');
    }

  });


  // 2️⃣ Apply discount after reading products
  srv.after('READ', 'Products', (data) => {

    const applyDiscount = (product) => {
      if (product.price > 500) {
        product.price = product.price * 0.9; // 10% discount
      }
    };

    if (Array.isArray(data)) {
      data.forEach(applyDiscount);
    } else if (data) {
      applyDiscount(data);
    }

  });


  // 3️⃣ Custom Action: Approve Product
  srv.on('approveProduct', async (req) => {

    const { ID } = req.data;

    await UPDATE(Products)
      .set({ name: 'Approved Product' })
      .where({ ID });

    return "Product Approved Successfully";

  });


  // 4️⃣ Custom Action: Apply Discount
  srv.on('applyDiscount', async (req) => {

    const { ID, percentage } = req.data;

    const product = await SELECT.one.from(Products).where({ ID });

    if (!product) {
      req.error(404, "Product not found");
    }

    const newPrice = product.price - (product.price * percentage / 100);

    await UPDATE(Products)
      .set({ price: newPrice })
      .where({ ID });

    return `Discount applied. New price is ${newPrice}`;

  });


  // 5️⃣ Custom Function: Get Total Products
  srv.on('getTotalProducts', async () => {

    const result = await SELECT.from(Products);
    return result.length;

  });

};