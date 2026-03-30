function greetUser(name) {
    console.log(`Hello! ${name}!`)
    
}
function userInput(callback) {
    const name = "sultan"
    callback(name)
}
userInput(greetUser);