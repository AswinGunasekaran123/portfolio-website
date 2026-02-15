import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FRAME_COUNT = 101
const TRANSITION_START_FRAME = 90 // When portfolio UI starts fading in
const FRAME_PATH = (index) => `/frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`

export default function ScrollFrameCanvas({ onTransitionComplete }) {
    const canvasRef = useRef(null)
    const containerRef = useRef(null)
    const imagesRef = useRef([])
    const currentFrameRef = useRef(1)
    const [loadProgress, setLoadProgress] = useState(0)
    const [isLoaded, setIsLoaded] = useState(false)
    const [scrollProgress, setScrollProgress] = useState(0)

    // Draw a frame onto the canvas
    const drawFrame = useCallback((frameIndex) => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const img = imagesRef.current[frameIndex - 1]
        if (!img || !img.complete) return

        // Set canvas size to match image
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight

        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    }, [])

    // Preload all frames
    useEffect(() => {
        let loadedCount = 0
        const images = []

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image()
            img.src = FRAME_PATH(i)
            img.onload = () => {
                loadedCount++
                setLoadProgress(Math.round((loadedCount / FRAME_COUNT) * 100))
                if (loadedCount === FRAME_COUNT) {
                    setIsLoaded(true)
                    // Draw first frame immediately
                    drawFrame(1)
                }
            }
            img.onerror = () => {
                loadedCount++
                setLoadProgress(Math.round((loadedCount / FRAME_COUNT) * 100))
            }
            images.push(img)
        }

        imagesRef.current = images
    }, [drawFrame])

    // Set up GSAP ScrollTrigger
    useEffect(() => {
        if (!isLoaded || !containerRef.current) return

        const ctx = gsap.context(() => {
            // Animate frame index from 1 to FRAME_COUNT based on scroll
            gsap.to(currentFrameRef, {
                current: FRAME_COUNT,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 0.5,
                    onUpdate: (self) => {
                        const progress = self.progress
                        setScrollProgress(progress)
                        const frameIndex = Math.min(
                            FRAME_COUNT,
                            Math.max(1, Math.round(1 + progress * (FRAME_COUNT - 1)))
                        )
                        if (frameIndex !== currentFrameRef.current) {
                            currentFrameRef.current = frameIndex
                            drawFrame(frameIndex)
                        }

                        // Trigger transition callback
                        if (frameIndex >= TRANSITION_START_FRAME && onTransitionComplete) {
                            const transitionProgress =
                                (frameIndex - TRANSITION_START_FRAME) /
                                (FRAME_COUNT - TRANSITION_START_FRAME)
                            onTransitionComplete(Math.min(1, transitionProgress))
                        }
                    },
                },
            })
        }, containerRef)

        return () => ctx.revert()
    }, [isLoaded, drawFrame, onTransitionComplete])

    return (
        <div ref={containerRef} className="frame-canvas-container" style={{ height: '500vh' }}>
            {/* Loading indicator */}
            {!isLoaded && (
                <div className="frame-canvas-sticky">
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '1rem',
                    }}>
                        <div style={{
                            width: '200px',
                            height: '2px',
                            background: '#333',
                            borderRadius: '1px',
                            overflow: 'hidden',
                        }}>
                            <div style={{
                                width: `${loadProgress}%`,
                                height: '100%',
                                background: '#86868b',
                                transition: 'width 0.2s ease',
                            }} />
                        </div>
                        <span style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.75rem',
                            color: '#86868b',
                            letterSpacing: '0.1em',
                        }}>
                            {loadProgress}%
                        </span>
                    </div>
                </div>
            )}

            {/* Canvas */}
            <div className="frame-canvas-sticky" style={{ opacity: isLoaded ? 1 : 0 }}>
                <canvas
                    ref={canvasRef}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                    }}
                />
            </div>

            {/* Scroll indicator */}
            {isLoaded && (
                <div className={`scroll-indicator ${scrollProgress > 0.05 ? 'hidden' : ''}`}>
                    <span>Scroll</span>
                    <div className="chevron" />
                </div>
            )}
        </div>
    )
}
