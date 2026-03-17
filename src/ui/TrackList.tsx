import {useEffect, useState} from "react";
import {TrackItem, type TrackListItemOutput} from "./TrackItem.tsx";
import {getTracks} from "../dal/api.tsx";


export type Props = {
    selectedTrackId:string | null
    onTrackSelect:(id:string | null ) => void
}

export const TrackList = ({onTrackSelect,selectedTrackId}:Props) => {

    const [tracks, setTracks] = useState<Array<TrackListItemOutput> |null>(null)


    useEffect(() => {
        console.log('effect')
        getTracks()
            .then(json => setTracks(json.data))


    }, [])

    if (tracks === null) {
        return <div>Loading...</div>
    }

    if (tracks.length === 0) {
        return <div>no tracks found.</div>
    }

    const HandleResetClick = () => {
        onTrackSelect?.(null)
    }

    const handleClick = (trackId:string) => {

        onTrackSelect?.(trackId)

    }


    return <div>

        <button onClick={HandleResetClick} >reset</button>
        <hr/>
        <ul>
            {

                tracks.map((track) => {



                    return (
                            <TrackItem  key={track.id}
                                        track={track}
                                        isSelected = {track.id === selectedTrackId}

                                        onSelect={handleClick}
                            />


                    )
                })
            }


        </ul>
    </div>


}

