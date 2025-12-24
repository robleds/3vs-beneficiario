import Axios from 'axios';

const sanitize = cep => (cep || '').replace(/\D/g,"").trim();

const SearchAddress = (cep , handle) => {
  if (sanitize(cep).length >= 8) {
    Axios.get(`https://viacep.com.br/ws/${sanitize(cep)}/json/`)
      .then(response => {
        if (!response || response.status != 200) return null;
        console.log("response: ", response);
        const address = response.data;
        
        handle(address.logradouro,address.bairro,address.localidade,address.uf)
       
      })
      .catch(err => err);
  }else{
    handle("","","","")
  }
};

export default SearchAddress;