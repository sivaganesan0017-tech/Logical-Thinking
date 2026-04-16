 
function SecondHighest(arr){
    let Highest = -Infinity;
    let second = -Infinity;
    let Third =-Infinity;

    for(let num of arr){ 
        if(num>Highest){
            Third=second
            second=Highest;
            Highest=num
        } else if(num>second && num !==Highest){
           Third=second
            second=num
        }
        else if(num>Third && num!==second){
          Third=num
        }
    }
     return [ Highest ,second , Third]
}
let findHighes= SecondHighest([34,65,98,434,534])
const [Highest,second,Third]=findHighes
console.log(findHighes)
console.log(SecondHighest([345,54,232,6536,3464]))

const result =document.getElementById("result")
result.innerHTML = `Highest Number = ${Highest} <br> <br>
Second Highest Number = ${second } <br> <br>
Third Highest Number = ${Third} 
`
   