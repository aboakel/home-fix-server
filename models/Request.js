const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true
    },
    serviceType: {
      type: String,
      required: [true, 'Service type is required'],
      enum: ['plumbing', 'electricity', 'air_conditioning', 'painting', 'carpentry', 'other']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: 5
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'urgent'],
      default: 'medium'
    },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'completed', 'cancelled'],
      default: 'open'
    },
    imageUrl: {
      type: String,
      default: ''
    },
    assignedTechnician: {
      type: String,
      default: ''
    },
    estimatedPrice: {
      type: Number,
      default: 0,
      min: 0
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Request', requestSchema);
