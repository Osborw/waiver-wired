import fetch from 'node-fetch'

interface GetNFLStateReturn {
  week: number
  season: string
}

export const loadNFLState = async () => {
  const res = await fetch(`https://api.sleeper.app/v1/state/nfl`)
  const data: GetNFLStateReturn = await res.json()

  return { year: data.season, week: data.week }
}