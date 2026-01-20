const mongoose = require("mongoose");

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/schoolDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("Connected to MongoDB: schoolDB"))
.catch(err => console.error(err));

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  class: String,
  grade: {
    type: String,
    default: "A"
  }
});

const Student = mongoose.model("Student", studentSchema);
async function createStudents() {
  await Student.insertMany([
    { name: "Alice", age: 14, class: "8th", grade: "A" },
    { name: "Bob", age: 15, class: "9th", grade: "B" },
    { name: "Charlie", age: 13, class: "7th" } // grade defaults to "A"
  ]);
  console.log("Students inserted");
}

async function getAllStudents() {
  const students = await Student.find();
  console.log("All Students:", students);
}

async function updateStudentGrade() {
  const result = await Student.updateOne(
    { name: "Bob" },
    { $set: { grade: "A+" } }
  );
  console.log("Update Result:", result);
}

async function deleteStudent() {
  const result = await Student.deleteOne({ name: "Charlie" });
  console.log("Delete Result:", result);
}

async function runCRUD() {
  await createStudents();
  await getAllStudents();
  await updateStudentGrade();
  await deleteStudent();
  await getAllStudents();

  mongoose.connection.close();
}

runCRUD();
