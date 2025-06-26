'use client'
import LinkTo from "./LinkTo";
import MySkelton from "./Skeletons/MySkelton";
import styles from "./UserSession.module.css";
import {signIn,signOut,useSession} from 'next-auth/react'

function UserDropDown() {
    const {data,status} = useSession()
    return (
        <div className={styles.dropDownUnderContainer}>
            <p>{data?.user?.email}</p>
            <div>
                {status === 'authenticated' && <LinkTo href="/api/auth/signout" width="100%">Log Out</LinkTo>}
            </div>
        </div>
    )
}

export default UserDropDown

