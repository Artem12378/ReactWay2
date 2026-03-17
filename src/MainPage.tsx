import {TrackList} from "./ui/TrackList.tsx";
import {TrackDetail} from "./ui/TrackDetail.tsx";
import {useState} from "react";


export const MainPage = () => {

    const [trackId, setTrackId] = useState<string | null>(null)
    const handleTrackSelect = (id:string | null)=>{setTrackId(id)}


    return (
        <div style={{display: "flex", gap:'40px'}}>
            <TrackList
                selectedTrackId={trackId}
                onTrackSelect={handleTrackSelect} />
            <TrackDetail trackId={trackId}/>
        </div>
    )
 }