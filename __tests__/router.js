import React from 'react'
import { MemoryRouter as Router, Route, Redirect } from 'react-router-dom'
import renderer from 'react-test-renderer'
import { mount } from 'enzyme'
import { PrivateRoute } from 'router'

describe('PrivateRoute', () => {

    /*
        hideErrors - Inibidor/Desinibidor de log de erro
        
        Tome muito cuidado ao utilizar hideErrors! Qualquer erro será inibido!
        Só faz sentido usar o hideErrors para inibir erros esperados, para evitar
        poluição do log.
    */
   let logger = jest.spyOn(console, 'error')
   const hideErrors = () => logger.mockImplementation(() => {})
   const showErrors = () => {
       logger.mockRestore()
       logger = jest.spyOn(console, 'error')
   }


    const Component = () => (
        <div>
            <span>Mocked Component</span>
        </div>
    )

    const renderPrivateRoute = (auth) => {
        return mount(
            <Router>
                <PrivateRoute
                    path="/component" 
                    component={Component} 
                    auth={auth}
                />
            </Router>
        )
    }

    it('Gera rota acessível quando autenticado', () => {
        const auth = {
            token: "1234567890",
            expiresOn: new Date(Date.now() + 60000) // Daqui a 1 minuto
        }

        const privateRoute = renderPrivateRoute(auth)
        const route = privateRoute.find(Route)
        expect(route.props().render().type).toBe(Component)
    })

    it('Gera rota acessível quando autenticado com data em formato string', () => {
        const auth = {
            token: "1234567890",
            expiresOn: JSON.stringify(new Date(Date.now() + 60000)) // Daqui a 1 minuto
        }

        const privateRoute = renderPrivateRoute(auth)
        const route = privateRoute.find(Route)
        expect(route.props().render().type).toBe(Component)
    })

    it('Gera redirect quando token é ""', () => {
        let auth = {
            token: "",
            expiresOn: new Date(Date.now() + 60000) // Daqui a 1 minuto
        }

        const privateRoute = renderPrivateRoute(auth)
        const route = privateRoute.find(Route)
        expect(route.props().render().type).toBe(Redirect)
    })

    it('Gera redirect quando token é undefined', () => {
        let auth = {
            token: undefined,
            expiresOn: new Date(Date.now() + 60000) // Daqui a 1 minuto
        }

        hideErrors()
        const privateRoute = renderPrivateRoute(auth)
        showErrors()

        const route = privateRoute.find(Route)
        expect(route.props().render().type).toBe(Redirect)
    })

    it('Gera redirect quando token é null', () => {
        let auth = {
            token: null,
            expiresOn: new Date(Date.now() + 60000) // Daqui a 1 minuto
        }


        hideErrors()
        const privateRoute = renderPrivateRoute(auth)
        showErrors()

        const route = privateRoute.find(Route)
        expect(route.props().render().type).toBe(Redirect)
    })

    it('Gera redirect quando token existe mas está expirado', () => {
        let auth = {
            token: "1234567890",
            expiresOn: new Date(Date.now() - 60000) // 1 minuto atrás atrás.
        }

        const privateRoute = renderPrivateRoute(auth)
        const route = privateRoute.find(Route)
        expect(route.props().render().type).toBe(Redirect)
    })

    it('Gera redirect quando token existe mas a expiração é null', () => {
        let auth = {
            token: "1234567890",
            expiresOn: null
        }

        const privateRoute = renderPrivateRoute(auth)
        const route = privateRoute.find(Route)
        expect(route.props().render().type).toBe(Redirect)
    })

    it('Gera redirect quando token existe mas a expiração é undefined', () => {
        let auth = {
            token: "1234567890",
            expiresOn: undefined
        }

        const privateRoute = renderPrivateRoute(auth)
        const route = privateRoute.find(Route)
        expect(route.props().render().type).toBe(Redirect)
    })

    it('Redirect gerado aponta para /login', () => {
        let auth = {
            token: ""
        }

        const privateRoute = renderPrivateRoute(auth)
        const route = privateRoute.find(Route)
        expect(route.props().render().props.to).toBe("/login")
    })
})