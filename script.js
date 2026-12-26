let balance = 0;
function creditMoney(){
    let amount = Number(document.getElementById("amount").value);
    if(amount<=0 || !Number.isFinite(amount)){
        alert("Enter a valid amount");
        return;
    }
    balance = balance + amount;
    updateBalance("Credit",amount);
}

function debitMoney(){
    let amount = Number(document.getElementById("amount").value);
    if(amount<=0 || !Number.isFinite(amount)){
        alert("Enter a valid amount");
        return;
    }
    if(amount>balance){
        alert("Insufficient balance");
        return;
    }
    balance = balance - amount;
    updateBalance("Debit",amount);
}

function updateBalance(type,amount){
    document.getElementById("balance").innerText = "₹" + balance.toFixed(2);
    let history = document.getElementById("history");

    if(history.innerText==="No transaction yet"){
        history.innerHTML=""; 
    }
    let item = document.createElement("li");
    item.innerText = type + ": ₹ " + amount.toFixed(2); //toFixed(n) formats a number to a n number of decimal places
    history.prepend(item); //prepend() adds element before another item.
    document.getElementById("amount").value = "";
}
