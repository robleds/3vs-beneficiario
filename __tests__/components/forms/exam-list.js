import React from 'react'
import renderer from 'react-test-renderer'
import { shallow, mount } from 'enzyme';
import ShallowRenderer from 'react-test-renderer/shallow';
import ExamList from 'components/forms/exam-list'

const entry = [
    {
        codEspecialidade: 1,
        descricaoEspecialidade: 'Acupuntura'
    },
    {
        codEspecialidade: 2,
        descricaoEspecialidade: 'Qualqueroutracoisa'
    },
    {
        codEspecialidade: 3,
        descricaoEspecialidade: 'Analise Clinica'
    },
    {
        codEspecialidade: 4,
        descricaoEspecialidade: 'Clinica Medica'
    },
    {
        codEspecialidade: 5,
        descricaoEspecialidade: 'Citopatologia E Anatomia Patologica'
    }
]

describe("Exam List", () => {
    const
    tree = renderer.create(<ExamList exams={entry} />),
    instance = tree.getInstance(),
    examList = mount(<ExamList exams={entry}/>),
    input = examList.find('input.search')

    it("mount snap component wrapper", () => { // chamei de componente wrapper porque sinto que eu deveria testar todos os métodos que tem dentro e renderizam um html
        // Valida se state recebeu props no didmount
        // TODO: acabei de descobrir que tem método pra didmount, refatorar depois.
        expect(instance.props.exams).toBe(instance.state.results)
        expect(tree.toJSON()).toMatchSnapshot()
    })

    it("have one input and hide list", () => {
        expect(input).toHaveLength(1);
        expect(examList.state().itemSelected).toEqual({})
    })

    it("list is hide", () => {
        expect(examList.state().term).toBe('')
        expect(examList.find('.card-list-wrapper')).toHaveLength(0);
    })

    it("input call handleSearch on change", () => {
        // validando se state results tá recebendo o resultado da busca
        input.simulate('change', {target: {value: 'quer'}})
        expect(examList.state().results).toEqual([{codEspecialidade: 2, descricaoEspecialidade: 'Qualqueroutracoisa'}])
        input.simulate('change', {target: {value: 'ana cli'}})
        expect(examList.state().results).toEqual([{codEspecialidade: 3, descricaoEspecialidade: 'Analise Clinica'}, {codEspecialidade: 5, descricaoEspecialidade: 'Citopatologia E Anatomia Patologica'}, {codEspecialidade: 4, descricaoEspecialidade: 'Clinica Medica'}])
        input.simulate('change', {target: {value: 'cli ana'}})
        expect(examList.state().results).toEqual([{codEspecialidade: 3, descricaoEspecialidade: 'Analise Clinica'}, {codEspecialidade: 4, descricaoEspecialidade: 'Clinica Medica'}, {codEspecialidade: 5, descricaoEspecialidade: 'Citopatologia E Anatomia Patologica'}])
        input.simulate('change', {target: {value: 'untura'}})
        expect(examList.state().results).toEqual([{codEspecialidade: 1, descricaoEspecialidade: 'Acupuntura'}])
    })

    it("list is show", () => {
        expect(examList.state().term).not.toBe('')
        expect(examList.find('.card-list-wrapper')).toHaveLength(1);
    })

    it("hide search after click on item list", () => {
        // pego o primeiro item do resultado e simulo o click (select)
        // valido se a busca saiu para entrada do card selecionado
        examList.find('.list-result-item button').first().simulate('click')
        expect(examList.find('input.search')).toHaveLength(0);
        expect(examList.find('.card-list-wrapper')).toHaveLength(0);
        expect(examList.state().itemSelected).toBe(entry[0])

    })

    it("render card in process", () => {
        expect(examList.find('.card-in-process')).toHaveLength(1);
        expect(examList.state().itemSelected).not.toEqual({})
        expect(examList.state().previewButtons).toBeFalsy()
    })

    it("change pin mocked and render card processed with buttons after select pin", () => {
        examList.find('select#unity').simulate('change')
        expect(examList.state().previewButtons).toBeTruthy()
        expect(examList.find('.card-in-process')).toHaveLength(0);
        expect(examList.find('.card-processed')).toHaveLength(1);
    })

    it("exclude current card processed with buttons after select pin", () => {
        examList.find('.exclude-current-card').simulate('click')
        expect(examList.state().previewButtons).toBeFalsy()
        expect(examList.state().itemSelected).toEqual({})
        expect(examList.find('.card-in-process')).toHaveLength(0);
        expect(examList.find('input.search')).toHaveLength(1);
    })
})