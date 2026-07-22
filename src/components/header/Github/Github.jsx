import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom';

function Github() {
    // const [data, setData] = useState([])
    const data=useLoaderData()
    // useEffect(() => {
    //     fetch('https://api.github.com/users/lavanya301206')
    //         .then((response) => response.json())
    //         .then((data) => {
    //             console.log(data);
    //             setData(data)
    //         })
    // }, [])

    return (
        <div className="text-center bg-gray-700 text-3xl p-4 m-4 text-white">
            GitHub followers: {data.followers}
            <img src={data.avatar_url} alt="Git picture" width={300}/>
        </div>
    )
}

export default Github;

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/lavanya301206')
    return response.json()
}