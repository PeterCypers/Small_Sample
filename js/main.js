const DESTROY_BTN = document.getElementById("delete-btn");

function init() {

  DESTROY_BTN.onclick = () => {
    console.log("3...2...1...BOOM !!!");
  };

}

window.onload = init;