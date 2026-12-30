import type { Account } from '../models/account';
export interface FundTransferRequest {
    fromAccountId: number;
    toAccountId: number;
    amount: number;
}
export declare function transferFund(request: FundTransferRequest): Account | undefined;
//# sourceMappingURL=fundTransfer.service.d.ts.map