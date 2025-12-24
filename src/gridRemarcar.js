//DIA E HORA CONSULTA
/<Grid fluid style={{marginTop: 50}}>
     { this.possuiCorpoClinico == 0 &&
     <CardsWithoutClinicalBody
         setField={this.setFieldNoFetch}
         selectedProfessional={}
         next={this.onNext}
         closeModalProfessional={this.closeModalProfessional}
         data={this.formdata}
     />
     }
     { this.possuiCorpoClinico > 0 &&
     <CardsWithClinicalBody
         setField={this.setFieldNoFetch}
         corpoClinico={}
         endereco={}
         next={this.onNext}
         closeModalProfessional={this.closeModalProfessional}
         data={this.formdata}
     />
     }
 </Grid>

<Button
    className="btn btn-primary-light"
    type="submit"
    onClick={this.onSubmit = () => {
        const params :{
            'tipoOperacao': 2,
            'idAgendamentoCancelado':this.state.mock.idAgendamento,
            'tipoEvento': this.state.mock.tipoEvento,
            'codEspecialidade': this.state.mock.codEspecialidade,
            'codEstabelecimento': this.state.mock.codEstabelecimento,
           // 'codProfissional': this.formdata.professionalId,
            'codEndereco': this.state.mock.codEndereco,
            'dataAgendamento': this.state.mock.dataAgendada,
            'horaAgendamento': this.state.mock.horaAgendada,
            'idBeneficiario': this.state.mock.idBeneficiario,
        }}
    disabled={!this.isValidForm()}
>Remarcar</Button>