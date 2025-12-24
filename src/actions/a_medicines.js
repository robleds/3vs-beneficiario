import { API } from '@doctorweb/endpoints';
import { apex, endpoints } from '../setup/urls';
import { FARMACIAS_VIDALINK, INDEX_SELECTED } from './types';

export const compare = (a,b) => {
    if (a.Endereco.Coordenadas.Latitude < b.Endereco.Coordenadas.Latitude)
      return 1;
    if (a.Endereco.Coordenadas.Latitude > b.Endereco.Coordenadas.Latitude)
      return -1;
    return 0;
}

export const farmaciaSelected = (index) => (dispatch) => {
    dispatch({
        type: INDEX_SELECTED,
        payload: index,
    })
}

export const hasLatLng = (value) => {
    // console.log(value.Endereco.Coordenadas.Latitude === 0);
    return value.Endereco.Coordenadas.Latitude !== 0;
}

export const farmaciasVidalink = () => (dispatch) => {
    const params = {
        "uf":"RJ",
        "cidade":"rio de janeiro",
        "bairro":""	
    }
    const server = new API(apex, null, params)
    return server.post(endpoints.apex.farmaciasVidalink)
        .then((result) => {
            if ('codErro' in result) {
                dispatch({
                    type: FARMACIAS_VIDALINK,
                    payload: [],
                })
            }
            else {
                result.sort(compare);
                dispatch({
                    type: FARMACIAS_VIDALINK,
                    payload: result.filter(hasLatLng),
                })
            }
        })
        .catch((error) => {
            dispatch({
                type: FARMACIAS_VIDALINK,
                payload: [],
            })
        })
}