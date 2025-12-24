import React from 'react';
import { connect } from 'react-redux';
import { Modal, Button } from 'react-bootstrap';

class MapRoutes extends React.Component {
    createMarkup() {
        // return {__html: 'First &middot; Second'};
        return {__html: '<iframe src="https://www.google.com" width="540" height="450"></iframe>'};
    }
    render() {
        return (
            <React.Fragment>
                <main>

                    <Modal show={this.props.show} onHide={this.props.onClose}>
                        <Modal.Header closeButton>
                        </Modal.Header>
                        <Modal.Body>
                                {/* {window.open('https://www.google.com/maps/dir/Current+Location/'+this.props.path,'_blank')} */}
                                {/* {'https://www.google.com/maps/dir/Current+Location/'+this.props.path} */}
                                <div>
                                    <div dangerouslySetInnerHTML={this.createMarkup()} />
                                </div>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button onClick={this.props.onClose} bsStyle="primary">FECHAR</Button>
                        </Modal.Footer>
                    </Modal>

                </main>
            </React.Fragment>
        )
    }
}

const mapStateToProps = state => ({

})

export default connect(mapStateToProps)(MapRoutes)