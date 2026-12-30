import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import PrivateRoute from './components/PrivateRoute';
import Login from './components/auth/Login'

function App() {

  return (
    <React.Fragment>
      <Router>
        <Routes>
          <Route path='/' element={<PrivateRoute publicPage />}>
            <Route path='/login' element={ <Login />}/>
          </Route>
        </Routes>
      </Router>
    </React.Fragment>
  )
}

export default App
