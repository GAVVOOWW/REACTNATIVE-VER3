import mongoose from "mongoose";


const MaterialOptionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    plank_2x12x10_cost: { type: Number, required: true }, // Cost for a 2"×12"×10ft plank
    plank_3x3x10_cost: { type: Number, required: true },  // Cost for a 3"×3"×10ft plank
  },
  { _id: false }
);

const ItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  cost: { type: Number, required: true },
  price: { type: Number, required: true },
  imageUrl: {
    type: [String],
    required: true,
  },
  category: [{ type: mongoose.Schema.Types.ObjectId, ref: "Category" }],
  stock: { type: Number, default: 0 },
  furnituretype: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "FurnitureType",
    required: true,
  },
  is_bestseller: { type: Boolean, default: false },

  /* Dimensional defaults (in feet) for reference */
  length: { type: Number, required: true },
  height: { type: Number, required: true },
  width: { type: Number, required: true },

  /* Track sales */
  sales: { type: Number, default: 0 },

  /* Package flag for bundled items */
  isPackage: { type: Boolean, default: false },

  /* Customisation support */
  is_customizable: { type: Boolean, default: false },
  is_customizable_price: { type: Number, default: 0 },
  customization_options: {
    labor_cost_per_day: { type: Number, default: 350 }, // PHP
    estimated_days: { type: Number, default: 7 },
    materials: { type: [MaterialOptionSchema], default: [] },
    profit_margin: { type: Number, default: 0.5 }, // 50%
    overhead_cost: { type: Number, default: 500 }, // PHP
  },

  status: {
    type: Number,
    default: 1, // 1 for active, 0 for inactive
  },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  embedding: {
    type: [Number],
  },
});


const Item = mongoose.model("Item", ItemSchema);

export default Item;