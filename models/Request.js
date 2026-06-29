const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    city: {
      type: String,
      required: true,
      trim: true
    },
    address: {
      type: String,
      required: true,
      trim: true
    },
    serviceType: {
      type: String,
      required: true,
      enum: [
        'plumbing',
        'electricity',
        'electric',
        'air_conditioning',
        'cleaning',
        'maintenance',
        'painting',
        'carpentry',
        'other'
      ]
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 5
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'normal', 'high', 'urgent'],
      default: 'medium'
    },
    status: {
      type: String,
      enum: ['open', 'pending', 'in_progress', 'completed', 'cancelled'],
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
      default: 0
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Request', requestSchema);
