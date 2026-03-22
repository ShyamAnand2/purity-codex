// server/models/Page.js
const mongoose = require('mongoose');

const PageSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: String,
    kind: {
      type: String,
      enum: ['character', 'faction', 'location', 'lore', 'symbol', 'thread'],
    },
    summary: String,
    tags: [String],
    sections: mongoose.Schema.Types.Mixed, // stores the nested object from the original data
  },
  { timestamps: true } // adds createdAt/updatedAt automatically
);

module.exports = mongoose.model('Page', PageSchema);
