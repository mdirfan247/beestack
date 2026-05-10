Reach is Javascript Library
for Build a single page application
fast because used vertual dom

loads index.html and then load main.jsx and then bring whole component from aap.jsx and then put data in root id which is on index.html one id 

component

//=========//
export types 
//========//

 1 default export Login 
 2 name export like export function LoremFum()
 3 multiple export import Login,{LoremFun} as like we can do multiple export



//=========//
what is jsx 
//=========//

where we can write both html and javascript both code in one place that why we used jsx 



//=========//
js function and jsx function 
//=========//
 
function lorem(){

}

calling and defination //

jsx function call as like <button onClick="{lorem}"> because it need defination 
not calling lorem() it will not work



//=======//
conditional rendering
//=======//


//========//
    useState 
//========//

    why use it to render dynamic data which is used by react for change dynamic data no need to reload page


//========//
useEffact
//========//


for perform any task after render or something


//=======//
Props in React Js 
//=======//

pass using some data parent to child
like object and more things 
my_obj={
    lorem:'irfan',
    phone:8956925665,
}
<!-- <Lorem/ name="suman"> -->




//====== style and html in jsx======//

style 
<!-- function MyHtml({children}) {
    return(
        <>
        <h3 style={{color:'red',background:'orange',color:'white'}}>Its Style and html Work</h3>
        {children}
        </>
    ) -->

need to use children keyword for  bring html data from there 


checbox
dropdown
clock

map 
filter



//===nested loops====//

    
<!-- const Collage_info = [
        {
            name: 'IIT',
            location: 'Delhi',
            students: [
                {
                    name: 'Irfan',
                    age: 25
                },
                {
                    name: 'Suman',
                    age: 19
                },
                {
                    name: 'Rohit',
                    age: 18
                },
            ],

        }, {

            name: "MIT",
            location: 'uk',
            students: [
                {
                    name: 'harman',
                    age: 12
                },
                {
                    name: 'roman',
                    age: 120
                },
                {
                    name: 'jaspreet',
                    age: 120
                }
            ]
        }, {

            name: "Lit",
            location: 'mangolpuri',
            students: [
                {
                    name: 'Harpreet',
                    age: 250
                },
                {
                    name: 'Suman Linda',
                    age: 19
                },
                {
                    name: 'Rohit Pandu',
                    age: 180
                },
            ],
        }

    ] -->




// ==========Hooks In  React Js =========//
16.8 mai react hooks aaye before 16.8 hook dont exists 
class based components we used before 16.8

popular hooks name
useState
useEffact ---> [] one time , [counter] update when counter state change, without any thing its will call everytime
useContext
useRef
useReducer
etc...

what is hooks 
to achive state,life cycle,other features in functional component we use hooks






//=========Component Lifecycle in React===========//
example:
birth
grow
marry
die


React:

Mount----------------------update-------------------------unmounting
show on page        update meann grow                  expire mean die when diapper from ui




//======style type in jsx=======//

4:57:06 - Style UI in React with CSS  
5:02:32 - Inline Style in React with CSS  
5:15:43 - Dynamic and Conditional Inline Style  
5:27:35 - External style in React  --
5:36:59 - Style with CSS Module  ---



//=========UseRef Hook =========//

useRef React ka ek hook hai jo kisi cheez ka reference ya memory box banata hai — jisme hum data ya DOM element ka direct link store kar sakte hain without re-rendering.

📦 Soch le jaise:

useRef ek dabba (box) hai jisme tu koi value rakh sakta hai,
aur wo value component ke re-render hone par bhi nahi gayab hoti.
Lekin jab tu us dabbe me kuch badalta hai, React UI ko re-render nahi karta.



//======React uncontrolled component=====//

Uncontrolled Component wo hota hai jisme form data React ke control me nahi hota — hum value ko directly DOM se ref ke through access karte hain, useState ke bina.”


//======Pass function as Props =====//

pass funciton from parent to child 
then send child to parent any parameter 

its make our funciton not call too many times as much time we dublicate our component in app.jsx






//======ForwordRef in React =====//

if you want to access child element with useref so then we use useforword Ref


“forwardRef tab use hota hai jab hume parent se child ke andar wale DOM element tak ref pass karna ho.
Normally ref sirf direct element par kaam karta hai, par forwardRef se hum component ke andar bhi ref use kar sakte hain.”


//=====useFormState Hook in React js=============//

when we use it when we need to submit form and we want to show loading button until form submit then we use useFormState with 
form handeling

only work with form 



//=====useTransition Hook in React js=============//
for normal button function and more things
we can do it with useState but its make it long code 
so we use setTransistion 



//==========keep your components pure===========//

we should not create variale outside of our component and we use send data with props and we need to use state best practic 



//=========Derived State in react js=========//

to increase our react app speed
where we do not crate new state for things work with create variable and use existing state value 





//========Lifting State Up in React Js===========//
                    
                app.jsx
                |      |
        |                 |
   |                         |
LiftoneAddUser          LiftTowShowUser

pass one component data to 2nd component 

so first liftone send top app.jsx and then app.jsx send data to liftowshowuser



//========Updating objects in state=========//

object update using state
array update using state



// ========useActionState Hook===============//

work with form 

const [form,SetForm,pending]=useActiionState(handel_form_fun,0 intal value)

form {hold return values}

setForm {used on form action}

pending used for disable button 






//=========useid hook in react js==========//
 uniqu id 


useAction Hook  

useId Hook in React 19  

React JS Fragment  

React JS Rules for Hooks  

Make Custom Hooks in React  

Context API in React JS 19  

What is React Router  


/// layout and index route

layout defincaiton 

where we want to  show only few places header and more things then we use layout option 

index defication

when we want to show by defalut any page open then we use index 




///Route prefix
urls with users which is using user is prefix
domain.com/user/about
domain.com/user/lorem

domain.com/home
domain.com/services 



//// dynamic routing in react with id:
















////////////////////////////////////////////////////
////////////////////////////////////////////////////
////////////////////////////////////////////////////

| 🔢 Step | 💬 Kya Kaam Hai                 | 💻 Command                                                   | 📘 Kya Hota Hai                                 |
| :------ | :------------------------------ | :----------------------------------------------------------- | :---------------------------------------------- |
| 1️⃣     | Git version check               | `git --version`                                              | Dekhne ke liye git install hai ya nahi          |
| 2️⃣     | Username set                    | `git config --global user.name "YourName"`                   | Git ko batata hai kaun ho                       |
| 3️⃣     | Email set                       | `git config --global user.email "you@email.com"`             | Commit ke saath teri identity jati hai          |
| 4️⃣     | Repo start karna                | `git init`                                                   | Local folder ko Git repo banata hai             |
| 5️⃣     | File add karna                  | `git add .`                                                  | Sab changes staging area me jate hain           |
| 6️⃣     | Commit banana                   | `git commit -m "message"`                                    | Changes save hoti hain ek point me              |
| 7️⃣     | GitHub repo connect             | `git remote add origin https://github.com/username/repo.git` | Local repo ko GitHub se jodta hai               |
| 8️⃣     | Code push karna                 | `git push -u origin main`                                    | Local se GitHub pe code upload karta hai        |
| 9️⃣     | Repo pull karna                 | `git pull origin main`                                       | GitHub se latest code local pe lata hai         |
| 🔟      | Branch dekhna                   | `git branch`                                                 | Konsi branch me ho + list dikhta hai            |
| 1️⃣1️⃣  | Nayi branch banana              | `git branch new-feature`                                     | Naya version banata hai work ke liye            |
| 1️⃣2️⃣  | Branch switch karna             | `git checkout new-feature`                                   | Dusre branch me jaata hai                       |
| 1️⃣3️⃣  | Ek saath branch create + switch | `git checkout -b new-feature`                                | Short form of dono upar ke commands             |
| 1️⃣4️⃣  | Merge karna                     | `git merge new-feature`                                      | Nayi branch ke code ko main me milata hai       |
| 1️⃣5️⃣  | Branch delete karna             | `git branch -d new-feature`                                  | Useless branch hata deta hai                    |
| 1️⃣6️⃣  | Remote branches dekhna          | `git branch -r`                                              | GitHub wali branches dikhta hai                 |
| 1️⃣7️⃣  | All branches dekhna             | `git branch -a`                                              | Local + Remote dono                             |
| 1️⃣8️⃣  | Status check                    | `git status`                                                 | Konsi file badli, add hui ya commit pending hai |
| 1️⃣9️⃣  | Changes dekhna                  | `git log --oneline`                                          | Short commit history dikhta hai                 |
| 2️⃣0️⃣  | Clone karna (repo copy)         | `git clone https://github.com/username/repo.git`             | GitHub project ko local machine pe lata hai     |
| 2️⃣1️⃣  | Conflict fix karne ke baad push | `git add . && git commit -m "fixed conflict" && git push`    | Merge conflicts ke baad final update            |

////////////////////////////////////////////////////
////////////////////////////////////////////////////
////////////////////////////////////////////////////
////////////////////////////////////////////////////