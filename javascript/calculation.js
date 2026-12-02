function quantity(){
    for(i = 1;i <= 99;i++){
        document.write("<option>" + i + "</option>");
    }
}

function fee(){
    document.getElementById('shippingfee').value = document.getElementById('shipping').value;

    total();
}

function orders(product,num){
    var price = "Price" + num;
    var qty = "Qty" + num;
    var amount = "Amt" + num;

    if(product.selectedIndex != 0){
        document.getElementById(price).value = product.value;
        document.getElementById(qty).disabled = false;
        document.getElementById(qty).value = "0";
        document.getElementById(amount).value = "0.00";
        document.getElementById(qty).focus();

        total();
    }
}
function cal(product,num){
    var amount = "Amt" + num;
    var price = "Price" + num;
    var qty = product.selectedIndex + 1;
 
    if(qty>0){
        var subtotal = parseFloat(document.getElementById(price).value) * qty;
        document.getElementById(amount).value = subtotal.toFixed(2);

        total();
    }else{
        var subtotal = parseFloat(0);
        document.getElementById(amount).value = subtotal.toFixed(2);

        total();
    }
}

function coupon(Coupon){
    var coupon = document.getElementById('code').value;
    if(coupon == "ARSUSFORLIFE"){
        document.getElementById('Code').value = total * 0.1;
    }
    total();
}
function total(){
    var amt1,amt2,amt3,amt4,amt5,total,tax,subtotal,coupon,minusCoup;
    amt1 = parseFloat(document.getElementById('Amt1').value);
    amt2 = parseFloat(document.getElementById('Amt2').value);
    amt3 = parseFloat(document.getElementById('Amt3').value);
    amt4 = parseFloat(document.getElementById('Amt4').value);
    amt5 = parseFloat(document.getElementById('shipping').value);
    coupon = document.getElementById('code').value;

    total = amt1 + amt2 + amt3 + amt4;
    tax = total * 0.06;
    document.getElementById('Tax').value = tax.toFixed(2);
    if(coupon == "ARSUSFORLIFE"){
        minusCoup = (total * 0.1).toFixed(2);
        document.getElementById('Code').value = "-"+minusCoup;
        subtotal = total + tax + amt5 - minusCoup;
        document.getElementById('total').value = subtotal.toFixed(2);
    }else{
    subtotal = total + tax + amt5;
    document.getElementById('total').value = subtotal.toFixed(2);
    }
}
