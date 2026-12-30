import {
  useDeferredValue,
  useId,
  useMemo,
  useState,
  useTransition,
  type ChangeEvent,
} from 'react'

type Transaction = {
  id: number
  accountNumber: string
  type: 'credit' | 'debit'
  amount: number
  date: string
}

type TransactionHistoryProps = {
  transactions: Transaction[]
}

function TransactionHistory({
  transactions,
}: TransactionHistoryProps) {
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)
  const [isPending, startTransition] = useTransition()
  const searchInputId = useId()

  const filteredTransactions = useMemo(() => {
    const query = deferredSearch.toLowerCase().trim()

    if (!query) {
      return transactions
    }

    return transactions.filter(
      (transaction) =>
        transaction.accountNumber.toLowerCase().includes(query) ||
        transaction.type.toLowerCase().includes(query)
    )
  }, [deferredSearch, transactions])

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value

    startTransition(() => {
      setSearch(value)
    })
  }

  return (
    <div className="transaction-history">
      <h2>Transaction History</h2>

      <div>
        <label htmlFor={searchInputId}>Search transactions</label>
        <input
          id={searchInputId}
          type="text"
          placeholder="Search by account or type"
          value={search}
          onChange={handleSearchChange}
        />
        {isPending && <p>Updating results...</p>}
      </div>

      {filteredTransactions.length === 0 ? (
        <p className="no-transactions">
          No matching transactions yet.
        </p>
      ) : (
        filteredTransactions.map((transaction) => (
          <div
            className={`transaction ${
              transaction.type === 'credit'
                ? 'credit'
                : 'debit'
            }`}
            key={transaction.id}
          >
            <div>
              <h3>
                {transaction.type === 'credit'
                  ? 'Credit'
                  : 'Debit'}
              </h3>

              <p>
                Account Number: {transaction.accountNumber}
              </p>
              <p>{transaction.date}</p>
            </div>

            <div className="transaction-amount">
              {transaction.type === 'credit' ? '+' : '-'}
              ₹{transaction.amount}
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default TransactionHistory