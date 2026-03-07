import {TrackList} from "./components/TrackList.tsx";
import {TrackDetail} from "./components/TrackDetail.tsx";
import {useState} from "react";


export const MainPage = () => {

    const [trackId, setTrackId] = useState(null)
    const handleTrackSelect = (id)=>{setTrackId(id)}


    return (
        <div style={{display: "flex", gap:'40px'}}>
            <TrackList
                selectedTrackId={trackId}
                onTrackSelect={handleTrackSelect} />
            <TrackDetail trackId={trackId}/>
        </div>
    )
 }