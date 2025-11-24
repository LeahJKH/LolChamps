const container = document.querySelector("#champ-cont")

const url = "https://ddragon.leagueoflegends.com/cdn/15.23.1/data/en_US/champion.json"
let selectedChamp = ""

const cardBG = document.querySelector("#overhead-tranp")
const cardFull = document.querySelector("#card")

async function getData() {
    let res = await fetch(url)
    if (res.ok == false) {
        console.error(`The api is down. status code: ${res.status}`)
    }
    let data = await res.json()

    return data.data
}

async function builder() {

    let champions = await getData()
    for (let champ in champions) {
        const div = document.createElement("div")
        div.classList = "champCard"
        const nameOfChamp = document.createElement("h3")
        const nameTxt = document.createTextNode(champions[champ].name)
        const imgOfChamp = document.createElement("img")
        imgOfChamp.src = `./img/champion/${champions[champ].image.full}`
        const blurbTxt = document.createElement("p")
        const blurbInfo = document.createTextNode(champions[champ].blurb)
        const a = document.createElement("a")
        a.href = `#overhead-tranp`
        a.classList = "invis"
        blurbTxt.append(blurbInfo)
        nameOfChamp.append(nameTxt)
        div.appendChild(nameOfChamp)
        div.appendChild(imgOfChamp)
        div.appendChild(blurbTxt)
        a.appendChild(div)
        container.appendChild(a)
    }
    const cardsChamps = document.querySelectorAll(".champCard")

    cardsChamps.forEach(card => {
        card.addEventListener("click", () => {
            document.body.style.overflow = "hidden"
            selectedChamp = card.querySelector("h3").innerText
            cardBG.style.display = "flex"
            champShowcase(selectedChamp)
        })
    })
}

builder()


async function champShowcase(champ) {
    cardFull.innerHTML = "";
    let apicall = await getData()
    let rightchamp = apicall[champ]
    console.log(rightchamp)
    const img = document.createElement("img")
    img.src = `/img/champion/${rightchamp.image.full}`

    const h2 = document.createElement("h2")
    const champHeading = document.createTextNode(`${champ}`)

    const p = document.createElement("p")
    const blurb = document.createTextNode(rightchamp.blurb)

    const table = document.createElement("table")
    const rowOne = document.createElement("tr")
    const rowTwo = document.createElement("tr")
    for (stat in rightchamp.info) {
        const listed = document.createElement("td")
        let text = document.createTextNode(stat)

        const statlist = document.createElement("td")
        let value = rightchamp.info[stat];
        let textstat = document.createTextNode(value)
        console.log(value)
        listed.append(text)
        rowOne.appendChild(listed)
        statlist.append(textstat)
        rowTwo.appendChild(statlist)
    }

    p.append(blurb)
    h2.append(champHeading)
    cardFull.appendChild(h2)
    cardFull.appendChild(img)
    cardFull.appendChild(p)
    table.appendChild(rowOne)
    table.appendChild(rowTwo)
    cardFull.appendChild(table)

    cardBG.addEventListener("click", (e) => {
        document.body.style.overflow = "auto"
        cardBG.style.display = "none"

    })
}
