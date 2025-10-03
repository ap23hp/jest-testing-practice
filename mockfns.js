function notifyUser(message, sendFn){
    sendFn(message); // just call the function  
}

function delayedNotify(message, delay, sendFn){
setTimeout(()=>{
 sendFn(message);
},delay)
}
module.exports={notifyUser,delayedNotify};