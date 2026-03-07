import {useEffect, useState} from "react";


export const TrackDetail = (props) => {

    const [selectedTrack, setSelectedTrack] = useState(null);


    useEffect(() => {

        if (!props.trackId) {
            setSelectedTrack(null)
            return;
        }

        fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks/' + props.trackId, {
            headers: {
                'api-key': '49b23429-317d-40aa-828f-3c8e96b7e317'
            },
        }).then(res => res.json())

            .then(json => {

                setSelectedTrack(json.data)
            })
    }, [props.trackId]);

    return (
    <div>
        <h3>Details</h3>


        {!selectedTrack && !props.trackId && 'Track is not selected '}
        {!selectedTrack && props.trackId && 'Loading...'}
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

