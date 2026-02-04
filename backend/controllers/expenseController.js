const Expense = require("../models/Expense");

exports.create = async (req, res) => {
  const expense = new Expense({ ...req.body, userId: req.user });
  await expense.save();
  res.json(expense);
};

exports.getAll = async (req, res) => {
  const { search, category } = req.query;

  let query = { userId: req.user };

  if (search) query.title = { $regex: search, $options: "i" };
  if (category) query.category = category;

  const expenses = await Expense.find(query).sort({ date: -1 });
  res.json(expenses);
};

exports.getOne = async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  res.json(expense);
};

exports.update = async (req, res) => {
  const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(expense);
};

exports.delete = async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};
