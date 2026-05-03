import mongoose from 'mongoose';

const MovieSnapshotSchema = new mongoose.Schema(
  {
    movieId: { type: String, required: true },
    sourceId: { type: String },
    title: { type: String, required: true },
    overview: { type: String, default: '' },
    posterUrl: { type: String, default: '' },
    vote_average: { type: Number, default: 0 },
    release_date: { type: String, default: '' },
    genres: [{ type: String }],
  },
  { _id: false },
);

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      maxlength: [80, 'Name cannot exceed 80 characters.'],
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address.'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password is required.'],
      select: false,
    },
    favorites: [MovieSnapshotSchema],
    watchlist: [MovieSnapshotSchema],
  },
  { timestamps: true },
);

export default mongoose.models.User || mongoose.model('User', UserSchema);
