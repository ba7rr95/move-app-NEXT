import mongoose from 'mongoose';

const MovieSchema = new mongoose.Schema(
  {
    sourceId: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required.'],
      trim: true,
    },
    overview: {
      type: String,
      required: [true, 'Description is required.'],
    },
    posterUrl: {
      type: String,
      required: [true, 'Poster URL is required.'],
    },
    vote_average: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },
    release_date: {
      type: String,
      default: '',
    },
    genres: [{ type: String }],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true },
);

export default mongoose.models.Movie || mongoose.model('Movie', MovieSchema);
