import React from 'react';
import { connect } from 'react-redux';
import { Modal, Image, Button } from 'react-bootstrap';
import SplashSubscriptionImage from './../resources/splash-subscription-3vs.png';

class Subscription extends React.Component {
    render() {
        return (
            <React.Fragment>
                <main>

                    <Modal
                        // onHide={this.props.onClose}
                        show={this.props.show}>
                            <Modal.Header>
                                <Modal.Title>Plano de Adesão 3VS • Terceira Via em Saúde</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                                <div style={{alignItems:'center'}}>
                                    <Image src={SplashSubscriptionImage} thumbnail />
                                </div>
                            </Modal.Body>
                            <Modal.Footer>
                                <Button style={{marginTop:10, marginBottom:10, fontSize:12}} onClick={this.props.onClose} bsStyle="secondary">CANCELAR</Button>
                                <Button style={{marginTop:10, marginBottom:10}} onClick={this.props.onAccept} bsStyle="primary">AVANÇAR</Button>
                            </Modal.Footer>
                    </Modal>

                </main>
            </React.Fragment>
        )
    }
}

const mapStateToProps = state => ({

})

export default connect(mapStateToProps)(Subscription)