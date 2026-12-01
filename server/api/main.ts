import cors from '@fastify/cors'
import {
  getLeagueRules,
  getRosters,
  makeTopPlayers,
  getUserMetatdata,
  makePlayers,
  makeRosters,
} from './store'
import { LeagueReturn, TopPlayerReturn } from '../../shared/api-types'
import { readPlayers } from '../dbs/main'
import { LeagueInfo, TimeFrame } from '../../shared/types'
const fastify = require('fastify')({ logger: true })
require('dotenv').config({ path: '../.env' })

fastify.register(cors, {
  origin: true,
})

fastify.get(
  '/league/:leagueid/:userid/:week',
  async (request: any, reply: any): Promise<LeagueReturn | undefined> => {
    /**
     * TODO: This call should get a uuid value (perhaps with leagueId, userId)
     * So that, on any error, we can tell the user to send this UUID to me
     * and it's easier for me to look through the logs and find the error
     */
    console.log('--Call made from', request.hostname, '--')

    //TODO: Value sanitization/checking
    const leagueId = request.params.leagueid
    const week = request.params.week
    // const userId = request.params.userid

    // Make all network calls and form primitive objects
    // TODO: Maybe so we don't spam the sleeper api, we can send the league metadata from the frontend?
    try {
      const [
        sleeperRules,
        sleeperPlayers,
        sleeperRosters,
        sleeperUserMetadata,
      ] = await Promise.all([
        await getLeagueRules(leagueId),
        await readPlayers(),
        await getRosters(leagueId),
        await getUserMetatdata(leagueId),
      ])

      const {
        leagueName,
        leagueRosterSpots,
        leagueValidRosterPositions,
        leagueScoringSettings,
      } = sleeperRules

      const leagueInfo: LeagueInfo = {
        leagueId,
        leagueName,
        rosterSpots: leagueRosterSpots,
        validRosterPositions: leagueValidRosterPositions,
      }

      /*****************************
       * Form more complex objects *
       *****************************/

      const calculatedPlayers = await makePlayers({
        endWeek: week,
        players: sleeperPlayers,
        leagueScoringSettings: leagueScoringSettings,
        rosteredPlayers: sleeperRosters,
      })

      const playersReturn: TopPlayerReturn[] = []

      //topX YTD and topX 5weeks
      leagueValidRosterPositions.map((pos) => {
        //get topPlayers for season
        //get topPlayers for 5 weeks
        const topPlayers = makeTopPlayers({
          position: pos,
          players: calculatedPlayers,
          timeFrame: TimeFrame.Season,
        })
        const top5WeekPlayers = makeTopPlayers({
          position: pos,
          players: calculatedPlayers,
          timeFrame: TimeFrame.FiveWeek,
        })

        const positionsObject: TopPlayerReturn = {
          position: pos,
          topPlayers,
          top5WeekPlayers,
        }

        playersReturn.push(positionsObject)
      })

      //get rosters
      const rosters = await makeRosters({
        players: calculatedPlayers,
        leagueRosterSpots,
        leagueValidRosterPositions,
        sleeperUserMetadata,
      })

      //get trades
      // const trades = getTrades(rosters, leagueRosterSpots, userId)

      const ret: LeagueReturn = {
        players: playersReturn,
        league: leagueInfo,
        rosters,
      }

      reply.code(200)
      return ret
    } catch (err) {
      console.error('Error accessing the league, returning 500', err)
      reply.code(500)
    }
  },
)

const start = async () => {
  try {
    await fastify.listen({ port: 3001 })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()
