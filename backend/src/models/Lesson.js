import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Lesson title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    content: {
      type: String,
      required: [true, 'Lesson content is required'],
      trim: true,
    },
    videoUrl: {
      type: String,
      default: null,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course is required'],
    },
    order: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number, // Duration in minutes
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
lessonSchema.index({ course: 1, order: 1 });

// Cascade delete progress when lesson is deleted
lessonSchema.pre('deleteOne', { document: true, query: false }, async function (next) {
  try {
    await mongoose.model('Progress').deleteMany({ lesson: this._id });
    next();
  } catch (error) {
    next(error);
  }
});

const Lesson = mongoose.model('Lesson', lessonSchema);

export default Lesson;
