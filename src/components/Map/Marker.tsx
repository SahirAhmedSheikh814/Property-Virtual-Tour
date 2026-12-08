import { useState } from 'react'
import ReusableTooltip from '../ui/reusable-tooltip'
import { useNavigate } from 'react-router-dom'
import { Button } from '../ui/button'

export interface MarkerProps {
    text: string,
    shortText: string,
    route?: string,
    position: {
        left: string,
        top: string,
    },
    direct?: boolean,
    description?: string,
}

const Marker = ({ position, text, route, shortText, description, direct }: MarkerProps) => {
    const [modal, setModal] = useState<boolean>(false)
    const navigate = useNavigate()

    return (
        <>
            <ReusableTooltip msg={text}>
                <div
                    onClick={() => {
                        if (route) {
                            if (direct) {
                                navigate(route)
                            }
                            else {
                                setModal(true)
                            }
                        }
                    }}
                    className={`absolute ${route ? 'cursor-pointer' : ''} hover:z-10`}
                    style={{
                        left: position.left,   // change this
                        top: position.top,    // change this
                        transform: "translate(-50%, -100%)"
                    }}
                >
                    <div className="size-8 bg-white p-[2px] rounded-full relative">
                        <div className="bg-black rounded-full flex items-center justify-center text-[8px] h-full w-full font-medium text-white z-10 relative">
                            {shortText}
                        </div>
                        <div className="bg-white rotate-45 size-4 absolute top-5 left-1/2 -translate-x-1/2"></div>
                    </div>
                </div>
            </ReusableTooltip>

            {modal &&
                <div className="bg-black/40 backdrop-blur-md fixed bottom-8 right-8 p-4 rounded-md min-h-40 w-60">
                    <div className="flex flex-col gap-2">
                        <h4 className='text-md font-medium text-white'>{text}</h4>
                        <span className='text-xs text-gray-300'>{description}</span>
                        <Button onClick={() => navigate(route!)}>Start the virtual tour </Button>
                    </div>
                </div>
            }
        </>
    )
}

export default Marker