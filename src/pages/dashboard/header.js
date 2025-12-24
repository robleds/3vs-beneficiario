
import React from 'react';

import { Grid, Row, Col, Image, FormControl, Button, Glyphicon, NavDropdown, MenuItem } from 'react-bootstrap';
import { Link, withRouter } from 'react-router-dom';
import { connect } from 'react-redux';

import Menu from './menu';
import Search from './search';
import { SIGNOUT } from './../../actions/types';

import Logo from './image/3vs-logo.png';

import './../../sass/header.scss';
import { ConnectedLink } from '../../lib/link';

export class Header extends React.Component {

    state = {
        visibilityClassMenu: 'menu-close',
        classIconMenu: 'align-justify'
    }

    componentWillMount() {
        if (!this.props.token)
            this.props.history.push('/login')
    }

    componentWillUpdate() {
        if (!this.props.token)
            this.props.history.push('/login')
    }

    toggleVisibilityClassMenu = () => {
        let initialConfigMenu = {
            visibilityClassMenu: 'menu-close',
            classIconMenu: 'align-justify'
        }

        if(this.state.visibilityClassMenu == 'menu-close') {
            initialConfigMenu = {
                visibilityClassMenu: 'menu-open',
                classIconMenu: 'menu-left'
            }
        }

        this.setState(initialConfigMenu)
    }

    toggleVisibilityBgOpacity = () => {
        document.getElementsByClassName('bg-modal')[0].classList.toggle('open');
    }

    signOut = (e) => {
        e.preventDefault();
        this.props.dispatch({type: SIGNOUT})
    }

    render() {
        if (this.props.token)
        return(
            <div id="header" className={this.state.visibilityClassMenu}>
                <Grid fluid>
                    <Row>
                        <Col sm={12} md={12}>
                            <Col sm={9} md={9}>
                                <Col sm={3} md={3}>
                                    <Link to='/new-dashboard' id='logo-link'>
                                        <Image onClick={this.backHomePage} src={Logo} responsive className="header-logo" />
                                    </Link>
                                </Col>
                            </Col>

                            <Col sm={3} md={3}>
                                <div className="column-data-user">
                                <NavDropdown eventKey="4" title={`Olá ${this.props.user.nome}`} className="username" id="nav-dropdown">
                                    <MenuItem eventKey="4.1">Dados Pessoais</MenuItem>
                                    <MenuItem eventKey="4.2">Alterar Senha</MenuItem>
                                    <MenuItem eventKey="4.3">Histórico Completo</MenuItem>
                                    <MenuItem eventKey="4.3">Extrato Financeiro</MenuItem>
                                    <MenuItem eventKey="4.3">Notificações</MenuItem>
                                    <MenuItem divider />
                                    <MenuItem eventKey="4.4"><ConnectedLink to="/login" style={{padding: 0, textDecoration: 'none'}}>Desconectar</ConnectedLink></MenuItem>
                                    <div className="arrow"></div>
                                </NavDropdown>
                                <Button bsStyle="primary" onClick={this.signOut}>SAIR</Button>
                                </div>
                            </Col>
                            </Col>
                    </Row>
                </Grid>
                <Menu />
            </div>
        )
        else return null
    }
}

const mapStateToProps = state => ({
    token: state.auth.token,
    user: state.auth.user
})

export default connect(mapStateToProps)(withRouter(Header))