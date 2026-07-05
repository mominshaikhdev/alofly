import mongoose, { Schema } from 'mongoose';

const eSIMSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  flag: {
    type: String,
    required: true,
  },
  iccid: {
    type: String,
    required: true,
    unique: true,
  },
  status: {
    type: String,
    enum: ['active', 'expired'],
    default: 'active',
  },
  dataLimit: {
    type: Number, 
    required: true,
  },
  dataUsed: {
    type: Number, 
    default: 0.0,
  },
  expiryDate: {
    type: Date,
    required: true,
  },
  qrCode: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
});

export default mongoose.models.eSIM || mongoose.model('eSIM', eSIMSchema);
