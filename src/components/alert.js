import React from 'react';
import { connect } from 'react-redux';
import { Modal, Button, Glyphicon } from 'react-bootstrap';

class Alert extends React.Component {
    render() {
        return (
            <React.Fragment>
                <main>

                    <Modal show={this.props.show} onHide={this.props.onClose}>
                        <Modal.Header>
                            <Modal.Title>Seja bem vindo a 3VS</Modal.Title>
                        </Modal.Header>
                        <Modal.Footer>
                            <Modal.Title>
                                Registro feito com sucesso!
                                <br />
                                <Glyphicon glyph="glyphicon glyphicon-ok" />
                            </Modal.Title>
                            <Button style={{marginTop:20}} onClick={this.props.onClose} bsStyle="primary">ENTRAR</Button>
                        </Modal.Footer>
                    </Modal>

                </main>
            </React.Fragment>
        )
    }
}

const mapStateToProps = state => ({

})

export default connect(mapStateToProps)(Alert)