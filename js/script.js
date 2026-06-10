function sendWhatsApp(){

let name =
document.getElementById("name").value;

let phone =
document.getElementById("phone").value;

let message =
document.getElementById("message").value;

let text =
`Assalamualaikum Hanif Tours,

Name: ${name}
Phone: ${phone}

Message:
${message}`;

window.open(
`https://wa.me/919320201766?text=${encodeURIComponent(text)}`,
'_blank'
);

}

function bookPackage(packageName){

let text =
`Assalamualaikum Hanif Tours,

I want details about:

${packageName}`;

window.open(
`https://wa.me/919320201766?text=${encodeURIComponent(text)}`,
'_blank'
);

}