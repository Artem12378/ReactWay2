import {useEffect, useState} from "react";
import {TrackItem} from "./TrackItem.tsx";


export const TrackList = (props) => {

    const [tracks, setTracks] = useState(null)


    useEffect(() => {
        console.log('effect')
        fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks', {
            headers: {
                'api-key': '49b23429-317d-40aa-828f-3c8e96b7e317'
            },
        }).then(res => res.json())
            .then(json => setTracks(json.data))


    }, [])

    if (tracks === null) {
        return 'Loading.'
    }

    if (tracks.length === 0) {
        return 'no tracks found.'
    }

    const HandleResetClick = () => {
        props.onTrackSelect(null)
    }


    return <div>

        <button onClick={HandleResetClick} >reset</button>
        <hr/>
        <ul>
            {

                tracks.map((track) => {
                    const handleClick = () => {

                        props.onTrackSelect?.(track.id)

                    }


                    return (
                            <TrackItem  key={track.id}
                                        track={track}
                                        isSelected = {props.track.id === props.selectedTrackId}
                                        selectedTrackId={props.selectedTrackId}
                                        onSelect={handleClick}
                            />


                    )
                })
            }


        </ul>
    </div>


}

