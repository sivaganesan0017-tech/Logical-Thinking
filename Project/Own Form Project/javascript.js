let FormOutput = document.getElementById("Form-Main");
let formMessage = document.getElementById("Form-result");
let RenderForm = document.getElementById("ResultForm");
let StudentData = JSON.parse(localStorage.getItem("StudentDatas")) || [];

FormOutput.addEventListener("submit", (e) => {
  e.preventDefault();

  let Name = document.getElementById("Name").value.trim();
  let Age = document.getElementById("Age").value.trim();
  let Phone = document.getElementById("PhoneNumber").value.trim();
  let Email = document.getElementById("Email").value.trim();
  let Qualification = document.getElementById("Qualification").value;
  let Address = document.getElementById("Address").value.trim();

 // Phone_Number validation
  // if (!/^\d{10}$/.test(Phone)) {
  //   return showMessage("Phone number must be 10 digits", "red");
  // }

  // Email validation
  // if (!/^\S+@\S+\.\S+$/.test(Email)) {
  //   return showMessage("Enter a valid email address", "red");
  // }
  // All Fields fill Check
  if (!Name || !Age || !Email || !Phone || !Qualification || !Address) {
    console.log("Please Fill the All Fields");
    return showMessage("Please Fill the All Fields", "red");
  }
  //duplicate data check
  // let duplicate = StudentData.some(
  //   (d) => d.Phone === Phone || d.Email === Email,
  // );
  // if (duplicate) {
  //   console.log("Already data iruku ");
  //   showMessage("Already data iruku", "red");
  //   return;
  // }
  //Student Data array push
  let Student = { id: Date.now(),Name, Age, Phone, Email, Qualification, Address };
  StudentData.push(Student);

  //Local stoarge Data Save
  localStorage.setItem("StudentDatas", JSON.stringify(StudentData));
  showMessage("Student Form Succefully Registration", "green");
  RealApi(Student);
  Render();
});

// Student data Api push pandra
let RealApi = async function (Stu) {
  try {
    let Api = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        UserName: Stu.Name,
        UserAge: Stu.Age,
        UserPhoneNumber: Stu.Phone,
        UserEmail: Stu.Email,
        UserQualification: Stu.Qualification,
        UserAddress: Stu.Address,
      }),
    });

    let GetData = await Api.json();
  } catch (message) {
    console.log(message);
  }
};

//Rendering the Table format
function Render() {
  RenderForm.innerHTML = "";
  StudentData.forEach((d, index) =>
      (RenderForm.innerHTML += `
    <tr>
    <td>${d.Name}</td>
    <td>${d.Age}</td>
    <td>${d.Phone}</td>
    <td>${d.Email}</td>
    <td>${d.Qualification}</td>
    <td>${d.Address}</td>
    <td >
    <button onclick="deleteStudent(${d.id})">Delete</button>
    </td>
    </tr>
    `),
  );
}

//Delte Method 
function deleteStudent(id){
 StudentData=StudentData.filter(d=>d.id!==id)
   localStorage.setItem("StudentDatas", JSON.stringify(StudentData));
 Render()
}
// Dom Message Rendering 
function showMessage(text, color) {
  formMessage.innerHTML = text;
  formMessage.style.color = color;
}

