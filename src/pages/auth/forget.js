import React from 'react';
import { Button, FormControl, FormGroup, Grid, HelpBlock, Image, Row } from 'react-bootstrap';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom'

import './../../sass/login.scss';
import iconLogin from './image/login-icon.png';
import { attemptConnection, signIn } from '../../actions/a_auth'
import { clearState } from './../../lib/storage'
import { VERSION } from '../../setup/config'


export class Forget extends React.Component {
    constructor(props, context) {
        super(props, context);

        this.state = {
            // Declaração dos valores iniciais dos campos via props (melhora a testabilidade)
            fields: {
                "email": props.email,
            },
            errors: {}
        };
    }

    handleValidation = () => {
        let fields = this.state.fields;
        let errors = {};
        let formIsValid = true;

        //Email
        if (!fields["email"]) {
            formIsValid = false;
            errors["email"] = "Entre com um endereço de email válido.";
        }

        if (typeof fields["email"] !== "undefined") {
            // let emailValid = fields["email"].match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i);
            let emailValid = true

            if (!emailValid) {
                formIsValid = false;
                errors["email"] = "Entre com um endereço de email válido.";
            }
        }

        this.setState({ errors: errors });
        return formIsValid;
    }

    contactSubmit = (event) => {
        clearState();
        event.preventDefault()
        if (this.handleValidation()) {
            // Node.js e portanto o jest não gostam de função definidas no browser.
            // alert("Autenticação concluída.");

            let { email } = this.state.fields

            // FIXME: connect with API
            return this.props.dispatch(signIn(email))
                .then(() => {
                    if (false) {
                        let errors = this.state.errors
                        errors['email'] = 'Feito! Foi enviado um email com o processo de recuperação da sua senha.'
                        this.setState({ errors: errors })
                    } else {
                        let errors = this.state.errors
                        errors['email'] = 'Sem API disponívei para este recurso.'
                        this.setState({ errors: errors })
                    }
                })
        }
    }

    handleChange = (field, e) => {
        let fields = this.state.fields;
        fields[field] = e.target.value;
        this.setState({ fields });
    }

    handleFocus = (field, e) => {
        let errors = this.state.errors;
        errors[field] = '';
        this.setState({ errors });
    }

    render() {
        let button_enter
        button_enter = <Button type="submit" bsSize="lg" className="w-100 button-login" onClick={this.contactSubmit}>RECUPERAR</Button>
        return (
            <div id="login">
                <div className="bg-forget"></div>
                <Grid>
                    <Row>
                        <div id="wrapper-form">
                            <Image src={iconLogin} responsive className="icon-login" />
                            <h2 className="title-login">Esqueci a Senha</h2>
                            <p className="text-login">
                                <Link to="/login">
                                    Ir para tela de Login
                                </Link>
                            </p>
                            <form className="form-login">
                                <FormGroup
                                    bsSize="lg"
                                    controlId="formBasicEmail"
                                    validationState={this.state.errors.email ? 'error' : null}>

                                    <FormControl
                                        type="text"
                                        value={this.state.fields["email"]}
                                        placeholder="Digite seu Email"
                                        onChange={(e) => this.handleChange("email", e)}
                                        onFocus={() => this.handleFocus('email')}
                                        // disabled={!this.props.online}
                                    />
                                    <FormControl.Feedback />
                                    {this.state.errors["email"] && <HelpBlock>{this.state.errors["email"]}</HelpBlock>}

                                </FormGroup>

                                {button_enter}
                            </form>
                            <br />
                            <p className='version-text'>{ 'version ' +VERSION }</p>
                        </div>
                    </Row>
                </Grid>
            </div>
        )
    }
}

const mapStateToProps = state => ({
    
})

const mapDispatchToProps = dispatch => bindActionCreators({
    signIn,
}, dispatch)

export default connect(mapStateToProps)(Forget)