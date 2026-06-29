const Request = require('../models/Request');

const priorityRank = {
  urgent: 4,
  high: 3,
  medium: 2,
  low: 1
};

const buildFilter = (query) => {
  const filter = {};

  if (query.city) filter.city = new RegExp(query.city, 'i');
  if (query.status) filter.status = query.status;
  if (query.serviceType) filter.serviceType = query.serviceType;
  if (query.priority) filter.priority = query.priority;
  if (query.userId) filter.createdBy = query.userId;

  if (query.search) {
    filter.$or = [
      { customerName: new RegExp(query.search, 'i') },
      { description: new RegExp(query.search, 'i') },
      { address: new RegExp(query.search, 'i') }
    ];
  }

  return filter;
};

const getSort = (query) => {
  const order = query.order === 'asc' ? 1 : -1;

  if (query.sortBy === 'oldest') return { createdAt: 1 };
  if (query.sortBy === 'price') return { estimatedPrice: order };
  if (query.sortBy === 'status') return { status: order };

  return { createdAt: -1 };
};

// CREATE
const createRequest = async (req, res) => {
  const request = await Request.create(req.body);
  res.status(201).json({ message: 'Request created successfully', request });
};

// READ ALL + filters
const getRequests = async (req, res) => {
  const filter = buildFilter(req.query);
  const sort = getSort(req.query);

  let requests = await Request.find(filter).populate('createdBy', 'fullName email role').sort(sort);

  // Custom priority sorting, useful for the complex query requirement
  if (req.query.sortBy === 'priority') {
    const direction = req.query.order === 'asc' ? 1 : -1;
    requests = requests.sort((a, b) => direction * (priorityRank[a.priority] - priorityRank[b.priority]));
  }

  res.json({ count: requests.length, requests });
};

// READ ONE
const getRequestById = async (req, res) => {
  const request = await Request.findById(req.params.id).populate('createdBy', 'fullName email role');

  if (!request) {
    return res.status(404).json({ message: 'Request not found' });
  }

  res.json(request);
};

// UPDATE
const updateRequest = async (req, res) => {
  const request = await Request.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!request) {
    return res.status(404).json({ message: 'Request not found' });
  }

  res.json({ message: 'Request updated successfully', request });
};

// DELETE
const deleteRequest = async (req, res) => {
  const request = await Request.findByIdAndDelete(req.params.id);

  if (!request) {
    return res.status(404).json({ message: 'Request not found' });
  }

  res.json({ message: 'Request deleted successfully' });
};

// COMPLEX QUERY 1: city + status + service + priority + sorting
const advancedFilter = async (req, res) => {
  const filter = buildFilter(req.query);
  const sort = getSort(req.query);

  let requests = await Request.find(filter).sort(sort);

  if (req.query.sortBy === 'priority') {
    const direction = req.query.order === 'asc' ? 1 : -1;
    requests = requests.sort((a, b) => direction * (priorityRank[a.priority] - priorityRank[b.priority]));
  }

  res.json({
    message: 'Advanced filter result',
    appliedFilters: req.query,
    count: requests.length,
    requests
  });
};

// COMPLEX QUERY 2: statistics/grouping for dashboard
const getRequestStats = async (req, res) => {
  const byStatus = await Request.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);

  const byServiceType = await Request.aggregate([
    { $group: { _id: '$serviceType', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);

  const urgentOpen = await Request.find({ status: { $in: ['open', 'in_progress'] }, priority: 'urgent' })
    .sort({ createdAt: -1 })
    .limit(5);

  res.json({ byStatus, byServiceType, urgentOpen });
};

module.exports = {
  createRequest,
  getRequests,
  getRequestById,
  updateRequest,
  deleteRequest,
  advancedFilter,
  getRequestStats
};
