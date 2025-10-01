import { Button, Card, Col, Form, Input, message, Row } from 'antd'
import Title from 'antd/es/typography/Title'

import React, { useState } from 'react'
import { useAuthContext } from '../Context/Index'


import { auth, firestore } from '../Config/FireBaseConfig'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'

const Register = () => {

    const {setState } = useAuthContext()
    const [inputData, setInputData] = useState({ fullname: '', email: '', password: '', confirmPassword: '' })
    const [isLoding, setIsLoding] = useState(false)

    const handelChange = (e) => setInputData({ ...inputData, [e.target.name]: e.target.value })

    const handleSubmit = () => {

        let { fullname, email, password, confirmPassword } = inputData

        let userData = { uid: '', fullname, email, password, confirmPassword }

        const emailPattern = /^(([^<>()[\]{}'^?\\.,!|//#%*-+=&;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/;

        fullname = fullname.trim()

        if (!fullname) { return message.error('type your Full Name') }
        if (!emailPattern.test(email)) { return message.error('Type your email correctly') }
        if (password.length < 3) { return message.error('Password Length Must be 4 chart') }
        if (confirmPassword !== password) { return message.error('Your Password not match') }

        setIsLoding(true)

        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;
                console.log(user)
                message.success('You Are has been SuccessFull Register')
                createDocoment({ ...userData, uid: user.uid })
                setState({ isAuth: true, user: { email, uid: user.uid } })

            })
            .catch((error) => {
                message.error('This user already Available')
                console.error(error)
                setIsLoding(false)
            });



        console.log(userData)


    }

    const createDocoment = async (userData) => {
        console.log(userData)
        const user = { ...userData, status: 'Active' }

        try {
            await setDoc(doc(firestore, "users", user.uid), user);

        } catch (e) {
            console.error("Error adding document: ", e);
        }
        finally {
            setIsLoding(false)
        }

    }

    // const [fullname, setFullname] = useState('')
    // const [email, setEmail] = useState('')
    // const [password, setPassword] = useState('')
    // const [confirmPassword, setConfirmPassword] = useState('')

    // console.log(fullname)
    // let user = { fullname,email,password,confirmPassword}

    return (
        <main className='bg-primary'>
            <div className="container register-page">
                <Card className='register-form'>
                    <Title className='text-primary text-center'>Register</Title>
                    <Form layout='vertical'>
                        <Row>
                            <Col span={24}>
                                <Form.Item label='Full Name' required>
                                    <Input name='fullname' type='text' placeholder='Type Your Full Name' onChange={handelChange} />
                                </Form.Item>
                            </Col>
                        </Row>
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
                            <Col span={24}>
                                <Form.Item label='Confirm Password' required>
                                    <Input.Password name='confirmPassword' type='password' placeholder='Type Your Password Again' onChange={handelChange} />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row>
                            <Col span={24}>
                                <Button type="primary" onClick={handleSubmit} loading={isLoding} block>Register</Button>
                            </Col>
                        </Row>
                    </Form>
                </Card>
            </div>
        </main>
    )
}

export default Register