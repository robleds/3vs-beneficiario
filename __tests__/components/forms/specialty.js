import React from 'react'
import { shallow } from 'enzyme'
import renderer from 'react-test-renderer'
import { Specialty } from 'components/forms/specialty'

describe('Specialty', () => {
    const areas = ['Cardiologia', 'Fisioterapia', 'Nutrição']
    const specialties = ['Eletrofisiologia', 'Bioquímica Cardíaco']

    const warn = jest.spyOn(console, 'warn')
    warn.mockImplementation(() => {})

    const getSpecialties = jest.fn()
    getSpecialties.mockImplementation(() => new Promise(resolve => resolve()))

    beforeEach(() => {
        warn.mockReset()
    })

    it('Renderiza corretamente em forma fechada', () => {
        const tree = renderer.create(<Specialty />).toJSON()
        expect(tree).toMatchSnapshot()
    })

    it('Renderiza corretamente em forma aberta', () => {
        const tree = renderer.create(<Specialty open areas={areas} />).toJSON()
        expect(tree).toMatchSnapshot()
    })

    it('Renderiza corretamente em forma aberta com especialidades', () => {
        const tree = renderer.create(<Specialty open areas={areas} specialties={specialties} />).toJSON()
        expect(tree).toMatchSnapshot()
    })

    it('Inicialmente contém apenas um input, de área', () => {
        const form = shallow(<Specialty open />)
        const area = form.find('[placeholder="Área"]')
        const spec = form.find('[placeholder="Especialidade"]')
        expect(area).toHaveLength(1)
        expect(spec).toHaveLength(0)
    })

    it('Quando fechado exibe apenas o resumo', () => {
        const form = shallow(<Specialty />)
        const inputs = form.find('input')
        const summary = form.find('.resumo')

        expect(inputs).toHaveLength(0)
        expect(summary).toHaveLength(1)
    })

    it('Muda o valor de área no onChange do input de área', () => {
        const form = shallow(<Specialty open getSpecialties={getSpecialties} />)
        const input = form.find('[placeholder="Área"]')

        const event = { target: { name: 'area', value: 'Card' } }
        input.simulate('change', event)

        expect(form.state().area).toBe('Card')
    })

    it('Após preencher o primeiro input, o segundo input de especialidade aparece', () => {
        const form = shallow(<Specialty open getSpecialties={getSpecialties} specialties={specialties} />)
        const area = form.find('[placeholder="Área"]')

        const event = { target: { name: 'area', value: 'Card' } }
        area.simulate('change', event)

        const spec = form.find('[placeholder="Especialidade"]')
        expect(spec).toHaveLength(1)
    })

    it('Utiliza um `areas` prop que gera as opções de áreas', () => {
        const form = shallow(<Specialty open areas={areas} />)
        const options = form.find('option')

        // +1 por causa da opção default que existe, independente das áreas dadas.
        expect(options).toHaveLength(areas.length + 1)
    })

    it('Reclama se o props `areas` não for passado', () => {
        // Note que areas não foi passada.
        const form = shallow(<Specialty open />)
        expect(warn).toHaveBeenCalled()
    })

    it('Não reclama se o props `areas` for passado', () => {
        // Note que areas não foi passada.
        const form = shallow(<Specialty open areas={areas} />)
        expect(warn).not.toHaveBeenCalled()
    })
})
