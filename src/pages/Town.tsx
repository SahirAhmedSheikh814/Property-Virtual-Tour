import Header from '@/components/header'
import FacilityBadge from '@/components/resources-badge'
import { Button } from '@/components/ui/button'
import Clouds from '@/components/ui/Clouds'
import { Plus, Minus, X, DoorOpen, Sofa, Armchair, Utensils, ChefHat, BedDouble, Bath } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch'
import { motion, AnimatePresence } from 'framer-motion'
import SvgMarker from '@/components/SVGMaker'
import { useIsMobile } from '@/hooks/use-mobile'

const Town = () => {
    const [modal1, setModal1] = useState<boolean>(false)
    const [modal2, setModal2] = useState<boolean>(false)
    const [modal3, setModal3] = useState<boolean>(false)
    const [imageLoaded, setImageLoaded] = useState(false)
    const navigate = useNavigate()
    const containerRef = useRef<HTMLDivElement>(null)
    const [isClient, setIsClient] = useState(false)
    const isMobile = useIsMobile()
    const transformComponentRef = useRef<any>(null)
    const initScale = isMobile ? 2 : 1
    const minScale = isMobile ? 2 : 1
    const maxScale = 4
    const [scale, setScale] = useState(initScale)

    useEffect(() => {
        setIsClient(true)
    }, [])


    return (
        <>
            {!imageLoaded && (
                <LoadingScreen />
            )}
            <motion.div
                className="min-h-screen"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <Clouds />
                <Header />
                {/* Interactive Map Container */}
                <div className="relative w-full h-screen overflow-hidden" ref={containerRef}>
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{
                            backgroundImage: 'url("/assets/city/2-PERSPECTIVE.jpeg")',
                            filter: 'blur(10px)',
                        }}
                    />
                    {
                        isClient &&
                        <TransformWrapper
                            initialScale={initScale}
                            minScale={minScale}
                            maxScale={maxScale}
                            limitToBounds={true}
                            centerOnInit={true}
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
                                                    src="/assets/city/2-PERSPECTIVE.jpeg"
                                                    alt="Map"
                                                    className={`w-full h-full object-contain transition-opacity duration-700 ${imageLoaded ? "opacity-100" : "opacity-0"
                                                        }`}
                                                    draggable={false}
                                                    onLoad={() => setImageLoaded(true)}
                                                />

                                                {/* SVG Overlay - Scaled to match image */}
                                                <svg
                                                    className="absolute top-0 left-0 w-full h-full"
                                                    viewBox="0 0 1920 1080"
                                                    preserveAspectRatio="xMidYMid meet"
                                                >

                                                    <g
                                                        className="highlight-group cursor-pointer z-50 relative"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            setModal2(false)
                                                            setModal3(false)
                                                            setModal1(!modal1)
                                                        }}
                                                    >
                                                        <SvgMarker x={480} y={470} label="PVS" />
                                                        <polygon
                                                            points="680,380 690,420 485,565 470,520"
                                                            fill="rgba(255,255,255,0.2)"
                                                            stroke="white"
                                                            strokeWidth="2"
                                                            className="hover:fill-white/30 transition-all"
                                                        />
                                                        <polygon
                                                            points="275,640 310,720 175,820 85,760"
                                                            fill="rgba(255,255,255,0.2)"
                                                            stroke="white"
                                                            strokeWidth="2"
                                                            className="hover:fill-white/30 transition-all"
                                                        />
                                                    </g>

                                                    <g
                                                        className="highlight-group cursor-pointer"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            setModal3(false)
                                                            setModal1(false)
                                                            setModal2(!modal2)
                                                        }}
                                                    > <SvgMarker x={520} y={200} label="AFB" />
                                                        <polygon
                                                            points="410,180 655,260 660,280 370,200"
                                                            fill="rgba(255,255,255,0.2)"
                                                            stroke="white"
                                                            strokeWidth="2"
                                                            className="hover:fill-white/30 transition-all"
                                                        />
                                                    </g>

                                                    <g
                                                        className="highlight-group cursor-pointer"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            setModal1(false)
                                                            setModal2(false)
                                                            setModal3(!modal3)
                                                        }}
                                                    > <SvgMarker x={1520} y={470} label="SCA" />
                                                        <polygon
                                                            points="1340,430 1830,580 1810,610 1320,480"
                                                            fill="rgba(255,255,255,0.2)"
                                                            stroke="white"
                                                            strokeWidth="2"
                                                            className="hover:fill-white/30 transition-all"
                                                        />
                                                    </g>
                                                </svg>
                                            </div>
                                        </TransformComponent>
                                    </>
                                )
                            }}
                        </TransformWrapper>
                    }
                </div>

                {/* Modals */}
                <AnimatePresence>
                    {modal1 && (
                        <motion.div
                            initial={{ opacity: 0, y: 60, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 40, scale: 0.95 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="fixed bottom-2 right-2 z-50 bg-black/40 backdrop-blur-md p-4 rounded-lg min-h-40 w-80"
                        >
                            <Button
                                size={'icon-sm'}
                                variant={'ghost'}
                                onClick={() => setModal1(false)}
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
                                    Palm Vista Street – Signature Living
                                </motion.h4>
                                <span className='text-xs text-gray-300'>
                                    Palm Vista Street presents an exclusive collection of modern penthouses surrounded by landscaped greenery and peaceful walkways. Designed for families and lifestyle enthusiasts, these residences offer generous living spaces, natural lighting, and premium finishes throughout. Begin the 360° virtual tour to immerse yourself in a space built for comfort, relaxation, and elevated everyday living.
                                </span>
                                <div className="flex flex-wrap items-center gap-1">
                                    <FacilityBadge icon={DoorOpen} text="Foyer" />
                                    <FacilityBadge icon={Sofa} text="1 Living Room" />
                                    <FacilityBadge icon={Armchair} text="1 Drawing Room" />
                                    <FacilityBadge icon={Utensils} text="1 Dining Room" />
                                    <FacilityBadge icon={ChefHat} text="1 Kitchen" />
                                    <FacilityBadge icon={BedDouble} text="2 Bedrooms" />
                                    <FacilityBadge icon={Bath} text="2 Bathrooms" />
                                </div>
                                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                                    <Button onClick={() => navigate('/street/3d/1')}>
                                        Start the virtual tour
                                    </Button>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    )
                    }

                    {
                        modal2 && (
                            <motion.div
                                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 40, scale: 0.95 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="fixed bottom-2 right-2 z-50 bg-black/40 backdrop-blur-md p-4 rounded-lg min-h-40 w-80"
                            >
                                <Button
                                    size={'icon-sm'}
                                    variant={'ghost'}
                                    onClick={() => setModal2(false)}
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
                                        Al Fursan Boulevard – Premium Residences
                                    </motion.h4>
                                    <span className='text-xs text-gray-300'>
                                        Experience refined urban living at Al Fursan Boulevard, where contemporary architecture meets elegant comfort. This street features spacious penthouses designed with open layouts, expansive balconies, and panoramic skyline views. Every detail is crafted to offer privacy, luxury, and seamless indoor-outdoor living. Step inside the 360° tour to explore a home where sophistication meets serenity.
                                    </span>
                                    <div className="flex flex-wrap items-center gap-1">
                                        <FacilityBadge icon={DoorOpen} text="Foyer" />
                                        <FacilityBadge icon={Sofa} text="1 Living Room" />
                                        <FacilityBadge icon={Armchair} text="1 Drawing Room" />
                                        <FacilityBadge icon={Utensils} text="1 Dining Room" />
                                        <FacilityBadge icon={ChefHat} text="1 Kitchen" />
                                        <FacilityBadge icon={BedDouble} text="2 Bedrooms" />
                                        <FacilityBadge icon={Bath} text="2 Bathrooms" />
                                    </div>
                                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                                        <Button onClick={() => navigate('/street/3d/2')}>
                                            Start the virtual tour
                                        </Button>
                                    </motion.div>
                                </motion.div>
                            </motion.div>
                        )
                    }

                    {
                        modal3 && (
                            <motion.div
                                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 40, scale: 0.95 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="fixed bottom-2 right-2 z-50 bg-black/40 backdrop-blur-md p-4 rounded-lg min-h-40 w-80"
                            >
                                <Button
                                    size={'icon-sm'}
                                    variant={'ghost'}
                                    onClick={() => setModal3(false)}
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
                                        Skyline Crest Avenue – Luxury Heights
                                    </motion.h4>
                                    <span className='text-xs text-gray-300'>
                                        Skyline Crest Avenue offers breathtaking elevated penthouses with expansive terraces and uninterrupted city views. Crafted for those who seek distinction, each residence blends modern aesthetics with functional design. From stylish interiors to tranquil private spaces, every corner reflects refined elegance. Enter the 360° experience and discover a new perspective of luxury living.
                                    </span>
                                    <div className="flex flex-wrap items-center gap-1">
                                        <FacilityBadge icon={DoorOpen} text="Foyer" />
                                        <FacilityBadge icon={Sofa} text="1 Living Room" />
                                        <FacilityBadge icon={Armchair} text="1 Drawing Room" />
                                        <FacilityBadge icon={Utensils} text="1 Dining Room" />
                                        <FacilityBadge icon={ChefHat} text="1 Kitchen" />
                                        <FacilityBadge icon={BedDouble} text="2 Bedrooms" />
                                        <FacilityBadge icon={Bath} text="2 Bathrooms" />
                                    </div>
                                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                                        <Button onClick={() => navigate('/street/3d/3')}>
                                            Start the virtual tour
                                        </Button>
                                    </motion.div>
                                </motion.div>
                            </motion.div>
                        )
                    }

                </AnimatePresence>
            </motion.div >
        </>
    )
}

export default Town



const LoadingScreen = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let current = 0;
        const interval = setInterval(() => {
            current += Math.random() * 15;
            if (current >= 100) {
                current = 100;
                clearInterval(interval);
            }
            setProgress(current);
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/50 backdrop-blur-2xl"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">

                {/* Progress bar */}
                <div className="w-64 h-1 rounded-full bg-secondary mb-4 overflow-hidden">
                    <motion.div
                        className="h-full rounded-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>
                <p className="text-xs text-gray-300">Loading environment… {Math.round(progress)}%</p>
            </div>
        </motion.div>
    );
};