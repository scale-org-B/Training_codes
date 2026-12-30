import type { Account } from "../models/account";
export declare function getAccounts(): Account[];
export declare function getAccount(id: number): Account | undefined;
export declare function deposit(id: number, amount: number): Account | undefined;
export declare function withdraw(id: number, amount: number): Account | undefined;
//# sourceMappingURL=accountService.d.ts.map