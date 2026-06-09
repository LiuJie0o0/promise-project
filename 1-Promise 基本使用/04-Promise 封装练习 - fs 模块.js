//
function mineReadFile(path) {
    return new Promise((resolve, reject) => {
        require('fs').readFile(path, (error, data) => {
            if (error) {
                reject(error)
                return
            }

            resolve(data)
        })
    })
}


mineReadFile('./resource/content.txt')
    .then(
        value => {
            console.log(value.toString())
        },
        reason => {
            console.log(reason)
        }
    )