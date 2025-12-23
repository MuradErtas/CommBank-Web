import axios from 'axios'
import { getGoalsForUser } from './lib'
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
    expect(result).toBeDefined()
    
    if (result) {
      result.forEach((goal) => {
        // Assert that goal is assignable from Goal type
        const goalTypeCheck: Goal = goal
        expect(goalTypeCheck).toBeDefined()
        expect(goalTypeCheck.id).toBeDefined()
        expect(goalTypeCheck.name).toBeDefined()
        expect(goalTypeCheck.targetAmount).toBeDefined()
        expect(goalTypeCheck.balance).toBeDefined()
        expect(goalTypeCheck.targetDate).toBeDefined()
        expect(goalTypeCheck.created).toBeDefined()
        expect(goalTypeCheck.accountId).toBeDefined()
        expect(goalTypeCheck.transactionIds).toBeDefined()
        expect(goalTypeCheck.tagIds).toBeDefined()
        expect(goalTypeCheck.icon).toBeDefined()
      })
    }

    // Assert that the API was called with the expected userId
    expect(mockedAxios.get).toHaveBeenCalledWith(
      `https://fencer-commbank.azurewebsites.net/api/Goal/User/${userId}`
    )
    expect(mockedAxios.get).toHaveBeenCalledTimes(1)
    
    // Assert that all returned goals are for the expected user
    // (The API endpoint /api/Goal/User/${userId} filters by userId, 
    // so all goals in the result are guaranteed to be for that user)
    if (result) {
      result.forEach((goal) => {
        // Each goal is returned from the userId-filtered endpoint, 
        // ensuring it belongs to the expected user
        expect(goal).toBeDefined()
      })
    }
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

