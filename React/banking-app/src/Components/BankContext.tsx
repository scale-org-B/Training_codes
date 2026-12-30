import {
  createContext,
  useContext,
  useDebugValue,
  useMemo,
  type ReactNode,
} from 'react'

type BankContextValue = {
  bankName: string
  branch: string
  currency: string
  supportEmail: string
}

const defaultBankContext: BankContextValue = {
  bankName: 'Banking App',
  branch: 'Main Branch',
  currency: '₹',
  supportEmail: 'support@bankingapp.com',
}

export const BankContext = createContext<BankContextValue>(defaultBankContext)

type BankProviderProps = {
  children: ReactNode
}

export function BankProvider({ children }: BankProviderProps) {
  const bankValue = useMemo<BankContextValue>(
    () => ({
      bankName: 'BlueStone Bank',
      branch: 'Downtown Branch',
      currency: '₹',
      supportEmail: 'support@bluestonebank.com',
    }),
    []
  )

  return <BankContext.Provider value={bankValue}>{children}</BankContext.Provider>
}

export const useBank = () => {
  const bank = useContext(BankContext)

  useDebugValue(bank, (value) => `${value.bankName} • ${value.branch}`)

  return bank
}

