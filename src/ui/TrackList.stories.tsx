import {useEffect, useState} from "react";
import {TrackItem, type TrackListItemOutput} from "./TrackItem";
import type {Props} from "./TrackList";

export default {
    title: "Components/TrackList",
    component: TrackItem
};

export const TrackItemStory = ({ onTrackSelect, selectedTrackId }: Props) => {

    const [tracks, setTracks] = useState<TrackListItemOutput[] | null>(null);



    if (tracks === null) {
        return <div>Loading...</div>;
    }

    if (tracks.length === 0) {
        return <div>No tracks found.</div>;
    }

    useEffect(() => {
        fetch("https://musicfun.it-incubator.app/api/1.0/playlists/tracks", {
            headers: {
                "api-key": "49b23429-317d-40aa-828f-3c8e96b7e317"
            }
        })
            .then(res => res.json())
            .then(json => setTracks(json.data));
    }, []);


    const handleResetClick = () => {
        onTrackSelect?.(null);
    };

    const handleClick = (trackId: string) => {
        onTrackSelect?.(trackId);
    };

    return (
        <div>
            <button onClick={handleResetClick}>reset</button>
            <hr />
            <ul>
                {tracks.map(track => (
                    <TrackItem
                        key={track.id}
                        track={track}
                        isSelected={track.id === selectedTrackId}
                        onSelect={handleClick}
                    />
                ))}
            </ul>
        </div>
    );
};