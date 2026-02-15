import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ScrollFrameCanvas from './components/ScrollFrameCanvas'
import PortfolioLanding from './components/PortfolioLanding'

function App() {
    const [transitionProgress, setTransitionProgress] = useState(0)
    const isTransitionComplete = transitionProgress >= 1

    return (
        <div style={{ background: '#000', minHeight: '100vh' }}>
            {/* Scroll-driven frame sequence */}
            <ScrollFrameCanvas onTransitionComplete={setTransitionProgress} />

            {/* Portfolio fades in directly over the animation */}
            <AnimatePresence>
                {transitionProgress > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: transitionProgress }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100vw',
                            height: '100vh',
                            zIndex: 20,
                            background: '#000',
                            overflow: isTransitionComplete ? 'auto' : 'hidden',
                            pointerEvents: isTransitionComplete ? 'auto' : 'none',
                        }}
                    >
                        <PortfolioLanding />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default App
