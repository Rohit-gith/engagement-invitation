import { useInviteStore } from './store/useInviteStore'
import Envelope from './components/Envelope'
import FallingPetals from './components/FallingPetals'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Couple from './components/Couple'
import RingCeremony from './components/RingCeremony'
import Events from './components/Events'
import Venue from './components/Venue'
import Footer from './components/Footer'
import MusicButton from './components/MusicButton'
import { SvgDefs } from './components/Ornaments'
import { RingDefs } from './components/Rings'
import { usePhotoProtection } from './hooks/usePhotoProtection'

export default function App() {
  const opened = useInviteStore((s) => s.opened)
  usePhotoProtection()

  return (
    <>
      <SvgDefs />
      <RingDefs />
      <FallingPetals />
      {!opened && <Envelope />}
      {opened && (
        <main className="relative z-10 animate-fadeUp">
          <Hero />
          <Countdown />
          <Couple />
          <RingCeremony />
          <Events />
          <Venue />
          <Footer />
        </main>
      )}
      {opened && <MusicButton />}
    </>
  )
}
