import { LeagueReturn } from '../../../shared/api-types'

export const getLeague = async (leagueId: string, userId: string, week: number) => {
  const res = await fetch(`/api/league/${leagueId}/${userId}/${week}`)
  const data: LeagueReturn = await res.json()
  return data
}

interface GetNFLStateReturn {
  week: number
  display_week: number
  season: string
}

export const getCurrentNFLState = async () => {
  const res = await fetch(`https://api.sleeper.app/v1/state/nfl`)
  const data: GetNFLStateReturn = await res.json()

  return { year: data.season, week: data.display_week }
}

interface GetLeaguesByUserIdReturn {
  league_id: string
  name: string
  avatar: string
}

export interface LeagueInfo {
  leagueId: string
  name: string
  avatar: string
}

export const getLeaguesByUserId = async (userId: string, year: string): Promise<LeagueInfo[]> => {
  const res = await fetch(`https://api.sleeper.app/v1/user/${userId}/leagues/nfl/${year}`)
  const data: GetLeaguesByUserIdReturn[] = await res.json()

  const leagues: LeagueInfo[] = data.map((league) => ({
    leagueId: league.league_id,
    name: league.name,
    avatar: league.avatar,
  }))

  return leagues
}

interface GetUserFromSleeperReturn {
  display_name: string
  user_id: string
}

export const getUserIdByUsername = async (username: string) => {
  const res = await fetch(`https://api.sleeper.app/v1/user/${username}`)
  const data: GetUserFromSleeperReturn = await res.json()
  const userId = data?.user_id
  return userId
}
