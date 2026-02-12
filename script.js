function login(){
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    // username dan password default
    if(user === "akbar" && pass === "akbar"){
        window.location.href = "biodata.html";
        return false;
    }else{
        document.getElementById("error").innerHTML = "Username atau Password salah!";
        return false;
    }
}
