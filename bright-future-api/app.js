require('dotenv').config();
const express = require("express");
const bodyParser = require("body-parser");
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const connectDB = require('./config/database');
const userRoutes = require("./routes/userRoutes");
const scheduleRoutes = require("./routes/scheduleRoutes");
const todoRoutes = require("./routes/todoRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const universityRoutes = require("./routes/universityRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const entityCountRoutes = require("./routes/entityCountRoutes");
const mediaRoutes = require("./routes/mediaRoutes");
const countRoutes = require("./routes/countRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

app.use(bodyParser.json());

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api/users", userRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/todos", todoRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/universities", universityRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/entity-counts", entityCountRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/counts", countRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack || err);
  const status = err.status || 500;
  res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});