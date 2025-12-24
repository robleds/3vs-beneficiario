import React, { Component } from 'react';
import GoogleMapReact from 'google-map-react';
import { customDistanceToMouse } from './../../lib/custom_distance';
import { getScale, getRealFromTo } from './../../lib/calc_markers_visibility';

const K_MARGIN_TOP = 30;
const K_MARGIN_RIGHT = 30;
const K_MARGIN_BOTTOM = 30;
const K_MARGIN_LEFT = 30;
const K_HOVER_DISTANCE = 30;

class NewMap extends Component {

    // static propTypes = {
    //     onCenterChange: PropTypes.func, // @controllable generated fn
    //     onZoomChange: PropTypes.func, // @controllable generated fn
    //     onBoundsChange: PropTypes.func,
    //     onMarkerHover: PropTypes.func,
    //     onChildClick: PropTypes.func,
    //     center: PropTypes.any,
    //     zoom: PropTypes.number,
    //     markers: PropTypes.any,
    //     visibleRowFirst: PropTypes.number,
    //     visibleRowLast: PropTypes.number,
    //     maxVisibleRows: PropTypes.number,
    //     hoveredRowIndex: PropTypes.number,
    //     openBallonIndex: PropTypes.number
    // }
    
    static defaultProps = {
        center: {
            lat: -22.8637436,
            lng: -43.4772945
        },
        visibleRowFirst: -1,
        visibleRowLast: -1,
        hoveredRowIndex: -1,
        height: 100,
    };

    constructor(props) {
        super(props);
    }

    componentDidMount() {

    }
    
    _onBoundsChange = (center, zoom, bounds, marginBounds) => {
        if (this.props.onBoundsChange) {
          this.props.onBoundsChange({center, zoom, bounds, marginBounds});
        } else {
          this.props.onCenterChange(center);
          this.props.onZoomChange(zoom);
        }
    }
    
    _onChildClick = (key) => {
        this.props.onChildClick(Number(key));
    }

    _distanceToMouse = customDistanceToMouse;

    render() {

        const Markers = this.props.markers && this.props.markers
            .map((marker, index) => {
                return (<AnyReactComponent
                            key={index}
                            id={index}
                            lat={marker.Endereco.Coordenadas.Latitude}
                            lng={marker.Endereco.Coordenadas.Longitude}
                            text={marker.Nome}
                            desc={marker.Endereco.Logradouro}
                            extra={marker.HorarioFuncionamento} />)
            });

        if (this.props.markers.length <= 0) {
            return <div />
        }

        const zoom = 14;
        const itenSelected = this.props.itenSelected;
        const mapCenter = {
            lat: this.props.markers[itenSelected].Endereco.Coordenadas.Latitude,
            lng: this.props.markers[itenSelected].Endereco.Coordenadas.Longitude
        };
        return (
            <div style={{ height: this.props.height }}>
                <GoogleMapReact
                    bootstrapURLKeys={{ key: 'AIzaSyBpBPGjznVHdiTf4_YJGVadBj5kVkWmzJ0' }}
                    center={mapCenter}
                    zoom={zoom}
                    onChange={this._onBoundsChange}
                    onChildClick={this._onChildClick}>
                        { Markers }
                </GoogleMapReact>
            </div>
        );
    }
}


import newMarker from './../../resources/marker-new-label-mini-medicines.png';
import pixel from './../../resources/pixel.png';
const AnyReactComponent = ({ text, desc, extra, id }) => <div key={id}>
    <div>
        {/* <div style={{ position: 'absolute' }}>
            <img src={pixel} />
        </div> */}
        <div style={{ position: 'absolute', bottom: -10, left: -9 }}>
            <img src={newMarker} />
        </div>
        {/* <div style={{
            position: 'absolute',
            bottom: 78,
            left: -98,
            textAlign: 'center',
            width: 202,
            height: 77,
            overflow: 'hidden',
            backgroundColor: '#6c2092'
        }}>
            <div style={{color:'#FFFFFF'}}>
                <h5>{text}</h5>
                <p>{desc}</p>
                <p>{extra}</p>
            </div>
        </div> */}
    </div>
</div>;


export default NewMap;