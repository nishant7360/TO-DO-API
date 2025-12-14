const express = require("express");
const morgan = require("morgan");
const userRouter = require("./routes/userRoute.js");
const taskRouter = require("./routes/taskRouter.js");
const globalErrorHandler = require("./controllers/errorController.js");
const app = express();
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/v1/users", userRouter);
app.use("/api/v1/tasks", taskRouter);

app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} in the server`, 404));
});

app.use(globalErrorHandler);

module.exports = app;
