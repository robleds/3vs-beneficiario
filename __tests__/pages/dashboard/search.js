import React from 'react'
import { shallow, mount } from 'enzyme'
import Search from 'pages/dashboard/search'
import jestShallow from 'react-test-renderer/shallow';

const renderer = new jestShallow()

describe('Dashboard : Search', () => {

    it('Renderiza corretamente', () => {
        const search = renderer.render(<Search/>)
        expect(search).toMatchSnapshot()
    })

    it('Contém input com placeholder correto', () => {
        const search = shallow(<Search/>)
        const input = search.find('input')

        expect(input).toHaveLength(1)
        expect(input.props().placeholder.indexOf("Pesquisar")).toBeGreaterThanOrEqual(0)
    })

    it('Não renderiza caixa de sugestões sem focus', () => {
        const search = shallow(<Search/>)
        const suggestions = search.find('.wrapper-search-results')

        expect(suggestions.length).toBe(0)
    })

    it('Renderiza caixa de sugestões com focus', () => {
        const spy = jest.spyOn(Search.prototype, 'toggleVisibilityBgOpacity')
        spy.mockImplementation(() => {})

        const search = mount(<Search/>)
        const input = search.find('input')

        input.simulate('focus')
        // const suggestions = search.find('.wrapper-search-results')

        // expect(suggestions.length).toBe(1)
        expect(spy).toHaveBeenCalled()
    })
})