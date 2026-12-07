import { randomUUID as nodeRandomUUID } from 'crypto'

export const randomUUID = jest.fn(() => nodeRandomUUID())
