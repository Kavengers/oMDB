import { User } from "@/common/types"
import UserCard from "@/components/User";

export const revalidate = 10;

const UserPage = async () => {
    const response = await fetch(`https://randomuser.me/api/`)

    if(!response.ok) {
        return (<div className="container">API Request Failed</div>)
    }

    const user: Record<"results",User[]> = await response.json();

    return (
        <div className="m-20">
            <h2 className="text-xl text-center">This is an Example of ISR(Incremental Static Regeneration) which is same as SSG (Static site generation) just a small difference that the incremental static generation has a exported const <code>revalidate</code> with a value <code>10</code>( Seconds )</h2>
            <br/>
            <center>
                <UserCard user={user.results[0]}/>
            </center>
        </div>
    )
}

export default UserPage;
