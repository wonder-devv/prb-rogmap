export type LeaderBoard = {
  topThree: NetworkUser[]
  myNetwork: NetworkUser[]
  totalNetwork: number
  totalUsers: number
}

export type NetworkUser = {
  rank: number
  totalNetwork: number
  vitalScore: number
  isLoggedInUser: boolean
}
