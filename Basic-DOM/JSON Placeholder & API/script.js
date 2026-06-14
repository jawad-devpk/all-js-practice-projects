
// let jsonobj = '{"fact":"Cats have the largest eyes of any mammal.","length":41}'

// let validRes = JSON.parse(jsonobj)
// console.log(validRes.fact)

// let studentData = {
//     name: "jawad Ahmad",
//     mark: 99,
// }

fetch('https://randomuser.me/api/?results=5')
    // .then((data) => {
    //     return data.json();
    // })
    // .then((data) => {
    //     console.log(data.results[0].name.first)
    // })
    // .catch((err) => {
    //     console.log(err)
    // })

    .then((alldata) => alldata.json())
    .then((val) => console.log(val.results))