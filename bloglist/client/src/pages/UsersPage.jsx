import { Typography } from '@mui/material'

import UserList from '../components/UserList'
import { useUsers } from '../hooks/useUsers'

const UsersPage = () => {
  const { data: users, isPending, isError } = useUsers()

  if (isPending) {
    return <Typography>loading users...</Typography>
  }
  if (isError) {
    return <Typography>user service not available</Typography>
  }

  return <UserList users={users} />
}

export default UsersPage
