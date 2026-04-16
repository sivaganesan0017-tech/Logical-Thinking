//  let Mobile = ["Redmi","Samsung","Iphone","Realme"]
// localStorage.setItem( "MobileData",JSON.stringify(Mobile))
if (!localStorage.getItem("MobileData")) {
  let Mobile = ["Redmi", "Samsung", "Iphone", "Realme"];
  localStorage.setItem("MobileData", JSON.stringify(Mobile));
}
console.log("Checking" + localStorage.getItem("MobileData"));
let OutputMobile = document.getElementById("Mobile");
let Button = document.getElementById("Button");
//Rendering All dates
Button.addEventListener("click", () => {
  let GetMobile = JSON.parse(localStorage.getItem("MobileData"));

  console.log("MobileNames= " + GetMobile);
  OutputMobile.innerHTML = " <br> Mobile Names = " + GetMobile + "</br>" + "</br>";
});

//Update the array;
let Upd = document.getElementById("Update");
let OutUpdate = document.getElementById("Updates");
Upd.addEventListener("click", () => {
  let Update = JSON.parse(localStorage.getItem("MobileData"));
  let Updated = Update.map((update) => (update === "Realme" ? "Oppo" : update));
  localStorage.setItem("MobileData", JSON.stringify(Updated));
  OutUpdate.innerHTML = "Update Data = " + Updated + "<br>" + "</br>";
});

//delete array
let Delete = document.getElementById("Del");
let DelResult = document.getElementById("Delete");
Delete.addEventListener("click", () => {
  let DeleteData = JSON.parse(localStorage.getItem("MobileData"));
  let Dele = DeleteData.filter((delet) => delet !== "Iphone");
  localStorage.setItem("MobileData", JSON.stringify(Dele));
  DelResult.innerHTML = "DeleteData = " + Dele;
});


