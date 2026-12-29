import { randomUUID } from 'expo-crypto'

import { walletId } from '../../src/constants'
import { secretForPIN } from '../../src/services/keychain'

const hashPIN = jest.fn(async (PIN: string, salt: string) => `${PIN}:${salt}`)

describe('secretForPIN', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('generates the salt with expo-crypto when none is given', async () => {
    const secret = await secretForPIN('123456', hashPIN)

    expect(randomUUID).toHaveBeenCalledTimes(1)
    expect(secret.salt).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    expect(secret).toEqual({ id: walletId, key: `123456:${secret.salt}`, salt: secret.salt })
  })

  it('keeps the given salt', async () => {
    const secret = await secretForPIN('123456', hashPIN, 'existing-salt')

    expect(randomUUID).not.toHaveBeenCalled()
    expect(secret.salt).toBe('existing-salt')
    expect(hashPIN).toHaveBeenCalledWith('123456', 'existing-salt')
  })
})
