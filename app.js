import express from "express";
import employeeRouter from "#api/employeesAPI";
const app = express();
export default app;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.use("/employees", employeeRouter);

app.use((error, request, response, next) => {
  response.status(500).send('Sorry! Something went wrong.');
});
