import { useEffect, useState } from 'react'
import Header from './components/Header'
import Search from './components/Search'
import Users from './components/Users'
import axios from 'axios'

import { Trefoil } from 'ldrs/react'
import 'ldrs/react/Trefoil.css'

const App = () => {
  const [users, setUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const searchUser = (keyboard: string) => {
    setLoading(true);
    axios.get(`https://api.github.com/search/users?q=${keyboard}`)
      .then(res => {

        setUsers(res.data.items);
        setLoading(false);
      })
  };



  return (
    <>
      <Header />
      <Search sendKeyboard={searchUser} />
      {
        loading ? (
          <div className='d-flex align-items-center justify-content-center mt-5' style={{marginTop: "200px"}} >

            <Trefoil
              size="150"
              stroke="4"
              strokeLength="0.15"
              bgOpacity="0.1"
              speed="1.4"
              color="white"
            />

          </div>
        ) : (
          <Users sendUsers={users} />
        )
      }
    </>
  )
}

export default App
