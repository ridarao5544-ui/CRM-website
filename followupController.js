
import Followup from "../models/Followup.js";
import { success, error, paginate } from "../utils/response.js";

export const getAll = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, type } = req.query;
    const query = {};
    if (status) query.status = status;
    if (type)   query.type   = type;

    const [followups, total] = await Promise.all([
      Followup.find(query).sort({ date: 1 }).skip((page - 1) * limit).limit(Number(limit))
        .populate("lead",  "name phone")
        .populate("agent", "name"),
      Followup.countDocuments(query),
    ]);
    return success(res, paginate(followups, total, page, limit));
  } catch (err) { return error(res, err.message); }
};

export const getToday = async (req, res) => {
  try {
    const today     = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    const followups = await Followup.find({ date: today, status: { $ne: "DONE" } })
      .populate("lead", "name phone").sort({ time: 1 });
    return success(res, { count: followups.length, followups });
  } catch (err) { return error(res, err.message); }
};

export const getOne = async (req, res) => {
  try {
    const followup = await Followup.findById(req.params.id).populate("lead", "name phone status").populate("agent", "name");
    if (!followup) return error(res, "Follow-up not found.", 404);
    return success(res, followup);
  } catch (err) { return error(res, err.message); }
};

export const create = async (req, res) => {
  try {
    const followup = await Followup.create({ ...req.body, agent: req.user._id });
    return success(res, followup, "Follow-up scheduled.", 201);
  } catch (err) { return error(res, err.message); }
};

export const update = async (req, res) => {
  try {
    const followup = await Followup.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return success(res, followup, "Follow-up updated.");
  } catch (err) { return error(res, err.message); }
};

export const markDone = async (req, res) => {
  try {
    const followup = await Followup.findByIdAndUpdate(req.params.id, { status: "DONE" }, { new: true });
    return success(res, followup, "Marked as done.");
  } catch (err) { return error(res, err.message); }
};

export const remove = async (req, res) => {
  try {
    await Followup.findByIdAndDelete(req.params.id);
    return success(res, null, "Follow-up deleted.");
  } catch (err) { return error(res, err.message); }
};
