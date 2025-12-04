let url_input = document.getElementById("url_input")

async function update_citation() {
    let url = url_input.value
    if (!url.startsWith("http://") || !url.startsWith("https://")) {
        url = "https://" + url
    }
    let resp = await fetch(url)
    let text = await resp.text()

    console.log(text)

    let parsedResponse = (new window.DOMParser()).parseFromString(text, "text/html");

    let key = ""
    let title = parsedResponse.title
    let author = ""
    let year = ""

    let today = new Date();
    let dd = String(today.getDate()).padStart(2, '0');
    let mm = String(today.getMonth() + 1).padStart(2, '0');
    let yyyy = today.getFullYear();

    today = yyyy + '-' + mm + '-' + dd;


    let urldate = today

    document.getElementById("citation").innerText = "@online{" + key + ",\n\tauthor = {" + author + "},\n\ttitle = {" + title + "},\n\tyear = " + year + ",\n\turl = {" + url + "},\n\turldate = {" + urldate + "}\n}"

}

update_citation()

document.getElementById("btn").addEventListener("click", () => { console.log("click"); update_citation() })

url_input.addEventListener("keyup", (e) => {
    if (e.key === 'Enter' || e.keyCode === 13) {
        update_citation();
    }
})