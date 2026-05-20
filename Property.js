
import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title:      { type: String, required: true, trim: true },
    location:   { type: String, required: true },
    area:       { type: String, required: true },
    city:       { type: String, default: "Lahore" },
    type:       { type: String, enum: ["VILLA", "APARTMENT", "PLOT", "COMMERCIAL"], required: true },
    status:     { type: String, enum: ["AVAILABLE", "RENTED", "SOLD"], default: "AVAILABLE" },
    price:      { type: Number, required: true },
    priceLabel: { type: String, required: true },
    beds:       { type: Number, default: 0 },
    baths:      { type: Number, default: 0 },
    size:       { type: String },
    images:     [{ type: String }],
    agent:      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

propertySchema.index({ title: "text", area: "text", location: "text" });

export default mongoose.model("Property", propertySchema);
