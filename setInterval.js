let count = 0
let t;

function start() {
    console.log("start count")
    t = setInterval(()=>{
        count++
        console.log("Count:", count)

        if(count >=5){
            clearInterval(t)
            console.log("stopped count")
        }
    },1000)
   
}
start()