import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Course description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Instructor is required'],
    },
    thumbnail: {
      type: String,
      default: null,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for lessons count
courseSchema.virtual('lessonsCount', {
  ref: 'Lesson',
  localField: '_id',
  foreignField: 'course',
  count: true,
});

// Virtual for enrollments count
courseSchema.virtual('enrollmentsCount', {
  ref: 'Enrollment',
  localField: '_id',
  foreignField: 'course',
  count: true,
});

// Index for faster queries
courseSchema.index({ title: 'text', description: 'text' });
courseSchema.index({ instructor: 1 });

// Cascade delete lessons when course is deleted
courseSchema.pre('deleteOne', { document: true, query: false }, async function (next) {
  try {
    await mongoose.model('Lesson').deleteMany({ course: this._id });
    await mongoose.model('Enrollment').deleteMany({ course: this._id });
    await mongoose.model('Progress').deleteMany({ course: this._id });
    next();
  } catch (error) {
    next(error);
  }
});

const Course = mongoose.model('Course', courseSchema);

export default Course;
