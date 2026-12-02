window.onload = init;

function init() {
   var Time = new Date();
    document.getElementById('time').value = Time.getDate() + "/" + (Time.getMonth()+1) + "/" +
    Time.getFullYear();

    document.getElementById('custName').focus();

    document.forms[0].onsubmit = function(){
        if(this.checkValidity()){
            if(document.getElementById('total').value > 0){
                if(confirm("Dear Customer, do you sure you want to submit the ARSUS product order?")==1){
                  var name = document.getElementById('custName').value;
                  var delivery = document.getElementById('shippingfee').value;
                  if(delivery == 10.00){
                     alert(name + ", Congratulations your order has been succesfully recorded in our system. You"
                     + " will receive your order within 1-3 working days.");
                  }else if(delivery == 15.00){
                     alert(name + ", Congratulations your order has been succesfully recorded in our system. You"
                     +  " will receive your order within 3-5 working days.");
                  }else{
                     alert(name + ", Congratulations your order has been succesfully recorded in our system. You"
                     + " will receive your order within 5-7 working days.");
                  }
                  window.print();
                  return true;
                }else{
                  alert("Thank you for coming by");
                }
            }else{
               alert("Please fill in your order to submit the order!!!");
               return false;
            }
        }
    }
   document.getElementById("creditCard").onclick = turnOnCard;
   document.getElementById("eBanking").onclick= turnOnEBanking;
}

function cancel(){
   if(confirm("Are you sure you want to cancel the order?")==1){
      document.getElementById('custName').focus();
      window.location.reload();
   }
}

function turnOnCard() {
   document.getElementById("cardNumber").disabled=false;
   document.getElementById("Expiration").disabled=false;
   document.getElementById("CVV").disabled=false;
   document.getElementById("save").disabled=false;
   document.getElementById("save2").disabled=false;
   document.getElementById("bank").disabled=true;
   document.getElementById("userID").disabled=true;
   document.getElementById("password").disabled=true;
   document.getElementById("otp").disabled=true;
}

function turnOnEBanking() {
   document.getElementById("cardNumber").disabled=true;
   document.getElementById("Expiration").disabled=true;
   document.getElementById("CVV").disabled=true;
   document.getElementById("save").disabled=true;
   document.getElementById("save2").disabled=true;
   document.getElementById("bank").disabled=false;
   document.getElementById("userID").disabled=false;
   document.getElementById("password").disabled=false;
   document.getElementById("otp").disabled=false;
}

