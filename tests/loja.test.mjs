import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { loja, pagamentos, vitrine, ilustrativa } from '../src/data/loja.ts'
import { fichaTecnica, opcoes, filtrar, linkWhatsApp, preco } from '../src/catalogo.ts'

test('arquivos públicos e separação entre referências e estoque', () => {
  assert.equal(ilustrativa, loja.motos.length === 0)
  if (!ilustrativa) assert.deepEqual(vitrine, loja.motos)
  assert.equal(new Set(vitrine.map(m => m.id)).size, vitrine.length)
  for (const moto of vitrine) {
    for (const foto of moto.fotos) assert.ok(existsSync('public' + foto), foto)
    if (ilustrativa) {
      for (const campo of ['ano', 'preco', 'km', 'condicao']) assert.equal(moto[campo], null)
    }
  }
})

test('capas da prévia têm transparência própria, sem filtro SVG', { skip: !ilustrativa }, () => {
  for (const moto of vitrine) {
    const webp = readFileSync('public' + moto.capa)
    assert.equal(webp.toString('ascii', 8, 16), 'WEBPVP8X', moto.nome)
    assert.ok(webp[20] & 0x10, moto.nome)
  }
  assert.doesNotMatch(readFileSync('src/style.css', 'utf8'), /url\(#branco\)/)
})

test('preço para consulta ou em reais quando informado', () => {
  assert.equal(preco({ preco: null }), 'Consulte o valor')
  assert.equal(preco({ preco: 1234.5 }).replace(/\s/g, ' '), 'R$ 1.234,50')
})

test('a ficha omite campos vazios e mantém zero quilômetro', () => {
  const vazia = { ano: null, km: null, condicao: null }
  assert.deepEqual(fichaTecnica(vazia), [])
  assert.deepEqual(fichaTecnica({ ...vazia, km: 0 }), [['Quilometragem', '0 km']])
  assert.deepEqual(fichaTecnica({ ...vazia, ano: 2024, condicao: 'Seminova' }), [
    ['Ano', '2024'], ['Condição', 'Seminova'],
  ])
})

test('busca ignora acentos, ordem, caixa e espaços', () => {
  assert.deepEqual(filtrar(vitrine, ' '), vitrine)
  assert.deepEqual(filtrar(vitrine, 'xxxxxxxxxx'), [])
  if (ilustrativa) assert.deepEqual(filtrar(vitrine, '  TÍTAN  cg ').map(m => m.id), ['titan'])
})

test('filtros oferecem apenas categorias e condições presentes', () => {
  for (const campo of ['categoria', 'condicao']) {
    const valores = opcoes(vitrine, campo)
    assert.ok(!valores.includes(null))
    for (const valor of valores) {
      const filtrado = campo === 'categoria' ? filtrar(vitrine, '', valor) : filtrar(vitrine, '', '', valor)
      assert.deepEqual(filtrado, vitrine.filter(m => m[campo] === valor))
    }
  }
  if (ilustrativa) assert.equal(filtrar(vitrine, 'titan', 'Aventura').length, 0)
})

test('prévia limitada às referências do Instagram da loja', { skip: !ilustrativa }, () => {
  assert.deepEqual(vitrine.map(m => m.nome), [
    'Honda CG Titan', 'Honda Sahara', 'Honda Pop', 'Honda Bros', 'Honda Biz', 'Honda CB Twister 300',
  ])
  assert.deepEqual(opcoes(vitrine, 'categoria'), ['Urbanas', 'Aventura'])
  for (const moto of vitrine) {
    assert.ok(moto.fotos.length >= 3, moto.nome)
    assert.ok(filtrar(vitrine, moto.nome).includes(moto))
  }
  assert.deepEqual(filtrar(vitrine, 'cg').map(m => m.id), ['titan'])
  assert.deepEqual(filtrar(vitrine, 'twister 300').map(m => m.id), ['twister'])
})

for (const [pagamento, texto] of Object.entries(pagamentos)) {
  test('WhatsApp com ' + texto, () => {
    const url = new URL(linkWhatsApp({ nome: ' Ana & João ', moto: 'Moto #1 + 2', pagamento, troca: 'Modelo / ano' }))
    assert.equal(url.origin + url.pathname, 'https://wa.me/5579996546815')
    assert.equal(url.searchParams.size, 1)
    const mensagem = url.searchParams.get('text')
    assert.ok(mensagem.includes('Ana & João.'))
    assert.ok(mensagem.includes('Moto #1 + 2.'))
    assert.ok(mensagem.includes(texto))
    assert.equal(mensagem.includes('Modelo / ano'), pagamento === 'troca')
    assert.match(mensagem, /confirmar a disponibilidade/)
  })
}
