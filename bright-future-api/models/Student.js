const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  dateOfBirth: {
    type: Date,
    required: true,
  },
  enrollmentDate: {
    type: Date,
    default: Date.now,
  },
  courses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
  }],
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
  department_id: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
  university_id: { type: mongoose.Schema.Types.ObjectId, ref: "University" },
  joining_date: { type: Date },
  enrollment_date: { type: Date },
  semester: { type: String },
  phone_number: { type: String },
  purchased_courses: {type:String},
});

studentSchema.methods.getFullName = function() {
  return `${this.firstName} ${this.lastName}`;
};

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;