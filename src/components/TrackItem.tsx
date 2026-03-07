



export const TrackItem = (props) => {
    return (
        <li key={props.track.id} style={{
            border: props.isSelected ? '1px solid orange' : 'none'
        }}>
            <div onClick={props.onSelect}>
                {props.track.attributes.title}
            </div>
            <audio src={props.track.attributes.attachments[0].url} controls></audio>
        </li>
    )
}