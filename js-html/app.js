// const picture = document.createElement("log")

// picture.setAttribute("src", "./")
// picture.setAttribute("alt", "./")
// picture.setAttribute("width", "300px")
// picture.setAttribute("height", "200px")

// picture.removeAttribute("alt")

// const log_content = document.querySelector(".log_content")
// log_content.appendChild(picture)

// const link = document.createElement("a")
// link.setAttribute("href", "https://kun.uz/")
// link.textContent = "link"
// log_content.appendChild(link)


let num = 1
const list = document.querySelector("ol")
while(num <= 1000) {
    const list_item = document.createElement("li")
    list_item.textContent = "hiii"
    list.appendChild(list_item)
    num = num +1
}