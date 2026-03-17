type TrackAttachment={
    url:string
}


type TrackListItemAttributes = {
    title: string,
    attachments:Array<TrackAttachment>
}

export type TrackListItemOutput = {
    id: string,
    attributes: TrackListItemAttributes
}
type Props = {
    isSelected: boolean,
    onSelect: (trackId:string) => void,
    track: TrackListItemOutput
}

export const TrackItem = ({onSelect, isSelected, track}:Props) => {
    const handleCkick = () => onSelect?.(track.id)
    return (
        <li key={track.id} style={{
            border: isSelected ? '1px solid orange' : 'none'
        }}>
            <div onClick={handleCkick}>
                {track.attributes.title}
            </div>
            <audio src={track.attributes.attachments[0].url} controls></audio>
        </li>
    )
}