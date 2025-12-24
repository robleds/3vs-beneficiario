import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux'
import { Grid, Modal, Row } from 'react-bootstrap';
// import SuccessPage, { Payment } from '../../components/forms/payment';
// import TestForm from './../../components/forms/specialty';
// import MethodPayment from './../../components/lightbox/methodPayment';
// import MultiStep from './../../lib/multistep';
import './../../sass/create-schedule.scss';
import NewMap from './new_map';
import MedicineCards from './cards'
import { farmaciasVidalink, farmaciaSelected } from './../../actions/a_medicines'



const _headerHeight = 0;
const _mapPercent = 0.82;
const _thumbPercent = 0.18;

class Vidalink extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            mapHeight: (window.innerHeight - _headerHeight) * _mapPercent,
            thumbsHeight: (window.innerHeight - _headerHeight) * _thumbPercent,
        }
        this.onItemSelected = this.onItemSelected.bind(this);
    }

    componentDidMount() {
        window.addEventListener('resize', this.handleResize.bind(this));
        this.props.farmaciasVidalink();
    }

    handleResize() {
        this.setState({
            mapHeight: (window.innerHeight - _headerHeight) * _mapPercent,
            thumbsHeight: (window.innerHeight - _headerHeight) * _thumbPercent,
        });
    }

    onItemSelected(param) {
        console.log('onItemSelected', param);
        this.props.farmaciaSelected(param);
    }

    render() {
        return (
            <React.Fragment>
                <main className="app-main" style={{ marginLeft: 0 }}>
                    <div id="create-schedule">
                        <div className="consult-form-header">
                            <h1>MEDICAMENTOS</h1>
                            <button onClick={() => this.props.history.push('/new-dashboard')}>VOLTAR</button>
                        </div>
                        <Grid fluid>
                            <Row>
                                <div style={{display:'flex', flexDirection:'column'}}>
                                    
                                    <div style={{ height: this.state.mapHeight }}>
                                        <NewMap
                                            height={this.state.mapHeight}
                                            markers={this.props.farmacias_vidalink}
                                            onChildClick={this.onItemSelected}
                                            itenSelected={(this.props.farmacia_selected)}
                                            onItemSelected={this.onItemSelected}
                                            onMarkerHover={()=>{}}
                                            onBoundsChange={()=>{}}
                                            onCenterChange={()=>{}}
                                            onZoomChange={()=>{}}
                                            />
                                    </div>

                                    <div style={{ height: this.state.thumbsHeight, backgroundColor: '#DDD', display:'flex', alignItems:'center' }}>
                                        {this.props.farmacias_vidalink.length>0 && 
                                            <MedicineCards
                                                data={this.props.farmacias_vidalink}
                                                itenSelected={this.props.farmacia_selected}
                                                onItemSelected={this.onItemSelected} />}
                                    </div>

                                </div>
                            </Row>
                        </Grid>
                    </div>
                </main>
            </React.Fragment>
        )
    }
}

const mapStateToProps = state => ({
    farmacias_vidalink: state.farmacias_vidalink.itens,
    farmacia_selected: state.farmacias_vidalink.selected,
})


const mapDispatchToProps = dispatch => bindActionCreators({
    farmaciasVidalink,
    farmaciaSelected,
}, dispatch)

export default connect(
    mapStateToProps,
    mapDispatchToProps,
)(Vidalink)
