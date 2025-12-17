import express from "express";
import { query } from "express-validator";

const app = express();

app.use(express.json());

const loggingMiddleware = (req, res, next) => {
  console.log(`${req.method} - ${req.url}`);
  next();
};

const resolveIndexByUserId = (req, res, next) => {
  const {
    params: { id },
  } = req;
  const parsedId = parseInt(id);
  if (isNaN(parsedId)) return res.sendStatus(400);

  const findUserIndex = mockUsers.findIndex((user) => user.id === parsedId);

  if (findUserIndex === -1) return res.sendStatus(404);
  req.findUserIndex = findUserIndex;
  next();
};

app.use(loggingMiddleware);

const PORT = process.env.PORT || 3000;

const mockUsers = [
  {
    id: 1,
    username: "anson",
    displayName: "Anson",
  },
  {
    id: 2,
    username: "his",
    displayName: "His",
  },
  {
    id: 3,
    username: "oliver",
    displayName: "Oliv",
  },
  {
    id: 4,
    username: "adam",
    displayName: "Adam",
  },
  {
    id: 5,
    username: "tina",
    displayName: "Tina",
  },
  {
    id: 6,
    username: "henry",
    displayName: "Henry",
  },
  {
    id: 7,
    username: "marilyn",
    displayName: "Marilyn",
  },
  {
    id: 8,
    username: "jack",
    displayName: "Jack",
  },
  {
    id: 9,
    username: "jason",
    displayName: "Jason",
  },
];

app.get("/", (req, res) => {
  res.status(201).send({ msg: "Hello" });
});

app.get("/api/users", (req, res) => {
  const { filter, value } = req.query;

  if (filter && value)
    return res.send(mockUsers.filter((user) => user[filter].includes(value)));

  return res.send(mockUsers);
});

app.post("/api/users", (req, res) => {
  const body = req.body;
  const newUser = { id: mockUsers.length + 1, ...body };
  mockUsers.push(newUser);
  console.log(mockUsers);
  return res.status(201).send(newUser);
});

app.get("/api/users/:id", resolveIndexByUserId, (req, res) => {
  const { findUserIndex } = req;
  const findUser = mockUsers[findUserIndex];
  if (!findUser) return res.sendStatus(404);
  return res.send(findUser);
});

app.get("/api/products", (req, res) => {
  res.send([{ id: 123, name: "Chicken Breast", price: 12.99 }]);
});

app.put("/api/users/:id", resolveIndexByUserId, (req, res) => {
  const { body, findUserIndex } = req;
  mockUsers[findUserIndex] = {
    id: mockUsers[findUserIndex].id,
    ...body,
  };
  return res.sendStatus(200);
});

app.patch("/api/users/:id", resolveIndexByUserId, (req, res) => {
  const { body, findUserIndex } = req;
  mockUsers[findUserIndex] = {
    ...mockUsers[findUserIndex],
    ...body,
  };
  return res.sendStatus(200);
});

app.delete("/api/users/:id", resolveIndexByUserId, (req, res) => {
  const { findUserIndex } = req;
  mockUsers.splice(findUserIndex, 1);
  return res.sendStatus(200);
});

app.listen(PORT, () => {
  console.log(`Listening on Port ${PORT} ...`);
});
