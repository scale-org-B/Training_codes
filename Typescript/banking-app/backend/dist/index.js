"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const accountController_1 = require("./controllers/accountController");
const fundTransfer_service_1 = require("./services/fundTransfer.service");
const app = (0, express_1.default)();
const port = 3000;
app.use(express_1.default.json());
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});
app.get('/accounts', accountController_1.getAllAccounts);
app.post('/deposit', accountController_1.depositAmount);
app.post('/withdraw', accountController_1.withdrawAmount);
app.post('/transfer', (req, res) => {
    const result = (0, fundTransfer_service_1.transferFund)(req.body);
    result ? res.json(result) : res.status(400).send('Transfer failed');
});
app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map