import fs from 'fs'
import path from 'node:path';
import { Player, SleeperUnit } from '../../shared/types'

const filesPath = path.join(__dirname, 'files');


export const writePlayersLocal = async (players: Record<string, Player>) => {
  const allPlayersString = JSON.stringify(players)
  if (!fs.existsSync(filesPath)) fs.mkdirSync(filesPath)
  fs.writeFileSync(`${filesPath}/players.json`, allPlayersString, 'utf8')
}

export const writeUnitsLocal = async (units: Record<string, SleeperUnit>) => {
  const allUnitsString = JSON.stringify(units)
  if (!fs.existsSync(filesPath)) fs.mkdirSync(filesPath)
  fs.writeFileSync(`${filesPath}/units.json`, allUnitsString, 'utf8')
}

export const readPlayersLocal = async (): Promise<Record<string, Player>> => {
  const readFile = await fs.promises.readFile(`${filesPath}/players.json`)
  return JSON.parse((readFile).toString())
}

export const readUnitsLocal = async (): Promise<Record<string, SleeperUnit>> => {
  const readFile = await fs.promises.readFile(`${filesPath}/units.json`)
  return JSON.parse((readFile).toString())
}