type Account = {
  accountNumber: string
  accountType: string
  balance: number
}

type AccountsProps = {
  accounts: Account[]
}

function Accounts({ accounts }: AccountsProps) {
  return (
    <div className="accounts">
      <h2>My Accounts</h2>

      {accounts.map((account) => (
        <div key={account.accountNumber}>
          <h3>{account.accountType}</h3>

          <p>
            Account Number: {account.accountNumber}
          </p>

          <p>
            Balance: ₹{account.balance}
          </p>
        </div>
      ))}
    </div>
  )
}

export default Accounts