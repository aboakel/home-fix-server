const express = require('express');
const {
  createRequest,
  getRequests,
  getRequestById,
  updateRequest,
  deleteRequest,
  advancedFilter,
  getRequestStats
} = require('../controllers/requestController');

const router = express.Router();

router.get('/stats/summary', getRequestStats);
router.get('/advanced/filter', advancedFilter);
router.post('/', createRequest);
router.get('/', getRequests);
router.get('/:id', getRequestById);
router.put('/:id', updateRequest);
router.delete('/:id', deleteRequest);

module.exports = router;
