"use client"

import React, { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Points, PointMaterial } from "@react-three/drei"
// @ts-ignore
import * as THREE from "three"
// We use a math utility for generating random points
import * as random from "maath/random/dist/maath-random.esm"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

function StarField() {
  const ref = useRef<THREE.Points>(null)
  
  // Create safe floating point array for 5000 points
  const sphere = useMemo(() => {
    try {
      return random.inSphere(new Float32Array(5000 * 3), { radius: 1.5 }) as Float32Array
    } catch {
      // Fallback if maath fails
      return new Float32Array(5000 * 3).map(() => (Math.random() - 0.5) * 3)
    }
  }, [])

  useFrame((state, delta) => {
    if (!ref.current) return
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!prefersReducedMotion) {
      ref.current.rotation.x -= delta / 10
      ref.current.rotation.y -= delta / 15
    }
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#f97316" // brand orange
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  )
}

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // Simple fade-in entrance for the canvas wrapper
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 2, ease: "power2.inOut", delay: 0.5 }
      )
    },
    { scope: containerRef }
  )

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 -z-10 bg-black overflow-hidden hidden md:block opacity-0"
    >
      <Canvas camera={{ position: [0, 0, 1] }}>
        <React.Suspense fallback={null}>
          <StarField />
        </React.Suspense>
      </Canvas>
      {/* Fallback gradient for when canvas isn't supported / mobile */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900 to-black md:hidden" />
    </div>
  )
}
