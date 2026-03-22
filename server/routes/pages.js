// server/routes/pages.js
const express = require('express');
const router = express.Router();
const Page = require('../models/Page');

// GET all pages (optional filter by kind)
router.get('/', async (req, res) => {
  try {
    const filter = req.query.kind ? { kind: req.query.kind } : {};
    const pages = await Page.find(filter);
    res.json(pages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single page by its custom `id`
router.get('/:id', async (req, res) => {
  try {
    const page = await Page.findOne({ id: req.params.id });
    if (!page) return res.status(404).json({ error: 'Page not found' });
    res.json(page);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST – create a new page (useful for admin/seeding)
router.post('/', async (req, res) => {
  try {
    const page = new Page(req.body);
    await page.save();
    res.status(201).json(page);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT – update existing page
router.put('/:id', async (req, res) => {
  try {
    const page = await Page.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!page) return res.status(404).json({ error: 'Page not found' });
    res.json(page);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// DELETE – remove a page
router.delete('/:id', async (req, res) => {
  try {
    const page = await Page.findOneAndDelete({ id: req.params.id });
    if (!page) return res.status(404).json({ error: 'Page not found' });
    res.json({ message: 'Page deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
