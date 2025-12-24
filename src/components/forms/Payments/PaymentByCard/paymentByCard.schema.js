import * as Yup from "yup";

export default function() {
  return Yup.object().shape({
    name: Yup.string().required("Obrigatório"),
    cardNumber: Yup.string()
      .required("Obrigatório")
      .min(19, "Números de cartão inválido"),
    expirationDate: Yup.string().required("Obrigatório"),
    securityCode: Yup.number().required("Obrigatório")
  });
}
