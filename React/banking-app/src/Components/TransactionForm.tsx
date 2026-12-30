import { useId, useRef, useState, type FormEvent } from 'react'

type TransactionFormProps = {
  onTransaction: (
    accountNumber: string,
    type: 'credit' | 'debit',
    amount: number
  ) => void
}

function TransactionForm({
  onTransaction,
}: TransactionFormProps) {
  const accountInputRef = useRef<HTMLInputElement>(null)
  const accountId = useId()
  const amountId = useId()
  const typeId = useId()

  // State for account number
  const [accountNumber, setAccountNumber] = useState('')

  // State for transaction amount
  const [amount, setAmount] = useState('')

  // State for transaction type
  const [type, setType] = useState<'credit' | 'debit'>('credit')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const transactionAmount = Number(amount)

    if (!accountNumber || transactionAmount <= 0) {
      alert('Please enter a valid account number and amount')
      return
    }

    // Send transaction details to Dashboard
    onTransaction(
      accountNumber,
      type,
      transactionAmount
    )

    // Clear the form
    setAccountNumber('')
    setAmount('')
    setType('credit')
    accountInputRef.current?.focus()
  }

  return (
    <div className="transaction-form">
      <h2>Make a Transaction</h2>

      <form onSubmit={handleSubmit}>

        {/* Account Number */}
        <div>
          <label htmlFor={accountId}>Account Number</label>

          <input
            id={accountId}
            ref={accountInputRef}
            type="text"
            placeholder="Enter account number"
            value={accountNumber}
            onChange={(e) =>
              setAccountNumber(e.target.value)
            }
          />
        </div>

        {/* Amount */}
        <div>
          <label htmlFor={amountId}>Amount</label>

          <input
            id={amountId}
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
          />
        </div>

        {/* Transaction Type */}
        <div>
          <label htmlFor={typeId}>Transaction Type</label>

          <select
            id={typeId}
            value={type}
            onChange={(e) =>
              setType(
                e.target.value as 'credit' | 'debit'
              )
            }
          >
            <option value="credit">Deposit / Credit</option>
            <option value="debit">Withdraw / Debit</option>
          </select>
        </div>

        <button type="submit">
          Submit Transaction
        </button>

      </form>
    </div>
  )
}

export default TransactionForm