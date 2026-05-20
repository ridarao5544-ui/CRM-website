
import Lead from "../models/Lead.js";
import { success, error, paginate } from "../utils/response.js";

export const getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, type, source, search } = req.query;
    const query = {};
    if (status) query.status = status;
    if (type)   query.type   = type;
    if (source) query.source = source;
    if (search) query.$text  = { $search: search };

    const [leads, total] = await Promise.all([
      Lead.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit)).populate("agent", "name").populate("property", "title"),
      Lead.countDocuments(query),
    ]);
    return success(res, paginate(leads, total, page, limit));
  } catch (err) { return error(res, err.message); }
};

export const getOne = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate("agent", "name phone").populate("property", "title area");
    if (!lead) return error(res, "Lead not found.", 404);
    return success(res, lead);
  } catch (err) { return error(res, err.message); }
};

export const create = async (req, res) => {
  try {
    const lead = await Lead.create({ ...req.body, agent: req.body.agentId || req.user._id });
    return success(res, lead, "Lead created.", 201);
  } catch (err) { return error(res, err.message); }
};

export const update = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate("agent", "name");
    if (!lead) return error(res, "Lead not found.", 404);
    return success(res, lead, "Lead updated.");
  } catch (err) { return error(res, err.message); }
};

export const updateStatus = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    return success(res, lead, `Status changed to ${req.body.status}.`);
  } catch (err) { return error(res, err.message); }
};

export const remove = async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    return success(res, null, "Lead deleted.");
  } catch (err) { return error(res, err.message); }
};

