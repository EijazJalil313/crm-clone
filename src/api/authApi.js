import axios from 'axios'

const BASE_URL = 'http://localhost:3000'
const client = axios.create({ baseURL: BASE_URL })



// export const loginApi = async (email, password) => {
//     try {
//         const res = await client.get('/users', { params: { email, password } })
//         const users = res.data
//         if (users && users.length) return users[0]
//         console.info('No user found; creating a new user in json-server for', email)
//         const createRes = await client.post('/users', { email, password, name: email.split('@')[0] || email })
//         return createRes.data
//     } catch (error) {
//         console.error('loginApi error:', error)
//         throw error
//     }
// }
export const loginApi = async (email, password) => {
  try {
    const res = await client.get('/users', { params: { email, password } })
    const users = res.data
    return users && users.length ? users[0] : null
  } catch (error) {
    console.error('loginApi error:', error)
    throw error
  }
}

export const signupApi = async (email, password, name) => {
  try {
    // prevent duplicate users with same email
    const existing = await client.get('/users', { params: { email } })
    if (existing.data && existing.data.length) {
      const err = new Error('User already exists')
      err.code = 'USER_EXISTS'
      throw err
    }
    const createRes = await client.post('/users', { email, password, name })
    return createRes.data
  } catch (error) {
    console.error('signupApi error:', error)
    throw error
  }
}