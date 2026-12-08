export interface iLocation {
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