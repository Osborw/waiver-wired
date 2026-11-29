import { Player, SleeperUnit } from "../../shared/types"
import { readPlayersLocal, readUnitsLocal, writePlayersLocal, writeUnitsLocal } from "./local"

export const writePlayers = (players: Record<string, Player>) => {
  writePlayersLocal(players)
}

export const writeUnits = (units: Record<string, SleeperUnit>) => {
  writeUnitsLocal(units)
}

export const readPlayers = async (): Promise<Record<string, Player>> => {
  return await readPlayersLocal()
}

export const readUnits = async (): Promise<Record<string, SleeperUnit>> => {
  return await readUnitsLocal()
}