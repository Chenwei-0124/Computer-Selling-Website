window.onload = init;

function init() {
   document.forms[0].onsubmit = function() {
      if (this.checkValidity()) alert("Thank you for submitting your feedback.Here is a 10% Discount coupon code ARSUSFORLIFE you"
       +" can use on your online order.");

      document.Survey.reset();
      window.location.reload();
      return false;
   }
}
function cancel(){
   if(confirm("Are you sure to clear this form?")==1){
      document.getElementById('custName').focus();
      window.location.reload();
   }
}

function linebreak(){
   for(i=1;i<=55;i++){
      document.write("<br>");
   }
}