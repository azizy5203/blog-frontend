import './App.css'
import {useUsersControllerFindAll} from "./api/generated/users/users"

function App() {
const {data,isLoading,error} = useUsersControllerFindAll()
  return (
    <>
    {isLoading && <div>Loading...</div>}
    {error && <div>Error...</div>}
      {data?.data.users.map((user) => <div>{user}</div>)}
    </>
  )
}

export default App
