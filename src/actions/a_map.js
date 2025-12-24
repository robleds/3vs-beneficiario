import { API } from '@doctorweb/endpoints';
import { geocode, endpoints } from '../setup/urls';
import { GEOCODE_ADDRESS } from './types';
import { google_api_key } from '../setup/config';

export const geocodeAddress = address => (dispatch) => {
    const server = new API(geocode)
    server.headers = {}

    return server.get(endpoints.geocode.json, { address, key: google_api_key })
        .then((json) => {
            dispatch({
                type: GEOCODE_ADDRESS,
                address: json.results[0],
            })
        })
        .catch(err => console.log(err))
}

export const geocodeCoordinate = (latitude, longitude) => (dispatch) => {
    const server = new API(geocode)
    server.headers = {}

    const params = {
        key: google_api_key,
        latlng: `${latitude}, ${longitude}`,
    }
    return server.get(endpoints.geocode.json, params)
        .then((json) => {
            dispatch({
                type: GEOCODE_ADDRESS,
                address: json.results[0],
            })

            return json.results[0]
        })
        .catch(err => console.log(err))
}
