import { Provider } from 'react-redux'

import { store } from './state/store'
import { Posts } from './components/Posts'
import './App.scss'


function App() {

  return (
    <Provider store={store}>
      <Posts />
    </Provider>
  )
}

export default App
