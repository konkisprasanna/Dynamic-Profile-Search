let users = [
    {
        name: "Prasanna",
        description: "Data Science Student",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600"
    },
    {
        name: "Priya",
        description: "Web Developer",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600"
    },
    {
        name: "Rahul",
        description: "Software Engineer",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600"
    },
    {
        name: "Sneha",
        description: "UI/UX Designer",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600"
    },
    {
        name: "Arjun",
        description: "Machine Learning Engineer",
        image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=600"
    }
];
let container = document.querySelector(".cards");
users.forEach(function (val) {
    let c = document.createElement("div");
    c.classList.add("card")
    val.card = c;
    let image = document.createElement("img");
    image.classList.add("image");
    image.src = val.image;
    let bl = document.createElement("div");
    bl.classList.add("blurred-layer");
    c.append(image);
    c.append(bl);
    container.append(c);
    let content = document.createElement("div");
    content.classList.add("content");
    let heading3 = document.createElement("h3");
    heading3.textContent = val.name;
    content.append(heading3);
    let descript = document.createElement("p");
    descript.textContent = val.description;
    content.append(descript);
    c.append(content);
});

let input = document.querySelector(".search-input");
input.addEventListener("input", function (dets) {
    console.log(dets);
    let count = 0
    users.forEach(function (val) {
        if (val.name.toLowerCase().includes(dets.target.value.toLowerCase()) ||
            val.description.toLowerCase().includes(input.value.toLowerCase())
        ) {
            val.card.style.display = "block";
            count += 1
        }
        else {
            val.card.style.display = "none";
        }
        console.log(count);
    })
    if (count == 0) {
        let b = document.querySelector(".cards");

        if (!document.querySelector(".no-users")) {
            let p = document.createElement("p");
            p.classList.add("no-users");
            p.textContent = "No Users Found";
            b.append(p);
        }
    }
    else {
        let p = document.querySelector(".no-users");

        if (p) {
            p.remove();
        }
    }
});