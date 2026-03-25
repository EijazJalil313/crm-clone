// import axios from "axios"

// const BASE_URL = "http://localhost:4000"

// export const loginApi = async (email, password) => {
//   try {
//     const res = await axios.get(`${BASE_URL}/users`, {
//       params: {
//         email,
//         password,
//       },
//     })

//     const users = res.data

//     return users[0] || null
//   } catch (error) {
//     throw new Error("Login failed")
//   }
// }

import axios from "axios";

const BASE_URL = "http://localhost:4000"

export const loginApi = async (email, password) => {
    try {
        const res = await axios.post(`${BASE_URL}/users`, {
            params: {
                email,
                password
            },
        })
        const users = res.data;
        return users[0] || null
    } catch (error) {
        console.log(error);
    }
}