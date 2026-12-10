export const generos = ['Todos', 'Neo-psicodelia', 'Chillwave', 'Dream pop']

export const discos = [
  {
    artista: 'MGMT', titulo: 'Oracular Spectacular', genero: 'Neo-psicodelia', anio: 2007,
    pista: 'Electric Feel', tema: 'electric',
    nota: 'Bajos elásticos y sintetizadores brillantes para empezar la noche.',
  },
  {
    artista: 'Neon Indian', titulo: 'Psychic Chasms', genero: 'Chillwave', anio: 2009,
    pista: 'Deadbeat Summer', tema: 'wave',
    nota: 'Melodías borrosas y teclados que suenan a un verano grabado en cinta.',
  },
  {
    artista: 'Beach House', titulo: 'Teen Dream', genero: 'Dream pop', anio: 2010,
    pista: 'Zebra', tema: 'dream',
    nota: 'Órganos cálidos, ecos largos y una voz que deja espacio al silencio.',
  },
  {
    artista: 'Tame Impala', titulo: 'Lonerism', genero: 'Neo-psicodelia', anio: 2012,
    pista: 'Feels Like We Only Go Backwards', tema: 'electric',
    nota: 'Baterías expansivas y guitarras que parecen doblarse sobre sí mismas.',
  },
]

export function filtrarDiscos(genero) {
  return genero === 'Todos' ? discos : discos.filter((disco) => disco.genero === genero)
}
