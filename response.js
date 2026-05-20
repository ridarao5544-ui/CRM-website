
export const success = (res, data, message = "Success", statusCode = 200) =>
  res.status(statusCode).json({ success: true, message, data });

export const error = (res, message = "Something went wrong", statusCode = 500) =>
  res.status(statusCode).json({ success: false, message });

export const paginate = (data, total, page, limit) => ({
  data,
  pagination: {
    total,
    page:       Number(page),
    limit:      Number(limit),
    totalPages: Math.ceil(total / limit),
  },
});
