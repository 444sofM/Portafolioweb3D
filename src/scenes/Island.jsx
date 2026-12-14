import Terrain from '../components/Terrain.jsx'
import Water from '../components/Water.jsx'
import Decor from '../components/Decor.jsx'
import FlamingoFloat from '../components/FlamingoFloat.jsx'

export default function Island({ activeId, onSelect }) {
  return (
    <group>
      <Terrain />
      <Water />
      <FlamingoFloat />
      <Decor activeId={activeId} onSelect={onSelect} />
    </group>
  )
}