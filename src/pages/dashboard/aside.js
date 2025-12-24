import React from 'react'
import { Image, Glyphicon, ListGroup, ListGroupItem, Panel } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import './../../sass/aside.scss'

import avatarDefault from './../../resources/avatar-user-default.png';
//import Logo from './image/3vs-logo.png';


export default props => (

    <aside className={ props.sideMenu ? 'app-left-sidebar make-me-sticky ' : 'app-left-sidebar make-me-sticky hideMenuMobile' }>
        <div className='wrapper-content-avatar' style={{
            // height: avatarDefault === null ? '190px' : 'auto'
        }}>
        <i class='fas fa-bars'
            onClick={props.handleMenu}></i>
            <Image src={avatarDefault === null ? Logo : avatarDefault} responsive
                style={{
                    // maxHeight: '190px',
                    // maxWidth: '90%',
                    paddingTop: avatarDefault === null ? '30px' : 'auto'
                }} />
            <div className='overbox-black-opacity'></div>
            <div className='overbox-black'>
                <p>{props.user.nome}</p>
            </div>
        </div>

        <p className='date-user-aside'>{props.date}</p>

        <Panel defaultExpanded style={{ marginBottom: 0 }}>
            <Panel.Heading  >
                <Panel.Title toggle className='collapsed'>
                    <i className='far fa-calendar-check' /> AGENDAMENTOS <i className='fas fa-angle-left' style={{ marginLeft: '38px' }} />
                </Panel.Title>
            </Panel.Heading>
            <Panel.Collapse>
                <Panel.Body>
                    <ListGroup>
                        <Link to="/dashboard" style={{ textDecoration: 'none' }} onClick={props.handleMenu}>
                            <ListGroupItem style={{ borderBottom: 'none' }} > HISTÓRICO</ListGroupItem>
                        </Link>
                        <Link to="/create" style={{ textDecoration: 'none' }}>
                            <ListGroupItem style={{ borderBottom: 'none' }}> NOVA CONSULTA</ListGroupItem>
                        </Link>
                        <Link to="/exam" style={{ textDecoration: 'none' }}>
                            <ListGroupItem> NOVO EXAME</ListGroupItem>
                        </Link>
                    </ListGroup>
                </Panel.Body>
            </Panel.Collapse>
        </Panel>

        <ListGroup>
            <Link to="/medicine" style={{ textDecoration: 'none', cursor: 'pointer' }}>
                <ListGroupItem><i className='fas fa-pills' /> MEDICAMENTOS</ListGroupItem>
            </Link>
            <div onClick={props.seeApolice} style={{ textDecoration: 'none', cursor: 'pointer' }}>
                <ListGroupItem><i className='fas fa-unlock-alt' /> SEGUROS</ListGroupItem>
            </div>
        </ListGroup>

        <Panel defaultExpanded>
            <Panel.Heading >
                <Panel.Title toggle className='collapsed'>
                    <i className='fas fa-heartbeat' />MINHA CONTA <i className='fas fa-angle-left' />
                </Panel.Title>
            </Panel.Heading>
            <Panel.Collapse>
                <Panel.Body>
                    <ListGroup>
                        <Link to="#" style={{ textDecoration: 'none' }} onClick={props.seeSubscription}>
                            <ListGroupItem style={{ borderBottom: 'none' }} >
                                {props.messages.subscription && <Glyphicon style={{paddingRight:'5px'}} glyph="ok"/>}
                                {!props.messages.subscription && <Glyphicon style={{paddingRight:'5px'}} glyph="ban-circle"/>}
                                    ASSINATURA
                            </ListGroupItem>
                        </Link>
                        {/* <Link to="#" style={{ textDecoration: 'none' }}>
                            <ListGroupItem style={{ borderBottom: 'none' }}> DEPENDENTES</ListGroupItem>
                        </Link> */}
                        <Link to="#" style={{ textDecoration: 'none' }} onClick={props.seeDisclaimer}>
                            <ListGroupItem style={{ borderBottom: 'none' }}> DISCLAIMER</ListGroupItem>
                        </Link>
                    </ListGroup>
                </Panel.Body>
            </Panel.Collapse>
        </Panel>

        <div className="points-group-aside">
            <ListGroup>
                <div style={{ cursor: 'pointer' }} onClick={props.logout}>
                    <ListGroupItem><i className='fas fa-sign-out-alt' /> SAIR</ListGroupItem>
                </div>
            </ListGroup>
            {/* <div className='heart-rounded'>
                <Glyphicon glyph="heart" />
            </div>
            <span>
                <p>0 pontos</p>
                <p>atualizado em 13/11/18</p>
            </span> */}
        </div>
    </aside>
)