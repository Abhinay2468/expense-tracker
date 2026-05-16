const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let transactions = [];

app.get('/transactions', (req, res) => {
  res.json(transactions);
});

app.post('/transactions', (req, res) => {

  const transaction = {
    id: Date.now(),
    text: req.body.text,
    amount: req.body.amount
  };

  transactions.push(transaction);

  res.json(transaction);
});

app.delete('/transactions/:id', (req, res) => {

  transactions = transactions.filter(
    transaction =>
    transaction.id != req.params.id
  );

  res.json({
    message:'Deleted'
  });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});