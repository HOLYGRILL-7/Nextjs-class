// import React from 'react' it imports by default

import Hello from "@/components/hello";

const Home = () => {
    console.log('what type of a component am I? ')

    return (
        <main>
            <div className="text-2xl underline">Welcome to Next.js</div>
            <Hello />
        </main>
    )
}
export default Home
