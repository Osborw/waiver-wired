import { loadNFLState } from './load-nfl-state'
import { loadPlayers } from './load-players'
import { loadWeeklyStats } from './load-weekly'
import dotenv from 'dotenv'

dotenv.config({ path: '../.env' })

const main = async () => {

    const currentNFLState = await loadNFLState()

    await loadPlayers()
    await loadWeeklyStats(currentNFLState.week, currentNFLState.year)
}

main()