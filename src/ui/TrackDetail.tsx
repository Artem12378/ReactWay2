import {useEffect, useState} from "react";
import {getTrack} from "../dal/api.tsx";


type GetTrackDetailsOutputData = {
    trackId: string
    attributes:{
        title: string
        lyrics?:string | null
    }

}

type Props ={
    trackId:string | null
}

export const TrackDetail = ({trackId}:Props) => {

    const [selectedTrack, setSelectedTrack] = useState<GetTrackDetailsOutputData | null>(null);


    useEffect(() => {

        if (!trackId) {
            setSelectedTrack(null)
            return;
        }

        getTrack(trackId)
            .then(json => {

                setSelectedTrack(json.data)
            })
    }, [trackId]);

    return (
    <div>
        <h3>Details</h3>


        {!selectedTrack && !trackId && 'Track is not selected '}
        {!selectedTrack && trackId && 'Loading...'}
        {/*{!selectedTrack && !props.trackId && selectedTrack.id !== props.trackId && 'Loading...'}*/}
        {selectedTrack &&
            <div>
                <h3>{selectedTrack?.attributes.title}</h3>
                <h4>Lyrics</h4>
                <div>
                    {selectedTrack?.attributes.lyrics}
                </div>
            </div>
        }
    </div>
    )}

