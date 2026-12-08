import { useNavigate } from 'react-router-dom'
import { Button } from '../ui/button'
import type { iLocation } from '@/types/Marker.types'

export interface MarkerProps {
    location: iLocation,
    content?: React.ReactNode,
    modal: boolean,
    // setModal: (value: boolean) => void,
}

const Highlighter = ({ location, content, modal }: MarkerProps) => {
    const navigate = useNavigate()

    return (
        <>
            <div>
                {
                    content
                }
            </div >

            {modal &&
                <div className="bg-black/40 backdrop-blur-md fixed bottom-8 right-8 p-4 rounded-md min-h-40 w-60">
                    <div className="flex flex-col gap-2">
                        <h4 className='text-md font-medium text-white'>{location.text}</h4>
                        <span className='text-xs text-gray-300'>{location.description}</span>
                        <Button onClick={() => navigate(location.route!)}>Start the virtual tour </Button>
                    </div>
                </div>
            }
        </>
    )
}

export default Highlighter