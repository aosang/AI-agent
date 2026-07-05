// interface UserResponse {
//   tel: string
//   name: string
// }

import z from 'zod'

const UserResponseSchema = z.object({
  tel: z.string(),
  name: z.string()
})

type UserResponse = z.infer<typeof UserResponseSchema>

function fetchUser () {
  return fetch("http://localhost:3000")
  .then((res) => res.json())
  .then((data: UserResponse)=> UserResponseSchema.parse(data))
}

fetchUser().then(data => console.log(data))
