import React from 'react';
import { connect } from 'react-redux';
import { Modal, Image, Button } from 'react-bootstrap';

import apolice1 from './../resources/1_36_1391_993180_1141053_7_18568011_0_APLApolice-1.jpg';
import apolice2 from './../resources/1_36_1391_993180_1141053_7_18568011_0_APLApolice-2.jpg';

class Apolice extends React.Component {
    render() {
        return (
            <React.Fragment>
                <main>

                    <Modal show={this.props.show} onHide={this.props.onClose}>
                        <Modal.Header>
                            <Modal.Title></Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <div>
                                <Image responsive src={apolice1}/>
                            </div>
                            <div>
                                <Image responsive src={apolice2}/>
                            </div>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button style={{marginTop:20}} onClick={this.props.onClose} bsStyle="primary">FECHAR</Button>
                        </Modal.Footer>
                    </Modal>

                </main>
            </React.Fragment>
        )
    }
}

const mapStateToProps = state => ({

})

export default connect(mapStateToProps)(Apolice)