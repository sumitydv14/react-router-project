import { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router-dom';
const Github = () => {
    const [count, setCount] = useState(0);
    const [inputName, setInputName] = useState();

    const handleInputName = (e) => {
        const {value} = e.target;
        setInputName(value)
    }

    const incrementCountHandler = () => {
        setCount(count + 1);
    }

    // setInterval(() => {
    //     setCount((prevCount) => prevCount + 1)
    // }, 1000)

    

    useEffect(() => {
    // const timer = setInterval(() => {
    //     setCount((count) => count + 1)
    // }, 1000)
    document.title = `count ${count}` 
    // return () =>  clearInterval(timer);
    },[count])

    console.log("inputName" ,inputName)


    const data = useLoaderData();
    return(
        <section className="py-4 px-5 mb-5 max-w-screen-2xl mx-auto">
             <h1 className="py-5 text-4xl bg-gray-600 text-white mb-2 text-center">UserName : {data.login}</h1>
             <div className='flex'>
                <div className="">
                    <img src={data.avatar_url} alt="" />
                </div>
                <div className='flex w-full px-5 flex-col gap-4'>
                    <span className='text-2xl'>Count {count}</span>
                    <button className='px-4 py-2 rounded-lg bg-green-400 text-black text-lg' onClick={incrementCountHandler}>Increment</button>
                    <span className='text-2xl'>Name : {inputName}</span>
                    <input type='text' name="user" value={inputName} onChange={handleInputName} className='border border-red-400 py-4 pl-2' />

                </div>
             </div>
        </section>
    )
}
export default Github;


export const GithubInfoFunction = async () => {
      const data  = await fetch('https://api.github.com/users/sumitydv14');
      return data;
}