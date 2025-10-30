import React from 'react'
import {UserProfile} from "@clerk/nextjs";

const Page = () => {
    return (
        <div className={"flex gap-x-10 text-sm justify-center items-center mt-40"}>
              <UserProfile appearance={{theme:"clerk"}} path={"/user-profile"} />
        </div>
    )
}
export default Page
