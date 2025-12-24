export function range (start, end) {
    const ret = []
    for (let i = start; i <= end; i++) {
      ret.push(i)
    }
    return ret
  }
  
  export function clamp (n, min, max) {
    if (n < min) {
      return min
    }
    if (n > max) {
      return max
    }
    return n
  }
  
  export function precision (n, p) {
    return Math.round(n / p) * p
  }
  
  export function getTouchPosition (e) {
    return {
      x: e.changedTouches[0].pageX,
      y: e.changedTouches[0].pageY
    }
  }
  
  export function getTouchId (e) {
    return e.changedTouches[0].identifier
  }
  
  export function omit (obj, keys) {
    const ret = {}
    Object.keys(obj).forEach(k => {
      if (keys.includes(k)) return
      ret[k] = obj[k]
    })
    return ret
  }
  
  export function modCursor (cursor, cardCount) {
    let newCursor = cursor
    while (newCursor > 0) {
      newCursor -= cardCount
    }
    while (newCursor < 0.5 - cardCount) {
      newCursor += cardCount
    }
    return newCursor
  }

export function validaCPF(cpf)
{
  var numeros, digitos, soma, i, resultado, digitos_iguais;
  digitos_iguais = 1;
  if (cpf.length < 11)
        return false;
  for (i = 0; i < cpf.length - 1; i++)
        if (cpf.charAt(i) != cpf.charAt(i + 1))
              {
              digitos_iguais = 0;
              break;
              }
  if (!digitos_iguais)
        {
        numeros = cpf.substring(0,9);
        digitos = cpf.substring(9);
        soma = 0;
        for (i = 10; i > 1; i--)
              soma += numeros.charAt(10 - i) * i;
        resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
        if (resultado != digitos.charAt(0))
              return false;
        numeros = cpf.substring(0,10);
        soma = 0;
        for (i = 11; i > 1; i--)
              soma += numeros.charAt(11 - i) * i;
        resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
        if (resultado != digitos.charAt(1))
              return false;
        return true;
        }
  else
      return false;
}