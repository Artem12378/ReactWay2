type GetTrackDetailsOutput = {
data:GetTrackDetailsOutputData
}

export  type GetTrackDetailsOutputData = {
    trackId: string
    attributes: {
        title: string
        lyrics?: string | null
    }
}

export type TrackAttachment={
    url:string
}


export type TrackListItemAttributes = {
    title: string,
    attachments:Array<TrackAttachment>
}

export type TrackListItemOutput = {
    id: string,
    attributes: TrackListItemAttributes
}

export type GetTrackListOutput = {
    data:Array<TrackListItemOutput>
}

export const getTrack =(trackId:string) => {
    const promise:Promise<GetTrackDetailsOutput> = fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks/' + trackId, {
        headers: {
            'api-key': '49b23429-317d-40aa-828f-3c8e96b7e317'
        },
    }).then(res => res.json())

    return promise

}

export const getTracks =() => {
    const promise:Promise<GetTrackListOutput> = fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks', {
        headers: {
            'api-key': '49b23429-317d-40aa-828f-3c8e96b7e317'
        },
    }).then(res => res.json())

    return promise

}