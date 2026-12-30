import express from 'express';
import { getAllAccounts, depositAmount, withdrawAmount } from './controllers/accountController';
import { transferFund } from './services/fundTransfer.service';

const app = express();
const port = 3000;

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});

app.get('/accounts', getAllAccounts);
app.post('/deposit', depositAmount);
app.post('/withdraw', withdrawAmount);
app.post('/transfer', (req, res) => {
  const result = transferFund(req.body);
  result ? res.json(result) : res.status(400).send('Transfer failed');
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});