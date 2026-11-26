import { Typography } from '@mui/material'
import { useParams } from 'react-router-dom'

import UserView from '../components/UserView'
import { useUsers } from '../hooks/useUsers'

const UserPage = () => {
  const { id } = useParams()
  const { data: users, isPending } = useUsers()

  if (isPending) {
    return <Typography>loading user...</Typography>
  }

  const user = users?.find(u => u.id === id)
  if (!user) {
    return <Typography>user not found</Typography>
  }

  return <UserView user={user} />
}

export default UserPage
