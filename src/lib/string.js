import _startCase from 'lodash/startCase'
import _lowerCase from 'lodash/lowerCase'

export function startCase(string) {
  return _startCase(_lowerCase(string)) 
}