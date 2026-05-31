document.addEventListener("DOMContentLoaded", () => {

const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(e){

e.preventDefault();

const name = form.querySelector('input[type="text"]').value;
const phone = form.querySelector('input[type="tel"]').value;
const address = form.querySelector('input[type="text"]').value;
const date = form.querySelector('input[type="date"]').value;
const service = form.querySelector('select').value;

const message =
`Hello Kiran Madam,
Name: ${name}
Phone: ${phone}
Address: ${address}
Date: ${date}
Service: ${service}`;

const whatsappUrl =
`https://wa.me/919764610011?text=${encodeURIComponent(message)}`;

window.open(whatsappUrl,'_blank');

});

});