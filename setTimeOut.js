let t;
function greet() {
    console.log("hello")
    t = setTimeout(() => {
       console.log("goodbye") 
    }, 3000);
}
function cancelTimer() {
    clearTimeout(t)
   console.log("cancel timer")
}
greet()
setTimeout(cancelTimer,1000)