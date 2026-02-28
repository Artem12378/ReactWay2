import './App.css'
import {useEffect, useState} from "react";





function App() {



    const [selectedTrackId, setSelectedTrackId] = useState(null)
    const [tracks, setTracks] = useState(null)

    useEffect(() => {
        console.log('effect')
        fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks',{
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



    return (
        <div>
            <h1>Musicfun Player</h1>
            <button onClick={()=>setSelectedTrackId(null)} >reset selection  </button>
            <ul>
            {
                tracks.map((track) => {
                    return (

                            <li key={track.id} style={{
                                border: track.id === selectedTrackId ? '1px solid orange' : 'none'
                            }}>
                                <div onClick={()=>setSelectedTrackId(track.id)}>
                                    {track.attributes.title}
                                </div>
                                <audio src={track.attributes.attachments[0].url} controls></audio>
                            </li>

                    )
                })
            }
            </ul>

        </div>
    )
}

export default App
