import Accounts from '../Components/Accounts'

function AccountsPage() {
  const accounts = [
    {
      accountNumber: 'ABC1234',
      accountType: 'Savings Account',
      balance: 2500,
    },
    {
      accountNumber: 'DEF5678',
      accountType: 'Current Account',
      balance: 50000,
    },
  ]

  return (
    <div>
      <h1>Your Accounts</h1>

      <Accounts accounts={accounts} />
    </div>
  )
}

export default AccountsPage