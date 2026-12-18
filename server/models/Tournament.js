import mongoose from 'mongoose';

const tournamentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  game: { type: String, required: true, trim: true, maxlength: 60 },
  description: { type: String, default: '', maxlength: 1000 },
  format: { type: String, enum: ['Single Elimination', 'Double Elimination', 'Round Robin', 'Swiss'], default: 'Single Elimination' },
  maxTeams: { type: Number, required: true, min: 2, max: 256 },
  startDate: { type: Date, required: true },
  prizePool: { type: Number, default: 0, min: 0 },
  status: { type: String, enum: ['Upcoming', 'Registration Open', 'In Progress', 'Completed'], default: 'Registration Open' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

tournamentSchema.index({ startDate: 1, status: 1 });
export default mongoose.model('Tournament', tournamentSchema);
