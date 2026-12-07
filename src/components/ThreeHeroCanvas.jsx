import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function ThreeHeroCanvas() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return undefined
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(0, 0, 7.5)

    // Subtle geometric wireframe backdrop
    const icoGeo = new THREE.IcosahedronGeometry(2.7, 1)
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0xffff1f,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    })
    const icoMesh = new THREE.Mesh(icoGeo, icoMat)
    icoMesh.position.set(0, 0.15, -1.2)
    scene.add(icoMesh)

    const knotGeo = new THREE.TorusKnotGeometry(1.15, 0.28, 96, 12)
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x5eead4,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    })
    const knotMesh = new THREE.Mesh(knotGeo, knotMat)
    knotMesh.position.set(0, 0.15, -1.2)
    scene.add(knotMesh)

    const ringGeo = new THREE.TorusGeometry(3.2, 0.012, 8, 96)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.14,
    })
    const ringMesh = new THREE.Mesh(ringGeo, ringMat)
    ringMesh.position.set(0, 0.15, -1.2)
    ringMesh.rotation.x = Math.PI / 2.6
    scene.add(ringMesh)

    // Particle field (electric yellow + cool slate stars)
    const count = 180
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const yellow = new THREE.Color(0xffff1f)
    const crisp = new THREE.Color(0xdbe3ee)

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 14
      positions[i3 + 1] = (Math.random() - 0.5) * 8
      positions[i3 + 2] = (Math.random() - 0.5) * 6 - 1

      const c = i % 5 === 0 ? yellow : crisp
      colors[i3] = c.r
      colors[i3 + 1] = c.g
      colors[i3 + 2] = c.b
    }

    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particlesMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particles)

    const pointer = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }

    const handlePointerMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    const resize = () => {
      const width = container.clientWidth || window.innerWidth
      const height = container.clientHeight || 500
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(container)

    let rafId = 0
    const clock = new THREE.Clock()

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime()

      if (!prefersReducedMotion) {
        pointer.x += (target.x - pointer.x) * 0.04
        pointer.y += (target.y - pointer.y) * 0.04

        icoMesh.rotation.y = elapsed * 0.08 + pointer.x * 0.35
        icoMesh.rotation.x = elapsed * 0.05 + pointer.y * 0.25

        knotMesh.rotation.y = -elapsed * 0.12 + pointer.x * 0.25
        knotMesh.rotation.x = elapsed * 0.08 + pointer.y * 0.2

        ringMesh.rotation.z = elapsed * 0.1
        ringMesh.rotation.y = pointer.x * 0.2

        particles.rotation.y = elapsed * 0.02 + pointer.x * 0.12
        particles.rotation.x = pointer.y * 0.08
      }

      renderer.render(scene, camera)
      rafId = window.requestAnimationFrame(renderFrame)
    }

    if (prefersReducedMotion) {
      renderer.render(scene, camera)
    } else {
      rafId = window.requestAnimationFrame(renderFrame)
    }

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      observer.disconnect()
      icoGeo.dispose()
      icoMat.dispose()
      knotGeo.dispose()
      knotMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="hero_three-canvas"
      aria-hidden="true"
    />
  )
}
