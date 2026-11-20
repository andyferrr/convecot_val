async function init() {
    const select1 = document.getElementById('select1')
    const select2 = document.getElementById('select2')
    const btn = document.getElementById('btn')
    const input1 = document.getElementById('input1')
    const h1 = document.getElementById('h1')
    const div3 = document.getElementById('div3')
    const res = await fetch('https://www.cbr-xml-daily.ru/daily_json.js')
    let data = await res.json()
    data = data['Valute']
    data['RUB'] = { Value: 1, Nominal: 1, Name: 'Российский рубль' }

    for (const code in data) {
        const option = document.createElement('option')

        option.value = code
        option.textContent = `${code} — ${data[code].Name}`

        select1.appendChild(option)
    }
    for (const code in data) {
        const option = document.createElement('option')

        option.value = code
        option.textContent = `${code} — ${data[code].Name}`

        select2.appendChild(option)
    }
    btn.addEventListener('click', () => {
        const kurs_is = data[select1.value]['Value'] / data[select1.value]['Nominal']
        const kurs_v = data[select2.value]['Value'] / data[select2.value]['Nominal']
        const value = Number(input1.value)

        

        const result = value * (kurs_is / kurs_v)
        h1.textContent = result
    })
}


init()
