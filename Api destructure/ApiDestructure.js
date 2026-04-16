   
        const api = {
  status: "ok",
  data: {
    user: {
      id: 77,
      profile: {
        name: "Vikram",
        contact: {
          email: "vikram@gmail.com",
          phones: ["11111", "22222"]
        }
      },
      skills: [
        { name: "JavaScript", exp: 3 },
        { name: "React", exp: 2 }
      ]
    }
  },
  meta: {
    page: 1
  }
}; 
const {status,data:{user:{id,profile:{name:Username , age=25 ,contact:{email,phones:[one,two]}},skills:[{name:arr1Name,exp:exp1},{name:arr2Name ,exp:exp2}]}},meta:{page}}=api
//print name  
console.log(Username) 

//array inside name
console.log(`Array first Name = ${arr1Name} Second Name ${arr2Name}`)

//email 
console.log(`Email = ${email}`)

//first phone number
console.log(`first phone number = ${one}`)

//second skill exp
console.log(`second skill exp  : ${exp2}`)

//name → userName nu rename
console.log(`name → userName nu rename = ${Username}`)

//age illa → default 25 set pannu
console.log(`create age  → default 25 set  = ${age}`)

//single destructure line la eduthu kaatu:
console.log(`single destructure line la eduthu kaatu:
 1.name             = ${Username}
 2.Email            = ${email} 
 3.First phone      = ${one} 
 4.First skill name = ${arr1Name}`)
    

 const Browser =document.getElementById("Render")
 //print name  
 Browser.innerHTML=`UserName = ${Username} <br> <br>` 

 ///array inside name
Browser.innerHTML+=`Array first Name = ${arr1Name} Second Name ${arr2Name} <br>  <br>`

//email 
Browser.innerHTML+=`Email = ${email} <br> <br>`

//first phone number
Browser.innerHTML+=`first phone number = ${one} <br> <br>`

//second skill exp
Browser.innerHTML+=`second skill exp  = ${exp2} <br> <br>`

//name → userName nu rename
Browser.innerHTML+=`name => userName nu rename = ${Username} <br> <br>`

//age illa → default 25 set pannu
Browser.innerHTML+=` create age => default 25 set  = ${age} <br> <br>`

////single destructure line la eduthu kaatu:
Browser.innerHTML+=(`single destructure line la eduthu kaatu =
 1.name             = ${Username}
 2.Email            = ${email} 
 3.First phone      = ${one} 
 4.First skill name = ${arr1Name}`)