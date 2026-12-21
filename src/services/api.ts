import axios from 'axios'

export function createPublicApi(baseURL: string) {
  return axios.create({ baseURL, headers: { Accept: 'application/json' } })
}
