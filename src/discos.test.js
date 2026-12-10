import assert from 'node:assert/strict'
import test from 'node:test'
import { filtrarDiscos } from './discos.js'

test('el filtro Neo-psicodelia muestra los dos discos del género en el orden editorial', () => {
  assert.deepEqual(filtrarDiscos('Neo-psicodelia').map((disco) => disco.artista), [
    'MGMT',
    'Tame Impala',
  ])
})
