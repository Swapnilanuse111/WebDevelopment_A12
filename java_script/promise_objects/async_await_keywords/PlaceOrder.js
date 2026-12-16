// place order
let productStatuses=document.getElementsByClassName("product_statuses");
let orderPlacedStatus=productStatuses[0];
let orderShippedStatus=productStatuses[1];
let orderDispatchStatus=productStatuses[2];
let orderDeliveryStatus=productStatuses[3];
let orderErrorStatus=productStatuses[4];
let orderFinalStatus=productStatuses[5];
let placeOrderButton=document.querySelector("#place_order_button");

function placeOrder(){
    return new Promise((resolveFunction,rejectFunction)=>{
        // asynchronous operation
        window.setTimeout(()=>{
            let isOrderPlaced=true;
            if(isOrderPlaced){
                resolveFunction("Order placed successfully.");
            }
            else{
                rejectFunction("Please place order.");
            }
        },3000);
    });
}
function shipOrder(){
    return new Promise((resolveFunction,rejectFunction)=>{
        // asynchronous operation
        window.setTimeout(()=>{
            let isOrderShipped=true;
            if(isOrderShipped){
                resolveFunction("Order shipped successfully.");
            }
            else{
                rejectFunction("Order has not been shipped.");
            }
        },5000);
    });
}
function dispatchOrder(){
    return new Promise((resolveFunction,rejectFunction)=>{
        // asynchronous operation
        window.setTimeout(()=>{
            let isOrderDispatched=true;
            if(isOrderDispatched){
                resolveFunction("Order dispatched successfully.");
            }
            else{
                rejectFunction("Order has not dispatched yet.");
            }
        },7000);
    });
}
function deliverOrder(){
    return new Promise((resolveFunction,rejectFunction)=>{
        // asynchronous operation
        window.setTimeout(()=>{
            let isOrderDelivered=true;
            if(isOrderDelivered){
                resolveFunction("Order delivered successfully.");
            }
            else{
                rejectFunction("Order has not been delivered yet.");
            }
        },9000);
    });
}
placeOrderButton.addEventListener("click",async clickEventObject=>{
    // runtime error handling
    try{
        orderPlacedStatus.textContent=await placeOrder();
        orderShippedStatus.textContent=await shipOrder();
        orderDispatchStatus.textContent=await dispatchOrder();
        orderDeliveryStatus.textContent=await deliverOrder();
    }
    catch(errorStatus){
        orderErrorStatus.textContent=errorStatus;
        Object.assign(orderErrorStatus.style,{
            color:"red",
            fontWeight:"bold"
        });
    }
    finally{
        orderFinalStatus.textContent="For Further Queries, Please do not hesitate to call our CustomerCareSupport[1800 955 755]";
        Object.assign(orderFinalStatus.style,{
            fontSize:"30px",
            fontWeight:"bold"
        });
    }
});