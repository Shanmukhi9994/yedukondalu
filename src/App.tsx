import { useEffect, useState } from 'react'
import Splash from './components/Splash'
import AmbientBackdrop from './components/AmbientBackdrop'
import ScrollProgress from './components/ScrollProgress'
import Invitation from './Invitation'

export default function App() {
  const [opened, setOpened] = useState(() => window.location.hash === '#invitation')

  const handleOpen = () => {
    if (opened) return

    window.history.replaceState(null, '', '#invitation')
    setOpened(true)
  }


  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [opened])

  return (
    <div className="app">
      <AmbientBackdrop />
      {opened ? (
        <>
          <ScrollProgress />
          <Invitation />
        </>
      ) : (
        <Splash closing={false} onOpen={handleOpen} />
      )}
    </div>
  )
}
