// Configura aqui se estamos em modo de produção ou homologação
const DEBUG = false;

let url;
if (DEBUG) {
  url = "https://api-homolog.3vsvidaconectada.com.br";
}
else {
  url = "https://api.3vsvidaconectada.com.br";
}

export const apex = url;
export const geocode = "https://maps.googleapis.com/maps/api/geocode";

export const endpoints = {
  apex: {
    auth: "/auth",
    specialties: "/telainicial",
    exams: "/getProcedimentosExame",
    neighborhoods: "/getBairrosEstabelecimentos",
    institutes: "/getEstabelecimentos",
    laboratories: "/getProfissionaisProcedimento",
    professionals: "/getProfissionaisEstabelecimento",
    professional: "/getProfissional",
    getProfessionalSchedule: "/getAgendaProfissional",
    getSchedule: "/getAgendaBeneficiario",
    cancelSchedule: "/cancelaAgendamento",
    reservations: "/reservaHorarioAgendamento",
    cancelReservation: "/desfazAgendamento",
    payment: "/efetuaPagamentoAgendamento",
    membershipPayment: "/confirmaAssinaturaBeneficiario",
    registerBeneficiario: "/cadastraBeneficiario",
    unregisterBeneficiario: "/cancelaBeneficiario",
    solicitante: "/getProfissionaisSolicitantes",
    confirmExam: "/confirmaPedidoExame",
    farmaciasVidalink: "/farmacias",
    updateAddress: "/beneficiario/gravaEndereco",
    updatePhoto: "/beneficiario/foto"
  },
  geocode: {
    json: "/json",
    xml: "/xml"
  }
};
