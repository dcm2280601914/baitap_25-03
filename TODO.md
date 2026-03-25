# TODO: Implement Inventory Feature

- [x] 1. Create schemas/inventory.js (schema + model)
- [x] 2. Edit schemas/products.js (add post('save') hook to auto-create Inventory)
- [x] 3. Create controllers/inventory.js (getAll, getById, addStock, removeStock, reservation, sold funcs)
- [x] 4. Create routes/inventory.js (GET /, /:id, POST /add_stock etc.)
- [x] 5. Edit app.js (app.use('/api/v1/inventories', inventoryRouter))
- [ ] 6. Test: Create product → check inventory auto-created, test all APIs
- [ ] 7. Create Inventory_API_Demo.docx with Postman screenshots
- [ ] 8. Git: branch blackboxai/inventory, commit, PR

Current: Starting step 1.
