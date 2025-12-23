import axios from 'axios'
import { API_ROOT, getGoalsForUser } from './lib'
import { Goal } from './types'

jest.mock('axios')
const mockedAxios = axios as jest.Mocked<typeof axios>

describe('getGoalsForUser', () => {
  const userId = 'test-user-id'
  const mockGoals: Goal[] = [
    {
      id: 'goal-1',
      name: 'Test Goal 1',
      targetAmount: 1000,
      balance: 500,
      targetDate: new Date('2024-12-31'),
      created: new Date('2024-01-01'),
      accountId: 'account-1',
      transactionIds: [],
      tagIds: [],
      icon: '🎯',
    },
    {
      id: 'goal-2',
      name: 'Test Goal 2',
      targetAmount: 2000,
      balance: 1000,
      targetDate: new Date('2025-12-31'),
      created: new Date('2024-01-01'),
      accountId: 'account-2',
      transactionIds: [],
      tagIds: [],
      icon: null,
    },
  ]

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should return goals for user', async () => {
    // Arrange
    mockedAxios.get.mockResolvedValueOnce({
      data: mockGoals,
    })

    // Act
    const result = await getGoalsForUser(userId)

    // Assert
    expect(result).not.toBeNull()
    expect(result).toEqual(mockGoals)
    expect(result).toHaveLength(mockGoals.length)
    
    // Assert that each goal is assignable from Goal type
    result!.forEach((goal) => {
      const goalTypeCheck: Goal = goal
      expect(goalTypeCheck).toBeDefined()
      expect(typeof goalTypeCheck.id).toBe('string')
      expect(typeof goalTypeCheck.name).toBe('string')
      expect(typeof goalTypeCheck.targetAmount).toBe('number')
      expect(typeof goalTypeCheck.balance).toBe('number')
      expect(goalTypeCheck.targetDate).toBeInstanceOf(Date)
      expect(goalTypeCheck.created).toBeInstanceOf(Date)
      expect(typeof goalTypeCheck.accountId).toBe('string')
      expect(Array.isArray(goalTypeCheck.transactionIds)).toBe(true)
      expect(Array.isArray(goalTypeCheck.tagIds)).toBe(true)
      expect(goalTypeCheck.icon === null || typeof goalTypeCheck.icon === 'string').toBe(true)
    })

    // Assert that the API was called with the expected userId
    expect(mockedAxios.get).toHaveBeenCalledWith(
      `${API_ROOT}/api/Goal/User/${userId}`
    )
    expect(mockedAxios.get).toHaveBeenCalledTimes(1)
  })

  it('should return empty array when no goals exist', async () => {
    // Arrange
    mockedAxios.get.mockResolvedValueOnce({
      data: [],
    })

    // Act
    const result = await getGoalsForUser(userId)

    // Assert
    expect(result).not.toBeNull()
    expect(result).toEqual([])
    expect(result).toHaveLength(0)
  })

  it('should return null on error', async () => {
    // Arrange
    mockedAxios.get.mockRejectedValueOnce(new Error('Network error'))

    // Act
    const result = await getGoalsForUser(userId)

    // Assert
    expect(result).toBeNull()
  })
})

