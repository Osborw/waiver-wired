import React, { useState, useEffect } from 'react'
import Layout from '../components/MyLayout'
import { getCurrentNFLState, getLeague } from '../server/getIndex'
import { LeagueInfo, Roster } from '../../../shared/types'
import { TopPlayerReturn } from '../../../shared/api-types'
import { Players } from '../pages/players'
import { Rosters } from '../pages/rosters'
import { Trades } from '../pages/trades' 
import { Spinner } from '../components/Spinner'
import s from './league.module.scss'

export enum Page {
  PLAYERS,
  ROSTERS,
  TRADES,
}

export const League = () => {
  const [page, setPage] = useState<Page>(Page.PLAYERS)
  const [players, setPlayers] = useState<TopPlayerReturn[]>([])
  const [rosters, setRosters] = useState<Roster[]>([])
  const [week, setWeek] = useState<number>()
  // const [trades, setTrades] = useState<Trade[]>([])
  const [leagueInfo, setLeagueInfo] = useState<LeagueInfo>()
  const [ownerId, setOwnerId] = useState<string>()

  useEffect(() => {
    const init = async () => {
      const path = window.location.pathname
      const pathItems = path.split('/')

      //TODO: Check validity here
      const leagueId = pathItems[1]
      const userId = pathItems[2]

      //if there's no leagueId or userId, show some error
      if (leagueId && userId) {
        // TODO: Can we call this just once if we use some form of global state?
        const { week } = await getCurrentNFLState()
        setWeek(week)
        await getLeagueInfo(leagueId, userId, week)
      } else {
        alert('woah this league or user does not exist!')
      }
    }
    init()
  }, [])

  const getLeagueInfo = async (leagueId: string, userId: string, week: number) => {
    const ret = await getLeague(leagueId, userId, week)
    setPlayers(ret.players)
    setOwnerId(userId)
    setRosters(ret.rosters)
    setLeagueInfo(ret.league)
    // setTrades(ret.trades)
    const websiteTitle = document.getElementById('title')
    if (websiteTitle) websiteTitle.innerText = `${ret.league.leagueName} Waiver Wired`
  }

  return (
    <div className={s.league_info}>
      {leagueInfo && ownerId ? (
        <Layout leagueName={leagueInfo.leagueName} week={week} setPage={setPage}>
          {page === Page.PLAYERS && <Players players={players} leagueInfo={leagueInfo} ownerId={ownerId} />}
          {page === Page.ROSTERS && <Rosters rosters={rosters} />}
          {page === Page.TRADES && <Trades rosters={rosters} userId={ownerId} leagueRosterSpots={leagueInfo.rosterSpots} />}
        </Layout>
      ) : (
        <Spinner />
      )}
    </div>
  )
}
