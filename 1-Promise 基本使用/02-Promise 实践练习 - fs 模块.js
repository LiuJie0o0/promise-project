//
const fs = require('fs')

// fs.readFile('./resource/content.txt', (error, data) => {
//     if (error) {
//         throw error
//     }
//     console.log(data.toString())
// })

let p = new Promise((resolve, reject) => {
    fs.readFile('./resource/content.txt', (error, data) => {
        if (error) {
            reject(error)
            return
        }
        resolve(data)
    })
})

p.then((value) => {
    console.log(value.toString())
}, (reason) => {
    console.log(reason)
})