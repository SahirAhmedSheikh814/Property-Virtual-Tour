import type { MarkerProps } from "@/components/Map/Marker";

export const parentMapLocations: MarkerProps[] = [
    {
        position: {
            left: '44%',
            top: '18%',
        },
        shortText: 'KF',
        text: 'Al-Khuzam',
    },
    {
        position: {
            left: '58%',
            top: '13%',
        },
        shortText: 'IAF',
        text: 'Iyal-Al-Fursan',
        route: '/iyal-al-fursan',
        direct: false,
        description: 'The master plan includes residential diverse 374 units, including of 142, A model of units 164 ranging with areas, C model of 68 and, B model designed, square meters 250 and 200 between by surrounded and beautifully harmoniously nature.',
    },
    {
        position: {
            left: '58%',
            top: '20%',
        },
        shortText: 'AR',
        text: 'Al-Riyadh'
    },
]
export const iyalAlFursanLocations: MarkerProps[] = [
    {
        position: {
            left: '58%',
            top: '13%',
        },
        shortText: 'IAF',
        text: ' ',
        route: '/iyal-al-fursan/3d',
        direct: false,
        description: 'The master plan includes residential diverse 374 units, including of 142, A model of units 164 ranging with areas, C model of 68 and, B model designed, square meters 250 and 200 between by surrounded and beautifully harmoniously nature.',
    },
]