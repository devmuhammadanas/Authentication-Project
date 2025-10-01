import { Button, Card, Col, Form, Input, message, Row } from 'antd'
import Title from 'antd/es/typography/Title'
import React, { useState } from 'react'
import { useAuthContext } from '../Context/Index'
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../Config/FireBaseConfig'
import { Navigate, useNavigate } from 'react-router-dom'

const ForgotPassword = () => {

    const { isAuth, setState } = useAuthContext()
    const Navigate = useNavigate()

    console.log(isAuth)

    const [inputData, setInputData] = useState({ email: '', password: '' })
    const [isprossesing, setIsprossesing] = useState(false)

    const handelChange = (e) => setInputData({ ...inputData, [e.target.name]: e.target.value })

    const handleSubmit = () => {

        let { email} = inputData

        let userData = { email}

        const emailPattern = /^(([^<>()[\]{}'^?\\.,!|//#%*-+=&;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/;

        if (!emailPattern.test(email)) { return message.error('Type your email correctly') }

        setIsprossesing(true)

        sendPasswordResetEmail(auth, email)
            .then((userCredential) => {
                // Signed in 
                message.success('send Email SuccessFull')
                Navigate('/auth/login')
                
            })
            .catch((error) => {
                console.error(error)
                setIsprossesing(false)
            })
            .finally(() => {
                setIsprossesing(false)
            })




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
                                <Button onClick={handleSubmit} type="primary" loading={isprossesing} block>Forgot Password</Button>
                            </Col>
                        </Row>
                    </Form>
                </Card>
            </div>
        </main>
    )
}

export default ForgotPassword