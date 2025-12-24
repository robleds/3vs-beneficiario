import * as Yup from "yup";

export default function() {
  return Yup.object().shape({
    name: Yup.string().required("Obrigatório"),
    rg: Yup.string().required("Obrigatório"),
    cpf: Yup.string().required("Obrigatório"),
    birthDay: Yup.string().required("Obrigatório"),
    email: Yup.string().required("Obrigatório"),
    cellphone: Yup.string().required("Obrigatório"),
    gender: Yup.string().required("Obrigatório")
  });
}
