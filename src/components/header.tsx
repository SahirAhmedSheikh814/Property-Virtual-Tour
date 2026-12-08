import { Button } from './ui/button'
import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Header = ({ showBackButton = true }: { showBackButton?: boolean }) => {
    const navigate = useNavigate()
    return (
        <div>
            <div className="absolute top-2 right-2 z-50 flex items-center gap-3 ">
                <img
                    src="/assets/city/LOGO.JPG"
                    alt="KBRC Logo"
                    className="h-20 object-contain shadow-md"
                />
            </div>

            {
                showBackButton &&
                <div className="absolute left-2 top-2 z-50 flex gap-2 ">
                    <Button onClick={() => navigate(-1)} className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-lg text-white">
                        <ChevronLeft /> Back
                    </Button>
                </div>
            }
        </div>
    )
}

export default Header