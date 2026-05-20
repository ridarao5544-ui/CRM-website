
import mongoose from "mongoose";

const followupSchema = new mongoose.Schema(
  {
    title:  { type: String, required: true, trim: true },
    note:   { type: String },
    date:   { type: String, required: true },
    time:   { type: String, required: true },
    type:   { type: String, enum: ["CALL", "WHATSAPP", "EMAIL", "SITE_VISIT", "MEETING"], required: true },
    status: { type: String, enum: ["PENDING", "SCHEDULED", "OVERDUE", "DONE"], default: "PENDING" },
    lead:   { type: mongoose.Schema.Types.ObjectId, ref: "Lead", required: false },
    agent:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Followup", followupSchema);