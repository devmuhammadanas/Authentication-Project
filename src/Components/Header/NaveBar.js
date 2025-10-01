import { Button, message, Space } from 'antd'
import React from 'react'
import { Link } from 'react-router-dom'
import { useAuthContext } from '../../Context/Index'
import { auth, firestore } from '../../Config/FireBaseConfig'
import { signOut } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
const NaveBar = () => {

    const { isAuth, user, setState } = useAuthContext()

    console.log(user.uid)
    console.log("==> ", isAuth)


    const handleLogout = async () => {
        
        try {
            await setDoc(doc(firestore, "users", user.uid), {status: 'inactive'}, {merge:true});
            setState({ isAuth: false, user: { email: '', uid: '' } })
        } catch (e) {
            console.error("Error adding document: ", e);
            message.error('Error in logout function')
            
        }
        signOut(auth)
    }


    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container">
                <a className="navbar-brand" >Auth-Project</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link to={'/'} className="nav-link active" >Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={'/about'} className="nav-link active">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={'/contact'} className="nav-link active">Contact</Link>
                        </li>
                    </ul>
                    <div className="d-flex">
                        {
                            isAuth ? <Space>
                                <button onClick={handleLogout} className='btn btn-danger'>Logout</button>
                                <Link to={'/dashboard'} className="btn btn-info" type="submit">Dashboard</Link>
                            </Space>
                                : <Space>
                                    <Link to={'/auth/login'} className="btn btn-success" type="submit">Login</Link>
                                    <Link to={'/auth/register'} className="btn btn-info" type="submit">register</Link>
                                </Space>
                        }
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default NaveBar