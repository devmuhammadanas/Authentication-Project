import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { auth, firestore } from '../Config/FireBaseConfig'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { message } from 'antd'

const AuthContext = createContext()

const initialState = { isAuth: false, user: {} }


const AuthProvider = ({ children }) => {

    const [state, setState] = useState(initialState)
    const [screenLoding, setScreenLoding] = useState(true)

    

    const readData = useCallback(async (user) => {

        const docSnap = await getDoc(doc(firestore, "users", user.uid));

        if (docSnap.exists()) {
            setState({ ...state, isAuth: true, user: docSnap.data() })
            setScreenLoding(false)
        } else {
            // docSnap.data() will be undefined in this case
            console.log("No such document!");
        }
    }, [])

    console.log("users uid =>", state.user.uid)




    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                readData(user)
                // ...
            } else {
                console.log('User Logout')
                setScreenLoding(false)
            }
        });

    }, [])

    // const handleLogout = async () => {
    //     signOut(auth)
    //     try {
    //         await setDoc(doc(firestore, "users", state.user.uid), {status: 'inactive'}, {merge:true});

    //     } catch (e) {
    //         console.error("Error adding document: ", e);
    //     }
    //     setState({ isAuth: false, user: { email: '', uid: '' } })

    // }

    return (
        <AuthContext.Provider value={{ ...state, setState, screenLoding }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuthContext = () => useContext(AuthContext)

export default AuthProvider