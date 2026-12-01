import { getSocietyPeriods } from '../periods'

const time = (seconds: number) => ({ days: 0, hours: 0, minutes: 0, seconds })

describe('society periods', () => {
  it('waits for the relay block and all period constants', () => {
    expect(getSocietyPeriods(null, 4, 2, 10)).toBeNull()
    expect(getSocietyPeriods(0, 0, 2, 10)).toBeNull()
    expect(getSocietyPeriods(0, 4, 0, 10)).toBeNull()
    expect(getSocietyPeriods(0, 4, 2, 0)).toBeNull()
  })

  it('counts down voting in relay-chain time, including block zero', () => {
    expect(getSocietyPeriods(0, 4, 2, 10)).toMatchObject({
      isVoting: true,
      voting: { percentageDone: 0, time: time(24) }
    })
    expect(getSocietyPeriods(3, 4, 2, 10)).toMatchObject({
      isVoting: true,
      voting: { percentageDone: 75, time: time(6) }
    })
  })

  it('switches to claim at the voting boundary and resets on the next rotation', () => {
    expect(getSocietyPeriods(4, 4, 2, 10)).toMatchObject({
      isVoting: false,
      claim: { percentageDone: 0, time: time(12) }
    })
    expect(getSocietyPeriods(5, 4, 2, 10)).toMatchObject({
      isVoting: false,
      claim: { percentageDone: 50, time: time(6) }
    })
    expect(getSocietyPeriods(6, 4, 2, 10)).toMatchObject({
      isVoting: true,
      voting: { percentageDone: 0, time: time(24) }
    })
  })

  it('tracks the independent challenge period across its boundary', () => {
    expect(getSocietyPeriods(9, 4, 2, 10)?.challenge).toEqual({ percentageDone: 90, time: time(6) })
    expect(getSocietyPeriods(10, 4, 2, 10)?.challenge).toEqual({
      percentageDone: 0,
      time: { days: 0, hours: 0, minutes: 1, seconds: 0 }
    })
  })
})
