import PropTypes from 'prop-types';
import React from 'react';
import { createPortal } from 'react-dom';
import { GoogleMap, withGoogleMap, withScriptjs } from 'react-google-maps';
import { compose, withProps, withStateHandlers } from "recompose";
import { google_api_key } from '../setup/config';

import mapstyle from '../resources/mapstyle.json';
import '../sass/map.scss';

const preprocessors = compose(
    withProps({
        googleMapURL: "https://maps.googleapis.com/maps/api/js?key="+google_api_key+"&v=3.exp&libraries=geometry,drawing,places",
        loadingElement: <div style={{ height: `100%` }} />,
        containerElement: <div className='wrapper-map' id='wrapper-map' />,
        mapElement: <div style={{ height: `100%` }} />,
    }),
    withStateHandlers(() => ({
        openKey: "",
        isOpen: false,
        currentDay: '',
        currentHours: [],
        currentObjHours: [],
        count: 0,
        limitedZoom: undefined,
        map: null,
    }), {
        getReference: () => (map) => {
            return { map }
        },
        limitZoom: ({ map }) => () => {
            let currentZoom = map.getZoom()
            if (currentZoom > 13) currentZoom = 13
            return {
                limitedZoom: currentZoom
            }
        },
    }),
    withScriptjs,
    withGoogleMap,
)

export const ProppedMap = preprocessors((props) => {

        const bounds = new window.google.maps.LatLngBounds();
        let coordinates = [];
        if(props.locations.length > 0) {
            coordinates = props.locations.map(loc => {
                const { latitude, longitude } = loc;
                const latLng = new window.google.maps.LatLng(latitude, longitude);
                bounds.extend(latLng);
                return latLng;
            });
        }
        else {
            const RJ1 = new google.maps.LatLng(-22.8704302, -43.4330947);
            const RJ2 = new google.maps.LatLng(-22.8932042, -43.2552535);
            const RJ3 = new google.maps.LatLng(-23.0897873, -43.4845931);
            bounds.extend(RJ1);
            bounds.extend(RJ2);
            bounds.extend(RJ3);
        }

        return (
            <React.Fragment>
                <GoogleMap
                    defaultZoom={props.zoom}
                    defaultCenter={props.center}
                    defaultOptions={{ styles: mapstyle }}
                    ref={map => {
                        if(map) {
                            // Apenas a seguinte linha deveria estar nessa função.
                            props.getReference(map)
                            // O resto (abaixo) deveria estar em outra função, utilizando a referência
                            // salva acima.
                            map.fitBounds(bounds)
                            if(!map.props.children || map.props.children.length == 0) {
                                map.panTo(props.center)
                            }
                        }
                    }}
                    zoom={props.limitedZoom}
                    onZoomChange={()=>{}}
                >
                { props.locations &&
                    coordinates.map((loc, key) => props.children(props.locations[key], key))
                }
                </GoogleMap>
                { props.disabled &&
                    <MapControl>
                        <div className="disabled-map-warning">
                            <span>{props.disabledMessage}</span>
                        </div>
                    </MapControl>
                }
            </React.Fragment>
        )


    }
)

ProppedMap.propTypes = {
    children: PropTypes.func,
    locations: PropTypes.arrayOf(
        PropTypes.shape({
            latitude: PropTypes.oneOfType([
                PropTypes.string,
                PropTypes.number
            ]),
            longitude: PropTypes.oneOfType([
                PropTypes.string,
                PropTypes.number
            ]),
            title: PropTypes.string,
            type: PropTypes.string,
        })
    ),
    center: PropTypes.shape({
        lat: PropTypes.number.isRequired,
        lng: PropTypes.number.isRequired,
    }),
    zoom:  PropTypes.number.isRequired,
    disabled: PropTypes.bool,
}
ProppedMap.defaultProps = {
    center: {lat: -23.009274, lng: -43.295355 },
    zoom: 15,
    disabled: false,
    disabledMessage: "Desativado"
}

export class MapControl extends React.Component {

    componentWillMount() {
        this.controlDiv = document.getElementById('wrapper-map')
    }

    render() {
        return createPortal(this.props.children, this.controlDiv)
    }
}


/*
* AgendamentoMap - Componente Exemplo que utiliza o ProppedMap
* Note o objeto locations, que deveria vir do webservice externo (redux).
* Há também a função select que imagino que faz a interação com o formulário.
*/

const locations = [
    {
        lat: -23.008974,
        lng: -43.296455,
        title: 'Dr. Felipe Cunha',
        type: 'Cardiologista',
    },
    {
        lat: -23.009334,
        lng: -43.295255,
        title: 'Dra. Elzira Nunes',
        type: 'Endocrinologista'
    },
    {
        lat: -23.010189,
        lng: -43.294335,
        title: 'Dr. Fábio Enúncio',
        type: 'Alergista'
    },
]

class AgendamentoMap extends React.Component {
    select= (key) => {
        console.log('AgendamentoMap', locations[key])
    }

    render() {
        return (
            <ProppedMap
                locations={locations}
                // center={{lat: -34.397, lng: 150.644}}
                // zoom={8}
                select={this.select}
            />
        )
    }
}

export default AgendamentoMap