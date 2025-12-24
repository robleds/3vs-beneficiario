class ReceiptModel {
  constructor(data) {
    this.id = data.id;
    this.pacient = data.pacient;
    this.local = data.laboratory;
    this.address = data.address;
    this.paymentMethod = data.paymentMethod;
    this.paymentId = data.paymentId;
    this.total = data.value;
    this.preparo = data.preparo;
    this.scheduleServices = []

    if (data.type === "Consulta") {
      this.scheduleServices = [
        {
          name: data.title,
          date: data.date,
          time: data.time,
          doctor: data.doctor || '-',
          value: data.value
        }
      ];
    } else if (data.type === 'Exames') {
      this.scheduleServices = [
        {
          name: data.title,
          date: data.date,
          time: data.time,
          doctor: data.doctor || '-',
          value: data.value
        }
      ];
    }
  }
}

export default ReceiptModel;
