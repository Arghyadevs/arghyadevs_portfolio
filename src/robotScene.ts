import {
  AmbientLight, BoxGeometry, CylinderGeometry, DirectionalLight, Group, MathUtils,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, Scene, SphereGeometry,
  SRGBColorSpace, TorusGeometry, WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { BufferGeometry, Material } from 'three'

export function mountRobot(canvas: HTMLCanvasElement, pointerArea: HTMLElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.outputColorSpace = SRGBColorSpace
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  const camera = new PerspectiveCamera(32, 1, 0.1, 30)
  camera.position.set(0, 0.29, 5.75)
  camera.lookAt(0, 0.10, 0)

  const robot = new Group()
  scene.add(robot)

  const metal = new MeshStandardMaterial({ color: 0xb7c0bc, metalness: .28, roughness: .28 })
  const enamel = new MeshStandardMaterial({ color: 0xe5e9de, metalness: .12, roughness: .26 })
  const graphite = new MeshStandardMaterial({ color: 0x273233, metalness: .26, roughness: .38 })
  const glass = new MeshStandardMaterial({ color: 0x061014, metalness: .2, roughness: .2 })
  const lime = new MeshBasicMaterial({ color: 0xd9fb62 })
  const green = new MeshBasicMaterial({ color: 0x8de3a0 })
  const geometries = new Set<BufferGeometry>()
  const materials = [metal, enamel, graphite, glass, lime, green]

  function part(
    parent: Group,
    geometry: BufferGeometry,
    material: Material,
    [x, y, z]: [number, number, number],
  ) {
    const mesh = new Mesh(geometry, material)
    mesh.position.set(x, y, z)
    geometries.add(geometry)
    parent.add(mesh)
    return mesh
  }

  part(robot, new RoundedBoxGeometry(1.02, .76, .72, 3, .22), metal, [0, -.66, 0])
  part(robot, new RoundedBoxGeometry(.68, .49, .2, 3, .13), graphite, [0, -.66, .32])
  part(robot, new TorusGeometry(.14, .021, 8, 32), lime, [0, -.64, .427])
  part(robot, new SphereGeometry(.065, 16, 12), green, [0, -.64, .424])
  part(robot, new CylinderGeometry(.29, .21, .13, 28), graphite, [0, -1.06, 0])
  part(robot, new TorusGeometry(.18, .016, 7, 28), green, [0, -1.12, 0]).rotation.x = Math.PI / 2

  const head = new Group()
  head.position.y = .37
  robot.add(head)
  part(head, new RoundedBoxGeometry(1.64, 1.12, .94, 4, .28), enamel, [0, 0, 0])
  part(head, new RoundedBoxGeometry(1.46, .82, .27, 4, .19), graphite, [0, -.035, .40])
  part(head, new RoundedBoxGeometry(1.30, .66, .16, 4, .15), glass, [0, -.034, .548])
  part(head, new RoundedBoxGeometry(.26, .037, .026, 2, .012), green, [0, -.222, .626])
  part(head, new CylinderGeometry(.029, .05, .25, 10), metal, [.29, .658, -.02]).rotation.z = -.20
  part(head, new SphereGeometry(.072, 14, 12), lime, [.316, .796, -.02])

  const eyes = new Group()
  head.add(eyes)
  const ear = new CylinderGeometry(.229, .229, .17, 28)
  const earCap = new CylinderGeometry(.129, .129, .022, 24)
  const eye = new RoundedBoxGeometry(.18, .245, .04, 4, .053)
  const arm = new RoundedBoxGeometry(.277, .58, .37, 3, .11)
  for (const side of [-1, 1]) {
    part(eyes, eye, lime, [side * .285, 0, .628])
    part(head, ear, graphite, [side * .797, -.035, -.005]).rotation.z = Math.PI / 2
    part(head, earCap, metal, [side * .885, -.035, -.005]).rotation.z = Math.PI / 2
    part(robot, arm, enamel, [side * .68, -.675, 0]).rotation.z = side * .19
  }
  for (const x of [-.105, 0, .105]) {
    part(head, new BoxGeometry(.046, .013, .011), graphite, [x, .403, .385])
  }

  scene.add(new AmbientLight(0xd6e4dc, 1.15))
  function light(color: number, intensity: number, x: number, y: number, z: number) {
    const lamp = new DirectionalLight(color, intensity)
    lamp.position.set(x, y, z)
    scene.add(lamp)
  }
  light(0xf7ffe8, 2.6, -3, 5, 5)
  light(0xaeed56, 2.8, 2, 2, -3)
  light(0x8edffd, 1.05, 3, -.35, 3)

  let width = 0
  let height = 0
  let frame = 0
  let previousTime = 0
  let targetX = 0
  let targetY = 0
  let visible = true
  const started = performance.now()
  let animateUntil = started + 3800

  function paint(time: number) {
    frame = 0
    if (!visible || document.hidden) return
    const seconds = (time - started) / 1000
    const delta = Math.min((time - (previousTime || time - 16)) / 1000, .05)
    previousTime = time

    const arrival = Math.min(Math.max(seconds / 1.2, 0), 1)
    const settle = 1 - (1 - arrival) ** 3
    const bob = seconds < 3.8 ? Math.sin(seconds * 2.15) * .075 * Math.sin(Math.PI * seconds / 3.8) : 0
    robot.position.y = -.25 * (1 - settle) + bob
    robot.rotation.y = MathUtils.damp(robot.rotation.y, -.28 + targetX * .53, 9, delta)
    robot.rotation.z = MathUtils.damp(robot.rotation.z, .09 - targetX * .1, 9, delta)
    head.rotation.x = MathUtils.damp(head.rotation.x, -targetY * .28, 10, delta)
    const blink = Math.max(0, 1 - Math.abs(seconds - 2.32) / .115)
    eyes.scale.y = 1 - blink * .90

    renderer.render(scene, camera)
    if (time < animateUntil) requestPaint()
  }

  function requestPaint() {
    if (visible && !document.hidden && !frame) frame = requestAnimationFrame(paint)
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect()
    const nextWidth = Math.round(bounds.width)
    const nextHeight = Math.round(bounds.height)
    if (nextWidth < 1 || nextHeight < 1 || (width === nextWidth && height === nextHeight)) return
    width = nextWidth
    height = nextHeight
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    requestPaint()
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || !visible) return
    const bounds = pointerArea.getBoundingClientRect()
    targetX = MathUtils.clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1)
    targetY = MathUtils.clamp((event.clientY - bounds.top) / bounds.height * 2 - 1, -1, 1)
    animateUntil = Math.max(animateUntil, performance.now() + 380)
    requestPaint()
  }

  function reset() {
    targetX = 0
    targetY = 0
    animateUntil = Math.max(animateUntil, performance.now() + 520)
    requestPaint()
  }

  const sizeObserver = new ResizeObserver(resize)
  sizeObserver.observe(canvas)
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) requestPaint()
    else {
      cancelAnimationFrame(frame)
      frame = 0
    }
  })
  visibilityObserver.observe(canvas)
  pointerArea.addEventListener('pointermove', move)
  pointerArea.addEventListener('pointerleave', reset)
  document.addEventListener('visibilitychange', requestPaint)
  resize()

  return () => {
    cancelAnimationFrame(frame)
    sizeObserver.disconnect()
    visibilityObserver.disconnect()
    pointerArea.removeEventListener('pointermove', move)
    pointerArea.removeEventListener('pointerleave', reset)
    document.removeEventListener('visibilitychange', requestPaint)
    geometries.forEach(geometry => geometry.dispose())
    materials.forEach(material => material.dispose())
    renderer.dispose()
  }
}
