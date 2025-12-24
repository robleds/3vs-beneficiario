export const MyBenefits = {
  title: "Meus Benefícios",
  cards: [
    {
      title: "Consultas",
      icon: "fa-user-md",
      link: "/create",
      tooltip: "Agende uma consulta"
    },
    {
      title: "Exames",
      icon: "fa-microscope",
      link: "/exam",
      tooltip: "Só agende seu exame se você tiver uma prescrição médica"
    },
    {
      title: "Terapias",
      icon: "fa-brain",
      disabled: false,
      tooltip: "Agendar pelo botão exame"
    },
    // {
    //   title: "Medicamentos",
    //   icon: "fa-pills",
    //   disabled: true,
    //   tooltip: "Em breve"
    // },
    // {
    //   title: "Bônus",
    //   icon: "fa-plus-circle",
    //   disabled: true,
    //   tooltip: "Em breve"
    // },
    // {
    //   title: "3VS Boleto Virtual",
    //   icon: "fa-id-card",
    //   disabled: true,
    //   tooltip: "Em breve"
    // }
  ]
};
