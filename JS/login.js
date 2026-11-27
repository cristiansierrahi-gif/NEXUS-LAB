function login(credenciales) {
    let user = document.getElementById("nombre").value;
    let pass = document.getElementById("contraseña").value;

    if(user=="Cristian" && pass=="1234"){
        window.location="index.html"
    }
    else{
        alert("Error en usuario o contraseña. Vuelve a intentarlo.")
    }
}