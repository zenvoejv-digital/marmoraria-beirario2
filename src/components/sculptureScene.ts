import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export interface SlabInput {
  slug: string
  name: string
  texture: string
  /** 0 = polido brilhante, 1 = fosco */
  matte: number
}

export interface SculptureApi {
  setProgress: (p: number) => void
  setActive: (on: boolean) => void
  dispose: () => void
}

const damp = (a: number, b: number, lambda: number, dt: number) => THREE.MathUtils.lerp(a, b, 1 - Math.exp(-lambda * dt))
const ease = (t: number) => t * t * (3 - 2 * t)

/**
 * Escultura de chapas em espiral. O progresso de rolagem (0–1) controla rotação,
 * deslocamento vertical, câmera e luz; tudo é amortecido para um movimento contínuo e leve.
 */
export function createSculpture(
  container: HTMLElement,
  slabs: SlabInput[],
  opts: { mobile: boolean; onFacing?: (index: number) => void; onReady?: () => void },
): SculptureApi {
  const renderer = new THREE.WebGLRenderer({ antialias: !opts.mobile, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.mobile ? 1.5 : 1.75))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.setClearColor(0x000000, 0)
  container.appendChild(renderer.domElement)
  renderer.domElement.style.cssText = 'width:100%;height:100%;display:block'

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTex
  scene.environmentIntensity = 0.42

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60)

  // luzes: chave quente, contorno frio, preenchimento mínimo
  const key = new THREE.DirectionalLight(0xfff0dc, 2.4)
  const rim = new THREE.DirectionalLight(0xc9d2e0, 1.3)
  rim.position.set(-4, 2, -6)
  const fill = new THREE.HemisphereLight(0xede8df, 0x161614, 0.35)
  scene.add(key, rim, fill)

  const sculpture = new THREE.Group()
  const ring = new THREE.Group()
  sculpture.add(ring)
  scene.add(sculpture)

  const loader = new THREE.TextureLoader()
  const maxAniso = renderer.capabilities.getMaxAnisotropy()
  const geo = new RoundedBoxGeometry(1.9, 1.1, 0.05, opts.mobile ? 2 : 4, 0.012)
  const N = slabs.length
  const R = 2.05
  const meshes: THREE.Mesh[] = []
  const disposables: { dispose: () => void }[] = [geo, envTex, pmrem]
  let loaded = 0

  slabs.forEach((s, i) => {
    const tex = loader.load(s.texture, () => {
      loaded++
      if (loaded === N) opts.onReady?.()
    })
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = maxAniso
    const face = new THREE.MeshPhysicalMaterial({
      map: tex,
      roughness: THREE.MathUtils.lerp(0.22, 0.62, s.matte),
      metalness: 0,
      clearcoat: THREE.MathUtils.lerp(0.85, 0.05, s.matte),
      clearcoatRoughness: THREE.MathUtils.lerp(0.12, 0.5, s.matte),
    })
    const edge = new THREE.MeshStandardMaterial({ map: tex, color: 0xb9b2a6, roughness: 0.55 })
    disposables.push(tex, face, edge)
    // ordem das faces do box: +x, -x, +y, -y, +z (frente), -z (verso)
    const mesh = new THREE.Mesh(geo, [edge, edge, edge, edge, face, face])
    const a = (i / N) * Math.PI * 2
    mesh.position.set(Math.sin(a) * R, (i - (N - 1) / 2) * 0.36, Math.cos(a) * R)
    mesh.rotation.set(-0.04 + Math.sin(i * 1.7) * 0.05, a, Math.sin(i * 2.3) * 0.07)
    mesh.userData.baseY = mesh.position.y
    mesh.userData.phase = i * 0.9
    ring.add(mesh)
    meshes.push(mesh)
  })

  // estado amortecido
  const target = { p: 0 }
  const cur = { p: 0 }
  let width = 1
  let height = 1
  let shift = 0
  let distance = 9

  const resize = () => {
    width = container.clientWidth || window.innerWidth
    height = container.clientHeight || window.innerHeight
    renderer.setSize(width, height, false)
    const aspect = width / height
    camera.aspect = aspect
    // desloca a projeção (não a câmera): a peça fica à direita, ainda vista de frente
    shift = aspect > 1.25 ? 0.17 : 0
    if (shift) camera.setViewOffset(width, height, -width * shift, 0, width, height)
    else camera.clearViewOffset()
    camera.updateProjectionMatrix()
    distance = aspect < 0.8 ? 17 : aspect < 1.25 ? 15 : 14
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(container)

  const timer = new THREE.Timer()
  const tmp = new THREE.Vector3()
  const camDir = new THREE.Vector3()
  const quat = new THREE.Quaternion()
  let facing = -1
  let raf = 0
  let active = false

  const frame = (now?: number) => {
    raf = requestAnimationFrame(frame)
    timer.update(now)
    const dt = Math.min(timer.getDelta(), 0.05)
    const t = timer.getElapsed()
    cur.p = damp(cur.p, target.p, 3.2, dt)
    const p = cur.p

    // rotação lenta: pouco menos de uma volta ao longo de toda a seção
    ring.rotation.y = -p * Math.PI * 1.75 + t * 0.025
    sculpture.position.set(0, THREE.MathUtils.lerp(0.9, -0.9, p), 0)
    sculpture.rotation.x = THREE.MathUtils.lerp(0.16, -0.1, ease(p))
    sculpture.rotation.z = THREE.MathUtils.lerp(-0.06, 0.05, p)

    // respiração mínima de cada chapa
    meshes.forEach((m) => {
      m.position.y = m.userData.baseY + Math.sin(t * 0.45 + m.userData.phase) * 0.018
    })

    // câmera: aproximação suave no meio do percurso
    const dolly = Math.sin(p * Math.PI)
    camera.position.set(
      Math.sin(p * Math.PI * 0.8) * 0.5,
      THREE.MathUtils.lerp(1.8, -0.9, p),
      distance - dolly * 2.2,
    )
    camera.lookAt(0, THREE.MathUtils.lerp(0.3, -0.3, p) + sculpture.position.y * 0.4, 0)

    // a luz principal percorre a peça, valorizando os veios
    const la = -0.9 + p * 2.2
    key.position.set(Math.sin(la) * 6, 4 - p * 2, Math.cos(la) * 6)

    // chapa mais voltada para a câmera
    camera.getWorldDirection(camDir)
    let best = -1
    let bestDot = -Infinity
    meshes.forEach((m, i) => {
      tmp.set(0, 0, 1).applyQuaternion(m.getWorldQuaternion(quat))
      const d = -tmp.dot(camDir)
      if (d > bestDot) {
        bestDot = d
        best = i
      }
    })
    if (best !== facing) {
      facing = best
      opts.onFacing?.(best)
    }

    renderer.render(scene, camera)
  }

  const setActive = (on: boolean) => {
    if (on === active) return
    active = on
    if (on) {
      timer.reset()
      raf = requestAnimationFrame(frame)
    } else cancelAnimationFrame(raf)
  }

  return {
    setProgress: (p) => {
      target.p = THREE.MathUtils.clamp(p, 0, 1)
    },
    setActive,
    dispose: () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      timer.dispose()
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
