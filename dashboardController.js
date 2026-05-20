
import Property from "../models/Property.js";
import Lead     from "../models/Lead.js";
import Followup from "../models/Followup.js";
import { success, error } from "../utils/response.js";

export const getStats = async (req, res) => {
  try {
    const weekAgo  = new Date(Date.now() - 7  * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const [totalLeads, leadsThisWeek, activeProperties, closedDeals, dealsThisMonth, pendingFollowups, overdueFollowups] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ createdAt: { $gte: weekAgo } }),
      Property.countDocuments({ status: "AVAILABLE" }),
      Lead.countDocuments({ status: "CLOSED" }),
      Lead.countDocuments({ status: "CLOSED", updatedAt: { $gte: monthAgo } }),
      Followup.countDocuments({ status: { $in: ["PENDING", "SCHEDULED"] } }),
      Followup.countDocuments({ status: "OVERDUE" }),
    ]);

    return success(res, { totalLeads, leadsThisWeek, activeProperties, closedDeals, dealsThisMonth, pendingFollowups, overdueFollowups });
  } catch (err) { return error(res, err.message); }
};

export const getSummary = async (req, res) => {
  try {
    const [recentProperties, recentLeads, upcomingFollowups] = await Promise.all([
      Property.find().sort({ createdAt: -1 }).limit(3).populate("agent", "name"),
      Lead.find().sort({ createdAt: -1 }).limit(4).populate("agent", "name"),
      Followup.find({ status: { $in: ["PENDING", "SCHEDULED", "OVERDUE"] } }).sort({ date: 1 }).limit(3).populate("lead", "name"),
    ]);
    return success(res, { recentProperties, recentLeads, upcomingFollowups });
  } catch (err) { return error(res, err.message); }
};
