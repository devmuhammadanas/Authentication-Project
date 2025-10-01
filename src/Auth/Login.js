import { Button, Card, Col, Form, Input, message, Row } from 'antd'
import Title from 'antd/es/typography/Title'
import React, { useState } from 'react'
import { useAuthContext } from '../Context/Index'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth, firestore } from '../Config/FireBaseConfig'
import { Link } from 'react-router-dom'
import { doc, setDoc } from 'firebase/firestore'

const Login = () => {

    const { isAuth, setState } = useAuthContext()

    console.log(isAuth)

    const [inputData, setInputData] = useState({ email: '', password: '' })
    const [isprossesing, setIsprossesing] = useState(false)

    const handelChange = (e) => setInputData({ ...inputData, [e.target.name]: e.target.value })

    const handleSubmit = () => {

        let { email, password } = inputData

        let userData = { email, password }

        const emailPattern = /^(([^<>()[\]{}'^?\\.,!|//#%*-+=&;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/;

        if (!emailPattern.test(email)) { return message.error('Type your email correctly') }
        if (password.length < 3) { return message.error('Password Length Must be 4 chart') }

        setIsprossesing(true)

        signInWithEmailAndPassword(auth, email, password)
            .then(async (userCredential) => {
                // Signed in 
                const user = userCredential.user;
                message.success('Your are successFull Login')
                console.log(user)
                setState({ isAuth: true, user: { email, uid: user.uid } })
                try {
                    await setDoc(doc(firestore, "users", user.uid), {status: 'Login Active'},{merge:true});
                    setIsprossesing(false)
                } catch (e) {
                    console.error("Error adding document: ", e);
                }
            })
            .catch((error) => {
                console.error(error)
                message.error('Invalid User')
                setIsprossesing(false)
            })
            // .finally(() => {
            // })


        console.log(userData)

    }

    return (
        <main className='bg-primary'>
            <div className="container register-page">
                <Card className='register-form'>
                    <Title className='text-primary text-center'>Login</Title>
                    <Form layout='vertical'>
                        <Row>
                            <Col span={24}>
                                <Form.Item label='Email' required>
                                    <Input name='email' type='email' placeholder='Type Your Email' onChange={handelChange} />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row>
                            <Col span={24}>
                                <Form.Item label='Password' required>
                                    <Input.Password name='password' type='password' placeholder='Type Your Password' onChange={handelChange} />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row>
                            <Col className='text-center' span={24}>
                                <Button onClick={handleSubmit} type="primary" loading={isprossesing} block>Login</Button>
                                <Link to={'/auth/forgotpassword'}>Forgot Password</Link>
                            </Col>
                        </Row>
                    </Form>
                </Card>
            </div>
        </main>
    )
}

export default Login