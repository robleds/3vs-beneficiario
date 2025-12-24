import React from 'react'
import { shallow } from 'enzyme'
import { Header } from 'pages/dashboard/header'
import jestShallow from 'react-test-renderer/shallow';

const renderer = new jestShallow()

describe('Dashboard : Header', () => {

    it('Renderiza corretamente', () => {
        const header = renderer.render(<Header />)
        expect(header).toMatchSnapshot()
    })

    it('Tem logo que redireciona para o dashboard', () => {
        const header = shallow(<Header />)
        const logo = header.find('#logo-link')

        expect(logo.length).toBe(1)
        expect(logo.props().to).toBe('/dashboard')
    })

    it('Tem botão menu que ativa o menu de navegação', () => {
        const header = shallow(<Header />)
        const menu = header.find('.icon-menu-header')

        // Primeiro, verifica que antes do click, o menu está fechado
        const before = {
            visibilityClassMenu: 'menu-close',
            classIconMenu: 'align-justify'
        }
        expect(header.state()).toEqual(before)

        // Ativa onClick do menu
        menu.simulate('click')

        // Depois, verifica que depois do click, o menu está aberto
        const after = {
            visibilityClassMenu: 'menu-open',
            classIconMenu: 'menu-left'
        }
        expect(header.state()).toEqual(after)

        // Ativa novamente o onClick
        menu.simulate('click')

        // E verifica que o menu volta a ficar fechado
        expect(header.state()).toEqual(before)
    })
})
