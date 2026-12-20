import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Benjamil hero — a real, visible Three.js scene:
 * a large metallic eight-point star (khatam) with a terracotta gem,
 * two orbiting brass rings, spice-coloured spheres circling it,
 * and two layers of glowing golden dust. Mouse parallax throughout.
 */
export default function ThreeHero() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.set(0, 0, 10)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.25
    mount.appendChild(renderer.domElement)

    // ---------- Lights ----------
    scene.add(new THREE.AmbientLight(0xfff2dd, 1.1))
    const key = new THREE.DirectionalLight(0xffe3b3, 3.2)
    key.position.set(5, 6, 8)
    scene.add(key)
    const rim = new THREE.PointLight(0xb4632e, 60, 30)
    rim.position.set(-6, -3, 4)
    scene.add(rim)
    const glow = new THREE.PointLight(0xc9a45c, 40, 25)
    glow.position.set(3.5, 1.5, 3)
    scene.add(glow)

    // ---------- Materials ----------
    const gold = new THREE.MeshPhysicalMaterial({
      color: 0xc9a45c,
      metalness: 0.85,
      roughness: 0.28,
      clearcoat: 0.6,
      emissive: 0x3a2408,
      emissiveIntensity: 0.55,
    })
    const brassDark = new THREE.MeshPhysicalMaterial({
      color: 0x8a642f,
      metalness: 0.9,
      roughness: 0.35,
      emissive: 0x241503,
      emissiveIntensity: 0.5,
    })
    const creamMat = new THREE.MeshPhysicalMaterial({
      color: 0xf3e9d7,
      metalness: 0.15,
      roughness: 0.4,
      clearcoat: 0.5,
      emissive: 0x2a1c0d,
      emissiveIntensity: 0.35,
    })
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: 0xb4632e,
      metalness: 0.2,
      roughness: 0.15,
      clearcoat: 1,
      emissive: 0x571f05,
      emissiveIntensity: 0.9,
    })

    // ---------- Eight-point star shape ----------
    const starShape = (outer: number, inner: number) => {
      const shape = new THREE.Shape()
      for (let i = 0; i < 16; i++) {
        const r = i % 2 === 0 ? outer : inner
        const a = (i / 16) * Math.PI * 2 - Math.PI / 2
        const x = Math.cos(a) * r
        const y = Math.sin(a) * r
        if (i === 0) shape.moveTo(x, y)
        else shape.lineTo(x, y)
      }
      shape.closePath()
      return shape
    }
    const extrude = (outer: number, inner: number, depth: number) =>
      new THREE.ExtrudeGeometry(starShape(outer, inner), {
        depth,
        bevelEnabled: true,
        bevelThickness: 0.09,
        bevelSize: 0.07,
        bevelSegments: 3,
        curveSegments: 4,
      })

    const hero = new THREE.Group()

    const starOuter = new THREE.Mesh(extrude(2.15, 1.28, 0.34), gold)
    starOuter.position.z = -0.17
    hero.add(starOuter)

    const starInner = new THREE.Mesh(extrude(1.42, 0.85, 0.3), brassDark)
    starInner.position.z = 0.12
    starInner.rotation.z = Math.PI / 8
    hero.add(starInner)

    const starCore = new THREE.Mesh(extrude(0.82, 0.5, 0.26), creamMat)
    starCore.position.z = 0.38
    hero.add(starCore)

    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), gemMat)
    gem.position.z = 0.85
    hero.add(gem)

    // ---------- Orbiting rings ----------
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.035, 16, 180), gold)
    ring1.rotation.x = Math.PI / 2.35
    hero.add(ring1)
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.45, 0.022, 16, 180), creamMat)
    ring2.rotation.x = Math.PI / 1.75
    ring2.rotation.y = 0.5
    hero.add(ring2)

    // ---------- Spice spheres on orbits ----------
    const spiceColors = [0xc9a45c, 0xb4632e, 0xf3e9d7, 0xd98e32, 0x8a642f]
    const orbs: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; tilt: number; size: number }[] = []
    for (let i = 0; i < 16; i++) {
      const size = 0.07 + Math.random() * 0.11
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(size, 24, 24),
        new THREE.MeshPhysicalMaterial({
          color: spiceColors[i % spiceColors.length],
          metalness: 0.55,
          roughness: 0.3,
          clearcoat: 0.7,
          emissive: spiceColors[i % spiceColors.length],
          emissiveIntensity: 0.18,
        }),
      )
      hero.add(mesh)
      orbs.push({
        mesh,
        radius: 2.75 + Math.random() * 1.15,
        speed: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        tilt: (Math.random() - 0.5) * 1.1,
        size,
      })
    }

    // Small wireframe lanterns (octahedrons) floating around
    const lanterns: THREE.Mesh[] = []
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.22 + Math.random() * 0.16, 0),
        new THREE.MeshBasicMaterial({ color: 0xc9a45c, wireframe: true, transparent: true, opacity: 0.55 }),
      )
      m.position.set((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 6.5, -2 - Math.random() * 2)
      scene.add(m)
      lanterns.push(m)
    }

    scene.add(hero)

    // ---------- Glowing dust (soft round sprites) ----------
    const sprite = (() => {
      const c = document.createElement('canvas')
      c.width = c.height = 64
      const ctx = c.getContext('2d')!
      const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
      g.addColorStop(0, 'rgba(255,230,180,1)')
      g.addColorStop(0.4, 'rgba(201,164,92,0.75)')
      g.addColorStop(1, 'rgba(201,164,92,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, 64, 64)
      return new THREE.CanvasTexture(c)
    })()

    const makeDust = (count: number, size: number, opacity: number, spread: number) => {
      const positions = new Float32Array(count * 3)
      const speeds = new Float32Array(count)
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * spread
        positions[i * 3 + 1] = (Math.random() - 0.5) * 11
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6
        speeds[i] = 0.15 + Math.random() * 0.5
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const points = new THREE.Points(
        geo,
        new THREE.PointsMaterial({
          size,
          map: sprite,
          transparent: true,
          opacity,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          sizeAttenuation: true,
        }),
      )
      scene.add(points)
      return { geo, speeds, count }
    }
    const dustA = makeDust(520, 0.14, 0.95, 19)
    const dustB = makeDust(260, 0.26, 0.55, 16)

    // ---------- Layout / interaction ----------
    let heroBaseY = 0.25
    const layout = () => {
      const aspect = mount.clientWidth / mount.clientHeight
      if (aspect < 0.85) {
        hero.position.set(0, 1.9, -1.5)
        hero.scale.setScalar(0.72)
      } else if (aspect < 1.25) {
        hero.position.set(2.1, 0.35, -0.6)
        hero.scale.setScalar(0.88)
      } else {
        hero.position.set(3.35, 0.25, 0)
        hero.scale.setScalar(1)
      }
      heroBaseY = hero.position.y
    }
    layout()

    let mouseX = 0
    let mouseY = 0
    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouse)
    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
      layout()
    }
    window.addEventListener('resize', onResize)

    const clock = new THREE.Clock()
    let raf = 0

    const tick = () => {
      const t = clock.getElapsedTime()
      // Entrance: star grows in with a soft overshoot
      const intro = Math.min(t / 1.6, 1)
      const ease = 1 - Math.pow(1 - intro, 3)
      const overshoot = 1 + Math.sin(intro * Math.PI) * 0.06
      const layoutScale = mount.clientWidth / mount.clientHeight < 0.85 ? 0.72 : mount.clientWidth / mount.clientHeight < 1.25 ? 0.88 : 1
      hero.scale.setScalar(Math.max(ease, 0.001) * overshoot * layoutScale)

      starOuter.rotation.z = t * 0.12
      starInner.rotation.z = Math.PI / 8 - t * 0.17
      starCore.rotation.z = t * 0.22
      gem.rotation.y = t * 1.1
      gem.rotation.x = Math.sin(t * 0.8) * 0.35
      gem.position.z = 0.85 + Math.sin(t * 1.6) * 0.09
      const gemPulse = 1 + Math.sin(t * 2.2) * 0.07
      gem.scale.setScalar(gemPulse)

      ring1.rotation.z = t * 0.28
      ring2.rotation.z = -t * 0.19
      hero.rotation.y += (mouseX * 0.38 - hero.rotation.y) * 0.045
      hero.rotation.x += (mouseY * 0.24 - hero.rotation.x) * 0.045
      hero.position.y = heroBaseY + Math.sin(t * 0.85) * 0.16

      for (const orb of orbs) {
        const a = orb.phase + t * orb.speed
        orb.mesh.position.set(
          Math.cos(a) * orb.radius,
          Math.sin(a) * orb.radius * 0.42 + Math.sin(a * 2) * orb.tilt * 0.35,
          Math.sin(a) * orb.radius * 0.55,
        )
      }
      lanterns.forEach((m, i) => {
        m.rotation.y = t * (0.3 + i * 0.07)
        m.rotation.x = t * 0.18
        m.position.y += Math.sin(t * 0.9 + i * 1.7) * 0.0035
      })

      for (const dust of [dustA, dustB]) {
        const pos = dust.geo.attributes.position as THREE.BufferAttribute
        for (let i = 0; i < dust.count; i++) {
          let y = pos.getY(i) + dust.speeds[i] * 0.011
          if (y > 5.8) y = -5.8
          pos.setY(i, y)
          pos.setX(i, pos.getX(i) + Math.sin(t * 0.7 + i * 1.3) * 0.0022)
        }
        pos.needsUpdate = true
      }

      camera.position.x += (mouseX * 0.7 - camera.position.x) * 0.04
      camera.position.y += (-mouseY * 0.45 - camera.position.y) * 0.04
      camera.lookAt(0.6, 0, 0)

      renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }

    if (reduced) {
      hero.scale.setScalar(1)
      renderer.render(scene, camera)
    } else {
      tick()
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', onResize)
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose()
          const mat = obj.material as THREE.Material | THREE.Material[]
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
          else mat.dispose()
        }
      })
      sprite.dispose()
      renderer.dispose()
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} aria-hidden="true" className="three-hero pointer-events-none absolute inset-0 z-[5]" />
}
