import React from 'react'
import shallow from 'react-test-renderer/shallow';

import { SIGNIN } from 'actions/types';
import { Menu } from 'pages/dashboard/menu'
import locations from 'reducers/r_location'
import { toSlug } from '../../../src/lib/slugs';


const renderer = new shallow()

describe('Dashboard : Menu', () => {

    // Vamos pegar a saída do reducer de locations para testar o menu
    // Supomos aqui que locations funciona perfeitamente!
    const modules = [
        { 
            modulo: 'Agendamento', 
            link: '/agendamento', 
            submodules: [
                { modulo: 'Beneficiário', link: '/agendamento/beneficiario' },
                { modulo: 'Prestador', link: '/agendamento/prestador' },
            ] 
        },
        { modulo: 'Consultas', link: '/consultas' },
        { modulo: 'Exames', link: '/exames' }
    ]

    const action = { type: SIGNIN, modules }
    const state = locations(undefined, action)

    it('Renderiza corretamente com menu vazio', () => {
        const menu = renderer.render(<Menu nodes={[]}/>)
        expect(menu).toMatchSnapshot()
    })

    it('Renderiza corretamente com menu não vazio', () => {
        const menu = renderer.render(<Menu nodes={state.head.children}/>)
        expect(menu).toMatchSnapshot()
    })

    it('Renderiza corretamente com tail em item pai', () => {
        // Ativa o primeiro filho
        const tail = state.head.children['agendamento']
        const menu = renderer.render(<Menu nodes={state.head.children} tail={tail}/>)
        expect(menu).toMatchSnapshot()
    })

    it('Renderiza corretamente com tail em item filho', () => {
        // Ativa o filho do primeiro filho
        const tail = state.head.children['agendamento'].children['beneficiario']
        const menu = renderer.render(<Menu nodes={state.head.children} tail={tail}/>)
        expect(menu).toMatchSnapshot()
    })
})