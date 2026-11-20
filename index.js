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


        if (input1.value.trim() === '' || Number.isNaN(value)) {
            alert('Поле не должно быть пустым.')
            return
        }

        if (value <= 0) {
            alert('Число не должно быть отрицательным и равным нулю.')
            h1.textContent = ''
            return
        }

        if (select1.value == select2.value) {
            alert('Вы выбрали 2 одинаковые валюты.')
            return
        }
        const result = Number((value * (kurs_is / kurs_v)).toFixed(2))
        h1.textContent = result
    })
}


init()
