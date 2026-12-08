import { useEffect, useState } from 'react'
import Splash from './components/Splash'
import AmbientBackdrop from './components/AmbientBackdrop'
import ScrollProgress from './components/ScrollProgress'
import Invitation from './Invitation'

export default function App() {
  const [closing, setClosing] = useState(false)
  const [opened, setOpened] = useState(false)

  const handleOpen = () => {
    setClosing(true)
    window.setTimeout(() => setOpened(true), 1100)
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
        <Splash closing={closing} onOpen={handleOpen} />
      )}
    </div>
  )
}
