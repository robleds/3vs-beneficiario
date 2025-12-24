import AddressStep from "./AddressStep";
import AvatarStep from "./AvatarStep";
import PreRegisterStep from "./PreRegisterStep";
import PaymentMethodStep from "./PaymentMethodStep";

const preRegisterStep = {
  label: "Aqui temos o seu pré-cadastro",
  Content: PreRegisterStep
};
const addressStep = {
  label: "Agora, um endereço...",
  Content: AddressStep
};
const photoStep = {
  label: "Seria bacana um avatar...",
  Content: AvatarStep
};
const paymentMethodStep = {
  label: "Forma de pagamento?",
  Content: PaymentMethodStep
};

function insertStep(check, step) {
  return check ? [step] : [];
}

export const CompleteProfileSteps = ({ address, photo }) => [
  ...insertStep(address, addressStep),

  ...insertStep(photo, photoStep)
];
