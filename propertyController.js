
import Property from "../models/Property.js";
import { success, error, paginate } from "../utils/response.js";

export const getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, type, search } = req.query;
    const query = {};
    if (status) query.status = status;
    if (type)   query.type   = type;
    if (search) query.$text  = { $search: search };

    const [properties, total] = await Promise.all([
      Property.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit)).populate("agent", "name phone"),
      Property.countDocuments(query),
    ]);
    return success(res, paginate(properties, total, page, limit));
  } catch (err) { return error(res, err.message); }
};

export const getOne = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate("agent", "name phone email");
    if (!property) return error(res, "Property not found.", 404);
    return success(res, property);
  } catch (err) { return error(res, err.message); }
};

export const create = async (req, res) => {
  try {
    const property = await Property.create({ ...req.body, agent: req.body.agentId || req.user._id });
    return success(res, property, "Property created.", 201);
  } catch (err) { return error(res, err.message); }
};

export const update = async (req, res) => {
  try {
    const property = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate("agent", "name");
    if (!property) return error(res, "Property not found.", 404);
    return success(res, property, "Property updated.");
  } catch (err) { return error(res, err.message); }
};

export const remove = async (req, res) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    return success(res, null, "Property deleted.");
  } catch (err) { return error(res, err.message); }
};

export const uploadImages = async (req, res) => {
  try {
    if (!req.files?.length) return error(res, "No images provided.", 400);
    const urls      = req.files.map((f) => f.path);
    const property  = await Property.findByIdAndUpdate(req.params.id, { $push: { images: { $each: urls } } }, { new: true });
    return success(res, property, "Images uploaded.");
  } catch (err) { return error(res, err.message); }
};
