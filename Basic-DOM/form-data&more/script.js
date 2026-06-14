
// let params = new URLSearchParams({
//     name: "Jawad",
//     age: 22
// });

// fetch(`https://jsonplaceholder.typicode.com/post?${params}`)
//     .then((res) => res.json())
//     .then((result => console.log(result)))

// ======================================================================================>


let target1 = document.getElementById('inputFile')
let target2 = document.getElementById('button')

target2.addEventListener('click', function () {
    let obj = new FormData()
    obj.append("target", target1.files[0])

    fetch(`upload`, {
        method: "post",
        body: obj
    })
        .then(res => res.text())
        .then(data => console.log(data))
        .catch(err => console.log(err))

})