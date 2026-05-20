
import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    phone:       { type: String, required: true, trim: true },
    budget:      { type: Number, required: true },
    budgetLabel: { type: String, required: true },
    type:        { type: String, enum: ["BUY", "RENT"], required: true },
    source:      { type: String, enum: ["WHATSAPP", "FACEBOOK", "WEBSITE", "REFERRAL", "WALK_IN"], required: true },
    status:      { type: String, enum: ["NEW", "CONTACTED", "INTERESTED", "SITE_VISIT", "NEGOTIATION", "CLOSED", "LOST"], default: "NEW" },
    area:        { type: String },
    notes:       { type: String },
    agent:       { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    property:    { type: mongoose.Schema.Types.ObjectId, ref: "Property" },
  },
  { timestamps: true }
);

leadSchema.index({ name: "text", phone: "text", area: "text" });

export default mongoose.model("Lead", leadSchema);
