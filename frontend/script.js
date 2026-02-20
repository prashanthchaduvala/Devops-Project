function getMessage() {
    fetch("http://localhost:8000/")
        .then(response => response.json())
        .then(data => {
            document.getElementById("result").innerText = data.message;
        });
}
