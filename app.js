let search = document.getElementById("search")
let list = document.getElementById("list")
let users =[]

async function  getUsers(){
    try{
        let response = await fetch("https://jsonplaceholder.typicode.com/users");
        console.log(response);
        users = await response.json()
        console.log(users);
        renderData(users)
    }
    catch(error){
        console.error('Xatolik',error);
        
    }
}
function renderData(data){
    if(data.length === 0){
        list.innerHTML = `<p>NAtija topilmadi...</P>`
        return
    }
    list.innerHTML= data.map((user) => `<li>${user.name}</li>`).join(" ")
}
search.addEventListener('input',(e)=>{
    let text = e.target.value.toLowerCase()
    console.log(text);

    let filteredUsers = users.filter((user)=>
    user.name.toLowerCase().includes(text)
)
    console.log(filteredUsers);
    renderData(filteredUsers)
    
})


getUsers()