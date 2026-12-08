import Header from '@/components/header'
import { Button } from '@/components/ui/button'
import Clouds from '@/components/ui/Clouds'
import { Plus, Minus, X } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch'
import LoadingScreen from './LoadingScreen'
import { motion, AnimatePresence } from 'framer-motion'
import SvgMarker from '@/components/SVGMaker'
import { useIsMobile } from '@/hooks/use-mobile'

const ParentMap = () => {
    const [enterred, setEnterred] = useState<boolean>(false)
    const [modal, setModal] = useState<boolean>(false)
    const [isClient, setIsClient] = useState(false)
    const navigate = useNavigate()
    const isMobile = useIsMobile()
    const containerRef = useRef<HTMLDivElement>(null)
    const transformComponentRef = useRef<any>(null)

    // Fix for initial scale issue
    const initScale = isMobile ? 3 : 1
    const minScale = isMobile ? 2 : 1
    const maxScale = 4
    const [scale, setScale] = useState(initScale)

    useEffect(() => {
        setIsClient(true)
    }, [])

    return (
        <>
            {
                !enterred &&
                <LoadingScreen onEnter={() => setEnterred(true)} />
            }
            <>
                <Clouds />
                <Header showBackButton={false} />
                {/* Interactive Map Container */}
                <motion.div
                    className='relative w-full h-screen overflow-hidden'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    ref={containerRef}>
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{
                            backgroundImage: 'url("/assets/city/1-TOP VIEW.jpeg")',
                            filter: 'blur(10px)',
                        }}
                    />
                    {isClient && (
                        <TransformWrapper
                            initialScale={initScale}
                            minScale={minScale}
                            maxScale={4}
                            limitToBounds={true}
                            centerOnInit={true}
                            centerZoomedOut={false}
                            panning={{
                                disabled: false,
                            }}
                            disablePadding={true}
                            wheel={{ step: 0.2 }}
                            doubleClick={{ disabled: false }}
                            ref={transformComponentRef}
                            onTransformed={({ instance }) => {
                                setScale(instance.transformState.scale)
                            }}
                        >
                            {({ zoomIn, zoomOut }) => {
                                const isMaxZoom = scale >= maxScale
                                const isMinZoom = scale <= minScale
                                return (
                                    <>
                                        {/* Custom Controls */}
                                        <div className="absolute bottom-2 left-2 z-20 flex flex-col gap-2 bg-black/40 backdrop-blur-md rounded-lg p-2">

                                            {/* Zoom In */}
                                            <Button
                                                onClick={() => zoomIn()}
                                                disabled={isMaxZoom}
                                                className="p-3 bg-white/10 hover:bg-white/20 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed"
                                                size="icon"
                                            >
                                                <Plus className="h-5 w-5 text-white" />
                                            </Button>

                                            {/* Zoom Out */}
                                            <Button
                                                onClick={() => zoomOut()}
                                                disabled={isMinZoom}
                                                className="p-3 bg-white/10 hover:bg-white/20 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed"
                                                size="icon"
                                            >
                                                <Minus className="h-5 w-5 text-white" />
                                            </Button>

                                        </div>

                                        {/* Zoom Indicator */}
                                        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 z-20 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm">
                                            Drag to pan • Use buttons or scroll to zoom
                                        </div>

                                        <TransformComponent
                                            wrapperStyle={{
                                                width: '100%',
                                                height: '100%',
                                            }}
                                            contentStyle={{
                                                width: '100%',
                                                height: '100%',
                                            }}
                                        >
                                            <div className="relative">
                                                <motion.img
                                                    src="/assets/city/1-TOP VIEW.jpeg"
                                                    alt="Map"
                                                    className="w-full h-full object-contain"
                                                    draggable={false}
                                                    initial={{ scale: 1.05, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    transition={{ duration: 1, ease: "easeOut" }}
                                                />
                                                {/* SVG Overlay - Scaled to match image */}
                                                <svg
                                                    className="absolute top-0 left-0 w-full h-full"
                                                    viewBox="0 0 1920 1080"
                                                    preserveAspectRatio="xMidYMid meet">

                                                    <g
                                                        className="highlight-group cursor-pointer"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            setModal(!modal)
                                                        }}
                                                    >
                                                        <SvgMarker x={1320} y={500} label='RR' />
                                                        {/* <polygon points="1600,500 1920,500 1920,580 1600,580" /> */}
                                                        <polygon points="1170,500 1520,500 1520,1040 1170,1040" />
                                                    </g>
                                                </svg>
                                            </div>
                                        </TransformComponent>
                                    </>
                                )
                            }}
                        </TransformWrapper>
                    )}
                </motion.div>

                {/* Modals */}
                <AnimatePresence>
                    {modal && (
                        <motion.div
                            initial={{ opacity: 0, y: 60, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 40, scale: 0.95 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="fixed bottom-2 right-2 z-50 bg-black/40 backdrop-blur-md p-4 rounded-lg min-h-40 w-80"
                        >
                            <Button
                                size={'icon'}
                                variant={'ghost'}
                                onClick={() => setModal(false)}
                                className="absolute top-2 right-2 text-white/60 hover:text-white"
                            >
                                <X />
                            </Button>
                            <motion.div
                                className="flex flex-col gap-2"
                                initial="hidden"
                                animate="visible"
                                variants={{
                                    hidden: {},
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.08,
                                        },
                                    },
                                }}
                            >
                                <motion.h4
                                    variants={{
                                        hidden: { opacity: 0, y: 10 },
                                        visible: { opacity: 1, y: 0 },
                                    }}
                                    className="text-md font-medium text-white"
                                >
                                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                                    Riverside Residences
                                </motion.h4>
                                <p className='text-sm text-gray-300'>
                                    Premium waterfront living with stunning views of the river and skyline.
                                    Features 45 luxury apartments with modern amenities.
                                </p>
                                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                                    <Button onClick={() => navigate('/town')}>
                                        Start the virtual tour
                                    </Button>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </>
        </>
    )
}

export default ParentMap