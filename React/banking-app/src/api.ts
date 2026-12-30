export type ApiAccount = {
  id: string
  accountNumber: string
  accountType: string
  balance: number
}

export async function fetchAccounts(): Promise<ApiAccount[]> {
  const response = await fetch(
    'http://localhost:3001/accounts'
  )

  if (!response.ok) {
    throw new Error(
      `Failed to fetch accounts: ${response.status}`
    )
  }

  return response.json()
}