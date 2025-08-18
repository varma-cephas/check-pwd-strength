import { useState } from "react";
import SignUp from "./components/SignUp"


function App() {
  const [currentItemsInCart, setCurrentItemsInCart] = useState<[{name?:string|undefined, price?:string|undefined}?]>([]);
  const kfcMenu = [
    { name: "Zinger Burger", price: 5.49 },
    { name: "Bucket of 8 Hot Wings", price: 7.99 },
    { name: "Original Recipe Chicken (2 Pieces)", price: 4.99 },
    { name: "Popcorn Chicken (Regular)", price: 3.49 },
    { name: "Chicken Sandwich Combo", price: 6.99 },
    { name: "Famous Bowl", price: 5.79 }
  ];
  function handleCheckbox(event:React.ChangeEvent<HTMLInputElement>){
    const target = event.target as HTMLInputElement;
    // console.log(target.nextElementSibling?.children[0].textContent)
    // console.log(target.nextElementSibling?.children[1].children[1].textContent)
    const checkIfItemIncluded = currentItemsInCart.filter(item=>item?.name === target.nextElementSibling?.children[0].textContent);
    if(checkIfItemIncluded[0]){
      setCurrentItemsInCart(prevCartItem=>prevCartItem.filter(item=>item?.name!==checkIfItemIncluded[0]?.name))
      return
    }
    if(target.nextElementSibling !== undefined) setCurrentItemsInCart(prevItemsInCart=>[...prevItemsInCart, {name:target.nextElementSibling?.children[0].textContent, price:target.nextElementSibling?.children[1].children[1].textContent}]);
    // console.log(currentItemsInCart)
  }

  const arrOfKfcMenuItemsElements = kfcMenu.map((item, ind)=>(
    <li className="flex items-center border gap-3 pt-4 px-2 mb-3 rounded-md" key={ind}>
      <input type="checkbox"  className="block" onChange={handleCheckbox}/>
      <div>
        <p>{item.name}</p>
        <div className="flex text-green-600">
          <span>$</span>
          <p>{item.price}</p>
        </div>
      </div>
    </li>
  ))

  const arrOfItemsInCart = currentItemsInCart.map((item, ind)=>(
    <li key={ind} className="flex justify-between border-b w-full gap-12 pt-4">
      <p className="w-45 ">{item?.name}</p>
      <p className="pr-3 text-green-600">${item?.price}</p>
    </li>
  ))

  const currentTotal = currentItemsInCart.map(item=>Number(item?.price)).reduce((acc,currv)=>acc+currv,0);

  return (
    <>
      {/* <SignUp /> */}
      <main> 
        <h1 className="text-center">KFC Menu</h1>
        <div className="flex gap-4  w-[fit-content] mx-auto rounded-md">
          <section className="border px-4 rounded-md">
            <h2>Menu Items</h2>
            <ul>
              {arrOfKfcMenuItemsElements}
            </ul>
          </section>
          <section className="border px-4 min-w-80 rounded-md">
            <h1>{`Your Cart (${currentItemsInCart.length} items)`}</h1>
            <ul>
              {arrOfItemsInCart}
            </ul>
           <div className="flex justify-between border-t my-3">
             <p className="font-bold">Total:</p>
             <p className="text-green-600">${currentTotal.toFixed(2)}</p>
           </div>
           <button className="border w-full text-white bg-red-400 rounded-md">Place order - <span >${currentTotal.toFixed(2)}</span></button>
          </section>
        </div>
      </main>
    </>
  )
}

export default App
        