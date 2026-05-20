
import Lead from "../models/Lead.js";
import { success, error } from "../utils/response.js";

const STAGES = ["NEW", "CONTACTED", "SITE_VISIT", "NEGOTIATION", "CLOSED"];

export const getPipeline = async (req, res) => {
  try {
    const leads = await Lead.find({ status: { $in: STAGES } })
      .sort({ updatedAt: -1 })
      .populate("agent", "name")
      .populate("property", "title area");

    const grouped = STAGES.reduce((acc, stage) => {
      acc[stage] = leads.filter((l) => l.status === stage);
      return acc;
    }, {});

    return success(res, grouped);
  } catch (err) { return error(res, err.message); }
};

export const moveLead = async (req, res) => {
  try {
    const { toStage } = req.body;
    if (!STAGES.includes(toStage)) return error(res, "Invalid stage.", 400);
    const lead = await Lead.findByIdAndUpdate(req.params.leadId, { status: toStage }, { new: true });
    return success(res, lead, `Moved to ${toStage}.`);
  } catch (err) { return error(res, err.message); }
};

export const getPipelineStats = async (req, res) => {
  try {
    const stats = await Lead.aggregate([
      { $match: { status: { $in: STAGES } } },
      { $group: { _id: "$status", count: { $sum: 1 }, totalBudget: { $sum: "$budget" } } },
    ]);
    return success(res, stats);
  } catch (err) { return error(res, err.message); }
};
